/**
 * Opt-in `Idempotency-Key` replay for buffered inference calls, against a
 * mocked `fetch`. Covers header placement, local validation, the keyed 409 and
 * 422 mappings, the replay flag, outcome-unknown transport failures, the
 * no-automatic-retry invariant, and deterministic serialization.
 */

import { describe, expect, it } from "vitest";
import {
  BatchNotCompleteError,
  ConnectionError,
  GatewayTimeoutError,
  IdempotencyInFlightError,
  IdempotencyKeyReusedError,
  type InferenceRequestOptions,
  InvalidRequestOptionsError,
  OtariClient,
  OtariError,
  RequestTimeoutError,
  UpstreamProviderError,
} from "../../src/index.js";

interface Recorded {
  url: string;
  headers: Record<string, string>;
  body: string;
}

type Responder = (request: Recorded, signal?: AbortSignal | null) => Promise<Response> | Response;

interface Mock {
  fetch: typeof fetch;
  calls: Recorded[];
}

function mockFetch(responder: Responder): Mock {
  const calls: Recorded[] = [];
  const fetchImpl = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const headers: Record<string, string> = {};
    new Headers(init?.headers).forEach((value, key) => {
      headers[key] = value;
    });
    const recorded = { url: String(input), headers, body: String(init?.body ?? "") };
    calls.push(recorded);
    return responder(recorded, init?.signal);
  }) as typeof fetch;
  return { fetch: fetchImpl, calls };
}

function json(status: number, body: unknown, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", ...headers },
  });
}

const CHAT_BODY = {
  id: "chatcmpl-1",
  object: "chat.completion",
  created: 0,
  model: "m",
  choices: [{ index: 0, message: { role: "assistant", content: "hi" }, finish_reason: "stop" }],
  usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
};
const MESSAGE_BODY = {
  id: "msg-1",
  type: "message",
  role: "assistant",
  model: "m",
  content: [{ type: "text", text: "hi" }],
  stop_reason: "end_turn",
  usage: { input_tokens: 1, output_tokens: 1 },
};
const RESPONSES_BODY = { id: "resp-1", object: "response", output: [] };

function ok(request: Recorded, headers: Record<string, string> = {}): Response {
  const path = new URL(request.url).pathname;
  if (path.endsWith("/messages")) return json(200, MESSAGE_BODY, headers);
  if (path.endsWith("/responses")) return json(200, RESPONSES_BODY, headers);
  return json(200, CHAT_BODY, headers);
}

function client(mock: Mock): OtariClient {
  return new OtariClient({ apiBase: "http://gw.test", apiKey: "vk", fetch: mock.fetch });
}

async function failure(promise: Promise<unknown>): Promise<unknown> {
  try {
    await promise;
  } catch (error) {
    return error;
  }
  throw new Error("expected the call to fail");
}

const KEY = "3f1c2a9e-7b4d-4e8a-9c21-5d6f0a1b2c3d";

type Call = (c: OtariClient, options?: InferenceRequestOptions) => Promise<unknown>;

/** Every buffered call that accepts an idempotency key. */
const BUFFERED: Array<{ name: string; path: string; call: Call }> = [
  {
    name: "completion",
    path: "/api/v1/chat/completions",
    call: (c, o) => c.completion({ model: "m", messages: [{ role: "user", content: "x" }] }, o),
  },
  {
    name: "withResponseMetadata.completion",
    path: "/api/v1/chat/completions",
    call: (c, o) =>
      c.withResponseMetadata.completion(
        { model: "m", messages: [{ role: "user", content: "x" }] },
        o,
      ),
  },
  {
    name: "response",
    path: "/api/v1/responses",
    call: (c, o) => c.response({ model: "m", input: "x" }, o),
  },
  {
    name: "withResponseMetadata.response",
    path: "/api/v1/responses",
    call: (c, o) => c.withResponseMetadata.response({ model: "m", input: "x" }, o),
  },
  {
    name: "message",
    path: "/api/v1/messages",
    call: (c, o) =>
      c.message({ model: "m", messages: [{ role: "user", content: "x" }], max_tokens: 8 }, o),
  },
  {
    name: "withResponseMetadata.message",
    path: "/api/v1/messages",
    call: (c, o) =>
      c.withResponseMetadata.message(
        { model: "m", messages: [{ role: "user", content: "x" }], max_tokens: 8 },
        o,
      ),
  },
];

const METADATA = BUFFERED.filter((entry) => entry.name.startsWith("withResponseMetadata"));

const STREAMING: Array<{ name: string; call: Call }> = [
  {
    name: "completion",
    call: (c, o) =>
      c.completion({ model: "m", messages: [{ role: "user", content: "x" }], stream: true }, o),
  },
  {
    name: "response",
    call: (c, o) => c.response({ model: "m", input: "x", stream: true }, o),
  },
  {
    name: "message",
    call: (c, o) =>
      c.message(
        { model: "m", messages: [{ role: "user", content: "x" }], max_tokens: 8, stream: true },
        o,
      ),
  },
];

describe("Idempotency-Key header", () => {
  it.each(BUFFERED)("is sent once with the given value on $name", async ({ call, path }) => {
    const mock = mockFetch((r) => ok(r));
    await call(client(mock), { idempotencyKey: KEY });
    expect(mock.calls).toHaveLength(1);
    expect(new URL(mock.calls[0].url).pathname).toBe(path);
    expect(mock.calls[0].headers["idempotency-key"]).toBe(KEY);
    expect(mock.calls[0].body).not.toContain(KEY);
    expect(Object.keys(JSON.parse(mock.calls[0].body))).not.toContain("idempotencyKey");
  });

  it.each(BUFFERED)("is absent when no key is set on $name", async ({ call }) => {
    const mock = mockFetch((r) => ok(r));
    await call(client(mock));
    await call(client(mock), {});
    expect(mock.calls).toHaveLength(2);
    for (const request of mock.calls) {
      expect(request.headers).not.toHaveProperty("idempotency-key");
    }
  });
});

describe("local key validation", () => {
  const rejected: Array<[string, string]> = [
    ["empty", ""],
    ["256 characters", "a".repeat(256)],
    ["non-ASCII", "clé-1"],
    ["a control character", "a\u0001b"],
    ["DEL", "a\u007fb"],
    ["a tab", "a\tb"],
    ["a leading space", " abc"],
    ["a trailing space", "abc "],
  ];

  it.each(BUFFERED)("rejects every invalid key on $name with 0 requests", async ({ call }) => {
    const mock = mockFetch((r) => ok(r));
    for (const [, key] of rejected) {
      const error = await failure(call(client(mock), { idempotencyKey: key }));
      expect(error).toBeInstanceOf(InvalidRequestOptionsError);
      expect(error).toBeInstanceOf(OtariError);
      expect((error as OtariError).statusCode).toBeUndefined();
    }
    expect(mock.calls).toHaveLength(0);
  });

  it.each(rejected)("rejects a key with %s", async (_label, key) => {
    const mock = mockFetch((r) => ok(r));
    const error = await failure(BUFFERED[0].call(client(mock), { idempotencyKey: key }));
    expect(error).toBeInstanceOf(InvalidRequestOptionsError);
    expect(mock.calls).toHaveLength(0);
  });

  it("rejects a non-string key with 0 requests", async () => {
    const mock = mockFetch((r) => ok(r));
    const options = { idempotencyKey: 42 } as unknown as InferenceRequestOptions;
    const error = await failure(BUFFERED[0].call(client(mock), options));
    expect(error).toBeInstanceOf(InvalidRequestOptionsError);
    expect(mock.calls).toHaveLength(0);
  });

  it.each([
    ["255 characters", "a".repeat(255)],
    ["one character", "k"],
    ["inner spaces and printable punctuation", "a b ~!{}"],
  ])("accepts a key with %s", async (_label, key) => {
    const mock = mockFetch((r) => ok(r));
    await BUFFERED[0].call(client(mock), { idempotencyKey: key });
    expect(mock.calls).toHaveLength(1);
    expect(mock.calls[0].headers["idempotency-key"]).toBe(key);
  });

  it.each(STREAMING)("rejects a key on a streaming $name with 0 requests", async ({ call }) => {
    const mock = mockFetch((r) => ok(r));
    const error = await failure(call(client(mock), { idempotencyKey: KEY }));
    expect(error).toBeInstanceOf(InvalidRequestOptionsError);
    expect((error as Error).message).toMatch(/not supported for streaming/);
    expect(mock.calls).toHaveLength(0);
  });
});

const IN_FLIGHT_DETAIL =
  "A request with this Idempotency-Key is still in progress. Retry with the same key to get its result.";
const REUSED_DETAIL =
  "This Idempotency-Key was already used for a different request. Use a new key for a new request.";

describe("keyed 409: request still in flight", () => {
  it.each(BUFFERED)("maps to IdempotencyInFlightError on $name with 1 request", async ({
    call,
  }) => {
    const mock = mockFetch(() =>
      json(409, { detail: IN_FLIGHT_DETAIL }, { "Retry-After": "5", "Otari-Request-ID": "req-9" }),
    );
    const error = await failure(call(client(mock), { idempotencyKey: KEY }));
    expect(error).toBeInstanceOf(IdempotencyInFlightError);
    expect(error).not.toBeInstanceOf(BatchNotCompleteError);
    const inFlight = error as IdempotencyInFlightError;
    expect(inFlight.retryAfter).toBe(5);
    expect(inFlight.statusCode).toBe(409);
    expect(inFlight.requestId).toBe("req-9");
    expect(inFlight.message).toContain("still in progress");
    expect(mock.calls).toHaveLength(1);
  });

  it("keeps the base code from the gateway", async () => {
    const mock = mockFetch(() =>
      json(409, { detail: IN_FLIGHT_DETAIL }, { "Otari-Error-Code": "conflict" }),
    );
    const error = await failure(BUFFERED[0].call(client(mock), { idempotencyKey: KEY }));
    expect(error).toBeInstanceOf(IdempotencyInFlightError);
    expect((error as OtariError).code).toBe("conflict");
  });

  it.each([
    ["missing", undefined],
    ["an HTTP date", "Wed, 21 Oct 2026 07:28:00 GMT"],
    ["negative", "-1"],
    ["fractional", "1.5"],
  ])("leaves retryAfter undefined when Retry-After is %s", async (_label, value) => {
    const headers: Record<string, string> = value === undefined ? {} : { "Retry-After": value };
    const mock = mockFetch(() => json(409, { detail: IN_FLIGHT_DETAIL }, headers));
    const error = await failure(BUFFERED[0].call(client(mock), { idempotencyKey: KEY }));
    expect(error).toBeInstanceOf(IdempotencyInFlightError);
    expect((error as IdempotencyInFlightError).retryAfter).toBeUndefined();
  });

  it("accepts Retry-After 0", async () => {
    const mock = mockFetch(() => json(409, { detail: IN_FLIGHT_DETAIL }, { "Retry-After": "0" }));
    const error = await failure(BUFFERED[0].call(client(mock), { idempotencyKey: KEY }));
    expect((error as IdempotencyInFlightError).retryAfter).toBe(0);
  });

  it.each(BUFFERED)("keeps the legacy mapping for an unkeyed 409 on $name", async ({ call }) => {
    const mock = mockFetch(() => json(409, { detail: "conflict" }, { "Retry-After": "5" }));
    const error = await failure(call(client(mock)));
    expect(error).toBeInstanceOf(BatchNotCompleteError);
    expect(error).not.toBeInstanceOf(IdempotencyInFlightError);
  });

  it("keeps BatchNotCompleteError for a batch 409", async () => {
    const mock = mockFetch(() =>
      json(409, { detail: "Batch 'b1' is not yet complete (status: in_progress)" }),
    );
    const error = await failure(client(mock).retrieveBatchResults("b1", "openai"));
    expect(error).toBeInstanceOf(BatchNotCompleteError);
    expect((error as BatchNotCompleteError).batchId).toBe("b1");
  });
});

describe("keyed 422: key reused for a different request", () => {
  it.each(BUFFERED)("maps the gateway sentence to IdempotencyKeyReusedError on $name", async ({
    call,
  }) => {
    const mock = mockFetch(() => json(422, { detail: REUSED_DETAIL }));
    const error = await failure(call(client(mock), { idempotencyKey: KEY }));
    expect(error).toBeInstanceOf(IdempotencyKeyReusedError);
    expect((error as OtariError).statusCode).toBe(422);
    expect(mock.calls).toHaveLength(1);
  });

  it("reads the sentence from a Messages error envelope", async () => {
    const mock = mockFetch(() =>
      json(422, {
        type: "error",
        error: { type: "invalid_request_error", message: REUSED_DETAIL },
      }),
    );
    const message = BUFFERED.find((entry) => entry.name === "message");
    const error = await failure(message?.call(client(mock), { idempotencyKey: KEY }));
    expect(error).toBeInstanceOf(IdempotencyKeyReusedError);
  });

  it("keeps the status fallback for a keyed invalid_request validation 422", async () => {
    const body = {
      detail: [{ loc: ["body", "messages"], msg: "Field required", type: "missing" }],
      code: "invalid_request",
    };
    const mock = mockFetch(() => json(422, body));
    const error = await failure(BUFFERED[0].call(client(mock), { idempotencyKey: KEY }));
    expect(error).not.toBeInstanceOf(IdempotencyKeyReusedError);
    expect((error as OtariError).constructor).toBe(OtariError);
    expect((error as OtariError).code).toBe("invalid_request");
    expect((error as OtariError).statusCode).toBe(422);
  });

  it("keeps the status fallback for an unkeyed 422 with the same sentence", async () => {
    const mock = mockFetch(() => json(422, { detail: REUSED_DETAIL }));
    const error = await failure(BUFFERED[0].call(client(mock)));
    expect(error).not.toBeInstanceOf(IdempotencyKeyReusedError);
    expect((error as OtariError).constructor).toBe(OtariError);
  });

  it("falls back to the generic error if the gateway rewords the sentence", async () => {
    const mock = mockFetch(() => json(422, { detail: "Key conflict." }));
    const error = await failure(BUFFERED[0].call(client(mock), { idempotencyKey: KEY }));
    expect((error as OtariError).constructor).toBe(OtariError);
  });
});

describe("replay visibility", () => {
  it.each(["true", "TRUE", "True"])("reports idempotentReplayed for %s", async (value) => {
    for (const { call } of METADATA) {
      const mock = mockFetch((r) =>
        ok(r, { "Otari-Idempotent-Replayed": value, "Otari-Request-ID": "req-original" }),
      );
      const result = (await call(client(mock), { idempotencyKey: KEY })) as {
        requestId: string | null;
        metadata: { idempotentReplayed: boolean; requestId: string | null };
      };
      expect(result.metadata.idempotentReplayed).toBe(true);
      // A replay carries the original request's ID; the SDK reads it unchanged.
      expect(result.requestId).toBe("req-original");
      expect(result.metadata.requestId).toBe("req-original");
    }
  });

  it.each([
    ["missing", undefined],
    ["false", "false"],
    ["1", "1"],
    ["yes", "yes"],
    ["true-ish", "truex"],
  ])("reports not replayed when the header is %s", async (_label, value) => {
    for (const { call } of METADATA) {
      const headers: Record<string, string> =
        value === undefined ? {} : { "Otari-Idempotent-Replayed": value };
      const mock = mockFetch((r) => ok(r, headers));
      const result = (await call(client(mock), { idempotencyKey: KEY })) as {
        metadata: { idempotentReplayed: boolean };
      };
      expect(result.metadata.idempotentReplayed).toBe(false);
    }
  });

  it("returns the plain body unchanged from the non-metadata methods", async () => {
    const mock = mockFetch((r) => ok(r, { "Otari-Idempotent-Replayed": "true" }));
    const result = await client(mock).response({ model: "m", input: "x" }, { idempotencyKey: KEY });
    expect(result).toEqual(RESPONSES_BODY);
  });
});

function socketError(): TypeError {
  const cause = Object.assign(new Error("other side closed"), { code: "UND_ERR_SOCKET" });
  return new TypeError("fetch failed", { cause });
}

describe("outcome-unknown failures and no automatic retries", () => {
  it.each(BUFFERED)("a transport reset on $name is a ConnectionError after 1 request", async ({
    call,
  }) => {
    const original = socketError();
    const mock = mockFetch(() => {
      throw original;
    });
    const error = await failure(call(client(mock), { idempotencyKey: KEY }));
    expect(error).toBeInstanceOf(ConnectionError);
    expect(error).not.toBeInstanceOf(GatewayTimeoutError);
    expect(error).not.toBeInstanceOf(RequestTimeoutError);
    // The generated core (messages) wraps the TypeError in a FetchError.
    const originalError = (error as ConnectionError).originalError;
    expect(originalError === original || originalError?.cause === original).toBe(true);
    expect(mock.calls).toHaveLength(1);
  });

  it("a socket closed while reading the body is a ConnectionError", async () => {
    const mock = mockFetch(() => {
      const body = new ReadableStream<Uint8Array>({
        start(controller) {
          controller.enqueue(new TextEncoder().encode('{"id":'));
          controller.error(new TypeError("terminated", { cause: socketError().cause }));
        },
      });
      return new Response(body, { status: 200, headers: { "content-type": "application/json" } });
    });
    const error = await failure(BUFFERED[0].call(client(mock), { idempotencyKey: KEY }));
    expect(error).toBeInstanceOf(ConnectionError);
    expect(mock.calls).toHaveLength(1);
  });

  it("a non-network error thrown by fetch is left unchanged", async () => {
    const boom = new Error("boom");
    const mock = mockFetch(() => {
      throw boom;
    });
    const error = await failure(BUFFERED[0].call(client(mock), { idempotencyKey: KEY }));
    expect(error).toBe(boom);
  });

  it.each(BUFFERED)("an SDK timeout on $name is a RequestTimeoutError after 1 request", async ({
    call,
  }) => {
    const mock = mockFetch(
      (_r, signal) =>
        new Promise<Response>((_resolve, reject) => {
          signal?.addEventListener("abort", () => reject(signal.reason), { once: true });
        }),
    );
    const error = await failure(call(client(mock), { idempotencyKey: KEY, timeout: 30 }));
    expect(error).toBeInstanceOf(RequestTimeoutError);
    expect(mock.calls).toHaveLength(1);
  });

  it("a caller abort still throws signal.reason unchanged", async () => {
    const mock = mockFetch(
      (_r, signal) =>
        new Promise<Response>((_resolve, reject) => {
          signal?.addEventListener("abort", () => reject(signal.reason), { once: true });
        }),
    );
    const controller = new AbortController();
    const reason = new Error("caller gave up");
    setTimeout(() => controller.abort(reason), 10);
    const error = await failure(
      BUFFERED[0].call(client(mock), { idempotencyKey: KEY, signal: controller.signal }),
    );
    expect(error).toBe(reason);
    expect(mock.calls).toHaveLength(1);
  });

  it.each(BUFFERED)("a 503 on $name is not retried", async ({ call }) => {
    const mock = mockFetch(() => json(503, { detail: "unavailable" }));
    const error = await failure(call(client(mock), { idempotencyKey: KEY }));
    expect(error).toBeInstanceOf(UpstreamProviderError);
    expect(mock.calls).toHaveLength(1);
  });

  it("a 429 with a key is not retried", async () => {
    const mock = mockFetch(() => json(429, { detail: "slow down" }, { "Retry-After": "1" }));
    await failure(BUFFERED[0].call(client(mock), { idempotencyKey: KEY }));
    expect(mock.calls).toHaveLength(1);
  });
});

describe("deterministic serialization", () => {
  it.each(BUFFERED)("two identical $name calls send byte-equal bodies and headers", async ({
    call,
  }) => {
    const mock = mockFetch((r) => ok(r));
    const c = new OtariClient({
      apiBase: "http://gw.test",
      apiKey: "vk",
      fetch: mock.fetch,
      defaultHeaders: { "Otari-Tags": "a,b", "Otari-Router": "r" },
    });
    await call(c, { idempotencyKey: KEY });
    await call(c, { idempotencyKey: KEY });
    expect(mock.calls).toHaveLength(2);
    const [first, second] = mock.calls;
    expect(second.body).toBe(first.body);
    expect(second.headers).toEqual(first.headers);
    for (const header of [
      "otari-conversation-id",
      "otari-code-execution",
      "otari-web-search",
      "otari-web-fetch",
      "anthropic-beta",
    ]) {
      expect(first.headers).not.toHaveProperty(header);
    }
    expect(first.headers["otari-tags"]).toBe("a,b");
  });
});

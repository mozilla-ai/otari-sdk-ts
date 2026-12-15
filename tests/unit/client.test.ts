/**
 * Tests for the OtariClient (generated-core shell).
 *
 * Mirrors the Python reference's test rewrite: everything is mocked at the
 * single transport seam — the `fetch` implementation passed to the client (and
 * shared by the generated core, the SSE streaming shim, and the control-plane).
 * We assert method/URL/headers per auth mode, request-body shaping, typed
 * response parsing, the status -> typed-error table, and the SSE shim against
 * mocked `text/event-stream` bytes.
 *
 * Note: there is no LLM provider key in this sandbox, so a real streamed chat
 * cannot be exercised end-to-end. Chat-streaming coverage is mocked bytes only.
 */

import { beforeEach, describe, expect, it, vi } from "vitest";
import { OtariClient } from "../../src/client.js";
import {
  AuthenticationError,
  BatchNotCompleteError,
  GatewayTimeoutError,
  InsufficientFundsError,
  ModelNotFoundError,
  OtariError,
  RateLimitError,
  UnsupportedCapabilityError,
  UpstreamProviderError,
} from "../../src/errors.js";
import type { MessageResponse } from "../../src/types.js";
import { admin, app, envAdmin, expectAuth, hosted, isolateAuthEnv } from "./authHelpers.js";

beforeEach(isolateAuthEnv);

// ---------------------------------------------------------------------------
// Transport mock: a fake `fetch` that records the last request and serves a
// canned JSON or SSE response.
// ---------------------------------------------------------------------------

interface RecordedRequest {
  method: string;
  url: string;
  headers: Record<string, string>;
  body: unknown;
}

interface FetchMock {
  fetch: typeof fetch;
  last: RecordedRequest;
  calls: RecordedRequest[];
}

function headersToObject(init?: HeadersInit): Record<string, string> {
  const out: Record<string, string> = {};
  if (!init) return out;
  new Headers(init).forEach((value, key) => {
    out[key] = value;
  });
  return out;
}

/** Build a mock fetch returning a JSON body with the given status/headers. */
function jsonFetch(status: number, body: unknown, headers: Record<string, string> = {}): FetchMock {
  const mock: FetchMock = {
    last: { method: "", url: "", headers: {}, body: undefined },
    calls: [],
    fetch: (async (url: string, init?: RequestInit) => {
      const rec: RecordedRequest = {
        method: init?.method ?? "GET",
        url: String(url),
        headers: headersToObject(init?.headers),
        body: init?.body ? JSON.parse(init.body as string) : undefined,
      };
      mock.last = rec;
      mock.calls.push(rec);
      return new Response(body == null ? null : JSON.stringify(body), {
        status,
        headers: { "content-type": "application/json", ...headers },
      });
    }) as unknown as typeof fetch,
  };
  return mock;
}

/** Build a `text/event-stream` body from JSON event strings + the DONE sentinel. */
function sseBody(...events: string[]): string {
  return `${events.map((e) => `data: ${e}\n\n`).join("")}data: [DONE]\n\n`;
}

/** Build a mock fetch returning a streamed SSE body. */
function sseFetch(status: number, body: string, headers: Record<string, string> = {}): FetchMock {
  const mock: FetchMock = {
    last: { method: "", url: "", headers: {}, body: undefined },
    calls: [],
    fetch: (async (url: string, init?: RequestInit) => {
      const rec: RecordedRequest = {
        method: init?.method ?? "GET",
        url: String(url),
        headers: headersToObject(init?.headers),
        body: init?.body ? JSON.parse(init.body as string) : undefined,
      };
      mock.last = rec;
      mock.calls.push(rec);
      return new Response(body, {
        status,
        headers: { "content-type": "text/event-stream", ...headers },
      });
    }) as unknown as typeof fetch,
  };
  return mock;
}

// ---------------------------------------------------------------------------
// Response fixtures (validated against the generated models)
// ---------------------------------------------------------------------------

const CHAT_RESPONSE = {
  id: "chatcmpl-1",
  object: "chat.completion",
  created: 1,
  model: "openai:gpt-4o-mini",
  choices: [{ index: 0, finish_reason: "stop", message: { role: "assistant", content: "Hi" } }],
};

const EMBEDDING_RESPONSE = {
  object: "list",
  model: "openai:text-embedding-3-small",
  data: [{ object: "embedding", index: 0, embedding: [0.1, 0.2] }],
  usage: { prompt_tokens: 1, total_tokens: 1 },
};

const RERANK_RESPONSE = { id: "rerank-1", results: [{ index: 0, relevance_score: 0.9 }] };

const MESSAGE_RESPONSE = {
  id: "msg-1",
  type: "message",
  role: "assistant",
  model: "anthropic:claude-3-5-sonnet",
  content: [{ type: "text", text: "Hi" }],
  usage: { input_tokens: 1, output_tokens: 1 },
};

const COUNT_TOKENS_RESPONSE = { input_tokens: 42 };

const MODERATION_RESPONSE = {
  id: "modr-1",
  model: "openai:omni-moderation-latest",
  results: [{ flagged: false, categories: {}, category_scores: {} }],
};

const MODELS_RESPONSE = {
  object: "list",
  data: [{ id: "openai:gpt-4o", object: "model", created: 1, owned_by: "openai" }],
};

// ---------------------------------------------------------------------------
// Constructor / auth-mode wiring
// ---------------------------------------------------------------------------

describe("OtariClient constructor", () => {
  it("throws when apiBase is missing and no env/platform token is set", () => {
    expect(() => new OtariClient()).toThrow("api_base is required");
  });

  it("uses apiBase from options", () => {
    const client = new OtariClient({ apiBase: "http://localhost:8000" });
    expect((client as unknown as { baseURL: string }).baseURL).toBe("http://localhost:8000/api/v1");
    expect((client as unknown as { gatewayRoot: string }).gatewayRoot).toBe(
      "http://localhost:8000",
    );
  });

  it("does not rewrite an apiBase that already carries the API prefix", () => {
    // apiBase is an origin, so a value carrying the prefix is duplicated rather
    // than silently corrected. Nothing in the client normalizes it away.
    const client = new OtariClient({ apiBase: "http://localhost:8000/api/v1" });
    expect((client as unknown as { gatewayRoot: string }).gatewayRoot).toBe(
      "http://localhost:8000/api/v1",
    );
    expect((client as unknown as { baseURL: string }).baseURL).toBe(
      "http://localhost:8000/api/v1/api/v1",
    );
  });

  it("strips trailing slash", () => {
    const client = new OtariClient({ apiBase: "http://localhost:8000/" });
    expect((client as unknown as { baseURL: string }).baseURL).toBe("http://localhost:8000/api/v1");
  });
});

const gateway = "http://127.0.0.1:8000";
const us = "https://api.otari.ai";
const eu = "https://eu.api.otari.ai";

function expectRequest(mock: FetchMock, url: string, marker: string) {
  expect(mock.calls.length).toBe(1);
  expectAuth(mock.last.url, new Headers(mock.last.headers), url, marker);
}

describe("OtariClient auth modes", () => {
  it.each([
    ["hosted_default", "option", us],
    ["hosted_default", "env", us],
    ["hosted_eu_override", "option", eu],
    ["hosted_eu_override", "env", eu],
    ["explicit_origin_over_env", "option", gateway],
    // README Authentication: a stale hosted token can reach a custom OTARI_API_BASE.
    ["mixed_env_credentials", "env", gateway],
  ])("%s (%s)", async (name, source, origin) => {
    const mock = jsonFetch(200, CHAT_RESPONSE);
    const apiBase = origin === us ? undefined : origin;
    if (source === "env") {
      vi.stubEnv("OTARI_AI_TOKEN", hosted);
      vi.stubEnv("OTARI_API_BASE", apiBase);
    }
    if (name === "explicit_origin_over_env") vi.stubEnv("OTARI_API_BASE", eu);
    if (name === "mixed_env_credentials") vi.stubEnv("OTARI_API_KEY", app);
    const client = new OtariClient({
      ...(source === "option" ? { platformToken: hosted, apiBase } : {}),
      fetch: mock.fetch,
    });
    expect(client.platformMode).toBe(true);
    await client.completion({ model: "m", messages: [{ role: "user", content: "Hi" }] });
    expectRequest(mock, `${origin}/api/v1/chat/completions`, hosted);
  });

  it("self_hosted_env_only", async () => {
    vi.stubEnv("OTARI_API_BASE", gateway);
    vi.stubEnv("OTARI_API_KEY", app);
    const mock = jsonFetch(200, CHAT_RESPONSE);
    const client = new OtariClient({ fetch: mock.fetch });
    expect(client.platformMode).toBe(false);
    await client.completion({ model: "m", messages: [] });
    expectRequest(mock, `${gateway}/api/v1/chat/completions`, app);
  });

  describe.each([
    ["hosted_eu_override", eu, hosted],
    ["explicit_self_hosted_with_stale_hosted_token", gateway, app],
  ])("%s", (_name, origin, marker) => {
    it.each(["audio/speech", "chat/completions"])("posts to %s", async (path) => {
      vi.stubEnv("OTARI_AI_TOKEN", hosted);
      vi.stubEnv("OTARI_API_BASE", us);
      const streaming = path === "chat/completions";
      const mock = streaming ? sseFetch(200, sseBody()) : jsonFetch(200, null);
      const client = new OtariClient({
        apiBase: origin,
        apiKey: marker === app ? app : undefined,
        fetch: mock.fetch,
      });
      expect(client.platformMode).toBe(marker === hosted);
      if (streaming) {
        const stream = await client.completion({ model: "m", messages: [], stream: true });
        expect((await stream[Symbol.asyncIterator]().next()).done).toBe(true);
      } else {
        await client.speech({ model: "m", input: "Hi", voice: "alloy" });
      }
      expectRequest(mock, `${origin}/api/v1/${path}`, marker);
    });
  });

  // Whether empty strings should count as unset remains an open cross-SDK precedence question.
  it.each(["OTARI_ADMIN_KEY", "adminKey", "OTARI_API_BASE"])("fails closed for empty %s", (key) => {
    if (key !== "adminKey") vi.stubEnv(key, "");
    const mock = jsonFetch(200, null);
    const create = () =>
      new OtariClient({
        platformToken: hosted,
        adminKey: key === "adminKey" ? "" : undefined,
        fetch: mock.fetch,
      });
    if (key === "OTARI_API_BASE") {
      expect(create).toThrow("api_base is required");
    } else {
      const client = create();
      expect(() => client.controlPlane).toThrow(OtariError);
    }
    expect(mock.calls.length).toBe(0);
  });

  // #92: an explicit app key rules out platform fallback for management too.
  it.each([
    "env",
    "option",
  ])("explicit_self_hosted_with_stale_hosted_token (%s)", async (source) => {
    if (source === "env") vi.stubEnv("OTARI_AI_TOKEN", hosted);
    const mock = jsonFetch(200, CHAT_RESPONSE);
    const client = new OtariClient({
      apiBase: gateway,
      apiKey: app,
      platformToken: source === "option" ? hosted : undefined,
      fetch: mock.fetch,
    });
    expect(client.platformMode).toBe(false);
    expect(() => client.controlPlane).toThrow(OtariError);
    expect(mock.calls.length).toBe(0);
    await client.completion({ model: "m", messages: [{ role: "user", content: "Hi" }] });
    expectRequest(mock, `${gateway}/api/v1/chat/completions`, app);
  });
});

// ---------------------------------------------------------------------------
// Request shaping + typed response parsing
// ---------------------------------------------------------------------------

describe("OtariClient.completion", () => {
  it("returns a typed ChatCompletion and shapes the request", async () => {
    const mock = jsonFetch(200, CHAT_RESPONSE);
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    const result = await client.completion({
      model: "openai:gpt-4o-mini",
      messages: [{ role: "user", content: "Hi" }],
      temperature: 0.5,
    });
    expect(result.choices?.[0]?.message?.content).toBe("Hi");
    expect(mock.last.method).toBe("POST");
    expect(mock.last.url).toMatch(/\/api\/v1\/chat\/completions$/);
    expect((mock.last.body as Record<string, unknown>).model).toBe("openai:gpt-4o-mini");
    expect((mock.last.body as Record<string, unknown>).temperature).toBe(0.5);
    expect(mock.last.headers["otari-key"]).toBe("Bearer vk");
  });

  it("sends snake_case params unchanged and keeps typed response parsing", async () => {
    const mock = jsonFetch(200, CHAT_RESPONSE);
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    const params = {
      model: "openai:gpt-4o-mini",
      messages: [{ role: "user", content: "Hi" }],
      max_tokens: 100,
      top_p: 0.9,
    };

    const result = await client.completion(params);

    expect(mock.last.body).toEqual(params);
    expect(Object.keys(mock.last.body as Record<string, unknown>)).not.toContain("maxTokens");
    // The response is still normalized through the generated model: the wire's
    // snake_case `finish_reason` surfaces as the typed `finishReason`.
    expect(result.choices[0].finishReason).toBe("stop");
  });
});

describe("OtariClient.response", () => {
  it("sends snake_case params without camelCase aliases", async () => {
    const mock = jsonFetch(200, { output_text: "", output: [] });
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    const params = {
      model: "openai:gpt-4o-mini",
      input: [],
      prompt_cache_key: "cache-key",
      max_output_tokens: 100,
      previous_response_id: "response-id",
      top_p: 1,
    };

    await client.response(params);

    expect(mock.last.body).toEqual(params);
    expect(Object.keys(mock.last.body as Record<string, unknown>)).not.toContain("promptCacheKey");
  });
});

describe("OtariClient.withResponseMetadata", () => {
  const chat = { model: "m", messages: [] };
  const responses = { model: "m", input: [] };
  const messages = { model: "m", messages: [], max_tokens: 32 };
  const output = { output_text: "Hi", output: [] };

  const cases = [
    {
      endpoint: "completion",
      body: CHAT_RESPONSE,
      data: { id: "chatcmpl-1" },
      event: {
        id: "chunk-id",
        object: "chat.completion.chunk",
        model: "m",
        created: 1,
        choices: [{ index: 0, delta: { content: "Hi" } }],
      },
      buffered: (client: OtariClient) => client.withResponseMetadata.completion(chat),
      streaming: (client: OtariClient) =>
        client.withResponseMetadata.completion({ ...chat, stream: true }),
    },
    {
      endpoint: "response",
      body: output,
      data: output,
      event: { type: "response.output_text.delta", delta: "Hi" },
      buffered: (client: OtariClient) => client.withResponseMetadata.response(responses),
      streaming: (client: OtariClient) =>
        client.withResponseMetadata.response({ ...responses, stream: true }),
    },
    {
      endpoint: "message",
      body: MESSAGE_RESPONSE,
      data: { id: "msg-1" },
      event: { type: "content_block_delta", delta: { type: "text_delta", text: "Hi" } },
      buffered: (client: OtariClient) => client.withResponseMetadata.message(messages),
      streaming: (client: OtariClient) =>
        client.withResponseMetadata.message({ ...messages, stream: true }),
    },
  ];

  it.each(cases)("returns request metadata alongside $endpoint data", async ({
    body,
    data,
    buffered,
  }) => {
    const mock = jsonFetch(200, body, {
      "otari-request-id": "gateway-request-id",
      "Otari-Attempt-ID": "different-attempt-id",
    });
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });

    const result = await buffered(client);
    expect(result.requestId).toBe("gateway-request-id");
    expect(result.data).toMatchObject(data);
    expect(mock.calls).toHaveLength(1);
  });

  it.each(cases)("exposes the $endpoint request ID before iteration", async ({
    event,
    streaming,
  }) => {
    const mock = sseFetch(200, sseBody(JSON.stringify(event)), { "Otari-Request-ID": "stream-id" });
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      platformToken: "tk",
      fetch: mock.fetch,
    });

    const stream = await streaming(client);
    expect(stream.requestId).toBe("stream-id");
    expect(mock.last.headers.authorization).toBe("Bearer tk");
    const events = await Array.fromAsync<unknown>(stream);
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject(event);
  });

  it("returns null for a missing ID, even when an attempt ID is present", async () => {
    const headers = { "Otari-Attempt-ID": "attempt-id" };
    const options = { apiBase: "http://localhost:8000", apiKey: "vk" };
    const buffered = new OtariClient({ ...options, fetch: jsonFetch(200, output, headers).fetch });
    const streaming = new OtariClient({
      ...options,
      fetch: sseFetch(200, sseBody(), headers).fetch,
    });

    const response = await buffered.withResponseMetadata.response(responses);
    expect(response.requestId).toBeNull();
    const stream = await streaming.withResponseMetadata.response({ ...responses, stream: true });
    expect(stream.requestId).toBeNull();
    expect(await Array.fromAsync(stream)).toEqual([]);
  });

  it("preserves typed errors on the generated and streaming request paths", async () => {
    const mock = jsonFetch(429, { detail: "rate limited" });
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });

    await expect(client.withResponseMetadata.message(messages)).rejects.toBeInstanceOf(
      RateLimitError,
    );
    await expect(
      client.withResponseMetadata.completion({ ...chat, stream: true }),
    ).rejects.toBeInstanceOf(RateLimitError);
  });
});

describe("OtariClient.embedding", () => {
  it("returns a typed embedding", async () => {
    const mock = jsonFetch(200, EMBEDDING_RESPONSE);
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    const result = await client.embedding({
      model: "openai:text-embedding-3-small",
      input: "hello",
    });
    expect(result.data?.[0]?.embedding).toEqual([0.1, 0.2]);
    expect(mock.last.url).toMatch(/\/api\/v1\/embeddings$/);
    expect((mock.last.body as Record<string, unknown>).input).toBe("hello");
  });
});

describe("OtariClient.rerank", () => {
  it("returns a typed rerank response", async () => {
    const mock = jsonFetch(200, RERANK_RESPONSE);
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    const result = await client.rerank({ model: "m", query: "q", documents: ["a", "b"] });
    expect(result.results?.[0]?.relevanceScore).toBe(0.9);
    expect(mock.last.url).toMatch(/\/api\/v1\/rerank$/);
    expect((mock.last.body as Record<string, unknown>).documents).toEqual(["a", "b"]);
  });
});

describe("OtariClient.message", () => {
  it("returns a typed MessageResponse from /messages", async () => {
    const mock = jsonFetch(200, MESSAGE_RESPONSE);
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    const result = (await client.message({
      model: "anthropic:claude-3-5-sonnet",
      messages: [{ role: "user", content: "Hi" }],
      max_tokens: 64,
    })) as { id: string };
    expect(result.id).toBe("msg-1");
    expect(mock.last.url).toMatch(/\/api\/v1\/messages$/);
    expect((mock.last.body as Record<string, unknown>).max_tokens).toBe(64);
    expect((mock.last.body as Record<string, unknown>).model).toBe("anthropic:claude-3-5-sonnet");
  });
});

describe("OtariClient.message content blocks", () => {
  it("deserializes a text block without inventing a tools field", async () => {
    const mock = jsonFetch(200, { ...MESSAGE_RESPONSE, stop_reason: "end_turn" });
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    const result = (await client.message({
      model: "anthropic:claude-3-5-sonnet",
      messages: [{ role: "user", content: "Hi" }],
      max_tokens: 64,
    })) as MessageResponse;
    expect(result.stopReason).toBe("end_turn");
    expect(result.content[0].text).toBe("Hi");
    expect("tools" in result.content[0]).toBe(false);
  });

  it("keeps the tools of an mcp_tool_listing block", async () => {
    const mock = jsonFetch(200, {
      ...MESSAGE_RESPONSE,
      content: [
        { type: "mcp_tool_listing", id: "l1", mcp_server_name: "s", tools: [] },
        { type: "text", text: "Hi" },
      ],
    });
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    const result = (await client.message({
      model: "anthropic:claude-3-5-sonnet",
      messages: [{ role: "user", content: "Hi" }],
      max_tokens: 64,
    })) as MessageResponse;
    expect(result.content[0].tools).toEqual([]);
    expect(result.content[0].type).toBe("mcp_tool_listing");
    expect(result.content[0].id).toBe("l1");
    expect("tools" in result.content[1]).toBe(false);
  });
});

describe("OtariClient.countTokens", () => {
  it("returns a typed CountTokensResponse from /messages/count_tokens", async () => {
    const mock = jsonFetch(200, COUNT_TOKENS_RESPONSE);
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    const result = await client.countTokens({
      model: "anthropic:claude-3-5-sonnet",
      messages: [{ role: "user", content: "Hi" }],
    });
    expect(result.inputTokens).toBe(42);
    expect(mock.last.url).toMatch(/\/api\/v1\/messages\/count_tokens$/);
    expect((mock.last.body as Record<string, unknown>).model).toBe("anthropic:claude-3-5-sonnet");
    expect((mock.last.body as Record<string, unknown>).max_tokens).toBeUndefined();
  });
});

describe("OtariClient.moderation", () => {
  it("exposes the documented moderation fields alongside the generated aliases", async () => {
    const decision = {
      flagged: false,
      categories: { violence: false },
      category_scores: { violence: 0.1 },
      category_applied_input_types: { violence: ["text"] },
      provider_raw: { label: "safe" },
    };
    const mock = jsonFetch(200, { ...MODERATION_RESPONSE, results: [decision] });
    const client = new OtariClient({ apiBase: "http://localhost:8000", fetch: mock.fetch });
    const result = await client.moderation({ model: "m", input: "text", includeRaw: true });
    expect(result.results[0]).toMatchObject({
      ...decision,
      providerRaw: decision.provider_raw,
      categoryScores: decision.category_scores,
      categoryAppliedInputTypes: decision.category_applied_input_types,
    });
  });

  it("returns a typed moderation response", async () => {
    const mock = jsonFetch(200, MODERATION_RESPONSE);
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    const result = await client.moderation({ model: "m", input: "text" });
    expect(result.results[0].flagged).toBe(false);
    expect(mock.last.url).toMatch(/\/api\/v1\/moderations$/);
  });
});

const IMAGE_RESPONSE = {
  created: 1,
  data: [{ url: "https://example.com/cat.png" }],
};

const TRANSCRIPTION_RESPONSE = { text: "hello world" };

/** Build a mock fetch returning a binary body with the given content-type. */
function bytesFetch(status: number, bytes: Uint8Array, contentType = "audio/mpeg"): FetchMock {
  const mock: FetchMock = {
    last: { method: "", url: "", headers: {}, body: undefined },
    calls: [],
    fetch: (async (url: string, init?: RequestInit) => {
      const rec: RecordedRequest = {
        method: init?.method ?? "GET",
        url: String(url),
        headers: headersToObject(init?.headers),
        body: init?.body,
      };
      mock.last = rec;
      mock.calls.push(rec);
      return new Response(bytes, {
        status,
        headers: { "content-type": contentType },
      });
    }) as unknown as typeof fetch,
  };
  return mock;
}

/** Build a mock fetch that records the raw (unparsed) body, returning JSON. */
function rawBodyJsonFetch(status: number, body: unknown): FetchMock {
  const mock: FetchMock = {
    last: { method: "", url: "", headers: {}, body: undefined },
    calls: [],
    fetch: (async (url: string, init?: RequestInit) => {
      const rec: RecordedRequest = {
        method: init?.method ?? "GET",
        url: String(url),
        headers: headersToObject(init?.headers),
        body: init?.body,
      };
      mock.last = rec;
      mock.calls.push(rec);
      return new Response(body == null ? null : JSON.stringify(body), {
        status,
        headers: { "content-type": "application/json" },
      });
    }) as unknown as typeof fetch,
  };
  return mock;
}

describe("OtariClient.imageGeneration", () => {
  it("returns the typed ImagesResponse and shapes the request", async () => {
    const mock = jsonFetch(200, IMAGE_RESPONSE);
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    const result = await client.imageGeneration({
      model: "openai:dall-e-3",
      prompt: "a cat",
      size: "1024x1024",
    });
    expect(result.created).toBe(1);
    expect(result.data?.[0].url).toBe("https://example.com/cat.png");
    expect(mock.last.method).toBe("POST");
    expect(mock.last.url).toMatch(/\/api\/v1\/images\/generations$/);
    expect((mock.last.body as Record<string, unknown>).model).toBe("openai:dall-e-3");
    expect((mock.last.body as Record<string, unknown>).prompt).toBe("a cat");
    expect((mock.last.body as Record<string, unknown>).size).toBe("1024x1024");
    expect(mock.last.headers["otari-key"]).toBe("Bearer vk");
  });

  it("maps an error status to a typed error", async () => {
    const mock = jsonFetch(404, { detail: "no such model" });
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    await expect(
      client.imageGeneration({ model: "openai:missing", prompt: "x" }),
    ).rejects.toBeInstanceOf(ModelNotFoundError);
  });
});

describe("OtariClient.speech", () => {
  it("returns raw audio bytes and posts JSON with the auth header", async () => {
    const audio = new Uint8Array([1, 2, 3, 4]);
    const mock = bytesFetch(200, audio);
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    const result = await client.speech({
      model: "openai:tts-1",
      input: "hello",
      voice: "alloy",
    });
    expect(result).toBeInstanceOf(Uint8Array);
    expect([...result]).toEqual([1, 2, 3, 4]);
    expect(mock.last.method).toBe("POST");
    expect(mock.last.url).toMatch(/\/api\/v1\/audio\/speech$/);
    expect(mock.last.headers["otari-key"]).toBe("Bearer vk");
    expect(mock.last.headers["content-type"]).toBe("application/json");
    const sentBody = JSON.parse(mock.last.body as string) as Record<string, unknown>;
    expect(sentBody.input).toBe("hello");
    expect(sentBody.voice).toBe("alloy");
  });

  it("sends Bearer Authorization in platform mode", async () => {
    const mock = bytesFetch(200, new Uint8Array([9]));
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      platformToken: "tk",
      fetch: mock.fetch,
    });
    await client.speech({ model: "openai:tts-1", input: "hi", voice: "alloy" });
    expect(mock.last.headers.authorization).toBe("Bearer tk");
  });

  it("maps a 429 error to RateLimitError", async () => {
    const mock = jsonFetch(429, { detail: "slow down" });
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    await expect(
      client.speech({ model: "openai:tts-1", input: "hi", voice: "alloy" }),
    ).rejects.toBeInstanceOf(RateLimitError);
  });
});

describe("OtariClient.transcription", () => {
  it("uploads multipart and returns the parsed JSON", async () => {
    const mock = rawBodyJsonFetch(200, TRANSCRIPTION_RESPONSE);
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    const result = await client.transcription({
      model: "openai:whisper-1",
      file: new Uint8Array([1, 2, 3]),
      filename: "clip.mp3",
      language: "en",
    });
    expect(result.json).toEqual({ text: "hello world" });
    expect(result.text).toBeUndefined();
    expect(mock.last.method).toBe("POST");
    expect(mock.last.url).toMatch(/\/api\/v1\/audio\/transcriptions$/);
    expect(mock.last.headers["otari-key"]).toBe("Bearer vk");
    // multipart: the body is a FormData instance and Content-Type is left unset
    // so fetch can attach the boundary.
    expect(mock.last.body).toBeInstanceOf(FormData);
    const form = mock.last.body as FormData;
    expect(form.get("model")).toBe("openai:whisper-1");
    expect(form.get("language")).toBe("en");
    const file = form.get("file");
    expect(file).toBeInstanceOf(Blob);
    expect((file as File).name).toBe("clip.mp3");
  });

  it("returns raw text for text response formats", async () => {
    const mock: FetchMock = {
      last: { method: "", url: "", headers: {}, body: undefined },
      calls: [],
      fetch: (async (url: string, init?: RequestInit) => {
        mock.last = {
          method: init?.method ?? "GET",
          url: String(url),
          headers: headersToObject(init?.headers),
          body: init?.body,
        };
        return new Response("plain transcript", {
          status: 200,
          headers: { "content-type": "text/plain" },
        });
      }) as unknown as typeof fetch,
    };
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    const result = await client.transcription({
      model: "openai:whisper-1",
      file: new Uint8Array([1]),
      response_format: "text",
    });
    expect(result.text).toBe("plain transcript");
    expect(result.json).toBeUndefined();
  });

  it("maps an error status to a typed error", async () => {
    // The multipart body is FormData, so use a mock that does not JSON-parse it.
    const mock = rawBodyJsonFetch(402, { detail: "no funds" });
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    await expect(
      client.transcription({ model: "openai:whisper-1", file: new Uint8Array([1]) }),
    ).rejects.toBeInstanceOf(InsufficientFundsError);
  });
});

describe("OtariClient.listModels", () => {
  it("returns typed model objects", async () => {
    const mock = jsonFetch(200, MODELS_RESPONSE);
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    const models = await client.listModels();
    expect(models[0].id).toBe("openai:gpt-4o");
    expect(mock.last.url).toMatch(/\/api\/v1\/models$/);
  });
});

// ---------------------------------------------------------------------------
// Error mapping (generated ResponseError -> typed otari errors), both modes
// ---------------------------------------------------------------------------

describe("OtariClient error mapping", () => {
  it.each([
    [401, AuthenticationError],
    [403, AuthenticationError],
    [402, InsufficientFundsError],
    [404, ModelNotFoundError],
    [429, RateLimitError],
    [502, UpstreamProviderError],
    [503, UpstreamProviderError],
    [504, GatewayTimeoutError],
    [418, OtariError],
  ])("maps status %i to the typed error", async (status, ErrorClass) => {
    const mock = jsonFetch(status, { detail: "boom" });
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    await expect(
      client.completion({ model: "m", messages: [{ role: "user", content: "Hi" }] }),
    ).rejects.toMatchObject({ constructor: ErrorClass, statusCode: status });
  });

  it("maps the same table in platform mode too", async () => {
    const mock = jsonFetch(402, { detail: "no funds" });
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      platformToken: "tk",
      fetch: mock.fetch,
    });
    await expect(
      client.completion({ model: "m", messages: [{ role: "user", content: "Hi" }] }),
    ).rejects.toBeInstanceOf(InsufficientFundsError);
  });

  it.each([
    [{ error: { message: "context length exceeded" } }, "context length exceeded"],
    [{ error: { type: "invalid_request_error" } }, '{"type":"invalid_request_error"}'],
  ])("extracts a useful message from error envelopes", async (body, message) => {
    const mock = jsonFetch(400, body);
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    await expect(client.response({ model: "openai:gpt-4o-mini", input: [] })).rejects.toThrow(
      message,
    );
  });

  it("carries retry-after on 429", async () => {
    const mock = jsonFetch(429, { detail: "slow down" }, { "retry-after": "30" });
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    await expect(
      client.completion({ model: "m", messages: [{ role: "user", content: "Hi" }] }),
    ).rejects.toMatchObject({ retryAfter: "30" });
  });

  it("includes attempt_id in the message", async () => {
    const mock = jsonFetch(402, { detail: "no funds" }, { "Otari-Attempt-ID": "abc-123" });
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    await expect(
      client.completion({ model: "m", messages: [{ role: "user", content: "Hi" }] }),
    ).rejects.toThrow(/attempt_id=abc-123/);
  });

  it("maps unsupported-moderation 400 in any mode", async () => {
    const mock = jsonFetch(400, { detail: "Provider anthropic does not support moderation" });
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    await expect(
      client.moderation({ model: "anthropic:claude", input: "text" }),
    ).rejects.toMatchObject({
      constructor: UnsupportedCapabilityError,
      provider: "anthropic",
      capability: "moderation",
    });
  });

  it("maps 409 to BatchNotCompleteError with batchId/status", async () => {
    const mock = jsonFetch(409, {
      detail: "Batch 'batch_abc' is not yet complete (status: in_progress)",
    });
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    try {
      await client.retrieveBatchResults("batch_abc", "openai");
      expect.unreachable("should have thrown");
    } catch (err) {
      expect(err).toBeInstanceOf(BatchNotCompleteError);
      expect((err as BatchNotCompleteError).batchId).toBe("batch_abc");
      expect((err as BatchNotCompleteError).batchStatus).toBe("in_progress");
    }
  });
});

// ---------------------------------------------------------------------------
// SSE streaming shim (chat = must-have; mocked bytes only)
// ---------------------------------------------------------------------------

describe("OtariClient chat streaming", () => {
  const chunk1 =
    '{"id":"c","object":"chat.completion.chunk","created":1,"model":"m",' +
    '"choices":[{"index":0,"delta":{"role":"assistant","content":"He"}}]}';
  const chunk2 =
    '{"id":"c","object":"chat.completion.chunk","created":1,"model":"m",' +
    '"choices":[{"index":0,"delta":{"content":"llo"}}]}';

  it("yields typed chunks and stops on [DONE]", async () => {
    const mock = sseFetch(200, sseBody(chunk1, chunk2));
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    const stream = await client.completion({
      model: "m",
      messages: [{ role: "user", content: "Hi" }],
      stream: true,
    });

    const contents: (string | null | undefined)[] = [];
    for await (const c of stream) {
      contents.push(c.choices?.[0]?.delta?.content);
    }
    expect(contents).toEqual(["He", "llo"]);
    expect(mock.last.headers.accept).toBe("text/event-stream");
    expect(mock.last.headers["otari-key"]).toBe("Bearer vk");
    expect((mock.last.body as Record<string, unknown>).stream).toBe(true);
  });

  it("sends Bearer Authorization when streaming in platform mode", async () => {
    const mock = sseFetch(200, sseBody(chunk1));
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      platformToken: "tk",
      fetch: mock.fetch,
    });
    const stream = await client.completion({
      model: "m",
      messages: [{ role: "user", content: "Hi" }],
      stream: true,
    });
    for await (const _ of stream) {
      // drain
    }
    expect(mock.last.headers.authorization).toBe("Bearer tk");
  });

  it("maps a failed streaming response to a typed error", async () => {
    const mock = jsonFetch(429, { detail: "rate limited" });
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    await expect(
      client.completion({ model: "m", messages: [{ role: "user", content: "Hi" }], stream: true }),
    ).rejects.toBeInstanceOf(RateLimitError);
  });

  it("throws when the stream ends before [DONE] without a finish_reason", async () => {
    const mock = sseFetch(200, `data: ${chunk1}\n\n`);
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    const stream = await client.completion({
      model: "m",
      messages: [{ role: "user", content: "Hi" }],
      stream: true,
    });

    const contents: (string | null | undefined)[] = [];
    await expect(async () => {
      for await (const c of stream) {
        contents.push(c.choices?.[0]?.delta?.content);
      }
    }).rejects.toThrow(/truncated/);
    expect(contents).toEqual(["He"]);
  });

  it("ends cleanly without [DONE] once a choice reported a finish_reason", async () => {
    const last =
      '{"id":"c","object":"chat.completion.chunk","created":1,"model":"m",' +
      '"choices":[{"index":0,"delta":{},"finish_reason":"stop"}]}';
    const mock = sseFetch(200, `data: ${chunk1}\n\ndata: ${last}\n\n`);
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "vk",
      fetch: mock.fetch,
    });
    const stream = await client.completion({
      model: "m",
      messages: [{ role: "user", content: "Hi" }],
      stream: true,
    });

    let count = 0;
    for await (const _ of stream) {
      count++;
    }
    expect(count).toBe(2);
  });

  it("does not require [DONE] on a responses stream", async () => {
    const event = '{"type":"response.completed","response":{"id":"r"}}';
    const mock = sseFetch(200, `event: response.completed\ndata: ${event}\n\n`);
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      platformToken: "tk",
      fetch: mock.fetch,
    });
    const stream = (await client.response({
      model: "m",
      input: "Hi",
      stream: true,
    })) as AsyncIterable<unknown>;

    const events: unknown[] = [];
    for await (const e of stream) {
      events.push(e);
    }
    expect(events).toEqual([JSON.parse(event)]);
    expect(mock.last.headers.authorization).toBe("Bearer tk");
  });
});

// ---------------------------------------------------------------------------
// Batch operations
// ---------------------------------------------------------------------------

describe("OtariClient batch methods", () => {
  const batchResponse = {
    id: "batch_abc123",
    object: "batch",
    status: "validating",
    provider: "openai",
  };

  it("createBatch posts to /api/v1/batches and returns provider", async () => {
    const mock = jsonFetch(200, batchResponse);
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "k",
      fetch: mock.fetch,
    });
    const result = await client.createBatch({
      model: "openai:gpt-4o-mini",
      requests: [{ custom_id: "r1", body: {} }],
    });
    expect(mock.last.url).toMatch(/\/api\/v1\/batches$/);
    expect(mock.last.method).toBe("POST");
    expect(result.provider).toBe("openai");
  });

  it("retrieveBatch sends the provider query param", async () => {
    const mock = jsonFetch(200, batchResponse);
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "k",
      fetch: mock.fetch,
    });
    const result = (await client.retrieveBatch("batch_abc123", "openai")) as Record<
      string,
      unknown
    >;
    expect(result.status).toBe("validating");
    expect(mock.last.url).toContain("/api/v1/batches/batch_abc123");
    expect(mock.last.url).toContain("provider=openai");
    expect(mock.last.method).toBe("GET");
  });

  it("listBatches returns the data array", async () => {
    const mock = jsonFetch(200, { data: [batchResponse, { ...batchResponse, id: "batch_def" }] });
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "k",
      fetch: mock.fetch,
    });
    const result = (await client.listBatches("openai", { after: "cur", limit: 10 })) as Array<{
      id: string;
    }>;
    expect(result).toHaveLength(2);
    expect(mock.last.url).toContain("after=cur");
    expect(mock.last.url).toContain("limit=10");
  });

  it("returns batch JSON with the gateway's snake_case keys", async () => {
    const mock = jsonFetch(200, { ...batchResponse, created_at: 1, input_file_id: "file-1" });
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "k",
      fetch: mock.fetch,
    });
    const result = await client.createBatch({
      model: "openai:gpt-4o-mini",
      requests: [{ custom_id: "r1", body: {} }],
    });
    expect(result.created_at).toBe(1);
    expect(result.input_file_id).toBe("file-1");
    expect(result).not.toHaveProperty("createdAt");
  });

  it("retrieveBatchResults keeps each result as the gateway sent it", async () => {
    const mock = jsonFetch(200, {
      results: [
        {
          custom_id: "r1",
          result: { id: "chatcmpl-1", system_fingerprint: "fp" },
          error: null,
        },
      ],
    });
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "k",
      fetch: mock.fetch,
    });
    const result = await client.retrieveBatchResults("batch_abc123", "openai");
    expect(result.results[0].result?.system_fingerprint).toBe("fp");
  });

  it("retrieveBatchResults maps per-request items", async () => {
    const mock = jsonFetch(200, {
      results: [
        { custom_id: "r1", result: { id: "chatcmpl-1" }, error: null },
        { custom_id: "r2", result: null, error: { code: "rate_limit", message: "..." } },
      ],
    });
    const client = new OtariClient({
      apiBase: "http://localhost:8000",
      apiKey: "k",
      fetch: mock.fetch,
    });
    const result = await client.retrieveBatchResults("batch_abc123", "openai");
    expect(result.results).toHaveLength(2);
    expect(result.results[0].custom_id).toBe("r1");
    expect(result.results[1].error?.code).toBe("rate_limit");
  });
});

// ---------------------------------------------------------------------------
// Control-plane accessor
// ---------------------------------------------------------------------------

describe("OtariClient.controlPlane", () => {
  it.each([
    ["platform", "option", admin],
    ["self-hosted", "option", admin],
    ["platform", "env", envAdmin],
    ["self-hosted", "env", envAdmin],
    ["platform", "fallback", hosted],
  ])("admin_precedence (%s, %s)", async (mode, source, marker) => {
    if (source !== "fallback") vi.stubEnv("OTARI_ADMIN_KEY", envAdmin);
    const mock = jsonFetch(200, []);
    const origin = mode === "platform" ? us : gateway;
    const client = new OtariClient({
      apiBase: origin,
      apiKey: mode === "self-hosted" ? app : undefined,
      platformToken: hosted,
      adminKey: source === "option" ? admin : undefined,
      fetch: mock.fetch,
    });
    await client.controlPlane.keys.list();
    expectRequest(mock, `${origin}/api/v1/keys`, marker);
  });

  it("names the required self-hosted control-plane credentials", () => {
    const client = new OtariClient({ apiBase: "http://localhost:8000", apiKey: "vk" });
    expect(() => client.controlPlane).toThrow(
      /^For self-hosted control-plane access, set adminKey or OTARI_ADMIN_KEY to the gateway master key\. Only platform mode can use the platform token for management\.$/,
    );
  });

  it("is available with an admin key and exposes the API accessors", () => {
    const client = new OtariClient({ apiBase: "http://localhost:8000", adminKey: "master" });
    const cp = client.controlPlane;
    expect(cp.keys).toBeDefined();
    expect(cp.users).toBeDefined();
    expect(cp.budgets).toBeDefined();
    expect(cp.pricing).toBeDefined();
    expect(cp.usage).toBeDefined();
  });
});

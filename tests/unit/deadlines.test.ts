/**
 * Deadlines and cancellation against a real loopback HTTP server.
 *
 * Fixture behaviours (shared spec F2 to F8) are picked by the first path
 * segment of `apiBase`; the second segment is a per-test run ID used by the
 * disconnect probe (F7). Durations are 100 to 300 ms with loose bounds: lower
 * bounds at 0.8 x t, upper bounds below t + 1.5 s.
 */

import { randomUUID } from "node:crypto";
import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import {
  ConnectionError,
  GatewayTimeoutError,
  OtariClient,
  type OtariClientOptions,
  RequestTimeoutError,
  StreamError,
} from "../../src/index.js";

// ---------------------------------------------------------------------------
// Fixture server
// ---------------------------------------------------------------------------

interface Observed {
  requests: number;
  bodies: Record<string, unknown>[];
  closed: Promise<number>;
  markClosed: () => void;
}

const SLOW_MS = 2_000;
const STALL_MS = 10_000;
const TICK_MS = 50;

let server: Server;
let origin = "";
const runs = new Map<string, Observed>();

function observedFor(run: string): Observed {
  let entry = runs.get(run);
  if (!entry) {
    let markClosed = () => {};
    const closed = new Promise<number>((resolve) => {
      markClosed = () => resolve(performance.now());
    });
    entry = { requests: 0, bodies: [], closed, markClosed };
    runs.set(run, entry);
  }
  return entry;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function chatChunk(content: string, finish: string | null = null): string {
  const chunk = {
    id: "c",
    object: "chat.completion.chunk",
    created: 0,
    model: "m",
    choices: [{ index: 0, delta: { content }, finish_reason: finish }],
  };
  return `data: ${JSON.stringify(chunk)}\n\n`;
}

const CHAT_COMPLETION = {
  id: "x",
  object: "chat.completion",
  created: 0,
  model: "m",
  choices: [{ index: 0, message: { role: "assistant", content: "hi" }, finish_reason: "stop" }],
};

const EMBEDDING = {
  object: "list",
  data: [{ object: "embedding", index: 0, embedding: [0.1] }],
  model: "m",
  usage: { prompt_tokens: 1, total_tokens: 1 },
};

function okJson(path: string): unknown {
  if (path.endsWith("/embeddings")) return EMBEDDING;
  if (path.includes("/keys/")) {
    return { id: "k1", key_name: null, created_at: "2024-01-01T00:00:00Z", is_active: true };
  }
  return CHAT_COMPLETION;
}

function sseHeaders(res: ServerResponse): void {
  res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache" });
  res.flushHeaders();
}

async function handle(scenario: string, path: string, res: ServerResponse): Promise<void> {
  const alive = () => !res.destroyed && !res.writableEnded;
  switch (scenario) {
    case "ok":
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(okJson(path)));
      return;
    case "slow-headers": // F2
    case "slow-300": {
      await sleep(scenario === "slow-300" ? 300 : SLOW_MS);
      if (!alive()) return;
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(okJson(path)));
      return;
    }
    case "stalled-body": {
      // F3
      const body = JSON.stringify(okJson(path));
      res.writeHead(200, {
        "Content-Type": "application/json",
        "Content-Length": String(Buffer.byteLength(body)),
      });
      res.write(body.slice(0, Math.floor(body.length / 2)));
      await sleep(STALL_MS);
      if (alive()) res.end(body.slice(Math.floor(body.length / 2)));
      return;
    }
    case "stream-stall": // F4
      sseHeaders(res);
      res.write(chatChunk("first"));
      await sleep(STALL_MS);
      if (alive()) res.end();
      return;
    case "keepalive": // F5, chat comments
    case "keepalive-ping": {
      // F5, Messages ping events
      sseHeaders(res);
      const messages = scenario === "keepalive-ping";
      for (let waited = 0; waited < 450 && alive(); waited += TICK_MS) {
        res.write(messages ? 'event: ping\ndata: {"type":"ping"}\n\n' : ": keepalive\n\n");
        await sleep(TICK_MS);
      }
      if (!alive()) return;
      if (messages) {
        res.write(
          'event: content_block_delta\ndata: {"type":"content_block_delta","delta":{"type":"text_delta","text":"hi"}}\n\n',
        );
        res.end('event: message_stop\ndata: {"type":"message_stop"}\n\n');
      } else {
        res.write(chatChunk("hi", "stop"));
        res.end("data: [DONE]\n\n");
      }
      return;
    }
    case "long-stream": {
      // F6: 10 events, 50 ms apart
      sseHeaders(res);
      for (let i = 0; i < 10 && alive(); i++) {
        res.write(chatChunk(`t${i}`));
        await sleep(TICK_MS);
      }
      if (!alive()) return;
      res.write(chatChunk("", "stop"));
      res.end("data: [DONE]\n\n");
      return;
    }
    case "gateway-504": // F8
      res.writeHead(504, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ detail: "upstream timed out" }));
      return;
    default:
      res.writeHead(500);
      res.end();
  }
}

function onRequest(req: IncomingMessage, res: ServerResponse): void {
  const [, scenario = "", run = "", ...rest] = (req.url ?? "").split("/");
  const path = `/${rest.join("/")}`;
  const observed = observedFor(run);
  observed.requests++;
  // F7: record when the client closes the connection before the response ended.
  res.on("close", () => {
    if (!res.writableFinished) observed.markClosed();
  });
  const chunks: Buffer[] = [];
  req.on("data", (c: Buffer) => chunks.push(c));
  req.on("end", () => {
    const raw = Buffer.concat(chunks).toString("utf8");
    if (raw && (req.headers["content-type"] ?? "").includes("json")) {
      observed.bodies.push(JSON.parse(raw) as Record<string, unknown>);
    }
    handle(scenario, path, res).catch(() => res.destroy());
  });
}

beforeAll(async () => {
  for (const name of ["OTARI_API_KEY", "OTARI_AI_TOKEN", "OTARI_API_BASE", "OTARI_ADMIN_KEY"]) {
    delete process.env[name];
  }
  server = createServer(onRequest);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});

afterAll(async () => {
  server.closeAllConnections();
  await new Promise((resolve) => server.close(resolve));
});

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

interface Fixture {
  client: OtariClient;
  observed: Observed;
}

function fixture(scenario: string, options: OtariClientOptions = {}): Fixture {
  const run = randomUUID();
  return {
    client: new OtariClient({
      apiBase: `${origin}/${scenario}/${run}`,
      apiKey: "k",
      adminKey: "admin",
      ...options,
    }),
    observed: observedFor(run),
  };
}

const MESSAGES = [{ role: "user", content: "hi" }];

async function failure(work: Promise<unknown> | (() => Promise<unknown>)): Promise<unknown> {
  try {
    await (typeof work === "function" ? work() : work);
  } catch (error) {
    return error;
  }
  throw new Error("expected the call to fail");
}

/** Time `work` and return its error and the elapsed milliseconds. */
async function timed(work: () => Promise<unknown>): Promise<{ error: unknown; ms: number }> {
  const started = performance.now();
  const error = await failure(work);
  return { error, ms: performance.now() - started };
}

function expectWithin(ms: number, t: number): void {
  expect(ms).toBeGreaterThanOrEqual(0.8 * t);
  expect(ms).toBeLessThan(t + 1_500);
}

/** The server must observe the client closing the socket within 1 s. */
async function expectDisconnect(observed: Observed): Promise<void> {
  const started = performance.now();
  const at = await Promise.race([observed.closed, sleep(1_000).then(() => Number.NaN)]);
  expect(Number.isNaN(at), "server observed the disconnect within 1 s").toBe(false);
  expect(at - started).toBeLessThan(1_000);
}

function expectTimeout(error: unknown, phase: string, timeoutMs: number | null): void {
  expect(error).toBeInstanceOf(RequestTimeoutError);
  expect(error).not.toBeInstanceOf(GatewayTimeoutError);
  expect((error as RequestTimeoutError).phase).toBe(phase);
  expect((error as RequestTimeoutError).timeoutMs).toBe(timeoutMs);
}

async function drain(stream: AsyncIterable<unknown>, items: unknown[] = []): Promise<unknown[]> {
  for await (const item of stream) items.push(item);
  return items;
}

// ---------------------------------------------------------------------------
// Non-streaming
// ---------------------------------------------------------------------------

describe("non-streaming total timeout", () => {
  it("B1: times out waiting for headers with phase total", async () => {
    const { client, observed } = fixture("slow-headers", { timeout: { total: 150 } });
    const { error, ms } = await timed(() => client.completion({ model: "m", messages: MESSAGES }));
    expectTimeout(error, "total", 150);
    expectWithin(ms, 150);
    await expectDisconnect(observed);
  });

  it("B1: times out on a stalled body, so total covers reading the body", async () => {
    const { client } = fixture("stalled-body");
    const { error, ms } = await timed(() =>
      client.completion({ model: "m", messages: MESSAGES }, { timeout: 150 }),
    );
    expectTimeout(error, "total", 150);
    expectWithin(ms, 150);
  });

  it("B2: a gateway 504 stays GatewayTimeoutError, not a request timeout", async () => {
    const { client } = fixture("gateway-504", { timeout: 1_000 });
    const error = await failure(client.completion({ model: "m", messages: MESSAGES }));
    expect(error).toBeInstanceOf(GatewayTimeoutError);
    expect(error).not.toBeInstanceOf(RequestTimeoutError);
  });

  it("B3: a caller abort throws signal.reason unchanged and closes the socket", async () => {
    const { client, observed } = fixture("slow-headers");
    const controller = new AbortController();
    setTimeout(() => controller.abort(), 100);
    const { error, ms } = await timed(() =>
      client.completion({ model: "m", messages: MESSAGES }, { signal: controller.signal }),
    );
    expect(error).toBe(controller.signal.reason);
    expect((error as Error).name).toBe("AbortError");
    expectWithin(ms, 100);
    await expectDisconnect(observed);
  });

  it("B4: a caller deadline shorter than the SDK timeout surfaces the native TimeoutError", async () => {
    const { client } = fixture("slow-headers", { timeout: 1_000 });
    const signal = AbortSignal.timeout(100);
    const { error, ms } = await timed(() =>
      client.completion({ model: "m", messages: MESSAGES }, { signal }),
    );
    expect(error).toBe(signal.reason);
    expect(error).toBeInstanceOf(DOMException);
    expect((error as DOMException).name).toBe("TimeoutError");
    expect(error).not.toBeInstanceOf(RequestTimeoutError);
    expectWithin(ms, 100);
  });

  it("B5: an SDK timeout shorter than the caller deadline is a RequestTimeoutError", async () => {
    const { client } = fixture("slow-headers");
    const signal = AbortSignal.timeout(2_000);
    const error = await failure(
      client.completion({ model: "m", messages: MESSAGES }, { signal, timeout: 100 }),
    );
    expectTimeout(error, "total", 100);
    expect(signal.aborted).toBe(false);
  });

  it("the caller's source wins when both have fired by the time the call fails", async () => {
    // A fetch that ignores the signal and fails only after both sources fired.
    const fetchImpl = (async () => {
      await sleep(300);
      throw new TypeError("fetch failed");
    }) as typeof fetch;
    const client = new OtariClient({ apiBase: origin, apiKey: "k", fetch: fetchImpl });
    const controller = new AbortController();
    setTimeout(() => controller.abort(new Error("caller")), 150);
    const error = await failure(
      client.completion(
        { model: "m", messages: MESSAGES },
        { signal: controller.signal, timeout: 50 },
      ),
    );
    expect(error).toBe(controller.signal.reason);
  });

  it("an already-aborted signal throws its reason without sending a request", async () => {
    const { client, observed } = fixture("ok");
    const reason = new Error("stop");
    const error = await failure(
      client.completion({ model: "m", messages: MESSAGES }, { signal: AbortSignal.abort(reason) }),
    );
    expect(error).toBe(reason);
    expect(observed.requests).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// Streaming
// ---------------------------------------------------------------------------

describe("streaming timeouts", () => {
  it("B6: the headers timer fires before headers arrive", async () => {
    const { client, observed } = fixture("slow-headers", { timeout: { headers: 150 } });
    const { error, ms } = await timed(() =>
      client.completion({ model: "m", messages: MESSAGES, stream: true }),
    );
    expectTimeout(error, "headers", 150);
    expectWithin(ms, 150);
    await expectDisconnect(observed);
  });

  it("B6: a number timeout also bounds stream headers", async () => {
    const { client } = fixture("slow-headers", { timeout: 150 });
    const error = await failure(
      client.completion({ model: "m", messages: MESSAGES, stream: true }),
    );
    expectTimeout(error, "headers", 150);
  });

  it("B7: the idle timer fires after the first event, never as a clean end", async () => {
    const { client, observed } = fixture("stream-stall", { timeout: { idle: 150 } });
    const stream = await client.completion({ model: "m", messages: MESSAGES, stream: true });
    const items: unknown[] = [];
    const { error, ms } = await timed(() => drain(stream, items));
    expect(items).toHaveLength(1);
    expectTimeout(error, "idle", 150);
    expectWithin(ms, 150);
    await expectDisconnect(observed);
  });

  it("B8: keepalive comments reset the idle timer", async () => {
    const { client } = fixture("keepalive", { timeout: { idle: 150 } });
    const stream = await client.completion({ model: "m", messages: MESSAGES, stream: true });
    const items = await drain(stream);
    expect(items).toHaveLength(1);
  });

  it("B8: Messages ping events reset the idle timer", async () => {
    const { client } = fixture("keepalive-ping");
    const stream = (await client.message(
      { model: "m", messages: MESSAGES, max_tokens: 8, stream: true },
      { timeout: { idle: 150 } },
    )) as AsyncIterable<unknown>;
    const items = (await drain(stream)) as Array<{ type: string }>;
    expect(items.map((i) => i.type)).toEqual(["content_block_delta", "message_stop"]);
  });

  it("B9: total never bounds a stream body", async () => {
    const { client } = fixture("long-stream", { timeout: { total: 150 } });
    const started = performance.now();
    const stream = await client.completion({ model: "m", messages: MESSAGES, stream: true });
    const items = await drain(stream);
    expect(items).toHaveLength(11);
    expect(performance.now() - started).toBeGreaterThan(150);
  });

  it("B10: a consumer break is silent and the server sees the close within 1 s", async () => {
    const { client, observed } = fixture("long-stream");
    const stream = await client.completion({ model: "m", messages: MESSAGES, stream: true });
    let seen = 0;
    for await (const _ of stream) {
      seen++;
      break;
    }
    expect(seen).toBe(1);
    await expectDisconnect(observed);
  });

  it("B11: a caller abort mid-stream throws signal.reason", async () => {
    const { client, observed } = fixture("stream-stall");
    const controller = new AbortController();
    const stream = await client.completion(
      { model: "m", messages: MESSAGES, stream: true },
      { signal: controller.signal },
    );
    const iterator = stream[Symbol.asyncIterator]();
    expect((await iterator.next()).done).toBe(false);
    const reason = new Error("caller stop");
    setTimeout(() => controller.abort(reason), 50);
    expect(await failure(iterator.next())).toBe(reason);
    await expectDisconnect(observed);
  });

  it("stream.controller.abort() throws an AbortError instead of ending quietly", async () => {
    const { client } = fixture("stream-stall");
    const stream = await client.withResponseMetadata.completion({
      model: "m",
      messages: MESSAGES,
      stream: true,
    });
    const iterator = stream[Symbol.asyncIterator]();
    await iterator.next();
    setTimeout(() => stream.controller.abort(), 50);
    const error = await failure(iterator.next());
    expect((error as Error).name).toBe("AbortError");
    expect(error).not.toBeInstanceOf(StreamError);
  });

  it("stream.controller.abort(customReason) rethrows customReason", async () => {
    const { client } = fixture("stream-stall");
    const stream = await client.withResponseMetadata.completion({
      model: "m",
      messages: MESSAGES,
      stream: true,
    });
    const iterator = stream[Symbol.asyncIterator]();
    await iterator.next();
    const reason = { custom: true };
    setTimeout(() => stream.controller.abort(reason), 50);
    expect(await failure(iterator.next())).toBe(reason);
  });

  it("AbortSignal.timeout() before headers surfaces the native TimeoutError", async () => {
    const { client, observed } = fixture("slow-headers", { timeout: { headers: 1_000 } });
    const signal = AbortSignal.timeout(150);
    const { error, ms } = await timed(() =>
      client.completion({ model: "m", messages: MESSAGES, stream: true }, { signal }),
    );
    expect(error).toBe(signal.reason);
    expect((error as DOMException).name).toBe("TimeoutError");
    expect(error).not.toBeInstanceOf(RequestTimeoutError);
    expectWithin(ms, 150);
    await expectDisconnect(observed);
  });
});

// ---------------------------------------------------------------------------
// Layering and validation
// ---------------------------------------------------------------------------

describe("B12: layering", () => {
  it("a per-call timeout overrides the client timeout", async () => {
    const { client } = fixture("slow-300", { timeout: 100 });
    const res = await client.completion({ model: "m", messages: MESSAGES }, { timeout: 2_000 });
    expect(res.id).toBe("x");
  });

  it("an unset per-call field inherits the client value", async () => {
    const { client } = fixture("slow-headers", { timeout: { total: 100 } });
    const error = await failure(
      client.completion({ model: "m", messages: MESSAGES }, { timeout: { idle: 5_000 } }),
    );
    expectTimeout(error, "total", 100);
  });

  it("null disables a single field or every timer for the call", async () => {
    const { client } = fixture("slow-300", { timeout: { total: 100 } });
    await expect(
      client.completion({ model: "m", messages: MESSAGES }, { timeout: { total: null } }),
    ).resolves.toMatchObject({ id: "x" });
    await expect(
      client.completion({ model: "m", messages: MESSAGES }, { timeout: null }),
    ).resolves.toMatchObject({ id: "x" });
  });

  it("headers falls back to total for streams", async () => {
    const { client } = fixture("slow-headers", { timeout: { total: 150 } });
    const error = await failure(
      client.completion({ model: "m", messages: MESSAGES, stream: true }),
    );
    expectTimeout(error, "headers", 150);
  });

  it.each([
    0,
    -1,
    Number.NaN,
    Number.POSITIVE_INFINITY,
  ])("rejects %s at construction and per call, before any request", async (bad) => {
    expect(() => new OtariClient({ apiBase: origin, apiKey: "k", timeout: bad })).toThrow(
      RangeError,
    );
    expect(() => new OtariClient({ apiBase: origin, apiKey: "k", timeout: { idle: bad } })).toThrow(
      RangeError,
    );
    const { client, observed } = fixture("ok");
    await expect(
      client.completion({ model: "m", messages: MESSAGES }, { timeout: bad }),
    ).rejects.toThrow(RangeError);
    await expect(
      client.embedding({ model: "m", input: "x" }, { timeout: { total: bad } }),
    ).rejects.toThrow(RangeError);
    await expect(
      client.completion({ model: "m", messages: MESSAGES, stream: true }, { timeout: bad }),
    ).rejects.toThrow(RangeError);
    expect(observed.requests).toBe(0);
  });
});

describe("B13: generated-core methods", () => {
  it("embedding honours a per-call timeout through initOverrides", async () => {
    const { client, observed } = fixture("slow-headers");
    const { error, ms } = await timed(() =>
      client.embedding({ model: "m", input: "x" }, { timeout: 150 }),
    );
    expectTimeout(error, "total", 150);
    expectWithin(ms, 150);
    await expectDisconnect(observed);
  });

  it("embedding honours a caller signal", async () => {
    const { client } = fixture("slow-headers");
    const signal = AbortSignal.timeout(100);
    expect(await failure(client.embedding({ model: "m", input: "x" }, { signal }))).toBe(
      signal.reason,
    );
  });

  it("control-plane aliases honour the client timeout and per-call options", async () => {
    const { client } = fixture("slow-headers", { timeout: 150 });
    expectTimeout(await failure(client.controlPlane.keys.get({ keyId: "k1" })), "total", 150);
    const reason = new Error("stop");
    const controller = new AbortController();
    setTimeout(() => controller.abort(reason), 50);
    expect(
      await failure(
        client.controlPlane.keys.get({ keyId: "k1" }, { signal: controller.signal, timeout: null }),
      ),
    ).toBe(reason);
  });
});

describe("B14: defaults unchanged", () => {
  it("no timeout is applied when nothing is configured", async () => {
    const { client } = fixture("slow-300");
    await expect(client.completion({ model: "m", messages: MESSAGES })).resolves.toMatchObject({
      id: "x",
    });
    await expect(client.embedding({ model: "m", input: "x" })).resolves.toMatchObject({
      model: "m",
    });
  });
});

describe("request options never reach the wire", () => {
  it("leaves signal and timeout out of every request body", async () => {
    const { client, observed } = fixture("ok");
    const options = { signal: new AbortController().signal, timeout: { total: 5_000 } };
    await client.completion({ model: "m", messages: MESSAGES }, options);
    await client.embedding({ model: "m", input: "x" }, options);
    await failure(
      drain(await client.completion({ model: "m", messages: MESSAGES, stream: true }, options)),
    );
    expect(observed.bodies).toHaveLength(3);
    for (const body of observed.bodies) {
      expect(Object.keys(body)).not.toContain("signal");
      expect(Object.keys(body)).not.toContain("timeout");
      expect(JSON.stringify(body)).not.toContain("5000");
    }
  });
});

describe("undici transport timeouts", () => {
  function undiciError(code: string): TypeError {
    const cause = Object.assign(new Error("timeout"), { code });
    return new TypeError("fetch failed", { cause });
  }

  function clientRejecting(error: unknown): OtariClient {
    const fetchImpl = (async () => {
      throw error;
    }) as typeof fetch;
    return new OtariClient({ apiBase: origin, apiKey: "k", fetch: fetchImpl });
  }

  it.each([
    ["UND_ERR_HEADERS_TIMEOUT", "headers"],
    ["UND_ERR_CONNECT_TIMEOUT", "connect"],
    ["UND_ERR_BODY_TIMEOUT", "total"],
  ])("maps %s on a generated-core FetchError to phase %s", async (code, phase) => {
    const error = await failure(
      clientRejecting(undiciError(code)).embedding({ model: "m", input: "x" }),
    );
    expectTimeout(error, phase, null);
  });

  it("maps an undici headers timeout on a raw request", async () => {
    const error = await failure(
      clientRejecting(undiciError("UND_ERR_HEADERS_TIMEOUT")).completion({
        model: "m",
        messages: MESSAGES,
      }),
    );
    expectTimeout(error, "headers", null);
  });

  it("maps an undici body timeout mid-stream to phase idle", async () => {
    const encoder = new TextEncoder();
    const fetchImpl = (async () => {
      let sent = false;
      const body = new ReadableStream<Uint8Array>({
        pull(controller) {
          if (sent) {
            controller.error(undiciError("UND_ERR_BODY_TIMEOUT"));
            return;
          }
          sent = true;
          controller.enqueue(encoder.encode(chatChunk("a")));
        },
      });
      return new Response(body, { headers: { "Content-Type": "text/event-stream" } });
    }) as typeof fetch;
    const client = new OtariClient({ apiBase: origin, apiKey: "k", fetch: fetchImpl });
    const stream = await client.completion({ model: "m", messages: MESSAGES, stream: true });
    const items: unknown[] = [];
    const error = await failure(drain(stream, items));
    expect(items).toHaveLength(1);
    expectTimeout(error, "idle", null);
  });

  it("maps other network failures to ConnectionError, not a timeout", async () => {
    const original = new TypeError("fetch failed", { cause: new Error("ECONNREFUSED") });
    const error = await failure(
      clientRejecting(original).completion({ model: "m", messages: MESSAGES }),
    );
    expect(error).toBeInstanceOf(ConnectionError);
    expect(error).not.toBeInstanceOf(RequestTimeoutError);
    expect((error as ConnectionError).originalError).toBe(original);
  });
});

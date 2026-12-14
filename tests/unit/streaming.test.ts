/**
 * Terminal rules and body lifecycle for the SSE streaming shim.
 *
 * Bodies are in-memory `ReadableStream`s served through the mocked `fetch`
 * passed to the client. Each body records how many times it was pulled and
 * whether it was cancelled, so tests can assert that nothing is read after a
 * terminal event and that the body is released on every exit path.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { OtariClient, OtariError, StreamError } from "../../src/index.js";

const SECRET = "SECRET-PROMPT-MARKER";

interface BodyRecord {
  pulls: number;
  cancelled: boolean;
}

interface BodyOptions {
  /** After the frames run out: close (default), hang forever, or error. */
  end?: "close" | "hang" | Error;
}

/** A body that serves one frame per pull and records pulls and cancellation. */
function recordingBody(frames: string[], options: BodyOptions = {}) {
  const record: BodyRecord = { pulls: 0, cancelled: false };
  const encoder = new TextEncoder();
  let i = 0;
  const body = new ReadableStream<Uint8Array>(
    {
      pull(controller) {
        record.pulls++;
        if (i < frames.length) {
          controller.enqueue(encoder.encode(frames[i++]));
          return;
        }
        const end = options.end ?? "close";
        if (end === "close") controller.close();
        else if (end === "hang") return new Promise<void>(() => {});
        else controller.error(end);
      },
      cancel() {
        record.cancelled = true;
      },
    },
    { highWaterMark: 0 },
  );
  return { body, record };
}

function clientFor(
  body: ReadableStream<Uint8Array>,
  mode: "self-hosted" | "platform" = "self-hosted",
) {
  const fetch = (async () =>
    new Response(body, {
      status: 200,
      headers: { "content-type": "text/event-stream" },
    })) as unknown as typeof globalThis.fetch;
  return mode === "platform"
    ? new OtariClient({ apiBase: "http://localhost:8000", platformToken: "tk", fetch })
    : new OtariClient({ apiBase: "http://localhost:8000", apiKey: "vk", fetch });
}

type Kind = "chat" | "responses" | "messages";

async function open(kind: Kind, client: OtariClient) {
  if (kind === "chat") {
    return client.completion({
      model: "m",
      messages: [{ role: "user", content: SECRET }],
      stream: true,
    });
  }
  if (kind === "responses") {
    return client.response({ model: "m", input: SECRET, stream: true });
  }
  return client.message({
    model: "m",
    max_tokens: 16,
    messages: [{ role: "user", content: SECRET }],
    stream: true,
  });
}

/** Drain a stream, returning the yielded items and the thrown error, if any. */
async function drain(kind: Kind, frames: string[], options: BodyOptions = {}) {
  const { body, record } = recordingBody(frames, options);
  const stream = (await open(kind, clientFor(body))) as AsyncIterable<unknown> & {
    controller: AbortController;
  };
  const items: unknown[] = [];
  let error: unknown;
  try {
    for await (const item of stream) items.push(item);
  } catch (e) {
    error = e;
  }
  return { items, error, record, stream };
}

const data = (payload: unknown) => `data: ${JSON.stringify(payload)}\n\n`;
const event = (name: string, payload: unknown) =>
  `event: ${name}\ndata: ${JSON.stringify(payload)}\n\n`;
const DONE = "data: [DONE]\n\n";

const chatChunk = (content: string, finish: string | null = null) =>
  data({
    id: "c",
    object: "chat.completion.chunk",
    created: 1,
    model: "m",
    choices: [{ index: 0, delta: { content }, finish_reason: finish }],
  });
const respEvent = (type: string, extra: Record<string, unknown> = {}) =>
  event(type, { type, ...extra });
const msgEvent = (type: string, extra: Record<string, unknown> = {}) =>
  event(type, { type, ...extra });

function expectSafe(error: unknown) {
  expect(error).toBeInstanceOf(StreamError);
  expect(error).toBeInstanceOf(OtariError);
  const err = error as StreamError;
  expect(err.message).not.toContain(SECRET);
  expect(String(err)).not.toContain(SECRET);
  expect(err.originalError?.message ?? "").not.toContain(SECRET);
}

let spies: ReturnType<typeof vi.spyOn>[] = [];
beforeEach(() => {
  spies = (["error", "warn", "log", "info", "debug"] as const).map((m) =>
    vi.spyOn(console, m).mockImplementation(() => {}),
  );
});
afterEach(() => {
  const calls = spies.map((spy) => spy.mock.calls.length);
  for (const spy of spies) spy.mockRestore();
  expect(calls).toEqual(spies.map(() => 0));
});

describe("chat stream terminal rules", () => {
  it("ends on [DONE] and does not read past it", async () => {
    const { items, error, record } = await drain("chat", [
      chatChunk("He"),
      DONE,
      chatChunk("never"),
    ]);
    expect(error).toBeUndefined();
    expect(items).toHaveLength(1);
    expect(record.pulls).toBe(2);
    expect(record.cancelled).toBe(true);
  });

  it.each([
    "self-hosted",
    "platform",
  ] as const)("throws one typed error for an error frame followed by [DONE] (%s)", async (mode) => {
    const { body, record } = recordingBody([
      chatChunk("He"),
      data({
        error: {
          message: "upstream failed",
          type: "server_error",
          code: "upstream_error",
          provider_failure: { detail: SECRET },
        },
      }),
      DONE,
      chatChunk("never"),
    ]);
    const stream = await open("chat", clientFor(body, mode));
    const items: unknown[] = [];
    const errors: unknown[] = [];
    try {
      for await (const item of stream as AsyncIterable<unknown>) items.push(item);
    } catch (e) {
      errors.push(e);
    }
    expect(items).toHaveLength(1);
    expect(errors).toHaveLength(1);
    expectSafe(errors[0]);
    expect(errors[0]).toMatchObject({ message: "upstream failed", code: "upstream_error" });
    expect(record.pulls).toBe(2);
    expect(record.cancelled).toBe(true);
  });

  it("drops an invalid error code", async () => {
    const { error } = await drain("chat", [
      data({ error: { message: "bad", code: "Not A Code" } }),
      DONE,
    ]);
    expectSafe(error);
    expect((error as StreamError).code).toBeUndefined();
  });

  it("uses a fixed message when the error frame has no message", async () => {
    const { error } = await drain("chat", [data({ error: { detail: SECRET } }), DONE]);
    expectSafe(error);
    expect((error as StreamError).message).toBe("the gateway reported an error in the stream");
  });

  it("ends cleanly at end of body once a choice reported a finish_reason", async () => {
    const { items, error } = await drain("chat", [chatChunk("He"), chatChunk("", "stop")]);
    expect(error).toBeUndefined();
    expect(items).toHaveLength(2);
  });

  it("throws a truncation error at end of body without [DONE] or finish_reason", async () => {
    const { items, error, stream } = await drain("chat", [chatChunk("He")]);
    expect(items).toHaveLength(1);
    expectSafe(error);
    expect((error as Error).message).toBe(
      "stream ended before completion; the response was truncated",
    );
    expect(stream.controller.signal.aborted).toBe(true);
  });

  it("reports malformed JSON with a fixed message and no payload", async () => {
    const { error, record } = await drain("chat", [`data: {"choices": "${SECRET}"\n\n`, DONE]);
    expectSafe(error);
    expect((error as Error).message).toBe("stream event data was not valid JSON");
    expect((error as StreamError).originalError).toBeUndefined();
    expect(record.cancelled).toBe(true);
  });
});

describe("responses stream terminal rules", () => {
  it("ends on [DONE]", async () => {
    const { items, error } = await drain("responses", [
      respEvent("response.output_text.delta", { delta: "Hi" }),
      DONE,
    ]);
    expect(error).toBeUndefined();
    expect(items).toHaveLength(1);
  });

  it("throws on an `event: error` frame", async () => {
    const { items, error, record } = await drain("responses", [
      respEvent("response.output_text.delta", { delta: "Hi" }),
      event("error", {
        error: { message: "provider down", type: "server_error", code: "upstream_error" },
      }),
      DONE,
    ]);
    expect(items).toHaveLength(1);
    expectSafe(error);
    expect(error).toMatchObject({ message: "provider down", code: "upstream_error" });
    expect(record.cancelled).toBe(true);
  });

  it("throws on a `type: error` passthrough with its top-level message", async () => {
    const { error } = await drain("responses", [
      event("error", {
        type: "error",
        code: "rate_limit_exceeded",
        message: "slow down",
        param: SECRET,
      }),
    ]);
    expectSafe(error);
    expect(error).toMatchObject({ message: "slow down", code: "rate_limit_exceeded" });
  });

  it("ends cleanly at end of body after response.completed", async () => {
    const { items, error } = await drain("responses", [
      respEvent("response.output_text.delta", { delta: "Hi" }),
      respEvent("response.completed", { response: { id: "r" } }),
    ]);
    expect(error).toBeUndefined();
    expect(items).toHaveLength(2);
  });

  it("stops reading after the terminal event", async () => {
    const { items, error, record } = await drain("responses", [
      respEvent("response.completed", { response: { id: "r" } }),
      respEvent("response.output_text.delta", { delta: "never" }),
      DONE,
    ]);
    expect(error).toBeUndefined();
    expect(items).toEqual([{ type: "response.completed", response: { id: "r" } }]);
    expect(record.pulls).toBe(1);
    expect(record.cancelled).toBe(true);
  });

  it.each([
    "response.incomplete",
    "response.failed",
  ])("yields %s as a terminal event instead of throwing", async (type) => {
    const failed = { type, response: { id: "r", error: { message: "nope" } } };
    const { items, error } = await drain("responses", [event(type, failed)]);
    expect(error).toBeUndefined();
    expect(items).toEqual([failed]);
  });

  it("throws a truncation error at end of body before a terminal event", async () => {
    const { items, error } = await drain("responses", [
      respEvent("response.output_text.delta", { delta: "Hi" }),
    ]);
    expect(items).toHaveLength(1);
    expectSafe(error);
    expect((error as Error).message).toMatch(/truncated/);
  });
});

describe("messages stream terminal rules", () => {
  it("throws on an `event: error` frame", async () => {
    const { items, error } = await drain("messages", [
      msgEvent("message_start", { message: { id: "m" } }),
      event("error", { type: "error", error: { type: "api_error", message: "overloaded" } }),
    ]);
    expect(items).toHaveLength(1);
    expectSafe(error);
    expect((error as Error).message).toBe("overloaded");
  });

  it("ends cleanly at end of body after message_stop", async () => {
    const { items, error } = await drain("messages", [
      msgEvent("message_start", { message: { id: "m" } }),
      msgEvent("message_stop"),
    ]);
    expect(error).toBeUndefined();
    expect(items).toHaveLength(2);
  });

  it("ignores ping events and keepalive comments", async () => {
    const { items, error } = await drain("messages", [
      ": keepalive\n\n",
      msgEvent("message_start", { message: { id: "m" } }),
      event("ping", { type: "ping" }),
      "event: ping\n\n",
      ": keepalive\n\n",
      msgEvent("message_stop"),
    ]);
    expect(error).toBeUndefined();
    expect(items.map((e) => (e as { type: string }).type)).toEqual([
      "message_start",
      "message_stop",
    ]);
  });

  it("accepts [DONE]", async () => {
    const { items, error } = await drain("messages", [
      msgEvent("content_block_delta", { delta: { type: "text_delta", text: "Hi" } }),
      DONE,
    ]);
    expect(error).toBeUndefined();
    expect(items).toHaveLength(1);
  });

  it("throws a truncation error at end of body before message_stop", async () => {
    const { error, stream } = await drain("messages", [
      msgEvent("message_start", { message: { id: "m" } }),
    ]);
    expectSafe(error);
    expect((error as Error).message).toMatch(/truncated/);
    expect(stream.controller.signal.aborted).toBe(true);
  });
});

describe("stream lifecycle", () => {
  it("cancels the body when the consumer breaks early, without throwing", async () => {
    const { body, record } = recordingBody([chatChunk("a"), chatChunk("b"), chatChunk("c"), DONE]);
    const stream = await open("chat", clientFor(body));
    for await (const _ of stream as AsyncIterable<unknown>) break;
    expect(record.cancelled).toBe(true);
    expect(record.pulls).toBe(1);
    expect((stream as { controller: AbortController }).controller.signal.aborted).toBe(true);
  });

  it("surfaces a caller abort as an abort error and cancels the body", async () => {
    const { body, record } = recordingBody([chatChunk("a")], { end: "hang" });
    const stream = (await open("chat", clientFor(body))) as AsyncIterable<unknown> & {
      controller: AbortController;
    };
    const iterator = stream[Symbol.asyncIterator]();
    expect((await iterator.next()).done).toBe(false);
    const pending = iterator.next();
    stream.controller.abort();
    const error = await pending.catch((e: unknown) => e);
    expect(error).toMatchObject({ name: "AbortError" });
    expect(error).not.toBeInstanceOf(StreamError);
    expect(record.cancelled).toBe(true);
  });

  it("surfaces a body TimeoutError as a typed error", async () => {
    const timeout = new DOMException("The operation timed out", "TimeoutError");
    const { items, error, record } = await drain("chat", [chatChunk("a")], { end: timeout });
    expect(items).toHaveLength(1);
    expectSafe(error);
    expect((error as Error).message).toBe("reading the stream timed out");
    expect((error as StreamError).originalError).toBe(timeout);
    expect(record.pulls).toBe(2);
  });

  it("surfaces an abort with a TimeoutError reason as a typed error", async () => {
    const { body } = recordingBody([chatChunk("a")], { end: "hang" });
    const stream = (await open("chat", clientFor(body))) as AsyncIterable<unknown> & {
      controller: AbortController;
    };
    const iterator = stream[Symbol.asyncIterator]();
    await iterator.next();
    const pending = iterator.next();
    stream.controller.abort(new DOMException("timed out", "TimeoutError"));
    const error = await pending.catch((e: unknown) => e);
    expectSafe(error);
    expect((error as Error).message).toBe("reading the stream timed out");
  });

  it("surfaces a transport error mid-body as a typed error", async () => {
    const cause = new TypeError("terminated");
    const { error } = await drain("responses", [respEvent("response.created")], { end: cause });
    expectSafe(error);
    expect((error as Error).message).toBe("reading the stream failed");
    expect((error as StreamError).originalError).toBe(cause);
  });
});

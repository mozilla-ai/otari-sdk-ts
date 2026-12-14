/**
 * Server-Sent-Events (SSE) streaming shim for the otari gateway client.
 *
 * The OpenAPI-generated core in `./_client` buffers the full HTTP response
 * before deserializing, so it *cannot* stream. (This is a known upstream
 * OpenAPI Generator limitation.) For `stream: true` on chat, responses, and
 * messages, the SDK hand-writes the stream here: a raw streaming `fetch` whose
 * `text/event-stream` body is parsed into typed chunks.
 *
 * The line/SSE decoding mirrors the official `openai` npm SDK's
 * implementation (`openai/src/core/streaming.ts`): a byte-accumulating
 * double-newline chunker (`SSEChunker`), a `LineDecoder` that splits on
 * `\n` / `\r` / `\r\n`, and an `SSEDecoder` that handles `event:` / `data:` /
 * `id:` fields, `:`-comment lines, and joins multi-line `data:` payloads.
 *
 * Per-endpoint yielded type (matches the Python reference):
 * - chat -> typed `ChatCompletionChunk` (via the generated `*FromJSON`)
 * - responses / messages -> the parsed JSON event object (their event streams
 *   have no single typed chunk model; callers get the raw parsed event).
 *
 * Terminal rules (see the gateway's `streaming.py` for the wire contract):
 * - An error event (a top-level `error` object, `type: "error"`, or
 *   `event: error`) throws a {@link StreamError} and nothing more is read, so a
 *   trailing `[DONE]` cannot turn it into a success.
 * - A stream ends cleanly on `data: [DONE]`, or at end of body once the kind's
 *   terminal marker was seen: a chat choice `finish_reason`, a Responses
 *   `response.completed` / `response.incomplete` / `response.failed` event, or
 *   a Messages `message_stop` event. Responses and Messages stop reading right
 *   after their terminal event.
 * - End of body without either throws a truncation {@link StreamError}.
 * - The body is cancelled on every exit path: completion, error, or the
 *   consumer leaving the loop early.
 */

import { type ChatCompletionChunk, ChatCompletionChunkFromJSON } from "./_client/index.js";
import { StreamError } from "./errors.js";
import {
  COST_NOT_REPORTED,
  costFromUsage,
  headerMetadata,
  type ResponseCost,
  type ResponseMetadata,
} from "./responseMetadata.js";

export type StreamKind = "chat" | "responses" | "messages";

/** A decoded Server-Sent Event, mirroring openai's `ServerSentEvent`. */
export interface ServerSentEvent {
  event: string | null;
  data: string;
  raw: string[];
}

// Fixed messages: thrown text never includes raw stream payloads.
const TRUNCATED_MESSAGE = "stream ended before completion; the response was truncated";
const ERROR_EVENT_MESSAGE = "the gateway reported an error in the stream";
const INVALID_JSON_MESSAGE = "stream event data was not valid JSON";
const INVALID_SHAPE_MESSAGE = "stream event data was not a JSON object";
const READ_FAILED_MESSAGE = "reading the stream failed";
const TIMED_OUT_MESSAGE = "reading the stream timed out";
const NO_BODY_MESSAGE = "the streaming response had no body";

const ERROR_CODE_PATTERN = /^[a-z][a-z0-9_]{0,63}$/;

const RESPONSES_TERMINAL_TYPES = new Set([
  "response.completed",
  "response.incomplete",
  "response.failed",
]);

/**
 * Async iterable of parsed SSE chunks over a streaming `fetch` Response body.
 *
 * Mirrors openai's `Stream` class: it lazily consumes `response.body` exactly
 * once, applies the terminal rules described above, and exposes an
 * `AbortController`. Calling `controller.abort()` stops the stream with an
 * abort error; leaving the loop early (`break`) cancels the body silently.
 */
export class Stream<Item> implements AsyncIterable<Item> {
  /**
   * Gateway metadata for this stream. The header fields are set when the
   * stream opens. `cost` stays `not_reported` until the terminal usage event
   * arrives, and stays `not_reported` if the stream errors or is closed first.
   */
  readonly metadata: ResponseMetadata;

  constructor(
    private iterator: () => AsyncIterator<Item>,
    readonly controller: AbortController,
    /** Gateway request ID, or null when the response did not include one. */
    readonly requestId: string | null = null,
    metadata?: ResponseMetadata,
  ) {
    this.metadata = metadata ?? {
      requestId,
      provider: null,
      model: null,
      attemptCount: null,
      durationMs: null,
      fallback: null,
      deploymentPaid: null,
      cost: COST_NOT_REPORTED,
    };
  }

  static fromSSEResponse<Item>(
    response: Response,
    controller: AbortController,
    kind: StreamKind,
  ): Stream<Item> {
    let consumed = false;
    let cost: ResponseCost = COST_NOT_REPORTED;
    const metadata: ResponseMetadata = Object.freeze({
      ...headerMetadata(response.headers),
      get cost(): ResponseCost {
        return cost;
      },
    });

    async function* iterator(): AsyncGenerator<Item, void, undefined> {
      if (consumed) {
        throw new Error(
          "Cannot iterate over a consumed stream, make a new request to iterate again.",
        );
      }
      consumed = true;

      const body = response.body;
      if (!body) {
        controller.abort();
        throw new StreamError({ message: NO_BODY_MESSAGE });
      }

      const reader = body.getReader();
      const decoder = new SSEEventDecoder();
      const terminal: TerminalState = { finished: false, stop: false };
      let eof = false;
      let completed = false;

      try {
        while (!completed) {
          const result = await readChunk(reader, controller.signal);
          const events = result.done ? decoder.end() : decoder.push(result.value);
          eof = result.done;

          for (const sse of events) {
            const step = interpretEvent(kind, sse, terminal);
            if (step === SKIP) continue;
            if (step === DONE) {
              completed = true;
              break;
            }
            const usage = terminalUsage(kind, step.event);
            if (usage !== undefined) {
              const reported = costFromUsage(usage);
              if (reported.kind === "reported") cost = reported;
            }
            yield step.value as Item;
            if (terminal.stop) {
              completed = true;
              break;
            }
          }

          if (eof && !completed) {
            if (!terminal.finished) throw new StreamError({ message: TRUNCATED_MESSAGE });
            completed = true;
          }
        }
      } finally {
        // Release the body on every exit path. Cancelling also settles a read
        // still pending after an abort; failures here have nothing to report.
        if (!eof) reader.cancel().catch(() => {});
        // On an error or an early `break`, also abort the underlying request.
        if (!completed) controller.abort();
      }
    }

    return new Stream(iterator, controller, metadata.requestId, metadata);
  }

  [Symbol.asyncIterator](): AsyncIterator<Item> {
    return this.iterator();
  }
}

/** Per-stream terminal bookkeeping. */
interface TerminalState {
  /** The kind's terminal marker was seen, so end of body is a clean ending. */
  finished: boolean;
  /** Stop reading right after yielding the current event. */
  stop: boolean;
}

const SKIP = Symbol("skip");
const DONE = Symbol("done");
/** A chunk to yield, with the raw parsed event it came from. */
type Step = typeof SKIP | typeof DONE | { value: unknown; event: Record<string, unknown> };

/**
 * Turn one decoded SSE event into a step: skip it, end the stream, or yield a
 * parsed chunk. Throws a {@link StreamError} for error events and unparseable
 * data, without including the payload.
 */
function interpretEvent(kind: StreamKind, sse: ServerSentEvent, terminal: TerminalState): Step {
  if (sse.event === "ping") return SKIP;
  if (sse.data.startsWith("[DONE]")) return DONE;

  const isErrorEvent = sse.event === "error";
  if (!sse.data) {
    if (isErrorEvent) throw new StreamError({ message: ERROR_EVENT_MESSAGE });
    return SKIP;
  }

  let data: unknown;
  try {
    data = JSON.parse(sse.data);
  } catch {
    // The parser's own message quotes the payload, so it is not kept.
    throw new StreamError({ message: isErrorEvent ? ERROR_EVENT_MESSAGE : INVALID_JSON_MESSAGE });
  }
  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    throw new StreamError({ message: isErrorEvent ? ERROR_EVENT_MESSAGE : INVALID_SHAPE_MESSAGE });
  }
  const event = data as Record<string, unknown>;

  const failure = errorFromEvent(event, isErrorEvent);
  if (failure) throw failure;

  if (kind === "chat") {
    if (hasFinishReason(event)) terminal.finished = true;
    return { value: ChatCompletionChunkFromJSON(event), event };
  }
  if (kind === "messages") {
    if (event.type === "ping") return SKIP;
    if (event.type === "message_stop") terminal.finished = terminal.stop = true;
  } else if (typeof event.type === "string" && RESPONSES_TERMINAL_TYPES.has(event.type)) {
    terminal.finished = terminal.stop = true;
  }
  return { value: event, event };
}

/**
 * Return the raw `usage` of the terminal usage event for `kind`, or undefined
 * when `event` is not that event: the Chat chunk's `usage`, the Messages
 * `message_delta` `usage`, or the Responses `response.completed`
 * `response.usage`.
 */
function terminalUsage(kind: StreamKind, event: Record<string, unknown>): unknown {
  if (kind === "chat") return event.usage ?? undefined;
  if (kind === "messages") return event.type === "message_delta" ? event.usage : undefined;
  if (event.type !== "response.completed") return undefined;
  const response = event.response as { usage?: unknown } | null | undefined;
  return response && typeof response === "object" ? response.usage : undefined;
}

/**
 * Build the error for an error event, or return null when `event` is not one.
 *
 * Recognizes a top-level `error` object (every kind), a top-level `error`
 * string, and `type: "error"` with a top-level `message` (OpenAI-style
 * Responses passthrough). Only the gateway's message and a valid code are kept.
 */
function errorFromEvent(event: Record<string, unknown>, isErrorEvent: boolean): StreamError | null {
  const error = event.error;
  if (error && typeof error === "object") {
    const detail = error as Record<string, unknown>;
    return streamError(detail.message, detail.code);
  }
  if (typeof error === "string" && error) return streamError(error, undefined);
  if (event.type === "error" || isErrorEvent) return streamError(event.message, event.code);
  return null;
}

function streamError(message: unknown, code: unknown): StreamError {
  return new StreamError({
    message: typeof message === "string" && message.trim() ? message : ERROR_EVENT_MESSAGE,
    code: typeof code === "string" && ERROR_CODE_PATTERN.test(code) ? code : undefined,
  });
}

function hasFinishReason(data: Record<string, unknown>): boolean {
  const choices = data.choices;
  return (
    Array.isArray(choices) &&
    choices.some(
      (c) => c && typeof c === "object" && (c as { finish_reason?: unknown }).finish_reason,
    )
  );
}

/**
 * Read one chunk, racing the read against `signal`. An abort rejects with the
 * signal's reason (an `AbortError` by default) even when the body ignores the
 * signal; other failures become a {@link StreamError}.
 */
async function readChunk(
  reader: ReadableStreamDefaultReader<Uint8Array>,
  signal: AbortSignal,
): Promise<ReadableStreamReadResult<Uint8Array>> {
  let onAbort = () => {};
  const aborted = new Promise<never>((_, reject) => {
    onAbort = () => reject(abortReason(signal));
  });
  try {
    if (signal.aborted) throw abortReason(signal);
    signal.addEventListener("abort", onAbort, { once: true });
    return await Promise.race([reader.read(), aborted]);
  } catch (e) {
    throw readError(e);
  } finally {
    signal.removeEventListener("abort", onAbort);
  }
}

function abortReason(signal: AbortSignal): unknown {
  return signal.reason instanceof Error
    ? signal.reason
    : new DOMException("The stream was aborted", "AbortError");
}

/**
 * Classify a read failure: an `AbortError` is rethrown unchanged so a caller
 * abort stays an abort; a `TimeoutError` and any transport failure become a
 * {@link StreamError} carrying the original error.
 */
function readError(e: unknown): unknown {
  const name = e instanceof Error ? e.name : undefined;
  if (name === "AbortError") return e;
  return new StreamError({
    message: name === "TimeoutError" ? TIMED_OUT_MESSAGE : READ_FAILED_MESSAGE,
    originalError: e instanceof Error ? e : undefined,
  });
}

// ---------------------------------------------------------------------------
// SSE decoding: mirrors openai/src/core/streaming.ts
// ---------------------------------------------------------------------------

/** Incremental bytes-to-events decoder: chunker, then line and SSE decoders. */
class SSEEventDecoder {
  private chunker = new SSEChunker();
  private lineDecoder = new LineDecoder();
  private sseDecoder = new SSEDecoder();

  push(chunk: Uint8Array | ArrayBuffer | string): ServerSentEvent[] {
    return this.decodeChunks(this.chunker.push(chunk));
  }

  /** Flush buffered input at end of body. */
  end(): ServerSentEvent[] {
    const events = this.decodeChunks(this.chunker.flush());
    for (const line of this.lineDecoder.flush()) {
      const sse = this.sseDecoder.decode(line);
      if (sse) events.push(sse);
    }
    return events;
  }

  private decodeChunks(chunks: Uint8Array[]): ServerSentEvent[] {
    const events: ServerSentEvent[] = [];
    for (const chunk of chunks) {
      for (const line of this.lineDecoder.decode(chunk)) {
        const sse = this.sseDecoder.decode(line);
        if (sse) events.push(sse);
      }
    }
    return events;
  }
}

/**
 * Accumulate raw bytes and return complete SSE chunks: split on each
 * double-newline boundary. Mirrors openai's `iterSSEChunks`.
 */
class SSEChunker {
  private data = new Uint8Array();

  push(chunk: Uint8Array | ArrayBuffer | string): Uint8Array[] {
    const binaryChunk =
      chunk instanceof ArrayBuffer
        ? new Uint8Array(chunk)
        : typeof chunk === "string"
          ? new TextEncoder().encode(chunk)
          : chunk;

    const newData = new Uint8Array(this.data.length + binaryChunk.length);
    newData.set(this.data);
    newData.set(binaryChunk, this.data.length);
    this.data = newData;

    const chunks: Uint8Array[] = [];
    let patternIndex = findDoubleNewlineIndex(this.data);
    while (patternIndex !== -1) {
      chunks.push(this.data.slice(0, patternIndex));
      this.data = this.data.slice(patternIndex);
      patternIndex = findDoubleNewlineIndex(this.data);
    }
    return chunks;
  }

  flush(): Uint8Array[] {
    if (this.data.length === 0) return [];
    const rest = this.data;
    this.data = new Uint8Array();
    return [rest];
  }
}

/**
 * Find the index just past the first `\n\n`, `\r\r`, or `\r\n\r\n` in `buffer`,
 * or -1. Mirrors openai's `findDoubleNewlineIndex`.
 */
function findDoubleNewlineIndex(buffer: Uint8Array): number {
  const newline = 0x0a; // \n
  const carriage = 0x0d; // \r

  for (let i = 0; i < buffer.length - 1; i++) {
    if (buffer[i] === newline && buffer[i + 1] === newline) {
      return i + 2;
    }
    if (buffer[i] === carriage && buffer[i + 1] === carriage) {
      return i + 2;
    }
    if (
      buffer[i] === carriage &&
      buffer[i + 1] === newline &&
      i + 3 < buffer.length &&
      buffer[i + 2] === carriage &&
      buffer[i + 3] === newline
    ) {
      return i + 4;
    }
  }

  return -1;
}

/**
 * Splits incoming byte/string chunks into individual lines, handling line
 * endings (`\n`, `\r`, `\r\n`) that may straddle chunk boundaries. A simplified
 * port of openai's `LineDecoder`.
 */
class LineDecoder {
  private buffer: string;
  private decoder: TextDecoder;

  constructor() {
    this.buffer = "";
    this.decoder = new TextDecoder("utf-8");
  }

  decode(chunk: Uint8Array | string | null | undefined): string[] {
    if (chunk == null) return [];

    const text = typeof chunk === "string" ? chunk : this.decoder.decode(chunk, { stream: true });

    this.buffer += text;

    const lines: string[] = [];
    let lineStart = 0;
    for (let i = 0; i < this.buffer.length; i++) {
      const ch = this.buffer[i];
      if (ch === "\n") {
        lines.push(this.buffer.slice(lineStart, i));
        lineStart = i + 1;
      } else if (ch === "\r") {
        lines.push(this.buffer.slice(lineStart, i));
        // Swallow a following \n so \r\n counts as one line break.
        if (this.buffer[i + 1] === "\n") i++;
        lineStart = i + 1;
      }
    }
    this.buffer = this.buffer.slice(lineStart);
    return lines;
  }

  flush(): string[] {
    if (!this.buffer) return [];
    const remaining = [this.buffer];
    this.buffer = "";
    return remaining;
  }
}

/** A direct port of openai's `SSEDecoder`. */
class SSEDecoder {
  private data: string[];
  private event: string | null;
  private chunks: string[];

  constructor() {
    this.event = null;
    this.data = [];
    this.chunks = [];
  }

  decode(line: string): ServerSentEvent | null {
    if (line.endsWith("\r")) {
      line = line.substring(0, line.length - 1);
    }

    if (!line) {
      // Empty line: dispatch the buffered event (if any).
      if (!this.event && !this.data.length) return null;

      const sse: ServerSentEvent = {
        event: this.event,
        data: this.data.join("\n"),
        raw: this.chunks,
      };

      this.event = null;
      this.data = [];
      this.chunks = [];

      return sse;
    }

    this.chunks.push(line);

    if (line.startsWith(":")) {
      return null;
    }

    let [fieldname, , value] = partition(line, ":");

    if (value.startsWith(" ")) {
      value = value.substring(1);
    }

    if (fieldname === "event") {
      this.event = value;
    } else if (fieldname === "data") {
      this.data.push(value);
    }

    return null;
  }
}

function partition(str: string, delimiter: string): [string, string, string] {
  const index = str.indexOf(delimiter);
  if (index !== -1) {
    return [str.substring(0, index), delimiter, str.substring(index + delimiter.length)];
  }
  return [str, "", ""];
}

// Suppress "unused" for the public type re-export used by the client.
export type { ChatCompletionChunk };

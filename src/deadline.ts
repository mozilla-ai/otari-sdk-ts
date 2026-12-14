/**
 * Request deadlines and caller cancellation.
 *
 * The SDK offers three independent timers, all in milliseconds and all off by
 * default:
 *
 * - `total`: a non-streaming request, from start until the response body is
 *   read. It never bounds a stream body.
 * - `headers`: a streaming request, from start until the response headers
 *   arrive. Defaults to `total` when unset.
 * - `idle`: a stream body, the longest gap between two received byte chunks.
 *   Gateway keepalive comments and Messages `ping` events count as bytes.
 *
 * Client options set the defaults; per-call options override them field by
 * field (`undefined` inherits, `null` disables). A caller's `AbortSignal`
 * composes with the timers: whichever fires first wins, and when both have
 * fired the caller's signal wins. An SDK timer surfaces as a
 * {@link RequestTimeoutError}; a caller abort surfaces as `signal.reason`
 * unchanged.
 */

import { OtariError, RequestTimeoutError, type RequestTimeoutPhase } from "./errors.js";

/** Per-timer durations in milliseconds; `null` disables a timer. */
export interface Timeouts {
  /** Non-streaming request start until the response body is read. */
  total?: number | null;
  /** Streaming request start until response headers arrive. Defaults to `total`. */
  headers?: number | null;
  /** Longest gap between received stream bytes. */
  idle?: number | null;
}

/** Per-call options, accepted as the trailing argument of every client method. */
export interface RequestOptions {
  /** Cancels the call; its `reason` is thrown unchanged. */
  signal?: AbortSignal;
  /**
   * Overrides the client timeouts for this call. A number sets `total` and
   * `headers`; an object overrides field by field; `null` disables every timer.
   */
  timeout?: number | Timeouts | null;
}

/**
 * Per-call options for the buffered inference calls that support idempotent
 * replay: `completion`, `response`, and `message`, and their
 * `withResponseMetadata` variants.
 */
export interface InferenceRequestOptions extends RequestOptions {
  /**
   * Sent as the `Idempotency-Key` header, never in the body. Resending the
   * identical request with the same key returns the stored result instead of
   * running (and billing) it again. Must be 1 to 255 printable ASCII
   * characters with no leading or trailing space; the SDK never generates one.
   * Not supported on streaming calls, which reject it before sending.
   */
  idempotencyKey?: string;
}

/** Timers after layering. `undefined` means never set at any layer. */
export interface ResolvedTimeouts {
  total: number | null | undefined;
  headers: number | null | undefined;
  idle: number | null | undefined;
}

export const NO_TIMEOUTS: ResolvedTimeouts = Object.freeze({
  total: undefined,
  headers: undefined,
  idle: undefined,
});

const FIELDS = ["total", "headers", "idle"] as const;

function validateMs(value: unknown, label: string): number | null | undefined {
  if (value === undefined || value === null) return value;
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    throw new RangeError(
      `${label} must be a positive, finite number of milliseconds, or null to disable it`,
    );
  }
  return value;
}

/**
 * Layer `override` over `base`. A number sets `total` and `headers`; an object
 * overrides only the fields it defines; `null` disables every timer.
 * Throws a `RangeError` for a zero, negative, or non-finite duration.
 */
export function resolveTimeouts(
  base: ResolvedTimeouts,
  override: number | Timeouts | null | undefined,
): ResolvedTimeouts {
  if (override === undefined) return base;
  if (override === null) return { total: null, headers: null, idle: null };
  if (typeof override === "number") {
    const ms = validateMs(override, "timeout");
    return { ...base, total: ms, headers: ms };
  }
  if (typeof override !== "object") {
    throw new RangeError("timeout must be a number of milliseconds, a Timeouts object, or null");
  }
  const result = { ...base };
  for (const field of FIELDS) {
    if (override[field] !== undefined)
      result[field] = validateMs(override[field], `timeout.${field}`);
  }
  return result;
}

/** The effective streaming header timeout: `headers`, else `total`. */
export function headersTimeout(t: ResolvedTimeouts): number | null {
  return (t.headers === undefined ? t.total : t.headers) ?? null;
}

/**
 * One call's cancellation scope: links the caller's signal with an SDK timer
 * and classifies failures by which source fired.
 */
export class Deadline {
  /** The signal to hand to `fetch`, or undefined when nothing can cancel the call. */
  readonly signal: AbortSignal | undefined;
  private readonly internal = new AbortController();
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor(
    private readonly callerSignal: AbortSignal | undefined,
    ms: number | null | undefined,
    phase: RequestTimeoutPhase,
  ) {
    if (ms) {
      this.timer = setTimeout(() => {
        this.internal.abort(new RequestTimeoutError({ phase, timeoutMs: ms }));
      }, ms);
      this.signal = callerSignal
        ? AbortSignal.any([callerSignal, this.internal.signal])
        : this.internal.signal;
    } else {
      this.signal = callerSignal;
    }
  }

  /** Throw the caller's reason when its signal has already fired. */
  throwIfAborted(): void {
    if (this.callerSignal?.aborted) throw this.callerSignal.reason;
  }

  clear(): void {
    clearTimeout(this.timer);
  }

  /**
   * Return the error to surface for `error`, or undefined to fall through to
   * the regular error mapping. The caller's signal wins over the SDK timer.
   */
  classify(error: unknown, bodyPhase: RequestTimeoutPhase): unknown {
    if (this.callerSignal?.aborted) return this.callerSignal.reason;
    if (this.internal.signal.aborted) return this.internal.signal.reason;
    return transportTimeout(error, bodyPhase);
  }
}

const UNDICI_PHASES: Record<string, RequestTimeoutPhase | "body"> = {
  UND_ERR_CONNECT_TIMEOUT: "connect",
  UND_ERR_HEADERS_TIMEOUT: "headers",
  UND_ERR_BODY_TIMEOUT: "body",
};

function errorCode(value: unknown): string | undefined {
  if (value && typeof value === "object" && "code" in value) {
    const code = (value as { code: unknown }).code;
    return typeof code === "string" ? code : undefined;
  }
  return undefined;
}

/**
 * Map a transport timeout the SDK did not configure (undici's connect, header,
 * or body timeout) to a {@link RequestTimeoutError} with `timeoutMs: null`.
 * Unwraps the generated core's `FetchError` and `fetch`'s `TypeError` causes.
 * A body timeout reports `bodyPhase` (`total` for a buffered call, `idle` for a
 * stream). Returns undefined for anything else.
 */
export function transportTimeout(
  error: unknown,
  bodyPhase: RequestTimeoutPhase,
): RequestTimeoutError | undefined {
  // A mapped gateway error is an HTTP answer, never a transport timeout.
  if (error instanceof OtariError) return undefined;
  let current: unknown = error;
  for (let depth = 0; depth < 4 && current && typeof current === "object"; depth++) {
    const code = errorCode(current);
    const phase =
      code !== undefined && Object.hasOwn(UNDICI_PHASES, code) ? UNDICI_PHASES[code] : undefined;
    if (phase) {
      return new RequestTimeoutError({
        phase: phase === "body" ? bodyPhase : phase,
        timeoutMs: null,
        originalError: error instanceof Error ? error : undefined,
      });
    }
    current = (current as { cause?: unknown }).cause;
  }
  return undefined;
}

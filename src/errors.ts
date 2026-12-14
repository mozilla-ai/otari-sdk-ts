/**
 * Exception hierarchy for otari gateway errors.
 *
 * Mirrors the Python SDK's exception classes used by the gateway provider.
 * In platform mode, OpenAI APIError status codes are mapped to these typed
 * errors so callers can handle specific failure modes.
 */

export interface OtariErrorOptions {
  message?: string;
  statusCode?: number;
  originalError?: Error;
  providerName?: string;
  /** Stable machine-readable gateway error code (e.g. `"budget_exceeded"`), when sent. */
  code?: string;
  /** Gateway request ID from the `Otari-Request-ID` header, when sent. */
  requestId?: string;
}

export class OtariError extends Error {
  static defaultMessage: string = "An error occurred";

  readonly statusCode?: number;
  readonly originalError?: Error;
  readonly providerName?: string;
  /** Stable machine-readable gateway error code (e.g. `"budget_exceeded"`), when sent. */
  readonly code?: string;
  /** Gateway request ID from the `Otari-Request-ID` header, when sent. */
  readonly requestId?: string;

  constructor(options: OtariErrorOptions = {}) {
    const message = options.message ?? (new.target as typeof OtariError).defaultMessage;
    super(message);
    this.name = new.target.name;
    this.statusCode = options.statusCode;
    this.originalError = options.originalError;
    this.providerName = options.providerName;
    this.code = options.code;
    this.requestId = options.requestId;
  }

  override toString(): string {
    if (this.providerName) {
      return `[${this.providerName}] ${this.message}`;
    }
    return this.message;
  }
}

/**
 * Raised when authentication with the gateway fails (HTTP 401, or a 403 that
 * carries no recognized gateway error code).
 */
export class AuthenticationError extends OtariError {
  static override defaultMessage = "Authentication failed";
}

/**
 * Raised when the gateway refuses an authenticated request by policy (for
 * example a model that is not allowed, a blocked user, or a guardrail
 * violation). Identified by the gateway error code, not by status alone; a 403
 * without a recognized code stays an {@link AuthenticationError}.
 */
export class PermissionDeniedError extends OtariError {
  static override defaultMessage = "Permission denied";
}

/** Raised when a budget (key, user, team, or end user) blocks the request. */
export class BudgetExceededError extends PermissionDeniedError {
  static override defaultMessage = "Budget exceeded";

  /** Which budget blocked the request, from the `Otari-Budget-Scope` header. */
  readonly budgetScope?: string;
  /** Value of the Retry-After header, when the server provides one. */
  readonly retryAfter?: string;
  /** End user named in the response body (`end_user`), when present. */
  readonly endUser?: string;
  /** Value of the `Otari-End-User-Budget` header, when present. */
  readonly endUserBudget?: string;

  constructor(
    options: OtariErrorOptions & {
      budgetScope?: string;
      retryAfter?: string;
      endUser?: string;
      endUserBudget?: string;
    } = {},
  ) {
    super(options);
    this.budgetScope = options.budgetScope;
    this.retryAfter = options.retryAfter;
    this.endUser = options.endUser;
    this.endUserBudget = options.endUserBudget;
  }
}

/**
 * Raised when the gateway is missing setup an operator must fix (an
 * unconfigured provider, rejected provider credentials, or an unconfigured
 * guardrail). Not retryable. The gateway uses HTTP 424 only for setup
 * failures, so a 424 without a recognized code maps here too.
 */
export class ProviderSetupError extends OtariError {
  static override defaultMessage = "Provider setup required";
}

/**
 * Raised when the gateway answers with a redirect. The SDK never follows one,
 * because the request carries credentials and a redirect may name another host.
 */
export class RedirectError extends OtariError {
  static override defaultMessage = "The gateway answered with a redirect";

  /** Value of the Location header, when the runtime exposes it. */
  readonly location?: string;

  constructor(options: OtariErrorOptions & { location?: string } = {}) {
    super(options);
    this.location = options.location;
  }
}

/** Raised when the requested model is not found (HTTP 404). */
export class ModelNotFoundError extends OtariError {
  static override defaultMessage = "Model not found";
}

/** Raised when the user's budget or credits are exhausted (HTTP 402). */
export class InsufficientFundsError extends OtariError {
  static override defaultMessage = "Insufficient funds or budget exceeded";
}

/** Raised when the API rate limit is exceeded (HTTP 429). */
export class RateLimitError extends OtariError {
  static override defaultMessage = "Rate limit exceeded";

  /** Value of the Retry-After header, when the server provides one. */
  readonly retryAfter?: string;

  constructor(options: OtariErrorOptions & { retryAfter?: string } = {}) {
    super(options);
    this.retryAfter = options.retryAfter;
  }
}

/** Raised when the upstream provider is unreachable or errors (HTTP 502). */
export class UpstreamProviderError extends OtariError {
  static override defaultMessage = "Upstream provider error";
}

/**
 * Raised while consuming a streaming response that had already started (HTTP
 * 200): the gateway sent an error event, the stream ended before its terminal
 * event, a chunk could not be parsed, or reading the body failed or timed out.
 *
 * The message is the gateway's own `error.message` for error events, or a fixed
 * description otherwise; it never contains raw stream payloads. `code` carries
 * the gateway's error code when the event included a valid one, and
 * `originalError` the underlying transport error, when there was one.
 */
export class StreamError extends OtariError {
  static override defaultMessage = "The stream failed";
}

/** Raised when the gateway times out waiting for the upstream provider (HTTP 504). */
export class GatewayTimeoutError extends OtariError {
  static override defaultMessage = "Gateway timeout waiting for upstream provider";
}

/** Raised when attempting to retrieve results for a batch that is not yet complete (HTTP 409). */
export class BatchNotCompleteError extends OtariError {
  static override defaultMessage = "Batch is not yet complete";
  readonly batchId?: string;
  readonly batchStatus?: string;

  constructor(options: OtariErrorOptions & { batchId?: string; batchStatus?: string } = {}) {
    super(options);
    this.batchId = options.batchId;
    this.batchStatus = options.batchStatus;
  }
}

/**
 * Raised when the gateway reports that the selected provider does not
 * support a requested capability (e.g. moderation).
 *
 * Detected by matching the gateway's 400 body detail against the
 * well-known phrasing `"does not support moderation"` (extended in the
 * future for other capabilities).
 */
export class UnsupportedCapabilityError extends OtariError {
  static override defaultMessage = "The selected provider does not support this capability";

  /** Capability that was requested (e.g. `"moderation"`, `"multimodal_moderation"`). */
  readonly capability: string;

  /** Provider name reported by the gateway (e.g. `"anthropic"`). */
  readonly provider: string;

  constructor(options: OtariErrorOptions & { capability: string; provider: string }) {
    super(options);
    this.capability = options.capability;
    this.provider = options.provider;
  }
}

/** Which SDK timeout fired: see {@link RequestTimeoutError}. */
export type RequestTimeoutPhase = "connect" | "headers" | "total" | "idle";

const PHASE_DESCRIPTIONS: Record<RequestTimeoutPhase, string> = {
  connect: "while connecting",
  headers: "waiting for response headers",
  total: "before the response completed",
  idle: "waiting for more stream data",
};

/**
 * Raised when an SDK-enforced timeout fires (the `timeout` client or per-call
 * option), or when the platform's own transport timeout fires on a request the
 * SDK did not bound (for example undici's default header or body timeout).
 *
 * `phase` names the timer: `total` (non-streaming request start to body read),
 * `headers` (streaming request start to response headers), `idle` (gap between
 * received stream bytes), or `connect` (only reported for a transport connect
 * timeout; the SDK has no connect knob). `timeoutMs` is the configured
 * duration, or null when the timeout came from the transport.
 *
 * This is distinct from {@link GatewayTimeoutError}, which is the gateway's
 * HTTP 504 answer, and from a caller's own `AbortSignal`, whose `reason` is
 * thrown unchanged.
 *
 * The request may or may not have reached the gateway, so its outcome is
 * unknown. With an `idempotencyKey`, resending the identical request with the
 * same key is safe (see {@link ConnectionError}).
 */
export class RequestTimeoutError extends OtariError {
  static override defaultMessage = "The request timed out";

  readonly phase: RequestTimeoutPhase;
  readonly timeoutMs: number | null;

  constructor(
    options: OtariErrorOptions & { phase: RequestTimeoutPhase; timeoutMs?: number | null },
  ) {
    const timeoutMs = options.timeoutMs ?? null;
    const after = timeoutMs === null ? "" : ` after ${timeoutMs} ms`;
    super({
      ...options,
      message: options.message ?? `request timed out ${PHASE_DESCRIPTIONS[options.phase]}${after}`,
    });
    this.phase = options.phase;
    this.timeoutMs = timeoutMs;
  }
}

/**
 * Raised locally, before any request is sent, when a call's request options
 * are invalid for that call: a malformed `idempotencyKey` (not 1 to 255
 * printable ASCII characters, or with a leading or trailing space), or an
 * `idempotencyKey` on a streaming call, where the gateway would silently ignore
 * it. Nothing reached the gateway, so `statusCode` is unset.
 */
export class InvalidRequestOptionsError extends OtariError {
  static override defaultMessage = "Invalid request options";
}

/**
 * Raised when a request that sent an `Idempotency-Key` to chat completions,
 * messages, or responses gets HTTP 409: the original request with that key is
 * still running. Wait `retryAfter` seconds, then resend the identical request
 * with the same key. The SDK never retries by itself.
 */
export class IdempotencyInFlightError extends OtariError {
  static override defaultMessage = "A request with this Idempotency-Key is still in progress";

  /**
   * Seconds to wait before retrying, from the `Retry-After` header when it is
   * a non-negative integer; otherwise undefined.
   */
  readonly retryAfter?: number;

  constructor(options: OtariErrorOptions & { retryAfter?: number } = {}) {
    super(options);
    this.retryAfter = options.retryAfter;
  }
}

/**
 * Raised when a request that sent an `Idempotency-Key` gets HTTP 422 because
 * the key was already used for a different request (different body or shaping
 * headers). Use a new key for a new request.
 *
 * Detected from the gateway's fixed detail sentence ("already used for a
 * different request"), since the gateway sends no dedicated code. If the
 * gateway rewords it, the SDK falls back to the generic status mapping.
 */
export class IdempotencyKeyReusedError extends OtariError {
  static override defaultMessage = "This Idempotency-Key was already used for a different request";
}

/**
 * Raised when the request failed at the network level (connection refused or
 * reset, DNS failure, socket closed before or while the response was read)
 * without an HTTP response the SDK could read. The request may or may not have
 * reached the gateway, so its outcome is unknown. `originalError` holds the
 * platform error.
 *
 * With an `idempotencyKey`, resending the identical request with the same key
 * is safe: the gateway replays the stored result instead of running it again.
 * This is distinct from {@link GatewayTimeoutError} (the gateway's HTTP 504)
 * and from {@link RequestTimeoutError} (an SDK or transport timeout, also
 * outcome unknown).
 */
export class ConnectionError extends OtariError {
  static override defaultMessage = "The connection to the gateway failed";
}

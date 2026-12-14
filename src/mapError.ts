/**
 * Unified gateway-error mapping for the otari client.
 *
 * Applied in *both* auth modes (platform and non-platform), so callers always
 * get one of the typed exceptions in `./errors`. Classification is code first:
 * the gateway's stable error code (the `Otari-Error-Code` header, or `code` in
 * the body) picks the class when it is a known code; otherwise the status
 * table, which mirrors the Python reference's `_base.py`, decides. Unknown codes
 * fall back by status and are still exposed on `OtariError.code`.
 *
 * The generated core (`./_client`) throws a `ResponseError` carrying the raw
 * `fetch` `Response` on any non-2xx status; the SSE streaming shim also gets a
 * raw failed `Response`. Both feed through {@link mapResponseError} /
 * {@link mapResponse}, which read the status, headers, and `{detail}` body and
 * return the appropriate typed error.
 */

import {
  AuthenticationError,
  BatchNotCompleteError,
  BudgetExceededError,
  ConnectionError,
  GatewayTimeoutError,
  IdempotencyInFlightError,
  IdempotencyKeyReusedError,
  InsufficientFundsError,
  ModelNotFoundError,
  OtariError,
  PermissionDeniedError,
  ProviderSetupError,
  RateLimitError,
  RedirectError,
  UnsupportedCapabilityError,
  UpstreamProviderError,
} from "./errors.js";
import { REQUEST_ID_HEADER } from "./responseMetadata.js";

export const PROVIDER_NAME = "gateway";

/**
 * Locked phrasing the gateway uses to signal that the selected provider does
 * not support a moderation request (plain or multimodal).
 */
const UNSUPPORTED_MODERATION_RE = /does not support (?:multimodal )?moderation/;

/** Names the single provider attempt that served the request, not the whole resolve call. */
const ATTEMPT_ID_HEADER = "Otari-Attempt-ID";

const RETRY_AFTER_HEADER = "retry-after";
const ERROR_CODE_HEADER = "Otari-Error-Code";
const BUDGET_SCOPE_HEADER = "Otari-Budget-Scope";
const END_USER_BUDGET_HEADER = "Otari-End-User-Budget";

/** Shape of a gateway error code; anything else is treated as absent. */
const ERROR_CODE_RE = /^[a-z][a-z0-9_]{0,63}$/;

/** Printable, non-whitespace ASCII, 1 to 128 characters. */
const REQUEST_ID_RE = /^[\x21-\x7e]{1,128}$/;

type CodeKind = "budget" | "permission" | "setup" | "rate_limit" | "funds" | "model_not_found";

/** Known gateway error codes and the class family each maps to. */
const KNOWN_CODES: Record<string, CodeKind> = {
  budget_exceeded: "budget",
  model_not_allowed: "permission",
  model_not_serving: "permission",
  user_blocked: "permission",
  user_mismatch: "permission",
  private_inference_not_allowed: "permission",
  country_not_supported: "permission",
  web_access_disabled: "permission",
  end_user_budget_not_allowed: "permission",
  end_user_limit_reached: "permission",
  guardrail_violation: "permission",
  provider_not_configured: "setup",
  provider_credential_rejected: "setup",
  guardrail_not_configured: "setup",
  rate_limited: "rate_limit",
  upstream_rate_limited: "rate_limit",
  insufficient_funds: "funds",
  pricing_required: "funds",
  model_not_found: "model_not_found",
  invalid_model: "model_not_found",
};

/**
 * The gateway's fixed 422 detail for a key reused with a different request
 * (`IDEMPOTENCY_KEY_REUSED_DETAIL`). It carries no dedicated error code.
 */
const KEY_REUSED_PHRASE = "already used for a different request";

const NON_NEGATIVE_INTEGER_RE = /^\d+$/;

/**
 * What the caller knows about the request that failed. Only the buffered chat
 * completions, messages, and responses calls set it; every other call maps as
 * before.
 */
export interface ErrorContext {
  /** The request sent an `Idempotency-Key` to chat completions, messages, or responses. */
  idempotencyKeySent?: boolean;
}

const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308]);

/** A browser hides a manual redirect behind an opaque response with status 0. */
function isRedirect(response: Response): boolean {
  return response.type === "opaqueredirect" || REDIRECT_STATUSES.has(response.status);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value != null && typeof value === "object" && !Array.isArray(value);
}

/** Parse the body text as a JSON object, or return undefined. */
function parseBody(bodyText: string): Record<string, unknown> | undefined {
  if (!bodyText) return undefined;
  try {
    const parsed: unknown = JSON.parse(bodyText);
    return isRecord(parsed) ? parsed : undefined;
  } catch {
    return undefined;
  }
}

/** Pull the gateway's human-readable detail out of an error body. */
function extractDetail(
  bodyText: string,
  parsed: Record<string, unknown> | undefined,
  fallback: string,
): string {
  if (parsed) return detailFromObject(parsed) ?? bodyText;
  return bodyText || fallback;
}

function validCode(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const code = value.trim();
  return ERROR_CODE_RE.test(code) ? code : undefined;
}

/**
 * The gateway error code, in precedence order: the `Otari-Error-Code` header,
 * the top-level body `code`, then `detail.code` when `detail` is an object.
 * The first candidate that is present wins; a malformed one counts as absent.
 */
function extractCode(
  headers: Headers | undefined,
  parsed: Record<string, unknown> | undefined,
): string | undefined {
  const header = headerGet(headers, ERROR_CODE_HEADER);
  const fromHeader = header === undefined ? undefined : validCode(header);
  if (fromHeader) return fromHeader;
  const fromBody = validCode(parsed?.code);
  if (fromBody) return fromBody;
  const detail = parsed?.detail;
  return isRecord(detail) ? validCode(detail.code) : undefined;
}

function extractRequestId(headers: Headers | undefined): string | undefined {
  const value = headerGet(headers, REQUEST_ID_HEADER);
  return value !== undefined && REQUEST_ID_RE.test(value) ? value : undefined;
}

function detailFromObject(parsed: Record<string, unknown>): string | undefined {
  const detail = parsed.detail ?? parsed.message ?? parsed.error;
  if (typeof detail === "string") return detail;
  if (detail && typeof detail === "object") {
    const nested = (detail as Record<string, unknown>).message;
    if (typeof nested === "string") return nested;
  }
  if (detail != null) return JSON.stringify(detail);
  return undefined;
}

function parseUnsupportedProvider(detail: string): string {
  const match = detail.match(/Provider\s+(\S+)\s+does not/);
  return match ? match[1] : "unknown";
}

function extractBatchId(message: string): string | undefined {
  return message.match(/Batch '([^']+)'/)?.[1];
}

function extractStatus(message: string): string | undefined {
  return message.match(/status: (\w+)/)?.[1];
}

interface MappedErrorInput {
  status: number;
  detail: string;
  attemptId?: string;
  retryAfter?: string;
  originalError?: Error;
  code?: string;
  requestId?: string;
  budgetScope?: string;
  endUser?: string;
  endUserBudget?: string;
  context?: ErrorContext;
}

function parseRetryAfterSeconds(value: string | undefined): number | undefined {
  if (value === undefined || !NON_NEGATIVE_INTEGER_RE.test(value.trim())) return undefined;
  const seconds = Number(value.trim());
  return Number.isSafeInteger(seconds) ? seconds : undefined;
}

/**
 * Typed-error classification, applied in both auth modes. Order: the locked
 * unsupported-moderation 400, then the known gateway code table, then the
 * status table (which mirrors the Python reference) for a missing or unknown
 * code. A 403 without a known code stays `AuthenticationError` for
 * compatibility; a 424 without a known code is `ProviderSetupError`, because
 * the gateway uses 424 only for setup failures.
 */
function buildError(input: MappedErrorInput): OtariError {
  const { status, detail, attemptId, retryAfter, originalError, code } = input;
  const message = attemptId ? `${detail} (attempt_id=${attemptId})` : detail;
  const base = {
    message,
    statusCode: status,
    originalError,
    providerName: PROVIDER_NAME,
    code,
    requestId: input.requestId,
  };

  if (status === 400 && UNSUPPORTED_MODERATION_RE.test(detail)) {
    return new UnsupportedCapabilityError({
      ...base,
      provider: parseUnsupportedProvider(detail),
      capability: detail.includes("multimodal") ? "multimodal_moderation" : "moderation",
    });
  }

  switch (code !== undefined && Object.hasOwn(KNOWN_CODES, code) ? KNOWN_CODES[code] : undefined) {
    case "budget":
      return new BudgetExceededError({
        ...base,
        budgetScope: input.budgetScope,
        retryAfter,
        endUser: input.endUser,
        endUserBudget: input.endUserBudget,
      });
    case "permission":
      return new PermissionDeniedError(base);
    case "setup":
      return new ProviderSetupError(base);
    case "rate_limit":
      return new RateLimitError({ ...base, retryAfter });
    case "funds":
      return new InsufficientFundsError(base);
    case "model_not_found":
      return new ModelNotFoundError(base);
  }

  // Idempotency outcomes, only for a keyed chat/messages/responses request. A
  // 409 there is the in-flight answer (batch 409s come from /batches routes,
  // which never carry a key); a 422 is key reuse only when the gateway's
  // fixed sentence says so, so validation 422s keep the status fallback.
  if (input.context?.idempotencyKeySent) {
    if (status === 409) {
      return new IdempotencyInFlightError({
        ...base,
        retryAfter: parseRetryAfterSeconds(retryAfter),
      });
    }
    if (status === 422 && detail.includes(KEY_REUSED_PHRASE)) {
      return new IdempotencyKeyReusedError(base);
    }
  }

  switch (status) {
    case 401:
    case 403:
      return new AuthenticationError(base);
    case 402:
      return new InsufficientFundsError(base);
    case 404:
      return new ModelNotFoundError(base);
    case 424:
      return new ProviderSetupError(base);
    case 409:
      return new BatchNotCompleteError({
        ...base,
        batchId: extractBatchId(detail),
        batchStatus: extractStatus(detail),
      });
    case 429:
      return new RateLimitError({ ...base, retryAfter });
    case 504:
      return new GatewayTimeoutError(base);
    default:
      if (status === 502 || (status >= 500 && status < 600)) {
        return new UpstreamProviderError(base);
      }
      return new OtariError(base);
  }
}

function headerGet(headers: Headers | undefined, name: string): string | undefined {
  return headers?.get(name) ?? undefined;
}

/**
 * Map a raw failed `fetch` `Response` (status + headers + body) to a typed
 * otari error. Used by the streaming shim and the raw-fetch helpers.
 */
export async function mapResponse(
  response: Response,
  originalError?: Error,
  context?: ErrorContext,
): Promise<OtariError> {
  if (isRedirect(response)) {
    const location = headerGet(response.headers, "location");
    return new RedirectError({
      message:
        `The gateway answered with a redirect${location ? ` to ${location}` : ""}, which the SDK ` +
        "does not follow. Set apiBase to the address the gateway answers on.",
      statusCode: response.status,
      originalError,
      providerName: PROVIDER_NAME,
      location,
    });
  }
  let bodyText = "";
  try {
    bodyText = await response.text();
  } catch {
    // Body already consumed or unavailable; fall back to status text.
  }
  const parsed = parseBody(bodyText);
  const detail = extractDetail(bodyText, parsed, response.statusText || "An error occurred");
  const endUser = parsed?.end_user;
  return buildError({
    status: response.status,
    detail,
    attemptId: headerGet(response.headers, ATTEMPT_ID_HEADER),
    retryAfter: headerGet(response.headers, RETRY_AFTER_HEADER),
    originalError,
    code: extractCode(response.headers, parsed),
    requestId: extractRequestId(response.headers),
    budgetScope: headerGet(response.headers, BUDGET_SCOPE_HEADER),
    endUser: typeof endUser === "string" ? endUser : undefined,
    endUserBudget: headerGet(response.headers, END_USER_BUDGET_HEADER),
    context,
  });
}

/**
 * Map a generated-core `ResponseError`-like value to a typed otari error.
 *
 * The generated `ResponseError` carries the raw `Response` on its `.response`
 * field. Anything that isn't a recognizable `ResponseError` (network failure,
 * `RequiredError`, etc.) is returned unchanged so it propagates as-is.
 */
export async function mapError(error: unknown, context?: ErrorContext): Promise<unknown> {
  if (error && typeof error === "object" && "response" in error) {
    const response = (error as { response: unknown }).response;
    if (response instanceof Response) {
      const originalError = error instanceof Error ? error : undefined;
      return mapResponse(response, originalError, context);
    }
  }
  return error;
}

/** Node/undici and system error codes for a connection that failed or dropped. */
const NETWORK_ERROR_CODES = new Set([
  "ECONNRESET",
  "ECONNREFUSED",
  "ECONNABORTED",
  "EPIPE",
  "ENOTFOUND",
  "EAI_AGAIN",
  "ENETUNREACH",
  "EHOSTUNREACH",
  "ENETDOWN",
  "ETIMEDOUT",
  "UND_ERR_SOCKET",
  "UND_ERR_CLOSED",
  "UND_ERR_DESTROYED",
]);

/** Messages `fetch` uses for a network failure (Node, Chromium, Firefox, Safari). */
const FETCH_FAILURE_MESSAGES = new Set([
  "fetch failed",
  "terminated",
  "Failed to fetch",
  "NetworkError when attempting to fetch resource.",
  "Load failed",
]);

function isNetworkFailure(value: object): boolean {
  // The generated core wraps a rejected fetch in a `FetchError` with no response.
  if ((value as { name?: unknown }).name === "FetchError" && !("response" in value)) return true;
  const code = (value as { code?: unknown }).code;
  if (typeof code === "string" && NETWORK_ERROR_CODES.has(code)) return true;
  return value instanceof TypeError && FETCH_FAILURE_MESSAGES.has(value.message);
}

/**
 * Map a network-level failure (no readable HTTP response) to a
 * {@link ConnectionError} carrying the original error. Walks a few `cause`
 * levels, as `fetch` and the generated core wrap the socket error. Returns
 * undefined for anything else, including mapped gateway errors, so programming
 * errors are not disguised as connection failures. Timeouts and aborts are
 * classified before this runs.
 */
export function mapConnectionError(error: unknown): ConnectionError | undefined {
  if (error instanceof OtariError || !(error instanceof Error)) return undefined;
  let current: unknown = error;
  for (let depth = 0; depth < 4 && current && typeof current === "object"; depth++) {
    if (isNetworkFailure(current)) {
      return new ConnectionError({
        message: `The connection to the gateway failed: ${error.message}`,
        originalError: error,
        providerName: PROVIDER_NAME,
      });
    }
    current = (current as { cause?: unknown }).cause;
  }
  return undefined;
}

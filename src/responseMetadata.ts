export const REQUEST_ID_HEADER = "Otari-Request-ID";
export const PROVIDER_HEADER = "Otari-Provider";
export const MODEL_HEADER = "Otari-Model";
export const ATTEMPT_COUNT_HEADER = "Otari-Attempt-Count";
export const FALLBACK_HEADER = "Otari-Fallback";
export const DEPLOYMENT_PAID_HEADER = "Otari-Deployment-Paid";
export const RESPONSE_DURATION_MS_HEADER = "Otari-Response-Duration-Ms";
export const IDEMPOTENT_REPLAYED_HEADER = "Otari-Idempotent-Replayed";

/**
 * The cost the gateway reported inline for one call.
 *
 * `not_reported` means the response carried no inline cost. That is not the
 * same as unpriced: the model may be unpriced, the cost may not have been
 * attached, the stream may have ended early, or the server may not be an Otari
 * gateway. Look the request up with `GET /api/v1/usage/requests/{id}` to
 * recover its settled cost.
 *
 * `reported` keeps the gateway's six-decimal USD strings as sent; a value of
 * `"0.000000"` is a known zero cost.
 */
export type ResponseCost =
  | { readonly kind: "not_reported" }
  | {
      readonly kind: "reported";
      /** Six-decimal USD string, for example `"0.012400"`. */
      readonly costUsd: string;
      /** Where the price came from (`organization`, `deployment`, `defaults`, `reported`, ...). */
      readonly pricingSource: string;
      /** Tool cost as a six-decimal USD string, or null when the gateway did not send one. */
      readonly toolCostUsd: string | null;
    };

/**
 * Per-call gateway metadata, read only from this call's HTTP response.
 *
 * Every nullable field is null when its header is missing or malformed. Null
 * means absent, never zero or false.
 */
export interface ResponseMetadata {
  /** `Otari-Request-ID`. */
  readonly requestId: string | null;
  /** `Otari-Provider`: the configured provider instance name (for example `azure-eu`). */
  readonly provider: string | null;
  /** `Otari-Model`: the model sent to the provider. Omitted by the gateway for non-ASCII names. */
  readonly model: string | null;
  /** `Otari-Attempt-Count`: how many candidates were sent the request. */
  readonly attemptCount: number | null;
  /** `Otari-Response-Duration-Ms`. For a stream, the time until the stream opened. */
  readonly durationMs: number | null;
  /** `Otari-Fallback`: whether a fallback candidate served the request. */
  readonly fallback: boolean | null;
  /** `Otari-Deployment-Paid`. */
  readonly deploymentPaid: boolean | null;
  /**
   * True only when `Otari-Idempotent-Replayed` is `true` (any case): the gateway
   * returned the stored result of an earlier request with the same
   * `idempotencyKey`, without calling the provider or billing again. False
   * otherwise, including when the gateway ignored the key because idempotency
   * is disabled there. Streams are never replayed.
   */
  readonly idempotentReplayed: boolean;
  /** Inline cost. On a stream it stays `not_reported` until the terminal usage event. */
  readonly cost: ResponseCost;
}

/** A non-streaming inference response with gateway metadata. */
export interface OtariResponse<T> {
  readonly data: T;
  /** Gateway request ID, or null when the response did not include one. */
  readonly requestId: string | null;
  /** Gateway metadata for this call. */
  readonly metadata: ResponseMetadata;
}

export const COST_NOT_REPORTED: ResponseCost = Object.freeze({ kind: "not_reported" });

const COST_PATTERN = /^\d+\.\d{6}$/;
const INTEGER_PATTERN = /^\d+$/;

function parseInteger(value: string | null): number | null {
  if (value === null || !INTEGER_PATTERN.test(value)) return null;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) ? parsed : null;
}

function parseBoolean(value: string | null): boolean | null {
  if (value === "true") return true;
  if (value === "false") return false;
  return null;
}

/** Parse the served-by header fields. Malformed values become null; this never throws. */
export function headerMetadata(headers: Headers): Omit<ResponseMetadata, "cost"> {
  return {
    requestId: headers.get(REQUEST_ID_HEADER),
    provider: headers.get(PROVIDER_HEADER),
    model: headers.get(MODEL_HEADER),
    attemptCount: parseInteger(headers.get(ATTEMPT_COUNT_HEADER)),
    durationMs: parseInteger(headers.get(RESPONSE_DURATION_MS_HEADER)),
    fallback: parseBoolean(headers.get(FALLBACK_HEADER)),
    deploymentPaid: parseBoolean(headers.get(DEPLOYMENT_PAID_HEADER)),
    idempotentReplayed: headers.get(IDEMPOTENT_REPLAYED_HEADER)?.toLowerCase() === "true",
  };
}

/**
 * Read inline cost from a raw JSON `usage` object. Reported only when
 * `cost_usd` is a six-decimal string and `pricing_source` is a string.
 */
export function costFromUsage(usage: unknown): ResponseCost {
  if (!usage || typeof usage !== "object") return COST_NOT_REPORTED;
  const { cost_usd, pricing_source, tool_cost_usd } = usage as Record<string, unknown>;
  if (typeof cost_usd !== "string" || !COST_PATTERN.test(cost_usd)) return COST_NOT_REPORTED;
  if (typeof pricing_source !== "string") return COST_NOT_REPORTED;
  return Object.freeze({
    kind: "reported",
    costUsd: cost_usd,
    pricingSource: pricing_source,
    toolCostUsd:
      typeof tool_cost_usd === "string" && COST_PATTERN.test(tool_cost_usd) ? tool_cost_usd : null,
  });
}

/** Build metadata for a buffered call from its headers and raw (pre-decode) JSON body. */
export function bufferedMetadata(headers: Headers, body: unknown): ResponseMetadata {
  const usage = body && typeof body === "object" ? (body as { usage?: unknown }).usage : undefined;
  return Object.freeze({ ...headerMetadata(headers), cost: costFromUsage(usage) });
}

/** Build an `OtariResponse` from a buffered response's headers and raw JSON body. */
export function otariResponse<T>(data: T, headers: Headers, body: unknown): OtariResponse<T> {
  const metadata = bufferedMetadata(headers, body);
  return { data, requestId: metadata.requestId, metadata };
}

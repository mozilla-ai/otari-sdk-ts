/**
 * Adapter between the shared conformance pack and this SDK's public API.
 *
 * Maps native error classes to the abstract outcome kinds in
 * `tests/conformance/pack/kinds.json`, and reads stream text, usage and
 * terminal events from what the SDK yields. Only exported SDK types are used.
 */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import {
  AuthenticationError,
  BudgetExceededError,
  GatewayTimeoutError,
  InsufficientFundsError,
  ModelNotFoundError,
  OtariError,
  PermissionDeniedError,
  ProviderSetupError,
  RateLimitError,
  RequestTimeoutError,
  StreamError,
  UpstreamProviderError,
} from "../../../src/index.js";

export const PACK_DIR = fileURLToPath(new URL("../../conformance/pack/", import.meta.url));

const KINDS = new Set(
  Object.keys(
    (JSON.parse(readFileSync(`${PACK_DIR}kinds.json`, "utf8")) as { kinds: object }).kinds,
  ),
);

/**
 * Fixed message the SDK uses for an end of body with no protocol terminal.
 * `StreamError` covers both error frames and truncation; the message is the
 * only public signal that tells them apart.
 */
const TRUNCATED_RE = /^stream ended before completion/;

/**
 * Every pack kind the error satisfies. Subtyping is honoured: a
 * `BudgetExceededError` is also `permission_denied`.
 */
export function kindsOf(error: unknown): Set<string> {
  const kinds = new Set<string>();
  const name = error instanceof Error ? error.name : undefined;

  // A caller abort is `cancelled`; a caller deadline (the native TimeoutError
  // from AbortSignal.timeout) and an SDK timeout are both `timeout`.
  if (name === "AbortError") kinds.add("cancelled");
  else if (name === "TimeoutError") kinds.add("timeout");
  else if (error instanceof RequestTimeoutError) kinds.add("timeout");
  else if (error instanceof StreamError) {
    kinds.add(TRUNCATED_RE.test(error.message) ? "stream_truncated" : "stream_error");
  } else if (error instanceof BudgetExceededError) {
    kinds.add("budget_exceeded").add("permission_denied");
  } else if (error instanceof PermissionDeniedError) kinds.add("permission_denied");
  else if (error instanceof AuthenticationError) kinds.add("authentication");
  else if (error instanceof ProviderSetupError) kinds.add("provider_setup");
  else if (error instanceof RateLimitError) kinds.add("rate_limit");
  else if (error instanceof InsufficientFundsError) kinds.add("insufficient_funds");
  else if (error instanceof ModelNotFoundError) kinds.add("model_not_found");
  else if (error instanceof GatewayTimeoutError) kinds.add("timeout");
  else if (error instanceof UpstreamProviderError) {
    kinds.add(error.statusCode === 502 ? "provider_error" : "api_error");
  } else if (error instanceof OtariError) {
    // No dedicated class: 400 and 422 are invalid_request (the SDK has no
    // context-length type), anything else is the generic api_error.
    const status = error.statusCode;
    kinds.add(status === 400 || status === 422 ? "invalid_request" : "api_error");
  }

  for (const kind of kinds) {
    if (!KINDS.has(kind)) throw new Error(`adapter produced unknown kind ${kind}`);
  }
  return kinds;
}

/** `null` means absent: undefined, null and "" all read as null. */
export function orNull(value: unknown): unknown {
  return value === undefined || value === "" ? null : value;
}

/** Fields the pack asserts, read from a native error where the SDK exposes them. */
export interface ErrorFields {
  status: unknown;
  code: unknown;
  /** Absent from the map when the error class does not expose the field. */
  request_id?: unknown;
  retry_after_s?: unknown;
  budget_scope?: unknown;
  provider?: unknown;
}

export function errorFields(error: OtariError): ErrorFields {
  const fields: ErrorFields = { status: orNull(error.statusCode), code: orNull(error.code) };
  // HTTP errors carry the request ID. A StreamError does not today; the stream's
  // ID is read from `Stream.requestId` instead, so only compare it when set.
  if (!(error instanceof StreamError) || error.requestId !== undefined) {
    fields.request_id = orNull(error.requestId);
  }
  if (error instanceof RateLimitError || error instanceof BudgetExceededError) {
    const raw = orNull(error.retryAfter);
    fields.retry_after_s = raw === null ? null : Number(raw);
  }
  if (error instanceof BudgetExceededError) fields.budget_scope = orNull(error.budgetScope);
  // StreamError does not carry the provider (`provider_failure.provider`) today;
  // only compare it when the SDK sets one.
  if (error instanceof StreamError && error.providerName !== undefined) {
    fields.provider = error.providerName;
  }
  return fields;
}

type Json = Record<string, unknown>;

function isObject(value: unknown): value is Json {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/** The generated chunk model is camelCase; the pack's usage is snake_case. */
function snakeKeys(value: unknown): unknown {
  if (!isObject(value)) return value;
  const out: Json = {};
  for (const [k, v] of Object.entries(value)) {
    if (v === undefined) continue;
    out[k.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`)] = v;
  }
  return out;
}

/** Accumulates stream text, usage and the terminal event per protocol. */
export class StreamObserver {
  text = "";
  usage: unknown = null;
  /** Last protocol terminal event yielded; null for chat, where it is not surfaced. */
  terminal: string | null = null;
  /** Items carrying text, used by the cancellation case. */
  deltas = 0;

  constructor(private readonly protocol: "chat" | "responses" | "messages") {}

  observe(item: unknown): void {
    if (!isObject(item)) return;
    if (this.protocol === "chat") {
      const choices = Array.isArray(item.choices) ? item.choices : [];
      for (const choice of choices) {
        const content = isObject(choice) && isObject(choice.delta) ? choice.delta.content : null;
        if (typeof content === "string" && content) {
          this.text += content;
          this.deltas++;
        }
      }
      if (isObject(item.usage)) this.usage = snakeKeys(item.usage);
      return;
    }
    const type = item.type;
    if (this.protocol === "responses") {
      if (type === "response.output_text.delta" && typeof item.delta === "string") {
        this.text += item.delta;
        this.deltas++;
      }
      if (
        type === "response.completed" ||
        type === "response.incomplete" ||
        type === "response.failed"
      ) {
        this.terminal = type;
        const response = isObject(item.response) ? item.response : {};
        this.usage = response.usage ?? null;
      }
      return;
    }
    if (type === "content_block_delta" && isObject(item.delta)) {
      if (typeof item.delta.text === "string") {
        this.text += item.delta.text;
        this.deltas++;
      }
    }
    if (type === "message_delta" && item.usage) this.usage = item.usage;
    if (type === "message_stop") this.terminal = "message_stop";
  }
}

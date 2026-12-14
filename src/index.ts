/**
 * @mozilla-ai/otari - TypeScript SDK for the otari gateway.
 *
 * A thin shell over a core generated from the otari OpenAPI spec
 * (`./_client`), not a wrapper around the official `openai` package.
 *
 * @example
 * ```ts
 * import { OtariClient } from "@mozilla-ai/otari";
 *
 * const client = new OtariClient({
 *   apiBase: "http://localhost:8000",
 *   platformToken: "tk_xxx",
 * });
 *
 * const res = await client.completion({
 *   model: "openai:gpt-4o-mini",
 *   messages: [{ role: "user", content: "Hello" }],
 * });
 * ```
 */

/**
 * The gateway/spec version the generated core was built from, stamped into the
 * core by the gateway codegen pipeline. Surfaced so callers can tell which
 * gateway spec this SDK targets.
 */
export { SPEC_VERSION } from "./_client/specVersion.js";
export { OtariClient } from "./client.js";
export type { ControlPlaneRequestOptions } from "./controlPlane.js";
export { ControlPlane } from "./controlPlane.js";
export type { InferenceRequestOptions, RequestOptions, Timeouts } from "./deadline.js";
export type { OtariErrorOptions, RequestTimeoutPhase } from "./errors.js";
export {
  AuthenticationError,
  BatchNotCompleteError,
  BudgetExceededError,
  ConnectionError,
  GatewayTimeoutError,
  IdempotencyInFlightError,
  IdempotencyKeyReusedError,
  InsufficientFundsError,
  InvalidRequestOptionsError,
  ModelNotFoundError,
  OtariError,
  PermissionDeniedError,
  ProviderSetupError,
  RateLimitError,
  RedirectError,
  RequestTimeoutError,
  StreamError,
  UnsupportedCapabilityError,
  UpstreamProviderError,
} from "./errors.js";
export type { OtariResponse, ResponseCost, ResponseMetadata } from "./responseMetadata.js";
export { Stream } from "./streaming.js";

export type {
  BatchRequestItem,
  BatchResult,
  BatchResultError,
  BatchResultItem,
  BatchWithProvider,
  ChatCompletion,
  ChatCompletionChunk,
  ChatCompletionRequest,
  CreateBatchParams,
  CreateEmbeddingResponse,
  EmbeddingRequest,
  ImageGenerationParams,
  ImageGenerationRequest,
  ImagesResponse,
  ListBatchesOptions,
  MessageResponse,
  MessagesRequest,
  ModelListResponse,
  ModelObject,
  ModerationCreateParams,
  ModerationCreateResponse,
  ModerationRequest,
  ModerationResponse,
  ModerationResponseExt,
  ModerationResult,
  ModerationResultExt,
  OtariClientOptions,
  RerankParams,
  RerankRequest,
  RerankResponse,
  RerankResult,
  ResponsesRequest,
  SpeechParams,
  TranscriptionParams,
  TranscriptionResult,
} from "./types.js";

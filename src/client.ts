/**
 * OtariClient: TypeScript client for the otari gateway.
 *
 * A thin, ergonomic shell over the OpenAPI-generated core in
 * `./_client`. Non-streaming calls go through the generated typed API classes
 * (returning typed models such as `ChatCompletion`); streaming calls go through
 * the hand-written SSE shim in `./streaming`; generated `ResponseError`s are
 * mapped to the typed errors in `./errors` via `./mapError`.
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
 * console.log(res.choices[0].message.content);
 * ```
 */

import {
  type ApiResponse,
  BatchesApi,
  type ChatCompletion,
  ChatCompletionFromJSON,
  Configuration,
  CountTokensRequestFromJSON,
  type CountTokensResponse,
  CreateBatchRequestFromJSON,
  type CreateEmbeddingResponse,
  EmbeddingRequestFromJSON,
  EmbeddingsApi,
  ImageGenerationRequestFromJSON,
  ImagesApi,
  type ImagesResponse,
  type MessageResponse,
  MessageResponseFromJSON,
  MessagesApi,
  MessagesRequestFromJSON,
  type ModelObject,
  ModelsApi,
  ModerationRequestFromJSON,
  ModerationResultFromJSON,
  ModerationsApi,
  RerankApi,
  RerankRequestFromJSON,
  type RerankResponse,
} from "./_client/index.js";
import { ControlPlane } from "./controlPlane.js";
import {
  Deadline,
  headersTimeout,
  type InferenceRequestOptions,
  NO_TIMEOUTS,
  type RequestOptions,
  type ResolvedTimeouts,
  resolveTimeouts,
  transportTimeout,
} from "./deadline.js";
import { InvalidRequestOptionsError, OtariError, RequestTimeoutError } from "./errors.js";
import { type ErrorContext, mapConnectionError, mapError, mapResponse } from "./mapError.js";
import { type OtariResponse, otariResponse } from "./responseMetadata.js";
import { type ChatCompletionChunk, Stream, type StreamKind } from "./streaming.js";
import { gatewayFetch } from "./transport.js";
import type {
  BatchResult,
  BatchWithProvider,
  CreateBatchParams,
  ImageGenerationParams,
  ListBatchesOptions,
  ModerationCreateParams,
  ModerationCreateResponse,
  ModerationResponseExt,
  OtariClientOptions,
  RerankParams,
  SpeechParams,
  TranscriptionParams,
  TranscriptionResult,
} from "./types.js";

const API_KEY_HEADER_NAME = "Otari-Key";
const DEFAULT_PLATFORM_API_BASE = "https://api.otari.ai";

/** The gateway's canonical API prefix, owned here for the hand-written requests. */
const API_ROOT = "/api/v1";

const ENV_API_BASE = "OTARI_API_BASE";
const ENV_API_KEY = "OTARI_API_KEY";
const ENV_ADMIN_KEY = "OTARI_ADMIN_KEY";
const ENV_PLATFORM_TOKEN = "OTARI_AI_TOKEN";

type InferenceParams = { model: string; stream?: boolean } & Record<string, unknown>;
type CompletionParams = InferenceParams & { messages: unknown[] };
type ResponseParams = InferenceParams & { input: unknown };
type MessageParams = CompletionParams & { max_tokens: number };

const IDEMPOTENCY_KEY_HEADER = "Idempotency-Key";

/** 1 to 255 printable ASCII characters (0x20 to 0x7E), as the gateway requires. */
const IDEMPOTENCY_KEY_RE = /^[\x20-\x7e]{1,255}$/;

/** A validated idempotency key and the error context for the call that sends it. */
interface Idempotency {
  key: string | undefined;
  context: ErrorContext;
}

/**
 * Validate `options.idempotencyKey` before any I/O. Throws
 * {@link InvalidRequestOptionsError} for a malformed key, or for a key on a
 * streaming call (the gateway would silently ignore it there).
 */
function idempotencyFor(
  params: { stream?: boolean },
  options: InferenceRequestOptions | undefined,
): Idempotency {
  const key = options?.idempotencyKey;
  if (key === undefined) return { key: undefined, context: {} };
  if (
    typeof key !== "string" ||
    !IDEMPOTENCY_KEY_RE.test(key) ||
    key.startsWith(" ") ||
    key.endsWith(" ")
  ) {
    throw new InvalidRequestOptionsError({
      message:
        "idempotencyKey must be 1 to 255 printable ASCII characters (0x20 to 0x7E) " +
        "with no leading or trailing space",
    });
  }
  if (params.stream) {
    throw new InvalidRequestOptionsError({
      message: "idempotencyKey is not supported for streaming requests",
    });
  }
  return { key, context: { idempotencyKeySent: true } };
}

/**
 * Client for the otari gateway.
 *
 * Supports two authentication modes (mirroring the Python SDK and the
 * TypeScript SDK's prior `openai`-wrapping implementation):
 *
 * - **Platform mode**: a Bearer token in the standard `Authorization` header
 *   (activated by `platformToken` / `OTARI_AI_TOKEN`).
 * - **Non-platform mode**: an API key in the custom `Otari-Key` header
 *   (`apiKey` / `OTARI_API_KEY`).
 *
 * In both modes, gateway errors are mapped to the typed exceptions in
 * `./errors`.
 */
export class OtariClient {
  /** Whether the client is operating in platform mode. */
  readonly platformMode: boolean;

  /** Gateway origin plus `/api/v1`, used by the hand-written requests. */
  private readonly baseURL: string;

  /** Gateway origin; the generated operation paths carry `/api/v1` themselves. */
  private readonly gatewayRoot: string;

  /** Per-mode auth + default headers, fed into the core and the streaming shim. */
  private readonly defaultHeaders: Record<string, string>;

  /** Admin/master credential for the control-plane (management) endpoints. */
  private readonly adminToken?: string;

  /** Shared fetch implementation (the test seam) used by core, shim, and control-plane. */
  private readonly fetchApi: typeof fetch;

  /** Client-level timeout defaults; per-call `options.timeout` layers over these. */
  private readonly timeouts: ResolvedTimeouts;

  private readonly embeddingsApi: EmbeddingsApi;
  private readonly moderationsApi: ModerationsApi;
  private readonly rerankApi: RerankApi;
  private readonly messagesApi: MessagesApi;
  private readonly modelsApi: ModelsApi;
  private readonly batchesApi: BatchesApi;
  private readonly imagesApi: ImagesApi;

  private cachedControlPlane?: ControlPlane;

  constructor(options: OtariClientOptions = {}) {
    this.timeouts = resolveTimeouts(NO_TIMEOUTS, options.timeout);

    const platformToken = options.platformToken ?? process.env[ENV_PLATFORM_TOKEN];
    const apiKey = options.apiKey ?? process.env[ENV_API_KEY] ?? "";

    // Platform mode activates when a platformToken is available and the caller
    // hasn't explicitly passed an apiKey (which forces non-platform mode).
    const willUsePlatformMode = Boolean(platformToken) && !options.apiKey;

    // In platform mode, fall back to the hosted otari.ai gateway so that
    // `new OtariClient({ platformToken })` works with no further setup. For
    // standalone gateways the caller must supply apiBase.
    const rawBase =
      options.apiBase ??
      process.env[ENV_API_BASE] ??
      (willUsePlatformMode ? DEFAULT_PLATFORM_API_BASE : undefined);

    if (!rawBase) {
      throw new Error(
        `api_base is required for the gateway client. ` +
          `Pass it as options.apiBase or set the ${ENV_API_BASE} environment variable.`,
      );
    }

    // `apiBase` is an origin. The gateway's `/api/v1` prefix has a single owner:
    // the generated operation paths carry it, and `API_ROOT` adds it for the
    // hand-written requests. Nothing here rewrites what the caller passed.
    this.gatewayRoot = rawBase.replace(/\/+$/, "");
    this.baseURL = `${this.gatewayRoot}${API_ROOT}`;

    const headers: Record<string, string> = { ...options.defaultHeaders };

    // Auth resolution (same logic as the Python reference / prior TS SDK):
    // 1. Explicit platformToken -> platform mode (Bearer Authorization)
    // 2. OTARI_AI_TOKEN env + no apiKey option -> platform mode
    // 3. Otherwise -> non-platform mode (Otari-Key header)
    if (platformToken && !options.apiKey) {
      this.platformMode = true;
      headers.Authorization = `Bearer ${platformToken}`;
    } else {
      this.platformMode = false;
      if (apiKey) {
        headers[API_KEY_HEADER_NAME] = `Bearer ${apiKey}`;
      }
    }
    this.defaultHeaders = headers;

    // Control-plane (management) auth: `Authorization: Bearer <admin/master
    // key>`, distinct from the `Otari-Key` virtual key. In platform mode the
    // platform token doubles as that bearer.
    this.adminToken =
      options.adminKey ??
      process.env[ENV_ADMIN_KEY] ??
      (this.platformMode ? platformToken : undefined);

    // One shared fetch implementation across the generated core, the streaming
    // shim, and the control-plane — the single seam tests mock.
    this.fetchApi = gatewayFetch(options.fetch ?? globalThis.fetch);

    // The generated operation paths already include `/api/v1`, so the core's
    // basePath is the gateway origin. Per-mode auth + default headers are passed
    // through Configuration.headers (merged onto every request).
    const config = new Configuration({
      basePath: this.gatewayRoot,
      headers: this.defaultHeaders,
      fetchApi: this.fetchApi,
    });

    this.embeddingsApi = new EmbeddingsApi(config);
    this.moderationsApi = new ModerationsApi(config);
    this.rerankApi = new RerankApi(config);
    this.messagesApi = new MessagesApi(config);
    this.modelsApi = new ModelsApi(config);
    this.batchesApi = new BatchesApi(config);
    this.imagesApi = new ImagesApi(config);
  }

  /**
   * Typed client for the management endpoints (keys, users, budgets, pricing, usage).
   *
   * In self-hosted mode, pass the gateway master key as `adminKey` or set
   * `OTARI_ADMIN_KEY`. Only platform mode can use the platform token for management.
   */
  get controlPlane(): ControlPlane {
    if (!this.adminToken) {
      throw new OtariError({
        message:
          "For self-hosted control-plane access, set adminKey or OTARI_ADMIN_KEY to the gateway master key. Only platform mode can use the platform token for management.",
      });
    }
    this.cachedControlPlane ??= new ControlPlane(
      this.gatewayRoot,
      this.adminToken,
      this.fetchApi,
      this.timeouts,
    );
    return this.cachedControlPlane;
  }

  /** Opt-in inference methods that also return per-call gateway metadata. */
  readonly withResponseMetadata = {
    completion: this.completionWithMetadata.bind(this),
    response: this.responseWithMetadata.bind(this),
    message: this.messageWithMetadata.bind(this),
  };

  // -- Chat completions -----------------------------------------------------

  /** Create a chat completion (non-streaming). */
  async completion(
    params: CompletionParams & { stream?: false },
    options?: InferenceRequestOptions,
  ): Promise<ChatCompletion>;

  /** Create a chat completion (streaming). */
  async completion(
    params: CompletionParams & { stream: true },
    options?: InferenceRequestOptions,
  ): Promise<AsyncIterable<ChatCompletionChunk>>;

  async completion(
    params: CompletionParams,
    options?: InferenceRequestOptions,
  ): Promise<ChatCompletion | AsyncIterable<ChatCompletionChunk>> {
    const result = await this.completionWithMetadata(params, options);
    return result instanceof Stream ? result : result.data;
  }

  private completionWithMetadata(
    params: CompletionParams & { stream?: false },
    options?: InferenceRequestOptions,
  ): Promise<OtariResponse<ChatCompletion>>;
  private completionWithMetadata(
    params: CompletionParams & { stream: true },
    options?: InferenceRequestOptions,
  ): Promise<Stream<ChatCompletionChunk>>;
  private completionWithMetadata(
    params: CompletionParams,
    options?: InferenceRequestOptions,
  ): Promise<OtariResponse<ChatCompletion> | Stream<ChatCompletionChunk>>;
  private async completionWithMetadata(
    params: CompletionParams,
    options?: InferenceRequestOptions,
  ): Promise<OtariResponse<ChatCompletion> | Stream<ChatCompletionChunk>> {
    const idempotency = idempotencyFor(params, options);
    if (params.stream) {
      return this.stream<ChatCompletionChunk>(
        "/chat/completions",
        { ...params, stream: true },
        "chat",
        options,
      );
    }
    // Preserve the request's OpenAI snake_case fields and decode the response
    // through the generated model so its fields are available in camelCase.
    const { headers, body } = await this.postJson(
      "/chat/completions",
      params,
      options,
      idempotency,
    );
    return otariResponse(ChatCompletionFromJSON(body), headers, body);
  }

  // -- Responses API --------------------------------------------------------

  /**
   * Create a response via the OpenAI-style Responses API.
   *
   * When `stream: true` is set, returns an async iterable of raw SSE events.
   * Otherwise returns the parsed JSON response.
   */
  async response(params: ResponseParams, options?: InferenceRequestOptions): Promise<unknown> {
    const result = await this.responseWithMetadata(params, options);
    return result instanceof Stream ? result : result.data;
  }

  private responseWithMetadata(
    params: ResponseParams & { stream?: false },
    options?: InferenceRequestOptions,
  ): Promise<OtariResponse<unknown>>;
  private responseWithMetadata(
    params: ResponseParams & { stream: true },
    options?: InferenceRequestOptions,
  ): Promise<Stream<unknown>>;
  private responseWithMetadata(
    params: ResponseParams,
    options?: InferenceRequestOptions,
  ): Promise<OtariResponse<unknown> | Stream<unknown>>;
  private async responseWithMetadata(
    params: ResponseParams,
    options?: InferenceRequestOptions,
  ): Promise<OtariResponse<unknown> | Stream<unknown>> {
    const idempotency = idempotencyFor(params, options);
    if (params.stream) {
      return this.stream<unknown>("/responses", { ...params, stream: true }, "responses", options);
    }
    const { headers, body } = await this.postJson("/responses", params, options, idempotency);
    return otariResponse(body, headers, body);
  }

  // -- Messages API (Anthropic-shaped /messages) ----------------------------

  /**
   * Create an Anthropic-style message via the gateway `/messages` endpoint.
   *
   * When `stream: true` is set, returns an async iterable of raw SSE events.
   * Otherwise returns a typed `MessageResponse`.
   */
  async message(
    params: MessageParams,
    options?: InferenceRequestOptions,
  ): Promise<MessageResponse | AsyncIterable<unknown>> {
    const result = await this.messageWithMetadata(params, options);
    return result instanceof Stream ? result : result.data;
  }

  private messageWithMetadata(
    params: MessageParams & { stream?: false },
    options?: InferenceRequestOptions,
  ): Promise<OtariResponse<MessageResponse>>;
  private messageWithMetadata(
    params: MessageParams & { stream: true },
    options?: InferenceRequestOptions,
  ): Promise<Stream<unknown>>;
  private messageWithMetadata(
    params: MessageParams,
    options?: InferenceRequestOptions,
  ): Promise<OtariResponse<MessageResponse> | Stream<unknown>>;
  private async messageWithMetadata(
    params: MessageParams,
    options?: InferenceRequestOptions,
  ): Promise<OtariResponse<MessageResponse> | Stream<unknown>> {
    const idempotency = idempotencyFor(params, options);
    if (params.stream) {
      return this.stream<unknown>("/messages", { ...params, stream: true }, "messages", options);
    }
    const { headers, body } = await this.call(
      options,
      async (init) => {
        const { raw } = await this.messagesApi.messagesCreateMessageRaw(
          { messagesRequest: MessagesRequestFromJSON(params), idempotencyKey: idempotency.key },
          init,
        );
        return { headers: raw.headers, body: await raw.json() };
      },
      idempotency.context,
    );
    return otariResponse(messageResponseFromJSON(body), headers, body);
  }

  /**
   * Count input tokens for an Anthropic-style message request via the gateway
   * `/api/v1/messages/count_tokens` endpoint.
   *
   * Counts the tokens a `/messages` request would consume without generating a
   * response, so `max_tokens` is not accepted. Returns a typed
   * `CountTokensResponse`.
   */
  async countTokens(
    params: {
      model: string;
      messages: unknown[];
    } & Record<string, unknown>,
    options?: RequestOptions,
  ): Promise<CountTokensResponse> {
    return this.call(options, (init) =>
      this.messagesApi.messagesCountMessageTokens(
        { countTokensRequest: CountTokensRequestFromJSON(params) },
        init,
      ),
    );
  }

  // -- Embeddings -----------------------------------------------------------

  /** Create embeddings for the given input. */
  async embedding(
    params: { model: string; input: string | string[] } & Record<string, unknown>,
    options?: RequestOptions,
  ): Promise<CreateEmbeddingResponse> {
    return this.call(options, (init) =>
      this.embeddingsApi.embeddingsCreateEmbedding(
        { embeddingRequest: EmbeddingRequestFromJSON(params) },
        init,
      ),
    );
  }

  // -- Moderation -----------------------------------------------------------

  /** Run a content moderation check via the gateway. */
  async moderation(
    params: ModerationCreateParams,
    options?: RequestOptions,
  ): Promise<ModerationCreateResponse>;

  /**
   * Run a content moderation check with the provider's raw response body
   * preserved under each result's `provider_raw` field.
   */
  async moderation(
    params: ModerationCreateParams & { includeRaw: true },
    options?: RequestOptions,
  ): Promise<ModerationResponseExt>;

  async moderation(
    params: ModerationCreateParams & { includeRaw?: boolean },
    options?: RequestOptions,
  ): Promise<ModerationCreateResponse | ModerationResponseExt> {
    const { includeRaw, ...rest } = params;
    const result = await this.callJson<ModerationResponseExt>(options, (init) =>
      this.moderationsApi.moderationsCreateModerationRaw(
        {
          moderationRequest: ModerationRequestFromJSON(rest),
          includeRaw: includeRaw || undefined,
        },
        init,
      ),
    );
    return {
      ...result,
      results: result.results.map((item) => ({ ...ModerationResultFromJSON(item), ...item })),
    };
  }

  // -- Rerank ---------------------------------------------------------------

  /** Rerank `documents` by relevance to `query`. */
  async rerank(params: RerankParams, options?: RequestOptions): Promise<RerankResponse> {
    return this.call(options, (init) =>
      this.rerankApi.rerankCreateRerank({ rerankRequest: RerankRequestFromJSON(params) }, init),
    );
  }

  // -- Images ---------------------------------------------------------------

  /**
   * Generate images from a text prompt.
   *
   * Returns the gateway's OpenAI-compatible image payload as the typed
   * `ImagesResponse` (`created`, `data: IMGImage[]`, optional `usage`). The
   * regenerated core models this response, so the parsed JSON is returned
   * typed.
   */
  async imageGeneration(
    params: ImageGenerationParams,
    options?: RequestOptions,
  ): Promise<ImagesResponse> {
    return this.call(options, (init) =>
      this.imagesApi.imagesCreateImage(
        { imageGenerationRequest: ImageGenerationRequestFromJSON(params) },
        init,
      ),
    );
  }

  // -- Audio ----------------------------------------------------------------

  /**
   * Synthesize speech (text-to-speech), returning the raw audio bytes.
   *
   * The gateway returns binary audio (`audio/mpeg` by default) with no JSON
   * response model, so the generated JSON core cannot handle it. This posts a
   * raw JSON `fetch` over the same transport as the streaming shim and returns
   * the response body as a `Uint8Array`. A failed response is routed through the
   * same error mapper as every other method.
   */
  async speech(params: SpeechParams, options?: RequestOptions): Promise<Uint8Array> {
    return this.post("/audio/speech", { json: { ...params } }, options, async (response) => {
      return new Uint8Array(await response.arrayBuffer());
    });
  }

  /**
   * Transcribe audio to text.
   *
   * `file` is the raw audio bytes (or a `Blob`) uploaded as multipart form data
   * under the `file` field, with `model` and any other parameters as form
   * fields. The generated core types its `file` param as a string and so cannot
   * carry binary, so this posts multipart over the raw transport. Returns a
   * `TranscriptionResult` whose `json` field is set for JSON response formats
   * and whose `text` field is set for the `text` / `srt` / `vtt` formats.
   */
  async transcription(
    params: TranscriptionParams,
    options?: RequestOptions,
  ): Promise<TranscriptionResult> {
    const { model, file, filename = "audio", ...rest } = params;
    const form = new FormData();
    const blob = file instanceof Blob ? file : new Blob([file as BlobPart]);
    form.append("file", blob, filename);
    form.append("model", model);
    for (const [key, value] of Object.entries(rest)) {
      if (value !== undefined && value !== null) {
        form.append(key, String(value));
      }
    }
    return this.post("/audio/transcriptions", { form }, options, async (response) => {
      const contentType = response.headers.get("content-type") ?? "";
      if (contentType.includes("application/json")) {
        return { json: (await response.json()) as Record<string, unknown> };
      }
      return { text: await response.text() };
    });
  }

  // -- Models ---------------------------------------------------------------

  /** List available models from the gateway. */
  async listModels(options?: RequestOptions): Promise<ModelObject[]> {
    const result = await this.call(options, (init) => this.modelsApi.modelsListModels({}, init));
    return [...result.data];
  }

  // -- Batch operations -----------------------------------------------------

  /**
   * Create a batch job.
   *
   * The batch methods return the gateway's JSON as sent (snake_case keys), not
   * the generated camelCase models, so their shape matches `BatchWithProvider`
   * and `BatchResult`.
   */
  async createBatch(
    params: CreateBatchParams,
    options?: RequestOptions,
  ): Promise<BatchWithProvider> {
    return this.callJson<BatchWithProvider>(options, (init) =>
      this.batchesApi.batchesCreateBatchRaw(
        { createBatchRequest: CreateBatchRequestFromJSON(params) },
        init,
      ),
    );
  }

  /** Retrieve the status of a batch job. */
  async retrieveBatch(
    batchId: string,
    provider: string,
    options?: RequestOptions,
  ): Promise<unknown> {
    return this.callJson(options, (init) =>
      this.batchesApi.batchesRetrieveBatchRaw({ batchId, provider }, init),
    );
  }

  /** Cancel a batch job. */
  async cancelBatch(batchId: string, provider: string, options?: RequestOptions): Promise<unknown> {
    return this.callJson(options, (init) =>
      this.batchesApi.batchesCancelBatchRaw({ batchId, provider }, init),
    );
  }

  /** List batch jobs for a provider. */
  async listBatches(
    provider: string,
    options?: ListBatchesOptions,
    requestOptions?: RequestOptions,
  ): Promise<unknown[]> {
    const result = await this.callJson<{ data?: unknown[] }>(requestOptions, (init) =>
      this.batchesApi.batchesListBatchesRaw(
        { provider, after: options?.after, limit: options?.limit },
        init,
      ),
    );
    return Array.isArray(result?.data) ? result.data : [];
  }

  /**
   * Retrieve the results of a completed batch job.
   *
   * @throws {BatchNotCompleteError} If the batch is not yet complete (HTTP 409).
   */
  async retrieveBatchResults(
    batchId: string,
    provider: string,
    options?: RequestOptions,
  ): Promise<BatchResult> {
    const data = await this.callJson<{
      results?: Array<{ custom_id: string; result?: unknown; error?: unknown }>;
    }>(options, (init) =>
      this.batchesApi.batchesRetrieveBatchResultsRaw({ batchId, provider }, init),
    );
    const results = Array.isArray(data?.results) ? data.results : [];
    return {
      results: results.map((entry) => ({
        custom_id: entry.custom_id,
        result: entry.result as BatchResult["results"][number]["result"],
        error: entry.error as BatchResult["results"][number]["error"],
      })),
    };
  }

  // -- Internal helpers -----------------------------------------------------

  /**
   * Run one non-streaming call under the `total` timer and the caller's
   * signal. `fn` receives the generated core's `initOverrides` (carrying the
   * signal) and must finish reading the body before it resolves, so the timer
   * covers the body too. Failures are classified in order: caller abort
   * (`signal.reason`), SDK timer ({@link RequestTimeoutError}), undici transport
   * timeout, network failure ({@link ConnectionError}), then the regular
   * typed-error mapping under `context`.
   */
  private async call<T>(
    options: RequestOptions | undefined,
    fn: (init: RequestInit | undefined) => Promise<T>,
    context?: ErrorContext,
  ): Promise<T> {
    const timeouts = resolveTimeouts(this.timeouts, options?.timeout);
    const deadline = new Deadline(options?.signal, timeouts.total, "total");
    try {
      deadline.throwIfAborted();
      return await fn(deadline.signal ? { signal: deadline.signal } : undefined);
    } catch (error) {
      throw (
        deadline.classify(error, "total") ??
        mapConnectionError(error) ??
        (await mapError(error, context))
      );
    } finally {
      deadline.clear();
    }
  }

  /**
   * Run a generated-core `...Raw` call and return the response body as parsed
   * JSON, skipping the generated model transform. Errors map as in `call`.
   */
  private callJson<T = unknown>(
    options: RequestOptions | undefined,
    fn: (init: RequestInit | undefined) => Promise<ApiResponse<unknown>>,
  ): Promise<T> {
    return this.call(options, async (init) => {
      const response = await fn(init);
      return (await response.raw.json()) as T;
    });
  }

  /**
   * Open a raw streaming POST and return an `AsyncIterable` of parsed SSE
   * chunks. The generated core buffers responses, so streaming is hand-written
   * here: a raw streaming `fetch` parsed by `./streaming`. A failed response is
   * routed through the same error mapper as the non-streaming path.
   *
   * The caller's signal is linked into the stream's controller for the whole
   * stream lifetime. The `headers` timer runs until the response headers
   * arrive; the `idle` timer is handed to the stream. `total` never bounds the
   * stream body.
   */
  private async stream<Item>(
    path: string,
    body: Record<string, unknown>,
    kind: StreamKind,
    options?: RequestOptions,
  ): Promise<Stream<Item>> {
    const timeouts = resolveTimeouts(this.timeouts, options?.timeout);
    const callerSignal = options?.signal;
    if (callerSignal?.aborted) throw callerSignal.reason;

    const url = `${this.baseURL}${path}`;
    const controller = new AbortController();
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "text/event-stream",
      ...this.defaultHeaders,
    };

    const onCallerAbort = () => controller.abort(callerSignal?.reason);
    callerSignal?.addEventListener("abort", onCallerAbort, { once: true });
    const unlink = () => callerSignal?.removeEventListener("abort", onCallerAbort);

    const headersMs = headersTimeout(timeouts);
    const headersTimer = headersMs
      ? setTimeout(() => {
          controller.abort(new RequestTimeoutError({ phase: "headers", timeoutMs: headersMs }));
        }, headersMs)
      : undefined;

    let response: Response;
    try {
      response = await this.fetchApi(url, {
        method: "POST",
        headers,
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      clearTimeout(headersTimer);
      if (!response.ok) {
        throw await mapResponse(response);
      }
    } catch (error) {
      unlink();
      if (callerSignal?.aborted) throw callerSignal.reason;
      if (controller.signal.aborted) throw controller.signal.reason;
      throw transportTimeout(error, "headers") ?? error;
    } finally {
      clearTimeout(headersTimer);
    }

    return Stream.fromSSEResponse<Item>(response, controller, kind, {
      idleMs: timeouts.idle,
      signal: callerSignal,
      onClose: unlink,
    });
  }

  /**
   * POST a JSON body and return the response headers and parsed JSON body.
   * `idempotency.key`, when set, travels only as the `Idempotency-Key` header.
   */
  private postJson(
    path: string,
    json: Record<string, unknown>,
    options: RequestOptions | undefined,
    idempotency: Idempotency,
  ): Promise<{ headers: Headers; body: Record<string, unknown> }> {
    return this.post(
      path,
      { json },
      options,
      async (response) => ({
        headers: response.headers,
        body: (await response.json()) as Record<string, unknown>,
      }),
      {
        headers: idempotency.key === undefined ? {} : { [IDEMPOTENCY_KEY_HEADER]: idempotency.key },
        context: idempotency.context,
      },
    );
  }

  /**
   * Issue a non-streaming raw `fetch` POST (JSON body or multipart form),
   * mapping a failed response through the same typed-error mapper as every other
   * method, and read the body with `read` under the same `total` timer.
   *
   * The audio endpoints (binary speech out, multipart transcription in) do not
   * fit the generated JSON core, so they post directly over the shared `fetch`
   * here and reuse `mapResponse`. Both auth modes work because `defaultHeaders`
   * carries the per-mode auth header. For multipart, the `Content-Type` is left
   * to `fetch`/`FormData` so the boundary is set correctly.
   */
  private post<T>(
    path: string,
    body: { json: Record<string, unknown> } | { form: FormData },
    options: RequestOptions | undefined,
    read: (response: Response) => Promise<T>,
    extra: { headers?: Record<string, string>; context?: ErrorContext } = {},
  ): Promise<T> {
    const url = `${this.baseURL}${path}`;
    const headers: Record<string, string> = { ...this.defaultHeaders, ...extra.headers };
    let payload: BodyInit;
    if ("json" in body) {
      headers["Content-Type"] = "application/json";
      payload = JSON.stringify(body.json);
    } else {
      payload = body.form;
    }

    return this.call(
      options,
      async (init) => {
        const response = await this.fetchApi(url, {
          method: "POST",
          headers,
          body: payload,
          ...init,
        });
        if (!response.ok) {
          throw await mapResponse(response, undefined, extra.context);
        }
        return read(response);
      },
      extra.context,
    );
  }
}

/**
 * Deserialize a `/messages` response into the generated `MessageResponse`.
 *
 * The generator merges the content-block union into one interface whose
 * `tools` array (from the `mcp_tool_listing` block) is required, so its
 * deserializer throws on every block that has no `tools`. Each block that
 * lacks one gets an empty array for the conversion, which is dropped again
 * afterwards. Once the core is regenerated with the blocks typed as plain
 * objects (mozilla-ai/otari#3974), the deserializer no longer touches them,
 * this padding is a no-op, and it can be removed.
 */
function messageResponseFromJSON(json: Record<string, unknown>): MessageResponse {
  const blocks = Array.isArray(json.content) ? (json.content as Record<string, unknown>[]) : [];
  const response = MessageResponseFromJSON({
    ...json,
    content: blocks.map((block) => ("tools" in block ? block : { ...block, tools: [] })),
  });
  response.content.forEach((block, index) => {
    if (!("tools" in blocks[index])) {
      delete (block as { tools?: unknown }).tools;
    }
  });
  return response;
}

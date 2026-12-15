<p align="center">
  <img src="assets/otari-logo.svg" width="320" alt="Otari logo"/>
</p>

<div align="center">

# Otari TypeScript SDK

![Node.js 24+](https://img.shields.io/badge/node-24%2B-blue.svg)
[![npm](https://img.shields.io/npm/v/@mozilla-ai/otari)](https://www.npmjs.com/package/@mozilla-ai/otari)
<a href="https://discord.gg/ZfZPfTdtSe">
    <img src="https://img.shields.io/static/v1?label=Chat%20on&message=Discord&color=blue&logo=Discord&style=flat-square" alt="Discord">
</a>

**The TypeScript client for [Otari](https://github.com/mozilla-ai/otari), the open-source AI gateway behind [otari.ai](https://otari.ai/).**
One typed interface to many model providers, with budgets, virtual keys and usage tracking handled by the gateway.

[Python SDK](https://github.com/mozilla-ai/otari-sdk-python) | [Go SDK](https://github.com/mozilla-ai/otari-sdk-go) | [Rust SDK](https://github.com/mozilla-ai/otari-sdk-rust) | [Documentation](https://docs.otari.ai/) | [otari.ai](https://otari.ai/)

</div>

`OtariClient` sends requests to an Otari gateway over HTTP, returns typed errors and exposes streaming responses as async iterables. The same client works against both ways of running Otari.

| | Hosted | Self-hosted |
|---|---|---|
| Where | [otari.ai](https://otari.ai/), a US region and an EU region | A gateway you run ([self-hosted quickstart](https://docs.otari.ai/self-hosting/)) |
| Origin | `https://api.otari.ai` (US, the default) or `https://eu.api.otari.ai` (EU) | Your own, for example `http://localhost:8000` |
| Credential | A workspace API key created in the dashboard | An API key you create on your gateway |
| Environment | `OTARI_AI_TOKEN`. For US, unset `OTARI_API_BASE`. For EU, set it to the EU origin ([setup](#hosted-mode)) | `OTARI_API_BASE` and `OTARI_API_KEY`, with `OTARI_AI_TOKEN` unset ([setup](#self-hosted-mode)) |

> New to Otari? See the [Otari documentation](https://docs.otari.ai/) for an overview.

## Requirements and installation

### Requirements

- Node.js 24 or newer.
- A hosted [otari.ai](https://otari.ai/) workspace or your own [self-hosted gateway](https://docs.otari.ai/self-hosting/).

### Installation

```sh
npm install @mozilla-ai/otari
```

## Quickstart

This sends one request through hosted Otari. To use your own gateway, see [Self-hosted mode](#self-hosted-mode).

1. Sign in to [otari.ai](https://otari.ai/dashboard) and open your workspace.
2. Open **API keys** and choose **Create API key**. Name the key and optionally limit it to the models your app needs. Copy the key when it appears and keep it out of source control.
3. Open **Models**, choose a model your key can use, and copy its selector. See [Models](https://docs.otari.ai/reference/gateway/models) for details.
4. In Bash or Zsh, clear any previous gateway origin, then run `read` and paste the key at the hidden prompt. Set the selector on the last line.

```sh
unset OTARI_API_BASE
read -rs OTARI_AI_TOKEN && export OTARI_AI_TOKEN
export OTARI_MODEL='<selector copied from Models>'
```

The SDK defaults to the US origin. For an EU workspace, set the EU origin before running the example.

```sh
export OTARI_API_BASE="https://eu.api.otari.ai"
```

Save this as `quickstart.mjs`.

```javascript
import { OtariClient } from "@mozilla-ai/otari";

const client = new OtariClient();
const model = process.env.OTARI_MODEL;
if (!model) throw new Error("Set OTARI_MODEL to a selector from Models.");

const response = await client.completion({
  model,
  messages: [{ role: "user", content: "Hello!" }],
});
console.log(response.choices[0]?.message?.content);
```

Run it with Node.

```sh
node quickstart.mjs
```

For the full walkthrough, see the [hosted quickstart](https://docs.otari.ai/getting-started/quickstart).

For a local app on Node 24, copy [.env.example](./.env.example) to `.env`, fill in the placeholders, keep your `.env` out of git, and run `node --env-file=.env app.mjs` with your script’s filename. Variables already exported in your shell take precedence over values loaded by `node --env-file`.

## Authentication

The client has two authentication modes. It reads credentials from the environment when you omit the constructor options.

### Hosted mode

Set `OTARI_AI_TOKEN` to your workspace API key. The SDK sends it as `Authorization: Bearer <token>`.

| Region | Origin (what you pass as `apiBase`) |
|---|---|
| United States (default) | `https://api.otari.ai` |
| European Union | `https://eu.api.otari.ai` |

Use the origin for the region where you created the key. A key sent to the wrong hosted region raises an `OtariError` with `statusCode` 421 and a message naming the correct host.

```typescript
import { OtariClient } from "@mozilla-ai/otari";

const hosted = new OtariClient({
  platformToken: process.env.OTARI_AI_TOKEN,
  apiBase: "https://api.otari.ai", // Optional US origin. Use https://eu.api.otari.ai for EU.
});
```

### Self-hosted mode

Follow the [self-hosted quickstart](https://docs.otari.ai/self-hosting/) to set up a gateway and create an application API key. Set `OTARI_API_BASE` to the gateway origin and `OTARI_API_KEY` to the application key. Run `unset OTARI_AI_TOKEN` and leave `platformToken` unset to select self-hosted mode from the environment. The SDK sends `Otari-Key: Bearer <key>` for inference. In the examples, set `OTARI_MODEL` to a model selector from your gateway's `GET /api/v1/models` response or `client.listModels()`.

```typescript
import { OtariClient } from "@mozilla-ai/otari";

const selfHosted = new OtariClient({
  apiBase: process.env.OTARI_API_BASE,
  apiKey: process.env.OTARI_API_KEY,
  adminKey: process.env.OTARI_ADMIN_KEY, // Used by controlPlane.
});
```

### Environment variables

| Variable | Mode | Purpose |
|---|---|---|
| `OTARI_AI_TOKEN` | Hosted | Workspace API key, sent as `Authorization: Bearer <token>`. |
| `OTARI_API_BASE` | Both | Gateway origin without a path. Required for self-hosted and overrides the hosted US default. |
| `OTARI_API_KEY` | Self-hosted | Application API key, sent as `Otari-Key: Bearer <key>`. |
| `OTARI_ADMIN_KEY` | Both | Admin key for `client.controlPlane`. Required in self-hosted mode unless you pass `adminKey`. |

An explicit `apiKey` selects self-hosted mode. Otherwise a platform token from `platformToken` or `OTARI_AI_TOKEN` selects hosted mode, even when `OTARI_API_KEY` is set. Constructor options take precedence over their corresponding environment variables.

For `client.controlPlane`, the SDK uses `adminKey`, then `OTARI_ADMIN_KEY`, then the platform token in hosted mode. For self-hosted control-plane access, pass the gateway admin key through `adminKey` or `OTARI_ADMIN_KEY`.

In either mode, point `apiBase` or `OTARI_API_BASE` at a trusted origin, including your own proxy if needed. Supply only the origin. The SDK appends `/api/v1` and raises `RedirectError` before sending any request to a redirect target.

## Usage

The examples reuse the client from the quickstart. Model access and supported endpoints depend on your configured provider. Choose a compatible model from [Models](https://docs.otari.ai/reference/gateway/models) or `client.listModels()`.

### Chat completions

```typescript
const response = await client.completion({
  model: "openai:gpt-4o-mini",
  messages: [{ role: "user", content: "Hello!" }],
});
console.log(response.choices[0].message.content);
```

### Streaming

Pass `stream: true` to get an `AsyncIterable` of chunks, and iterate with `for await`:

```typescript
const stream = await client.completion({
  model: "openai:gpt-4o-mini",
  messages: [{ role: "user", content: "Tell me a story." }],
  stream: true,
});

for await (const chunk of stream) {
  const content = chunk.choices[0]?.delta?.content;
  if (content) process.stdout.write(content);
}
```

A failure after the stream has started throws a `StreamError` from the loop: an
error event from the gateway (its `message`, plus `code` when sent), a stream that
ends before its terminal event (truncated), or a failed body read. Leaving the loop
early with `break` cancels the request silently; calling `stream.controller.abort(reason)`
ends the loop by throwing `reason` (an `AbortError` by default). See
[Timeouts and cancellation](#timeouts-and-cancellation) for deadlines.

### Responses API

```typescript
const response = await client.response({
  model: "openai:gpt-4o-mini",
  input: "Summarize this in one sentence.",
});
console.log(response);
```

### Messages API

The Anthropic-shaped `/messages` endpoint requires `max_tokens` and returns content blocks:

```typescript
const message = await client.message({
  model: "anthropic:claude-3-5-sonnet",
  messages: [{ role: "user", content: "Hello!" }],
  max_tokens: 1024,
});
if ("content" in message) console.log(message.content);
```

### Embeddings

```typescript
const result = await client.embedding({
  model: "openai:text-embedding-3-small",
  input: "Hello world",
});
console.log(result.data[0].embedding);
```

### Listing models

```typescript
const models = await client.listModels();
for (const model of models) {
  console.log(model.id);
}
```

### Moderation

```typescript
import { UnsupportedCapabilityError } from "@mozilla-ai/otari";

try {
  const result = await client.moderation({
    model: "openai:omni-moderation-latest",
    input: "I want to hurt someone",
  });
  if (result.results[0].flagged) {
    throw new Error("unsafe input");
  }
} catch (err) {
  if (err instanceof UnsupportedCapabilityError) {
    // The selected provider doesn't offer moderation (e.g. Anthropic).
    console.error(`${err.provider} does not support ${err.capability}`);
  } else {
    throw err;
  }
}
```

Pass `includeRaw: true` to request provider-specific details. Read these details from `provider_raw`.

```typescript
const result = await client.moderation({
  model: "openai:omni-moderation-latest",
  input: "...",
  includeRaw: true,
});
const decision = result.results[0];
if (decision?.provider_raw !== undefined) console.log(decision.provider_raw);
```

### Reranking

Rerank documents by relevance to a query. Results carry the original `index` and a `relevanceScore`:

```typescript
const result = await client.rerank({
  model: "cohere:rerank-v3.5",
  query: "What is the capital of France?",
  documents: ["Paris is the capital of France.", "Berlin is in Germany."],
  top_n: 2,
});
for (const item of result.results ?? []) {
  console.log(item.index, item.relevanceScore);
}
```

### Image generation

`imageGeneration` returns the gateway's typed, OpenAI-compatible image response.

```typescript
const result = await client.imageGeneration({
  model: "<image-model>",
  prompt: "A watercolor fox in a misty forest",
});
console.log(result.data?.[0]?.url);
```

### Audio

`speech` returns audio bytes. `transcription` uploads audio bytes and returns JSON by default.

```typescript
import { writeFile } from "node:fs/promises";

const audio = await client.speech({
  model: "<speech-model>",
  input: "Hello from Otari.",
  voice: "alloy",
});
await writeFile("speech.mp3", audio);

const result = await client.transcription({
  model: "<transcription-model>",
  file: audio,
  filename: "speech.mp3",
});
console.log(result.json?.text);
```

### Batch operations

Batch availability depends on the provider.

Submit many requests as a single batch, poll for status, then fetch results:

```typescript
const batch = await client.createBatch({
  model: "openai:gpt-4o-mini",
  requests: [
    {
      custom_id: "r1",
      body: { messages: [{ role: "user", content: "Hello!" }] },
    },
  ],
});

// The provider is returned on the batch and required for follow-up calls.
const status = await client.retrieveBatch(batch.id, batch.provider);

// List batches for a provider (optional pagination).
const batches = await client.listBatches(batch.provider, { limit: 10 });

// Fetch results only after the provider reports completion.
if (typeof status === "object" && status && "status" in status && status.status === "completed") {
  const { results } = await client.retrieveBatchResults(batch.id, batch.provider);
  for (const entry of results) {
    console.log(entry.custom_id, entry.result ?? entry.error);
  }
}

// To stop an in-flight batch, call client.cancelBatch(batch.id, batch.provider).
```

`retrieveBatchResults` throws `BatchNotCompleteError` (HTTP 409) if the batch is not yet complete.

### Response metadata

Use `client.withResponseMetadata` with `completion`, `message`, or `response`
to read per-call gateway metadata alongside the result. The plain methods are
unchanged and return only the data.

```typescript
const { data, metadata } = await client.withResponseMetadata.completion({
  model: "openai:gpt-4o-mini",
  messages: [{ role: "user", content: "Hello!" }],
});
console.log(metadata.requestId, metadata.provider, metadata.attemptCount);
if (metadata.cost.kind === "reported") {
  console.log(metadata.cost.costUsd, metadata.cost.pricingSource);
}
```

`metadata` is a `ResponseMetadata` read only from that call's HTTP response;
the client keeps no "last response" state, so parallel calls never share it.

| Field | Source | Type |
| --- | --- | --- |
| `requestId` | `Otari-Request-ID` | `string \| null` |
| `provider` | `Otari-Provider` (the configured instance name, such as `azure-eu`) | `string \| null` |
| `model` | `Otari-Model` (the model sent to the provider; not inferred from the body) | `string \| null` |
| `attemptCount` | `Otari-Attempt-Count` | `number \| null` |
| `durationMs` | `Otari-Response-Duration-Ms` (for a stream, the time until it opened) | `number \| null` |
| `fallback` | `Otari-Fallback` | `boolean \| null` |
| `deploymentPaid` | `Otari-Deployment-Paid` | `boolean \| null` |
| `idempotentReplayed` | `Otari-Idempotent-Replayed` (true only for `true`, any case. See [Retrying safely](#retrying-safely-idempotency-key).) | `boolean` |
| `cost` | inline `usage.cost_usd`, `usage.pricing_source`, `usage.tool_cost_usd` | `ResponseCost` |

A nullable field is `null` when its header is missing or malformed. Absent is not zero:
a `null` `attemptCount` or `fallback` means the gateway did not say, not `0` or
`false`. The top-level `requestId` on the result is kept and equals
`metadata.requestId`.

`cost` is one of:

- `{ kind: "reported", costUsd, pricingSource, toolCostUsd }`: the gateway's
  six-decimal USD strings, kept as strings. `"0.000000"` is a known zero cost.
  `toolCostUsd` is `null` when the gateway did not send one.
- `{ kind: "not_reported" }`: the response carried no inline cost. This is not
  the same as unpriced. The model may be unpriced, the cost may not have been
  attached, the stream may have ended early, or the server may not be an Otari
  gateway.

With `stream: true`, the result is still an async iterable. Its `metadata`
header fields (and `requestId`) are available as soon as the call resolves,
before you iterate over any events. `metadata.cost` stays `not_reported` until
the terminal usage event (the Chat chunk with `usage`, the Messages
`message_delta`, or the Responses `response.completed`), so read it after
draining the stream. A stream that errors or that you close early stays
`not_reported`.

To recover the cost of a request after an error or an interrupted stream, look
up its request ID with
[`GET /api/v1/usage/requests/{request_id}`](https://docs.otari.ai/reference/api-reference/usage#get-api-v1-usage-requests-request_id)
(requires the `usage:read` scope). A 404 there can mean the request is not
settled yet, unknown, or not visible to your key.

**Browsers:** for cross-origin requests the gateway only exposes
`Otari-Deployment-Paid` and `Otari-Error-Code` through CORS, so a browser
caller on another origin gets `null` for `requestId`, `provider`, `model`,
`attemptCount`, `fallback`, and `durationMs`. Inline `cost` comes from the
response body and is unaffected.

### Timeouts and cancellation

No timeout is applied unless you set one. There are three independent timers,
all in milliseconds:

| Timer | Applies to | Measured from, to |
|-------|------------|-------------------|
| `total` | non-streaming calls | request start, until the response body is read |
| `headers` | streaming calls | request start, until the response headers arrive (defaults to `total`) |
| `idle` | stream bodies | the last received bytes, until the next received bytes |

`total` never bounds a stream body, so a long generation is not cut off. To cap a
whole stream, use your own `AbortSignal` (below).

Set defaults on the client, and override them per call with the trailing
`options` argument that every method accepts. A number sets `total` and
`headers`; an object overrides field by field (an unset field inherits, `null`
disables it); `timeout: null` disables every timer for that call. Zero, negative,
`NaN`, or infinite durations throw a `RangeError`.

```typescript
import { OtariClient } from "@mozilla-ai/otari";

const model = process.env.OTARI_MODEL;
if (!model) throw new Error("Set OTARI_MODEL to a selector from your gateway.");

const client = new OtariClient({
  timeout: { total: 60_000, headers: 30_000, idle: 60_000 },
});

const messages = [{ role: "user", content: "Hello!" }];

// Per call: a longer total for this request only.
await client.completion({ model, messages }, { timeout: { total: 120_000 } });

// Native cancellation: your own deadline or AbortController.
const stream = await client.completion(
  { model, messages, stream: true },
  { signal: AbortSignal.timeout(300_000) },
);
for await (const chunk of stream) console.log(chunk.choices[0]?.delta?.content);
```

The control-plane aliases take the same trailing argument, for example
`client.controlPlane.keys.get({ keyId }, { timeout: 5_000 })`.

Your `signal` is never overridden: it composes with the SDK timers, and whichever
fires first wins. If both have fired by the time the SDK checks, your signal wins.
It stays linked to a stream for the stream's whole lifetime.

| Source | What is thrown |
|--------|----------------|
| An SDK timer (`total`, `headers`, `idle`) | `RequestTimeoutError`, with `phase` and `timeoutMs` |
| A transport timeout the SDK did not set (for example undici's own header or body timeout) | `RequestTimeoutError`, with the inferred `phase` and `timeoutMs: null` |
| Your `signal` | `signal.reason`, unchanged (for `AbortSignal.timeout()`, the native `TimeoutError` `DOMException`) |
| `stream.controller.abort(reason)` | `reason`, unchanged (an `AbortError` by default) |
| Leaving a `for await` loop early (`break`, `return`) | nothing: the request is cancelled silently |
| A gateway HTTP 504 | `GatewayTimeoutError`, unchanged; never a `RequestTimeoutError` |
| A network failure with no readable response (connection refused or reset, DNS failure, socket closed mid-response) | `ConnectionError`, with the platform error as `originalError` |

An SDK timer or abort that fires mid-stream always throws from the loop; it never
looks like a normal end.

Guidance:

- The gateway sends a keepalive on idle streams every 15 s by default (a
  `: keepalive` comment, or a `ping` event on `/messages`), and those bytes reset
  `idle`. Set `idle` to at least 30 s (60 s is a good default) so a slow first
  token is not reported as an idle stream.
- Cancelling stops further generation, but work the provider already did before
  the cancel may still be charged.
- There is no connect timeout knob: `fetch` exposes no hook for it. To bound
  connection setup, pass a custom `fetch` (for example one using an undici
  `Agent` with `connect: { timeout }`) as the `fetch` client option.

### Retrying safely (Idempotency-Key)

A buffered call can fail without telling you whether the gateway ran it: the
connection drops after the request was sent, or a timeout fires while the
provider is still answering. To retry such a call without running and billing it
twice, opt in with an idempotency key. The gateway stores the first successful
result under the key and returns it again for a retry of the same request.

```typescript
import { randomUUID } from "node:crypto";
import {
  ConnectionError,
  IdempotencyInFlightError,
  RequestTimeoutError,
} from "@mozilla-ai/otari";

const params = {
  model: "openai:gpt-4o-mini",
  messages: [{ role: "user", content: "Hello!" }],
};
const idempotencyKey = randomUUID(); // one key per logical request

for (let attempt = 1; ; attempt++) {
  try {
    const { data, metadata } = await client.withResponseMetadata.completion(params, {
      idempotencyKey,
      timeout: 60_000,
    });
    console.log(metadata.idempotentReplayed, data.id);
    break;
  } catch (error) {
    const unknownOutcome =
      error instanceof ConnectionError || error instanceof RequestTimeoutError;
    const inFlight = error instanceof IdempotencyInFlightError;
    if (attempt >= 5 || !(unknownOutcome || inFlight)) throw error;
    const waitSeconds = inFlight ? (error.retryAfter ?? 1) : 2 ** attempt;
    await new Promise((resolve) => setTimeout(resolve, waitSeconds * 1000));
  }
}
```

- **Opt-in, caller-owned.** Pass `idempotencyKey` in the per-call options of
  `completion`, `response`, or `message` (or their `withResponseMetadata`
  variants). The SDK never generates a key and never sets one by default. It
  travels only as the `Idempotency-Key` header, never in the body. A key must be
  1 to 255 printable ASCII characters with no leading or trailing space; an
  invalid key throws `InvalidRequestOptionsError` before anything is sent.
- **Buffered calls only.** A key on a streaming call (`stream: true`) throws
  `InvalidRequestOptionsError` before anything is sent, because the gateway
  ignores the key on streams. Other methods (embeddings, moderation, batches,
  control plane, MCP) do not take a key.
- **No automatic retries.** The SDK never retries by itself, on a transport
  error, a timeout, 409, 429, or 5xx. You decide when to retry, as above.
- **Retry with the same request and the same key.** "Same request" means the
  same params and the same shaping headers (such as `Otari-Tags` or
  `Otari-Router` in `defaultHeaders`). Retry on `ConnectionError` or
  `RequestTimeoutError` (outcome unknown), and on `IdempotencyInFlightError`
  (HTTP 409: the original is still running) after `retryAfter` seconds. Do not
  switch keys until the original has settled: a new key runs and bills again.
- **Replay visibility.** `metadata.idempotentReplayed` is `true` when the
  gateway returned the stored result instead of running the request. A replay
  carries the original `requestId` and body, and is not billed again.
- **Key reuse.** Sending a key with a different request throws
  `IdempotencyKeyReusedError` (HTTP 422). Use a new key for a new request. The
  SDK recognizes this from the gateway's fixed message; if a future gateway
  rewords it, you get the generic `OtariError` for a 422 instead.
- **Scope.** Keys are scoped per API key: two API keys never share a key.
- **Gateway configuration.** A gateway with idempotency disabled
  (`idempotency_retention_sec=0`, or no secret key configured) silently ignores
  the header. Then `idempotentReplayed` stays `false`, and a retry can run and
  bill twice. A retry also runs again when the stored result has expired
  (24 hours by default), was too large to store, or the gateway failed before
  storing it. Only a successful result is stored, so a retry after a gateway
  error runs fresh.

See the Otari API reference for more on [retrying safely](https://docs.otari.ai/reference/#retrying-safely).

## Errors

HTTP errors are mapped to typed exceptions in both auth modes. The gateway sends a stable error
code (the `Otari-Error-Code` header, or `code` in the body), and the SDK classifies by that code
first, falling back to the HTTP status when the code is missing or not one it knows. Every error
exposes `code` (the gateway code, when sent) and `requestId` (the `Otari-Request-ID` header, when
sent) alongside `statusCode`.

```typescript
import {
  AuthenticationError,
  BudgetExceededError,
  RateLimitError,
} from "@mozilla-ai/otari";

try {
  await client.completion({
    model: "openai:gpt-4o-mini",
    messages: [{ role: "user", content: "Hello!" }],
  });
} catch (error) {
  if (error instanceof BudgetExceededError) {
    console.error(`Budget (${error.budgetScope}) exceeded, retry after:`, error.retryAfter);
  } else if (error instanceof AuthenticationError) {
    console.error("Check the credential for this gateway.");
  } else if (error instanceof RateLimitError) {
    console.error("Rate limited, retry after:", error.retryAfter);
  } else {
    throw error;
  }
}
```

Gateway code mappings:

| Gateway code | Error Class | Description |
|--------------|-------------|-------------|
| `budget_exceeded` | `BudgetExceededError` (a `PermissionDeniedError`) | A budget blocked the request (includes `budgetScope`, `retryAfter`, and `endUser` / `endUserBudget` when sent) |
| `model_not_allowed`, `model_not_serving`, `user_blocked`, `user_mismatch`, `private_inference_not_allowed`, `country_not_supported`, `web_access_disabled`, `end_user_budget_not_allowed`, `end_user_limit_reached`, `guardrail_violation` | `PermissionDeniedError` | Authenticated, but refused by policy |
| `provider_not_configured`, `provider_credential_rejected`, `guardrail_not_configured` | `ProviderSetupError` | An operator must fix gateway setup; not retryable |
| `rate_limited`, `upstream_rate_limited` | `RateLimitError` | Rate limit exceeded (includes `retryAfter`) |
| `insufficient_funds`, `pricing_required` | `InsufficientFundsError` | Credits exhausted or pricing missing |
| `model_not_found`, `invalid_model` | `ModelNotFoundError` | Model not found or invalid |

Any other code falls back to the status table below, with `code` still set.

| HTTP Status | Error Class | Description |
|------------|-------------|-------------|
| 400 (capability) | `UnsupportedCapabilityError` | Selected provider does not support the requested capability (e.g. moderation) |
| 401, 403 | `AuthenticationError` | Invalid or missing credentials (a 403 without a known code stays here) |
| 402 | `InsufficientFundsError` | Budget or credits exhausted |
| 404 | `ModelNotFoundError` | Model not found, or no provider key configured for the requested provider, check the workspace’s provider configuration. The exception's `message` contains the gateway's detail. |
| 409 | `BatchNotCompleteError` | Batch results requested before the batch completed. With an `idempotencyKey` on `completion`, `response`, or `message`, a 409 is `IdempotencyInFlightError` instead (includes `retryAfter` in seconds) |
| 421 | `OtariError` | The key was sent to the wrong hosted region. The message names the correct host. |
| 422 (key reuse) | `IdempotencyKeyReusedError` | The `idempotencyKey` was already used for a different request (other 422s keep the generic `OtariError` with `code`) |
| 424 | `ProviderSetupError` | Gateway setup is missing (the gateway uses 424 only for setup failures) |
| 429 | `RateLimitError` | Rate limit exceeded (includes `retryAfter`) |
| 502 | `UpstreamProviderError` | Upstream provider unreachable |
| 504 | `GatewayTimeoutError` | Gateway timed out waiting for provider (an SDK-side timeout is a `RequestTimeoutError` instead; see [Timeouts and cancellation](#timeouts-and-cancellation)) |
| none (network) | `ConnectionError` | No readable response; outcome unknown (see [Retrying safely](#retrying-safely-idempotency-key)) |
| none (local) | `InvalidRequestOptionsError` | Invalid `idempotencyKey`, or a key on a streaming call; nothing was sent |
| 301, 302, 303, 307, 308 | `RedirectError` | Gateway answered with a redirect (includes `location`). The SDK never follows one, because the request carries credentials; set `apiBase` to the address the gateway answers on |

## Reference and contributing

### Development

Requires Node.js 24+.

```bash
npm ci             # install deps
npm run test:unit  # unit tests
npm test           # all tests
npm run typecheck  # type-check
npm run build      # build to dist/
```

See [AGENTS.md](AGENTS.md) for the SDK architecture and development conventions.

### Documentation

- [Otari documentation](https://docs.otari.ai/) introduces the gateway and its core concepts.
- [Hosted quickstart](https://docs.otari.ai/getting-started/quickstart) walks through your first request on otari.ai.
- [Self-hosted quickstart](https://docs.otari.ai/self-hosting/) walks through running your own gateway.
- [API reference](https://docs.otari.ai/reference/) covers gateway endpoints and authentication.
- [Models](https://docs.otari.ai/reference/gateway/models) and [model providers](https://docs.otari.ai/guides/organize/model-providers) cover model selectors and provider setup.
- [otari.ai](https://otari.ai/) is the hosted platform.

### Other SDKs

- [Python SDK](https://github.com/mozilla-ai/otari-sdk-python)
- [Go SDK](https://github.com/mozilla-ai/otari-sdk-go)
- [Rust SDK](https://github.com/mozilla-ai/otari-sdk-rust)

### Contributing

Open an [issue](https://github.com/mozilla-ai/otari-sdk-ts/issues) to discuss SDK changes. For changes to the gateway, see the [Otari contributing guide](https://github.com/mozilla-ai/otari/blob/main/CONTRIBUTING.md).

### License

This project is licensed under the Apache License 2.0. See the [LICENSE](LICENSE) file for details.

<p align="center">
  <img src="assets/otari-logo.svg" width="320" alt="otari logo"/>
</p>

<div align="center">

# Otari TypeScript Client SDK

![Node.js 24+](https://img.shields.io/badge/node-24%2B-blue.svg)
[![npm](https://img.shields.io/npm/v/@mozilla-ai/otari)](https://www.npmjs.com/package/@mozilla-ai/otari)
<a href="https://discord.gg/4gf3zXrQUc">
    <img src="https://img.shields.io/static/v1?label=Chat%20on&message=Discord&color=blue&logo=Discord&style=flat-square" alt="Discord">
</a>

Use this client to send requests through the [Otari gateway](https://github.com/mozilla-ai/otari).
Connect to a hosted otari.ai workspace or run the gateway with your own providers.

</div>

## Requirements and installation

Use Node.js 24 or newer. In your project, install the package with npm.

```sh
npm install @mozilla-ai/otari
```

## Quickstart

In your [hosted workspace](https://github.com/mozilla-ai/otari/blob/main/docs/quickstart.md), open **API keys** and create a key scoped to the models your app needs. Copy a selector your key can use from [Models](https://github.com/mozilla-ai/otari/blob/main/docs/models.md). In Bash or Zsh, run the first line, paste the key at the hidden prompt, and press Enter. Then set the selector.

```sh
read -rs OTARI_AI_TOKEN && export OTARI_AI_TOKEN
export OTARI_MODEL='<selector copied from Models>'
```

For US workspaces, `OTARI_API_BASE` must be unset or set to `https://api.otari.ai`. Run `unset OTARI_API_BASE` to clear any previous gateway origin before using your hosted token. For EU workspaces, run `export OTARI_API_BASE=https://eu.api.otari.ai`.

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

```sh
node quickstart.mjs
```

For a local app on Node 24, copy [.env.example](./.env.example) to `.env`, fill in the placeholders, keep your `.env` out of git, and run `node --env-file=.env app.mjs` with your script’s filename. Variables already exported in your shell take precedence over values loaded by `node --env-file`.

## Authentication

**Hosted.** Set `OTARI_AI_TOKEN` to the workspace key. The SDK sends it as `Authorization: Bearer <token>`. Use `https://api.otari.ai` for US (default) or `https://eu.api.otari.ai` for EU. A key sent to the wrong hosted region raises an `OtariError` with `statusCode` 421 and a message naming the correct host.

**Self-hosted.** Run `unset OTARI_AI_TOKEN` and leave `platformToken` unset. Follow the [gateway setup guide](https://github.com/mozilla-ai/otari/blob/main/docs/self-hosted-quickstart.md) to set `OTARI_API_BASE` to your gateway origin (for example `http://localhost:8000`) and `OTARI_API_KEY` to the app key. Set `OTARI_MODEL` to a selector listed by your gateway through `GET /api/v1/models` or `client.listModels()`. Inference sends only `Otari-Key: Bearer <key>` for authentication. For `client.controlPlane`, supply the gateway admin key through `adminKey` or `OTARI_ADMIN_KEY`.

With environment variables alone, `OTARI_AI_TOKEN` takes precedence over `OTARI_API_KEY` for inference. An explicit `apiKey` constructor option selects the app key for inference. In either mode, `apiBase` or `OTARI_API_BASE` can point to a custom origin, including your own proxy. Only point credentials at an origin you trust. Supply the origin alone and the SDK appends `/api/v1`. A redirect raises `RedirectError` before the SDK sends any request to the redirect target.

You can also configure either client in code.

```typescript
import { OtariClient } from "@mozilla-ai/otari";

const hosted = new OtariClient({
  platformToken: process.env.OTARI_AI_TOKEN,
  apiBase: "https://api.otari.ai", // Optional US origin. Use https://eu.api.otari.ai for EU.
});

const selfHosted = new OtariClient({
  apiBase: process.env.OTARI_API_BASE,
  apiKey: process.env.OTARI_API_KEY,
  adminKey: process.env.OTARI_ADMIN_KEY, // Used by controlPlane.
});
```

## Usage

The examples below reuse the client from the quickstart. Model access and supported endpoints depend on your configured provider. Choose a compatible model for each operation.

### Inference

Choose a model that supports the request format and, for streaming requests, streaming output.

#### Chat completions

```typescript
const response = await client.completion({
  model: "openai:gpt-4o-mini",
  messages: [{ role: "user", content: "Hello!" }],
});
console.log(response.choices[0].message.content);
```

#### Streaming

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

**Available on main, unreleased in 0.74.0.** A failure after the stream has started throws a `StreamError` from the loop: an
error event from the gateway (its `message`, plus `code` when sent), a stream that
ends before its terminal event (truncated), or a failed body read. Leaving the loop
early with `break` cancels the request silently; calling `stream.controller.abort(reason)`
ends the loop by throwing `reason` (an `AbortError` by default). See
[Timeouts and cancellation](#timeouts-and-cancellation) for deadlines.

#### Responses API

```typescript
const response = await client.response({
  model: "openai:gpt-4o-mini",
  input: "Summarize this in one sentence.",
});
console.log(response);
```

#### Messages API

The Anthropic-shaped `/messages` endpoint requires `max_tokens` and returns content blocks:

```typescript
const message = await client.message({
  model: "anthropic:claude-3-5-sonnet",
  messages: [{ role: "user", content: "Hello!" }],
  max_tokens: 1024,
});
if ("content" in message) console.log(message.content);
```

### Models and specialized endpoints

List the models visible to your key and choose one that supports embedding, moderation, or reranking as needed.

#### Embeddings

```typescript
const result = await client.embedding({
  model: "openai:text-embedding-3-small",
  input: "Hello world",
});
console.log(result.data[0].embedding);
```

#### Listing models

```typescript
const models = await client.listModels();
for (const model of models) {
  console.log(model.id);
}
```

#### Moderation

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

Pass `includeRaw: true` to request provider-specific details. In 0.74.0 the runtime exposes these as `providerRaw`.

```typescript
const result = await client.moderation({
  model: "openai:omni-moderation-latest",
  input: "...",
  includeRaw: true,
});
const decision = result.results[0];
if (decision && "providerRaw" in decision) console.log(decision.providerRaw);
```

**Main only.** Moderation results also expose `provider_raw` and the other snake_case fields.

#### Reranking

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

### Reliability

Response metadata and idempotent retries apply to the inference endpoints listed below. Deadlines also apply to control-plane calls.

#### Response metadata

**Available on main, unreleased in 0.74.0.**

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
| `idempotentReplayed` | `Otari-Idempotent-Replayed` (true only for `true`, any case; see [Idempotent retries](#idempotent-retries)) | `boolean` |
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
[`GET /api/v1/usage/requests/{request_id}`](https://github.com/mozilla-ai/otari/blob/main/docs/api-reference.md)
(requires the `usage:read` scope). A 404 there can mean the request is not
settled yet, unknown, or not visible to your key.

**Browsers:** for cross-origin requests the gateway only exposes
`Otari-Deployment-Paid` and `Otari-Error-Code` through CORS, so a browser
caller on another origin gets `null` for `requestId`, `provider`, `model`,
`attemptCount`, `fallback`, and `durationMs`. Inline `cost` comes from the
response body and is unaffected.

#### Timeouts and cancellation

**Available on main, unreleased in 0.74.0.**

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

#### Idempotent retries

**Available on main, unreleased in 0.74.0.**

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

## Errors

Version 0.74.0 maps HTTP errors by status and detail. **Available on main, unreleased in 0.74.0.** The code-first rules, additional error classes and request IDs below describe main.

HTTP errors are mapped to typed exceptions in both auth modes. The gateway sends a stable error
code (the `Otari-Error-Code` header, or `code` in the body), and the SDK classifies by that code
first, falling back to the HTTP status when the code is missing or not one it knows. Every error
exposes `code` (the gateway code, when sent) and `requestId` (the `Otari-Request-ID` header, when
sent) alongside `statusCode`.

**Example (main only).**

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

Gateway code mappings (main only):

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
| 409 | `BatchNotCompleteError` | Batch results requested before the batch completed. On main, with an `idempotencyKey` on `completion`, `response`, or `message`, a 409 is `IdempotencyInFlightError` instead (includes `retryAfter` in seconds) |
| 421 | `OtariError` | The key was sent to the wrong hosted region. The message names the correct host. |
| 422 (main, key reuse) | `IdempotencyKeyReusedError` | The `idempotencyKey` was already used for a different request (other 422s keep the generic `OtariError` with `code`) |
| 424 (main) | `ProviderSetupError` | Gateway setup is missing (the gateway uses 424 only for setup failures) |
| 429 | `RateLimitError` | Rate limit exceeded (includes `retryAfter`) |
| 502 | `UpstreamProviderError` | Upstream provider unreachable |
| 504 | `GatewayTimeoutError` | Gateway timed out waiting for provider (on main, an SDK-side timeout is a `RequestTimeoutError` instead; see [Timeouts and cancellation](#timeouts-and-cancellation)) |
| none (main, network) | `ConnectionError` | No readable response; outcome unknown (see [Idempotent retries](#idempotent-retries)) |
| none (main, local) | `InvalidRequestOptionsError` | Invalid `idempotencyKey`, or a key on a streaming call; nothing was sent |
| 301, 302, 303, 307, 308 | `RedirectError` | Gateway answered with a redirect (includes `location`). The SDK never follows one, because the request carries credentials; set `apiBase` to the address the gateway answers on |

## Reference and contributing

See the [gateway documentation](https://github.com/mozilla-ai/otari/blob/main/docs/index.md) and its [contributing guide](https://github.com/mozilla-ai/otari/blob/main/CONTRIBUTING.md). The SDK uses the [Apache License 2.0](./LICENSE).

### Local development

Requires Node.js 24+.

```bash
npm ci             # install deps
npm run test:unit  # unit tests
npm test           # all tests
npm run typecheck  # type-check
npm run build      # build to dist/
```

### Other SDKs

- [Python](https://github.com/mozilla-ai/otari-sdk-python)
- [Go](https://github.com/mozilla-ai/otari-sdk-go)
- [Rust](https://github.com/mozilla-ai/otari-sdk-rust)

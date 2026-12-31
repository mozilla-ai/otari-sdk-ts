# UsageApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**usageCountUsage**](UsageApi.md#usagecountusage) | **GET** /api/v1/usage/count | Count Usage |
| [**usageDeleteUsageRows**](UsageApi.md#usagedeleteusagerows) | **DELETE** /api/v1/usage | Delete Usage Rows |
| [**usageGetRequestSettlement**](UsageApi.md#usagegetrequestsettlement) | **GET** /api/v1/usage/requests/{request_id} | Get Request Settlement |
| [**usageIngestExternalUsage**](UsageApi.md#usageingestexternalusage) | **POST** /api/v1/usage/external-events | Ingest External Usage |
| [**usageListInFlight**](UsageApi.md#usagelistinflight) | **GET** /api/v1/usage/in-flight | List In Flight |
| [**usageListUsage**](UsageApi.md#usagelistusage) | **GET** /api/v1/usage | List Usage |
| [**usageSetUsagePriceRows**](UsageApi.md#usagesetusagepricerows) | **POST** /api/v1/usage/set-price | Set Usage Price Rows |
| [**usageUsageSeries**](UsageApi.md#usageusageseries) | **GET** /api/v1/usage/series | Usage Series |
| [**usageUsageSummary**](UsageApi.md#usageusagesummary) | **GET** /api/v1/usage/summary | Usage Summary |



## usageCountUsage

> UsageCount usageCountUsage(startDate, endDate, userId, status, statusCode, model, endpoint, provider, source, sourceLabel, tag, apiKeyId, priced, tool, countsTowardBudget, deploymentPaid, requestGroupId, workspaceId)

Count Usage

Total number of usage logs matching the given filters.  Serves the dashboard paginator\&#39;s \&quot;N of M\&quot; total without changing the bare array contract of &#x60;&#x60;GET /api/v1/usage&#x60;&#x60;. Runs only when the client asks (a separate request), so the &#x60;&#x60;COUNT(*)&#x60;&#x60; is not paid on every page load. With &#x60;&#x60;counts_toward_budget&#x3D;false&#x60;&#x60; it also backs the \&quot;select all N matching this filter\&quot; affordance for bulk delete / set-price, which touch imported rows only.  That value is the one place this count is narrower than &#x60;&#x60;GET /api/v1/usage&#x60;&#x60;: it also excludes rows this deployment served itself, so the number an operator confirms is the number the mutation can reach. The list still pages the budget-exempt gateway rows it omits.

### Example

```ts
import {
  Configuration,
  UsageApi,
} from '';
import type { UsageCountUsageRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new UsageApi(config);

  const body = {
    // Date | Return logs with timestamp >= start_date (ISO 8601 or Unix epoch seconds) (optional)
    startDate: 2013-10-20T19:20:30+01:00,
    // Date | Return logs with timestamp < end_date (ISO 8601 or Unix epoch seconds) (optional)
    endDate: 2013-10-20T19:20:30+01:00,
    // Array<string> | Filter to one or more users; repeatable (user_id=a&user_id=b). Several values match any of them. At most 50 per call. (optional)
    userId: ...,
    // string | Filter to a single status: \'success\', \'error\', or \'absorbed\' (an attempt a routing policy recovered from, excluded from error_count and request_count) (optional)
    status: status_example,
    // number | Filter to a single failure status code (e.g. 429 for provider rate limits, 402 for missing-pricing rejections). Only error rows carry one, so this filter also restricts to status=\'error\' unless \'status\' is given explicitly (optional)
    statusCode: 56,
    // Array<string> | Filter to one or more models; repeatable (model=a&model=b). Several values match any of them. At most 50 per call. (optional)
    model: ...,
    // string | Filter to a single endpoint (e.g. \'/v1/chat/completions\') (optional)
    endpoint: endpoint_example,
    // string | Filter to a single provider (e.g. \'openai\') (optional)
    provider: provider_example,
    // string | Filter to a single provenance source (e.g. \'gateway\' or \'claude_code\') (optional)
    source: source_example,
    // string | Filter to a single session (source_label): the session\'s trace id on a gateway request that named one, or the session/project label imported usage carried (optional)
    sourceLabel: sourceLabel_example,
    // Array<string> | Filter by a request tag (what a request sent in its `metadata`), as `key:value`. Repeatable: values for the same key match any of them, and different keys must all match. At most 50 per call. (optional)
    tag: ...,
    // Array<string> | Filter to one or more API key ids; repeatable (api_key_id=a&api_key_id=b). Several values match any of them. At most 50 per call. (optional)
    apiKeyId: ...,
    // boolean | Filter by token-pricing state: true = only rows whose model tokens were priced, false = only rows that still need pricing (no cost at all, or tokens that were never metered because the model had no rate). A row charged only for gateway-run tool calls still counts as needing pricing. (optional)
    priced: true,
    // 'any' | 'web_search' | 'web_fetch' | 'code_execution' | Filter to requests that ran a gateway-run tool. \'any\' matches any tool; a tool name (web_search, web_fetch, code_execution) matches that tool specifically. (optional)
    tool: tool_example,
    // boolean | Filter by budget participation: true = only enforced gateway rows, false = only imported rows, narrowed past the filter of the same name on GET /api/v1/usage so the total matches what bulk delete and set-price can reach (optional)
    countsTowardBudget: true,
    // boolean | Filter by who paid the provider: true = only rows served on a credential the deployment pays for (a hosted provider), false = every other row (optional)
    deploymentPaid: true,
    // Array<string> | Filter to the rows of one or more request groups; repeatable (request_group_id=a&request_group_id=b). A routed request writes one row per attempt, all sharing a request_group_id, so this returns a request\'s whole plan: its absorbed attempts and the attempt that served it. Ignore ordering by timestamp and read attempt_position to reconstruct the plan. At most 1000 ids per call. (optional)
    requestGroupId: ...,
    // string | Only usage recorded in this workspace. (optional)
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies UsageCountUsageRequest;

  try {
    const data = await api.usageCountUsage(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **startDate** | `Date` | Return logs with timestamp &gt;&#x3D; start_date (ISO 8601 or Unix epoch seconds) | [Optional] [Defaults to `undefined`] |
| **endDate** | `Date` | Return logs with timestamp &lt; end_date (ISO 8601 or Unix epoch seconds) | [Optional] [Defaults to `undefined`] |
| **userId** | `Array<string>` | Filter to one or more users; repeatable (user_id&#x3D;a&amp;user_id&#x3D;b). Several values match any of them. At most 50 per call. | [Optional] |
| **status** | `string` | Filter to a single status: \&#39;success\&#39;, \&#39;error\&#39;, or \&#39;absorbed\&#39; (an attempt a routing policy recovered from, excluded from error_count and request_count) | [Optional] [Defaults to `undefined`] |
| **statusCode** | `number` | Filter to a single failure status code (e.g. 429 for provider rate limits, 402 for missing-pricing rejections). Only error rows carry one, so this filter also restricts to status&#x3D;\&#39;error\&#39; unless \&#39;status\&#39; is given explicitly | [Optional] [Defaults to `undefined`] |
| **model** | `Array<string>` | Filter to one or more models; repeatable (model&#x3D;a&amp;model&#x3D;b). Several values match any of them. At most 50 per call. | [Optional] |
| **endpoint** | `string` | Filter to a single endpoint (e.g. \&#39;/v1/chat/completions\&#39;) | [Optional] [Defaults to `undefined`] |
| **provider** | `string` | Filter to a single provider (e.g. \&#39;openai\&#39;) | [Optional] [Defaults to `undefined`] |
| **source** | `string` | Filter to a single provenance source (e.g. \&#39;gateway\&#39; or \&#39;claude_code\&#39;) | [Optional] [Defaults to `undefined`] |
| **sourceLabel** | `string` | Filter to a single session (source_label): the session\&#39;s trace id on a gateway request that named one, or the session/project label imported usage carried | [Optional] [Defaults to `undefined`] |
| **tag** | `Array<string>` | Filter by a request tag (what a request sent in its &#x60;metadata&#x60;), as &#x60;key:value&#x60;. Repeatable: values for the same key match any of them, and different keys must all match. At most 50 per call. | [Optional] |
| **apiKeyId** | `Array<string>` | Filter to one or more API key ids; repeatable (api_key_id&#x3D;a&amp;api_key_id&#x3D;b). Several values match any of them. At most 50 per call. | [Optional] |
| **priced** | `boolean` | Filter by token-pricing state: true &#x3D; only rows whose model tokens were priced, false &#x3D; only rows that still need pricing (no cost at all, or tokens that were never metered because the model had no rate). A row charged only for gateway-run tool calls still counts as needing pricing. | [Optional] [Defaults to `undefined`] |
| **tool** | `any`, `web_search`, `web_fetch`, `code_execution` | Filter to requests that ran a gateway-run tool. \&#39;any\&#39; matches any tool; a tool name (web_search, web_fetch, code_execution) matches that tool specifically. | [Optional] [Defaults to `undefined`] [Enum: any, web_search, web_fetch, code_execution] |
| **countsTowardBudget** | `boolean` | Filter by budget participation: true &#x3D; only enforced gateway rows, false &#x3D; only imported rows, narrowed past the filter of the same name on GET /api/v1/usage so the total matches what bulk delete and set-price can reach | [Optional] [Defaults to `undefined`] |
| **deploymentPaid** | `boolean` | Filter by who paid the provider: true &#x3D; only rows served on a credential the deployment pays for (a hosted provider), false &#x3D; every other row | [Optional] [Defaults to `undefined`] |
| **requestGroupId** | `Array<string>` | Filter to the rows of one or more request groups; repeatable (request_group_id&#x3D;a&amp;request_group_id&#x3D;b). A routed request writes one row per attempt, all sharing a request_group_id, so this returns a request\&#39;s whole plan: its absorbed attempts and the attempt that served it. Ignore ordering by timestamp and read attempt_position to reconstruct the plan. At most 1000 ids per call. | [Optional] |
| **workspaceId** | `string` | Only usage recorded in this workspace. | [Optional] [Defaults to `undefined`] |

### Return type

[**UsageCount**](UsageCount.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## usageDeleteUsageRows

> UsageDeleteResult usageDeleteUsageRows(usageDeleteRequest)

Delete Usage Rows

Delete imported usage rows by explicit ids or by filter.  Target either the current selection (&#x60;&#x60;ids&#x60;&#x60;) or everything matching a filter (&#x60;&#x60;by_filter: true&#x60;&#x60; plus optional &#x60;&#x60;source&#x60;&#x60; / &#x60;&#x60;model&#x60;&#x60; / &#x60;&#x60;user_id&#x60;&#x60; / &#x60;&#x60;status&#x60;&#x60; / date range / &#x60;&#x60;priced&#x60;&#x60;). Only imported rows (&#x60;&#x60;counts_toward_budget &#x3D; false&#x60;&#x60;) are ever removed: enforced gateway rows and the spend ledger (&#x60;&#x60;users.spend&#x60;&#x60;) are untouched, so a delete can never desync a budget. Deployment operator only: the master key or an operator\&#39;s dashboard session.

### Example

```ts
import {
  Configuration,
  UsageApi,
} from '';
import type { UsageDeleteUsageRowsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new UsageApi(config);

  const body = {
    // UsageDeleteRequest
    usageDeleteRequest: ...,
  } satisfies UsageDeleteUsageRowsRequest;

  try {
    const data = await api.usageDeleteUsageRows(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **usageDeleteRequest** | [UsageDeleteRequest](UsageDeleteRequest.md) |  | |

### Return type

[**UsageDeleteResult**](UsageDeleteResult.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## usageGetRequestSettlement

> RequestSettlement usageGetRequestSettlement(requestId)

Get Request Settlement

Look up a request\&#39;s settled cost by the &#x60;&#x60;Otari-Request-ID&#x60;&#x60; it was sent.  This is how a caller recovers the cost of a request whose response never carried one: a stream that failed or was disconnected mid-response, or a request that errored. An API key sees only the requests it made; the master key sees any. Returns 404 until the request has settled (its rows are written by a background writer, so a lookup made the instant a stream closes can precede them), and for an id that is unknown or belongs to another key, with no way to tell those apart. A stream that failed while its client was connected, including one the provider cut, always writes an error row. A stream the client abandoned on a model that may reason (or one models.dev does not describe) is read on for the final usage the provider reports, unless the request runs a gateway tool loop. Without that final usage, it or a stream abandoned during a gateway tool loop is billed its hold under the &#x60;&#x60;estimate&#x60;&#x60; and &#x60;&#x60;fail&#x60;&#x60; policies, settling as &#x60;&#x60;incomplete&#x60;&#x60;. Any other stream abandoned before the provider reported usage, with no gateway tool work, on a model priced per token, writes a row only under the &#x60;&#x60;estimate&#x60;&#x60; policy, billed on an estimate, and settles as &#x60;&#x60;incomplete&#x60;&#x60;; otherwise it writes none, so its id stays 404. On a model priced per request it always writes one, charged the flat rate.

### Example

```ts
import {
  Configuration,
  UsageApi,
} from '';
import type { UsageGetRequestSettlementRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new UsageApi(config);

  const body = {
    // string
    requestId: requestId_example,
  } satisfies UsageGetRequestSettlementRequest;

  try {
    const data = await api.usageGetRequestSettlement(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **requestId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**RequestSettlement**](RequestSettlement.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## usageIngestExternalUsage

> ExternalIngestResult usageIngestExternalUsage(externalEventsRequest)

Ingest External Usage

Ingest a batch of externally-observed usage events.  Authenticated with either an API key or the master key. Usage binds to the authenticated principal: an API key attributes to its own user (and stamps its id on the rows); the master key may name any user via &#x60;&#x60;user_id&#x60;&#x60;. Records subscription-backed usage (e.g. Claude Code) as usage-log rows tagged with their &#x60;&#x60;source&#x60;&#x60;, priced at the effective API rate for each event\&#39;s timestamp. Imported usage is real cost, but never counts toward budgets or mutates &#x60;&#x60;users.spend&#x60;&#x60; (it is retrospective, so it cannot be reserved). Idempotent by &#x60;&#x60;(source, source_event_id)&#x60;&#x60;. The payload is content-free; any prompt/completion/tool field is rejected (422), not stored.

### Example

```ts
import {
  Configuration,
  UsageApi,
} from '';
import type { UsageIngestExternalUsageRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new UsageApi(config);

  const body = {
    // ExternalEventsRequest
    externalEventsRequest: ...,
  } satisfies UsageIngestExternalUsageRequest;

  try {
    const data = await api.usageIngestExternalUsage(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **externalEventsRequest** | [ExternalEventsRequest](ExternalEventsRequest.md) |  | |

### Return type

[**ExternalIngestResult**](ExternalIngestResult.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## usageListInFlight

> InFlightResponse usageListInFlight()

List In Flight

Requests the gateway is currently serving, longest-running first.  A usage row is written when a request settles, so the log alone cannot answer \&quot;is anything happening right now\&quot;: on a slow backend, a 30-second local model call is invisible until it finishes. This reports what is in progress.  Read from an in-memory registry, so it describes the process that answers this call and not the deployment: behind a load balancer, consecutive polls reach different otari processes, and there is no deployment-wide total to ask for. &#x60;&#x60;total&#x60;&#x60; is the true in-flight count for the answering process even when &#x60;&#x60;requests&#x60;&#x60; is capped.

### Example

```ts
import {
  Configuration,
  UsageApi,
} from '';
import type { UsageListInFlightRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new UsageApi(config);

  try {
    const data = await api.usageListInFlight();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**InFlightResponse**](InFlightResponse.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## usageListUsage

> Array&lt;UsageEntry&gt; usageListUsage(startDate, endDate, userId, status, statusCode, model, endpoint, provider, source, sourceLabel, tag, apiKeyId, priced, tool, countsTowardBudget, deploymentPaid, requestGroupId, workspaceId, skip, limit)

List Usage

List usage logs ordered by timestamp (most recent first).  Supports optional filters for time range, user, status, failure status code, model, endpoint, provider, source, session (&#x60;&#x60;source_label&#x60;&#x60;), and request group (&#x60;&#x60;request_group_id&#x60;&#x60;, repeatable, which returns a routed request\&#39;s whole attempt plan). Paginated via skip/limit. The return shape is a bare JSON array; external billing/analytics consumers depend on this, so the total row count for a paginated UI is served separately by &#x60;&#x60;GET /api/v1/usage/count&#x60;&#x60; rather than wrapped in an envelope here. Timestamps accept either ISO 8601 strings or Unix epoch seconds (numeric).

### Example

```ts
import {
  Configuration,
  UsageApi,
} from '';
import type { UsageListUsageRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new UsageApi(config);

  const body = {
    // Date | Return logs with timestamp >= start_date (ISO 8601 or Unix epoch seconds) (optional)
    startDate: 2013-10-20T19:20:30+01:00,
    // Date | Return logs with timestamp < end_date (ISO 8601 or Unix epoch seconds) (optional)
    endDate: 2013-10-20T19:20:30+01:00,
    // Array<string> | Filter to one or more users; repeatable (user_id=a&user_id=b). Several values match any of them. At most 50 per call. (optional)
    userId: ...,
    // string | Filter to a single status: \'success\', \'error\', or \'absorbed\' (an attempt a routing policy recovered from, excluded from error_count and request_count) (optional)
    status: status_example,
    // number | Filter to a single failure status code (e.g. 429 for provider rate limits, 402 for missing-pricing rejections). Only error rows carry one, so this filter also restricts to status=\'error\' unless \'status\' is given explicitly (optional)
    statusCode: 56,
    // Array<string> | Filter to one or more models; repeatable (model=a&model=b). Several values match any of them. At most 50 per call. (optional)
    model: ...,
    // string | Filter to a single endpoint (e.g. \'/v1/chat/completions\') (optional)
    endpoint: endpoint_example,
    // string | Filter to a single provider (e.g. \'openai\') (optional)
    provider: provider_example,
    // string | Filter to a single provenance source (e.g. \'gateway\' or \'claude_code\') (optional)
    source: source_example,
    // string | Filter to a single session (source_label): the session\'s trace id on a gateway request that named one, or the session/project label imported usage carried (optional)
    sourceLabel: sourceLabel_example,
    // Array<string> | Filter by a request tag (what a request sent in its `metadata`), as `key:value`. Repeatable: values for the same key match any of them, and different keys must all match. At most 50 per call. (optional)
    tag: ...,
    // Array<string> | Filter to one or more API key ids; repeatable (api_key_id=a&api_key_id=b). Several values match any of them. At most 50 per call. (optional)
    apiKeyId: ...,
    // boolean | Filter by token-pricing state: true = only rows whose model tokens were priced, false = only rows that still need pricing (no cost at all, or tokens that were never metered because the model had no rate). A row charged only for gateway-run tool calls still counts as needing pricing. (optional)
    priced: true,
    // 'any' | 'web_search' | 'web_fetch' | 'code_execution' | Filter to requests that ran a gateway-run tool. \'any\' matches any tool; a tool name (web_search, web_fetch, code_execution) matches that tool specifically. (optional)
    tool: tool_example,
    // boolean | Filter by budget participation, which is not the same question as provenance: true = only enforced gateway rows, false = every row that never touches a budget, meaning imported usage and also gateway traffic on a budget-exempt key (optional)
    countsTowardBudget: true,
    // boolean | Filter by who paid the provider: true = only rows served on a credential the deployment pays for (a hosted provider), false = every other row (optional)
    deploymentPaid: true,
    // Array<string> | Filter to the rows of one or more request groups; repeatable (request_group_id=a&request_group_id=b). A routed request writes one row per attempt, all sharing a request_group_id, so this returns a request\'s whole plan: its absorbed attempts and the attempt that served it. Ignore ordering by timestamp and read attempt_position to reconstruct the plan. At most 1000 ids per call. (optional)
    requestGroupId: ...,
    // string | Only usage recorded in this workspace. (optional)
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // number (optional)
    skip: 56,
    // number (optional)
    limit: 56,
  } satisfies UsageListUsageRequest;

  try {
    const data = await api.usageListUsage(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **startDate** | `Date` | Return logs with timestamp &gt;&#x3D; start_date (ISO 8601 or Unix epoch seconds) | [Optional] [Defaults to `undefined`] |
| **endDate** | `Date` | Return logs with timestamp &lt; end_date (ISO 8601 or Unix epoch seconds) | [Optional] [Defaults to `undefined`] |
| **userId** | `Array<string>` | Filter to one or more users; repeatable (user_id&#x3D;a&amp;user_id&#x3D;b). Several values match any of them. At most 50 per call. | [Optional] |
| **status** | `string` | Filter to a single status: \&#39;success\&#39;, \&#39;error\&#39;, or \&#39;absorbed\&#39; (an attempt a routing policy recovered from, excluded from error_count and request_count) | [Optional] [Defaults to `undefined`] |
| **statusCode** | `number` | Filter to a single failure status code (e.g. 429 for provider rate limits, 402 for missing-pricing rejections). Only error rows carry one, so this filter also restricts to status&#x3D;\&#39;error\&#39; unless \&#39;status\&#39; is given explicitly | [Optional] [Defaults to `undefined`] |
| **model** | `Array<string>` | Filter to one or more models; repeatable (model&#x3D;a&amp;model&#x3D;b). Several values match any of them. At most 50 per call. | [Optional] |
| **endpoint** | `string` | Filter to a single endpoint (e.g. \&#39;/v1/chat/completions\&#39;) | [Optional] [Defaults to `undefined`] |
| **provider** | `string` | Filter to a single provider (e.g. \&#39;openai\&#39;) | [Optional] [Defaults to `undefined`] |
| **source** | `string` | Filter to a single provenance source (e.g. \&#39;gateway\&#39; or \&#39;claude_code\&#39;) | [Optional] [Defaults to `undefined`] |
| **sourceLabel** | `string` | Filter to a single session (source_label): the session\&#39;s trace id on a gateway request that named one, or the session/project label imported usage carried | [Optional] [Defaults to `undefined`] |
| **tag** | `Array<string>` | Filter by a request tag (what a request sent in its &#x60;metadata&#x60;), as &#x60;key:value&#x60;. Repeatable: values for the same key match any of them, and different keys must all match. At most 50 per call. | [Optional] |
| **apiKeyId** | `Array<string>` | Filter to one or more API key ids; repeatable (api_key_id&#x3D;a&amp;api_key_id&#x3D;b). Several values match any of them. At most 50 per call. | [Optional] |
| **priced** | `boolean` | Filter by token-pricing state: true &#x3D; only rows whose model tokens were priced, false &#x3D; only rows that still need pricing (no cost at all, or tokens that were never metered because the model had no rate). A row charged only for gateway-run tool calls still counts as needing pricing. | [Optional] [Defaults to `undefined`] |
| **tool** | `any`, `web_search`, `web_fetch`, `code_execution` | Filter to requests that ran a gateway-run tool. \&#39;any\&#39; matches any tool; a tool name (web_search, web_fetch, code_execution) matches that tool specifically. | [Optional] [Defaults to `undefined`] [Enum: any, web_search, web_fetch, code_execution] |
| **countsTowardBudget** | `boolean` | Filter by budget participation, which is not the same question as provenance: true &#x3D; only enforced gateway rows, false &#x3D; every row that never touches a budget, meaning imported usage and also gateway traffic on a budget-exempt key | [Optional] [Defaults to `undefined`] |
| **deploymentPaid** | `boolean` | Filter by who paid the provider: true &#x3D; only rows served on a credential the deployment pays for (a hosted provider), false &#x3D; every other row | [Optional] [Defaults to `undefined`] |
| **requestGroupId** | `Array<string>` | Filter to the rows of one or more request groups; repeatable (request_group_id&#x3D;a&amp;request_group_id&#x3D;b). A routed request writes one row per attempt, all sharing a request_group_id, so this returns a request\&#39;s whole plan: its absorbed attempts and the attempt that served it. Ignore ordering by timestamp and read attempt_position to reconstruct the plan. At most 1000 ids per call. | [Optional] |
| **workspaceId** | `string` | Only usage recorded in this workspace. | [Optional] [Defaults to `undefined`] |
| **skip** | `number` |  | [Optional] [Defaults to `0`] |
| **limit** | `number` |  | [Optional] [Defaults to `100`] |

### Return type

[**Array&lt;UsageEntry&gt;**](UsageEntry.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## usageSetUsagePriceRows

> UsageSetPriceResult usageSetUsagePriceRows(usageSetPriceRequest)

Set Usage Price Rows

Set the cost of imported usage rows from manual per-1M rates.  Target either the current selection (&#x60;&#x60;ids&#x60;&#x60;) or everything matching a filter (&#x60;&#x60;by_filter: true&#x60;&#x60;). Cost / billing meters / pricing breakdown are recomputed from each row\&#39;s own token counts at the supplied &#x60;&#x60;input&#x60;&#x60; / &#x60;&#x60;output&#x60;&#x60; / &#x60;&#x60;cache_read&#x60;&#x60; / &#x60;&#x60;cache_write&#x60;&#x60; per-1M rates (manual rates, not a recompute from configured pricing). Only imported rows (&#x60;&#x60;counts_toward_budget &#x3D; false&#x60;&#x60;) are touched, so &#x60;&#x60;users.spend&#x60;&#x60; is never affected. Deployment operator only: the master key or an operator\&#39;s dashboard session.

### Example

```ts
import {
  Configuration,
  UsageApi,
} from '';
import type { UsageSetUsagePriceRowsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new UsageApi(config);

  const body = {
    // UsageSetPriceRequest
    usageSetPriceRequest: ...,
  } satisfies UsageSetUsagePriceRowsRequest;

  try {
    const data = await api.usageSetUsagePriceRows(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **usageSetPriceRequest** | [UsageSetPriceRequest](UsageSetPriceRequest.md) |  | |

### Return type

[**UsageSetPriceResult**](UsageSetPriceResult.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## usageUsageSeries

> UsageGroupedSeries usageUsageSeries(groupBy, startDate, endDate, userId, status, statusCode, model, endpoint, provider, source, sourceLabel, tag, apiKeyId, priced, tool, countsTowardBudget, deploymentPaid, workspaceId, bucket)

Usage Series

Time series split by one dimension, for the dashboard\&#39;s stacked charts.  Same filters and window bounds as &#x60;&#x60;/summary&#x60;&#x60; (kept in lockstep: the dashboard serializes one filter object for both, and a filter this endpoint silently ignored would make the stacked chart disagree with the tiles beside it). The window\&#39;s top groups by spend are returned as their own series; everything past the top eight folds into a single &#x60;&#x60;other&#x60;&#x60; series per bucket, so the stack always reconciles with the summary totals. Points are sparse (populated cells only); the bucket grid is bounded like &#x60;&#x60;/summary&#x60;&#x60;\&#39;s series, so an hourly bucket over a too-wide window is rejected rather than ballooning the payload.

### Example

```ts
import {
  Configuration,
  UsageApi,
} from '';
import type { UsageUsageSeriesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new UsageApi(config);

  const body = {
    // 'model' | 'user_id' | 'api_key_id' | 'source' | Dimension to split the series by
    groupBy: groupBy_example,
    // Date | Return logs with timestamp >= start_date (ISO 8601 or Unix epoch seconds) (optional)
    startDate: 2013-10-20T19:20:30+01:00,
    // Date | Return logs with timestamp < end_date (ISO 8601 or Unix epoch seconds) (optional)
    endDate: 2013-10-20T19:20:30+01:00,
    // Array<string> | Filter to one or more users; repeatable (user_id=a&user_id=b). Several values match any of them. At most 50 per call. (optional)
    userId: ...,
    // string | Filter to a single status: \'success\', \'error\', or \'absorbed\' (an attempt a routing policy recovered from, excluded from error_count and request_count) (optional)
    status: status_example,
    // number | Filter to a single failure status code (e.g. 429 for provider rate limits, 402 for missing-pricing rejections). Only error rows carry one, so this filter also restricts to status=\'error\' unless \'status\' is given explicitly (optional)
    statusCode: 56,
    // Array<string> | Filter to one or more models; repeatable (model=a&model=b). Several values match any of them. At most 50 per call. (optional)
    model: ...,
    // string | Filter to a single endpoint (e.g. \'/v1/chat/completions\') (optional)
    endpoint: endpoint_example,
    // string | Filter to a single provider (e.g. \'openai\') (optional)
    provider: provider_example,
    // string | Filter to a single provenance source (e.g. \'gateway\' or \'claude_code\') (optional)
    source: source_example,
    // string | Filter to a single session (source_label): the session\'s trace id on a gateway request that named one, or the session/project label imported usage carried (optional)
    sourceLabel: sourceLabel_example,
    // Array<string> | Filter by a request tag (what a request sent in its `metadata`), as `key:value`. Repeatable: values for the same key match any of them, and different keys must all match. At most 50 per call. (optional)
    tag: ...,
    // Array<string> | Filter to one or more API key ids; repeatable (api_key_id=a&api_key_id=b). Several values match any of them. At most 50 per call. (optional)
    apiKeyId: ...,
    // boolean | Filter by token-pricing state: true = only rows whose model tokens were priced, false = only rows that still need pricing (no cost at all, or tokens that were never metered because the model had no rate). A row charged only for gateway-run tool calls still counts as needing pricing. (optional)
    priced: true,
    // 'any' | 'web_search' | 'web_fetch' | 'code_execution' | Filter to requests that ran a gateway-run tool. \'any\' matches any tool; a tool name (web_search, web_fetch, code_execution) matches that tool specifically. (optional)
    tool: tool_example,
    // boolean | Filter by budget participation, which is not the same question as provenance: true = only enforced gateway rows, false = every row that never touches a budget, meaning imported usage and also gateway traffic on a budget-exempt key (optional)
    countsTowardBudget: true,
    // boolean | Filter by who paid the provider: true = only rows served on a credential the deployment pays for (a hosted provider), false = every other row (optional)
    deploymentPaid: true,
    // string | Only usage recorded in this workspace. (optional)
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // 'hour' | 'day' | Time-series granularity: \'hour\' or \'day\' (optional)
    bucket: bucket_example,
  } satisfies UsageUsageSeriesRequest;

  try {
    const data = await api.usageUsageSeries(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **groupBy** | `model`, `user_id`, `api_key_id`, `source` | Dimension to split the series by | [Defaults to `undefined`] [Enum: model, user_id, api_key_id, source] |
| **startDate** | `Date` | Return logs with timestamp &gt;&#x3D; start_date (ISO 8601 or Unix epoch seconds) | [Optional] [Defaults to `undefined`] |
| **endDate** | `Date` | Return logs with timestamp &lt; end_date (ISO 8601 or Unix epoch seconds) | [Optional] [Defaults to `undefined`] |
| **userId** | `Array<string>` | Filter to one or more users; repeatable (user_id&#x3D;a&amp;user_id&#x3D;b). Several values match any of them. At most 50 per call. | [Optional] |
| **status** | `string` | Filter to a single status: \&#39;success\&#39;, \&#39;error\&#39;, or \&#39;absorbed\&#39; (an attempt a routing policy recovered from, excluded from error_count and request_count) | [Optional] [Defaults to `undefined`] |
| **statusCode** | `number` | Filter to a single failure status code (e.g. 429 for provider rate limits, 402 for missing-pricing rejections). Only error rows carry one, so this filter also restricts to status&#x3D;\&#39;error\&#39; unless \&#39;status\&#39; is given explicitly | [Optional] [Defaults to `undefined`] |
| **model** | `Array<string>` | Filter to one or more models; repeatable (model&#x3D;a&amp;model&#x3D;b). Several values match any of them. At most 50 per call. | [Optional] |
| **endpoint** | `string` | Filter to a single endpoint (e.g. \&#39;/v1/chat/completions\&#39;) | [Optional] [Defaults to `undefined`] |
| **provider** | `string` | Filter to a single provider (e.g. \&#39;openai\&#39;) | [Optional] [Defaults to `undefined`] |
| **source** | `string` | Filter to a single provenance source (e.g. \&#39;gateway\&#39; or \&#39;claude_code\&#39;) | [Optional] [Defaults to `undefined`] |
| **sourceLabel** | `string` | Filter to a single session (source_label): the session\&#39;s trace id on a gateway request that named one, or the session/project label imported usage carried | [Optional] [Defaults to `undefined`] |
| **tag** | `Array<string>` | Filter by a request tag (what a request sent in its &#x60;metadata&#x60;), as &#x60;key:value&#x60;. Repeatable: values for the same key match any of them, and different keys must all match. At most 50 per call. | [Optional] |
| **apiKeyId** | `Array<string>` | Filter to one or more API key ids; repeatable (api_key_id&#x3D;a&amp;api_key_id&#x3D;b). Several values match any of them. At most 50 per call. | [Optional] |
| **priced** | `boolean` | Filter by token-pricing state: true &#x3D; only rows whose model tokens were priced, false &#x3D; only rows that still need pricing (no cost at all, or tokens that were never metered because the model had no rate). A row charged only for gateway-run tool calls still counts as needing pricing. | [Optional] [Defaults to `undefined`] |
| **tool** | `any`, `web_search`, `web_fetch`, `code_execution` | Filter to requests that ran a gateway-run tool. \&#39;any\&#39; matches any tool; a tool name (web_search, web_fetch, code_execution) matches that tool specifically. | [Optional] [Defaults to `undefined`] [Enum: any, web_search, web_fetch, code_execution] |
| **countsTowardBudget** | `boolean` | Filter by budget participation, which is not the same question as provenance: true &#x3D; only enforced gateway rows, false &#x3D; every row that never touches a budget, meaning imported usage and also gateway traffic on a budget-exempt key | [Optional] [Defaults to `undefined`] |
| **deploymentPaid** | `boolean` | Filter by who paid the provider: true &#x3D; only rows served on a credential the deployment pays for (a hosted provider), false &#x3D; every other row | [Optional] [Defaults to `undefined`] |
| **workspaceId** | `string` | Only usage recorded in this workspace. | [Optional] [Defaults to `undefined`] |
| **bucket** | `hour`, `day` | Time-series granularity: \&#39;hour\&#39; or \&#39;day\&#39; | [Optional] [Defaults to `&#39;day&#39;`] [Enum: hour, day] |

### Return type

[**UsageGroupedSeries**](UsageGroupedSeries.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## usageUsageSummary

> UsageSummary usageUsageSummary(startDate, endDate, userId, status, statusCode, model, endpoint, provider, source, sourceLabel, tag, apiKeyId, priced, tool, countsTowardBudget, deploymentPaid, workspaceId, bucket, dimensions, includeSeries, groupByTag)

Usage Summary

Aggregate spend, tokens, and request volume for the dashboard Usage page.  Range-bounded (default last 30 days, hard-capped): unlike the raw &#x60;&#x60;/api/v1/usage&#x60;&#x60; list, every aggregate is scoped to a bounded window so it stays served by the timestamp index. Returns grand totals, breakdowns by model / user / API key / source / session (&#x60;&#x60;source_label&#x60;&#x60;) / endpoint / provider (top rows plus a reconciling &#x60;&#x60;other&#x60;&#x60; fold, billed token counts), the error taxonomy grouped by failure status code, and a UTC-bucketed time series carrying each bucket\&#39;s error count and billed token composition (input incl. cache, cache read/write, output).  Each breakdown is its own &#x60;&#x60;GROUP BY&#x60;&#x60; pass, so a caller that reads only the totals or the series should narrow &#x60;&#x60;dimensions&#x60;&#x60; rather than pay for all eight (the dashboard\&#39;s tiles, timeline context, and model typeahead all do). Omitting the parameter keeps the full set.  &#x60;&#x60;model&#x60;&#x60;, &#x60;&#x60;user_id&#x60;&#x60;, and &#x60;&#x60;api_key_id&#x60;&#x60; are repeatable: several values match any of them, so one chart can compare a handful of models, users, or keys.

### Example

```ts
import {
  Configuration,
  UsageApi,
} from '';
import type { UsageUsageSummaryRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new UsageApi(config);

  const body = {
    // Date | Return logs with timestamp >= start_date (ISO 8601 or Unix epoch seconds) (optional)
    startDate: 2013-10-20T19:20:30+01:00,
    // Date | Return logs with timestamp < end_date (ISO 8601 or Unix epoch seconds) (optional)
    endDate: 2013-10-20T19:20:30+01:00,
    // Array<string> | Filter to one or more users; repeatable (user_id=a&user_id=b). Several values match any of them. At most 50 per call. (optional)
    userId: ...,
    // string | Filter to a single status: \'success\', \'error\', or \'absorbed\' (an attempt a routing policy recovered from, excluded from error_count and request_count) (optional)
    status: status_example,
    // number | Filter to a single failure status code (e.g. 429 for provider rate limits, 402 for missing-pricing rejections). Only error rows carry one, so this filter also restricts to status=\'error\' unless \'status\' is given explicitly (optional)
    statusCode: 56,
    // Array<string> | Filter to one or more models; repeatable (model=a&model=b). Several values match any of them. At most 50 per call. (optional)
    model: ...,
    // string | Filter to a single endpoint (e.g. \'/v1/chat/completions\') (optional)
    endpoint: endpoint_example,
    // string | Filter to a single provider (e.g. \'openai\') (optional)
    provider: provider_example,
    // string | Filter to a single provenance source (e.g. \'gateway\' or \'claude_code\') (optional)
    source: source_example,
    // string | Filter to a single session (source_label): the session\'s trace id on a gateway request that named one, or the session/project label imported usage carried (optional)
    sourceLabel: sourceLabel_example,
    // Array<string> | Filter by a request tag (what a request sent in its `metadata`), as `key:value`. Repeatable: values for the same key match any of them, and different keys must all match. At most 50 per call. (optional)
    tag: ...,
    // Array<string> | Filter to one or more API key ids; repeatable (api_key_id=a&api_key_id=b). Several values match any of them. At most 50 per call. (optional)
    apiKeyId: ...,
    // boolean | Filter by token-pricing state: true = only rows whose model tokens were priced, false = only rows that still need pricing (no cost at all, or tokens that were never metered because the model had no rate). A row charged only for gateway-run tool calls still counts as needing pricing. (optional)
    priced: true,
    // 'any' | 'web_search' | 'web_fetch' | 'code_execution' | Filter to requests that ran a gateway-run tool. \'any\' matches any tool; a tool name (web_search, web_fetch, code_execution) matches that tool specifically. (optional)
    tool: tool_example,
    // boolean | Filter by budget participation, which is not the same question as provenance: true = only enforced gateway rows, false = every row that never touches a budget, meaning imported usage and also gateway traffic on a budget-exempt key (optional)
    countsTowardBudget: true,
    // boolean | Filter by who paid the provider: true = only rows served on a credential the deployment pays for (a hosted provider), false = every other row (optional)
    deploymentPaid: true,
    // string | Only usage recorded in this workspace. (optional)
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // 'hour' | 'day' | Time-series granularity: \'hour\' or \'day\' (optional)
    bucket: bucket_example,
    // Array<'model' | 'user' | 'api_key' | 'source' | 'source_label' | 'endpoint' | 'provider' | 'status_code' | 'tool' | 'none'> | Which breakdowns to compute; repeatable (dimensions=model&dimensions=user). Each value names the \'by_<value>\' response field it fills, except \'status_code\', which fills the failure taxonomy in \'errors_by_status_code\'. Omit for every breakdown (the default); pass \'none\' for a totals-and-series-only response. Each dimension left out skips one GROUP BY scan, so a caller that reads only the tiles or the time series should say so. Fields that were not requested come back empty. (optional)
    dimensions: ...,
    // boolean | Set false to skip the time series and return an empty series (optional)
    includeSeries: true,
    // string | A tag key to break spend down by, returned as `by_tag`. Rows that do not carry the tag group under a null key. (optional)
    groupByTag: groupByTag_example,
  } satisfies UsageUsageSummaryRequest;

  try {
    const data = await api.usageUsageSummary(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **startDate** | `Date` | Return logs with timestamp &gt;&#x3D; start_date (ISO 8601 or Unix epoch seconds) | [Optional] [Defaults to `undefined`] |
| **endDate** | `Date` | Return logs with timestamp &lt; end_date (ISO 8601 or Unix epoch seconds) | [Optional] [Defaults to `undefined`] |
| **userId** | `Array<string>` | Filter to one or more users; repeatable (user_id&#x3D;a&amp;user_id&#x3D;b). Several values match any of them. At most 50 per call. | [Optional] |
| **status** | `string` | Filter to a single status: \&#39;success\&#39;, \&#39;error\&#39;, or \&#39;absorbed\&#39; (an attempt a routing policy recovered from, excluded from error_count and request_count) | [Optional] [Defaults to `undefined`] |
| **statusCode** | `number` | Filter to a single failure status code (e.g. 429 for provider rate limits, 402 for missing-pricing rejections). Only error rows carry one, so this filter also restricts to status&#x3D;\&#39;error\&#39; unless \&#39;status\&#39; is given explicitly | [Optional] [Defaults to `undefined`] |
| **model** | `Array<string>` | Filter to one or more models; repeatable (model&#x3D;a&amp;model&#x3D;b). Several values match any of them. At most 50 per call. | [Optional] |
| **endpoint** | `string` | Filter to a single endpoint (e.g. \&#39;/v1/chat/completions\&#39;) | [Optional] [Defaults to `undefined`] |
| **provider** | `string` | Filter to a single provider (e.g. \&#39;openai\&#39;) | [Optional] [Defaults to `undefined`] |
| **source** | `string` | Filter to a single provenance source (e.g. \&#39;gateway\&#39; or \&#39;claude_code\&#39;) | [Optional] [Defaults to `undefined`] |
| **sourceLabel** | `string` | Filter to a single session (source_label): the session\&#39;s trace id on a gateway request that named one, or the session/project label imported usage carried | [Optional] [Defaults to `undefined`] |
| **tag** | `Array<string>` | Filter by a request tag (what a request sent in its &#x60;metadata&#x60;), as &#x60;key:value&#x60;. Repeatable: values for the same key match any of them, and different keys must all match. At most 50 per call. | [Optional] |
| **apiKeyId** | `Array<string>` | Filter to one or more API key ids; repeatable (api_key_id&#x3D;a&amp;api_key_id&#x3D;b). Several values match any of them. At most 50 per call. | [Optional] |
| **priced** | `boolean` | Filter by token-pricing state: true &#x3D; only rows whose model tokens were priced, false &#x3D; only rows that still need pricing (no cost at all, or tokens that were never metered because the model had no rate). A row charged only for gateway-run tool calls still counts as needing pricing. | [Optional] [Defaults to `undefined`] |
| **tool** | `any`, `web_search`, `web_fetch`, `code_execution` | Filter to requests that ran a gateway-run tool. \&#39;any\&#39; matches any tool; a tool name (web_search, web_fetch, code_execution) matches that tool specifically. | [Optional] [Defaults to `undefined`] [Enum: any, web_search, web_fetch, code_execution] |
| **countsTowardBudget** | `boolean` | Filter by budget participation, which is not the same question as provenance: true &#x3D; only enforced gateway rows, false &#x3D; every row that never touches a budget, meaning imported usage and also gateway traffic on a budget-exempt key | [Optional] [Defaults to `undefined`] |
| **deploymentPaid** | `boolean` | Filter by who paid the provider: true &#x3D; only rows served on a credential the deployment pays for (a hosted provider), false &#x3D; every other row | [Optional] [Defaults to `undefined`] |
| **workspaceId** | `string` | Only usage recorded in this workspace. | [Optional] [Defaults to `undefined`] |
| **bucket** | `hour`, `day` | Time-series granularity: \&#39;hour\&#39; or \&#39;day\&#39; | [Optional] [Defaults to `&#39;day&#39;`] [Enum: hour, day] |
| **dimensions** | `model`, `user`, `api_key`, `source`, `source_label`, `endpoint`, `provider`, `status_code`, `tool`, `none` | Which breakdowns to compute; repeatable (dimensions&#x3D;model&amp;dimensions&#x3D;user). Each value names the \&#39;by_&lt;value&gt;\&#39; response field it fills, except \&#39;status_code\&#39;, which fills the failure taxonomy in \&#39;errors_by_status_code\&#39;. Omit for every breakdown (the default); pass \&#39;none\&#39; for a totals-and-series-only response. Each dimension left out skips one GROUP BY scan, so a caller that reads only the tiles or the time series should say so. Fields that were not requested come back empty. | [Optional] [Enum: model, user, api_key, source, source_label, endpoint, provider, status_code, tool, none] |
| **includeSeries** | `boolean` | Set false to skip the time series and return an empty series | [Optional] [Defaults to `true`] |
| **groupByTag** | `string` | A tag key to break spend down by, returned as &#x60;by_tag&#x60;. Rows that do not carry the tag group under a null key. | [Optional] [Defaults to `undefined`] |

### Return type

[**UsageSummary**](UsageSummary.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


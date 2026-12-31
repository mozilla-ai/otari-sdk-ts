# BatchesApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**batchesCancelBatch**](BatchesApi.md#batchescancelbatch) | **POST** /api/v1/batches/{batch_id}/cancel | Cancel Batch |
| [**batchesCreateBatch**](BatchesApi.md#batchescreatebatch) | **POST** /api/v1/batches | Create Batch |
| [**batchesListBatches**](BatchesApi.md#batcheslistbatches) | **GET** /api/v1/batches | List Batches |
| [**batchesRetrieveBatch**](BatchesApi.md#batchesretrievebatch) | **GET** /api/v1/batches/{batch_id} | Retrieve Batch |
| [**batchesRetrieveBatchResults**](BatchesApi.md#batchesretrievebatchresults) | **GET** /api/v1/batches/{batch_id}/results | Retrieve Batch Results |



## batchesCancelBatch

> BatchResponse batchesCancelBatch(batchId, provider)

Cancel Batch

Cancel a batch.

### Example

```ts
import {
  Configuration,
  BatchesApi,
} from '';
import type { BatchesCancelBatchRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new BatchesApi(config);

  const body = {
    // string
    batchId: batchId_example,
    // string
    provider: provider_example,
  } satisfies BatchesCancelBatchRequest;

  try {
    const data = await api.batchesCancelBatch(body);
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
| **batchId** | `string` |  | [Defaults to `undefined`] |
| **provider** | `string` |  | [Defaults to `undefined`] |

### Return type

[**BatchResponse**](BatchResponse.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Canceled batch |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## batchesCreateBatch

> BatchResponse batchesCreateBatch(createBatchRequest)

Create Batch

Create a batch of LLM requests for asynchronous processing.  Authentication modes: - Master key: the &#x60;&#x60;user&#x60;&#x60; field is required and may name any existing user. - API key: usage and spend bind to the key\&#39;s own user; a &#x60;&#x60;user&#x60;&#x60; naming a   different user is rejected with 403, or ignored when &#x60;&#x60;reject_user_mismatch&#x60;&#x60; is off.

### Example

```ts
import {
  Configuration,
  BatchesApi,
} from '';
import type { BatchesCreateBatchRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new BatchesApi(config);

  const body = {
    // CreateBatchRequest
    createBatchRequest: ...,
  } satisfies BatchesCreateBatchRequest;

  try {
    const data = await api.batchesCreateBatch(body);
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
| **createBatchRequest** | [CreateBatchRequest](CreateBatchRequest.md) |  | |

### Return type

[**BatchResponse**](BatchResponse.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Created batch |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## batchesListBatches

> BatchListResponse batchesListBatches(provider, after, limit)

List Batches

List batches for a provider.  A non-master key sees the batches it owns, decided by which ownership anchor the batch has: a batch with a stored record needs the same user and the same recorded workspace, so a record with no workspace (one predating the column, or its workspace since deleted) is listed for the master key only; a batch with no stored record (created before the table existed) needs a matching &#x60;&#x60;otari_user_id&#x60;&#x60; owner marker in the provider\&#39;s metadata, which names no workspace to match. The master key sees every batch. The page is filtered after the provider call, so a page may contain fewer than &#x60;&#x60;limit&#x60;&#x60; items.  Up to five provider pages are read while every page so far is entirely hidden. &#x60;&#x60;last_id&#x60;&#x60; is the cursor to pass as &#x60;&#x60;after&#x60;&#x60; on the next call; it may name a batch that is not in &#x60;&#x60;data&#x60;&#x60; when the walk stopped with nothing visible. It is null when the provider returned an empty page or cannot continue from this response, and a non-null value does not guarantee there are more batches.

### Example

```ts
import {
  Configuration,
  BatchesApi,
} from '';
import type { BatchesListBatchesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new BatchesApi(config);

  const body = {
    // string
    provider: provider_example,
    // string (optional)
    after: after_example,
    // number (optional)
    limit: 56,
  } satisfies BatchesListBatchesRequest;

  try {
    const data = await api.batchesListBatches(body);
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
| **provider** | `string` |  | [Defaults to `undefined`] |
| **after** | `string` |  | [Optional] [Defaults to `undefined`] |
| **limit** | `number` |  | [Optional] [Defaults to `undefined`] |

### Return type

[**BatchListResponse**](BatchListResponse.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Batches |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## batchesRetrieveBatch

> BatchResponse batchesRetrieveBatch(batchId, provider)

Retrieve Batch

Retrieve the status of a batch.

### Example

```ts
import {
  Configuration,
  BatchesApi,
} from '';
import type { BatchesRetrieveBatchRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new BatchesApi(config);

  const body = {
    // string
    batchId: batchId_example,
    // string
    provider: provider_example,
  } satisfies BatchesRetrieveBatchRequest;

  try {
    const data = await api.batchesRetrieveBatch(body);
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
| **batchId** | `string` |  | [Defaults to `undefined`] |
| **provider** | `string` |  | [Defaults to `undefined`] |

### Return type

[**BatchResponse**](BatchResponse.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Batch |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## batchesRetrieveBatchResults

> BatchResultsResponse batchesRetrieveBatchResults(batchId, provider)

Retrieve Batch Results

Retrieve the results of a completed batch.

### Example

```ts
import {
  Configuration,
  BatchesApi,
} from '';
import type { BatchesRetrieveBatchResultsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new BatchesApi(config);

  const body = {
    // string
    batchId: batchId_example,
    // string
    provider: provider_example,
  } satisfies BatchesRetrieveBatchResultsRequest;

  try {
    const data = await api.batchesRetrieveBatchResults(body);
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
| **batchId** | `string` |  | [Defaults to `undefined`] |
| **provider** | `string` |  | [Defaults to `undefined`] |

### Return type

[**BatchResultsResponse**](BatchResultsResponse.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Batch results |  -  |
| **409** | Batch is not yet complete |  -  |
| **422** | Validation Error |  -  |
| **502** | LLM provider error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


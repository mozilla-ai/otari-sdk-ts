# EmbeddingsApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**embeddingsCreateEmbedding**](EmbeddingsApi.md#embeddingscreateembedding) | **POST** /api/v1/embeddings | Create Embedding |



## embeddingsCreateEmbedding

> CreateEmbeddingResponse embeddingsCreateEmbedding(embeddingRequest)

Create Embedding

OpenAI-compatible embeddings endpoint.  Authentication modes: - Master key: the &#x60;&#x60;user&#x60;&#x60; field is required and may name any existing user. - API key: usage and spend bind to the key\&#39;s own user; a &#x60;&#x60;user&#x60;&#x60; naming a   different user is rejected with 403, or ignored when &#x60;&#x60;reject_user_mismatch&#x60;&#x60; is off. - Service key: a &#x60;&#x60;user&#x60;&#x60; other than the key\&#39;s own names one of its end users.  A priced response carries its cost on &#x60;usage&#x60; as &#x60;cost_usd&#x60; (a six-decimal USD string) and &#x60;pricing_source&#x60;, as a chat completion does; an unpriced one carries neither.

### Example

```ts
import {
  Configuration,
  EmbeddingsApi,
} from '';
import type { EmbeddingsCreateEmbeddingRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new EmbeddingsApi(config);

  const body = {
    // EmbeddingRequest
    embeddingRequest: ...,
  } satisfies EmbeddingsCreateEmbeddingRequest;

  try {
    const data = await api.embeddingsCreateEmbedding(body);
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
| **embeddingRequest** | [EmbeddingRequest](EmbeddingRequest.md) |  | |

### Return type

[**CreateEmbeddingResponse**](CreateEmbeddingResponse.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Embeddings |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


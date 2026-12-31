# RerankApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**rerankCreateRerank**](RerankApi.md#rerankcreatererank) | **POST** /api/v1/rerank | Create Rerank |



## rerankCreateRerank

> RerankResponse rerankCreateRerank(rerankRequest)

Create Rerank

Rerank documents by relevance to a query.  Billing: a model priced per request (&#x60;&#x60;unit: request&#x60;&#x60;) is charged per search unit the provider reports, or for one unit when it reports none. A model priced per token is charged on the input tokens the provider reports.  &#x60;&#x60;usage&#x60;&#x60; carries what the gateway metered: the provider\&#39;s tokens, the search units billed when the model is priced per request, and, when the request was priced, &#x60;&#x60;cost_usd&#x60;&#x60; and &#x60;&#x60;pricing_source&#x60;&#x60; as a completion\&#39;s usage does. &#x60;&#x60;meta&#x60;&#x60; is the provider\&#39;s own billing report, unchanged.  Authentication modes: - Master key: the &#x60;&#x60;user&#x60;&#x60; field is required and may name any existing user. - API key: usage and spend bind to the key\&#39;s own user; a &#x60;&#x60;user&#x60;&#x60; naming a   different user is rejected with 403, or ignored when &#x60;&#x60;reject_user_mismatch&#x60;&#x60; is off. - Service key: a &#x60;&#x60;user&#x60;&#x60; other than the key\&#39;s own names one of its end users.

### Example

```ts
import {
  Configuration,
  RerankApi,
} from '';
import type { RerankCreateRerankRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new RerankApi(config);

  const body = {
    // RerankRequest
    rerankRequest: ...,
  } satisfies RerankCreateRerankRequest;

  try {
    const data = await api.rerankCreateRerank(body);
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
| **rerankRequest** | [RerankRequest](RerankRequest.md) |  | |

### Return type

[**RerankResponse**](RerankResponse.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Rerank result |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


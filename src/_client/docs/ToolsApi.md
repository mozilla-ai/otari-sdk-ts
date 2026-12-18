# ToolsApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**toolsListTools**](ToolsApi.md#toolslisttools) | **GET** /api/v1/tools | List Tools |



## toolsListTools

> ToolsResponse toolsListTools()

List Tools

List the tools Otari runs itself, with the declaration forms it accepts.  Called with an API key, a tool its workspace does not allow is listed as unavailable, and so is a tool that runs on the deployment\&#39;s account while the key\&#39;s organization has no funds. Every other &#x60;tools[]&#x60; entry, including provider-native keywords not listed here, is forwarded to the upstream provider untouched, except file search (&#x60;otari_file_search&#x60;, and OpenAI\&#39;s &#x60;file_search&#x60; naming the caller\&#39;s vector stores), which the Responses API runs here without listing it. Web search and web fetch also say whether their direct endpoints would run a call from this caller.

### Example

```ts
import {
  Configuration,
  ToolsApi,
} from '';
import type { ToolsListToolsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new ToolsApi(config);

  try {
    const data = await api.toolsListTools();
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

[**ToolsResponse**](ToolsResponse.md)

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


# ReceiptsApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**receiptsReportTaskContext**](ReceiptsApi.md#receiptsreporttaskcontext) | **POST** /api/v1/agent-tasks | Report Task Context |



## receiptsReportTaskContext

> TaskContextRecorded receiptsReportTaskContext(taskContextReport)

Report Task Context

Say which repository and branch an agent\&#39;s session is working in, so its spend can be added up by branch.  &#x60;otari hook&#x60; sends this when a session starts and again when its branch changes, and only after &#x60;otari receipts on&#x60;. The session is the calling key\&#39;s own: the report attaches to the session that key\&#39;s user routes under the same id, and to no one else\&#39;s. Sending the same report again changes nothing. It takes an API key, never the master key, which has no user to own a session.

### Example

```ts
import {
  Configuration,
  ReceiptsApi,
} from '';
import type { ReceiptsReportTaskContextRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new ReceiptsApi(config);

  const body = {
    // TaskContextReport
    taskContextReport: ...,
  } satisfies ReceiptsReportTaskContextRequest;

  try {
    const data = await api.receiptsReportTaskContext(body);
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
| **taskContextReport** | [TaskContextReport](TaskContextReport.md) |  | |

### Return type

[**TaskContextRecorded**](TaskContextRecorded.md)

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


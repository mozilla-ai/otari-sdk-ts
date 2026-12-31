# ModerationsApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**moderationsCreateModeration**](ModerationsApi.md#moderationscreatemoderation) | **POST** /api/v1/moderations | Create Moderation |



## moderationsCreateModeration

> ModerationResponse moderationsCreateModeration(moderationRequest, includeRaw)

Create Moderation

OpenAI-compatible moderations endpoint.  Authentication modes: - Master key: the &#x60;&#x60;user&#x60;&#x60; field is required and may name any existing user. - API key: usage and spend bind to the key\&#39;s own user; a &#x60;&#x60;user&#x60;&#x60; naming a   different user is rejected with 403, or ignored when &#x60;&#x60;reject_user_mismatch&#x60;&#x60; is off. - Service key: a &#x60;&#x60;user&#x60;&#x60; other than the key\&#39;s own names one of its end users.

### Example

```ts
import {
  Configuration,
  ModerationsApi,
} from '';
import type { ModerationsCreateModerationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new ModerationsApi(config);

  const body = {
    // ModerationRequest
    moderationRequest: ...,
    // boolean (optional)
    includeRaw: true,
  } satisfies ModerationsCreateModerationRequest;

  try {
    const data = await api.moderationsCreateModeration(body);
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
| **moderationRequest** | [ModerationRequest](ModerationRequest.md) |  | |
| **includeRaw** | `boolean` |  | [Optional] [Defaults to `false`] |

### Return type

[**ModerationResponse**](ModerationResponse.md)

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


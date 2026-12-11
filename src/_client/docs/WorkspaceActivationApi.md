# WorkspaceActivationApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**workspaceActivationCreateWorkspaceActivationKey**](WorkspaceActivationApi.md#workspaceactivationcreateworkspaceactivationkey) | **POST** /api/v1/workspaces/{workspace_id}/activation/key | Create Workspace Activation Key |
| [**workspaceActivationDismissWorkspaceActivation**](WorkspaceActivationApi.md#workspaceactivationdismissworkspaceactivation) | **POST** /api/v1/workspaces/{workspace_id}/activation/dismiss | Dismiss Workspace Activation |
| [**workspaceActivationGetWorkspaceActivation**](WorkspaceActivationApi.md#workspaceactivationgetworkspaceactivation) | **GET** /api/v1/workspaces/{workspace_id}/activation | Get Workspace Activation |



## workspaceActivationCreateWorkspaceActivationKey

> ActivationApiKeyPublic workspaceActivationCreateWorkspaceActivationKey(workspaceId)

Create Workspace Activation Key

Issue the setup API key, rotating the one the guide already issued.  The workspace\&#39;s for its owners and admins, the caller\&#39;s own for a member who does not manage it; a viewer of the workspace or of its organization is refused. The plaintext is returned once and never stored, so a second press rotates the caller\&#39;s own working key rather than collecting a second one; another manager\&#39;s key, or one switched off or expired, is left as it is and a new one issued. Answers 409 once the guide is finished or was dismissed, and to a caller whose user an operator deleted. The key is the caller\&#39;s own, so a demotion to viewer or a deactivation switches it off.

### Example

```ts
import {
  Configuration,
  WorkspaceActivationApi,
} from '';
import type { WorkspaceActivationCreateWorkspaceActivationKeyRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new WorkspaceActivationApi(config);

  const body = {
    // string
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies WorkspaceActivationCreateWorkspaceActivationKeyRequest;

  try {
    const data = await api.workspaceActivationCreateWorkspaceActivationKey(body);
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
| **workspaceId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**ActivationApiKeyPublic**](ActivationApiKeyPublic.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## workspaceActivationDismissWorkspaceActivation

> Message workspaceActivationDismissWorkspaceActivation(workspaceId)

Dismiss Workspace Activation

Retire the guide for this workspace. Permanent, and idempotent.  For a member who does not manage the workspace, for them alone; a viewer is refused. It retires the card and nothing else: the key the guide issued keeps working, because the operator asked for it and may well have pasted it somewhere already. Revoking one is the Keys page\&#39;s job.

### Example

```ts
import {
  Configuration,
  WorkspaceActivationApi,
} from '';
import type { WorkspaceActivationDismissWorkspaceActivationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new WorkspaceActivationApi(config);

  const body = {
    // string
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies WorkspaceActivationDismissWorkspaceActivationRequest;

  try {
    const data = await api.workspaceActivationDismissWorkspaceActivation(body);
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
| **workspaceId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**Message**](Message.md)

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


## workspaceActivationGetWorkspaceActivation

> WorkspaceActivationPublic workspaceActivationGetWorkspaceActivation(workspaceId)

Get Workspace Activation

Where a workspace stands on its first successful request.  Readable by any member who can see the workspace. Whether the guide should actually be offered to this caller is &#x60;&#x60;experience_eligible&#x60;&#x60;, which also answers false when the deployment has the flow turned off (&#x60;&#x60;activation_guide&#x60;&#x60;), so a dashboard left open stops offering it without needing to be reloaded.

### Example

```ts
import {
  Configuration,
  WorkspaceActivationApi,
} from '';
import type { WorkspaceActivationGetWorkspaceActivationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new WorkspaceActivationApi(config);

  const body = {
    // string
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies WorkspaceActivationGetWorkspaceActivationRequest;

  try {
    const data = await api.workspaceActivationGetWorkspaceActivation(body);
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
| **workspaceId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**WorkspaceActivationPublic**](WorkspaceActivationPublic.md)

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


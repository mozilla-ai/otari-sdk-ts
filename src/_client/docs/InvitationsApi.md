# InvitationsApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**invitationsAcceptInvitation**](InvitationsApi.md#invitationsacceptinvitation) | **POST** /api/v1/invitations/accept | Accept Invitation |
| [**invitationsDeclineInvitation**](InvitationsApi.md#invitationsdeclineinvitation) | **POST** /api/v1/invitations/decline | Decline Invitation |
| [**invitationsValidateInvitation**](InvitationsApi.md#invitationsvalidateinvitation) | **POST** /api/v1/invitations/validate | Validate Invitation |



## invitationsAcceptInvitation

> AcceptedInvitationPublic invitationsAcceptInvitation(invitationTokenRequest)

Accept Invitation

Join the organization this invitation offers, as the signed-in caller.  The link works once. Answers 403 where the caller does not hold the invited address, and where the organization admits members only through its own connection. Answers 404 for a link that opens nothing.  Not throttled with the two public routes: a caller with no session is refused before anything here is read, so this is no token oracle, and the sign-in budget is not the one to spend on an authenticated request.

### Example

```ts
import {
  Configuration,
  InvitationsApi,
} from '';
import type { InvitationsAcceptInvitationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new InvitationsApi();

  const body = {
    // InvitationTokenRequest
    invitationTokenRequest: ...,
  } satisfies InvitationsAcceptInvitationRequest;

  try {
    const data = await api.invitationsAcceptInvitation(body);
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
| **invitationTokenRequest** | [InvitationTokenRequest](InvitationTokenRequest.md) |  | |

### Return type

[**AcceptedInvitationPublic**](AcceptedInvitationPublic.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## invitationsDeclineInvitation

> invitationsDeclineInvitation(invitationTokenRequest)

Decline Invitation

Decline an invitation, which stops its link working.  The inviting organization is not told. Its admins go on seeing the invitation as pending until its deadline passes, and may give it a fresh link, which the invitee is free to decline again.  Answers 404 for a link that opens nothing, on the terms the preview does.

### Example

```ts
import {
  Configuration,
  InvitationsApi,
} from '';
import type { InvitationsDeclineInvitationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new InvitationsApi(config);

  const body = {
    // InvitationTokenRequest
    invitationTokenRequest: ...,
  } satisfies InvitationsDeclineInvitationRequest;

  try {
    const data = await api.invitationsDeclineInvitation(body);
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
| **invitationTokenRequest** | [InvitationTokenRequest](InvitationTokenRequest.md) |  | |

### Return type

`void` (Empty response body)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **204** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## invitationsValidateInvitation

> InvitationFactsPublic invitationsValidateInvitation(invitationTokenRequest)

Validate Invitation

Read what an invitation offers, for the page to render before its holder decides.  Answers 404 for a link that opens nothing, which is the one answer a link that was never valid, has lapsed, was canceled or was declined all get, so its holder learns which from none of them.

### Example

```ts
import {
  Configuration,
  InvitationsApi,
} from '';
import type { InvitationsValidateInvitationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new InvitationsApi();

  const body = {
    // InvitationTokenRequest
    invitationTokenRequest: ...,
  } satisfies InvitationsValidateInvitationRequest;

  try {
    const data = await api.invitationsValidateInvitation(body);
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
| **invitationTokenRequest** | [InvitationTokenRequest](InvitationTokenRequest.md) |  | |

### Return type

[**InvitationFactsPublic**](InvitationFactsPublic.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


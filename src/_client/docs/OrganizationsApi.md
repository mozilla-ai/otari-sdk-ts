# OrganizationsApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**organizationsAcceptCallerPendingMembership**](OrganizationsApi.md#organizationsacceptcallerpendingmembership) | **POST** /api/v1/organizations/me/pending-memberships/{organization_member_id}/accept | Accept Caller Pending Membership |
| [**organizationsBulkInviteActiveOrganizationMembers**](OrganizationsApi.md#organizationsbulkinviteactiveorganizationmembers) | **POST** /api/v1/organizations/me/member-invitations/bulk | Bulk Invite Active Organization Members |
| [**organizationsCreateActiveOrganizationDomain**](OrganizationsApi.md#organizationscreateactiveorganizationdomain) | **POST** /api/v1/organizations/me/domains | Create Active Organization Domain |
| [**organizationsCreateActiveOrganizationMember**](OrganizationsApi.md#organizationscreateactiveorganizationmember) | **POST** /api/v1/organizations/me/members | Create Active Organization Member |
| [**organizationsCreateOrganization**](OrganizationsApi.md#organizationscreateorganization) | **POST** /api/v1/organizations | Create Organization |
| [**organizationsDeclineCallerPendingMembership**](OrganizationsApi.md#organizationsdeclinecallerpendingmembership) | **POST** /api/v1/organizations/me/pending-memberships/{organization_member_id}/decline | Decline Caller Pending Membership |
| [**organizationsDeleteActiveOrganization**](OrganizationsApi.md#organizationsdeleteactiveorganization) | **DELETE** /api/v1/organizations/me | Delete Active Organization |
| [**organizationsDeleteActiveOrganizationDomain**](OrganizationsApi.md#organizationsdeleteactiveorganizationdomain) | **DELETE** /api/v1/organizations/me/domains/{organization_domain_id} | Delete Active Organization Domain |
| [**organizationsGetActiveOrganizationContext**](OrganizationsApi.md#organizationsgetactiveorganizationcontext) | **GET** /api/v1/organizations/me | Get Active Organization Context |
| [**organizationsInviteActiveOrganizationMember**](OrganizationsApi.md#organizationsinviteactiveorganizationmember) | **POST** /api/v1/organizations/me/member-invitations | Invite Active Organization Member |
| [**organizationsListActiveOrganizationDomains**](OrganizationsApi.md#organizationslistactiveorganizationdomains) | **GET** /api/v1/organizations/me/domains | List Active Organization Domains |
| [**organizationsListActiveOrganizationMembers**](OrganizationsApi.md#organizationslistactiveorganizationmembers) | **GET** /api/v1/organizations/me/members | List Active Organization Members |
| [**organizationsListCallerOrganizationMemberships**](OrganizationsApi.md#organizationslistcallerorganizationmemberships) | **GET** /api/v1/organizations/me/memberships | List Caller Organization Memberships |
| [**organizationsListCallerPendingMemberships**](OrganizationsApi.md#organizationslistcallerpendingmemberships) | **GET** /api/v1/organizations/me/pending-memberships | List Caller Pending Memberships |
| [**organizationsReissueActiveOrganizationMemberInvitation**](OrganizationsApi.md#organizationsreissueactiveorganizationmemberinvitation) | **POST** /api/v1/organizations/me/member-invitations/{invitation_id}/reissue | Reissue Active Organization Member Invitation |
| [**organizationsRemoveActiveOrganizationMember**](OrganizationsApi.md#organizationsremoveactiveorganizationmember) | **DELETE** /api/v1/organizations/me/members/{organization_member_id} | Remove Active Organization Member |
| [**organizationsRevokeActiveOrganizationMemberInvitation**](OrganizationsApi.md#organizationsrevokeactiveorganizationmemberinvitation) | **DELETE** /api/v1/organizations/me/member-invitations/{invitation_id} | Revoke Active Organization Member Invitation |
| [**organizationsSetPrivateInference**](OrganizationsApi.md#organizationssetprivateinference) | **PUT** /api/v1/organizations/me/private-inference | Set Private Inference |
| [**organizationsSwitchActiveOrganization**](OrganizationsApi.md#organizationsswitchactiveorganization) | **POST** /api/v1/organizations/me/switch | Switch Active Organization |
| [**organizationsUpdateActiveOrganization**](OrganizationsApi.md#organizationsupdateactiveorganization) | **PATCH** /api/v1/organizations/me | Update Active Organization |
| [**organizationsUpdateActiveOrganizationDomain**](OrganizationsApi.md#organizationsupdateactiveorganizationdomain) | **PATCH** /api/v1/organizations/me/domains/{organization_domain_id} | Update Active Organization Domain |
| [**organizationsUpdateActiveOrganizationMember**](OrganizationsApi.md#organizationsupdateactiveorganizationmember) | **PATCH** /api/v1/organizations/me/members/{organization_member_id} | Update Active Organization Member |
| [**organizationsVerifyActiveOrganizationDomain**](OrganizationsApi.md#organizationsverifyactiveorganizationdomain) | **POST** /api/v1/organizations/me/domains/{organization_domain_id}/verify | Verify Active Organization Domain |



## organizationsAcceptCallerPendingMembership

> AcceptedMembershipPublic organizationsAcceptCallerPendingMembership(organizationMemberId)

Accept Caller Pending Membership

Accept an invitation addressed to the caller, resolving it to an active membership.  Does the same work as &#x60;&#x60;POST /api/v1/invitations/accept&#x60;&#x60;, including the workspace assignments parked at invite time. Addressed by membership id rather than by token: the caller is already the addressee, so a token would add nothing their session does not carry. It answers the membership alone, because the next step that route carries is for a visitor whose only credential is a link.  Idempotent for any membership the caller already holds &#x60;&#x60;active&#x60;&#x60;, which is what two clicks before the list refreshes produces: it answers that membership\&#39;s organization and role rather than a 404 for an action that worked. Deliberately not narrowed to memberships that got there by accepting, which would cost a lookup to tell the two apart and answer a caller nothing they cannot already read from &#x60;&#x60;GET /me/memberships&#x60;&#x60;.  Answers 404 for a membership that is not the caller\&#39;s own, whether or not it exists, and for one of theirs that is neither &#x60;&#x60;active&#x60;&#x60; nor holding an invitation. An invitation that has lapsed answers 400.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsAcceptCallerPendingMembershipRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationsApi(config);

  const body = {
    // string
    organizationMemberId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies OrganizationsAcceptCallerPendingMembershipRequest;

  try {
    const data = await api.organizationsAcceptCallerPendingMembership(body);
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
| **organizationMemberId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**AcceptedMembershipPublic**](AcceptedMembershipPublic.md)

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


## organizationsBulkInviteActiveOrganizationMembers

> BulkInviteOrganizationMembersResultPublic organizationsBulkInviteActiveOrganizationMembers(bulkInviteOrganizationMembersRequest)

Bulk Invite Active Organization Members

Invite several addresses to the caller\&#39;s active organization at once.  Organization owners and admins only. Every address gets the same role and workspace assignments. Each one is checked as &#x60;&#x60;POST /me/member-invitations&#x60;&#x60; would check it, and an address that is refused lands in &#x60;&#x60;failed&#x60;&#x60; with the reason rather than failing the request, so the answer is 200 even when some or all were refused. Each invited entry carries its own &#x60;&#x60;mail_sent&#x60;&#x60;, and its accept link when that is false, on the terms &#x60;&#x60;POST /me/member-invitations&#x60;&#x60; returns one.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsBulkInviteActiveOrganizationMembersRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationsApi(config);

  const body = {
    // BulkInviteOrganizationMembersRequest
    bulkInviteOrganizationMembersRequest: ...,
  } satisfies OrganizationsBulkInviteActiveOrganizationMembersRequest;

  try {
    const data = await api.organizationsBulkInviteActiveOrganizationMembers(body);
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
| **bulkInviteOrganizationMembersRequest** | [BulkInviteOrganizationMembersRequest](BulkInviteOrganizationMembersRequest.md) |  | |

### Return type

[**BulkInviteOrganizationMembersResultPublic**](BulkInviteOrganizationMembersResultPublic.md)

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


## organizationsCreateActiveOrganizationDomain

> OrganizationDomainPublic organizationsCreateActiveOrganizationDomain(organizationDomainCreateRequest)

Create Active Organization Domain

Claim an email domain for the caller\&#39;s organization. Owners and admins only.  The claim starts unverified and does nothing. &#x60;&#x60;POST /me/domains/{id}/verify&#x60;&#x60; verifies it by finding the record in &#x60;&#x60;verification_record&#x60;&#x60; at the domain\&#39;s apex. Verifying is refused while another organization has a current proof of the same domain. A public email provider is refused, and so is a domain this organization has already claimed.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsCreateActiveOrganizationDomainRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationsApi(config);

  const body = {
    // OrganizationDomainCreateRequest
    organizationDomainCreateRequest: ...,
  } satisfies OrganizationsCreateActiveOrganizationDomainRequest;

  try {
    const data = await api.organizationsCreateActiveOrganizationDomain(body);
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
| **organizationDomainCreateRequest** | [OrganizationDomainCreateRequest](OrganizationDomainCreateRequest.md) |  | |

### Return type

[**OrganizationDomainPublic**](OrganizationDomainPublic.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## organizationsCreateActiveOrganizationMember

> ActiveOrganizationMemberCreateResultPublic organizationsCreateActiveOrganizationMember(activeOrganizationMemberCreateRequest)

Create Active Organization Member

Add a member to the caller\&#39;s active organization, by email address.  Organization owners and admins only. The member is active immediately, with no invitation to accept and no email sent, so the person has to be told some other way. An address that belongs to no identity yet creates one, which gets in by signing up, by \&quot;Forgot your password?\&quot; or by a Google or GitHub sign-in; on a deployment with no mail and no provider it waits for an operator\&#39;s password link, so invite it instead (&#x60;&#x60;POST /me/member-invitations&#x60;&#x60;), whose link can set its first password.  On a deployment with &#x60;&#x60;open_signup&#x60;&#x60; on, only a deployment operator may add members this way (403 for anyone else, who invites instead). An address at an email domain another organization has verified is refused with 409.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsCreateActiveOrganizationMemberRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationsApi(config);

  const body = {
    // ActiveOrganizationMemberCreateRequest
    activeOrganizationMemberCreateRequest: ...,
  } satisfies OrganizationsCreateActiveOrganizationMemberRequest;

  try {
    const data = await api.organizationsCreateActiveOrganizationMember(body);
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
| **activeOrganizationMemberCreateRequest** | [ActiveOrganizationMemberCreateRequest](ActiveOrganizationMemberCreateRequest.md) |  | |

### Return type

[**ActiveOrganizationMemberCreateResultPublic**](ActiveOrganizationMemberCreateResultPublic.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## organizationsCreateOrganization

> OrganizationPublic organizationsCreateOrganization(organizationCreateRequest)

Create Organization

Create an organization with the caller as its owner.  Takes a name; the slug is derived from it with a random suffix, so two organizations may share a name and a later rename does not move the slug. A default workspace is provisioned alongside, because an organization without one has nowhere to hold a key, a budget or a usage row.  The caller is **not** moved into it. Switching is a separate call (&#x60;&#x60;POST /me/switch&#x60;&#x60;), so creating an organization does not change what the rest of the caller\&#39;s session is looking at.  Where signup is closed, the caller must already be an active member of an organization; a caller with none is refused with a 403.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsCreateOrganizationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationsApi(config);

  const body = {
    // OrganizationCreateRequest
    organizationCreateRequest: ...,
  } satisfies OrganizationsCreateOrganizationRequest;

  try {
    const data = await api.organizationsCreateOrganization(body);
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
| **organizationCreateRequest** | [OrganizationCreateRequest](OrganizationCreateRequest.md) |  | |

### Return type

[**OrganizationPublic**](OrganizationPublic.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Successful Response |  -  |
| **403** | Signup is closed and the caller is not an active member of any organization. |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## organizationsDeclineCallerPendingMembership

> Message organizationsDeclineCallerPendingMembership(organizationMemberId)

Decline Caller Pending Membership

Decline an invitation addressed to the caller.  Lands the pair where a revoke does: the invitation cancelled and the membership suspended rather than deleted, which is what stops the emailed link from later reviving a declined invitation. A future invite to the same address revives the membership.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsDeclineCallerPendingMembershipRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationsApi(config);

  const body = {
    // string
    organizationMemberId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies OrganizationsDeclineCallerPendingMembershipRequest;

  try {
    const data = await api.organizationsDeclineCallerPendingMembership(body);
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
| **organizationMemberId** | `string` |  | [Defaults to `undefined`] |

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


## organizationsDeleteActiveOrganization

> OrganizationMembershipContextPublic organizationsDeleteActiveOrganization()

Delete Active Organization

Delete the caller\&#39;s active organization, if it has no usage, and move the caller out of it.  Owners and admins only. Its workspaces, memberships, invitations and organization-level settings go with it. Refused for the deployment\&#39;s default organization, for the only organization the caller belongs to, and for one whose workspaces still hold usage, API keys, aliases or routing policies, so a deletion never takes spend history with it.  Answers with the caller\&#39;s context in the organization they are moved to: the oldest of their other memberships that admits them. One requiring sign-in through its own connection admits a member who holds a link to it, and the account its enforcement exempts, and nobody else.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsDeleteActiveOrganizationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationsApi(config);

  try {
    const data = await api.organizationsDeleteActiveOrganization();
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

[**OrganizationMembershipContextPublic**](OrganizationMembershipContextPublic.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **400** | It is the deployment\&#39;s default organization, or the only one the caller belongs to. |  -  |
| **403** | The caller is not an owner or admin of the organization. |  -  |
| **409** | The organization still holds usage, API keys, aliases or routing policies. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## organizationsDeleteActiveOrganizationDomain

> Message organizationsDeleteActiveOrganizationDomain(organizationDomainId)

Delete Active Organization Domain

Drop an email-domain claim. Owners and admins only.  Members who already joined through it keep their membership: they are colleagues by then, not an artifact of the claim.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsDeleteActiveOrganizationDomainRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationsApi(config);

  const body = {
    // string
    organizationDomainId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies OrganizationsDeleteActiveOrganizationDomainRequest;

  try {
    const data = await api.organizationsDeleteActiveOrganizationDomain(body);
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
| **organizationDomainId** | `string` |  | [Defaults to `undefined`] |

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


## organizationsGetActiveOrganizationContext

> OrganizationMembershipContextPublic organizationsGetActiveOrganizationContext()

Get Active Organization Context

Get the caller\&#39;s active organization and their standing in it.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsGetActiveOrganizationContextRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationsApi(config);

  try {
    const data = await api.organizationsGetActiveOrganizationContext();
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

[**OrganizationMembershipContextPublic**](OrganizationMembershipContextPublic.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **404** | The caller is an active member of no organization. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## organizationsInviteActiveOrganizationMember

> InviteOrganizationMemberResultPublic organizationsInviteActiveOrganizationMember(inviteOrganizationMemberRequest)

Invite Active Organization Member

Invite an address to the caller\&#39;s active organization by email.  Organization owners and admins only. Unlike &#x60;&#x60;POST /me/members&#x60;&#x60;, the membership lands &#x60;&#x60;invited&#x60;&#x60; rather than &#x60;&#x60;active&#x60;&#x60;: it becomes active once the recipient accepts (&#x60;&#x60;POST /api/v1/invitations/accept&#x60;&#x60;). When the email did not go out (&#x60;&#x60;mail_sent&#x60;&#x60; is false: mail is not configured, the send failed, or the invitation mail limit was reached), the response carries the accept link so the caller can share it themselves, except under &#x60;&#x60;open_signup&#x60;&#x60; to a caller who is not a deployment operator, whose invitee accepts from their pending invitations once signed in. An address whose invitation is still pending is refused; reissue that invitation to send a new link.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsInviteActiveOrganizationMemberRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationsApi(config);

  const body = {
    // InviteOrganizationMemberRequest
    inviteOrganizationMemberRequest: ...,
  } satisfies OrganizationsInviteActiveOrganizationMemberRequest;

  try {
    const data = await api.organizationsInviteActiveOrganizationMember(body);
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
| **inviteOrganizationMemberRequest** | [InviteOrganizationMemberRequest](InviteOrganizationMemberRequest.md) |  | |

### Return type

[**InviteOrganizationMemberResultPublic**](InviteOrganizationMemberResultPublic.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## organizationsListActiveOrganizationDomains

> OrganizationDomainsPublic organizationsListActiveOrganizationDomains()

List Active Organization Domains

List the caller\&#39;s organization\&#39;s email-domain claims. Owners and admins only.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsListActiveOrganizationDomainsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationsApi(config);

  try {
    const data = await api.organizationsListActiveOrganizationDomains();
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

[**OrganizationDomainsPublic**](OrganizationDomainsPublic.md)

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


## organizationsListActiveOrganizationMembers

> ActiveOrganizationMembersPublic organizationsListActiveOrganizationMembers(skip, limit, search)

List Active Organization Members

List the members of the caller\&#39;s active organization.  &#x60;&#x60;search&#x60;&#x60; narrows the page and the count together, so a caller offering these members as options can ask for the matches instead of filtering whatever page it happened to fetch.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsListActiveOrganizationMembersRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationsApi(config);

  const body = {
    // number | Number of records to skip (optional)
    skip: 56,
    // number | Maximum number of records to return (optional)
    limit: 56,
    // string | Narrow to members whose name or email contains this text, case-insensitively. (optional)
    search: search_example,
  } satisfies OrganizationsListActiveOrganizationMembersRequest;

  try {
    const data = await api.organizationsListActiveOrganizationMembers(body);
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
| **skip** | `number` | Number of records to skip | [Optional] [Defaults to `0`] |
| **limit** | `number` | Maximum number of records to return | [Optional] [Defaults to `100`] |
| **search** | `string` | Narrow to members whose name or email contains this text, case-insensitively. | [Optional] [Defaults to `undefined`] |

### Return type

[**ActiveOrganizationMembersPublic**](ActiveOrganizationMembersPublic.md)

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


## organizationsListCallerOrganizationMemberships

> CallerOrganizationMembershipsPublic organizationsListCallerOrganizationMemberships(skip, limit)

List Caller Organization Memberships

List the organizations the caller belongs to, and their role in each.  The caller\&#39;s own active memberships, not a directory of the deployment\&#39;s organizations: this is what an organization switcher renders, and one row carries &#x60;&#x60;is_active_organization&#x60;&#x60; so it can mark the current one. Not to be confused with &#x60;&#x60;GET /me/members&#x60;&#x60;, which is the active organization\&#39;s memberships. An organization whose own SSO enforcement refuses the caller is left off.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsListCallerOrganizationMembershipsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationsApi(config);

  const body = {
    // number | Number of records to skip (optional)
    skip: 56,
    // number | Maximum number of records to return (optional)
    limit: 56,
  } satisfies OrganizationsListCallerOrganizationMembershipsRequest;

  try {
    const data = await api.organizationsListCallerOrganizationMemberships(body);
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
| **skip** | `number` | Number of records to skip | [Optional] [Defaults to `0`] |
| **limit** | `number` | Maximum number of records to return | [Optional] [Defaults to `100`] |

### Return type

[**CallerOrganizationMembershipsPublic**](CallerOrganizationMembershipsPublic.md)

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


## organizationsListCallerPendingMemberships

> PendingOrganizationInvitationsPublic organizationsListCallerPendingMemberships(skip, limit)

List Caller Pending Memberships

List the organization invitations still awaiting the caller.  The invitee\&#39;s side of the invitation flow, where &#x60;&#x60;/me/member-invitations&#x60;&#x60; is the admin\&#39;s. Not to be confused with &#x60;&#x60;GET /me/memberships&#x60;&#x60;, which lists the organizations the caller is already an active member of and deliberately omits an &#x60;&#x60;invited&#x60;&#x60; one.  Takes no token, unlike &#x60;&#x60;/api/v1/invitations/_*&#x60;&#x60;: those are public because the recipient of an emailed link holds nothing else to prove anything with, while this caller is authenticated as the addressee and the membership\&#39;s own &#x60;&#x60;user_id&#x60;&#x60; is what scopes the answer. An invitation whose deadline has passed is omitted rather than listed as unactionable.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsListCallerPendingMembershipsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationsApi(config);

  const body = {
    // number | Number of records to skip (optional)
    skip: 56,
    // number | Maximum number of records to return (optional)
    limit: 56,
  } satisfies OrganizationsListCallerPendingMembershipsRequest;

  try {
    const data = await api.organizationsListCallerPendingMemberships(body);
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
| **skip** | `number` | Number of records to skip | [Optional] [Defaults to `0`] |
| **limit** | `number` | Maximum number of records to return | [Optional] [Defaults to `100`] |

### Return type

[**PendingOrganizationInvitationsPublic**](PendingOrganizationInvitationsPublic.md)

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


## organizationsReissueActiveOrganizationMemberInvitation

> InviteOrganizationMemberResultPublic organizationsReissueActiveOrganizationMemberInvitation(invitationId)

Reissue Active Organization Member Invitation

Give a pending or expired invitation a new accept link. Organization owners and admins only.  The old link stops working. The new one is emailed as an invitation is, and returned in &#x60;&#x60;accept_link&#x60;&#x60; when it was not, on the terms &#x60;&#x60;POST /me/member-invitations&#x60;&#x60; returns one. Where the link was neither emailed nor returned, the invitee accepts from their pending invitations once signed in.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsReissueActiveOrganizationMemberInvitationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationsApi(config);

  const body = {
    // string
    invitationId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies OrganizationsReissueActiveOrganizationMemberInvitationRequest;

  try {
    const data = await api.organizationsReissueActiveOrganizationMemberInvitation(body);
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
| **invitationId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**InviteOrganizationMemberResultPublic**](InviteOrganizationMemberResultPublic.md)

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


## organizationsRemoveActiveOrganizationMember

> Message organizationsRemoveActiveOrganizationMember(organizationMemberId)

Remove Active Organization Member

Remove a member by suspending their membership, keeping their history resolvable.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsRemoveActiveOrganizationMemberRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationsApi(config);

  const body = {
    // string
    organizationMemberId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies OrganizationsRemoveActiveOrganizationMemberRequest;

  try {
    const data = await api.organizationsRemoveActiveOrganizationMember(body);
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
| **organizationMemberId** | `string` |  | [Defaults to `undefined`] |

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


## organizationsRevokeActiveOrganizationMemberInvitation

> Message organizationsRevokeActiveOrganizationMemberInvitation(invitationId)

Revoke Active Organization Member Invitation

Revoke an unaccepted invitation, pending or expired. Organization owners and admins only.  Suspends the paired membership rather than deleting it, the same as removing an active member: re-inviting the same address later revives it.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsRevokeActiveOrganizationMemberInvitationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationsApi(config);

  const body = {
    // string
    invitationId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies OrganizationsRevokeActiveOrganizationMemberInvitationRequest;

  try {
    const data = await api.organizationsRevokeActiveOrganizationMemberInvitation(body);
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
| **invitationId** | `string` |  | [Defaults to `undefined`] |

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


## organizationsSetPrivateInference

> OrganizationMembershipContextPublic organizationsSetPrivateInference(privateInferenceUpdateRequest)

Set Private Inference

Choose whether the caller\&#39;s organization lets its members use private inference.  Owners and admins only. Private inference relays requests Otari cannot read, so the organization\&#39;s mandated guardrails cannot run on them: it is allowed by default unless the organization mandates guardrails, and &#x60;&#x60;enabled&#x60;&#x60; overrides that either way. &#x60;&#x60;null&#x60;&#x60; returns to the default.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsSetPrivateInferenceRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationsApi(config);

  const body = {
    // PrivateInferenceUpdateRequest
    privateInferenceUpdateRequest: ...,
  } satisfies OrganizationsSetPrivateInferenceRequest;

  try {
    const data = await api.organizationsSetPrivateInference(body);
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
| **privateInferenceUpdateRequest** | [PrivateInferenceUpdateRequest](PrivateInferenceUpdateRequest.md) |  | |

### Return type

[**OrganizationMembershipContextPublic**](OrganizationMembershipContextPublic.md)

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


## organizationsSwitchActiveOrganization

> OrganizationMembershipContextPublic organizationsSwitchActiveOrganization(switchActiveOrganizationRequest)

Switch Active Organization

Point the caller\&#39;s identity at another organization they belong to.  Distinct from &#x60;&#x60;PATCH /me&#x60;&#x60;, which renames the organization already active. This changes which organization every later request is scoped to, so workspaces, keys, budgets and usage all follow it. Answers 404 for an organization the caller holds no active membership in, whether or not it exists, and for one whose own SSO enforcement refuses the caller.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsSwitchActiveOrganizationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationsApi(config);

  const body = {
    // SwitchActiveOrganizationRequest
    switchActiveOrganizationRequest: ...,
  } satisfies OrganizationsSwitchActiveOrganizationRequest;

  try {
    const data = await api.organizationsSwitchActiveOrganization(body);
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
| **switchActiveOrganizationRequest** | [SwitchActiveOrganizationRequest](SwitchActiveOrganizationRequest.md) |  | |

### Return type

[**OrganizationMembershipContextPublic**](OrganizationMembershipContextPublic.md)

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


## organizationsUpdateActiveOrganization

> OrganizationMembershipContextPublic organizationsUpdateActiveOrganization(activeOrganizationUpdateRequest)

Update Active Organization

Rename the caller\&#39;s active organization.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsUpdateActiveOrganizationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationsApi(config);

  const body = {
    // ActiveOrganizationUpdateRequest
    activeOrganizationUpdateRequest: ...,
  } satisfies OrganizationsUpdateActiveOrganizationRequest;

  try {
    const data = await api.organizationsUpdateActiveOrganization(body);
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
| **activeOrganizationUpdateRequest** | [ActiveOrganizationUpdateRequest](ActiveOrganizationUpdateRequest.md) |  | |

### Return type

[**OrganizationMembershipContextPublic**](OrganizationMembershipContextPublic.md)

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


## organizationsUpdateActiveOrganizationDomain

> OrganizationDomainPublic organizationsUpdateActiveOrganizationDomain(organizationDomainId, organizationDomainUpdateRequest)

Update Active Organization Domain

Change a claim\&#39;s auto-join role or enabled flag. Owners and admins only.  The domain itself and its verification state are not editable: a different domain is a different claim and needs its own proof.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsUpdateActiveOrganizationDomainRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationsApi(config);

  const body = {
    // string
    organizationDomainId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // OrganizationDomainUpdateRequest
    organizationDomainUpdateRequest: ...,
  } satisfies OrganizationsUpdateActiveOrganizationDomainRequest;

  try {
    const data = await api.organizationsUpdateActiveOrganizationDomain(body);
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
| **organizationDomainId** | `string` |  | [Defaults to `undefined`] |
| **organizationDomainUpdateRequest** | [OrganizationDomainUpdateRequest](OrganizationDomainUpdateRequest.md) |  | |

### Return type

[**OrganizationDomainPublic**](OrganizationDomainPublic.md)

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


## organizationsUpdateActiveOrganizationMember

> ActiveOrganizationMemberPublic organizationsUpdateActiveOrganizationMember(organizationMemberId, activeOrganizationMemberUpdateRequest)

Update Active Organization Member

Change a member\&#39;s role or status. Organization owners and admins only.  On a deployment with &#x60;&#x60;open_signup&#x60;&#x60; on, only a deployment operator may make active a member who never accepted an invitation (403 for anyone else).

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsUpdateActiveOrganizationMemberRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationsApi(config);

  const body = {
    // string
    organizationMemberId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // ActiveOrganizationMemberUpdateRequest
    activeOrganizationMemberUpdateRequest: ...,
  } satisfies OrganizationsUpdateActiveOrganizationMemberRequest;

  try {
    const data = await api.organizationsUpdateActiveOrganizationMember(body);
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
| **organizationMemberId** | `string` |  | [Defaults to `undefined`] |
| **activeOrganizationMemberUpdateRequest** | [ActiveOrganizationMemberUpdateRequest](ActiveOrganizationMemberUpdateRequest.md) |  | |

### Return type

[**ActiveOrganizationMemberPublic**](ActiveOrganizationMemberPublic.md)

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


## organizationsVerifyActiveOrganizationDomain

> OrganizationDomainPublic organizationsVerifyActiveOrganizationDomain(organizationDomainId)

Verify Active Organization Domain

Prove control of a claimed domain via its DNS TXT record. Owners and admins only.  Idempotent, and answers 400 while the record is not visible yet, which is the expected answer straight after publishing one.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsVerifyActiveOrganizationDomainRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationsApi(config);

  const body = {
    // string
    organizationDomainId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies OrganizationsVerifyActiveOrganizationDomainRequest;

  try {
    const data = await api.organizationsVerifyActiveOrganizationDomain(body);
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
| **organizationDomainId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**OrganizationDomainPublic**](OrganizationDomainPublic.md)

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


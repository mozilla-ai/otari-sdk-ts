# OrganizationsApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**organizationsBulkInviteActiveOrganizationMembers**](OrganizationsApi.md#organizationsbulkinviteactiveorganizationmembers) | **POST** /api/v1/organizations/me/member-invitations/bulk | Bulk Invite Active Organization Members |
| [**organizationsCancelActiveOrganizationMemberInvitation**](OrganizationsApi.md#organizationscancelactiveorganizationmemberinvitation) | **DELETE** /api/v1/organizations/me/member-invitations/{invitation_id} | Cancel Active Organization Member Invitation |
| [**organizationsCreateActiveOrganizationDomain**](OrganizationsApi.md#organizationscreateactiveorganizationdomain) | **POST** /api/v1/organizations/me/domains | Create Active Organization Domain |
| [**organizationsCreateOrganization**](OrganizationsApi.md#organizationscreateorganization) | **POST** /api/v1/organizations | Create Organization |
| [**organizationsDeleteActiveOrganization**](OrganizationsApi.md#organizationsdeleteactiveorganization) | **DELETE** /api/v1/organizations/me | Delete Active Organization |
| [**organizationsDeleteActiveOrganizationDomain**](OrganizationsApi.md#organizationsdeleteactiveorganizationdomain) | **DELETE** /api/v1/organizations/me/domains/{organization_domain_id} | Delete Active Organization Domain |
| [**organizationsGetActiveOrganizationContext**](OrganizationsApi.md#organizationsgetactiveorganizationcontext) | **GET** /api/v1/organizations/me | Get Active Organization Context |
| [**organizationsInviteActiveOrganizationMember**](OrganizationsApi.md#organizationsinviteactiveorganizationmember) | **POST** /api/v1/organizations/me/member-invitations | Invite Active Organization Member |
| [**organizationsListActiveOrganizationDomains**](OrganizationsApi.md#organizationslistactiveorganizationdomains) | **GET** /api/v1/organizations/me/domains | List Active Organization Domains |
| [**organizationsListActiveOrganizationMemberInvitations**](OrganizationsApi.md#organizationslistactiveorganizationmemberinvitations) | **GET** /api/v1/organizations/me/member-invitations | List Active Organization Member Invitations |
| [**organizationsListActiveOrganizationMembers**](OrganizationsApi.md#organizationslistactiveorganizationmembers) | **GET** /api/v1/organizations/me/members | List Active Organization Members |
| [**organizationsListCallerOrganizationMemberships**](OrganizationsApi.md#organizationslistcallerorganizationmemberships) | **GET** /api/v1/organizations/me/memberships | List Caller Organization Memberships |
| [**organizationsRemoveActiveOrganizationMember**](OrganizationsApi.md#organizationsremoveactiveorganizationmember) | **DELETE** /api/v1/organizations/me/members/{organization_member_id} | Remove Active Organization Member |
| [**organizationsResendActiveOrganizationMemberInvitation**](OrganizationsApi.md#organizationsresendactiveorganizationmemberinvitation) | **POST** /api/v1/organizations/me/member-invitations/{invitation_id}/resend | Resend Active Organization Member Invitation |
| [**organizationsRestoreActiveOrganizationMember**](OrganizationsApi.md#organizationsrestoreactiveorganizationmember) | **POST** /api/v1/organizations/me/members/{organization_member_id}/restore | Restore Active Organization Member |
| [**organizationsSetPrivateInference**](OrganizationsApi.md#organizationssetprivateinference) | **PUT** /api/v1/organizations/me/private-inference | Set Private Inference |
| [**organizationsSwitchActiveOrganization**](OrganizationsApi.md#organizationsswitchactiveorganization) | **POST** /api/v1/organizations/me/switch | Switch Active Organization |
| [**organizationsUpdateActiveOrganization**](OrganizationsApi.md#organizationsupdateactiveorganization) | **PATCH** /api/v1/organizations/me | Update Active Organization |
| [**organizationsUpdateActiveOrganizationDomain**](OrganizationsApi.md#organizationsupdateactiveorganizationdomain) | **PATCH** /api/v1/organizations/me/domains/{organization_domain_id} | Update Active Organization Domain |
| [**organizationsUpdateActiveOrganizationMember**](OrganizationsApi.md#organizationsupdateactiveorganizationmember) | **PATCH** /api/v1/organizations/me/members/{organization_member_id} | Update Active Organization Member |
| [**organizationsVerifyActiveOrganizationDomain**](OrganizationsApi.md#organizationsverifyactiveorganizationdomain) | **POST** /api/v1/organizations/me/domains/{organization_domain_id}/verify | Verify Active Organization Domain |



## organizationsBulkInviteActiveOrganizationMembers

> BulkInvitationsPublic organizationsBulkInviteActiveOrganizationMembers(bulkInviteOrganizationMembersRequest)

Bulk Invite Active Organization Members

Invite several addresses to the caller\&#39;s active organization at once.  Organization owners and admins only. Every address is offered the same role and the same workspaces. An address that is refused lands in &#x60;&#x60;refused&#x60;&#x60; with its reason rather than failing the request, so the answer is 200 even where every one of them was refused.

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

[**BulkInvitationsPublic**](BulkInvitationsPublic.md)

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


## organizationsCancelActiveOrganizationMemberInvitation

> organizationsCancelActiveOrganizationMemberInvitation(invitationId)

Cancel Active Organization Member Invitation

Cancel an unanswered invitation, within its deadline or past it. Organization owners and admins only.  The link stops working. Nothing is left behind, so the same address can be invited again.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsCancelActiveOrganizationMemberInvitationRequest } from '';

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
  } satisfies OrganizationsCancelActiveOrganizationMemberInvitationRequest;

  try {
    const data = await api.organizationsCancelActiveOrganizationMemberInvitation(body);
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

`void` (Empty response body)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **204** | Successful Response |  -  |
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

> IssuedInvitationPublic organizationsInviteActiveOrganizationMember(inviteOrganizationMemberRequest)

Invite Active Organization Member

Invite an address to the caller\&#39;s active organization. Organization owners and admins only.  Nothing is recorded against the address until it answers: the invitation is the whole record, and the membership is written when the invitee joins (&#x60;&#x60;POST /api/v1/invitations/accept&#x60;&#x60;).  &#x60;&#x60;accept_link&#x60;&#x60; is carried only where this deployment cannot send the link to the invitee, for the caller to hand over themselves. The response says nothing about whether a message arrived, because no sender can.  An address this organization has already invited is refused. Send that invitation again instead.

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

[**IssuedInvitationPublic**](IssuedInvitationPublic.md)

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


## organizationsListActiveOrganizationMemberInvitations

> OrganizationInvitationsPublic organizationsListActiveOrganizationMemberInvitations(skip, limit, workspaceId, email)

List Active Organization Member Invitations

List the unanswered invitations of the caller\&#39;s active organization, oldest first.  Organization owners and admins read every invitation. An owner or admin of a workspace who does not manage the organization may read those to their workspace by passing &#x60;&#x60;workspace_id&#x60;&#x60;: each shows that workspace\&#39;s placement alone, and &#x60;&#x60;resend&#x60;&#x60; refuses them with &#x60;&#x60;organization_admins_only&#x60;&#x60;. An invitation stays listed once its deadline has passed, so an admin can see what lapsed and give it a fresh link.  &#x60;&#x60;resend&#x60;&#x60; answers this caller rather than the organization: the owner-only rule reads the caller\&#39;s role, so one answer does not serve two callers.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsListActiveOrganizationMemberInvitationsRequest } from '';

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
    // string | Only the invitations whose invitee will be in this workspace once they join: those that offer it, and those that offer the organization\'s owner or admin role. (optional)
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // Array<string> | Only the invitations to these addresses. Repeat the parameter for several. (optional)
    email: ...,
  } satisfies OrganizationsListActiveOrganizationMemberInvitationsRequest;

  try {
    const data = await api.organizationsListActiveOrganizationMemberInvitations(body);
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
| **workspaceId** | `string` | Only the invitations whose invitee will be in this workspace once they join: those that offer it, and those that offer the organization\&#39;s owner or admin role. | [Optional] [Defaults to `undefined`] |
| **email** | `Array<string>` | Only the invitations to these addresses. Repeat the parameter for several. | [Optional] |

### Return type

[**OrganizationInvitationsPublic**](OrganizationInvitationsPublic.md)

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


## organizationsListActiveOrganizationMembers

> ActiveOrganizationMembersPublic organizationsListActiveOrganizationMembers(skip, limit, search, ended)

List Active Organization Members

List the members of the caller\&#39;s active organization.  &#x60;&#x60;search&#x60;&#x60; narrows the page and the count together, so a caller offering these members as options can ask for the matches instead of filtering whatever page it happened to fetch.  The views are exclusive: no member is in two of them.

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
    // 'invitation_declined' | 'invitation_revoked' | 'removed_by_admin' | List the memberships that ended this way instead of the current ones. Organization owners and admins only. (optional)
    ended: ended_example,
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
| **ended** | `invitation_declined`, `invitation_revoked`, `removed_by_admin` | List the memberships that ended this way instead of the current ones. Organization owners and admins only. | [Optional] [Defaults to `undefined`] [Enum: invitation_declined, invitation_revoked, removed_by_admin] |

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


## organizationsResendActiveOrganizationMemberInvitation

> IssuedInvitationPublic organizationsResendActiveOrganizationMemberInvitation(invitationId)

Resend Active Organization Member Invitation

Send an invitation again, with a fresh link and a fresh deadline. Organization owners and admins only.  The old link stops working. How many times an invitation may be sent again, and how long the caller waits between sends, are the organization\&#39;s own limits, and the list says which of them stops a resend before the caller asks for one.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsResendActiveOrganizationMemberInvitationRequest } from '';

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
  } satisfies OrganizationsResendActiveOrganizationMemberInvitationRequest;

  try {
    const data = await api.organizationsResendActiveOrganizationMemberInvitation(body);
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

[**IssuedInvitationPublic**](IssuedInvitationPublic.md)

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


## organizationsRestoreActiveOrganizationMember

> ActiveOrganizationMemberPublic organizationsRestoreActiveOrganizationMember(organizationMemberId)

Restore Active Organization Member

Restore a member an owner or admin removed. Organization owners and admins only.  Refused with 409 for an invited membership, whose holder accepts the invitation themselves, and for a membership that anything other than a removal by an owner or admin ended. A membership that has not ended is returned unchanged.

### Example

```ts
import {
  Configuration,
  OrganizationsApi,
} from '';
import type { OrganizationsRestoreActiveOrganizationMemberRequest } from '';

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
  } satisfies OrganizationsRestoreActiveOrganizationMemberRequest;

  try {
    const data = await api.organizationsRestoreActiveOrganizationMember(body);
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

[**ActiveOrganizationMemberPublic**](ActiveOrganizationMemberPublic.md)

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

Change a member\&#39;s role. Organization owners and admins only.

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


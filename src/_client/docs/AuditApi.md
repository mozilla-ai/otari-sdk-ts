# AuditApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**auditExportDeploymentAuditEvents**](AuditApi.md#auditexportdeploymentauditevents) | **GET** /api/v1/admin/audit-events/export | Export Deployment Audit Events |
| [**auditExportOrganizationAuditEvents**](AuditApi.md#auditexportorganizationauditevents) | **GET** /api/v1/organizations/me/audit-events/export | Export Organization Audit Events |
| [**auditListDeploymentAuditEvents**](AuditApi.md#auditlistdeploymentauditevents) | **GET** /api/v1/admin/audit-events | List Deployment Audit Events |
| [**auditListOrganizationAuditEvents**](AuditApi.md#auditlistorganizationauditevents) | **GET** /api/v1/organizations/me/audit-events | List Organization Audit Events |



## auditExportDeploymentAuditEvents

> auditExportDeploymentAuditEvents(organizationId, workspaceId, resourceType, resourceId, actorUserId, since, until, cursor)

Export Deployment Audit Events

Every matching audit event on the deployment as CSV, newest first. The deployment operator only.

### Example

```ts
import {
  Configuration,
  AuditApi,
} from '';
import type { AuditExportDeploymentAuditEventsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new AuditApi(config);

  const body = {
    // string | Only changes in this organization. (optional)
    organizationId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Only changes in this workspace. (optional)
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Only changes to this kind of row, such as \'api_keys\'. (optional)
    resourceType: resourceType_example,
    // string | Only changes to this row. (optional)
    resourceId: resourceId_example,
    // string | Only changes this person made. (optional)
    actorUserId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // Date | Only changes at or after this time. (optional)
    since: 2013-10-20T19:20:30+01:00,
    // Date | Only changes before this time. (optional)
    until: 2013-10-20T19:20:30+01:00,
    // number | The previous page\'s next_cursor. (optional)
    cursor: 56,
  } satisfies AuditExportDeploymentAuditEventsRequest;

  try {
    const data = await api.auditExportDeploymentAuditEvents(body);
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
| **organizationId** | `string` | Only changes in this organization. | [Optional] [Defaults to `undefined`] |
| **workspaceId** | `string` | Only changes in this workspace. | [Optional] [Defaults to `undefined`] |
| **resourceType** | `string` | Only changes to this kind of row, such as \&#39;api_keys\&#39;. | [Optional] [Defaults to `undefined`] |
| **resourceId** | `string` | Only changes to this row. | [Optional] [Defaults to `undefined`] |
| **actorUserId** | `string` | Only changes this person made. | [Optional] [Defaults to `undefined`] |
| **since** | `Date` | Only changes at or after this time. | [Optional] [Defaults to `undefined`] |
| **until** | `Date` | Only changes before this time. | [Optional] [Defaults to `undefined`] |
| **cursor** | `number` | The previous page\&#39;s next_cursor. | [Optional] [Defaults to `undefined`] |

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
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## auditExportOrganizationAuditEvents

> auditExportOrganizationAuditEvents(workspaceId, resourceType, resourceId, actorUserId, since, until, cursor)

Export Organization Audit Events

Every matching audit event in your organization as CSV, newest first. Organization owners and admins only.

### Example

```ts
import {
  Configuration,
  AuditApi,
} from '';
import type { AuditExportOrganizationAuditEventsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new AuditApi(config);

  const body = {
    // string | Only changes in this workspace. (optional)
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Only changes to this kind of row, such as \'api_keys\'. (optional)
    resourceType: resourceType_example,
    // string | Only changes to this row. (optional)
    resourceId: resourceId_example,
    // string | Only changes this person made. (optional)
    actorUserId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // Date | Only changes at or after this time. (optional)
    since: 2013-10-20T19:20:30+01:00,
    // Date | Only changes before this time. (optional)
    until: 2013-10-20T19:20:30+01:00,
    // number | The previous page\'s next_cursor. (optional)
    cursor: 56,
  } satisfies AuditExportOrganizationAuditEventsRequest;

  try {
    const data = await api.auditExportOrganizationAuditEvents(body);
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
| **workspaceId** | `string` | Only changes in this workspace. | [Optional] [Defaults to `undefined`] |
| **resourceType** | `string` | Only changes to this kind of row, such as \&#39;api_keys\&#39;. | [Optional] [Defaults to `undefined`] |
| **resourceId** | `string` | Only changes to this row. | [Optional] [Defaults to `undefined`] |
| **actorUserId** | `string` | Only changes this person made. | [Optional] [Defaults to `undefined`] |
| **since** | `Date` | Only changes at or after this time. | [Optional] [Defaults to `undefined`] |
| **until** | `Date` | Only changes before this time. | [Optional] [Defaults to `undefined`] |
| **cursor** | `number` | The previous page\&#39;s next_cursor. | [Optional] [Defaults to `undefined`] |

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
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## auditListDeploymentAuditEvents

> AuditEventListPublic auditListDeploymentAuditEvents(organizationId, limit, workspaceId, resourceType, resourceId, actorUserId, since, until, cursor)

List Deployment Audit Events

Audit events in every organization, and deployment-wide ones, newest first. The deployment operator only.

### Example

```ts
import {
  Configuration,
  AuditApi,
} from '';
import type { AuditListDeploymentAuditEventsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new AuditApi(config);

  const body = {
    // string | Only changes in this organization. (optional)
    organizationId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // number | Events per page. (optional)
    limit: 56,
    // string | Only changes in this workspace. (optional)
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Only changes to this kind of row, such as \'api_keys\'. (optional)
    resourceType: resourceType_example,
    // string | Only changes to this row. (optional)
    resourceId: resourceId_example,
    // string | Only changes this person made. (optional)
    actorUserId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // Date | Only changes at or after this time. (optional)
    since: 2013-10-20T19:20:30+01:00,
    // Date | Only changes before this time. (optional)
    until: 2013-10-20T19:20:30+01:00,
    // number | The previous page\'s next_cursor. (optional)
    cursor: 56,
  } satisfies AuditListDeploymentAuditEventsRequest;

  try {
    const data = await api.auditListDeploymentAuditEvents(body);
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
| **organizationId** | `string` | Only changes in this organization. | [Optional] [Defaults to `undefined`] |
| **limit** | `number` | Events per page. | [Optional] [Defaults to `100`] |
| **workspaceId** | `string` | Only changes in this workspace. | [Optional] [Defaults to `undefined`] |
| **resourceType** | `string` | Only changes to this kind of row, such as \&#39;api_keys\&#39;. | [Optional] [Defaults to `undefined`] |
| **resourceId** | `string` | Only changes to this row. | [Optional] [Defaults to `undefined`] |
| **actorUserId** | `string` | Only changes this person made. | [Optional] [Defaults to `undefined`] |
| **since** | `Date` | Only changes at or after this time. | [Optional] [Defaults to `undefined`] |
| **until** | `Date` | Only changes before this time. | [Optional] [Defaults to `undefined`] |
| **cursor** | `number` | The previous page\&#39;s next_cursor. | [Optional] [Defaults to `undefined`] |

### Return type

[**AuditEventListPublic**](AuditEventListPublic.md)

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


## auditListOrganizationAuditEvents

> AuditEventListPublic auditListOrganizationAuditEvents(limit, workspaceId, resourceType, resourceId, actorUserId, since, until, cursor)

List Organization Audit Events

Who changed which key, budget, guardrail, member, policy or other audited setting in your organization, newest first. Organization owners and admins only.

### Example

```ts
import {
  Configuration,
  AuditApi,
} from '';
import type { AuditListOrganizationAuditEventsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new AuditApi(config);

  const body = {
    // number | Events per page. (optional)
    limit: 56,
    // string | Only changes in this workspace. (optional)
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Only changes to this kind of row, such as \'api_keys\'. (optional)
    resourceType: resourceType_example,
    // string | Only changes to this row. (optional)
    resourceId: resourceId_example,
    // string | Only changes this person made. (optional)
    actorUserId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // Date | Only changes at or after this time. (optional)
    since: 2013-10-20T19:20:30+01:00,
    // Date | Only changes before this time. (optional)
    until: 2013-10-20T19:20:30+01:00,
    // number | The previous page\'s next_cursor. (optional)
    cursor: 56,
  } satisfies AuditListOrganizationAuditEventsRequest;

  try {
    const data = await api.auditListOrganizationAuditEvents(body);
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
| **limit** | `number` | Events per page. | [Optional] [Defaults to `100`] |
| **workspaceId** | `string` | Only changes in this workspace. | [Optional] [Defaults to `undefined`] |
| **resourceType** | `string` | Only changes to this kind of row, such as \&#39;api_keys\&#39;. | [Optional] [Defaults to `undefined`] |
| **resourceId** | `string` | Only changes to this row. | [Optional] [Defaults to `undefined`] |
| **actorUserId** | `string` | Only changes this person made. | [Optional] [Defaults to `undefined`] |
| **since** | `Date` | Only changes at or after this time. | [Optional] [Defaults to `undefined`] |
| **until** | `Date` | Only changes before this time. | [Optional] [Defaults to `undefined`] |
| **cursor** | `number` | The previous page\&#39;s next_cursor. | [Optional] [Defaults to `undefined`] |

### Return type

[**AuditEventListPublic**](AuditEventListPublic.md)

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


# OrganizationGuardrailsApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**organizationGuardrailsCreateOrganizationGuardrail**](OrganizationGuardrailsApi.md#organizationguardrailscreateorganizationguardrail) | **POST** /api/v1/organizations/me/guardrails | Create Organization Guardrail |
| [**organizationGuardrailsDeleteOrganizationGuardrail**](OrganizationGuardrailsApi.md#organizationguardrailsdeleteorganizationguardrail) | **DELETE** /api/v1/organizations/me/guardrails/{guardrail_id} | Delete Organization Guardrail |
| [**organizationGuardrailsListOrganizationGuardrails**](OrganizationGuardrailsApi.md#organizationguardrailslistorganizationguardrails) | **GET** /api/v1/organizations/me/guardrails | List Organization Guardrails |
| [**organizationGuardrailsTestOrganizationGuardrail**](OrganizationGuardrailsApi.md#organizationguardrailstestorganizationguardrail) | **POST** /api/v1/organizations/me/guardrails/{guardrail_id}/test | Test Organization Guardrail |
| [**organizationGuardrailsUpdateOrganizationGuardrail**](OrganizationGuardrailsApi.md#organizationguardrailsupdateorganizationguardrail) | **PATCH** /api/v1/organizations/me/guardrails/{guardrail_id} | Update Organization Guardrail |



## organizationGuardrailsCreateOrganizationGuardrail

> OrganizationGuardrailPublic organizationGuardrailsCreateOrganizationGuardrail(organizationGuardrailCreate)

Create Organization Guardrail

Mandate a guardrail across the organization. Organization owners and admins only.  The guardrail runs on every request from the workspaces it is scoped to, in addition to whatever the caller asked for, with the stricter of the two settings applying to a profile both name. Set &#x60;&#x60;applies_to_all_workspaces&#x60;&#x60; for it to cover workspaces created later; otherwise a new workspace inherits nothing and the entry runs only in the workspaces &#x60;&#x60;workspace_ids&#x60;&#x60; lists.  An entry with no &#x60;&#x60;url&#x60;&#x60; of its own goes to the deployment\&#39;s guardrails service, and may send it only the &#x60;&#x60;validate_kwargs&#x60;&#x60; its catalog declares for the profile, never &#x60;&#x60;model_id&#x60;&#x60; or &#x60;&#x60;system_prompt&#x60;&#x60;: anything else is a 400.

### Example

```ts
import {
  Configuration,
  OrganizationGuardrailsApi,
} from '';
import type { OrganizationGuardrailsCreateOrganizationGuardrailRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationGuardrailsApi(config);

  const body = {
    // OrganizationGuardrailCreate
    organizationGuardrailCreate: ...,
  } satisfies OrganizationGuardrailsCreateOrganizationGuardrailRequest;

  try {
    const data = await api.organizationGuardrailsCreateOrganizationGuardrail(body);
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
| **organizationGuardrailCreate** | [OrganizationGuardrailCreate](OrganizationGuardrailCreate.md) |  | |

### Return type

[**OrganizationGuardrailPublic**](OrganizationGuardrailPublic.md)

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


## organizationGuardrailsDeleteOrganizationGuardrail

> Message organizationGuardrailsDeleteOrganizationGuardrail(guardrailId)

Delete Organization Guardrail

Stop mandating a guardrail, discarding its credential and scope.  Organization owners and admins only. Use &#x60;&#x60;enabled: false&#x60;&#x60; instead to stop it everywhere while keeping both.

### Example

```ts
import {
  Configuration,
  OrganizationGuardrailsApi,
} from '';
import type { OrganizationGuardrailsDeleteOrganizationGuardrailRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationGuardrailsApi(config);

  const body = {
    // string
    guardrailId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies OrganizationGuardrailsDeleteOrganizationGuardrailRequest;

  try {
    const data = await api.organizationGuardrailsDeleteOrganizationGuardrail(body);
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
| **guardrailId** | `string` |  | [Defaults to `undefined`] |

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


## organizationGuardrailsListOrganizationGuardrails

> OrganizationGuardrailsPublic organizationGuardrailsListOrganizationGuardrails(skip, limit)

List Organization Guardrails

List the guardrails the caller\&#39;s organization mandates.  Organization owners and admins only, unlike the pricing overrides next door that any member may read: these rows name the endpoints this gateway connects to and say which of them carry a credential. A credential is never returned, only whether one is set.

### Example

```ts
import {
  Configuration,
  OrganizationGuardrailsApi,
} from '';
import type { OrganizationGuardrailsListOrganizationGuardrailsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationGuardrailsApi(config);

  const body = {
    // number | Number of records to skip (optional)
    skip: 56,
    // number | Maximum number of records to return (optional)
    limit: 56,
  } satisfies OrganizationGuardrailsListOrganizationGuardrailsRequest;

  try {
    const data = await api.organizationGuardrailsListOrganizationGuardrails(body);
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

[**OrganizationGuardrailsPublic**](OrganizationGuardrailsPublic.md)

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


## organizationGuardrailsTestOrganizationGuardrail

> OrganizationGuardrailTestResult organizationGuardrailsTestOrganizationGuardrail(guardrailId, organizationGuardrailTest)

Test Organization Guardrail

Post some text to the guardrails service a mandate names and return its verdict.  Organization owners and admins only. Uses the mandate\&#39;s own endpoint and credential, or the deployment\&#39;s guardrails URL when it names none, and faces the same safety check a request does. Nothing is stored. &#x60;&#x60;validate_kwargs&#x60;&#x60; replaces the stored arguments for this call, a &#x60;&#x60;***&#x60;&#x60; in it keeps the value stored under that name, and omitting it sends the stored arguments.  A mandate that runs a configured guardrail answers 409: test that guardrail through &#x60;&#x60;/api/v1/organizations/me/guardrail-definitions&#x60;&#x60;. So does one with nowhere to send the check. A service that cannot be reached, or answers something malformed, answers 502, and the reason is in the gateway\&#39;s log only.

### Example

```ts
import {
  Configuration,
  OrganizationGuardrailsApi,
} from '';
import type { OrganizationGuardrailsTestOrganizationGuardrailRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationGuardrailsApi(config);

  const body = {
    // string
    guardrailId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // OrganizationGuardrailTest
    organizationGuardrailTest: ...,
  } satisfies OrganizationGuardrailsTestOrganizationGuardrailRequest;

  try {
    const data = await api.organizationGuardrailsTestOrganizationGuardrail(body);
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
| **guardrailId** | `string` |  | [Defaults to `undefined`] |
| **organizationGuardrailTest** | [OrganizationGuardrailTest](OrganizationGuardrailTest.md) |  | |

### Return type

[**OrganizationGuardrailTestResult**](OrganizationGuardrailTestResult.md)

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


## organizationGuardrailsUpdateOrganizationGuardrail

> OrganizationGuardrailPublic organizationGuardrailsUpdateOrganizationGuardrail(guardrailId, organizationGuardrailUpdate)

Update Organization Guardrail

Change a guardrail\&#39;s profile, endpoint, credential, modes, or scope.  Organization owners and admins only. Omitted fields are left as they are; &#x60;&#x60;workspace_ids&#x60;&#x60; replaces the scope whole when sent, and &#x60;&#x60;url&#x60;&#x60; and &#x60;&#x60;credential&#x60;&#x60; are cleared by sending an empty string rather than null. An entry left with no &#x60;&#x60;url&#x60;&#x60; of its own is held to the deployment guardrails service\&#39;s catalog, as on a create. A change that sends the checks somewhere else (another &#x60;&#x60;url&#x60;&#x60;, a new path included, a definition, or the deployment\&#39;s guardrails URL) must send &#x60;&#x60;credential&#x60;&#x60; and any secret &#x60;&#x60;validate_kwargs&#x60;&#x60; again, or clear them, while any are stored: otherwise it is a 400. A change of &#x60;&#x60;profile&#x60;&#x60;, or of anything in &#x60;&#x60;validate_kwargs&#x60;&#x60; beside a &#x60;&#x60;***&#x60;&#x60; but a top-level number or switch, must send the secret &#x60;&#x60;validate_kwargs&#x60;&#x60; again; the credential may stay. While the stored arguments cannot be decrypted, a move or a &#x60;&#x60;profile&#x60;&#x60; change is a 400: they would go with it, and nothing overwrites them.

### Example

```ts
import {
  Configuration,
  OrganizationGuardrailsApi,
} from '';
import type { OrganizationGuardrailsUpdateOrganizationGuardrailRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationGuardrailsApi(config);

  const body = {
    // string
    guardrailId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // OrganizationGuardrailUpdate
    organizationGuardrailUpdate: ...,
  } satisfies OrganizationGuardrailsUpdateOrganizationGuardrailRequest;

  try {
    const data = await api.organizationGuardrailsUpdateOrganizationGuardrail(body);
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
| **guardrailId** | `string` |  | [Defaults to `undefined`] |
| **organizationGuardrailUpdate** | [OrganizationGuardrailUpdate](OrganizationGuardrailUpdate.md) |  | |

### Return type

[**OrganizationGuardrailPublic**](OrganizationGuardrailPublic.md)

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


# OrganizationProviderFiltersApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**organizationProviderFiltersGetOrganizationProviderFilters**](OrganizationProviderFiltersApi.md#organizationproviderfiltersgetorganizationproviderfilters) | **GET** /api/v1/organizations/me/provider-filters | Get Organization Provider Filters |
| [**organizationProviderFiltersSetOrganizationProviderFilters**](OrganizationProviderFiltersApi.md#organizationproviderfilterssetorganizationproviderfilters) | **PUT** /api/v1/organizations/me/provider-filters | Set Organization Provider Filters |



## organizationProviderFiltersGetOrganizationProviderFilters

> OrganizationProviderFiltersPublic organizationProviderFiltersGetOrganizationProviderFilters()

Get Organization Provider Filters

The provider and model maker filters the caller\&#39;s organization applies to every workspace.  Organization owners and admins only.

### Example

```ts
import {
  Configuration,
  OrganizationProviderFiltersApi,
} from '';
import type { OrganizationProviderFiltersGetOrganizationProviderFiltersRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationProviderFiltersApi(config);

  try {
    const data = await api.organizationProviderFiltersGetOrganizationProviderFilters();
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

[**OrganizationProviderFiltersPublic**](OrganizationProviderFiltersPublic.md)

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


## organizationProviderFiltersSetOrganizationProviderFilters

> OrganizationProviderFiltersPublic organizationProviderFiltersSetOrganizationProviderFilters(organizationProviderFiltersRequest)

Set Organization Provider Filters

Allow or block providers and model makers across every workspace in the caller\&#39;s organization.  Organization owners and admins only. Lists are trimmed, lowercased and deduplicated, and a hosted region-pinned name is stored as its provider. Omitted fields keep their stored list; an empty list or null clears one. A provider or model maker may not be both allowed and blocked.

### Example

```ts
import {
  Configuration,
  OrganizationProviderFiltersApi,
} from '';
import type { OrganizationProviderFiltersSetOrganizationProviderFiltersRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new OrganizationProviderFiltersApi(config);

  const body = {
    // OrganizationProviderFiltersRequest
    organizationProviderFiltersRequest: ...,
  } satisfies OrganizationProviderFiltersSetOrganizationProviderFiltersRequest;

  try {
    const data = await api.organizationProviderFiltersSetOrganizationProviderFilters(body);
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
| **organizationProviderFiltersRequest** | [OrganizationProviderFiltersRequest](OrganizationProviderFiltersRequest.md) |  | |

### Return type

[**OrganizationProviderFiltersPublic**](OrganizationProviderFiltersPublic.md)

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


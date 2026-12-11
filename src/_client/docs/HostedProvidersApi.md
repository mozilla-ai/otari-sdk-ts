# HostedProvidersApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**hostedProvidersAddHostedModel**](HostedProvidersApi.md#hostedprovidersaddhostedmodel) | **POST** /api/v1/hosted-providers/{provider}/models | Add Hosted Model |
| [**hostedProvidersAddHostedProviderRegion**](HostedProvidersApi.md#hostedprovidersaddhostedproviderregion) | **POST** /api/v1/hosted-providers/{provider}/regions | Add Hosted Provider Region |
| [**hostedProvidersApplyDeploymentProviderMigration**](HostedProvidersApi.md#hostedprovidersapplydeploymentprovidermigration) | **POST** /api/v1/hosted-providers/migration | Apply Deployment Provider Migration |
| [**hostedProvidersCreateHostedProvider**](HostedProvidersApi.md#hostedproviderscreatehostedprovider) | **POST** /api/v1/hosted-providers | Create Hosted Provider |
| [**hostedProvidersDeleteHostedProvider**](HostedProvidersApi.md#hostedprovidersdeletehostedprovider) | **DELETE** /api/v1/hosted-providers/{provider} | Delete Hosted Provider |
| [**hostedProvidersDiscardDeploymentProvider**](HostedProvidersApi.md#hostedprovidersdiscarddeploymentprovider) | **DELETE** /api/v1/hosted-providers/migration/{instance} | Discard Deployment Provider |
| [**hostedProvidersListAvailableModels**](HostedProvidersApi.md#hostedproviderslistavailablemodels) | **GET** /api/v1/hosted-providers/{provider}/available-models | List Available Models |
| [**hostedProvidersListHostedModels**](HostedProvidersApi.md#hostedproviderslisthostedmodels) | **GET** /api/v1/hosted-providers/{provider}/models | List Hosted Models |
| [**hostedProvidersListHostedProviders**](HostedProvidersApi.md#hostedproviderslisthostedproviders) | **GET** /api/v1/hosted-providers | List Hosted Providers |
| [**hostedProvidersPreviewCatalogUpdate**](HostedProvidersApi.md#hostedproviderspreviewcatalogupdate) | **POST** /api/v1/hosted-providers/catalog-update/preview | Preview Catalog Update |
| [**hostedProvidersPreviewDeploymentProviderMigration**](HostedProvidersApi.md#hostedproviderspreviewdeploymentprovidermigration) | **GET** /api/v1/hosted-providers/migration | Preview Deployment Provider Migration |
| [**hostedProvidersReencryptHostedProviders**](HostedProvidersApi.md#hostedprovidersreencrypthostedproviders) | **POST** /api/v1/hosted-providers/reencrypt | Reencrypt Hosted Providers |
| [**hostedProvidersRefreshHostedModels**](HostedProvidersApi.md#hostedprovidersrefreshhostedmodels) | **POST** /api/v1/hosted-providers/{provider}/models/refresh | Refresh Hosted Models |
| [**hostedProvidersRemoveDelistedHostedModels**](HostedProvidersApi.md#hostedprovidersremovedelistedhostedmodels) | **POST** /api/v1/hosted-providers/{provider}/models/remove-delisted | Remove Delisted Hosted Models |
| [**hostedProvidersRemoveHostedModel**](HostedProvidersApi.md#hostedprovidersremovehostedmodel) | **DELETE** /api/v1/hosted-providers/{provider}/models/{model_id} | Remove Hosted Model |
| [**hostedProvidersRemoveHostedProviderRegion**](HostedProvidersApi.md#hostedprovidersremovehostedproviderregion) | **DELETE** /api/v1/hosted-providers/{provider}/regions/{slug} | Remove Hosted Provider Region |
| [**hostedProvidersResetHostedModelPrices**](HostedProvidersApi.md#hostedprovidersresethostedmodelprices) | **POST** /api/v1/hosted-providers/{provider}/models/reset-prices | Reset Hosted Model Prices |
| [**hostedProvidersSwitchHostedVendorModels**](HostedProvidersApi.md#hostedprovidersswitchhostedvendormodels) | **POST** /api/v1/hosted-providers/{provider}/models/switch | Switch Hosted Vendor Models |
| [**hostedProvidersTestHostedProvider**](HostedProvidersApi.md#hostedproviderstesthostedprovider) | **POST** /api/v1/hosted-providers/test | Test Hosted Provider |
| [**hostedProvidersUpdateCatalog**](HostedProvidersApi.md#hostedprovidersupdatecatalog) | **POST** /api/v1/hosted-providers/catalog-update | Update Catalog |
| [**hostedProvidersUpdateHostedModel**](HostedProvidersApi.md#hostedprovidersupdatehostedmodel) | **PATCH** /api/v1/hosted-providers/{provider}/models/{model_id} | Update Hosted Model |
| [**hostedProvidersUpdateHostedProvider**](HostedProvidersApi.md#hostedprovidersupdatehostedprovider) | **PATCH** /api/v1/hosted-providers/{provider} | Update Hosted Provider |
| [**hostedProvidersUpdateHostedProviderRegion**](HostedProvidersApi.md#hostedprovidersupdatehostedproviderregion) | **PATCH** /api/v1/hosted-providers/{provider}/regions/{slug} | Update Hosted Provider Region |
| [**hostedProvidersUpdateHostedVendor**](HostedProvidersApi.md#hostedprovidersupdatehostedvendor) | **PATCH** /api/v1/hosted-providers/{provider}/vendors | Update Hosted Vendor |



## hostedProvidersAddHostedModel

> HostedModelPublic hostedProvidersAddHostedModel(provider, hostedModelCreateRequest)

Add Hosted Model

Offer a model on a provider, optionally at a custom price.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersAddHostedModelRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  const body = {
    // string
    provider: provider_example,
    // HostedModelCreateRequest
    hostedModelCreateRequest: ...,
  } satisfies HostedProvidersAddHostedModelRequest;

  try {
    const data = await api.hostedProvidersAddHostedModel(body);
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
| **provider** | `string` |  | [Defaults to `undefined`] |
| **hostedModelCreateRequest** | [HostedModelCreateRequest](HostedModelCreateRequest.md) |  | |

### Return type

[**HostedModelPublic**](HostedModelPublic.md)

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


## hostedProvidersAddHostedProviderRegion

> HostedProviderPublic hostedProvidersAddHostedProviderRegion(provider, hostedProviderRegionCreateRequest)

Add Hosted Provider Region

Add a region the provider serves from, after its others, and answer the provider.  The first region added keeps the provider\&#39;s own connection as a region ahead of it, so what was served keeps being served. A request to the provider is served by the first enabled region whose countries admit it, and &#x60;&#x60;&lt;provider&gt;@&lt;slug&gt;:&lt;model&gt;&#x60;&#x60; pins one. A provider defined in configuration answers 409.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersAddHostedProviderRegionRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  const body = {
    // string
    provider: provider_example,
    // HostedProviderRegionCreateRequest
    hostedProviderRegionCreateRequest: ...,
  } satisfies HostedProvidersAddHostedProviderRegionRequest;

  try {
    const data = await api.hostedProvidersAddHostedProviderRegion(body);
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
| **provider** | `string` |  | [Defaults to `undefined`] |
| **hostedProviderRegionCreateRequest** | [HostedProviderRegionCreateRequest](HostedProviderRegionCreateRequest.md) |  | |

### Return type

[**HostedProviderPublic**](HostedProviderPublic.md)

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


## hostedProvidersApplyDeploymentProviderMigration

> DeploymentProviderMigrationPublic hostedProvidersApplyDeploymentProviderMigration(deploymentProviderMigrationRequest)

Apply Deployment Provider Migration

Move the deployment providers the retired dashboard page stored onto hosted providers of the same name.  Each is created as a hosted provider that serves models not on its roster, offering what it lists as a create does, and the deployment provider is removed. One that cannot move is reported and left in place. &#x60;&#x60;rows&#x60;&#x60; limits the move to the rows of the preview the caller reviewed, at the versions it was shown them.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersApplyDeploymentProviderMigrationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  const body = {
    // DeploymentProviderMigrationRequest (optional)
    deploymentProviderMigrationRequest: ...,
  } satisfies HostedProvidersApplyDeploymentProviderMigrationRequest;

  try {
    const data = await api.hostedProvidersApplyDeploymentProviderMigration(body);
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
| **deploymentProviderMigrationRequest** | [DeploymentProviderMigrationRequest](DeploymentProviderMigrationRequest.md) |  | [Optional] |

### Return type

[**DeploymentProviderMigrationPublic**](DeploymentProviderMigrationPublic.md)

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


## hostedProvidersCreateHostedProvider

> HostedProviderPublic hostedProvidersCreateHostedProvider(hostedProviderCreateRequest)

Create Hosted Provider

Configure a provider with the key this deployment will serve it on.  Everything the provider lists on that key is offered at once; a provider that will not say yields a provider with no models, not an error. A provider the configuration defines may be created too, and the stored one then serves instead.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersCreateHostedProviderRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  const body = {
    // HostedProviderCreateRequest
    hostedProviderCreateRequest: ...,
  } satisfies HostedProvidersCreateHostedProviderRequest;

  try {
    const data = await api.hostedProvidersCreateHostedProvider(body);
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
| **hostedProviderCreateRequest** | [HostedProviderCreateRequest](HostedProviderCreateRequest.md) |  | |

### Return type

[**HostedProviderPublic**](HostedProviderPublic.md)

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


## hostedProvidersDeleteHostedProvider

> Message hostedProvidersDeleteHostedProvider(provider)

Delete Hosted Provider

Remove a provider and its roster, leaving the runtime with no hosted path for it.  A provider defined in configuration answers 409. A stored provider that overrides a configured one keeps the roster, which the configured one serves again.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersDeleteHostedProviderRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  const body = {
    // string
    provider: provider_example,
  } satisfies HostedProvidersDeleteHostedProviderRequest;

  try {
    const data = await api.hostedProvidersDeleteHostedProvider(body);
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
| **provider** | `string` |  | [Defaults to `undefined`] |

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


## hostedProvidersDiscardDeploymentProvider

> hostedProvidersDiscardDeploymentProvider(instance)

Discard Deployment Provider

Remove a deployment provider the move could not take, which serves nothing.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersDiscardDeploymentProviderRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  const body = {
    // string
    instance: instance_example,
  } satisfies HostedProvidersDiscardDeploymentProviderRequest;

  try {
    const data = await api.hostedProvidersDiscardDeploymentProvider(body);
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
| **instance** | `string` |  | [Defaults to `undefined`] |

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


## hostedProvidersListAvailableModels

> HostedAvailableModelsPublic hostedProvidersListAvailableModels(provider)

List Available Models

Ask the provider what it serves on its credential.  Dials the upstream on every call rather than caching: the caller is the admin form\&#39;s model picker, opened rarely and entitled to a current answer. Failure comes back in the body, so the picker can fall back to a text box.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersListAvailableModelsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  const body = {
    // string
    provider: provider_example,
  } satisfies HostedProvidersListAvailableModelsRequest;

  try {
    const data = await api.hostedProvidersListAvailableModels(body);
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
| **provider** | `string` |  | [Defaults to `undefined`] |

### Return type

[**HostedAvailableModelsPublic**](HostedAvailableModelsPublic.md)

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


## hostedProvidersListHostedModels

> HostedModelsPublic hostedProvidersListHostedModels(provider, skip, limit, type, search, enabled, vendor, delisted)

List Hosted Models

List the models offered on one provider, with the price each currently serves at.  &#x60;&#x60;search&#x60;&#x60; matches a model\&#39;s name or its vendor. &#x60;&#x60;vendors&#x60;&#x60; counts each vendor\&#39;s models across the whole provider, whatever the list was narrowed to, with the vendor\&#39;s own switch.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersListHostedModelsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  const body = {
    // string
    provider: provider_example,
    // number (optional)
    skip: 56,
    // number (optional)
    limit: 56,
    // 'chat' | 'embedding' | 'image' | 'speech' | 'transcription' | 'rerank' | 'moderation' | 'video' | 'decision' | 'realtime' | 'other' | 'unknown' | Only models of this kind; `unknown` for those no source names a kind for (optional)
    type: type_example,
    // string | Only models whose name contains this text, case-insensitively (optional)
    search: search_example,
    // boolean | Only models served (`true`) or only models withheld (`false`), a model of a vendor switched off counting as withheld (optional)
    enabled: true,
    // string | Only models made by this vendor, `Other` for those nothing names one for (optional)
    vendor: vendor_example,
    // boolean | Only models the provider no longer lists (`true`) or only models it still lists (`false`) (optional)
    delisted: true,
  } satisfies HostedProvidersListHostedModelsRequest;

  try {
    const data = await api.hostedProvidersListHostedModels(body);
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
| **provider** | `string` |  | [Defaults to `undefined`] |
| **skip** | `number` |  | [Optional] [Defaults to `0`] |
| **limit** | `number` |  | [Optional] [Defaults to `500`] |
| **type** | `chat`, `embedding`, `image`, `speech`, `transcription`, `rerank`, `moderation`, `video`, `decision`, `realtime`, `other`, `unknown` | Only models of this kind; &#x60;unknown&#x60; for those no source names a kind for | [Optional] [Defaults to `undefined`] [Enum: chat, embedding, image, speech, transcription, rerank, moderation, video, decision, realtime, other, unknown] |
| **search** | `string` | Only models whose name contains this text, case-insensitively | [Optional] [Defaults to `undefined`] |
| **enabled** | `boolean` | Only models served (&#x60;true&#x60;) or only models withheld (&#x60;false&#x60;), a model of a vendor switched off counting as withheld | [Optional] [Defaults to `undefined`] |
| **vendor** | `string` | Only models made by this vendor, &#x60;Other&#x60; for those nothing names one for | [Optional] [Defaults to `undefined`] |
| **delisted** | `boolean` | Only models the provider no longer lists (&#x60;true&#x60;) or only models it still lists (&#x60;false&#x60;) | [Optional] [Defaults to `undefined`] |

### Return type

[**HostedModelsPublic**](HostedModelsPublic.md)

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


## hostedProvidersListHostedProviders

> HostedProvidersPublic hostedProvidersListHostedProviders(skip, limit)

List Hosted Providers

List the providers this deployment serves hosted inference on.  Stored providers and those defined in the configuration\&#39;s &#x60;&#x60;hosted_providers:&#x60;&#x60; block alike, each marked with its &#x60;&#x60;source&#x60;&#x60;.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersListHostedProvidersRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  const body = {
    // number (optional)
    skip: 56,
    // number (optional)
    limit: 56,
  } satisfies HostedProvidersListHostedProvidersRequest;

  try {
    const data = await api.hostedProvidersListHostedProviders(body);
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
| **skip** | `number` |  | [Optional] [Defaults to `0`] |
| **limit** | `number` |  | [Optional] [Defaults to `100`] |

### Return type

[**HostedProvidersPublic**](HostedProvidersPublic.md)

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


## hostedProvidersPreviewCatalogUpdate

> HostedCatalogUpdatePreviewPublic hostedProvidersPreviewCatalogUpdate(hostedCatalogUpdatePreviewRequest)

Preview Catalog Update

What updating the catalog would do: the models.dev price changes, then what each provider newly lists.  A POST, because it holds the fetched prices as pending for the apply to name by their &#x60;&#x60;digest&#x60;&#x60;; nothing else is written. It dials every enabled provider. A price fetch that fails is reported in &#x60;&#x60;price_error&#x60;&#x60; and the model lists are still previewed. With &#x60;&#x60;cleanup&#x60;&#x60;, it also previews which prices of models no provider serves would be removed.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersPreviewCatalogUpdateRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  const body = {
    // HostedCatalogUpdatePreviewRequest
    hostedCatalogUpdatePreviewRequest: ...,
  } satisfies HostedProvidersPreviewCatalogUpdateRequest;

  try {
    const data = await api.hostedProvidersPreviewCatalogUpdate(body);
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
| **hostedCatalogUpdatePreviewRequest** | [HostedCatalogUpdatePreviewRequest](HostedCatalogUpdatePreviewRequest.md) |  | |

### Return type

[**HostedCatalogUpdatePreviewPublic**](HostedCatalogUpdatePreviewPublic.md)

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


## hostedProvidersPreviewDeploymentProviderMigration

> DeploymentProviderMigrationPublic hostedProvidersPreviewDeploymentProviderMigration()

Preview Deployment Provider Migration

What moving the deployment providers the retired dashboard page stored onto hosted providers would do.  The gateway moves them at startup, so this lists the ones it could not move, each with the reason. Writes nothing and dials nothing.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersPreviewDeploymentProviderMigrationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  try {
    const data = await api.hostedProvidersPreviewDeploymentProviderMigration();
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

[**DeploymentProviderMigrationPublic**](DeploymentProviderMigrationPublic.md)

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


## hostedProvidersReencryptHostedProviders

> HostedProvidersReencryptPublic hostedProvidersReencryptHostedProviders()

Reencrypt Hosted Providers

Re-encrypt every stored key and set of client arguments with the primary &#x60;&#x60;OTARI_SECRET_KEY&#x60;&#x60;.  Part of the &#x60;&#x60;OTARI_SECRET_KEY&#x60;&#x60; rotation procedure; run it alongside &#x60;&#x60;POST /api/v1/search-tools/reencrypt&#x60;&#x60; and &#x60;&#x60;POST /api/v1/organization-provider-keys/reencrypt&#x60;&#x60;. A provider no configured key reads is left as it is, to be re-entered.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersReencryptHostedProvidersRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  try {
    const data = await api.hostedProvidersReencryptHostedProviders();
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

[**HostedProvidersReencryptPublic**](HostedProvidersReencryptPublic.md)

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


## hostedProvidersRefreshHostedModels

> HostedModelsRefreshPublic hostedProvidersRefreshHostedModels(provider)

Refresh Hosted Models

Ask the provider again and offer whatever is newly listed.  Nothing already offered is removed. A model the provider no longer lists is flagged as delisted, and switched off when three listings in a row lack it. When the provider lists it again the flag clears, and a model switched off for that reason is served again. New models follow the offer rule, seeded with the community default price and off when nothing prices them. A seeded price nobody changed moves with the default. An offered model whose stored price has since been deleted is seeded again, or switched off where the default does not price it, even one an operator switched on: a refresh never switches a model on.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersRefreshHostedModelsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  const body = {
    // string
    provider: provider_example,
  } satisfies HostedProvidersRefreshHostedModelsRequest;

  try {
    const data = await api.hostedProvidersRefreshHostedModels(body);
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
| **provider** | `string` |  | [Defaults to `undefined`] |

### Return type

[**HostedModelsRefreshPublic**](HostedModelsRefreshPublic.md)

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


## hostedProvidersRemoveDelistedHostedModels

> HostedDelistedRemovePublic hostedProvidersRemoveDelistedHostedModels(provider, hostedDelistedRemoveRequest)

Remove Delisted Hosted Models

Stop offering every model the provider no longer lists, of one vendor or of all.  A model counts once a refresh found the provider\&#39;s listing without it. Pricing history stays, so a model offered again later is priced as it was.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersRemoveDelistedHostedModelsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  const body = {
    // string
    provider: provider_example,
    // HostedDelistedRemoveRequest
    hostedDelistedRemoveRequest: ...,
  } satisfies HostedProvidersRemoveDelistedHostedModelsRequest;

  try {
    const data = await api.hostedProvidersRemoveDelistedHostedModels(body);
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
| **provider** | `string` |  | [Defaults to `undefined`] |
| **hostedDelistedRemoveRequest** | [HostedDelistedRemoveRequest](HostedDelistedRemoveRequest.md) |  | |

### Return type

[**HostedDelistedRemovePublic**](HostedDelistedRemovePublic.md)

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


## hostedProvidersRemoveHostedModel

> Message hostedProvidersRemoveHostedModel(provider, modelId)

Remove Hosted Model

Stop offering a model on a provider. Its pricing history stays.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersRemoveHostedModelRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  const body = {
    // string
    provider: provider_example,
    // string
    modelId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies HostedProvidersRemoveHostedModelRequest;

  try {
    const data = await api.hostedProvidersRemoveHostedModel(body);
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
| **provider** | `string` |  | [Defaults to `undefined`] |
| **modelId** | `string` |  | [Defaults to `undefined`] |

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


## hostedProvidersRemoveHostedProviderRegion

> HostedProviderPublic hostedProvidersRemoveHostedProviderRegion(provider, slug)

Remove Hosted Provider Region

Remove one region, and answer the provider.  Removing the last region leaves the provider serving from its own connection.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersRemoveHostedProviderRegionRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  const body = {
    // string
    provider: provider_example,
    // string
    slug: slug_example,
  } satisfies HostedProvidersRemoveHostedProviderRegionRequest;

  try {
    const data = await api.hostedProvidersRemoveHostedProviderRegion(body);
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
| **provider** | `string` |  | [Defaults to `undefined`] |
| **slug** | `string` |  | [Defaults to `undefined`] |

### Return type

[**HostedProviderPublic**](HostedProviderPublic.md)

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


## hostedProvidersResetHostedModelPrices

> HostedPriceResetPublic hostedProvidersResetHostedModelPrices(provider, hostedPriceResetRequest)

Reset Hosted Model Prices

Put models priced by an operator back on the default price, or preview it with &#x60;&#x60;dry_run&#x60;&#x60;.  The default is models.dev\&#39;s price, or the one the provider\&#39;s own listing names. A model the default does not price keeps its price. Requests already billed keep the cost they were billed at.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersResetHostedModelPricesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  const body = {
    // string
    provider: provider_example,
    // HostedPriceResetRequest
    hostedPriceResetRequest: ...,
  } satisfies HostedProvidersResetHostedModelPricesRequest;

  try {
    const data = await api.hostedProvidersResetHostedModelPrices(body);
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
| **provider** | `string` |  | [Defaults to `undefined`] |
| **hostedPriceResetRequest** | [HostedPriceResetRequest](HostedPriceResetRequest.md) |  | |

### Return type

[**HostedPriceResetPublic**](HostedPriceResetPublic.md)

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


## hostedProvidersSwitchHostedVendorModels

> HostedVendorModelsSwitchPublic hostedProvidersSwitchHostedVendorModels(provider, hostedVendorModelsSwitchRequest)

Switch Hosted Vendor Models

Switch every model of one vendor on or off at once.  Switching on serves only the models that have a price and that the provider neither refused nor delisted; the rest stay off and are counted as skipped. &#x60;&#x60;only_unpriced&#x60;&#x60; with switching off withholds only the models served without a price.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersSwitchHostedVendorModelsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  const body = {
    // string
    provider: provider_example,
    // HostedVendorModelsSwitchRequest
    hostedVendorModelsSwitchRequest: ...,
  } satisfies HostedProvidersSwitchHostedVendorModelsRequest;

  try {
    const data = await api.hostedProvidersSwitchHostedVendorModels(body);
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
| **provider** | `string` |  | [Defaults to `undefined`] |
| **hostedVendorModelsSwitchRequest** | [HostedVendorModelsSwitchRequest](HostedVendorModelsSwitchRequest.md) |  | |

### Return type

[**HostedVendorModelsSwitchPublic**](HostedVendorModelsSwitchPublic.md)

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


## hostedProvidersTestHostedProvider

> HostedProviderTestPublic hostedProvidersTestHostedProvider(hostedProviderTestRequest)

Test Hosted Provider

Ask a provider what it lists on the given credentials, storing nothing.  Backs the form\&#39;s \&quot;Test connection\&quot;. With &#x60;&#x60;name&#x60;&#x60; naming a stored provider, a field left out is read from it, so an edit can be tested without typing the key again; pointing the stored key at another origin still needs it. Failure comes back in the body.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersTestHostedProviderRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  const body = {
    // HostedProviderTestRequest
    hostedProviderTestRequest: ...,
  } satisfies HostedProvidersTestHostedProviderRequest;

  try {
    const data = await api.hostedProvidersTestHostedProvider(body);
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
| **hostedProviderTestRequest** | [HostedProviderTestRequest](HostedProviderTestRequest.md) |  | |

### Return type

[**HostedProviderTestPublic**](HostedProviderTestPublic.md)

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


## hostedProvidersUpdateCatalog

> HostedCatalogUpdatePublic hostedProvidersUpdateCatalog(hostedCatalogUpdateRequest)

Update Catalog

Apply the reviewed prices, then refresh every provider\&#39;s models, then the cleanup if asked.  The price step comes first, so the model step prices new models at the prices it applied, and a model held for want of a price is served once it has one. Without a &#x60;&#x60;digest&#x60;&#x60; no price changes. A &#x60;&#x60;digest&#x60;&#x60; that no longer names the pending prices answers 409 and changes nothing. &#x60;&#x60;cleanup&#x60;&#x60; removes the prices of models no provider serves, with their history.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersUpdateCatalogRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  const body = {
    // HostedCatalogUpdateRequest
    hostedCatalogUpdateRequest: ...,
  } satisfies HostedProvidersUpdateCatalogRequest;

  try {
    const data = await api.hostedProvidersUpdateCatalog(body);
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
| **hostedCatalogUpdateRequest** | [HostedCatalogUpdateRequest](HostedCatalogUpdateRequest.md) |  | |

### Return type

[**HostedCatalogUpdatePublic**](HostedCatalogUpdatePublic.md)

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


## hostedProvidersUpdateHostedModel

> HostedModelPublic hostedProvidersUpdateHostedModel(provider, modelId, hostedModelUpdateRequest)

Update Hosted Model

Reprice one offered model, toggle whether it is served, or both.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersUpdateHostedModelRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  const body = {
    // string
    provider: provider_example,
    // string
    modelId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // HostedModelUpdateRequest
    hostedModelUpdateRequest: ...,
  } satisfies HostedProvidersUpdateHostedModelRequest;

  try {
    const data = await api.hostedProvidersUpdateHostedModel(body);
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
| **provider** | `string` |  | [Defaults to `undefined`] |
| **modelId** | `string` |  | [Defaults to `undefined`] |
| **hostedModelUpdateRequest** | [HostedModelUpdateRequest](HostedModelUpdateRequest.md) |  | |

### Return type

[**HostedModelPublic**](HostedModelPublic.md)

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


## hostedProvidersUpdateHostedProvider

> HostedProviderPublic hostedProvidersUpdateHostedProvider(provider, hostedProviderUpdateRequest)

Update Hosted Provider

Rotate the key, repoint the base, or turn a provider off.  A provider defined in configuration answers 409: it is changed there.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersUpdateHostedProviderRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  const body = {
    // string
    provider: provider_example,
    // HostedProviderUpdateRequest
    hostedProviderUpdateRequest: ...,
  } satisfies HostedProvidersUpdateHostedProviderRequest;

  try {
    const data = await api.hostedProvidersUpdateHostedProvider(body);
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
| **provider** | `string` |  | [Defaults to `undefined`] |
| **hostedProviderUpdateRequest** | [HostedProviderUpdateRequest](HostedProviderUpdateRequest.md) |  | |

### Return type

[**HostedProviderPublic**](HostedProviderPublic.md)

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


## hostedProvidersUpdateHostedProviderRegion

> HostedProviderPublic hostedProvidersUpdateHostedProviderRegion(provider, slug, hostedProviderRegionUpdateRequest)

Update Hosted Provider Region

Change, switch off or move one region, and answer the provider.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersUpdateHostedProviderRegionRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  const body = {
    // string
    provider: provider_example,
    // string
    slug: slug_example,
    // HostedProviderRegionUpdateRequest
    hostedProviderRegionUpdateRequest: ...,
  } satisfies HostedProvidersUpdateHostedProviderRegionRequest;

  try {
    const data = await api.hostedProvidersUpdateHostedProviderRegion(body);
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
| **provider** | `string` |  | [Defaults to `undefined`] |
| **slug** | `string` |  | [Defaults to `undefined`] |
| **hostedProviderRegionUpdateRequest** | [HostedProviderRegionUpdateRequest](HostedProviderRegionUpdateRequest.md) |  | |

### Return type

[**HostedProviderPublic**](HostedProviderPublic.md)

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


## hostedProvidersUpdateHostedVendor

> HostedVendorPublic hostedProvidersUpdateHostedVendor(provider, hostedVendorUpdateRequest)

Update Hosted Vendor

Switch one vendor on or off on a provider.  Off withholds every model of the vendor, including models a later refresh offers, and keeps each model\&#39;s own switch, which applies again once the vendor is switched back on.

### Example

```ts
import {
  Configuration,
  HostedProvidersApi,
} from '';
import type { HostedProvidersUpdateHostedVendorRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new HostedProvidersApi(config);

  const body = {
    // string
    provider: provider_example,
    // HostedVendorUpdateRequest
    hostedVendorUpdateRequest: ...,
  } satisfies HostedProvidersUpdateHostedVendorRequest;

  try {
    const data = await api.hostedProvidersUpdateHostedVendor(body);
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
| **provider** | `string` |  | [Defaults to `undefined`] |
| **hostedVendorUpdateRequest** | [HostedVendorUpdateRequest](HostedVendorUpdateRequest.md) |  | |

### Return type

[**HostedVendorPublic**](HostedVendorPublic.md)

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


# ModelsApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**modelsGetModel**](ModelsApi.md#modelsgetmodel) | **GET** /api/v1/models/{model_id} | Get Model |
| [**modelsListDiscoverableModels**](ModelsApi.md#modelslistdiscoverablemodels) | **GET** /api/v1/models/discoverable | List Discoverable Models |
| [**modelsListModelMetadata**](ModelsApi.md#modelslistmodelmetadata) | **GET** /api/v1/models/metadata | List Model Metadata |
| [**modelsListModels**](ModelsApi.md#modelslistmodels) | **GET** /api/v1/models | List Models |



## modelsGetModel

> ModelObject modelsGetModel(modelId)

Get Model

Get details for a specific model, by catalog id, alias or &#x60;instance:model&#x60; selector.  A value the gateway does not know is omitted rather than sent as null.

### Example

```ts
import {
  Configuration,
  ModelsApi,
} from '';
import type { ModelsGetModelRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new ModelsApi(config);

  const body = {
    // string
    modelId: modelId_example,
  } satisfies ModelsGetModelRequest;

  try {
    const data = await api.modelsGetModel(body);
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
| **modelId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**ModelObject**](ModelObject.md)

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


## modelsListDiscoverableModels

> DiscoverableModelsResponse modelsListDiscoverableModels(refresh)

List Discoverable Models

List every model the configured provider credentials can reach.  Operator-facing counterpart to GET /api/v1/models, which serves a curated catalog to API callers. This reports each provider separately and keeps its error, so a provider with a bad key is distinguishable from one with no models. It is operator-gated because a provider error message describes the gateway\&#39;s own configuration.  Covers the configured provider instances and every hosted provider switched on, whatever organization it is restricted to. A hosted provider that a configured instance of the same name shadows is not listed.  Answers from the discovery cache, which a background refresher keeps warm, so the call does not wait on a slow or unreachable provider. Each provider carries the &#x60;&#x60;checked_at&#x60;&#x60; its result was produced at; a null one has not been dialed yet. Pass &#x60;&#x60;refresh&#x3D;true&#x60;&#x60; to force a live re-dial of every provider. An access token may not: it is refused on &#x60;&#x60;refresh&#x3D;true&#x60;&#x60;, on a configuration that dials on every read (&#x60;&#x60;model_cache_ttl_seconds&#x60;&#x60; 0 or &#x60;&#x60;model_discovery&#x60;&#x60; off), and on a provider the cache holds nothing for yet, since reading the cache never covers the cost of those.

### Example

```ts
import {
  Configuration,
  ModelsApi,
} from '';
import type { ModelsListDiscoverableModelsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new ModelsApi(config);

  const body = {
    // boolean | Re-dial every provider instead of answering from the discovery cache. (optional)
    refresh: true,
  } satisfies ModelsListDiscoverableModelsRequest;

  try {
    const data = await api.modelsListDiscoverableModels(body);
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
| **refresh** | `boolean` | Re-dial every provider instead of answering from the discovery cache. | [Optional] [Defaults to `false`] |

### Return type

[**DiscoverableModelsResponse**](DiscoverableModelsResponse.md)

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


## modelsListModelMetadata

> ModelMetadataResponse modelsListModelMetadata()

List Model Metadata

Per-model metadata for the dashboard\&#39;s detail view, from models.dev.  Covers every model models.dev lists under a configured provider, keyed by the &#x60;&#x60;instance:model&#x60;&#x60; selector the dashboard uses. Until models.dev has been fetched, and always when &#x60;&#x60;models_dev_metadata&#x60;&#x60; is off, it comes from the catalog bundled with the gateway. &#x60;&#x60;available&#x60;&#x60; is false only when no catalog could be read; the response is then empty. Operator-gated: it describes the gateway\&#39;s configured providers.  Answers from the cached catalog, kept warm by a background refresher, so the dashboard never waits on the models.dev fetch timeout.

### Example

```ts
import {
  Configuration,
  ModelsApi,
} from '';
import type { ModelsListModelMetadataRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new ModelsApi(config);

  try {
    const data = await api.modelsListModelMetadata();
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

[**ModelMetadataResponse**](ModelMetadataResponse.md)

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


## modelsListModels

> ModelListResponse modelsListModels(provider, workspaceId)

List Models

List all available models, one entry per model however many providers serve it.  Each &#x60;id&#x60; is the model\&#39;s catalog id (&#x60;deepseek/deepseek-v4.1-flash&#x60;), which a request sends as &#x60;model&#x60; to let the gateway choose the provider: it tries the model\&#39;s offerings best first and falls back down the list. An entry\&#39;s price, token limits and capabilities are those of the offering tried first, at the caller\&#39;s own rate; a token limit or capability that offering does not know comes from the model\&#39;s other offerings, the smallest limit or the parameters the first of them reports, and an output limit filled that way is capped at the entry\&#39;s context window. A field no offering reports is read from models.dev\&#39;s entry for the model, preferring the vendor\&#39;s own, so a model reached on an organization\&#39;s key to an OpenAI-compatible endpoint is described too. A value nobody knows is omitted rather than sent as null.  Aliases and routing policies are listed beside the models. An &#x60;instance:model&#x60; selector still pins a request to one provider, and GET /api/v1/catalog/models/{model_id} lists the offerings of a model.  A model a provider serves inside attested enclaves lists those offerings in &#x60;private_inference&#x60;: a client calls one through its &#x60;relay&#x60;, with the request encrypted for the enclave, and a plain request never reaches it. A model only such offerings serve is marked &#x60;private_only&#x60;. They are listed where the caller\&#39;s organization allows private inference.  A model a request tries first on the organization\&#39;s own provider key is marked &#x60;own_key&#x60;, for a caller acting in one workspace.  A listing read with an API key can be a few seconds old, while the dashboard and the master key read the current state.

### Example

```ts
import {
  Configuration,
  ModelsApi,
} from '';
import type { ModelsListModelsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new ModelsApi(config);

  const body = {
    // string | Only the models this provider instance serves, described as served there. (optional)
    provider: provider_example,
    // string | For a signed-in caller, only the models a request billed to this workspace may call. (optional)
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies ModelsListModelsRequest;

  try {
    const data = await api.modelsListModels(body);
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
| **provider** | `string` | Only the models this provider instance serves, described as served there. | [Optional] [Defaults to `undefined`] |
| **workspaceId** | `string` | For a signed-in caller, only the models a request billed to this workspace may call. | [Optional] [Defaults to `undefined`] |

### Return type

[**ModelListResponse**](ModelListResponse.md)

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


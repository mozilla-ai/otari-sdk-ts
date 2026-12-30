# VectorStoresApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**vectorStoresCancelVectorStoreReindex**](VectorStoresApi.md#vectorstorescancelvectorstorereindex) | **POST** /api/v1/vector_stores/{vector_store_id}/reindexes/{reindex_id}/cancel | Cancel Vector Store Reindex |
| [**vectorStoresCreateVectorStore**](VectorStoresApi.md#vectorstorescreatevectorstore) | **POST** /api/v1/vector_stores | Create Vector Store |
| [**vectorStoresCreateVectorStoreFile**](VectorStoresApi.md#vectorstorescreatevectorstorefile) | **POST** /api/v1/vector_stores/{vector_store_id}/files | Create Vector Store File |
| [**vectorStoresCreateVectorStoreReindex**](VectorStoresApi.md#vectorstorescreatevectorstorereindex) | **POST** /api/v1/vector_stores/{vector_store_id}/reindexes | Create Vector Store Reindex |
| [**vectorStoresCreateWorkspaceReindex**](VectorStoresApi.md#vectorstorescreateworkspacereindex) | **POST** /api/v1/vector_stores/reindexes | Create Workspace Reindex |
| [**vectorStoresDeleteManagedVectorStore**](VectorStoresApi.md#vectorstoresdeletemanagedvectorstore) | **DELETE** /api/v1/workspaces/{workspace_id}/vector-stores/{vector_store_id} | Delete Managed Vector Store |
| [**vectorStoresDeleteVectorDatabaseConnection**](VectorStoresApi.md#vectorstoresdeletevectordatabaseconnection) | **DELETE** /api/v1/workspaces/{workspace_id}/vector-database | Delete Vector Database Connection |
| [**vectorStoresDeleteVectorStore**](VectorStoresApi.md#vectorstoresdeletevectorstore) | **DELETE** /api/v1/vector_stores/{vector_store_id} | Delete Vector Store |
| [**vectorStoresDeleteVectorStoreFile**](VectorStoresApi.md#vectorstoresdeletevectorstorefile) | **DELETE** /api/v1/vector_stores/{vector_store_id}/files/{file_id} | Delete Vector Store File |
| [**vectorStoresDeleteVectorStoreReindexOldIndex**](VectorStoresApi.md#vectorstoresdeletevectorstorereindexoldindex) | **POST** /api/v1/vector_stores/{vector_store_id}/reindexes/{reindex_id}/delete_old_index | Delete Vector Store Reindex Old Index |
| [**vectorStoresEstimateVectorStoreReindex**](VectorStoresApi.md#vectorstoresestimatevectorstorereindex) | **POST** /api/v1/vector_stores/{vector_store_id}/reindexes/estimate | Estimate Vector Store Reindex |
| [**vectorStoresEstimateWorkspaceReindex**](VectorStoresApi.md#vectorstoresestimateworkspacereindex) | **POST** /api/v1/vector_stores/reindexes/estimate | Estimate Workspace Reindex |
| [**vectorStoresForgetVectorStore**](VectorStoresApi.md#vectorstoresforgetvectorstore) | **POST** /api/v1/workspaces/{workspace_id}/vector-stores/{vector_store_id}/forget | Forget Vector Store |
| [**vectorStoresGetVectorDatabaseConnection**](VectorStoresApi.md#vectorstoresgetvectordatabaseconnection) | **GET** /api/v1/workspaces/{workspace_id}/vector-database | Get Vector Database Connection |
| [**vectorStoresGetVectorStore**](VectorStoresApi.md#vectorstoresgetvectorstore) | **GET** /api/v1/vector_stores/{vector_store_id} | Get Vector Store |
| [**vectorStoresGetVectorStoreFile**](VectorStoresApi.md#vectorstoresgetvectorstorefile) | **GET** /api/v1/vector_stores/{vector_store_id}/files/{file_id} | Get Vector Store File |
| [**vectorStoresGetVectorStoreReindex**](VectorStoresApi.md#vectorstoresgetvectorstorereindex) | **GET** /api/v1/vector_stores/{vector_store_id}/reindexes/{reindex_id} | Get Vector Store Reindex |
| [**vectorStoresListAllForgottenVectorStores**](VectorStoresApi.md#vectorstoreslistallforgottenvectorstores) | **GET** /api/v1/forgotten-vector-stores | List All Forgotten Vector Stores |
| [**vectorStoresListForgottenVectorStores**](VectorStoresApi.md#vectorstoreslistforgottenvectorstores) | **GET** /api/v1/workspaces/{workspace_id}/vector-stores/forgotten | List Forgotten Vector Stores |
| [**vectorStoresListManagedVectorStores**](VectorStoresApi.md#vectorstoreslistmanagedvectorstores) | **GET** /api/v1/workspaces/{workspace_id}/vector-stores | List Managed Vector Stores |
| [**vectorStoresListVectorStoreFiles**](VectorStoresApi.md#vectorstoreslistvectorstorefiles) | **GET** /api/v1/vector_stores/{vector_store_id}/files | List Vector Store Files |
| [**vectorStoresListVectorStoreReindexFiles**](VectorStoresApi.md#vectorstoreslistvectorstorereindexfiles) | **GET** /api/v1/vector_stores/{vector_store_id}/reindexes/{reindex_id}/files | List Vector Store Reindex Files |
| [**vectorStoresListVectorStoreReindexes**](VectorStoresApi.md#vectorstoreslistvectorstorereindexes) | **GET** /api/v1/vector_stores/{vector_store_id}/reindexes | List Vector Store Reindexes |
| [**vectorStoresListVectorStores**](VectorStoresApi.md#vectorstoreslistvectorstores) | **GET** /api/v1/vector_stores | List Vector Stores |
| [**vectorStoresListWorkspaceReindexes**](VectorStoresApi.md#vectorstoreslistworkspacereindexes) | **GET** /api/v1/vector_stores/reindexes | List Workspace Reindexes |
| [**vectorStoresModifyVectorStore**](VectorStoresApi.md#vectorstoresmodifyvectorstore) | **POST** /api/v1/vector_stores/{vector_store_id} | Modify Vector Store |
| [**vectorStoresPutVectorDatabaseConnection**](VectorStoresApi.md#vectorstoresputvectordatabaseconnection) | **PUT** /api/v1/workspaces/{workspace_id}/vector-database | Put Vector Database Connection |
| [**vectorStoresResumeVectorStoreReindex**](VectorStoresApi.md#vectorstoresresumevectorstorereindex) | **POST** /api/v1/vector_stores/{vector_store_id}/reindexes/{reindex_id}/resume | Resume Vector Store Reindex |
| [**vectorStoresResumeWorkspaceReindexes**](VectorStoresApi.md#vectorstoresresumeworkspacereindexes) | **POST** /api/v1/vector_stores/reindexes/resume | Resume Workspace Reindexes |
| [**vectorStoresRollBackVectorStoreReindex**](VectorStoresApi.md#vectorstoresrollbackvectorstorereindex) | **POST** /api/v1/vector_stores/{vector_store_id}/reindexes/{reindex_id}/roll_back | Roll Back Vector Store Reindex |
| [**vectorStoresSearchVectorStore**](VectorStoresApi.md#vectorstoressearchvectorstore) | **POST** /api/v1/vector_stores/{vector_store_id}/search | Search Vector Store |
| [**vectorStoresTestVectorDatabaseConnection**](VectorStoresApi.md#vectorstorestestvectordatabaseconnection) | **POST** /api/v1/workspaces/{workspace_id}/vector-database/test | Test Vector Database Connection |
| [**vectorStoresUpdateVectorDatabaseConnection**](VectorStoresApi.md#vectorstoresupdatevectordatabaseconnection) | **PATCH** /api/v1/workspaces/{workspace_id}/vector-database | Update Vector Database Connection |
| [**vectorStoresUpdateVectorStoreFile**](VectorStoresApi.md#vectorstoresupdatevectorstorefile) | **POST** /api/v1/vector_stores/{vector_store_id}/files/{file_id} | Update Vector Store File |



## vectorStoresCancelVectorStoreReindex

> VectorStoreReindexObject vectorStoresCancelVectorStoreReindex(vectorStoreId, reindexId)

Cancel Vector Store Reindex

Stop a re-index. The store keeps the model and index it has, and a worker deletes the unfinished one.  One that was taking the store back leaves the index it was going back to, for as long as that is kept, with the files added to it so far. What was embedded stays billed. Cancelling twice changes nothing.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresCancelVectorStoreReindexRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    vectorStoreId: vectorStoreId_example,
    // string
    reindexId: reindexId_example,
  } satisfies VectorStoresCancelVectorStoreReindexRequest;

  try {
    const data = await api.vectorStoresCancelVectorStoreReindex(body);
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
| **vectorStoreId** | `string` |  | [Defaults to `undefined`] |
| **reindexId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**VectorStoreReindexObject**](VectorStoreReindexObject.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **404** | The key reaches no such vector store or re-index. |  -  |
| **409** | The re-index has completed or failed, or the store is being deleted. |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## vectorStoresCreateVectorStore

> VectorStoreObject vectorStoresCreateVectorStore(vectorStoreCreateRequest)

Create Vector Store

Create a vector store in the key\&#39;s workspace, pinned to an embedding model.  The store is private to the key\&#39;s user unless &#x60;&#x60;visibility&#x60;&#x60; is &#x60;&#x60;workspace&#x60;&#x60;, an Otari addition an OpenAI client sends through &#x60;&#x60;extra_body&#x60;&#x60;. The model is &#x60;&#x60;embedding_model&#x60;&#x60;, else the default of the workspace\&#39;s vector database connection, else the deployment\&#39;s. When its dimension is known the store\&#39;s collection is created in the database at once. &#x60;&#x60;file_ids&#x60;&#x60; are attached as &#x60;&#x60;POST /vector_stores/{id}/files&#x60;&#x60; would.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresCreateVectorStoreRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // VectorStoreCreateRequest
    vectorStoreCreateRequest: ...,
  } satisfies VectorStoresCreateVectorStoreRequest;

  try {
    const data = await api.vectorStoresCreateVectorStore(body);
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
| **vectorStoreCreateRequest** | [VectorStoreCreateRequest](VectorStoreCreateRequest.md) |  | |

### Return type

[**VectorStoreObject**](VectorStoreObject.md)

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


## vectorStoresCreateVectorStoreFile

> VectorStoreFileObject vectorStoresCreateVectorStoreFile(vectorStoreId, vectorStoreFileCreateRequest)

Create Vector Store File

Attach a file to a vector store. The file must be one the Files API serves this key, and the key must hold &#x60;&#x60;vector-stores:write&#x60;&#x60;, &#x60;&#x60;files:read&#x60;&#x60; and &#x60;&#x60;inference:run&#x60;&#x60; (403 otherwise), since the file is embedded on its behalf.  The file is queued for ingestion and answered as &#x60;&#x60;in_progress&#x60;&#x60;. Attaching again a file whose ingestion failed on something that may pass (a timeout, an outage, a spent budget) resumes it after the chunks already embedded, while they are kept (&#x60;&#x60;vector_store_ingestion_kept_chunks_days&#x60;&#x60;). Omit both &#x60;&#x60;chunking_strategy&#x60;&#x60; and &#x60;&#x60;attributes&#x60;&#x60; to resume: a request with either one answers 409. A resume starts from the first chunk, so every chunk is embedded, and billed, again, when the file\&#39;s text, attributes or chunking changed since the last chunks were kept.  Attaching again answers 409 after every other failure: the file itself was refused; the key is gone, revoked, expired, short of a scope or now another user\&#39;s; a country list or the provider refused the call; the model refuses the store\&#39;s dimension or no longer resolves; or the store\&#39;s collection is missing or does not match. It also does once the retention sweep has started deleting the kept chunks. Remove the file and attach it anew. A file or store whose removal is under way answers 409 until that removal is finished.  A store is pinned to the model its embedding model name first reached for a file. Once that model no longer resolves on the deployment (its provider instance removed, say), each file fails at its next embedding call, Otari tries to delete its chunks, and attaching it again answers 409 like any failure that cannot pass. A file that fails this way part way through was already billed for the batches embedded before it.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresCreateVectorStoreFileRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    vectorStoreId: vectorStoreId_example,
    // VectorStoreFileCreateRequest
    vectorStoreFileCreateRequest: ...,
  } satisfies VectorStoresCreateVectorStoreFileRequest;

  try {
    const data = await api.vectorStoresCreateVectorStoreFile(body);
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
| **vectorStoreId** | `string` |  | [Defaults to `undefined`] |
| **vectorStoreFileCreateRequest** | [VectorStoreFileCreateRequest](VectorStoreFileCreateRequest.md) |  | |

### Return type

[**VectorStoreFileObject**](VectorStoreFileObject.md)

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


## vectorStoresCreateVectorStoreReindex

> VectorStoreReindexObject vectorStoresCreateVectorStoreReindex(vectorStoreId, vectorStoreReindexCreateRequest)

Create Vector Store Reindex

Move a vector store to another embedding model while it stays searchable.  Workers embed every file again into a second index, and the store changes to it once all are there. Until then searches use the old one, and nothing about the store changes. Any key that may change the store may start this. It needs &#x60;&#x60;files:read&#x60;&#x60; and &#x60;&#x60;inference:run&#x60;&#x60; too (403 otherwise): this key pays for the embedding calls, each billed as its own. The start is refused when the whole re-index, at about four bytes per token, does not fit the dollar and token limits that apply to the key. A limit on requests is only checked for one more request: the re-index makes many, and pauses when they run out.  A store is re-indexed once at a time. Asking again for the model it is already moving to answers that re-index as it is, its &#x60;&#x60;skip_failed_files&#x60;&#x60; included; asking for another answers 409. A file that cannot be brought over pauses the re-index, unless &#x60;&#x60;skip_failed_files&#x60;&#x60; allows for it. The old index is kept for &#x60;&#x60;vector_store_reindex_kept_index_days&#x60;&#x60; after the change.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresCreateVectorStoreReindexRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    vectorStoreId: vectorStoreId_example,
    // VectorStoreReindexCreateRequest
    vectorStoreReindexCreateRequest: ...,
  } satisfies VectorStoresCreateVectorStoreReindexRequest;

  try {
    const data = await api.vectorStoresCreateVectorStoreReindex(body);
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
| **vectorStoreId** | `string` |  | [Defaults to `undefined`] |
| **vectorStoreReindexCreateRequest** | [VectorStoreReindexCreateRequest](VectorStoreReindexCreateRequest.md) |  | |

### Return type

[**VectorStoreReindexObject**](VectorStoreReindexObject.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **400** | The store already uses that model, or the model does not resolve or makes no embeddings. |  -  |
| **402** | The model has no price where one is required, or the balance is too low. |  -  |
| **403** | The key lacks files:read or inference:run, may not use the model, or a budget does not cover the whole re-index. |  -  |
| **404** | The key reaches no such vector store or re-index. |  -  |
| **409** | The store is being deleted or re-indexed to another model, or the re-index is not in a state for this. |  -  |
| **422** | Validation Error |  -  |
| **429** | The key is over its rate limit. Retry-After gives the wait in seconds. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## vectorStoresCreateWorkspaceReindex

> WorkspaceReindexStart vectorStoresCreateWorkspaceReindex(vectorStoreReindexCreateRequest, limit)

Create Workspace Reindex

Move every vector store the key reaches to another embedding model: the workspace\&#39;s shared ones, and its user\&#39;s private ones.  Starts one re-index per store, as &#x60;&#x60;POST /vector_stores/{id}/reindexes&#x60;&#x60; does, all paid by this key. The start is refused, and nothing begins, when the stores left to move do not fit the dollar and token limits that apply to the key together. A store already on the model is left as it is, and so is one already being re-indexed, to this model or another.  Calling again starts only what is left, so it is safe to repeat. With very many stores one call can end before all are started: &#x60;&#x60;store_counts.to_move&#x60;&#x60; is then above zero, and the same call carries on. &#x60;&#x60;refusals&#x60;&#x60; says why for each store that could not be started. When a call starts none and gives nothing but &#x60;&#x60;server_error&#x60;&#x60;, retry a few times, then stop. The answer has the first &#x60;&#x60;limit&#x60;&#x60; stores, newest first; &#x60;&#x60;POST /vector_stores/reindexes/estimate&#x60;&#x60; gives the others, with &#x60;&#x60;after&#x60;&#x60;.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresCreateWorkspaceReindexRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // VectorStoreReindexCreateRequest
    vectorStoreReindexCreateRequest: ...,
    // number | How many to return, 1 to 100. (optional)
    limit: 56,
  } satisfies VectorStoresCreateWorkspaceReindexRequest;

  try {
    const data = await api.vectorStoresCreateWorkspaceReindex(body);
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
| **vectorStoreReindexCreateRequest** | [VectorStoreReindexCreateRequest](VectorStoreReindexCreateRequest.md) |  | |
| **limit** | `number` | How many to return, 1 to 100. | [Optional] [Defaults to `20`] |

### Return type

[**WorkspaceReindexStart**](WorkspaceReindexStart.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **400** | The model does not resolve or makes no embeddings. |  -  |
| **402** | The model has no price where one is required, or the balance is too low. |  -  |
| **403** | The key lacks files:read or inference:run, may not use the model, or a budget does not cover all the stores left to move. Nothing was started. |  -  |
| **422** | Validation Error |  -  |
| **429** | The key is over its rate limit. Retry-After gives the wait in seconds. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## vectorStoresDeleteManagedVectorStore

> VectorStoreDeleted vectorStoresDeleteManagedVectorStore(workspaceId, vectorStoreId)

Delete Managed Vector Store

Delete any vector store of the workspace, private ones included. Workspace owners and admins only.  The same delete as &#x60;&#x60;DELETE /vector_stores/{id}&#x60;&#x60;: Otari\&#39;s records go at once, and a worker drops the collections afterwards.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresDeleteManagedVectorStoreRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string
    vectorStoreId: vectorStoreId_example,
  } satisfies VectorStoresDeleteManagedVectorStoreRequest;

  try {
    const data = await api.vectorStoresDeleteManagedVectorStore(body);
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
| **vectorStoreId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**VectorStoreDeleted**](VectorStoreDeleted.md)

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


## vectorStoresDeleteVectorDatabaseConnection

> vectorStoresDeleteVectorDatabaseConnection(workspaceId)

Delete Vector Database Connection

Remove the workspace\&#39;s connection. Refused (409) while vector stores use it. Workspace owners and admins only.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresDeleteVectorDatabaseConnectionRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies VectorStoresDeleteVectorDatabaseConnectionRequest;

  try {
    const data = await api.vectorStoresDeleteVectorDatabaseConnection(body);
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


## vectorStoresDeleteVectorStore

> VectorStoreDeleted vectorStoresDeleteVectorStore(vectorStoreId)

Delete Vector Store

Delete a vector store. Answers without reaching the vector database.  Otari\&#39;s records of the store go at once, which stops its ingestion. A worker then drops its collections in the vector database, once more after any write already sent could have landed, and retries a failed drop for a day before listing it under the workspace\&#39;s forgotten stores. The files themselves stay in the Files API.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresDeleteVectorStoreRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    vectorStoreId: vectorStoreId_example,
  } satisfies VectorStoresDeleteVectorStoreRequest;

  try {
    const data = await api.vectorStoresDeleteVectorStore(body);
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
| **vectorStoreId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**VectorStoreDeleted**](VectorStoreDeleted.md)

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


## vectorStoresDeleteVectorStoreFile

> VectorStoreFileDeleted vectorStoresDeleteVectorStoreFile(vectorStoreId, fileId)

Delete Vector Store File

Remove a file from a vector store. Answers without reaching the vector database.  The attachment goes at once, which stops its ingestion, and the file can be attached again straight away. A worker then deletes the chunks it wrote, once more after any write already sent could have landed, and retries a failed delete for a day before listing it under the workspace\&#39;s forgotten stores. A file attached again is written under a new generation, which that delete never touches. The file itself stays in the Files API.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresDeleteVectorStoreFileRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    vectorStoreId: vectorStoreId_example,
    // string
    fileId: fileId_example,
  } satisfies VectorStoresDeleteVectorStoreFileRequest;

  try {
    const data = await api.vectorStoresDeleteVectorStoreFile(body);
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
| **vectorStoreId** | `string` |  | [Defaults to `undefined`] |
| **fileId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**VectorStoreFileDeleted**](VectorStoreFileDeleted.md)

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


## vectorStoresDeleteVectorStoreReindexOldIndex

> VectorStoreReindexObject vectorStoresDeleteVectorStoreReindexOldIndex(vectorStoreId, reindexId)

Delete Vector Store Reindex Old Index

Delete the index a completed re-index left, before its time. Answers without reaching the vector database.  A worker then drops the collection. A file still to be brought over from the old index, such as one that finished ingesting while the store changed, fails in the store and can be attached again. While the store is re-indexed again, the old index can still be needed, and this answers 409. Asking twice changes nothing.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresDeleteVectorStoreReindexOldIndexRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    vectorStoreId: vectorStoreId_example,
    // string
    reindexId: reindexId_example,
  } satisfies VectorStoresDeleteVectorStoreReindexOldIndexRequest;

  try {
    const data = await api.vectorStoresDeleteVectorStoreReindexOldIndex(body);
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
| **vectorStoreId** | `string` |  | [Defaults to `undefined`] |
| **reindexId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**VectorStoreReindexObject**](VectorStoreReindexObject.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **404** | The key reaches no such vector store or re-index. |  -  |
| **409** | The re-index has not completed, the store went back to its old index, another re-index of it is under way, or the store is being deleted. |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## vectorStoresEstimateVectorStoreReindex

> VectorStoreReindexEstimate vectorStoresEstimateVectorStoreReindex(vectorStoreId, reindexTarget)

Estimate Vector Store Reindex

What re-indexing a vector store to this model would cost and take. Starts nothing and spends nothing.  The model is checked for this key as at a start, budgets and balance aside, so the price of a re-index it cannot afford is still answered. A model with no known price answers a null cost, where a deployment that requires prices would refuse the start (402). For a re-index already under way with this model, answers what is left of it.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresEstimateVectorStoreReindexRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    vectorStoreId: vectorStoreId_example,
    // ReindexTarget
    reindexTarget: ...,
  } satisfies VectorStoresEstimateVectorStoreReindexRequest;

  try {
    const data = await api.vectorStoresEstimateVectorStoreReindex(body);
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
| **vectorStoreId** | `string` |  | [Defaults to `undefined`] |
| **reindexTarget** | [ReindexTarget](ReindexTarget.md) |  | |

### Return type

[**VectorStoreReindexEstimate**](VectorStoreReindexEstimate.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **400** | The store already uses that model, or the model does not resolve or makes no embeddings. |  -  |
| **403** | The key may not use the model. |  -  |
| **404** | The key reaches no such vector store. |  -  |
| **409** | The store is being deleted. |  -  |
| **422** | Validation Error |  -  |
| **429** | The key is over its rate limit. Retry-After gives the wait in seconds. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## vectorStoresEstimateWorkspaceReindex

> WorkspaceReindexEstimate vectorStoresEstimateWorkspaceReindex(reindexTarget, limit, order, after, before, filter)

Estimate Workspace Reindex

What moving every vector store the key reaches to this model would cost and take. Starts nothing and spends nothing.  The totals are of the stores still to move, and &#x60;&#x60;data&#x60;&#x60; lists every store a page at a time, each with how it stands. Asked again after a start, it says how many stores are on the model, moving, or still to move. The model is checked for this key as at a start, budgets and balance aside, unless nothing is left to move and stores are on it or moving to it.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresEstimateWorkspaceReindexRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // ReindexTarget
    reindexTarget: ...,
    // number | How many to return, 1 to 100. (optional)
    limit: 56,
    // 'asc' | 'desc' | Sort by created_at. (optional)
    order: order_example,
    // string | An id from a previous page. (optional)
    after: after_example,
    // string | An id from a previous page. (optional)
    before: before_example,
    // 'to_move' | 'moving' | 'moving_elsewhere' | 'on_model' | Only stores that stand this way. (optional)
    filter: filter_example,
  } satisfies VectorStoresEstimateWorkspaceReindexRequest;

  try {
    const data = await api.vectorStoresEstimateWorkspaceReindex(body);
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
| **reindexTarget** | [ReindexTarget](ReindexTarget.md) |  | |
| **limit** | `number` | How many to return, 1 to 100. | [Optional] [Defaults to `20`] |
| **order** | `asc`, `desc` | Sort by created_at. | [Optional] [Defaults to `&#39;desc&#39;`] [Enum: asc, desc] |
| **after** | `string` | An id from a previous page. | [Optional] [Defaults to `undefined`] |
| **before** | `string` | An id from a previous page. | [Optional] [Defaults to `undefined`] |
| **filter** | `to_move`, `moving`, `moving_elsewhere`, `on_model` | Only stores that stand this way. | [Optional] [Defaults to `undefined`] [Enum: to_move, moving, moving_elsewhere, on_model] |

### Return type

[**WorkspaceReindexEstimate**](WorkspaceReindexEstimate.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **400** | The model does not resolve or makes no embeddings. |  -  |
| **403** | The key may not use the model. |  -  |
| **404** | The key reaches no such vector store as after or before names. |  -  |
| **422** | Validation Error |  -  |
| **429** | The key is over its rate limit. Retry-After gives the wait in seconds. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## vectorStoresForgetVectorStore

> ForgottenVectorStorePublic vectorStoresForgetVectorStore(workspaceId, vectorStoreId)

Forget Vector Store

Remove Otari\&#39;s records of a store without reaching its vector database. Workspace owners and admins only.  For a store whose database is gone for good, without the day a delete spends retrying it. The store, its files, chunk ids and jobs are removed. Nothing in the database is deleted: the answer, kept and listed under &#x60;&#x60;/forgotten&#x60;&#x60;, names the collections where chunks may remain and the connection with its address, or, for a store on a former deployment database, only the provider. A store on the deployment\&#39;s database while that is still configured is refused (409).

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresForgetVectorStoreRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string
    vectorStoreId: vectorStoreId_example,
  } satisfies VectorStoresForgetVectorStoreRequest;

  try {
    const data = await api.vectorStoresForgetVectorStore(body);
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
| **vectorStoreId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**ForgottenVectorStorePublic**](ForgottenVectorStorePublic.md)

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


## vectorStoresGetVectorDatabaseConnection

> VectorDatabaseConnectionPublic vectorStoresGetVectorDatabaseConnection(workspaceId)

Get Vector Database Connection

The workspace\&#39;s vector database connection, without its key. Any member of the workspace may read it.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresGetVectorDatabaseConnectionRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies VectorStoresGetVectorDatabaseConnectionRequest;

  try {
    const data = await api.vectorStoresGetVectorDatabaseConnection(body);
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

[**VectorDatabaseConnectionPublic**](VectorDatabaseConnectionPublic.md)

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


## vectorStoresGetVectorStore

> VectorStoreObject vectorStoresGetVectorStore(vectorStoreId)

Get Vector Store

Retrieve a vector store.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresGetVectorStoreRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    vectorStoreId: vectorStoreId_example,
  } satisfies VectorStoresGetVectorStoreRequest;

  try {
    const data = await api.vectorStoresGetVectorStore(body);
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
| **vectorStoreId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**VectorStoreObject**](VectorStoreObject.md)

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


## vectorStoresGetVectorStoreFile

> VectorStoreFileObject vectorStoresGetVectorStoreFile(vectorStoreId, fileId)

Get Vector Store File

Retrieve a file attached to a vector store.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresGetVectorStoreFileRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    vectorStoreId: vectorStoreId_example,
    // string
    fileId: fileId_example,
  } satisfies VectorStoresGetVectorStoreFileRequest;

  try {
    const data = await api.vectorStoresGetVectorStoreFile(body);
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
| **vectorStoreId** | `string` |  | [Defaults to `undefined`] |
| **fileId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**VectorStoreFileObject**](VectorStoreFileObject.md)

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


## vectorStoresGetVectorStoreReindex

> VectorStoreReindexObject vectorStoresGetVectorStoreReindex(vectorStoreId, reindexId)

Get Vector Store Reindex

Retrieve a re-index: how far it is, and why it is paused or failed.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresGetVectorStoreReindexRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    vectorStoreId: vectorStoreId_example,
    // string
    reindexId: reindexId_example,
  } satisfies VectorStoresGetVectorStoreReindexRequest;

  try {
    const data = await api.vectorStoresGetVectorStoreReindex(body);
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
| **vectorStoreId** | `string` |  | [Defaults to `undefined`] |
| **reindexId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**VectorStoreReindexObject**](VectorStoreReindexObject.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **404** | The key reaches no such vector store or re-index. |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## vectorStoresListAllForgottenVectorStores

> ForgottenVectorStoreList vectorStoresListAllForgottenVectorStores(workspaceId, limit, order, after, before)

List All Forgotten Vector Stores

One page of every workspace\&#39;s forgotten-store records, deleted workspaces\&#39; included. The operator only.  For whoever cleans up the databases those stores were on: each record names the collections where chunks may remain and the provider. A store on a workspace\&#39;s own database also names the connection and its address. A store on a former deployment database names neither (&#x60;&#x60;connection_id&#x60;&#x60; and &#x60;&#x60;api_base&#x60;&#x60; are null): the operator identifies that database from the deployment\&#39;s own configuration.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresListAllForgottenVectorStoresRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string | Only this workspace\'s records. (optional)
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // number | How many to return, 1 to 100. (optional)
    limit: 56,
    // 'asc' | 'desc' | Sort by created_at. (optional)
    order: order_example,
    // string | An id from a previous page. (optional)
    after: after_example,
    // string | An id from a previous page. (optional)
    before: before_example,
  } satisfies VectorStoresListAllForgottenVectorStoresRequest;

  try {
    const data = await api.vectorStoresListAllForgottenVectorStores(body);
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
| **workspaceId** | `string` | Only this workspace\&#39;s records. | [Optional] [Defaults to `undefined`] |
| **limit** | `number` | How many to return, 1 to 100. | [Optional] [Defaults to `20`] |
| **order** | `asc`, `desc` | Sort by created_at. | [Optional] [Defaults to `&#39;desc&#39;`] [Enum: asc, desc] |
| **after** | `string` | An id from a previous page. | [Optional] [Defaults to `undefined`] |
| **before** | `string` | An id from a previous page. | [Optional] [Defaults to `undefined`] |

### Return type

[**ForgottenVectorStoreList**](ForgottenVectorStoreList.md)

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


## vectorStoresListForgottenVectorStores

> ForgottenVectorStoreList vectorStoresListForgottenVectorStores(workspaceId, limit, order, after, before)

List Forgotten Vector Stores

One page of the records forgotten stores left in the workspace. Any member of the workspace may read them.  Owners and admins read every record; anyone else, those of shared stores and of the private stores they created.  Once the workspace is deleted its records are read through &#x60;&#x60;GET /forgotten-vector-stores&#x60;&#x60;, by the operator.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresListForgottenVectorStoresRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // number | How many to return, 1 to 100. (optional)
    limit: 56,
    // 'asc' | 'desc' | Sort by created_at. (optional)
    order: order_example,
    // string | An id from a previous page. (optional)
    after: after_example,
    // string | An id from a previous page. (optional)
    before: before_example,
  } satisfies VectorStoresListForgottenVectorStoresRequest;

  try {
    const data = await api.vectorStoresListForgottenVectorStores(body);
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
| **limit** | `number` | How many to return, 1 to 100. | [Optional] [Defaults to `20`] |
| **order** | `asc`, `desc` | Sort by created_at. | [Optional] [Defaults to `&#39;desc&#39;`] [Enum: asc, desc] |
| **after** | `string` | An id from a previous page. | [Optional] [Defaults to `undefined`] |
| **before** | `string` | An id from a previous page. | [Optional] [Defaults to `undefined`] |

### Return type

[**ForgottenVectorStoreList**](ForgottenVectorStoreList.md)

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


## vectorStoresListManagedVectorStores

> ManagedVectorStoreList vectorStoresListManagedVectorStores(workspaceId, limit, order, after, before)

List Managed Vector Stores

Every vector store of the workspace, private ones included. Workspace owners and admins only.  Says that each store exists, who created it and how much it holds, so a manager can delete or forget one its creator can no longer reach. It serves no file of any store, and a private store\&#39;s &#x60;&#x60;name&#x60;&#x60; is null: managers have no route to a private store\&#39;s contents.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresListManagedVectorStoresRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // number | How many to return, 1 to 100. (optional)
    limit: 56,
    // 'asc' | 'desc' | Sort by created_at. (optional)
    order: order_example,
    // string | An id from a previous page. (optional)
    after: after_example,
    // string | An id from a previous page. (optional)
    before: before_example,
  } satisfies VectorStoresListManagedVectorStoresRequest;

  try {
    const data = await api.vectorStoresListManagedVectorStores(body);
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
| **limit** | `number` | How many to return, 1 to 100. | [Optional] [Defaults to `20`] |
| **order** | `asc`, `desc` | Sort by created_at. | [Optional] [Defaults to `&#39;desc&#39;`] [Enum: asc, desc] |
| **after** | `string` | An id from a previous page. | [Optional] [Defaults to `undefined`] |
| **before** | `string` | An id from a previous page. | [Optional] [Defaults to `undefined`] |

### Return type

[**ManagedVectorStoreList**](ManagedVectorStoreList.md)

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


## vectorStoresListVectorStoreFiles

> VectorStoreFileList vectorStoresListVectorStoreFiles(vectorStoreId, limit, order, after, before, filter)

List Vector Store Files

List the files attached to a vector store.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresListVectorStoreFilesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    vectorStoreId: vectorStoreId_example,
    // number | How many to return, 1 to 100. (optional)
    limit: 56,
    // 'asc' | 'desc' | Sort by created_at. (optional)
    order: order_example,
    // string | An id from a previous page. (optional)
    after: after_example,
    // string | An id from a previous page. (optional)
    before: before_example,
    // 'in_progress' | 'completed' | 'failed' | 'cancelled' | Only files at this status. (optional)
    filter: filter_example,
  } satisfies VectorStoresListVectorStoreFilesRequest;

  try {
    const data = await api.vectorStoresListVectorStoreFiles(body);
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
| **vectorStoreId** | `string` |  | [Defaults to `undefined`] |
| **limit** | `number` | How many to return, 1 to 100. | [Optional] [Defaults to `20`] |
| **order** | `asc`, `desc` | Sort by created_at. | [Optional] [Defaults to `&#39;desc&#39;`] [Enum: asc, desc] |
| **after** | `string` | An id from a previous page. | [Optional] [Defaults to `undefined`] |
| **before** | `string` | An id from a previous page. | [Optional] [Defaults to `undefined`] |
| **filter** | `in_progress`, `completed`, `failed`, `cancelled` | Only files at this status. | [Optional] [Defaults to `undefined`] [Enum: in_progress, completed, failed, cancelled] |

### Return type

[**VectorStoreFileList**](VectorStoreFileList.md)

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


## vectorStoresListVectorStoreReindexFiles

> VectorStoreReindexFileList vectorStoresListVectorStoreReindexFiles(vectorStoreId, reindexId, limit, order, after, before, filter)

List Vector Store Reindex Files

List the files of a re-index with how each fared, and for a failed one why.  &#x60;&#x60;filter&#x3D;failed&#x60;&#x60; lists what a resume decides on: &#x60;&#x60;skipped&#x60;&#x60; tells the files already left out from the others.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresListVectorStoreReindexFilesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    vectorStoreId: vectorStoreId_example,
    // string
    reindexId: reindexId_example,
    // number | How many to return, 1 to 100. (optional)
    limit: 56,
    // 'asc' | 'desc' | Sort by created_at. (optional)
    order: order_example,
    // string | An id from a previous page. (optional)
    after: after_example,
    // string | An id from a previous page. (optional)
    before: before_example,
    // 'in_progress' | 'completed' | 'failed' | 'cancelled' | Only files at this status in the re-index. (optional)
    filter: filter_example,
  } satisfies VectorStoresListVectorStoreReindexFilesRequest;

  try {
    const data = await api.vectorStoresListVectorStoreReindexFiles(body);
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
| **vectorStoreId** | `string` |  | [Defaults to `undefined`] |
| **reindexId** | `string` |  | [Defaults to `undefined`] |
| **limit** | `number` | How many to return, 1 to 100. | [Optional] [Defaults to `20`] |
| **order** | `asc`, `desc` | Sort by created_at. | [Optional] [Defaults to `&#39;desc&#39;`] [Enum: asc, desc] |
| **after** | `string` | An id from a previous page. | [Optional] [Defaults to `undefined`] |
| **before** | `string` | An id from a previous page. | [Optional] [Defaults to `undefined`] |
| **filter** | `in_progress`, `completed`, `failed`, `cancelled` | Only files at this status in the re-index. | [Optional] [Defaults to `undefined`] [Enum: in_progress, completed, failed, cancelled] |

### Return type

[**VectorStoreReindexFileList**](VectorStoreReindexFileList.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **404** | The key reaches no such vector store or re-index. |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## vectorStoresListVectorStoreReindexes

> VectorStoreReindexList vectorStoresListVectorStoreReindexes(vectorStoreId, limit, order, after, before)

List Vector Store Reindexes

List a vector store\&#39;s re-indexes, those that ended included.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresListVectorStoreReindexesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    vectorStoreId: vectorStoreId_example,
    // number | How many to return, 1 to 100. (optional)
    limit: 56,
    // 'asc' | 'desc' | Sort by created_at. (optional)
    order: order_example,
    // string | An id from a previous page. (optional)
    after: after_example,
    // string | An id from a previous page. (optional)
    before: before_example,
  } satisfies VectorStoresListVectorStoreReindexesRequest;

  try {
    const data = await api.vectorStoresListVectorStoreReindexes(body);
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
| **vectorStoreId** | `string` |  | [Defaults to `undefined`] |
| **limit** | `number` | How many to return, 1 to 100. | [Optional] [Defaults to `20`] |
| **order** | `asc`, `desc` | Sort by created_at. | [Optional] [Defaults to `&#39;desc&#39;`] [Enum: asc, desc] |
| **after** | `string` | An id from a previous page. | [Optional] [Defaults to `undefined`] |
| **before** | `string` | An id from a previous page. | [Optional] [Defaults to `undefined`] |

### Return type

[**VectorStoreReindexList**](VectorStoreReindexList.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **404** | The key reaches no such vector store or re-index. |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## vectorStoresListVectorStores

> VectorStoreList vectorStoresListVectorStores(limit, order, after, before)

List Vector Stores

List the vector stores the key reaches: the workspace\&#39;s shared ones, and its user\&#39;s private ones.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresListVectorStoresRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // number | How many to return, 1 to 100. (optional)
    limit: 56,
    // 'asc' | 'desc' | Sort by created_at. (optional)
    order: order_example,
    // string | An id from a previous page. (optional)
    after: after_example,
    // string | An id from a previous page. (optional)
    before: before_example,
  } satisfies VectorStoresListVectorStoresRequest;

  try {
    const data = await api.vectorStoresListVectorStores(body);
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
| **limit** | `number` | How many to return, 1 to 100. | [Optional] [Defaults to `20`] |
| **order** | `asc`, `desc` | Sort by created_at. | [Optional] [Defaults to `&#39;desc&#39;`] [Enum: asc, desc] |
| **after** | `string` | An id from a previous page. | [Optional] [Defaults to `undefined`] |
| **before** | `string` | An id from a previous page. | [Optional] [Defaults to `undefined`] |

### Return type

[**VectorStoreList**](VectorStoreList.md)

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


## vectorStoresListWorkspaceReindexes

> VectorStoreReindexList vectorStoresListWorkspaceReindexes(limit, order, after, before, filter)

List Workspace Reindexes

List the re-indexes of every vector store the key reaches, those that ended included.  &#x60;&#x60;filter&#x3D;paused&#x60;&#x60; lists those that wait for somebody, each with why in &#x60;&#x60;error&#x60;&#x60;.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresListWorkspaceReindexesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // number | How many to return, 1 to 100. (optional)
    limit: 56,
    // 'asc' | 'desc' | Sort by created_at. (optional)
    order: order_example,
    // string | An id from a previous page. (optional)
    after: after_example,
    // string | An id from a previous page. (optional)
    before: before_example,
    // 'queued' | 'in_progress' | 'paused' | 'completed' | 'failed' | 'cancelled' | Only re-indexes at this status. (optional)
    filter: filter_example,
  } satisfies VectorStoresListWorkspaceReindexesRequest;

  try {
    const data = await api.vectorStoresListWorkspaceReindexes(body);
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
| **limit** | `number` | How many to return, 1 to 100. | [Optional] [Defaults to `20`] |
| **order** | `asc`, `desc` | Sort by created_at. | [Optional] [Defaults to `&#39;desc&#39;`] [Enum: asc, desc] |
| **after** | `string` | An id from a previous page. | [Optional] [Defaults to `undefined`] |
| **before** | `string` | An id from a previous page. | [Optional] [Defaults to `undefined`] |
| **filter** | `queued`, `in_progress`, `paused`, `completed`, `failed`, `cancelled` | Only re-indexes at this status. | [Optional] [Defaults to `undefined`] [Enum: queued, in_progress, paused, completed, failed, cancelled] |

### Return type

[**VectorStoreReindexList**](VectorStoreReindexList.md)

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


## vectorStoresModifyVectorStore

> VectorStoreObject vectorStoresModifyVectorStore(vectorStoreId, vectorStoreUpdateRequest)

Modify Vector Store

Change a vector store\&#39;s name, metadata, expiry or visibility. Its embedding model is changed by a re-index instead (400 here).  Only the store\&#39;s creator may change &#x60;&#x60;visibility&#x60;&#x60;; anyone else may not (403), and nothing is changed. Sending the visibility the store already has changes nothing and is accepted from anyone who reaches it. A shared store turns private only once every file in it is the creator\&#39;s own in the Files API (409 otherwise): remove the files others attached first.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresModifyVectorStoreRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    vectorStoreId: vectorStoreId_example,
    // VectorStoreUpdateRequest
    vectorStoreUpdateRequest: ...,
  } satisfies VectorStoresModifyVectorStoreRequest;

  try {
    const data = await api.vectorStoresModifyVectorStore(body);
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
| **vectorStoreId** | `string` |  | [Defaults to `undefined`] |
| **vectorStoreUpdateRequest** | [VectorStoreUpdateRequest](VectorStoreUpdateRequest.md) |  | |

### Return type

[**VectorStoreObject**](VectorStoreObject.md)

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


## vectorStoresPutVectorDatabaseConnection

> VectorDatabaseConnectionPublic vectorStoresPutVectorDatabaseConnection(workspaceId, vectorDatabaseConnectionWrite)

Put Vector Database Connection

Connect the workspace\&#39;s vector database, or replace the connection. Workspace owners and admins only.  &#x60;&#x60;api_base&#x60;&#x60; must reach public addresses only. A connection that vector stores use cannot move to another database; only its key, its CA certificate and defaults can change. The password in a PostgreSQL &#x60;&#x60;api_base&#x60;&#x60; is taken out of it and kept as &#x60;&#x60;api_key&#x60;&#x60; is.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresPutVectorDatabaseConnectionRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // VectorDatabaseConnectionWrite
    vectorDatabaseConnectionWrite: ...,
  } satisfies VectorStoresPutVectorDatabaseConnectionRequest;

  try {
    const data = await api.vectorStoresPutVectorDatabaseConnection(body);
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
| **vectorDatabaseConnectionWrite** | [VectorDatabaseConnectionWrite](VectorDatabaseConnectionWrite.md) |  | |

### Return type

[**VectorDatabaseConnectionPublic**](VectorDatabaseConnectionPublic.md)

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


## vectorStoresResumeVectorStoreReindex

> VectorStoreReindexObject vectorStoresResumeVectorStoreReindex(vectorStoreId, reindexId, vectorStoreReindexResumeRequest)

Resume Vector Store Reindex

Carry on with a paused re-index. Files already brought over are not embedded again.  This key pays from here on, whoever started the re-index, and is checked as at the start, for the files still left; with nothing left to embed, its budgets are not. Files that failed are tried again, or left out with &#x60;&#x60;skip_failed_files&#x60;&#x60;: the store then changes without them, and each shows as failed in it until it is attached again. Files skipped by an earlier resume stay skipped, unless &#x60;&#x60;retry_skipped_files&#x60;&#x60; brings them back.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresResumeVectorStoreReindexRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    vectorStoreId: vectorStoreId_example,
    // string
    reindexId: reindexId_example,
    // VectorStoreReindexResumeRequest (optional)
    vectorStoreReindexResumeRequest: ...,
  } satisfies VectorStoresResumeVectorStoreReindexRequest;

  try {
    const data = await api.vectorStoresResumeVectorStoreReindex(body);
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
| **vectorStoreId** | `string` |  | [Defaults to `undefined`] |
| **reindexId** | `string` |  | [Defaults to `undefined`] |
| **vectorStoreReindexResumeRequest** | [VectorStoreReindexResumeRequest](VectorStoreReindexResumeRequest.md) |  | [Optional] |

### Return type

[**VectorStoreReindexObject**](VectorStoreReindexObject.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **400** | The store already uses that model, or the model does not resolve or makes no embeddings. |  -  |
| **402** | The model has no price where one is required, or the balance is too low. |  -  |
| **403** | The key lacks files:read or inference:run, may not use the model, or a budget does not cover the whole re-index. |  -  |
| **404** | The key reaches no such vector store or re-index. |  -  |
| **409** | The store is being deleted or re-indexed to another model, or the re-index is not in a state for this. |  -  |
| **422** | Validation Error |  -  |
| **429** | The key is over its rate limit. Retry-After gives the wait in seconds. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## vectorStoresResumeWorkspaceReindexes

> WorkspaceReindexResume vectorStoresResumeWorkspaceReindexes(vectorStoreReindexResumeRequest)

Resume Workspace Reindexes

Carry on with every paused re-index of the stores the key reaches, whatever model each moves to.  Each is resumed as &#x60;&#x60;POST /vector_stores/{id}/reindexes/{reindex_id}/resume&#x60;&#x60; does, with the same options for all, and this key pays from here on. The call is refused, and nothing resumes, when what they still have to embed does not fit the dollar and token limits that apply to the key together. A re-index to a model the key may not use, or that has no price where one is required, stays paused with the reason in &#x60;&#x60;data&#x60;&#x60;, and the others go on.  Calling again resumes only what is paused then, so it is safe to repeat. With very many stores one call can end before all are resumed: &#x60;&#x60;left&#x60;&#x60; is then above zero, and the same call carries on. Stop when &#x60;&#x60;left&#x60;&#x60; is zero or has not fallen from one call to the next: some then pause again each time, and may cost each time. List them with &#x60;&#x60;GET /vector_stores/reindexes?filter&#x3D;paused&#x60;&#x60; and act on the &#x60;&#x60;error&#x60;&#x60; of each, for example by resuming that one with &#x60;&#x60;skip_failed_files&#x60;&#x60;.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresResumeWorkspaceReindexesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // VectorStoreReindexResumeRequest (optional)
    vectorStoreReindexResumeRequest: ...,
  } satisfies VectorStoresResumeWorkspaceReindexesRequest;

  try {
    const data = await api.vectorStoresResumeWorkspaceReindexes(body);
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
| **vectorStoreReindexResumeRequest** | [VectorStoreReindexResumeRequest](VectorStoreReindexResumeRequest.md) |  | [Optional] |

### Return type

[**WorkspaceReindexResume**](WorkspaceReindexResume.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **402** | The balance is too low. Nothing was resumed. |  -  |
| **403** | The key lacks files:read or inference:run, or a budget does not cover all that is left to embed. Nothing was resumed. |  -  |
| **422** | Validation Error |  -  |
| **429** | The key is over its rate limit. Retry-After gives the wait in seconds. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## vectorStoresRollBackVectorStoreReindex

> VectorStoreReindexObject vectorStoresRollBackVectorStoreReindex(vectorStoreId, reindexId)

Roll Back Vector Store Reindex

Take the store back to the model and index it had before a completed re-index, while that index is kept.  Answers a new re-index whose &#x60;&#x60;rolls_back&#x60;&#x60; is this one, to follow, resume or cancel as any other. Files added since are embedded with the earlier model first, paid by the calling key; with none, the store changes at a worker\&#39;s next step. Files the re-index had left out are searchable again without being ingested again. The index the store leaves is kept as long as the other was, so this can be rolled back too. Asking twice answers the same re-index.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresRollBackVectorStoreReindexRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    vectorStoreId: vectorStoreId_example,
    // string
    reindexId: reindexId_example,
  } satisfies VectorStoresRollBackVectorStoreReindexRequest;

  try {
    const data = await api.vectorStoresRollBackVectorStoreReindex(body);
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
| **vectorStoreId** | `string` |  | [Defaults to `undefined`] |
| **reindexId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**VectorStoreReindexObject**](VectorStoreReindexObject.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **400** | The earlier model does not resolve any more, or makes no embeddings. |  -  |
| **402** | The model has no price where one is required, or the balance is too low. |  -  |
| **403** | The key lacks files:read or inference:run, may not use the earlier model, or a budget does not cover the files added since, or making the earlier index where the store had no file before. |  -  |
| **404** | The key reaches no such vector store or re-index. |  -  |
| **409** | The re-index has not completed, its old index was deleted or its time is over, the store has changed index again since or already uses the earlier model, another re-index is under way, or the store is being deleted. |  -  |
| **422** | Validation Error |  -  |
| **429** | The key is over its rate limit. Retry-After gives the wait in seconds. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## vectorStoresSearchVectorStore

> VectorStoreSearchResultsPage vectorStoresSearchVectorStore(vectorStoreId, vectorStoreSearchRequest)

Search Vector Store

Search a vector store for the chunks most relevant to &#x60;&#x60;query&#x60;&#x60;. One result per matching chunk, best first.  The key needs &#x60;&#x60;files:read&#x60;&#x60; and &#x60;&#x60;inference:run&#x60;&#x60; as well (403 otherwise): results carry the files\&#39; text, and the query is embedded with the model the store is pinned to and billed as the key\&#39;s own embeddings call, under the same budgets and model rules. A key that reaches the store reads the text of every file attached to it, whoever attached it, as long as the Files API still serves the file (a deleted or expired file is not searched). Hybrid search runs where the database supports it, vector search otherwise; &#x60;&#x60;search_mode&#x60;&#x60; says which ran. Filters support &#x60;&#x60;eq&#x60;&#x60; and &#x60;&#x60;in&#x60;&#x60;, joined by &#x60;&#x60;and&#x60;&#x60; and &#x60;&#x60;or&#x60;&#x60;, on the attributes each file has now; other operators answer 400. Only chunks of completed files are returned. &#x60;&#x60;rewrite_query: true&#x60;&#x60;, a query longer than 8000 characters and a list of more than one query answer 400. Every &#x60;&#x60;ranker&#x60;&#x60; means the database\&#39;s own order: Otari does not re-rank.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresSearchVectorStoreRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    vectorStoreId: vectorStoreId_example,
    // VectorStoreSearchRequest
    vectorStoreSearchRequest: ...,
  } satisfies VectorStoresSearchVectorStoreRequest;

  try {
    const data = await api.vectorStoresSearchVectorStore(body);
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
| **vectorStoreId** | `string` |  | [Defaults to `undefined`] |
| **vectorStoreSearchRequest** | [VectorStoreSearchRequest](VectorStoreSearchRequest.md) |  | |

### Return type

[**VectorStoreSearchResultsPage**](VectorStoreSearchResultsPage.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **400** | An option or filter Otari does not serve, or a query it refuses. |  -  |
| **403** | The key lacks files:read or inference:run, or the embeddings call was refused. |  -  |
| **404** | The key reaches no such vector store. |  -  |
| **409** | The store is being deleted, its embedding model no longer resolves, or its collection or the query\&#39;s vector cannot serve this search (dimension or keyword index). |  -  |
| **422** | Validation Error |  -  |
| **429** | The key is over its rate limit. Retry-After gives the wait in seconds. |  -  |
| **502** | The vector database is no longer configured or has changed, refused the request, could not be reached or has lost the collection; or the embedding model returned no vector. |  -  |
| **504** | The vector database part of the search ran past its deadline. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## vectorStoresTestVectorDatabaseConnection

> VectorDatabaseConnectionPublic vectorStoresTestVectorDatabaseConnection(workspaceId)

Test Vector Database Connection

Ask the database what it can do and record the answer. Workspace owners and admins only.  An unreachable database is a failed test, not an error: &#x60;&#x60;last_probe.ok&#x60;&#x60; is false and &#x60;&#x60;last_probe.error&#x60;&#x60; names the kind of failure.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresTestVectorDatabaseConnectionRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies VectorStoresTestVectorDatabaseConnectionRequest;

  try {
    const data = await api.vectorStoresTestVectorDatabaseConnection(body);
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

[**VectorDatabaseConnectionPublic**](VectorDatabaseConnectionPublic.md)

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


## vectorStoresUpdateVectorDatabaseConnection

> VectorDatabaseConnectionPublic vectorStoresUpdateVectorDatabaseConnection(workspaceId, vectorDatabaseConnectionUpdate)

Update Vector Database Connection

Change the fields sent. Workspace owners and admins only.  A new &#x60;&#x60;api_base&#x60;&#x60; on a connection that holds a key needs that key in the same request.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresUpdateVectorDatabaseConnectionRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // VectorDatabaseConnectionUpdate
    vectorDatabaseConnectionUpdate: ...,
  } satisfies VectorStoresUpdateVectorDatabaseConnectionRequest;

  try {
    const data = await api.vectorStoresUpdateVectorDatabaseConnection(body);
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
| **vectorDatabaseConnectionUpdate** | [VectorDatabaseConnectionUpdate](VectorDatabaseConnectionUpdate.md) |  | |

### Return type

[**VectorDatabaseConnectionPublic**](VectorDatabaseConnectionPublic.md)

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


## vectorStoresUpdateVectorStoreFile

> VectorStoreFileObject vectorStoresUpdateVectorStoreFile(vectorStoreId, fileId, vectorStoreFileUpdateRequest)

Update Vector Store File

Replace the attributes of a file attached to a vector store.  This changes Otari\&#39;s record of the file. The file\&#39;s chunks in the vector database keep the attributes it had when they were written: remove the file and attach it again to change those.

### Example

```ts
import {
  Configuration,
  VectorStoresApi,
} from '';
import type { VectorStoresUpdateVectorStoreFileRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VectorStoresApi(config);

  const body = {
    // string
    vectorStoreId: vectorStoreId_example,
    // string
    fileId: fileId_example,
    // VectorStoreFileUpdateRequest
    vectorStoreFileUpdateRequest: ...,
  } satisfies VectorStoresUpdateVectorStoreFileRequest;

  try {
    const data = await api.vectorStoresUpdateVectorStoreFile(body);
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
| **vectorStoreId** | `string` |  | [Defaults to `undefined`] |
| **fileId** | `string` |  | [Defaults to `undefined`] |
| **vectorStoreFileUpdateRequest** | [VectorStoreFileUpdateRequest](VectorStoreFileUpdateRequest.md) |  | |

### Return type

[**VectorStoreFileObject**](VectorStoreFileObject.md)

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


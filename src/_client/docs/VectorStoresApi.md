# VectorStoresApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**vectorStoresCreateVectorStore**](VectorStoresApi.md#vectorstorescreatevectorstore) | **POST** /api/v1/vector_stores | Create Vector Store |
| [**vectorStoresCreateVectorStoreFile**](VectorStoresApi.md#vectorstorescreatevectorstorefile) | **POST** /api/v1/vector_stores/{vector_store_id}/files | Create Vector Store File |
| [**vectorStoresDeleteManagedVectorStore**](VectorStoresApi.md#vectorstoresdeletemanagedvectorstore) | **DELETE** /api/v1/workspaces/{workspace_id}/vector-stores/{vector_store_id} | Delete Managed Vector Store |
| [**vectorStoresDeleteVectorDatabaseConnection**](VectorStoresApi.md#vectorstoresdeletevectordatabaseconnection) | **DELETE** /api/v1/workspaces/{workspace_id}/vector-database | Delete Vector Database Connection |
| [**vectorStoresDeleteVectorStore**](VectorStoresApi.md#vectorstoresdeletevectorstore) | **DELETE** /api/v1/vector_stores/{vector_store_id} | Delete Vector Store |
| [**vectorStoresDeleteVectorStoreFile**](VectorStoresApi.md#vectorstoresdeletevectorstorefile) | **DELETE** /api/v1/vector_stores/{vector_store_id}/files/{file_id} | Delete Vector Store File |
| [**vectorStoresForgetVectorStore**](VectorStoresApi.md#vectorstoresforgetvectorstore) | **POST** /api/v1/workspaces/{workspace_id}/vector-stores/{vector_store_id}/forget | Forget Vector Store |
| [**vectorStoresGetVectorDatabaseConnection**](VectorStoresApi.md#vectorstoresgetvectordatabaseconnection) | **GET** /api/v1/workspaces/{workspace_id}/vector-database | Get Vector Database Connection |
| [**vectorStoresGetVectorStore**](VectorStoresApi.md#vectorstoresgetvectorstore) | **GET** /api/v1/vector_stores/{vector_store_id} | Get Vector Store |
| [**vectorStoresGetVectorStoreFile**](VectorStoresApi.md#vectorstoresgetvectorstorefile) | **GET** /api/v1/vector_stores/{vector_store_id}/files/{file_id} | Get Vector Store File |
| [**vectorStoresListAllForgottenVectorStores**](VectorStoresApi.md#vectorstoreslistallforgottenvectorstores) | **GET** /api/v1/forgotten-vector-stores | List All Forgotten Vector Stores |
| [**vectorStoresListForgottenVectorStores**](VectorStoresApi.md#vectorstoreslistforgottenvectorstores) | **GET** /api/v1/workspaces/{workspace_id}/vector-stores/forgotten | List Forgotten Vector Stores |
| [**vectorStoresListManagedVectorStores**](VectorStoresApi.md#vectorstoreslistmanagedvectorstores) | **GET** /api/v1/workspaces/{workspace_id}/vector-stores | List Managed Vector Stores |
| [**vectorStoresListVectorStoreFiles**](VectorStoresApi.md#vectorstoreslistvectorstorefiles) | **GET** /api/v1/vector_stores/{vector_store_id}/files | List Vector Store Files |
| [**vectorStoresListVectorStores**](VectorStoresApi.md#vectorstoreslistvectorstores) | **GET** /api/v1/vector_stores | List Vector Stores |
| [**vectorStoresModifyVectorStore**](VectorStoresApi.md#vectorstoresmodifyvectorstore) | **POST** /api/v1/vector_stores/{vector_store_id} | Modify Vector Store |
| [**vectorStoresPutVectorDatabaseConnection**](VectorStoresApi.md#vectorstoresputvectordatabaseconnection) | **PUT** /api/v1/workspaces/{workspace_id}/vector-database | Put Vector Database Connection |
| [**vectorStoresSearchVectorStore**](VectorStoresApi.md#vectorstoressearchvectorstore) | **POST** /api/v1/vector_stores/{vector_store_id}/search | Search Vector Store |
| [**vectorStoresTestVectorDatabaseConnection**](VectorStoresApi.md#vectorstorestestvectordatabaseconnection) | **POST** /api/v1/workspaces/{workspace_id}/vector-database/test | Test Vector Database Connection |
| [**vectorStoresUpdateVectorDatabaseConnection**](VectorStoresApi.md#vectorstoresupdatevectordatabaseconnection) | **PATCH** /api/v1/workspaces/{workspace_id}/vector-database | Update Vector Database Connection |
| [**vectorStoresUpdateVectorStoreFile**](VectorStoresApi.md#vectorstoresupdatevectorstorefile) | **POST** /api/v1/vector_stores/{vector_store_id}/files/{file_id} | Update Vector Store File |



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

Attach a file to a vector store. The file must be one the Files API serves this key, and the key must hold &#x60;&#x60;vector-stores:write&#x60;&#x60;, &#x60;&#x60;files:read&#x60;&#x60; and &#x60;&#x60;inference:run&#x60;&#x60; (403 otherwise), since the file is embedded on its behalf.  The file is queued for ingestion and answered as &#x60;&#x60;in_progress&#x60;&#x60;. Attaching again a file whose ingestion failed on something that may pass (a timeout, an outage, a spent budget) resumes it after the chunks already embedded, while they are kept (&#x60;&#x60;vector_store_ingestion_kept_chunks_days&#x60;&#x60;). Omit both &#x60;&#x60;chunking_strategy&#x60;&#x60; and &#x60;&#x60;attributes&#x60;&#x60; to resume: a request with either one answers 409. A resume starts from the first chunk, so every chunk is embedded, and billed, again, when a write anywhere in the last attempt went unconfirmed, when the worker died on the file\&#39;s last try, or when the file\&#39;s text, attributes or chunking changed since the last chunks were kept.  Attaching again answers 409 after every other failure: the file itself was refused; the key is gone, revoked, expired, short of a scope or now another user\&#39;s; a country list or the provider refused the call; the model refuses the store\&#39;s dimension or no longer resolves; or the store\&#39;s collection is missing or does not match. It also does once the retention sweep has started deleting the kept chunks. Remove the file and attach it anew. A file or store whose removal is under way answers 409 until that removal is finished.  A store is pinned to the model its embedding model name first reached for a file. Once that model no longer resolves on the deployment (its provider instance removed, say), each file fails at its next embedding call, Otari tries to delete its chunks, and attaching it again answers 409 like any failure that cannot pass. A file that fails this way part way through was already billed for the batches embedded before it.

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


## vectorStoresDeleteManagedVectorStore

> VectorStoreDeleted vectorStoresDeleteManagedVectorStore(workspaceId, vectorStoreId)

Delete Managed Vector Store

Delete any vector store of the workspace, private ones included. Workspace owners and admins only.  The same delete as &#x60;&#x60;DELETE /vector_stores/{id}&#x60;&#x60;: the collection in the vector database first, then Otari\&#39;s records, and a 502 that keeps the records when the database does not confirm the drop.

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
| **502** | The vector database could not be reached or did not confirm the delete. Otari kept its records and could not confirm what the database did. |  -  |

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

Delete a vector store: its collection in the vector database first, then Otari\&#39;s records of it.  The store is marked as being deleted first, which stops its ingestion, and its collection is dropped at once. A write sent before may still create it again; Otari records that it may, but cleans nothing up yet. If the database cannot be reached or does not confirm the drop, the answer is 502 and Otari keeps its records of the store, still marked: make the same delete request again to finish it. Until then attaching a file answers 409. A store with no recorded collection holds no chunks, so it is deleted whether or not its database answers; a collection that may be there all the same is dropped if it can be, and logged if not. The files themselves stay in the Files API.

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
| **502** | The vector database could not be reached or did not confirm the delete. Otari kept its records and could not confirm what the database did. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## vectorStoresDeleteVectorStoreFile

> VectorStoreFileDeleted vectorStoresDeleteVectorStoreFile(vectorStoreId, fileId)

Delete Vector Store File

Remove a file from a vector store: its chunks in the vector database first, then Otari\&#39;s records of them.  The file is marked as being removed first, which stops its ingestion, and its chunks are deleted at once. A write sent before may still land and stay there; Otari records that it may, but cleans nothing up yet. If the database cannot be reached or does not confirm the removal, the answer is 502 and Otari keeps the file attached, still marked: make the same request again to finish it. Until then attaching it again answers 409. The file itself stays in the Files API.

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
| **502** | The vector database could not be reached or did not confirm the removal. Otari kept its records and could not confirm what the database did. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## vectorStoresForgetVectorStore

> ForgottenVectorStorePublic vectorStoresForgetVectorStore(workspaceId, vectorStoreId)

Forget Vector Store

Remove Otari\&#39;s records of a store without reaching its vector database. Workspace owners and admins only.  For a store whose database is gone for good, which &#x60;&#x60;DELETE /vector_stores/{id}&#x60;&#x60; refuses (502) to delete. The store, its files, chunk ids and jobs are removed, so its connection and workspace can be deleted afterward. Nothing in the database is deleted: the answer, kept and listed under &#x60;&#x60;/forgotten&#x60;&#x60;, names the collections where chunks may remain and the connection with its address, or, for a store on a former deployment database, only the provider. A store on the deployment\&#39;s database while that is still configured is refused (409).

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


## vectorStoresModifyVectorStore

> VectorStoreObject vectorStoresModifyVectorStore(vectorStoreId, vectorStoreUpdateRequest)

Modify Vector Store

Change a vector store\&#39;s name, metadata, expiry or visibility. Its embedding model cannot be changed (400).  Only the store\&#39;s creator may change &#x60;&#x60;visibility&#x60;&#x60;; anyone else may not (403), and nothing is changed. Sending the visibility the store already has changes nothing and is accepted from anyone who reaches it. A shared store turns private only once every file in it is the creator\&#39;s own in the Files API (409 otherwise): remove the files others attached first.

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

Connect the workspace\&#39;s vector database, or replace the connection. Workspace owners and admins only.  &#x60;&#x60;api_base&#x60;&#x60; must reach public addresses only. A connection that vector stores use cannot move to another database; only its key and defaults can change.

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


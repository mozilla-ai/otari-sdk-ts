# TinfoilApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**tinfoilTinfoilAttestation**](TinfoilApi.md#tinfoiltinfoilattestation) | **GET** /api/v1/tinfoil/attestation | Tinfoil Attestation |
| [**tinfoilTinfoilEnclaveAttestation**](TinfoilApi.md#tinfoiltinfoilenclaveattestation) | **POST** /api/v1/tinfoil/attestation | Tinfoil Enclave Attestation |
| [**tinfoilTinfoilRelay**](TinfoilApi.md#tinfoiltinfoilrelay) | **POST** /api/v1/tinfoil/{path} | Tinfoil Relay |



## tinfoilTinfoilAttestation

> any tinfoilTinfoilAttestation()

Tinfoil Attestation

Relay Tinfoil\&#39;s attestation bundle to a client, which verifies it against AMD\&#39;s root and Sigstore.  Unauthenticated, as Tinfoil\&#39;s SDKs fetch it without a credential, and it is public: the only upstream it reaches is Tinfoil\&#39;s bundle service.

### Example

```ts
import {
  Configuration,
  TinfoilApi,
} from '';
import type { TinfoilTinfoilAttestationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new TinfoilApi(config);

  try {
    const data = await api.tinfoilTinfoilAttestation();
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

**any**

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


## tinfoilTinfoilEnclaveAttestation

> any tinfoilTinfoilEnclaveAttestation()

Tinfoil Enclave Attestation

Relay the attestation bundle of the enclave or repository a client names, as the GET does for the default.

### Example

```ts
import {
  Configuration,
  TinfoilApi,
} from '';
import type { TinfoilTinfoilEnclaveAttestationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new TinfoilApi(config);

  try {
    const data = await api.tinfoilTinfoilEnclaveAttestation();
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

**any**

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


## tinfoilTinfoilRelay

> any tinfoilTinfoilRelay(path)

Tinfoil Relay

Relay one encrypted request to a Tinfoil enclave and stream its encrypted answer back.

### Example

```ts
import {
  Configuration,
  TinfoilApi,
} from '';
import type { TinfoilTinfoilRelayRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new TinfoilApi(config);

  const body = {
    // string
    path: path_example,
  } satisfies TinfoilTinfoilRelayRequest;

  try {
    const data = await api.tinfoilTinfoilRelay(body);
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
| **path** | `string` |  | [Defaults to `undefined`] |

### Return type

**any**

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


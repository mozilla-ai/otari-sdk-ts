
# EnclaveAttestationRecord

The attestation of the Tinfoil enclave a private request was relayed to, as its row recorded it.  Otari verified it with Tinfoil\'s SDK, and checked that the TLS key the enclave presented is the one it names, before sending the request.

## Properties

Name | Type
------------ | -------------
`configRepo` | string
`host` | string
`hpkePublicKey` | string
`measurement` | string
`measurementType` | string
`releaseDigest` | string
`releaseTag` | string
`tlsPublicKey` | string
`verifiedAt` | string
`verifier` | string

## Example

```typescript
import type { EnclaveAttestationRecord } from ''

// TODO: Update the object below with actual values
const example = {
  "configRepo": null,
  "host": null,
  "hpkePublicKey": null,
  "measurement": null,
  "measurementType": null,
  "releaseDigest": null,
  "releaseTag": null,
  "tlsPublicKey": null,
  "verifiedAt": null,
  "verifier": null,
} satisfies EnclaveAttestationRecord

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as EnclaveAttestationRecord
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



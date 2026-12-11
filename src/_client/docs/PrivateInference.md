
# PrivateInference

How a client uses this offering privately: it encrypts for the enclave, and Otari cannot read it.

## Properties

Name | Type
------------ | -------------
`model` | string
`protocol` | string
`provider` | string
`relay` | string

## Example

```typescript
import type { PrivateInference } from ''

// TODO: Update the object below with actual values
const example = {
  "model": null,
  "protocol": null,
  "provider": null,
  "relay": null,
} satisfies PrivateInference

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PrivateInference
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



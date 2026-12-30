
# VectorDatabaseConnectionUpdate

A change to a connection. Only the fields sent change; ``null`` clears an optional one.  A new ``api_base`` on a connection that holds a key needs that key again in the same request, since the next call would send it to the new address.

## Properties

Name | Type
------------ | -------------
`apiBase` | string
`apiKey` | string
`caCertificate` | string
`defaultEmbeddingDimension` | number
`defaultEmbeddingModel` | string
`provider` | string
`region` | string

## Example

```typescript
import type { VectorDatabaseConnectionUpdate } from ''

// TODO: Update the object below with actual values
const example = {
  "apiBase": null,
  "apiKey": null,
  "caCertificate": null,
  "defaultEmbeddingDimension": null,
  "defaultEmbeddingModel": null,
  "provider": null,
  "region": null,
} satisfies VectorDatabaseConnectionUpdate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as VectorDatabaseConnectionUpdate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)




# VectorDatabaseConnectionWrite

A workspace\'s vector database, as a person connects it.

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
import type { VectorDatabaseConnectionWrite } from ''

// TODO: Update the object below with actual values
const example = {
  "apiBase": null,
  "apiKey": null,
  "caCertificate": null,
  "defaultEmbeddingDimension": null,
  "defaultEmbeddingModel": null,
  "provider": null,
  "region": null,
} satisfies VectorDatabaseConnectionWrite

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as VectorDatabaseConnectionWrite
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



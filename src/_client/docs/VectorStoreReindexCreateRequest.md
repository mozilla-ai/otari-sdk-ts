
# VectorStoreReindexCreateRequest


## Properties

Name | Type
------------ | -------------
`embeddingDimension` | number
`embeddingModel` | string
`skipFailedFiles` | boolean

## Example

```typescript
import type { VectorStoreReindexCreateRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "embeddingDimension": null,
  "embeddingModel": null,
  "skipFailedFiles": null,
} satisfies VectorStoreReindexCreateRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as VectorStoreReindexCreateRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



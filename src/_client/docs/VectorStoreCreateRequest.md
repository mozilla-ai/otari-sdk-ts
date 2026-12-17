
# VectorStoreCreateRequest

OpenAI\'s create request, plus the embedding model the store is pinned to.

## Properties

Name | Type
------------ | -------------
`chunkingStrategy` | [VectorStoreCreateRequestChunkingStrategy](VectorStoreCreateRequestChunkingStrategy.md)
`embeddingDimension` | number
`embeddingModel` | string
`expiresAfter` | [ExpiresAfter](ExpiresAfter.md)
`fileIds` | Array&lt;string&gt;
`metadata` | { [key: string]: string; }
`name` | string
`visibility` | string

## Example

```typescript
import type { VectorStoreCreateRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "chunkingStrategy": null,
  "embeddingDimension": null,
  "embeddingModel": null,
  "expiresAfter": null,
  "fileIds": null,
  "metadata": null,
  "name": null,
  "visibility": null,
} satisfies VectorStoreCreateRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as VectorStoreCreateRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



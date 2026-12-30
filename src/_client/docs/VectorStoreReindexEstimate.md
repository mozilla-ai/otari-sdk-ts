
# VectorStoreReindexEstimate

What re-indexing a store would take. Nothing is started, sent or spent.

## Properties

Name | Type
------------ | -------------
`estimatedCostUsd` | string
`estimatedIndexBytes` | number
`estimatedTokens` | number
`fileCount` | number
`from` | [EmbeddingSettings](EmbeddingSettings.md)
`object` | string
`passagesSplitAboveTokens` | number
`searchAccess` | [SearchAccess](SearchAccess.md)
`to` | [EmbeddingSettings](EmbeddingSettings.md)
`vectorStoreId` | string

## Example

```typescript
import type { VectorStoreReindexEstimate } from ''

// TODO: Update the object below with actual values
const example = {
  "estimatedCostUsd": null,
  "estimatedIndexBytes": null,
  "estimatedTokens": null,
  "fileCount": null,
  "from": null,
  "object": null,
  "passagesSplitAboveTokens": null,
  "searchAccess": null,
  "to": null,
  "vectorStoreId": null,
} satisfies VectorStoreReindexEstimate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as VectorStoreReindexEstimate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



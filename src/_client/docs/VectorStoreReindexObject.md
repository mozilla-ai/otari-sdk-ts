
# VectorStoreReindexObject

One re-index of a store. ``old_index_kept_until`` is null while there is no old index to delete, and again once it is deleted or the store went back to it. ``rolls_back`` is the id of the re-index this one undoes, null for any other. ``search_access`` is only on the answer to a start or a ``roll_back``, a repeated one too, and null when the model does not resolve.

## Properties

Name | Type
------------ | -------------
`completedAt` | number
`costUsd` | string
`createdAt` | number
`error` | [ReindexError](ReindexError.md)
`estimatedCostUsd` | string
`fileCounts` | [FileCounts](FileCounts.md)
`from` | [EmbeddingSettings](EmbeddingSettings.md)
`id` | string
`object` | string
`oldIndexKeptUntil` | number
`rollsBack` | string
`searchAccess` | [SearchAccess](SearchAccess.md)
`skipFailedFiles` | boolean
`status` | string
`to` | [EmbeddingSettings](EmbeddingSettings.md)
`vectorStoreId` | string

## Example

```typescript
import type { VectorStoreReindexObject } from ''

// TODO: Update the object below with actual values
const example = {
  "completedAt": null,
  "costUsd": null,
  "createdAt": null,
  "error": null,
  "estimatedCostUsd": null,
  "fileCounts": null,
  "from": null,
  "id": null,
  "object": null,
  "oldIndexKeptUntil": null,
  "rollsBack": null,
  "searchAccess": null,
  "skipFailedFiles": null,
  "status": null,
  "to": null,
  "vectorStoreId": null,
} satisfies VectorStoreReindexObject

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as VectorStoreReindexObject
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



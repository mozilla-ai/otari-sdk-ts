
# WorkspaceReindexStore

One store in a re-index of the whole workspace. ``reindex`` is the one under way, whatever its target.

## Properties

Name | Type
------------ | -------------
`estimate` | [StoreMoveSize](StoreMoveSize.md)
`from` | [EmbeddingSettings](EmbeddingSettings.md)
`name` | string
`reindex` | [LastReindex](LastReindex.md)
`standing` | string
`vectorStoreId` | string

## Example

```typescript
import type { WorkspaceReindexStore } from ''

// TODO: Update the object below with actual values
const example = {
  "estimate": null,
  "from": null,
  "name": null,
  "reindex": null,
  "standing": null,
  "vectorStoreId": null,
} satisfies WorkspaceReindexStore

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as WorkspaceReindexStore
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



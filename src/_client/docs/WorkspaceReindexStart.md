
# WorkspaceReindexStart

What a start of the whole workspace did. ``store_counts`` and ``data`` are as the stores stand after it. With ``to_move`` above zero, some are left: the same call starts those, unless it started none and ``refusals`` has nothing but ``server_error`` after a few tries.

## Properties

Name | Type
------------ | -------------
`data` | [Array&lt;WorkspaceReindexStore&gt;](WorkspaceReindexStore.md)
`estimatedCostUsd` | string
`firstId` | string
`hasMore` | boolean
`lastId` | string
`object` | string
`refusals` | [Array&lt;WorkspaceReindexRefusal&gt;](WorkspaceReindexRefusal.md)
`searchAccess` | [SearchAccess](SearchAccess.md)
`started` | number
`storeCounts` | [StoreStandings](StoreStandings.md)
`to` | [EmbeddingSettings](EmbeddingSettings.md)

## Example

```typescript
import type { WorkspaceReindexStart } from ''

// TODO: Update the object below with actual values
const example = {
  "data": null,
  "estimatedCostUsd": null,
  "firstId": null,
  "hasMore": null,
  "lastId": null,
  "object": null,
  "refusals": null,
  "searchAccess": null,
  "started": null,
  "storeCounts": null,
  "to": null,
} satisfies WorkspaceReindexStart

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as WorkspaceReindexStart
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



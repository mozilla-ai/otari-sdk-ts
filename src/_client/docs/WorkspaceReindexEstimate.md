
# WorkspaceReindexEstimate

What moving every store the key reaches would take. The totals are of the stores still to move, whichever page is asked for. Nothing is started, sent or spent.

## Properties

Name | Type
------------ | -------------
`data` | [Array&lt;WorkspaceReindexStore&gt;](WorkspaceReindexStore.md)
`estimatedCostUsd` | string
`estimatedIndexBytes` | number
`estimatedTokens` | number
`fileCount` | number
`firstId` | string
`hasMore` | boolean
`lastId` | string
`object` | string
`passagesSplitAboveTokens` | number
`searchAccess` | [SearchAccess](SearchAccess.md)
`storeCounts` | [StoreStandings](StoreStandings.md)
`to` | [EmbeddingSettings](EmbeddingSettings.md)

## Example

```typescript
import type { WorkspaceReindexEstimate } from ''

// TODO: Update the object below with actual values
const example = {
  "data": null,
  "estimatedCostUsd": null,
  "estimatedIndexBytes": null,
  "estimatedTokens": null,
  "fileCount": null,
  "firstId": null,
  "hasMore": null,
  "lastId": null,
  "object": null,
  "passagesSplitAboveTokens": null,
  "searchAccess": null,
  "storeCounts": null,
  "to": null,
} satisfies WorkspaceReindexEstimate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as WorkspaceReindexEstimate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



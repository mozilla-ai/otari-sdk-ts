
# ManagedVectorStoreList

One page of a workspace\'s stores as its managers see them, in the vector store lists\' shape.

## Properties

Name | Type
------------ | -------------
`data` | [Array&lt;ManagedVectorStore&gt;](ManagedVectorStore.md)
`firstId` | string
`hasMore` | boolean
`lastId` | string
`object` | string

## Example

```typescript
import type { ManagedVectorStoreList } from ''

// TODO: Update the object below with actual values
const example = {
  "data": null,
  "firstId": null,
  "hasMore": null,
  "lastId": null,
  "object": null,
} satisfies ManagedVectorStoreList

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ManagedVectorStoreList
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



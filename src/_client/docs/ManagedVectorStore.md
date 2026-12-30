
# ManagedVectorStore

What a workspace manager is shown of a store, whatever its visibility: that it exists, never its files.  ``name`` is null for a private store: its creator chose the name, and a manager needs the id, size and creator to decide on a delete, not what the store is about. ``created_by`` is the user whose key created it, null for a store made before that was recorded or whose creator\'s account was deleted.

## Properties

Name | Type
------------ | -------------
`createdAt` | number
`createdBy` | string
`embeddingModel` | string
`fileCount` | number
`id` | string
`name` | string
`usageBytes` | number
`visibility` | string

## Example

```typescript
import type { ManagedVectorStore } from ''

// TODO: Update the object below with actual values
const example = {
  "createdAt": null,
  "createdBy": null,
  "embeddingModel": null,
  "fileCount": null,
  "id": null,
  "name": null,
  "usageBytes": null,
  "visibility": null,
} satisfies ManagedVectorStore

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ManagedVectorStore
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



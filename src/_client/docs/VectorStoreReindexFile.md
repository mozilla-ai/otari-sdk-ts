
# VectorStoreReindexFile

One file of a re-index. ``id`` is the file\'s own id. ``skipped`` says a failed one is left out for good, unless a resume asks for it again.

## Properties

Name | Type
------------ | -------------
`createdAt` | number
`id` | string
`lastError` | [LastError](LastError.md)
`object` | string
`reindexId` | string
`skipped` | boolean
`status` | string
`vectorStoreId` | string

## Example

```typescript
import type { VectorStoreReindexFile } from ''

// TODO: Update the object below with actual values
const example = {
  "createdAt": null,
  "id": null,
  "lastError": null,
  "object": null,
  "reindexId": null,
  "skipped": null,
  "status": null,
  "vectorStoreId": null,
} satisfies VectorStoreReindexFile

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as VectorStoreReindexFile
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



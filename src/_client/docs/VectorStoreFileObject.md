
# VectorStoreFileObject

One attached file in OpenAI\'s vector store file shape. ``id`` is the file\'s own id.

## Properties

Name | Type
------------ | -------------
`attributes` | [{ [key: string]: AttributesValue; }](AttributesValue.md)
`chunkingStrategy` | [StaticChunkingStrategy](StaticChunkingStrategy.md)
`createdAt` | number
`id` | string
`lastError` | [LastError](LastError.md)
`object` | string
`status` | string
`usageBytes` | number
`vectorStoreId` | string

## Example

```typescript
import type { VectorStoreFileObject } from ''

// TODO: Update the object below with actual values
const example = {
  "attributes": null,
  "chunkingStrategy": null,
  "createdAt": null,
  "id": null,
  "lastError": null,
  "object": null,
  "status": null,
  "usageBytes": null,
  "vectorStoreId": null,
} satisfies VectorStoreFileObject

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as VectorStoreFileObject
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



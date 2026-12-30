
# VectorStoreObject

One store in OpenAI\'s vector store shape.

## Properties

Name | Type
------------ | -------------
`createdAt` | number
`embeddingDimension` | number
`embeddingModel` | string
`expiresAfter` | [ExpiresAfter](ExpiresAfter.md)
`expiresAt` | number
`fileCounts` | [FileCounts](FileCounts.md)
`id` | string
`lastActiveAt` | number
`metadata` | { [key: string]: string; }
`name` | string
`object` | string
`reindex` | [LastReindex](LastReindex.md)
`status` | string
`usageBytes` | number
`visibility` | string

## Example

```typescript
import type { VectorStoreObject } from ''

// TODO: Update the object below with actual values
const example = {
  "createdAt": null,
  "embeddingDimension": null,
  "embeddingModel": null,
  "expiresAfter": null,
  "expiresAt": null,
  "fileCounts": null,
  "id": null,
  "lastActiveAt": null,
  "metadata": null,
  "name": null,
  "object": null,
  "reindex": null,
  "status": null,
  "usageBytes": null,
  "visibility": null,
} satisfies VectorStoreObject

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as VectorStoreObject
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



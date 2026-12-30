
# VectorDatabaseConnectionPublic

A workspace\'s connection as it is shown: never the key, only its last four characters.

## Properties

Name | Type
------------ | -------------
`apiBase` | string
`createdAt` | Date
`defaultEmbeddingDimension` | number
`defaultEmbeddingModel` | string
`hasApiKey` | boolean
`hasCaCertificate` | boolean
`id` | string
`last4` | string
`lastProbe` | [ConnectionProbe](ConnectionProbe.md)
`notice` | string
`provider` | string
`region` | string
`updatedAt` | Date
`workspaceId` | string

## Example

```typescript
import type { VectorDatabaseConnectionPublic } from ''

// TODO: Update the object below with actual values
const example = {
  "apiBase": null,
  "createdAt": null,
  "defaultEmbeddingDimension": null,
  "defaultEmbeddingModel": null,
  "hasApiKey": null,
  "hasCaCertificate": null,
  "id": null,
  "last4": null,
  "lastProbe": null,
  "notice": null,
  "provider": null,
  "region": null,
  "updatedAt": null,
  "workspaceId": null,
} satisfies VectorDatabaseConnectionPublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as VectorDatabaseConnectionPublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



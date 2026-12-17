
# ForgottenVectorStorePublic

What forgetting a store left behind: where its chunks may still be, and who forgot it when.  ``api_base`` is the connection\'s, without any query, fragment or user info it carried. For a store on a former deployment database there is no connection: ``connection_id`` and ``api_base`` are null, and ``provider`` is the only address it gives. ``visibility`` and ``created_by`` are the store\'s when it was forgotten; ``created_by`` is shown to workspace owners and admins only, and null for anyone else. The name of a private store is never recorded, so ``vector_store_name`` is null for one as it is for a store never named.

## Properties

Name | Type
------------ | -------------
`apiBase` | string
`collectionNames` | Array&lt;string&gt;
`connectionId` | string
`createdBy` | string
`forgottenAt` | Date
`forgottenBy` | string
`id` | string
`provider` | string
`vectorStoreId` | string
`vectorStoreName` | string
`visibility` | string
`workspaceId` | string

## Example

```typescript
import type { ForgottenVectorStorePublic } from ''

// TODO: Update the object below with actual values
const example = {
  "apiBase": null,
  "collectionNames": null,
  "connectionId": null,
  "createdBy": null,
  "forgottenAt": null,
  "forgottenBy": null,
  "id": null,
  "provider": null,
  "vectorStoreId": null,
  "vectorStoreName": null,
  "visibility": null,
  "workspaceId": null,
} satisfies ForgottenVectorStorePublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ForgottenVectorStorePublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



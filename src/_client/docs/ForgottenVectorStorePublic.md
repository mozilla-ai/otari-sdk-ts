
# ForgottenVectorStorePublic

What Otari left in a vector database and no longer tries to delete: where the chunks may still be, and who forgot them when.  A workspace manager forgetting a store leaves a record with ``reason`` null and ``forgotten_by`` the manager. A removal Otari gave up on leaves one with ``forgotten_by`` ``otari`` and ``reason`` saying why: ``connection_removed`` (the workspace\'s connection was gone with nothing kept of it), ``database_changed`` (the deployment\'s database is no longer the store\'s), ``database_not_allowed`` (the deployment does not allow workspaces a database of this kind, so it was not contacted) or ``unreachable`` (the database could not be reached for a day). With ``file_id`` set, the record is of that file\'s chunks in the listed collections, those whose ``ingestion_id`` is one of ``generations``; without, of the collections whole.  ``api_base`` is the connection\'s, without any query, fragment or user info it carried. For a store on a former deployment database there is no connection: ``connection_id`` and ``api_base`` are null, and ``provider`` is the only address it gives. ``visibility`` and ``created_by`` are the store\'s when it was forgotten; ``created_by`` is shown to workspace owners and admins only, and null for anyone else. The name of a private store is never recorded, so ``vector_store_name`` is null for one as it is for a store never named.

## Properties

Name | Type
------------ | -------------
`apiBase` | string
`collectionNames` | Array&lt;string&gt;
`connectionId` | string
`createdBy` | string
`fileId` | string
`forgottenAt` | Date
`forgottenBy` | string
`generations` | Array&lt;string&gt;
`id` | string
`provider` | string
`reason` | [RemovalGivenUp](RemovalGivenUp.md)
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
  "fileId": null,
  "forgottenAt": null,
  "forgottenBy": null,
  "generations": null,
  "id": null,
  "provider": null,
  "reason": null,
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



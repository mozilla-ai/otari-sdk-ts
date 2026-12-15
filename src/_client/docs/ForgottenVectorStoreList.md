
# ForgottenVectorStoreList

One page of records, in the shape the vector store lists use: ids are the records\' own.

## Properties

Name | Type
------------ | -------------
`data` | [Array&lt;ForgottenVectorStorePublic&gt;](ForgottenVectorStorePublic.md)
`firstId` | string
`hasMore` | boolean
`lastId` | string

## Example

```typescript
import type { ForgottenVectorStoreList } from ''

// TODO: Update the object below with actual values
const example = {
  "data": null,
  "firstId": null,
  "hasMore": null,
  "lastId": null,
} satisfies ForgottenVectorStoreList

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ForgottenVectorStoreList
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



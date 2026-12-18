
# VectorStoreSearchResult

One matching chunk. A file with several matching chunks appears once per chunk.

## Properties

Name | Type
------------ | -------------
`attributes` | [{ [key: string]: AttributesValue; }](AttributesValue.md)
`content` | [Array&lt;VectorStoreSearchContent&gt;](VectorStoreSearchContent.md)
`fileId` | string
`filename` | string
`score` | number

## Example

```typescript
import type { VectorStoreSearchResult } from ''

// TODO: Update the object below with actual values
const example = {
  "attributes": null,
  "content": null,
  "fileId": null,
  "filename": null,
  "score": null,
} satisfies VectorStoreSearchResult

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as VectorStoreSearchResult
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



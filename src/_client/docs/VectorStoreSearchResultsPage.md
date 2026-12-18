
# VectorStoreSearchResultsPage


## Properties

Name | Type
------------ | -------------
`data` | [Array&lt;VectorStoreSearchResult&gt;](VectorStoreSearchResult.md)
`hasMore` | boolean
`incomplete` | boolean
`nextPage` | string
`object` | string
`searchMode` | string
`searchQuery` | Array&lt;string&gt;

## Example

```typescript
import type { VectorStoreSearchResultsPage } from ''

// TODO: Update the object below with actual values
const example = {
  "data": null,
  "hasMore": null,
  "incomplete": null,
  "nextPage": null,
  "object": null,
  "searchMode": null,
  "searchQuery": null,
} satisfies VectorStoreSearchResultsPage

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as VectorStoreSearchResultsPage
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



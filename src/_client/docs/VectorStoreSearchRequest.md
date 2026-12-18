
# VectorStoreSearchRequest

OpenAI\'s vector store search request, with Otari\'s ``search_mode``.

## Properties

Name | Type
------------ | -------------
`filters` | [Filters](Filters.md)
`maxNumResults` | number
`query` | [Query](Query.md)
`rankingOptions` | [RankingOptions](RankingOptions.md)
`rewriteQuery` | boolean
`searchMode` | string

## Example

```typescript
import type { VectorStoreSearchRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "filters": null,
  "maxNumResults": null,
  "query": null,
  "rankingOptions": null,
  "rewriteQuery": null,
  "searchMode": null,
} satisfies VectorStoreSearchRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as VectorStoreSearchRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)




# SearchToolsResponse

A page of stored instances and all config instances for the requested kind.

## Properties

Name | Type
------------ | -------------
`config` | [Array&lt;ConfigSearchToolSchema&gt;](ConfigSearchToolSchema.md)
`hasMore` | boolean
`stored` | [Array&lt;ListedSearchToolSchema&gt;](ListedSearchToolSchema.md)
`storedTotal` | number

## Example

```typescript
import type { SearchToolsResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "config": null,
  "hasMore": null,
  "stored": null,
  "storedTotal": null,
} satisfies SearchToolsResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SearchToolsResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



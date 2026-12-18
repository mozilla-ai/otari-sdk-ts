
# RankingOptions

OpenAI\'s ranking options. Otari has no re-ranker, so every ``ranker`` means the database\'s own order.

## Properties

Name | Type
------------ | -------------
`ranker` | string
`scoreThreshold` | number

## Example

```typescript
import type { RankingOptions } from ''

// TODO: Update the object below with actual values
const example = {
  "ranker": null,
  "scoreThreshold": null,
} satisfies RankingOptions

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as RankingOptions
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)




# OfferingRatesRecord

An offering\'s list rates in USD per million tokens when the request was routed.

## Properties

Name | Type
------------ | -------------
`cacheReadPerMillion` | number
`cacheWritePerMillion` | number
`inputPerMillion` | number
`outputPerMillion` | number

## Example

```typescript
import type { OfferingRatesRecord } from ''

// TODO: Update the object below with actual values
const example = {
  "cacheReadPerMillion": null,
  "cacheWritePerMillion": null,
  "inputPerMillion": null,
  "outputPerMillion": null,
} satisfies OfferingRatesRecord

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OfferingRatesRecord
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



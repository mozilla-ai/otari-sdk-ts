
# StoredPricingTier

A tier read back from a price row, held to no bound its writer did not have.  A read shape rather than ``PricingTier``, deliberately: a tier stored before its rates were bounded must still list, and validating it on read would turn an old row into a 500 on a listing nobody could then repair through it. The write shapes are ``PricingTier`` and ``PricingTierConfig``.

## Properties

Name | Type
------------ | -------------
`cacheReadPricePerMillion` | number
`cacheWritePricePerMillion` | number
`inputPricePerMillion` | number
`minInputTokens` | number
`outputPricePerMillion` | number

## Example

```typescript
import type { StoredPricingTier } from ''

// TODO: Update the object below with actual values
const example = {
  "cacheReadPricePerMillion": null,
  "cacheWritePricePerMillion": null,
  "inputPricePerMillion": null,
  "minInputTokens": null,
  "outputPricePerMillion": null,
} satisfies StoredPricingTier

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as StoredPricingTier
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



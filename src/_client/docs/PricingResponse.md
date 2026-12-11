
# PricingResponse

Response model for model pricing.

## Properties

Name | Type
------------ | -------------
`cacheReadPricePerMillion` | number
`cacheWritePricePerMillion` | number
`createdAt` | string
`effectiveAt` | string
`inputPricePerMillion` | number
`kind` | string
`modelKey` | string
`origin` | string
`outputPricePerMillion` | number
`pricePerRequest` | number
`pricingTiers` | [Array&lt;StoredPricingTier&gt;](StoredPricingTier.md)
`rates` | { [key: string]: any; }
`unit` | string
`updatedAt` | string

## Example

```typescript
import type { PricingResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "cacheReadPricePerMillion": null,
  "cacheWritePricePerMillion": null,
  "createdAt": null,
  "effectiveAt": null,
  "inputPricePerMillion": null,
  "kind": null,
  "modelKey": null,
  "origin": null,
  "outputPricePerMillion": null,
  "pricePerRequest": null,
  "pricingTiers": null,
  "rates": null,
  "unit": null,
  "updatedAt": null,
} satisfies PricingResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PricingResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)




# CatalogOffering

One way this deployment can call a model: a selector on a provider.

## Properties

Name | Type
------------ | -------------
`contextWindow` | number
`credential` | [CatalogCredential](CatalogCredential.md)
`dataLocations` | Array&lt;string&gt;
`discovered` | boolean
`endpoints` | Array&lt;string&gt;
`filteredBy` | string
`maxOutputTokens` | number
`metadataInputPricePerMillion` | number
`metadataOutputPricePerMillion` | number
`metadataOverride` | [ModelMetadataOverrideRequest](ModelMetadataOverrideRequest.md)
`priceReference` | string
`priceSource` | string
`pricing` | [ModelPricingInfo](ModelPricingInfo.md)
`privateInference` | [PrivateInference](PrivateInference.md)
`provider` | string
`providerFiltered` | boolean
`providerType` | string
`quantization` | string
`selector` | string
`shortSelector` | string
`speed7d` | [OfferingSpeedInfo](OfferingSpeedInfo.md)
`zeroDataRetention` | boolean

## Example

```typescript
import type { CatalogOffering } from ''

// TODO: Update the object below with actual values
const example = {
  "contextWindow": null,
  "credential": null,
  "dataLocations": null,
  "discovered": null,
  "endpoints": null,
  "filteredBy": null,
  "maxOutputTokens": null,
  "metadataInputPricePerMillion": null,
  "metadataOutputPricePerMillion": null,
  "metadataOverride": null,
  "priceReference": null,
  "priceSource": null,
  "pricing": null,
  "privateInference": null,
  "provider": null,
  "providerFiltered": null,
  "providerType": null,
  "quantization": null,
  "selector": null,
  "shortSelector": null,
  "speed7d": null,
  "zeroDataRetention": null,
} satisfies CatalogOffering

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CatalogOffering
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)




# ProviderFilterPreview

What the organization could call with the filters sent, and every provider and maker they can name.

## Properties

Name | Type
------------ | -------------
`keptModels` | number
`providers` | [Array&lt;ProviderFilterOption&gt;](ProviderFilterOption.md)
`totalModels` | number
`vendors` | [Array&lt;VendorFilterOption&gt;](VendorFilterOption.md)

## Example

```typescript
import type { ProviderFilterPreview } from ''

// TODO: Update the object below with actual values
const example = {
  "keptModels": null,
  "providers": null,
  "totalModels": null,
  "vendors": null,
} satisfies ProviderFilterPreview

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ProviderFilterPreview
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



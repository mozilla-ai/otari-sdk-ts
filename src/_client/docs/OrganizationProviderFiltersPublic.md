
# OrganizationProviderFiltersPublic


## Properties

Name | Type
------------ | -------------
`allowedProviders` | Array&lt;string&gt;
`allowedVendors` | Array&lt;string&gt;
`blockedProviders` | Array&lt;string&gt;
`blockedVendors` | Array&lt;string&gt;
`version` | string

## Example

```typescript
import type { OrganizationProviderFiltersPublic } from ''

// TODO: Update the object below with actual values
const example = {
  "allowedProviders": null,
  "allowedVendors": null,
  "blockedProviders": null,
  "blockedVendors": null,
  "version": null,
} satisfies OrganizationProviderFiltersPublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OrganizationProviderFiltersPublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



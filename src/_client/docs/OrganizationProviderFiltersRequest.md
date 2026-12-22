
# OrganizationProviderFiltersRequest

What one organization allows and blocks for every workspace in it.

## Properties

Name | Type
------------ | -------------
`allowedProviders` | Array&lt;string&gt;
`allowedVendors` | Array&lt;string&gt;
`blockedProviders` | Array&lt;string&gt;
`blockedVendors` | Array&lt;string&gt;
`expectedVersion` | string

## Example

```typescript
import type { OrganizationProviderFiltersRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "allowedProviders": null,
  "allowedVendors": null,
  "blockedProviders": null,
  "blockedVendors": null,
  "expectedVersion": null,
} satisfies OrganizationProviderFiltersRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OrganizationProviderFiltersRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



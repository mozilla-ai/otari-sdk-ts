
# WorkspaceProviderFiltersPublic


## Properties

Name | Type
------------ | -------------
`allowedProviders` | Array&lt;string&gt;
`allowedVendors` | Array&lt;string&gt;
`blockedHostedProviders` | { [key: string]: string; }
`blockedKeys` | { [key: string]: string; }
`blockedProviders` | Array&lt;string&gt;
`blockedVendors` | Array&lt;string&gt;
`organization` | [ProviderFilterLists](ProviderFilterLists.md)
`version` | string

## Example

```typescript
import type { WorkspaceProviderFiltersPublic } from ''

// TODO: Update the object below with actual values
const example = {
  "allowedProviders": null,
  "allowedVendors": null,
  "blockedHostedProviders": null,
  "blockedKeys": null,
  "blockedProviders": null,
  "blockedVendors": null,
  "organization": null,
  "version": null,
} satisfies WorkspaceProviderFiltersPublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as WorkspaceProviderFiltersPublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



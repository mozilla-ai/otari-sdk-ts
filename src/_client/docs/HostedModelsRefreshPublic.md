
# HostedModelsRefreshPublic

What a refresh did: the models newly offered, the seeded rates it moved, and the list\'s new size.  ``delisted`` names the offered models the provider\'s listing did not name, and ``switched_off`` those among them this refresh stopped serving, as the third listing in a row without them. Both are empty where a missing model says nothing: a provider that serves unlisted models, one that cannot list, and a failed or empty listing.  Failure is a field rather than a status, for the reason ``HostedAvailableModelsPublic`` gives: the list is still standing, and the panel renders the reason beside it.

## Properties

Name | Type
------------ | -------------
`added` | Array&lt;string&gt;
`count` | number
`delisted` | Array&lt;string&gt;
`discoveryUnsupported` | boolean
`error` | string
`repriced` | Array&lt;string&gt;
`switchedOff` | Array&lt;string&gt;

## Example

```typescript
import type { HostedModelsRefreshPublic } from ''

// TODO: Update the object below with actual values
const example = {
  "added": null,
  "count": null,
  "delisted": null,
  "discoveryUnsupported": null,
  "error": null,
  "repriced": null,
  "switchedOff": null,
} satisfies HostedModelsRefreshPublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as HostedModelsRefreshPublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



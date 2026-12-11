
# PrivateInferenceUpdateRequest

Whether the organization\'s members may use private inference.  ``null`` returns to the default, which allows it unless the organization mandates guardrails: those cannot run on a request Otari cannot read.

## Properties

Name | Type
------------ | -------------
`enabled` | boolean

## Example

```typescript
import type { PrivateInferenceUpdateRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "enabled": null,
} satisfies PrivateInferenceUpdateRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PrivateInferenceUpdateRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



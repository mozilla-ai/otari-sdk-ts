
# UpdateIpConsentRequest

The caller\'s consent to the deployment storing their IP address, given or withdrawn.

## Properties

Name | Type
------------ | -------------
`consent` | boolean

## Example

```typescript
import type { UpdateIpConsentRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "consent": null,
} satisfies UpdateIpConsentRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as UpdateIpConsentRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



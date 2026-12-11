
# PrivateOffering

One private offering of a listed model.

## Properties

Name | Type
------------ | -------------
`model` | string
`pricing` | [ModelPricingInfo](ModelPricingInfo.md)
`protocol` | string
`provider` | string
`relay` | string
`selector` | string

## Example

```typescript
import type { PrivateOffering } from ''

// TODO: Update the object below with actual values
const example = {
  "model": null,
  "pricing": null,
  "protocol": null,
  "provider": null,
  "relay": null,
  "selector": null,
} satisfies PrivateOffering

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PrivateOffering
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



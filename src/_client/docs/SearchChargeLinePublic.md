
# SearchChargeLinePublic

One web search or provider code execution charge line settled on a model request\'s usage row.

## Properties

Name | Type
------------ | -------------
`cost` | number
`estimate` | boolean
`label` | string
`per` | string
`ratePriced` | boolean
`units` | number

## Example

```typescript
import type { SearchChargeLinePublic } from ''

// TODO: Update the object below with actual values
const example = {
  "cost": null,
  "estimate": null,
  "label": null,
  "per": null,
  "ratePriced": null,
  "units": null,
} satisfies SearchChargeLinePublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SearchChargeLinePublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



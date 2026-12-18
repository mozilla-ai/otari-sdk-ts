
# Filters

A filter on the files\' attributes, as they are now.

## Properties

Name | Type
------------ | -------------
`key` | string
`type` | string
`value` | [Value](Value.md)
`filters` | [Array&lt;FiltersInner&gt;](FiltersInner.md)

## Example

```typescript
import type { Filters } from ''

// TODO: Update the object below with actual values
const example = {
  "key": null,
  "type": null,
  "value": null,
  "filters": null,
} satisfies Filters

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Filters
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)




# ComparisonFilter

OpenAI\'s comparison filter: one attribute ``key`` compared with ``value`` by ``type``.

## Properties

Name | Type
------------ | -------------
`key` | string
`type` | string
`value` | [Value](Value.md)

## Example

```typescript
import type { ComparisonFilter } from ''

// TODO: Update the object below with actual values
const example = {
  "key": null,
  "type": null,
  "value": null,
} satisfies ComparisonFilter

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ComparisonFilter
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)




# CompoundFilter

OpenAI\'s compound filter: ``filters`` joined by ``and`` or ``or``, each a comparison or another compound.

## Properties

Name | Type
------------ | -------------
`filters` | [Array&lt;FiltersInner&gt;](FiltersInner.md)
`type` | string

## Example

```typescript
import type { CompoundFilter } from ''

// TODO: Update the object below with actual values
const example = {
  "filters": null,
  "type": null,
} satisfies CompoundFilter

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CompoundFilter
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



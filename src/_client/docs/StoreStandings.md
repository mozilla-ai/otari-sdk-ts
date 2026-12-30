
# StoreStandings

How the stores the key reaches stand towards a model. Stores being deleted are not counted.

## Properties

Name | Type
------------ | -------------
`moving` | number
`movingElsewhere` | number
`onModel` | number
`toMove` | number
`total` | number

## Example

```typescript
import type { StoreStandings } from ''

// TODO: Update the object below with actual values
const example = {
  "moving": null,
  "movingElsewhere": null,
  "onModel": null,
  "toMove": null,
  "total": null,
} satisfies StoreStandings

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as StoreStandings
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



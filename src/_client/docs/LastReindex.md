
# LastReindex

A store\'s last re-index, whatever became of it. ``GET .../reindexes/{id}`` says more.

## Properties

Name | Type
------------ | -------------
`id` | string
`status` | string

## Example

```typescript
import type { LastReindex } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "status": null,
} satisfies LastReindex

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as LastReindex
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



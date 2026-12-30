
# SearchAccess

How many of the workspace\'s keys can search the store now, and how many of those may not call the new model: they lose search when the store moves.

## Properties

Name | Type
------------ | -------------
`activeKeys` | number
`keysWithoutModel` | number

## Example

```typescript
import type { SearchAccess } from ''

// TODO: Update the object below with actual values
const example = {
  "activeKeys": null,
  "keysWithoutModel": null,
} satisfies SearchAccess

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SearchAccess
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)




# ExpiresAfter

When an unused store expires: ``days`` after it was last active.

## Properties

Name | Type
------------ | -------------
`anchor` | string
`days` | number

## Example

```typescript
import type { ExpiresAfter } from ''

// TODO: Update the object below with actual values
const example = {
  "anchor": null,
  "days": null,
} satisfies ExpiresAfter

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ExpiresAfter
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



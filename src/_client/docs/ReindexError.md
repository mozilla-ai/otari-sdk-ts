
# ReindexError

Why a re-index is paused or has failed. ``code`` is for programs, ``message`` says what to do.

## Properties

Name | Type
------------ | -------------
`code` | string
`message` | string

## Example

```typescript
import type { ReindexError } from ''

// TODO: Update the object below with actual values
const example = {
  "code": null,
  "message": null,
} satisfies ReindexError

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ReindexError
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



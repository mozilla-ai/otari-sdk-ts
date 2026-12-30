
# ReindexRefusal

Why a store is left as it was. ``store_busy`` (something else was changing it) and ``check_unavailable`` (what the key may spend could not be checked) pass. ``server_error`` may pass, so it is worth a few more tries. Any other code is what an embeddings call would be refused with.

## Properties

Name | Type
------------ | -------------
`code` | string
`message` | string

## Example

```typescript
import type { ReindexRefusal } from ''

// TODO: Update the object below with actual values
const example = {
  "code": null,
  "message": null,
} satisfies ReindexRefusal

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ReindexRefusal
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



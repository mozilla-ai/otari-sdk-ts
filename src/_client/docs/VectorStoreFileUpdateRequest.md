
# VectorStoreFileUpdateRequest

OpenAI\'s update request for an attached file: its attributes, replaced whole. ``null`` clears them.

## Properties

Name | Type
------------ | -------------
`attributes` | [{ [key: string]: AttributesValue; }](AttributesValue.md)

## Example

```typescript
import type { VectorStoreFileUpdateRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "attributes": null,
} satisfies VectorStoreFileUpdateRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as VectorStoreFileUpdateRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



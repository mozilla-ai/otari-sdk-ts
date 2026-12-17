
# VectorStoreUpdateRequest

OpenAI\'s modify request, plus ``visibility``. ``embedding_model`` and ``embedding_dimension`` are refused.

## Properties

Name | Type
------------ | -------------
`embeddingDimension` | number
`embeddingModel` | string
`expiresAfter` | [ExpiresAfter](ExpiresAfter.md)
`metadata` | { [key: string]: string; }
`name` | string
`visibility` | string

## Example

```typescript
import type { VectorStoreUpdateRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "embeddingDimension": null,
  "embeddingModel": null,
  "expiresAfter": null,
  "metadata": null,
  "name": null,
  "visibility": null,
} satisfies VectorStoreUpdateRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as VectorStoreUpdateRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



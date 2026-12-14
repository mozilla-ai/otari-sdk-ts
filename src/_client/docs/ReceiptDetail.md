
# ReceiptDetail

One branch\'s cost in the window, by model and by session.

## Properties

Name | Type
------------ | -------------
`branch` | string
`byModel` | [Array&lt;ReceiptModel&gt;](ReceiptModel.md)
`cost` | number
`repo` | string
`requests` | number
`sessions` | [Array&lt;ReceiptSession&gt;](ReceiptSession.md)
`tokens` | number

## Example

```typescript
import type { ReceiptDetail } from ''

// TODO: Update the object below with actual values
const example = {
  "branch": null,
  "byModel": null,
  "cost": null,
  "repo": null,
  "requests": null,
  "sessions": null,
  "tokens": null,
} satisfies ReceiptDetail

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ReceiptDetail
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



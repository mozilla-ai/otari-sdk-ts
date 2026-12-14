
# ReceiptList

The window\'s branches, dearest first.

## Properties

Name | Type
------------ | -------------
`end` | string
`hasMore` | boolean
`items` | [Array&lt;Receipt&gt;](Receipt.md)
`start` | string

## Example

```typescript
import type { ReceiptList } from ''

// TODO: Update the object below with actual values
const example = {
  "end": null,
  "hasMore": null,
  "items": null,
  "start": null,
} satisfies ReceiptList

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ReceiptList
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



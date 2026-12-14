
# ReceiptSession

One agent session\'s share of a branch\'s cost.

## Properties

Name | Type
------------ | -------------
`cost` | number
`firstActivity` | string
`lastActivity` | string
`requests` | number
`tokens` | number
`traceId` | string
`userAlias` | string
`userId` | string

## Example

```typescript
import type { ReceiptSession } from ''

// TODO: Update the object below with actual values
const example = {
  "cost": null,
  "firstActivity": null,
  "lastActivity": null,
  "requests": null,
  "tokens": null,
  "traceId": null,
  "userAlias": null,
  "userId": null,
} satisfies ReceiptSession

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ReceiptSession
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



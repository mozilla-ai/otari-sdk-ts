
# SessionErrorsPublic

The failures of one kind a session holds, those another attempt recovered in groups of their own.

## Properties

Name | Type
------------ | -------------
`count` | number
`errorClass` | string
`errorCode` | string
`errorReason` | string
`kind` | string
`recovered` | boolean

## Example

```typescript
import type { SessionErrorsPublic } from ''

// TODO: Update the object below with actual values
const example = {
  "count": null,
  "errorClass": null,
  "errorCode": null,
  "errorReason": null,
  "kind": null,
  "recovered": null,
} satisfies SessionErrorsPublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SessionErrorsPublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



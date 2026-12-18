
# InvitationResendPublic

Whether the caller may resend an invitation, and what stops them where they may not.

## Properties

Name | Type
------------ | -------------
`availableAt` | Date
`refusal` | [ResendRefusal](ResendRefusal.md)

## Example

```typescript
import type { InvitationResendPublic } from ''

// TODO: Update the object below with actual values
const example = {
  "availableAt": null,
  "refusal": null,
} satisfies InvitationResendPublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as InvitationResendPublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)




# InvitationSenderPublic

The account that last sent an invitation. It is named even after leaving the organization.

## Properties

Name | Type
------------ | -------------
`email` | string
`fullName` | string
`userId` | string

## Example

```typescript
import type { InvitationSenderPublic } from ''

// TODO: Update the object below with actual values
const example = {
  "email": null,
  "fullName": null,
  "userId": null,
} satisfies InvitationSenderPublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as InvitationSenderPublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)




# OrganizationInvitationPublic

One unanswered invitation, as the organization that sent it sees it.

## Properties

Name | Type
------------ | -------------
`createdAt` | Date
`email` | string
`expiresAt` | Date
`id` | string
`invitedBy` | [InvitationSenderPublic](InvitationSenderPublic.md)
`resend` | [InvitationResendPublic](InvitationResendPublic.md)
`role` | string
`state` | [InvitationState](InvitationState.md)
`workspaces` | [Array&lt;InvitationWorkspacePublic&gt;](InvitationWorkspacePublic.md)

## Example

```typescript
import type { OrganizationInvitationPublic } from ''

// TODO: Update the object below with actual values
const example = {
  "createdAt": null,
  "email": null,
  "expiresAt": null,
  "id": null,
  "invitedBy": null,
  "resend": null,
  "role": null,
  "state": null,
  "workspaces": null,
} satisfies OrganizationInvitationPublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OrganizationInvitationPublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



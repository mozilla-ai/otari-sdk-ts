
# ActiveOrganizationMemberPublic

A member row joined to the identity behind it, as a member list shows it.  Field-for-field the platform\'s shape, so the ported member page is not rewritten around a new contract, except that ``email`` is nullable here (a local operator identity has no sign-in address).  ``invitation_id`` and ``invitation_expires_at`` name an ``invited`` row\'s current invitation, which may have expired, so a caller can offer to revoke or reissue it.  ``is_sso_account`` records how the account came about, not whether the connection still admits it: an organization that repoints or drops its connection leaves the account provisioned by one and unable to sign in.  ``ended_reason`` says why a membership ended, and is null where the caller does not manage the organization. Withheld rather than zeroed, because a null would otherwise read as a membership nobody removed, and because it says that a named person refused an invitation.  ``attribution_user_id`` is the addition the platform has no counterpart for. Keys, budgets, and usage attach to the gateway\'s string-keyed ``users`` row, not to this UUID identity, so this carries the ``user_id`` a caller passes to when minting a key for this member. It is null when no usable row exists (nobody minted one, or it was soft-deleted through soft-deleted), which is the signal not to offer this member as a key owner: key creation would refuse. How the two ids converge is the open question in otari-ai#1727; this field is the join until it is answered, and is what lets either answer land without the dashboard changing.

## Properties

Name | Type
------------ | -------------
`attribution` | [MemberAttributionPublic](MemberAttributionPublic.md)
`attributionUserId` | string
`avatarFace` | number
`createdAt` | Date
`email` | string
`endedReason` | string
`fullName` | string
`invitationExpiresAt` | Date
`invitationId` | string
`isSsoAccount` | boolean
`organizationMemberId` | string
`pendingWorkspaces` | [Array&lt;MemberPendingWorkspacePublic&gt;](MemberPendingWorkspacePublic.md)
`role` | string
`status` | string
`updatedAt` | Date
`userId` | string
`workspaces` | [Array&lt;MemberWorkspacePlacementPublic&gt;](MemberWorkspacePlacementPublic.md)

## Example

```typescript
import type { ActiveOrganizationMemberPublic } from ''

// TODO: Update the object below with actual values
const example = {
  "attribution": null,
  "attributionUserId": null,
  "avatarFace": null,
  "createdAt": null,
  "email": null,
  "endedReason": null,
  "fullName": null,
  "invitationExpiresAt": null,
  "invitationId": null,
  "isSsoAccount": null,
  "organizationMemberId": null,
  "pendingWorkspaces": null,
  "role": null,
  "status": null,
  "updatedAt": null,
  "userId": null,
  "workspaces": null,
} satisfies ActiveOrganizationMemberPublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ActiveOrganizationMemberPublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



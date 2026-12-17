
# MemberPendingWorkspacePublic

A workspace an invited member joins on accepting, and the role they get there.  Not a placement: the grant is parked on the invitation until it is accepted, so there is no workspace membership yet to name.

## Properties

Name | Type
------------ | -------------
`role` | string
`workspaceId` | string

## Example

```typescript
import type { MemberPendingWorkspacePublic } from ''

// TODO: Update the object below with actual values
const example = {
  "role": null,
  "workspaceId": null,
} satisfies MemberPendingWorkspacePublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as MemberPendingWorkspacePublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



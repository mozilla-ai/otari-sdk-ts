
# CallerWorkspaceMembershipPublic

One workspace the caller was added to, and the role they were given in it.  An organization owner or admin is a member of every workspace, added to it or not: ``CallerWorkspacePublic`` lists those.

## Properties

Name | Type
------------ | -------------
`name` | string
`role` | string
`workspaceId` | string

## Example

```typescript
import type { CallerWorkspaceMembershipPublic } from ''

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "role": null,
  "workspaceId": null,
} satisfies CallerWorkspaceMembershipPublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CallerWorkspaceMembershipPublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



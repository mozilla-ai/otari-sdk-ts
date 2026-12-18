
# InvitationFactsPublic

What the holder of an invitation link is told before they decide.  Deliberately narrow: it answers a visitor whose only credential is the token, so it says nothing about whether the invited address holds an account anywhere.

## Properties

Name | Type
------------ | -------------
`invitedEmail` | string
`inviterEmail` | string
`inviterName` | string
`organizationName` | string
`provenDomains` | Array&lt;string&gt;
`role` | string
`workspaceNames` | Array&lt;string&gt;

## Example

```typescript
import type { InvitationFactsPublic } from ''

// TODO: Update the object below with actual values
const example = {
  "invitedEmail": null,
  "inviterEmail": null,
  "inviterName": null,
  "organizationName": null,
  "provenDomains": null,
  "role": null,
  "workspaceNames": null,
} satisfies InvitationFactsPublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as InvitationFactsPublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



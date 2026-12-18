
# BulkInvitationsPublic

What inviting several addresses produced: every address submitted, in one of the two lists.  Both lists keep the order the addresses were given in.

## Properties

Name | Type
------------ | -------------
`issued` | [Array&lt;IssuedInvitationPublic&gt;](IssuedInvitationPublic.md)
`refused` | [Array&lt;RefusedAddressPublic&gt;](RefusedAddressPublic.md)

## Example

```typescript
import type { BulkInvitationsPublic } from ''

// TODO: Update the object below with actual values
const example = {
  "issued": null,
  "refused": null,
} satisfies BulkInvitationsPublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as BulkInvitationsPublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



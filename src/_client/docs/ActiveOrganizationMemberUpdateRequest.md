
# ActiveOrganizationMemberUpdateRequest

What an owner or admin may change about a member.  Not their status: a status is the result of an act, so each direction is its own request. Removal ends a membership, restoring brings one back, and the holder accepts their own invitation.  NOTE: Extra fields are refused rather than ignored, so a caller still sending a status is told rather than answered with a change that did not happen.

## Properties

Name | Type
------------ | -------------
`role` | string

## Example

```typescript
import type { ActiveOrganizationMemberUpdateRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "role": null,
} satisfies ActiveOrganizationMemberUpdateRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ActiveOrganizationMemberUpdateRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)




# IssuedInvitationPublic

An invitation as it was just issued or sent again.

## Properties

Name | Type
------------ | -------------
`acceptLink` | string
`email` | string
`invitation` | [OrganizationInvitationPublic](OrganizationInvitationPublic.md)

## Example

```typescript
import type { IssuedInvitationPublic } from ''

// TODO: Update the object below with actual values
const example = {
  "acceptLink": null,
  "email": null,
  "invitation": null,
} satisfies IssuedInvitationPublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IssuedInvitationPublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



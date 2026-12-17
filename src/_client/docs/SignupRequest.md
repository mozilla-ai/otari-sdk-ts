
# SignupRequest

Set a password for an address, claiming or registering it.

## Properties

Name | Type
------------ | -------------
`challengeToken` | string
`email` | string
`fullName` | string
`invite` | string
`ipConsent` | boolean
`password` | string
`termsAccepted` | boolean

## Example

```typescript
import type { SignupRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "challengeToken": null,
  "email": null,
  "fullName": null,
  "invite": null,
  "ipConsent": null,
  "password": null,
  "termsAccepted": null,
} satisfies SignupRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SignupRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)




# InvitationTokenRequest

The body of every request that names an invitation by its link.  One shape for reading, accepting and declining, because the token is the whole of what each of them takes.  A ``POST`` with the token in the body rather than a ``GET`` with it in the URL: the token is a bearer-style credential, and a URL is one a proxy or an access log routinely retains, which a request body is not.

## Properties

Name | Type
------------ | -------------
`token` | string

## Example

```typescript
import type { InvitationTokenRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "token": null,
} satisfies InvitationTokenRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as InvitationTokenRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



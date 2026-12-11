
# McpServerFoldCandidate

A workspace\'s own copy of a server, and what folding it into the organization\'s would do.

## Properties

Name | Type
------------ | -------------
`credentialMode` | [McpCredentialMode](McpCredentialMode.md)
`enabled` | boolean
`keepSignIn` | number
`name` | string
`replacesSharedCredential` | boolean
`sameCredential` | boolean
`serverId` | string
`signInAgain` | number
`signedIn` | number
`switchAccount` | number
`workspaceId` | string
`workspaceName` | string

## Example

```typescript
import type { McpServerFoldCandidate } from ''

// TODO: Update the object below with actual values
const example = {
  "credentialMode": null,
  "enabled": null,
  "keepSignIn": null,
  "name": null,
  "replacesSharedCredential": null,
  "sameCredential": null,
  "serverId": null,
  "signInAgain": null,
  "signedIn": null,
  "switchAccount": null,
  "workspaceId": null,
  "workspaceName": null,
} satisfies McpServerFoldCandidate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as McpServerFoldCandidate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



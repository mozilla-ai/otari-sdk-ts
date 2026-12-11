
# McpServerFoldLookup

Which workspaces\' copies to list: those of a new server at ``url``, or of the server ``server_id`` names.

## Properties

Name | Type
------------ | -------------
`credentialMode` | [McpCredentialMode](McpCredentialMode.md)
`serverId` | string
`url` | string
`withToken` | boolean

## Example

```typescript
import type { McpServerFoldLookup } from ''

// TODO: Update the object below with actual values
const example = {
  "credentialMode": null,
  "serverId": null,
  "url": null,
  "withToken": null,
} satisfies McpServerFoldLookup

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as McpServerFoldLookup
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



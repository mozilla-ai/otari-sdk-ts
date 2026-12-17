
# CallerWorkspacePublic

One workspace the caller is a member of, with the role they act with there.  Carried on the membership context so the shell can populate its workspace switcher and choose a default from the first authenticated call.

## Properties

Name | Type
------------ | -------------
`inherited` | boolean
`name` | string
`role` | string
`workspaceId` | string

## Example

```typescript
import type { CallerWorkspacePublic } from ''

// TODO: Update the object below with actual values
const example = {
  "inherited": null,
  "name": null,
  "role": null,
  "workspaceId": null,
} satisfies CallerWorkspacePublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CallerWorkspacePublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



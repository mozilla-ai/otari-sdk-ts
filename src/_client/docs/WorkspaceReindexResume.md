
# WorkspaceReindexResume

What a resume of every paused re-index did. With ``left`` above zero, the same call resumes those. Stop at zero, or when ``left`` has not fallen from one call to the next: then list the paused ones with ``filter=paused`` and act on the ``error`` of each. Those ``refused`` wait until what ``data`` says of them is put right.

## Properties

Name | Type
------------ | -------------
`data` | [Array&lt;WorkspaceReindexResumeStore&gt;](WorkspaceReindexResumeStore.md)
`left` | number
`object` | string
`refused` | number
`resumed` | number

## Example

```typescript
import type { WorkspaceReindexResume } from ''

// TODO: Update the object below with actual values
const example = {
  "data": null,
  "left": null,
  "object": null,
  "refused": null,
  "resumed": null,
} satisfies WorkspaceReindexResume

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as WorkspaceReindexResume
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



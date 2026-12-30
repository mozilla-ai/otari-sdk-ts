
# ActivitySessionsPublic

One entry per session that called a model, by start.

## Properties

Name | Type
------------ | -------------
`harness` | Array&lt;string | null&gt;
`id` | Array&lt;string&gt;
`name` | Array&lt;string | null&gt;
`workspaceId` | Array&lt;string&gt;

## Example

```typescript
import type { ActivitySessionsPublic } from ''

// TODO: Update the object below with actual values
const example = {
  "harness": null,
  "id": null,
  "name": null,
  "workspaceId": null,
} satisfies ActivitySessionsPublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ActivitySessionsPublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



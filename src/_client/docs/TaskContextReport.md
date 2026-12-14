
# TaskContextReport

Where an agent\'s session is working, as the `otari hook` on its machine read it from Git.

## Properties

Name | Type
------------ | -------------
`branch` | string
`harness` | string
`observedAt` | Date
`repo` | string
`sessionId` | string

## Example

```typescript
import type { TaskContextReport } from ''

// TODO: Update the object below with actual values
const example = {
  "branch": null,
  "harness": null,
  "observedAt": null,
  "repo": null,
  "sessionId": null,
} satisfies TaskContextReport

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TaskContextReport
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)




# TaskBudget

What one user means to spend on a branch, and what they have spent on it.  Advice for the agent working on the branch: no request is refused for it.

## Properties

Name | Type
------------ | -------------
`historyTasks` | number
`limitUsd` | number
`source` | string
`spentUsd` | number
`suggestedUsd` | number

## Example

```typescript
import type { TaskBudget } from ''

// TODO: Update the object below with actual values
const example = {
  "historyTasks": null,
  "limitUsd": null,
  "source": null,
  "spentUsd": null,
  "suggestedUsd": null,
} satisfies TaskBudget

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TaskBudget
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



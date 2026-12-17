
# TaskBudgetState


## Properties

Name | Type
------------ | -------------
`branch` | string
`historyTasks` | number
`limitUsd` | number
`repo` | string
`source` | string
`spentUsd` | number
`suggestedUsd` | number

## Example

```typescript
import type { TaskBudgetState } from ''

// TODO: Update the object below with actual values
const example = {
  "branch": null,
  "historyTasks": null,
  "limitUsd": null,
  "repo": null,
  "source": null,
  "spentUsd": null,
  "suggestedUsd": null,
} satisfies TaskBudgetState

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TaskBudgetState
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



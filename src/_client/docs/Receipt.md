
# Receipt

What one branch of one repository cost in the window.

## Properties

Name | Type
------------ | -------------
`branch` | string
`budget` | [TaskBudget](TaskBudget.md)
`cost` | number
`firstActivity` | string
`lastActivity` | string
`repo` | string
`requests` | number
`sessions` | number
`tokens` | number

## Example

```typescript
import type { Receipt } from ''

// TODO: Update the object below with actual values
const example = {
  "branch": null,
  "budget": null,
  "cost": null,
  "firstActivity": null,
  "lastActivity": null,
  "repo": null,
  "requests": null,
  "sessions": null,
  "tokens": null,
} satisfies Receipt

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Receipt
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



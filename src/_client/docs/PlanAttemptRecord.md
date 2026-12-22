
# PlanAttemptRecord

One attempt of the plan, in the order the plan walked them.

## Properties

Name | Type
------------ | -------------
`rates` | [OfferingRatesRecord](OfferingRatesRecord.md)
`reason` | string
`selector` | string

## Example

```typescript
import type { PlanAttemptRecord } from ''

// TODO: Update the object below with actual values
const example = {
  "rates": null,
  "reason": null,
  "selector": null,
} satisfies PlanAttemptRecord

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PlanAttemptRecord
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



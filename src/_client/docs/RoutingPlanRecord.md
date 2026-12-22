
# RoutingPlanRecord

Why a request\'s plan looked the way it did, as its row recorded it.  Written only when there is something to say: candidates dropped, a router\'s decline, or a ranked plan\'s first choice. A plain policy plan that dropped nothing carries null instead.

## Properties

Name | Type
------------ | -------------
`attempts` | [Array&lt;PlanAttemptRecord&gt;](PlanAttemptRecord.md)
`declined` | string
`dropped` | [Array&lt;DroppedCandidateRecord&gt;](DroppedCandidateRecord.md)
`firstChoice` | string
`firstChoiceRates` | [OfferingRatesRecord](OfferingRatesRecord.md)
`pinned` | boolean
`sameModel` | boolean

## Example

```typescript
import type { RoutingPlanRecord } from ''

// TODO: Update the object below with actual values
const example = {
  "attempts": null,
  "declined": null,
  "dropped": null,
  "firstChoice": null,
  "firstChoiceRates": null,
  "pinned": null,
  "sameModel": null,
} satisfies RoutingPlanRecord

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as RoutingPlanRecord
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



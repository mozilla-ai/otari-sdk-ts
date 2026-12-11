
# RoutingPlanRecord

Why a request\'s plan looked the way it did, as its row recorded it.  Written only when there is something to say, so a routed request whose plan dropped nothing and whose router did not decline carries null instead.

## Properties

Name | Type
------------ | -------------
`declined` | string
`dropped` | [Array&lt;DroppedCandidateRecord&gt;](DroppedCandidateRecord.md)

## Example

```typescript
import type { RoutingPlanRecord } from ''

// TODO: Update the object below with actual values
const example = {
  "declined": null,
  "dropped": null,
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



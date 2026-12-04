
# OwnSpendCeilingPublic

A ceiling on the caller themselves, as they may read it whatever their role.  The figures an owner\'s list carries, less the ceiling\'s label, which is written for the people who manage limits, and less ``manageable``, which answers a question only they ask. ``budget_id`` stays so a member can tell their own ceiling from their workspace\'s default, as the roster already lets them.

## Properties

Name | Type
------------ | -------------
`budgetDurationSec` | number
`budgetId` | string
`currentRequests` | number
`currentSpend` | number
`currentTokens` | number
`id` | string
`maxBudget` | number
`periodEnd` | string
`periodStart` | string
`providerKeyId` | string
`requestLimit` | number
`reservedRequests` | number
`reservedSpend` | number
`reservedTokens` | number
`resetAlignment` | string
`scopeId` | string
`scopeType` | string
`tokenLimit` | number

## Example

```typescript
import type { OwnSpendCeilingPublic } from ''

// TODO: Update the object below with actual values
const example = {
  "budgetDurationSec": null,
  "budgetId": null,
  "currentRequests": null,
  "currentSpend": null,
  "currentTokens": null,
  "id": null,
  "maxBudget": null,
  "periodEnd": null,
  "periodStart": null,
  "providerKeyId": null,
  "requestLimit": null,
  "reservedRequests": null,
  "reservedSpend": null,
  "reservedTokens": null,
  "resetAlignment": null,
  "scopeId": null,
  "scopeType": null,
  "tokenLimit": null,
} satisfies OwnSpendCeilingPublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OwnSpendCeilingPublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



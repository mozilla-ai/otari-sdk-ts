
# UsageEntry

A single usage log entry.

## Properties

Name | Type
------------ | -------------
`apiKeyId` | string
`apiKeyName` | string
`attemptCount` | number
`attemptPosition` | number
`billingMeters` | [BillingMeters](BillingMeters.md)
`bulkEditable` | boolean
`cacheReadTokens` | number
`cacheWrite1hTokens` | number
`cacheWriteTokens` | number
`completionTokens` | number
`cost` | number
`countsTowardBudget` | boolean
`dataLocation` | string
`deploymentPaid` | boolean
`dispatchMs` | number
`enclaveAttestation` | [EnclaveAttestationRecord](EnclaveAttestationRecord.md)
`endpoint` | string
`errorCode` | string
`errorMessage` | string
`errorReason` | string
`firstChoiceCost` | number
`id` | string
`latencyMs` | number
`model` | string
`outputTokensPerSecond` | number
`policyName` | string
`pricingBreakdown` | [Array&lt;UsageEntryPricingBreakdownInner&gt;](UsageEntryPricingBreakdownInner.md)
`promptTokens` | number
`provider` | string
`providerLatencyMs` | number
`reasoningTokens` | number
`requestGroupId` | string
`requestedModel` | string
`routingMove` | string
`routingPlan` | [RoutingPlanRecord](RoutingPlanRecord.md)
`selectionReason` | string
`source` | string
`sourceLabel` | string
`status` | string
`statusCode` | number
`streamCutBy` | string
`tags` | { [key: string]: string; }
`timestamp` | string
`totalTokens` | number
`ttftMs` | number
`userAlias` | string
`userId` | string

## Example

```typescript
import type { UsageEntry } from ''

// TODO: Update the object below with actual values
const example = {
  "apiKeyId": null,
  "apiKeyName": null,
  "attemptCount": null,
  "attemptPosition": null,
  "billingMeters": null,
  "bulkEditable": null,
  "cacheReadTokens": null,
  "cacheWrite1hTokens": null,
  "cacheWriteTokens": null,
  "completionTokens": null,
  "cost": null,
  "countsTowardBudget": null,
  "dataLocation": null,
  "deploymentPaid": null,
  "dispatchMs": null,
  "enclaveAttestation": null,
  "endpoint": null,
  "errorCode": null,
  "errorMessage": null,
  "errorReason": null,
  "firstChoiceCost": null,
  "id": null,
  "latencyMs": null,
  "model": null,
  "outputTokensPerSecond": null,
  "policyName": null,
  "pricingBreakdown": null,
  "promptTokens": null,
  "provider": null,
  "providerLatencyMs": null,
  "reasoningTokens": null,
  "requestGroupId": null,
  "requestedModel": null,
  "routingMove": null,
  "routingPlan": null,
  "selectionReason": null,
  "source": null,
  "sourceLabel": null,
  "status": null,
  "statusCode": null,
  "streamCutBy": null,
  "tags": null,
  "timestamp": null,
  "totalTokens": null,
  "ttftMs": null,
  "userAlias": null,
  "userId": null,
} satisfies UsageEntry

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as UsageEntry
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



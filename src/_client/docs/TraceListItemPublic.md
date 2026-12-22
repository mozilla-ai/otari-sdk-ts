
# TraceListItemPublic

One agent session as the session list shows it, with the models it used.

## Properties

Name | Type
------------ | -------------
`apiKeyId` | string
`clientLanguage` | string
`clientVersion` | string
`cost` | number
`errorCount` | number
`errors` | [Array&lt;SessionErrorsPublic&gt;](SessionErrorsPublic.md)
`fallbackCount` | number
`harness` | string
`inputTokens` | number
`lastActivityAt` | Date
`models` | [Array&lt;SessionModelPublic&gt;](SessionModelPublic.md)
`name` | string
`outputTokens` | number
`pinnedCount` | number
`_private` | boolean
`routedCount` | number
`routingExtraCost` | number
`sessionSource` | string
`spanCount` | number
`startedAt` | Date
`stepCount` | number
`traceId` | string
`unpricedCount` | number
`userId` | string
`workspaceId` | string

## Example

```typescript
import type { TraceListItemPublic } from ''

// TODO: Update the object below with actual values
const example = {
  "apiKeyId": null,
  "clientLanguage": null,
  "clientVersion": null,
  "cost": null,
  "errorCount": null,
  "errors": null,
  "fallbackCount": null,
  "harness": null,
  "inputTokens": null,
  "lastActivityAt": null,
  "models": null,
  "name": null,
  "outputTokens": null,
  "pinnedCount": null,
  "_private": null,
  "routedCount": null,
  "routingExtraCost": null,
  "sessionSource": null,
  "spanCount": null,
  "startedAt": null,
  "stepCount": null,
  "traceId": null,
  "unpricedCount": null,
  "userId": null,
  "workspaceId": null,
} satisfies TraceListItemPublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TraceListItemPublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



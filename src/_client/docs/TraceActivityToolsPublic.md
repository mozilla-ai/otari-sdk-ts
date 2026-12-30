
# TraceActivityToolsPublic

The tools the sessions of a window ran, by column.

## Properties

Name | Type
------------ | -------------
`end` | number
`organizationId` | string
`runs` | [ActivityToolRunsPublic](ActivityToolRunsPublic.md)
`sessions` | [ActivityToolSessionsPublic](ActivityToolSessionsPublic.md)
`start` | number
`tools` | [Array&lt;ActivityToolPublic&gt;](ActivityToolPublic.md)

## Example

```typescript
import type { TraceActivityToolsPublic } from ''

// TODO: Update the object below with actual values
const example = {
  "end": null,
  "organizationId": null,
  "runs": null,
  "sessions": null,
  "start": null,
  "tools": null,
} satisfies TraceActivityToolsPublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TraceActivityToolsPublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



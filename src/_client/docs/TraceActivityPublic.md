
# TraceActivityPublic

What the sessions of a window came to, by column.

## Properties

Name | Type
------------ | -------------
`end` | number
`models` | [Array&lt;ActivityModelPublic&gt;](ActivityModelPublic.md)
`organizationId` | string
`sessions` | [ActivitySessionsPublic](ActivitySessionsPublic.md)
`start` | number
`tasks` | [Array&lt;ActivityTaskPublic&gt;](ActivityTaskPublic.md)
`work` | [ActivityWorkPublic](ActivityWorkPublic.md)

## Example

```typescript
import type { TraceActivityPublic } from ''

// TODO: Update the object below with actual values
const example = {
  "end": null,
  "models": null,
  "organizationId": null,
  "sessions": null,
  "start": null,
  "tasks": null,
  "work": null,
} satisfies TraceActivityPublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TraceActivityPublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



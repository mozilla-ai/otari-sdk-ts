
# ActivityToolRunsPublic

One entry per session and tool in each quarter of an hour, by time.

## Properties

Name | Type
------------ | -------------
`at` | Array&lt;number&gt;
`count` | Array&lt;number&gt;
`session` | Array&lt;number&gt;
`tool` | Array&lt;number&gt;

## Example

```typescript
import type { ActivityToolRunsPublic } from ''

// TODO: Update the object below with actual values
const example = {
  "at": null,
  "count": null,
  "session": null,
  "tool": null,
} satisfies ActivityToolRunsPublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ActivityToolRunsPublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



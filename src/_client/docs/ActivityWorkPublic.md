
# ActivityWorkPublic

One entry per session, model and branch in each quarter of an hour, by time. A call is in the quarter it began in. Times are epoch milliseconds.

## Properties

Name | Type
------------ | -------------
`at` | Array&lt;number&gt;
`cacheRead` | Array&lt;number&gt;
`cost` | Array&lt;number&gt;
`failed` | Array&lt;number&gt;
`model` | Array&lt;number&gt;
`ms` | Array&lt;number&gt;
`session` | Array&lt;number&gt;
`task` | Array&lt;number&gt;
`tokensIn` | Array&lt;number&gt;
`tokensOut` | Array&lt;number&gt;
`took` | Array&lt;Array&lt;number&gt;&gt;
`until` | Array&lt;number&gt;

## Example

```typescript
import type { ActivityWorkPublic } from ''

// TODO: Update the object below with actual values
const example = {
  "at": null,
  "cacheRead": null,
  "cost": null,
  "failed": null,
  "model": null,
  "ms": null,
  "session": null,
  "task": null,
  "tokensIn": null,
  "tokensOut": null,
  "took": null,
  "until": null,
} satisfies ActivityWorkPublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ActivityWorkPublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



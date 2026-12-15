
# ConnectionProbe

What the last connection test found. ``error`` is an any-vector error tag, never the database\'s text.

## Properties

Name | Type
------------ | -------------
`capabilities` | Array&lt;string&gt;
`error` | string
`ok` | boolean
`testedAt` | Date

## Example

```typescript
import type { ConnectionProbe } from ''

// TODO: Update the object below with actual values
const example = {
  "capabilities": null,
  "error": null,
  "ok": null,
  "testedAt": null,
} satisfies ConnectionProbe

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ConnectionProbe
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



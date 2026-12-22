
# AuditEventListPublic


## Properties

Name | Type
------------ | -------------
`data` | [Array&lt;AuditEventPublic&gt;](AuditEventPublic.md)
`nextCursor` | number

## Example

```typescript
import type { AuditEventListPublic } from ''

// TODO: Update the object below with actual values
const example = {
  "data": null,
  "nextCursor": null,
} satisfies AuditEventListPublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AuditEventListPublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



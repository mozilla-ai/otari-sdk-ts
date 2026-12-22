
# AuditEventPublic

One change to an audited setting. A secret\'s value is never shown: it reads ``\"<set>\"`` or null.

## Properties

Name | Type
------------ | -------------
`action` | string
`actor` | [AuditActorPublic](AuditActorPublic.md)
`changes` | [{ [key: string]: AuditChangePublic; }](AuditChangePublic.md)
`id` | number
`occurredAt` | Date
`organizationId` | string
`resourceId` | string
`resourceType` | string
`traceId` | string
`workspaceId` | string

## Example

```typescript
import type { AuditEventPublic } from ''

// TODO: Update the object below with actual values
const example = {
  "action": null,
  "actor": null,
  "changes": null,
  "id": null,
  "occurredAt": null,
  "organizationId": null,
  "resourceId": null,
  "resourceType": null,
  "traceId": null,
  "workspaceId": null,
} satisfies AuditEventPublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AuditEventPublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



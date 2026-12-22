
# ModelObject

OpenAI-compatible model object.

## Properties

Name | Type
------------ | -------------
`architecture` | [ModelArchitecture](ModelArchitecture.md)
`contextWindow` | number
`created` | number
`deploymentManaged` | boolean
`description` | string
`endpoints` | Array&lt;string&gt;
`id` | string
`knowledgeCutoff` | string
`maxOutputTokens` | number
`name` | string
`object` | string
`ownKey` | boolean
`ownedBy` | string
`pricing` | [ModelPricingInfo](ModelPricingInfo.md)
`pricingSource` | string
`privateInference` | [Array&lt;PrivateOffering&gt;](PrivateOffering.md)
`privateOnly` | boolean
`reasoning` | [ModelReasoning](ModelReasoning.md)
`releaseDate` | string
`supportedParameters` | Array&lt;string&gt;
`type` | string

## Example

```typescript
import type { ModelObject } from ''

// TODO: Update the object below with actual values
const example = {
  "architecture": null,
  "contextWindow": null,
  "created": null,
  "deploymentManaged": null,
  "description": null,
  "endpoints": null,
  "id": null,
  "knowledgeCutoff": null,
  "maxOutputTokens": null,
  "name": null,
  "object": null,
  "ownKey": null,
  "ownedBy": null,
  "pricing": null,
  "pricingSource": null,
  "privateInference": null,
  "privateOnly": null,
  "reasoning": null,
  "releaseDate": null,
  "supportedParameters": null,
  "type": null,
} satisfies ModelObject

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ModelObject
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



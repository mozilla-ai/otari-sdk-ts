# ReceiptsApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**receiptsListReceipts**](ReceiptsApi.md#receiptslistreceipts) | **GET** /api/v1/organizations/me/receipts | List Receipts |
| [**receiptsReadReceipt**](ReceiptsApi.md#receiptsreadreceipt) | **GET** /api/v1/organizations/me/receipts/detail | Read Receipt |
| [**receiptsReadTaskBudget**](ReceiptsApi.md#receiptsreadtaskbudget) | **GET** /api/v1/agent-tasks/budget | Read Task Budget |
| [**receiptsReportTaskContext**](ReceiptsApi.md#receiptsreporttaskcontext) | **POST** /api/v1/agent-tasks | Report Task Context |
| [**receiptsSetOwnTaskBudget**](ReceiptsApi.md#receiptssetowntaskbudget) | **PUT** /api/v1/organizations/me/receipts/budget | Set Own Task Budget |
| [**receiptsSetTaskBudget**](ReceiptsApi.md#receiptssettaskbudget) | **PUT** /api/v1/agent-tasks/budget | Set Task Budget |



## receiptsListReceipts

> ReceiptList receiptsListReceipts(startDate, endDate, userId, workspaceId, skip, limit, withBudget)

List Receipts

What each Git branch cost, dearest first, within what the caller\&#39;s membership lets them see.  A branch\&#39;s cost is the usage of every agent session that reported working on it, from that report until the session\&#39;s next one. What a session used before its first report counts toward its first branch. Usage outside a session, usage imported from elsewhere, and sessions that reported nothing are in no receipt, so the receipts need not add up to the spend. With no dates, the last 30 days. &#x60;has_more&#x60; says a further page follows this one.  &#x60;with_budget&#x60; adds the caller\&#39;s own budget to each branch they worked on or set a budget for, whoever else the row counts. A budget counts the caller\&#39;s spend on the branch as far back as reports are kept, so it need not match the row\&#39;s cost.

### Example

```ts
import {
  Configuration,
  ReceiptsApi,
} from '';
import type { ReceiptsListReceiptsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new ReceiptsApi(config);

  const body = {
    // Date | Return logs with timestamp >= start_date (ISO 8601 or Unix epoch seconds) (optional)
    startDate: 2013-10-20T19:20:30+01:00,
    // Date | Return logs with timestamp < end_date (ISO 8601 or Unix epoch seconds) (optional)
    endDate: 2013-10-20T19:20:30+01:00,
    // Array<string> | Filter to one or more users; repeatable (user_id=a&user_id=b). Several values match any of them. At most 50 per call. (optional)
    userId: ...,
    // string | Only usage recorded in this workspace. (optional)
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // number (optional)
    skip: 56,
    // number (optional)
    limit: 56,
    // boolean | Add the caller\'s own budget to each branch they worked on or set one for. (optional)
    withBudget: true,
  } satisfies ReceiptsListReceiptsRequest;

  try {
    const data = await api.receiptsListReceipts(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **startDate** | `Date` | Return logs with timestamp &gt;&#x3D; start_date (ISO 8601 or Unix epoch seconds) | [Optional] [Defaults to `undefined`] |
| **endDate** | `Date` | Return logs with timestamp &lt; end_date (ISO 8601 or Unix epoch seconds) | [Optional] [Defaults to `undefined`] |
| **userId** | `Array<string>` | Filter to one or more users; repeatable (user_id&#x3D;a&amp;user_id&#x3D;b). Several values match any of them. At most 50 per call. | [Optional] |
| **workspaceId** | `string` | Only usage recorded in this workspace. | [Optional] [Defaults to `undefined`] |
| **skip** | `number` |  | [Optional] [Defaults to `0`] |
| **limit** | `number` |  | [Optional] [Defaults to `100`] |
| **withBudget** | `boolean` | Add the caller\&#39;s own budget to each branch they worked on or set one for. | [Optional] [Defaults to `false`] |

### Return type

[**ReceiptList**](ReceiptList.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **404** | The caller cannot read &#x60;workspace_id&#x60;, or it does not exist. |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## receiptsReadReceipt

> ReceiptDetail receiptsReadReceipt(repo, branch, startDate, endDate, userId, workspaceId)

Read Receipt

One branch\&#39;s cost by model and by agent session, within what the caller\&#39;s membership lets them see.  A query parameter names the branch rather than a path segment, because a branch name holds slashes. A branch with no usage row in scope answers 404, whether or not it exists elsewhere; a branch whose usage cost nothing is still answered.

### Example

```ts
import {
  Configuration,
  ReceiptsApi,
} from '';
import type { ReceiptsReadReceiptRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new ReceiptsApi(config);

  const body = {
    // string
    repo: repo_example,
    // string
    branch: branch_example,
    // Date | Return logs with timestamp >= start_date (ISO 8601 or Unix epoch seconds) (optional)
    startDate: 2013-10-20T19:20:30+01:00,
    // Date | Return logs with timestamp < end_date (ISO 8601 or Unix epoch seconds) (optional)
    endDate: 2013-10-20T19:20:30+01:00,
    // Array<string> | Filter to one or more users; repeatable (user_id=a&user_id=b). Several values match any of them. At most 50 per call. (optional)
    userId: ...,
    // string | Only usage recorded in this workspace. (optional)
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies ReceiptsReadReceiptRequest;

  try {
    const data = await api.receiptsReadReceipt(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **repo** | `string` |  | [Defaults to `undefined`] |
| **branch** | `string` |  | [Defaults to `undefined`] |
| **startDate** | `Date` | Return logs with timestamp &gt;&#x3D; start_date (ISO 8601 or Unix epoch seconds) | [Optional] [Defaults to `undefined`] |
| **endDate** | `Date` | Return logs with timestamp &lt; end_date (ISO 8601 or Unix epoch seconds) | [Optional] [Defaults to `undefined`] |
| **userId** | `Array<string>` | Filter to one or more users; repeatable (user_id&#x3D;a&amp;user_id&#x3D;b). Several values match any of them. At most 50 per call. | [Optional] |
| **workspaceId** | `string` | Only usage recorded in this workspace. | [Optional] [Defaults to `undefined`] |

### Return type

[**ReceiptDetail**](ReceiptDetail.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **404** | No usage row in scope belongs to this branch, or the caller cannot read &#x60;workspace_id&#x60;. |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## receiptsReadTaskBudget

> TaskBudgetState receiptsReadTaskBudget(repo, branch)

Read Task Budget

What the calling key\&#39;s user means to spend on a branch, and what they have spent on it.  &#x60;otari hook&#x60; shows the answer to the agent working on the branch, so it can plan inside the budget. The budget is the one the user set, else what three of four of their other branches in the repository cost at most, once five of them have a cost. It is advice: no request is refused for it. It takes an API key, never the master key, which has no user to own a budget.

### Example

```ts
import {
  Configuration,
  ReceiptsApi,
} from '';
import type { ReceiptsReadTaskBudgetRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new ReceiptsApi(config);

  const body = {
    // string
    repo: repo_example,
    // string
    branch: branch_example,
  } satisfies ReceiptsReadTaskBudgetRequest;

  try {
    const data = await api.receiptsReadTaskBudget(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **repo** | `string` |  | [Defaults to `undefined`] |
| **branch** | `string` |  | [Defaults to `undefined`] |

### Return type

[**TaskBudgetState**](TaskBudgetState.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## receiptsReportTaskContext

> TaskContextRecorded receiptsReportTaskContext(taskContextReport)

Report Task Context

Say which repository and branch an agent\&#39;s session is working in, so its spend can be added up by branch.  &#x60;otari hook&#x60; sends this when a session starts and again when its branch changes, and only after &#x60;otari receipts on&#x60;. The session is the calling key\&#39;s own: the report attaches to the session that key\&#39;s user routes under the same id, and to no one else\&#39;s. Sending the same report again changes nothing. It takes an API key, never the master key, which has no user to own a session.

### Example

```ts
import {
  Configuration,
  ReceiptsApi,
} from '';
import type { ReceiptsReportTaskContextRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new ReceiptsApi(config);

  const body = {
    // TaskContextReport
    taskContextReport: ...,
  } satisfies ReceiptsReportTaskContextRequest;

  try {
    const data = await api.receiptsReportTaskContext(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **taskContextReport** | [TaskContextReport](TaskContextReport.md) |  | |

### Return type

[**TaskContextRecorded**](TaskContextRecorded.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## receiptsSetOwnTaskBudget

> TaskBudgetState receiptsSetOwnTaskBudget(taskBudgetUpdate, workspaceId)

Set Own Task Budget

Set what the caller means to spend on one of their own branches, or remove it with a null &#x60;limit_usd&#x60;.  The budget is the caller\&#39;s alone: nobody sets one for someone else. It is kept in the workspace the caller last reported the branch in, which is where their agent reads it.

### Example

```ts
import {
  Configuration,
  ReceiptsApi,
} from '';
import type { ReceiptsSetOwnTaskBudgetRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new ReceiptsApi(config);

  const body = {
    // TaskBudgetUpdate
    taskBudgetUpdate: ...,
    // string | Only usage recorded in this workspace. (optional)
    workspaceId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies ReceiptsSetOwnTaskBudgetRequest;

  try {
    const data = await api.receiptsSetOwnTaskBudget(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **taskBudgetUpdate** | [TaskBudgetUpdate](TaskBudgetUpdate.md) |  | |
| **workspaceId** | `string` | Only usage recorded in this workspace. | [Optional] [Defaults to `undefined`] |

### Return type

[**TaskBudgetState**](TaskBudgetState.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **404** | The caller reported this branch in no workspace in scope, or cannot read &#x60;workspace_id&#x60;. |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## receiptsSetTaskBudget

> TaskBudgetState receiptsSetTaskBudget(taskBudgetUpdate)

Set Task Budget

Set what the calling key\&#39;s user means to spend on a branch, or remove it with a null &#x60;limit_usd&#x60;.  Answers the budget then in force. A branch needs no session yet: the budget can be set before the work starts.

### Example

```ts
import {
  Configuration,
  ReceiptsApi,
} from '';
import type { ReceiptsSetTaskBudgetRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: XApiKeyAuth
    apiKey: "YOUR API KEY",
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new ReceiptsApi(config);

  const body = {
    // TaskBudgetUpdate
    taskBudgetUpdate: ...,
  } satisfies ReceiptsSetTaskBudgetRequest;

  try {
    const data = await api.receiptsSetTaskBudget(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **taskBudgetUpdate** | [TaskBudgetUpdate](TaskBudgetUpdate.md) |  | |

### Return type

[**TaskBudgetState**](TaskBudgetState.md)

### Authorization

[XApiKeyAuth](../README.md#XApiKeyAuth), [ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


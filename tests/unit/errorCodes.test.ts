/**
 * Code-first gateway error mapping: the gateway's stable error code (the
 * `Otari-Error-Code` header, top-level body `code`, or `detail.code`) picks the
 * typed error when it is known; otherwise the status table decides. All HTTP is
 * served by a mocked `fetch`; no network.
 */

import { describe, expect, it } from "vitest";
import { OtariClient } from "../../src/client.js";
import {
  AuthenticationError,
  BudgetExceededError,
  GatewayTimeoutError,
  InsufficientFundsError,
  ModelNotFoundError,
  OtariError,
  PermissionDeniedError,
  ProviderSetupError,
  RateLimitError,
} from "../../src/errors.js";
import * as index from "../../src/index.js";

const BASE = "http://localhost:8000";
const REQUEST_ID = "req_0123456789abcdef";

function rawFetch(
  status: number,
  body: string | null,
  headers: Record<string, string> = {},
): typeof fetch {
  return (async () => new Response(body, { status, headers })) as unknown as typeof fetch;
}

function jsonFetch(
  status: number,
  body: unknown,
  headers: Record<string, string> = {},
): typeof fetch {
  return rawFetch(status, JSON.stringify(body), { "content-type": "application/json", ...headers });
}

function client(fetchImpl: typeof fetch, auth: "apiKey" | "platform" = "apiKey"): OtariClient {
  return auth === "apiKey"
    ? new OtariClient({ apiBase: BASE, apiKey: "vk", adminKey: "master", fetch: fetchImpl })
    : new OtariClient({ apiBase: BASE, platformToken: "tk", fetch: fetchImpl });
}

async function completionError(fetchImpl: typeof fetch, auth?: "apiKey" | "platform") {
  return client(fetchImpl, auth)
    .completion({ model: "m", messages: [{ role: "user", content: "Hi" }] })
    .then(
      () => {
        throw new Error("expected the call to fail");
      },
      (e: unknown) => e as OtariError,
    );
}

const BUDGET_HEADERS = {
  "Otari-Request-ID": REQUEST_ID,
  "Otari-Budget-Scope": "user",
  "Retry-After": "3600",
};

describe("exports", () => {
  it("exports the new error classes from the package entry", () => {
    expect(index.BudgetExceededError).toBe(BudgetExceededError);
    expect(index.PermissionDeniedError).toBe(PermissionDeniedError);
    expect(index.ProviderSetupError).toBe(ProviderSetupError);
  });

  it("new fields default to undefined", () => {
    const err = new OtariError();
    expect(err.code).toBeUndefined();
    expect(err.requestId).toBeUndefined();
    expect(new BudgetExceededError()).toBeInstanceOf(PermissionDeniedError);
    expect(new BudgetExceededError().message).toBe("Budget exceeded");
    expect(new PermissionDeniedError().message).toBe("Permission denied");
    expect(new ProviderSetupError().message).toBe("Provider setup required");
  });
});

describe("status fallback without a code", () => {
  it("401 without a code is AuthenticationError with no request ID", async () => {
    const err = await completionError(jsonFetch(401, { detail: "Invalid API key" }));
    expect(err).toBeInstanceOf(AuthenticationError);
    expect(err.code).toBeUndefined();
    expect(err.requestId).toBeUndefined();
  });

  it("403 without a code stays AuthenticationError (compat)", async () => {
    const err = await completionError(jsonFetch(403, { detail: "Forbidden" }));
    expect(err).toBeInstanceOf(AuthenticationError);
    expect(err).not.toBeInstanceOf(PermissionDeniedError);
    expect(err.code).toBeUndefined();
  });

  it("504 HTML proxy page without headers is GatewayTimeoutError", async () => {
    const err = await completionError(
      rawFetch(504, "<html><body>504 Gateway Time-out</body></html>", {
        "content-type": "text/html",
      }),
    );
    expect(err).toBeInstanceOf(GatewayTimeoutError);
    expect(err.code).toBeUndefined();
    expect(err.requestId).toBeUndefined();
  });

  it("424 without a code is ProviderSetupError", async () => {
    const err = await completionError(jsonFetch(424, { detail: "setup" }));
    expect(err).toBeInstanceOf(ProviderSetupError);
    expect(err.code).toBeUndefined();
  });
});

describe("budget_exceeded", () => {
  function expectBudget(err: OtariError, message: string) {
    expect(err).toBeInstanceOf(BudgetExceededError);
    expect(err).toBeInstanceOf(PermissionDeniedError);
    expect(err).not.toBeInstanceOf(AuthenticationError);
    const budget = err as BudgetExceededError;
    expect(budget.code).toBe("budget_exceeded");
    expect(budget.requestId).toBe(REQUEST_ID);
    expect(budget.budgetScope).toBe("user");
    expect(budget.retryAfter).toBe("3600");
    expect(budget.statusCode).toBe(403);
    expect(budget.message).toBe(message);
    expect(budget.message).not.toContain(REQUEST_ID);
  }

  it("maps via header and body", async () => {
    const err = await completionError(
      jsonFetch(
        403,
        { detail: "User budget exceeded", code: "budget_exceeded" },
        { ...BUDGET_HEADERS, "Otari-Error-Code": "budget_exceeded" },
      ),
    );
    expectBudget(err, "User budget exceeded");
  });

  it("maps via body only", async () => {
    const err = await completionError(
      jsonFetch(403, { detail: "User budget exceeded", code: "budget_exceeded" }, BUDGET_HEADERS),
    );
    expectBudget(err, "User budget exceeded");
  });

  it("maps the Messages envelope on the messages route", async () => {
    const body = {
      type: "error",
      error: { type: "permission_error", message: "User budget exceeded" },
      code: "budget_exceeded",
    };
    const err = await client(jsonFetch(403, body, BUDGET_HEADERS))
      .message({
        model: "anthropic:claude",
        max_tokens: 10,
        messages: [{ role: "user", content: "Hi" }],
      })
      .catch((e: unknown) => e as OtariError);
    expectBudget(err as OtariError, "User budget exceeded");
  });

  it("carries end-user fields when present", async () => {
    const err = (await completionError(
      jsonFetch(
        403,
        { detail: "End user budget exceeded", code: "budget_exceeded", end_user: "eu_42" },
        { ...BUDGET_HEADERS, "Otari-Budget-Scope": "end_user", "Otari-End-User-Budget": "b_1" },
      ),
    )) as BudgetExceededError;
    expect(err).toBeInstanceOf(BudgetExceededError);
    expect(err.endUser).toBe("eu_42");
    expect(err.endUserBudget).toBe("b_1");
    expect(err.budgetScope).toBe("end_user");
  });

  it("ignores a non-string end_user", async () => {
    const err = (await completionError(
      jsonFetch(403, { detail: "x", code: "budget_exceeded", end_user: { id: 1 } }),
    )) as BudgetExceededError;
    expect(err.endUser).toBeUndefined();
    expect(err.endUserBudget).toBeUndefined();
  });

  it("maps a pre-first-chunk streaming chat 403", async () => {
    const err = await client(
      jsonFetch(403, { detail: "User budget exceeded", code: "budget_exceeded" }, BUDGET_HEADERS),
    )
      .completion({ model: "m", messages: [{ role: "user", content: "Hi" }], stream: true })
      .catch((e: unknown) => e as OtariError);
    expectBudget(err as OtariError, "User budget exceeded");
  });

  it.each(["apiKey", "platform"] as const)("maps a coded 403 in %s auth mode", async (auth) => {
    const err = await completionError(
      jsonFetch(403, { detail: "User budget exceeded", code: "budget_exceeded" }, BUDGET_HEADERS),
      auth,
    );
    expectBudget(err, "User budget exceeded");
  });
});

describe("known code table", () => {
  it.each([
    [403, "model_not_allowed", PermissionDeniedError],
    [403, "user_blocked", PermissionDeniedError],
    [403, "end_user_limit_reached", PermissionDeniedError],
    [424, "provider_not_configured", ProviderSetupError],
    [424, "provider_credential_rejected", ProviderSetupError],
    [424, "guardrail_not_configured", ProviderSetupError],
    [429, "rate_limited", RateLimitError],
    [429, "upstream_rate_limited", RateLimitError],
    [402, "insufficient_funds", InsufficientFundsError],
    [402, "pricing_required", InsufficientFundsError],
    [400, "invalid_model", ModelNotFoundError],
    [404, "model_not_found", ModelNotFoundError],
  ])("%i %s maps to its class", async (status, code, ErrorClass) => {
    const err = await completionError(
      jsonFetch(status, { detail: "nope", code }, { "Otari-Request-ID": REQUEST_ID }),
    );
    expect(err).toBeInstanceOf(ErrorClass);
    expect(err).not.toBeInstanceOf(AuthenticationError);
    expect(err.code).toBe(code);
    expect(err.requestId).toBe(REQUEST_ID);
    expect(err.statusCode).toBe(status);
    expect(err.message).toBe("nope");
  });

  it("429 rate_limited carries code and Retry-After", async () => {
    const err = (await completionError(
      jsonFetch(429, { detail: "slow down", code: "rate_limited" }, { "Retry-After": "12" }),
    )) as RateLimitError;
    expect(err).toBeInstanceOf(RateLimitError);
    expect(err.code).toBe("rate_limited");
    expect(err.retryAfter).toBe("12");
  });

  it("403 guardrail_violation with the code only in detail uses detail.message", async () => {
    const body = {
      detail: {
        code: "guardrail_violation",
        message: "Request blocked by guardrail",
        guardrails: [{ name: "pii" }],
      },
    };
    const err = await completionError(jsonFetch(403, body));
    expect(err).toBeInstanceOf(PermissionDeniedError);
    expect(err).not.toBeInstanceOf(AuthenticationError);
    expect(err.code).toBe("guardrail_violation");
    expect(err.message).toBe("Request blocked by guardrail");
  });

  it("422 invalid_request stays the status fallback with the code kept", async () => {
    const err = await completionError(
      jsonFetch(422, { detail: "messages: field required", code: "invalid_request" }),
    );
    expect(err.constructor).toBe(OtariError);
    expect(err.code).toBe("invalid_request");
    expect(err.message).toBe("messages: field required");
  });

  it("context_length_exceeded falls back by status", async () => {
    const err = await completionError(
      jsonFetch(400, { detail: "too long", code: "context_length_exceeded" }),
    );
    expect(err.constructor).toBe(OtariError);
    expect(err.code).toBe("context_length_exceeded");
  });
});

describe("unknown and malformed codes", () => {
  it.each([
    [400, OtariError],
    [403, AuthenticationError],
  ])("unknown code on %i falls back by status, code kept", async (status, ErrorClass) => {
    const err = await completionError(jsonFetch(status, { detail: "x", code: "future_thing" }));
    expect(err.constructor).toBe(ErrorClass);
    expect(err.code).toBe("future_thing");
    expect(err.message).toBe("x");
  });

  it("does not treat Object.prototype keys as known codes", async () => {
    const err = await completionError(jsonFetch(403, { detail: "x", code: "constructor" }));
    expect(err.constructor).toBe(AuthenticationError);
    expect(err.code).toBe("constructor");
  });

  it("header wins over body on disagreement", async () => {
    const err = await completionError(
      jsonFetch(
        403,
        { detail: "x", code: "model_not_allowed" },
        { "Otari-Error-Code": "budget_exceeded" },
      ),
    );
    expect(err).toBeInstanceOf(BudgetExceededError);
    expect(err.code).toBe("budget_exceeded");
  });

  it("top-level body code wins over detail.code", async () => {
    const err = await completionError(
      jsonFetch(403, {
        detail: { code: "guardrail_violation", message: "m" },
        code: "user_blocked",
      }),
    );
    expect(err.code).toBe("user_blocked");
  });

  it.each([
    ["Budget-Exceeded"],
    ["budget-exceeded"],
    ["1budget"],
    [`a${"b".repeat(64)}`],
    [""],
  ])("rejects malformed code %j", async (code) => {
    const err = await completionError(jsonFetch(403, { detail: "x", code }));
    expect(err.constructor).toBe(AuthenticationError);
    expect(err.code).toBeUndefined();
  });

  it("rejects a malformed header code and falls through to the body", async () => {
    const err = await completionError(
      jsonFetch(403, { detail: "x", code: "model_not_allowed" }, { "Otari-Error-Code": "Nope!" }),
    );
    expect(err).toBeInstanceOf(PermissionDeniedError);
    expect(err.code).toBe("model_not_allowed");
  });

  it("accepts a code of exactly 64 characters and trims whitespace", async () => {
    const code = `a${"b".repeat(63)}`;
    const err = await completionError(jsonFetch(400, { detail: "x", code: `  ${code} ` }));
    expect(err.code).toBe(code);
  });
});

describe("request ID", () => {
  it.each([
    ["has spaces", "req 123"],
    ["is too long", "r".repeat(129)],
    ["is not ASCII", "req_é"],
  ])("rejects a request ID that %s", async (_name, requestId) => {
    const err = await completionError(
      jsonFetch(400, { detail: "x" }, { "Otari-Request-ID": requestId }),
    );
    expect(err.requestId).toBeUndefined();
  });

  it("accepts a 128-character request ID", async () => {
    const requestId = "r".repeat(128);
    const err = await completionError(
      jsonFetch(400, { detail: "x" }, { "Otari-Request-ID": requestId }),
    );
    expect(err.requestId).toBe(requestId);
  });

  it("keeps attempt-id handling unchanged alongside request IDs", async () => {
    const err = await completionError(
      jsonFetch(
        402,
        { detail: "no funds", code: "insufficient_funds" },
        { "Otari-Attempt-ID": "abc-123", "Otari-Request-ID": REQUEST_ID },
      ),
    );
    expect(err).toBeInstanceOf(InsufficientFundsError);
    expect(err.message).toBe("no funds (attempt_id=abc-123)");
    expect(err.requestId).toBe(REQUEST_ID);
  });
});

describe("control plane", () => {
  it("maps errors by status fallback", async () => {
    const err = await client(jsonFetch(403, { detail: "Forbidden" }))
      .controlPlane.keys.list()
      .catch((e: unknown) => e as OtariError);
    expect(err).toBeInstanceOf(AuthenticationError);
  });

  it("maps a coded error too", async () => {
    const err = await client(
      jsonFetch(
        404,
        { detail: "Key not found", code: "future_thing" },
        {
          "Otari-Request-ID": REQUEST_ID,
        },
      ),
    )
      .controlPlane.keys.list()
      .catch((e: unknown) => e as OtariError);
    expect(err).toBeInstanceOf(ModelNotFoundError);
    expect((err as OtariError).code).toBe("future_thing");
    expect((err as OtariError).requestId).toBe(REQUEST_ID);
  });
});

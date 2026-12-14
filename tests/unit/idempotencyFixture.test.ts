/**
 * Idempotent replay against a real gateway, a fake provider, and a lossy
 * proxy (the shared sdk-replay-fixture). Skipped unless
 * `OTARI_FIXTURE_PROXY_URL` is set, so CI needs no change. To run it:
 *
 *   ./fixture.sh up && eval "$(./fixture.sh env)"
 *   npx vitest run tests/unit/idempotencyFixture.test.ts
 *
 * Everything inference-related goes through the SDK's public API, pointed at
 * the proxy. Control-plane assertions use plain `fetch` against the relay.
 * Scope: buffered chat completions, messages (bridged to chat completions on
 * the fake provider), and responses. No streaming, no MCP.
 */

import { randomUUID } from "node:crypto";
import { describe, expect, it } from "vitest";
import {
  ConnectionError,
  GatewayTimeoutError,
  IdempotencyInFlightError,
  IdempotencyKeyReusedError,
  type InferenceRequestOptions,
  OtariClient,
  type OtariResponse,
} from "../../src/index.js";

const env = (name: string) => process.env[name]?.replace(/\/+$/, "") ?? "";
const PROXY = env("OTARI_FIXTURE_PROXY_URL");
const GATEWAY = env("OTARI_FIXTURE_GATEWAY_URL");
const CONTROL = env("OTARI_FIXTURE_CONTROL_URL");
const MASTER = process.env.OTARI_FIXTURE_MASTER_KEY ?? "";
const MODEL = process.env.OTARI_FIXTURE_MODEL ?? "fake:fake-model";
/** 10 input tokens at $1/M plus 20 output tokens at $2/M. */
const ONE_CALL_SPEND = 0.00005;

interface Drop {
  status: number;
  headers: Record<string, string>;
  body: string;
  json: { id?: string } | null;
  idempotencyKey?: string;
}

interface FixtureState {
  providerHits: number;
  proxyRequests: number;
  drops: Drop[];
}

async function control<T>(path: string, body?: unknown): Promise<T> {
  const response = await fetch(
    `${CONTROL}${path}`,
    body === undefined
      ? {}
      : {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(body),
        },
  );
  return (await response.json()) as T;
}

const state = () => control<FixtureState>("/state");

async function admin<T>(method: string, path: string, body?: unknown): Promise<T> {
  const response = await fetch(`${GATEWAY}${path}`, {
    method,
    headers: { authorization: `Bearer ${MASTER}`, "content-type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await response.text();
  if (!response.ok) throw new Error(`${method} ${path} -> ${response.status}: ${text}`);
  return JSON.parse(text) as T;
}

interface Caller {
  userId: string;
  client: OtariClient;
}

async function newCaller(tag: string): Promise<Caller> {
  const userId = `ts-sdk-${tag}-${randomUUID().slice(0, 8)}`;
  const key = await admin<{ key: string }>("POST", "/api/v1/keys", {
    user_id: userId,
    key_name: `ts sdk ${tag}`,
  });
  return { userId, client: new OtariClient({ apiBase: PROXY, apiKey: key.key }) };
}

const usageRows = async (userId: string) =>
  (await admin<unknown[]>("GET", `/api/v1/users/${encodeURIComponent(userId)}/usage?limit=1000`))
    .length;
const spend = async (userId: string) =>
  (await admin<{ spend: number }>("GET", `/api/v1/users/${encodeURIComponent(userId)}`)).spend;

type Send = (
  client: OtariClient,
  options?: InferenceRequestOptions,
  changed?: boolean,
) => Promise<OtariResponse<unknown>>;

/** One protocol: its buffered metadata call, with an optional changed request. */
const PROTOCOLS: Array<{ name: string; send: Send }> = [
  {
    name: "chat",
    send: (c, o, changed) =>
      c.withResponseMetadata.completion(
        { model: MODEL, messages: [{ role: "user", content: changed ? "say bye" : "say hi" }] },
        o,
      ),
  },
  {
    name: "messages",
    send: (c, o, changed) =>
      c.withResponseMetadata.message(
        {
          model: MODEL,
          max_tokens: 64,
          messages: [{ role: "user", content: changed ? "say bye" : "say hi" }],
        },
        o,
      ),
  },
  {
    name: "responses",
    send: (c, o, changed) =>
      c.withResponseMetadata.response({ model: MODEL, input: changed ? "say bye" : "say hi" }, o),
  },
];

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** The documented caller-side recipe: same request, same key, wait `retryAfter` on 409. */
async function retrySameKey(
  send: Send,
  client: OtariClient,
  key: string,
): Promise<OtariResponse<unknown>> {
  for (let attempt = 0; attempt < 10; attempt++) {
    try {
      return await send(client, { idempotencyKey: key });
    } catch (error) {
      if (!(error instanceof IdempotencyInFlightError)) throw error;
      await sleep(Math.min(error.retryAfter ?? 1, 5) * 1000);
    }
  }
  throw new Error("still in flight after 10 attempts");
}

/** Decode a captured gateway body the same way the SDK decodes a live one. */
async function decodeLikeSdk(send: Send, body: string): Promise<OtariResponse<unknown>> {
  const client = new OtariClient({
    apiBase: "http://decode.invalid",
    apiKey: "unused",
    fetch: (async () =>
      new Response(body, {
        status: 200,
        headers: { "content-type": "application/json" },
      })) as typeof fetch,
  });
  return send(client);
}

async function failure(promise: Promise<unknown>): Promise<unknown> {
  try {
    await promise;
  } catch (error) {
    return error;
  }
  throw new Error("expected the call to fail");
}

/** The innermost `cause` code or message, e.g. `UND_ERR_SOCKET`. */
function rootCause(error: unknown): string {
  type Link = { cause?: unknown; code?: unknown; message?: unknown; originalError?: unknown };
  let current = ((error as Link).originalError ?? error) as Link | undefined;
  while (current?.cause && typeof current.cause === "object")
    current = current.cause as typeof current;
  return String(current?.code ?? current?.message ?? "unknown");
}

const dataId = (result: OtariResponse<unknown>) => (result.data as { id?: string }).id;

describe.skipIf(!PROXY)("idempotent replay against the real gateway fixture", () => {
  describe.each(PROTOCOLS)("$name", ({ name, send }) => {
    it("A: a lost response replays on retry, executed and billed once", async () => {
      const caller = await newCaller(`a-${name}`);
      const key = randomUUID();
      const s0 = await state();

      await control("/drop-next", { count: 1 });
      const lost = await failure(send(caller.client, { idempotencyKey: key }));
      expect(lost).toBeInstanceOf(ConnectionError);
      expect(lost).not.toBeInstanceOf(GatewayTimeoutError);

      const s1 = await state();
      expect(s1.proxyRequests - s0.proxyRequests).toBe(1);
      expect(s1.drops.length - s0.drops.length).toBe(1);
      const dropped = s1.drops.at(-1) as Drop;
      expect(dropped.status).toBe(200);
      expect(dropped.idempotencyKey).toBe(key);
      const droppedRequestId = dropped.headers["otari-request-id"];
      expect(droppedRequestId).toBeTruthy();
      expect(s1.providerHits - s0.providerHits).toBe(1);

      const replay = await retrySameKey(send, caller.client, key);
      expect(replay.metadata.idempotentReplayed).toBe(true);
      expect(replay.requestId).toBe(droppedRequestId);
      expect(dataId(replay)).toBe(dropped.json?.id);
      const expected = await decodeLikeSdk(send, dropped.body);
      expect(replay.data).toEqual(expected.data);
      expect(replay.metadata.cost).toEqual(expected.metadata.cost);

      const again = await retrySameKey(send, caller.client, key);
      expect(again.metadata.idempotentReplayed).toBe(true);
      expect(again.requestId).toBe(droppedRequestId);
      expect(again.data).toEqual(expected.data);

      const s2 = await state();
      expect(s2.providerHits - s0.providerHits).toBe(1);
      expect(await usageRows(caller.userId)).toBe(1);
      expect(Math.abs((await spend(caller.userId)) - ONE_CALL_SPEND)).toBeLessThan(1e-12);
      console.info(
        `[fixture A ${name}] lost=ConnectionError(${rootCause(lost)}) ` +
          `id=${dataId(replay)} requestId=${droppedRequestId} replayed=true,true ` +
          `providerHits+${s2.providerHits - s0.providerHits} usageRows=1 spend=${await spend(caller.userId)}`,
      );
    }, 60_000);

    it("B: a concurrent retry while in flight is IdempotencyInFlightError, then replays", async () => {
      const caller = await newCaller(`b-${name}`);
      const key = randomUUID();
      const s0 = await state();
      await control("/gate", { closed: true });
      let first: OtariResponse<unknown>;
      try {
        const pending = send(caller.client, { idempotencyKey: key });
        for (let i = 0; i < 100; i++) {
          if ((await state()).providerHits - s0.providerHits >= 1) break;
          await sleep(50);
        }
        const inFlight = await failure(send(caller.client, { idempotencyKey: key }));
        expect(inFlight).toBeInstanceOf(IdempotencyInFlightError);
        expect((inFlight as IdempotencyInFlightError).statusCode).toBe(409);
        expect((inFlight as IdempotencyInFlightError).retryAfter).toBe(5);
        expect((await state()).providerHits - s0.providerHits).toBe(1);
        await control("/gate", { closed: false });
        first = await pending;
      } finally {
        await control("/gate", { closed: false });
      }
      expect(first.metadata.idempotentReplayed).toBe(false);
      const third = await send(caller.client, { idempotencyKey: key });
      expect(third.metadata.idempotentReplayed).toBe(true);
      expect(dataId(third)).toBe(dataId(first));
      expect((await state()).providerHits - s0.providerHits).toBe(1);
      expect(await usageRows(caller.userId)).toBe(1);
      console.info(`[fixture B ${name}] 409 retryAfter=5, then replayed id=${dataId(third)}`);
    }, 60_000);

    it("C: reusing a key for a changed request is IdempotencyKeyReusedError", async () => {
      const caller = await newCaller(`c-${name}`);
      const key = randomUUID();
      await send(caller.client, { idempotencyKey: key });
      const s0 = await state();
      const reused = await failure(send(caller.client, { idempotencyKey: key }, true));
      expect(reused).toBeInstanceOf(IdempotencyKeyReusedError);
      expect((reused as IdempotencyKeyReusedError).statusCode).toBe(422);
      expect((await state()).providerHits - s0.providerHits).toBe(0);
      expect(await usageRows(caller.userId)).toBe(1);
      console.info(`[fixture C ${name}] 422 -> IdempotencyKeyReusedError, no execution`);
    }, 60_000);

    it("D: two unkeyed identical calls execute and bill twice (control)", async () => {
      const caller = await newCaller(`d-${name}`);
      const s0 = await state();
      const a = await send(caller.client);
      const b = await send(caller.client);
      expect(a.metadata.idempotentReplayed).toBe(false);
      expect(b.metadata.idempotentReplayed).toBe(false);
      expect(dataId(a)).not.toBe(dataId(b));
      expect((await state()).providerHits - s0.providerHits).toBe(2);
      expect(await usageRows(caller.userId)).toBe(2);
      console.info(`[fixture D ${name}] unkeyed: providerHits+2 usageRows=2`);
    }, 60_000);
  });
});

/**
 * Per-call response metadata: served-by headers and inline cost, on buffered
 * calls and streams. Everything is mocked at the injected `fetch`.
 */

import { describe, expect, it } from "vitest";
import { OtariClient } from "../../src/client.js";
import type { ResponseMetadata } from "../../src/index.js";

const SERVED_BY = {
  "Otari-Request-ID": "req-1",
  "Otari-Provider": "azure-eu",
  "Otari-Model": "gpt-4o-mini",
  "Otari-Attempt-Count": "2",
  "Otari-Fallback": "true",
  "Otari-Deployment-Paid": "false",
  "Otari-Response-Duration-Ms": "153",
};

const PARSED_HEADERS = {
  requestId: "req-1",
  provider: "azure-eu",
  model: "gpt-4o-mini",
  attemptCount: 2,
  fallback: true,
  deploymentPaid: false,
  durationMs: 153,
  idempotentReplayed: false,
};

const ABSENT: ResponseMetadata = {
  requestId: null,
  provider: null,
  model: null,
  attemptCount: null,
  fallback: null,
  deploymentPaid: null,
  durationMs: null,
  idempotentReplayed: false,
  cost: { kind: "not_reported" },
};

const USAGE = { cost_usd: "0.012400", pricing_source: "deployment", tool_cost_usd: "0.000000" };
const REPORTED = {
  kind: "reported",
  costUsd: "0.012400",
  pricingSource: "deployment",
  toolCostUsd: "0.000000",
};

const CHAT_BODY = {
  id: "chatcmpl-1",
  object: "chat.completion",
  created: 1,
  model: "openai:gpt-4o-mini",
  choices: [{ index: 0, finish_reason: "stop", message: { role: "assistant", content: "Hi" } }],
};
const MESSAGE_BODY = {
  id: "msg-1",
  type: "message",
  role: "assistant",
  model: "anthropic:claude-3-5-sonnet",
  content: [{ type: "text", text: "Hi" }],
};
const RESPONSES_BODY = { id: "resp-1", output_text: "Hi", output: [] };

function jsonFetch(body: unknown, headers: Record<string, string> = {}): typeof fetch {
  return (async () =>
    new Response(JSON.stringify(body), {
      status: 200,
      headers: { "content-type": "application/json", ...headers },
    })) as unknown as typeof fetch;
}

function sseFetch(events: unknown[], headers: Record<string, string> = {}, done = true) {
  const body =
    events.map((e) => `data: ${typeof e === "string" ? e : JSON.stringify(e)}\n\n`).join("") +
    (done ? "data: [DONE]\n\n" : "");
  return (async () =>
    new Response(body, {
      status: 200,
      headers: { "content-type": "text/event-stream", ...headers },
    })) as unknown as typeof fetch;
}

function client(fetchImpl: typeof fetch): OtariClient {
  return new OtariClient({ apiBase: "http://localhost:8000", apiKey: "vk", fetch: fetchImpl });
}

const buffered = [
  {
    endpoint: "completion",
    body: CHAT_BODY,
    call: (c: OtariClient) => c.withResponseMetadata.completion({ model: "m", messages: [] }),
  },
  {
    endpoint: "message",
    body: MESSAGE_BODY,
    call: (c: OtariClient) =>
      c.withResponseMetadata.message({ model: "m", messages: [], max_tokens: 8 }),
  },
  {
    endpoint: "response",
    body: RESPONSES_BODY,
    call: (c: OtariClient) => c.withResponseMetadata.response({ model: "m", input: [] }),
  },
];

describe("buffered response metadata", () => {
  it.each(buffered)("parses every served-by header on $endpoint", async ({ body, call }) => {
    const result = await call(client(jsonFetch(body, SERVED_BY)));
    expect(result.metadata).toEqual({ ...PARSED_HEADERS, cost: { kind: "not_reported" } });
    expect(result.requestId).toBe("req-1");
  });

  it.each(buffered)("reports every field absent without Otari headers on $endpoint", async ({
    body,
    call,
  }) => {
    const result = await call(client(jsonFetch(body)));
    expect(result.metadata).toEqual(ABSENT);
    expect(result.data).toMatchObject({ id: body.id });
  });

  it.each(buffered)("drops only malformed fields on $endpoint", async ({ body, call }) => {
    const headers = {
      ...SERVED_BY,
      "Otari-Attempt-Count": "x",
      "Otari-Fallback": "yes",
      "Otari-Deployment-Paid": "TRUE",
      "Otari-Response-Duration-Ms": "1.5",
    };
    const result = await call(client(jsonFetch(body, headers)));
    expect(result.metadata).toMatchObject({
      requestId: "req-1",
      provider: "azure-eu",
      model: "gpt-4o-mini",
      attemptCount: null,
      fallback: null,
      deploymentPaid: null,
      durationMs: null,
    });
  });

  it.each(buffered)("does not infer the model from the $endpoint body", async ({ body, call }) => {
    const { "Otari-Model": _, ...headers } = SERVED_BY;
    const result = await call(client(jsonFetch(body, headers)));
    expect(result.metadata.provider).toBe("azure-eu");
    expect(result.metadata.model).toBeNull();
  });

  it.each(buffered)("reads reported cost from the top-level $endpoint usage", async ({
    body,
    call,
  }) => {
    const result = await call(client(jsonFetch({ ...body, usage: USAGE })));
    expect(result.metadata.cost).toEqual(REPORTED);
  });

  it.each(buffered)("reports a zero cost on $endpoint", async ({ body, call }) => {
    const usage = { cost_usd: "0.000000", pricing_source: "defaults" };
    const result = await call(client(jsonFetch({ ...body, usage })));
    expect(result.metadata.cost).toEqual({
      kind: "reported",
      costUsd: "0.000000",
      pricingSource: "defaults",
      toolCostUsd: null,
    });
  });

  it.each([
    { case: "cost without pricing source", usage: { cost_usd: "0.010000" } },
    { case: "pricing source without cost", usage: { pricing_source: "deployment" } },
    { case: "malformed cost", usage: { cost_usd: "0.01", pricing_source: "deployment" } },
    { case: "numeric cost", usage: { cost_usd: 0.01, pricing_source: "deployment" } },
    { case: "no usage", usage: undefined },
  ])("reports not_reported for $case", async ({ usage }) => {
    const c = client(jsonFetch({ ...CHAT_BODY, usage }));
    const result = await c.withResponseMetadata.completion({ model: "m", messages: [] });
    expect(result.metadata.cost).toEqual({ kind: "not_reported" });
  });

  it("keeps plain methods returning only the data", async () => {
    const c = client(jsonFetch({ ...CHAT_BODY, usage: USAGE }, SERVED_BY));
    const plain = await c.completion({ model: "m", messages: [] });
    const wrapped = await c.withResponseMetadata.completion({ model: "m", messages: [] });
    expect(plain).toEqual(wrapped.data);
    expect(plain).not.toHaveProperty("requestId");
  });

  it("keeps metadata per call for parallel calls on one client", async () => {
    const fetchImpl = (async (_url: string, init?: RequestInit) => {
      const { model } = JSON.parse(init?.body as string) as { model: string };
      const usage = { cost_usd: model === "a" ? "0.000001" : "0.000002", pricing_source: model };
      return new Response(JSON.stringify({ ...CHAT_BODY, usage }), {
        status: 200,
        headers: { "Otari-Request-ID": `req-${model}`, "Otari-Provider": `provider-${model}` },
      });
    }) as unknown as typeof fetch;
    const c = client(fetchImpl);

    const [a, b] = await Promise.all([
      c.withResponseMetadata.completion({ model: "a", messages: [] }),
      c.withResponseMetadata.completion({ model: "b", messages: [] }),
    ]);

    expect(a.metadata).toMatchObject({ requestId: "req-a", provider: "provider-a" });
    expect(a.metadata.cost).toMatchObject({ costUsd: "0.000001", pricingSource: "a" });
    expect(b.metadata).toMatchObject({ requestId: "req-b", provider: "provider-b" });
    expect(b.metadata.cost).toMatchObject({ costUsd: "0.000002", pricingSource: "b" });
  });
});

const chunk = (extra: Record<string, unknown>) => ({
  id: "chunk",
  object: "chat.completion.chunk",
  model: "m",
  created: 1,
  choices: [{ index: 0, delta: { content: "Hi" } }],
  ...extra,
});

const streams = [
  {
    endpoint: "completion",
    open: (c: OtariClient) =>
      c.withResponseMetadata.completion({ model: "m", messages: [], stream: true }),
    events: [chunk({}), chunk({ choices: [], usage: { total_tokens: 3, ...USAGE } })],
  },
  {
    endpoint: "message",
    open: (c: OtariClient) =>
      c.withResponseMetadata.message({ model: "m", messages: [], max_tokens: 8, stream: true }),
    events: [
      { type: "content_block_delta", delta: { type: "text_delta", text: "Hi" } },
      { type: "message_delta", delta: { stop_reason: "end_turn" }, usage: USAGE },
      { type: "message_stop" },
    ],
  },
  {
    endpoint: "response",
    open: (c: OtariClient) =>
      c.withResponseMetadata.response({ model: "m", input: [], stream: true }),
    events: [
      { type: "response.output_text.delta", delta: "Hi" },
      { type: "response.completed", response: { id: "resp-1", usage: USAGE } },
    ],
  },
];

describe("stream response metadata", () => {
  it.each(streams)("exposes $endpoint headers before the first item", async ({ open, events }) => {
    const stream = await open(client(sseFetch(events, SERVED_BY)));
    expect(stream.metadata).toMatchObject(PARSED_HEADERS);
    expect(stream.metadata.cost).toEqual({ kind: "not_reported" });
    expect(stream.requestId).toBe("req-1");
  });

  it.each(streams)("reports $endpoint cost on the terminal usage event", async ({
    open,
    events,
  }) => {
    const stream = await open(client(sseFetch(events, SERVED_BY)));
    const seen: string[] = [];
    for await (const _ of stream as AsyncIterable<unknown>) {
      seen.push(stream.metadata.cost.kind);
    }
    expect(seen[0]).toBe("not_reported");
    expect(stream.metadata.cost).toEqual(REPORTED);
  });

  it.each(streams)("reports every $endpoint field absent without Otari headers", async ({
    open,
    events,
  }) => {
    const stream = await open(client(sseFetch(events.slice(0, 1))));
    expect(stream.metadata).toEqual(ABSENT);
    await Array.fromAsync(stream as AsyncIterable<unknown>);
    expect(stream.metadata.cost).toEqual({ kind: "not_reported" });
  });

  it("ignores a chat usage chunk without inline cost", async () => {
    const events = [chunk({ choices: [], usage: { total_tokens: 3 } })];
    const stream = await streams[0].open(client(sseFetch(events)));
    await Array.fromAsync(stream as AsyncIterable<unknown>);
    expect(stream.metadata.cost).toEqual({ kind: "not_reported" });
  });

  it("stays not_reported when the stream ends with an error event", async () => {
    const events = [chunk({}), { error: { message: "upstream failed" } }];
    const stream = await streams[0].open(client(sseFetch(events, SERVED_BY)));
    await expect(Array.fromAsync(stream as AsyncIterable<unknown>)).rejects.toThrow();
    expect(stream.metadata.cost).toEqual({ kind: "not_reported" });
    expect(stream.metadata.requestId).toBe("req-1");
  });

  it("stays not_reported when the caller closes the stream early", async () => {
    const stream = await streams[0].open(client(sseFetch(streams[0].events, SERVED_BY)));
    for await (const _ of stream as AsyncIterable<unknown>) break;
    expect(stream.controller.signal.aborted).toBe(true);
    expect(stream.metadata.cost).toEqual({ kind: "not_reported" });
  });

  it("keeps cost per stream for parallel streams", async () => {
    const fetchImpl = (async (_url: string, init?: RequestInit) => {
      const { model } = JSON.parse(init?.body as string) as { model: string };
      const usage = { cost_usd: model === "a" ? "0.000001" : "0.000002", pricing_source: model };
      const body = `data: ${JSON.stringify(chunk({ choices: [], usage }))}\n\ndata: [DONE]\n\n`;
      return new Response(body, {
        status: 200,
        headers: { "content-type": "text/event-stream", "Otari-Request-ID": `req-${model}` },
      });
    }) as unknown as typeof fetch;
    const c = client(fetchImpl);

    const [a, b] = await Promise.all([
      c.withResponseMetadata.completion({ model: "a", messages: [], stream: true }),
      c.withResponseMetadata.completion({ model: "b", messages: [], stream: true }),
    ]);
    await Array.fromAsync(b);
    expect(b.metadata.cost).toMatchObject({ costUsd: "0.000002" });
    expect(a.metadata.cost).toEqual({ kind: "not_reported" });
    await Array.fromAsync(a);
    expect(a.metadata).toMatchObject({ requestId: "req-a", cost: { costUsd: "0.000001" } });
  });
});

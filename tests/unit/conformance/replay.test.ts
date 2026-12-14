/**
 * Shared SDK conformance suite, tier 1 (mocked replay).
 *
 * Runs every case in the vendored pack (`tests/conformance/pack/`) through the
 * public `OtariClient` API against the pack's loopback replay server, and
 * asserts each case's `expect` block. See the pack's README for the contract.
 * Loopback only, no sleeps.
 */

import { createHash, randomUUID } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { OtariClient, OtariError, type RequestOptions, StreamError } from "../../../src/index.js";
import { errorFields, kindsOf, orNull, PACK_DIR, StreamObserver } from "./adapter.js";
import { pythonSkipReason, type ReplayServer, startReplayServer } from "./server.js";

type Protocol = "chat" | "responses" | "messages";

interface Call {
  api: Protocol;
  auth: "api_key" | "platform";
  credential: string;
  input: string;
  model: string;
  stream: boolean;
  cancel?: { after_events?: number; deadline_ms?: number; within_ms: number };
}

type Expect = Record<string, any>;

interface Case {
  id: string;
  protocol: Protocol;
  call: Call;
  expect: Expect;
}

interface XfailEntry {
  reason: "unsupported" | "p0-pending";
  issue: string;
}

interface Result {
  outcome: string;
  error?: unknown;
  requestId: unknown;
  text?: unknown;
  stream?: StreamObserver;
  /** Items yielded, or errors raised, after the first stream error. */
  afterError: number;
}

const ENV_VARS = ["OTARI_API_KEY", "OTARI_AI_TOKEN", "OTARI_API_BASE", "OTARI_ADMIN_KEY"];
const SUPPORTED_APIS = new Set(["chat", "responses", "messages"]);
const OUTCOMES = new Set(["ok", "http_error", "stream_error", "stream_truncated", "cancelled"]);
/** The pack's per-call request ID case: two calls in one namespace. */
const PER_CALL_CASE = "rid.nonstream.ok";

const CASES: Case[] = readdirSync(`${PACK_DIR}cases`)
  .filter((name) => existsSync(`${PACK_DIR}cases/${name}/case.json`))
  .sort()
  .map((name) => JSON.parse(readFileSync(`${PACK_DIR}cases/${name}/case.json`, "utf8")) as Case);

const XFAIL = JSON.parse(readFileSync(new URL("./xfail.json", import.meta.url), "utf8")) as Record<
  string,
  XfailEntry
>;

/** Replace `{{call}}` with the 1-based call number, everywhere in `expect`. */
function forCall<T>(value: T, n: number): T {
  return JSON.parse(JSON.stringify(value).replaceAll("{{call}}", String(n))) as T;
}

function needsDeadline(c: Case): boolean {
  return c.call.cancel?.deadline_ms !== undefined;
}

function describeError(error: unknown): string {
  if (error instanceof OtariError) {
    return `${error.name}(status=${error.statusCode}, code=${error.code}): ${error.message}`;
  }
  return error instanceof Error ? `${error.name}: ${error.message}` : String(error);
}

const skipReason = pythonSkipReason();

if (skipReason) {
  describe("conformance replay", () => {
    it.skip(skipReason, () => {});
  });
} else {
  describe("conformance replay (tier 1)", () => {
    let server: ReplayServer;
    const savedEnv: Record<string, string | undefined> = {};

    beforeAll(async () => {
      for (const name of ENV_VARS) {
        savedEnv[name] = process.env[name];
        delete process.env[name];
      }
      server = await startReplayServer();
    });

    afterAll(async () => {
      await server?.stop();
      for (const name of ENV_VARS) {
        if (savedEnv[name] === undefined) delete process.env[name];
        else process.env[name] = savedEnv[name];
      }
    });

    function clientFor(call: Call, baseUrl: string): OtariClient {
      if (call.auth === "platform") {
        return new OtariClient({ apiBase: baseUrl, platformToken: call.credential });
      }
      if (call.auth === "api_key") {
        return new OtariClient({ apiBase: baseUrl, apiKey: call.credential });
      }
      throw new Error(`harness does not know auth mode ${String(call.auth)}`);
    }

    async function observed(ns: string, waitMs = 0): Promise<Record<string, any>> {
      const query = waitMs ? `?wait_ms=${waitMs}` : "";
      const res = await fetch(`${server.baseUrl}/__control/observed/${ns}${query}`);
      expect(res.status).toBe(200);
      return (await res.json()) as Record<string, any>;
    }

    /** Open the call through the public API; streams come back unconsumed. */
    async function open(
      client: OtariClient,
      call: Call,
      stream: boolean,
      options?: RequestOptions,
    ): Promise<any> {
      const messages = [{ role: "user", content: call.input }];
      const meta = client.withResponseMetadata;
      const model = call.model;
      if (call.api === "chat") {
        return stream
          ? meta.completion({ model, messages, stream: true }, options)
          : meta.completion({ model, messages }, options);
      }
      if (call.api === "responses") {
        return stream
          ? meta.response({ model, input: call.input, stream: true }, options)
          : meta.response({ model, input: call.input }, options);
      }
      return stream
        ? meta.message({ model, messages, max_tokens: 16, stream: true }, options)
        : meta.message({ model, messages, max_tokens: 16 }, options);
    }

    function nonStreamText(api: Protocol, data: any): unknown {
      if (api === "chat") return data?.choices?.[0]?.message?.content ?? null;
      if (api === "messages") return data?.content?.[0]?.text ?? null;
      return data?.output_text ?? null;
    }

    async function perform(client: OtariClient, c: Case): Promise<Result> {
      const { call } = c;
      let opened: any;
      try {
        opened = await open(client, call, call.stream);
      } catch (error) {
        const http = error instanceof OtariError && !(error instanceof StreamError);
        return {
          outcome: http ? "http_error" : "unexpected_error",
          error,
          requestId: error instanceof OtariError ? orNull(error.requestId) : null,
          afterError: 0,
        };
      }
      if (!call.stream) {
        return {
          outcome: "ok",
          requestId: orNull(opened.requestId),
          text: nonStreamText(call.api, opened.data),
          afterError: 0,
        };
      }

      const observer = new StreamObserver(c.protocol);
      const iterator: AsyncIterator<unknown> = opened[Symbol.asyncIterator]();
      let error: unknown;
      for (;;) {
        let step: IteratorResult<unknown>;
        try {
          step = await iterator.next();
        } catch (e) {
          error = e;
          break;
        }
        if (step.done) break;
        observer.observe(step.value);
      }

      // Exactly one error: once it is raised the stream yields and raises nothing more.
      let afterError = 0;
      if (error !== undefined) {
        try {
          if (!(await iterator.next()).done) afterError++;
        } catch {
          afterError++;
        }
      }

      let outcome = "ok";
      if (error !== undefined) {
        const kinds = kindsOf(error);
        outcome = kinds.has("stream_truncated")
          ? "stream_truncated"
          : kinds.has("stream_error")
            ? "stream_error"
            : "unexpected_error";
      }
      return { outcome, error, requestId: orNull(opened.requestId), stream: observer, afterError };
    }

    function check(c: Case, exp: Expect, res: Result): void {
      const where = `${c.id}: ${res.error ? describeError(res.error) : "no error"}`;
      expect(res.outcome, `outcome (${where})`).toBe(exp.outcome);
      if ("request_id" in exp) expect(res.requestId, `request_id (${where})`).toBe(exp.request_id);
      if ("text" in exp) expect(res.text, `text (${where})`).toBe(exp.text);

      if (exp.stream) {
        expect(res.stream, `stream (${where})`).toBeDefined();
        expect(res.stream!.text, `stream.text (${where})`).toBe(exp.stream.text);
        if (exp.outcome === "ok") {
          if ("usage" in exp.stream) {
            expect(res.stream!.usage, `stream.usage (${where})`).toEqual(exp.stream.usage);
          }
          // Chat does not surface its terminal ([DONE] or finish_reason) as an event.
          if ("terminal" in exp.stream && c.protocol !== "chat") {
            expect(res.stream!.terminal, `stream.terminal (${where})`).toBe(exp.stream.terminal);
          }
        }
      }

      if (exp.outcome === "stream_error") {
        expect(res.afterError, `exactly one stream error (${where})`).toBe(0);
      }
      if (exp.error && res.error !== undefined) {
        const kinds = kindsOf(res.error);
        expect([...kinds], `error.kind (${where})`).toContain(exp.error.kind);
        expect(res.error, where).toBeInstanceOf(OtariError);
        const fields = errorFields(res.error as OtariError) as Record<string, unknown>;
        for (const key of [
          "status",
          "code",
          "request_id",
          "retry_after_s",
          "budget_scope",
          "provider",
        ]) {
          if (key in exp.error && key in fields) {
            expect(fields[key], `error.${key} (${where})`).toEqual(exp.error[key]);
          }
        }
      }
    }

    /** `expect` with one `also_acceptable` allowance applied (dotted keys). */
    function withAllowance(exp: Expect, allowance: Record<string, unknown>): Expect {
      const alt = structuredClone(exp);
      delete alt.also_acceptable;
      for (const [path, value] of Object.entries(allowance)) {
        if (path === "reason") continue;
        const keys = path.split(".");
        let target = alt;
        for (const key of keys.slice(0, -1)) target = target[key] ??= {};
        target[keys.at(-1)!] = value;
      }
      return alt;
    }

    async function assertExpect(
      c: Case,
      exp: Expect,
      res: Result,
      annotate: (message: string) => Promise<unknown>,
    ): Promise<void> {
      try {
        check(c, exp, res);
      } catch (primary) {
        for (const allowance of exp.also_acceptable ?? []) {
          try {
            check(c, withAllowance(exp, allowance), res);
          } catch {
            continue;
          }
          await annotate(`also_acceptable: ${allowance.reason}`);
          return;
        }
        throw primary;
      }
    }

    async function runCancelMid(c: Case, client: OtariClient, ns: string): Promise<void> {
      const cancel = c.call.cancel!;
      const exp = forCall(c.expect, 1);
      const stream = await open(client, c.call, true);
      expect(orNull(stream.requestId), "request_id").toBe(exp.request_id);

      const observer = new StreamObserver(c.protocol);
      let outcome = "ok";
      let cancelledAt: number | undefined;
      let returnedAt: number | undefined;
      try {
        for await (const item of stream) {
          observer.observe(item);
          if (observer.deltas >= (cancel.after_events ?? 1)) {
            cancelledAt = performance.now();
            break;
          }
        }
        returnedAt = performance.now();
        if (cancelledAt !== undefined) outcome = "cancelled";
      } catch (error) {
        outcome = kindsOf(error).has("cancelled") ? "cancelled" : describeError(error);
      }

      expect(cancelledAt, "the stream ended before the cancel point").toBeDefined();
      expect(outcome).toBe(exp.outcome);
      expect(returnedAt! - cancelledAt!).toBeLessThan(cancel.within_ms);

      const seen = await observed(ns, exp.server_observes_disconnect_within_ms ?? 2000);
      expect(seen.mismatches).toEqual([]);
      expect(seen.disconnected, "server saw the disconnect").toBe(true);
      expect(seen.completed, "server did not complete the body").toBe(0);
    }

    /**
     * Pack step 7, `cancel.before_headers`: a caller deadline
     * (`AbortSignal.timeout`) fires while the server withholds headers. The
     * native `TimeoutError` maps to `timeout`, an accepted allowance.
     */
    async function runCancelBeforeHeaders(
      c: Case,
      client: OtariClient,
      ns: string,
      annotate: (message: string) => Promise<unknown>,
    ): Promise<void> {
      const cancel = c.call.cancel!;
      const exp = forCall(c.expect, 1);
      const started = performance.now();
      let outcome = "ok";
      try {
        const stream = await open(client, c.call, c.call.stream, {
          signal: AbortSignal.timeout(cancel.deadline_ms!),
        });
        for await (const _ of stream) {
          // Headers are withheld, so no item is expected.
        }
      } catch (error) {
        const kinds = kindsOf(error);
        outcome = kinds.has("cancelled")
          ? "cancelled"
          : kinds.has("timeout")
            ? "timeout"
            : describeError(error);
      }
      const elapsed = performance.now() - started;

      const accepted = [exp.outcome, ...(exp.also_acceptable ?? []).map((a: Expect) => a.outcome)];
      expect(accepted, "outcome").toContain(outcome);
      if (outcome !== exp.outcome) await annotate(`also_acceptable: ${outcome}`);
      expect(elapsed).toBeLessThan(exp.client_returns_within_ms ?? cancel.within_ms);

      const seen = await observed(ns, exp.server_observes_disconnect_within_ms ?? 2000);
      expect(seen.mismatches).toEqual([]);
      expect(seen.disconnected, "server saw the disconnect").toBe(true);
      expect(seen.completed, "server did not complete the body").toBe(0);
    }

    async function runCase(
      c: Case,
      annotate: (message: string) => Promise<unknown>,
    ): Promise<void> {
      if (!SUPPORTED_APIS.has(c.call.api)) throw new Error(`unknown call.api ${c.call.api}`);
      if (!OUTCOMES.has(c.expect.outcome)) {
        throw new Error(`unknown expected outcome ${c.expect.outcome}`);
      }
      const ns = `${c.id}@${randomUUID()}`;
      const client = clientFor(c.call, `${server.baseUrl}/__case/${ns}`);

      if (needsDeadline(c)) return runCancelBeforeHeaders(c, client, ns, annotate);
      if (c.call.cancel) return runCancelMid(c, client, ns);
      if (c.expect.outcome === "cancelled")
        throw new Error("cancelled outcome without call.cancel");

      const calls = c.id === PER_CALL_CASE ? 2 : 1;
      const results: Result[] = [];
      for (let n = 1; n <= calls; n++) results.push(await perform(client, c));

      const seen = await observed(ns);
      expect(seen.mismatches, "request did not match case.request").toEqual([]);
      expect(seen.requests, "request count (no retries)").toBe(calls);

      for (const [i, res] of results.entries()) {
        await assertExpect(c, forCall(c.expect, i + 1), res, annotate);
      }
    }

    it("enumerates the pack: every case runs or is listed in xfail.json", () => {
      expect(CASES.length).toBeGreaterThan(0);
      const ids = new Set(CASES.map((c) => c.id));
      for (const [id, entry] of Object.entries(XFAIL)) {
        expect(ids.has(id), `xfail.json names unknown case ${id}`).toBe(true);
        expect(["unsupported", "p0-pending"]).toContain(entry.reason);
        expect(entry.issue, `xfail ${id} needs an issue or note`).toBeTruthy();
      }
    });

    it("serves the vendored pack", () => {
      const digest = createHash("sha256")
        .update(readFileSync(`${PACK_DIR}MANIFEST.json`))
        .digest("hex");
      expect(server.manifestSha256).toBe(digest);
    });

    for (const c of CASES) {
      const xfail = XFAIL[c.id];
      it(c.id, { timeout: 10_000 }, async ({ annotate }) => {
        let failure: unknown;
        try {
          await runCase(c, annotate);
        } catch (error) {
          failure = error;
        }
        if (!xfail) {
          if (failure !== undefined) throw failure;
          return;
        }
        if (failure === undefined) {
          throw new Error(`${c.id} is in xfail.json (${xfail.reason}) but passed; remove it`);
        }
        await annotate(`xfail (${xfail.reason}, ${xfail.issue}): ${describeError(failure)}`);
      });
    }
  });
}

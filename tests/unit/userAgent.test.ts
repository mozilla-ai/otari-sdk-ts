import { beforeEach, describe, expect, it, vi } from "vitest";
import { version } from "../../package.json";
import { OtariClient } from "../../src/client.js";
import { ControlPlane } from "../../src/controlPlane.js";
import { isolateAuthEnv } from "./authHelpers.js";

describe("SDK User-Agent", () => {
  beforeEach(isolateAuthEnv);

  const requests: Array<[string, (client: OtariClient) => Promise<unknown>]> = [
    ["generated inference", (client) => client.listModels()],
    [
      "streaming inference",
      (client) => client.completion({ model: "test", messages: [], stream: true }),
    ],
    ["raw inference", (client) => client.speech({ model: "test", input: "hi", voice: "alloy" })],
    ["control plane", (client) => client.controlPlane.keys.list()],
  ];

  it.each(requests)("identifies %s requests", async (_name, request) => {
    const fetch = vi.fn<typeof globalThis.fetch>(async () => new Response(null, { status: 401 }));
    const client = new OtariClient({
      apiBase: "http://gateway.example",
      platformToken: "test-token",
      fetch,
    });

    await expect(request(client)).rejects.toMatchObject({ statusCode: 401 });

    const headers = new Headers(fetch.mock.calls[0]?.[1]?.headers);
    expect(headers.get("User-Agent")).toBe(`otari-ts/${version}`);
    expect(headers.get("Authorization")).toBe("Bearer test-token");
  });

  it("identifies requests from a directly constructed ControlPlane", async () => {
    const fetch = vi.fn<typeof globalThis.fetch>(async () => new Response(null, { status: 401 }));
    const controlPlane = new ControlPlane("http://gateway.example", "admin-token", fetch);

    await expect(controlPlane.keys.list()).rejects.toMatchObject({ statusCode: 401 });

    const headers = new Headers(fetch.mock.calls[0]?.[1]?.headers);
    expect(headers.get("User-Agent")).toBe(`otari-ts/${version}`);
    expect(headers.get("Authorization")).toBe("Bearer admin-token");
  });

  it("preserves an explicitly supplied User-Agent regardless of case", async () => {
    const fetch = vi.fn<typeof globalThis.fetch>(async () => new Response(null, { status: 401 }));
    const client = new OtariClient({
      apiBase: "http://gateway.example",
      apiKey: "test-key",
      defaultHeaders: { "user-agent": "my-app/1.0" },
      fetch,
    });

    await expect(client.listModels()).rejects.toMatchObject({ statusCode: 401 });

    const headers = new Headers(fetch.mock.calls[0]?.[1]?.headers);
    expect(headers.get("User-Agent")).toBe("my-app/1.0");
    expect(headers.get("Otari-Key")).toBe("Bearer test-key");
  });
});

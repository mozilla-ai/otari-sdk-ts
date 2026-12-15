import { expect, vi } from "vitest";

export const hosted = "dummy-hosted-token-marker";
export const app = "dummy-app-key-marker";
export const admin = "dummy-admin-key-marker";
export const envAdmin = "dummy-env-admin-key-marker";

export function isolateAuthEnv() {
  for (const key of Object.keys(process.env)) {
    if (key.startsWith("OTARI_") || key === "OPENAI_API_KEY" || key === "ANTHROPIC_API_KEY") {
      vi.stubEnv(key, undefined);
    }
  }
  return () => {
    vi.unstubAllEnvs();
  };
}

export function expectAuth(url: string, headers: Headers, expectedUrl: string, marker: string) {
  expect(url).toBe(expectedUrl);
  const usesAppKey = marker === app;
  expect(headers.has("Authorization")).toBe(!usesAppKey);
  expect(headers.has("Otari-Key")).toBe(usesAppKey);
  // Keep raw header values out of assertion failures.
  expect(headers.get(usesAppKey ? "Otari-Key" : "Authorization") === `Bearer ${marker}`).toBe(true);
  for (const other of [hosted, app, admin, envAdmin]) {
    if (other !== marker) {
      expect(Array.from(headers.values()).some((value) => value.includes(other))).toBe(false);
    }
  }
}

/**
 * Spawns the pack's loopback replay server for one test file.
 *
 * The server is started with stdin piped and `--exit-on-stdin-eof`, so it dies
 * with the test process even if `stop()` never runs.
 */

import { type ChildProcess, spawn, spawnSync } from "node:child_process";
import { createInterface } from "node:readline";
import { PACK_DIR } from "./adapter.js";

export interface ReplayServer {
  baseUrl: string;
  manifestSha256: string;
  fixturesVersion: number;
  stop(): Promise<void>;
}

/** Whether `python3` can be run. */
export function hasPython(): boolean {
  const probe = spawnSync("python3", ["--version"], { stdio: "ignore" });
  return !probe.error && probe.status === 0;
}

/**
 * The reason to skip the suite, or null to run it. Without `python3` the
 * suite skips locally and fails when `CI=true`.
 */
export function pythonSkipReason(): string | null {
  if (hasPython()) return null;
  if (process.env.CI === "true") {
    throw new Error("python3 is required for the conformance suite when CI=true");
  }
  return "python3 not found; skipping the conformance replay suite (it fails when CI=true)";
}

export async function startReplayServer(): Promise<ReplayServer> {
  const child: ChildProcess = spawn(
    "python3",
    ["-I", `${PACK_DIR}replay_server.py`, "--exit-on-stdin-eof"],
    { stdio: ["pipe", "pipe", "inherit"] },
  );
  const exited = new Promise<void>((resolve) => child.once("exit", () => resolve()));

  const lines = createInterface({ input: child.stdout! });
  const first = await new Promise<string>((resolve, reject) => {
    child.once("error", reject);
    child.once("exit", (code) => reject(new Error(`replay server exited early (${code})`)));
    lines.once("line", resolve);
  });
  lines.close();

  const info = JSON.parse(first) as {
    base_url: string;
    manifest_sha256: string;
    fixtures_version: number;
  };
  return {
    baseUrl: info.base_url,
    manifestSha256: info.manifest_sha256,
    fixturesVersion: info.fixtures_version,
    async stop() {
      if (child.exitCode === null && child.signalCode === null) {
        child.stdin?.end();
        child.kill();
      }
      await exited;
    },
  };
}

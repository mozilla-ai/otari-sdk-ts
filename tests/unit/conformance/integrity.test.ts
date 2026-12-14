/**
 * Integrity of the vendored conformance pack (`tests/conformance/pack/`).
 *
 * Any local edit fails here: a byte mismatch against MANIFEST.json, an unlisted
 * or missing file, CRLF line endings, or a SOURCE file that no longer pins this
 * MANIFEST.json. The pack is changed only by re-vendoring it from the canonical
 * repo (see the pack's README, "Version pinning plan").
 */

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PACK_DIR } from "./adapter.js";
import { pythonSkipReason } from "./server.js";

/** Files the manifest never covers (mirrors `LOCAL_FILES` in `pack.py`). */
const LOCAL_FILES = new Set(["SOURCE", "MANIFEST.json"]);

function sha256(data: Buffer): string {
  return createHash("sha256").update(data).digest("hex");
}

/** Every pack file relative to the pack root, skipping Python caches as `pack.py` does. */
function packFiles(): string[] {
  return readdirSync(PACK_DIR, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && !entry.name.endsWith(".pyc"))
    .map((entry) => `${entry.parentPath}/${entry.name}`.slice(PACK_DIR.length).replace(/^\/+/, ""))
    .filter((rel) => !rel.split("/").includes("__pycache__") && !LOCAL_FILES.has(rel))
    .sort();
}

const manifestBytes = readFileSync(`${PACK_DIR}MANIFEST.json`);
const manifest = JSON.parse(manifestBytes.toString("utf8")) as {
  files: Record<string, string>;
  fixtures_version: number;
};

describe("conformance pack integrity", () => {
  it("lists exactly the files present in the pack", () => {
    expect(packFiles()).toEqual(Object.keys(manifest.files).sort());
  });

  it("matches MANIFEST.json byte for byte, with no CRLF", () => {
    for (const [rel, digest] of Object.entries(manifest.files)) {
      const bytes = readFileSync(`${PACK_DIR}${rel}`);
      expect(sha256(bytes), `byte mismatch: ${rel}`).toBe(digest);
      expect(bytes.includes("\r\n"), `CRLF found: ${rel}`).toBe(false);
    }
  });

  it("pins this MANIFEST.json in SOURCE", () => {
    const fields: Record<string, string> = {};
    for (const line of readFileSync(`${PACK_DIR}SOURCE`, "utf8").split("\n")) {
      const match = line
        .trim()
        .match(/^(canonical_repo|canonical_commit|manifest_sha256|fixtures_version)=(\S+)$/);
      if (match) fields[match[1]] = match[2];
    }
    expect(Object.keys(fields).sort()).toEqual([
      "canonical_commit",
      "canonical_repo",
      "fixtures_version",
      "manifest_sha256",
    ]);
    expect(fields.manifest_sha256).toBe(sha256(manifestBytes));
    expect(fields.fixtures_version).toBe(String(manifest.fixtures_version));
  });

  const skipReason = pythonSkipReason();
  it.skipIf(skipReason !== null)("passes `pack.py check --source` (schema, CASES.md)", () => {
    const result = spawnSync("python3", ["-I", `${PACK_DIR}pack.py`, "check", "--source"], {
      encoding: "utf8",
    });
    expect(result.status, `${result.stdout}${result.stderr}`).toBe(0);
  });
});

import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import {
  formatJsonSafe,
  mergeModelSuggestions,
  META_MUSE_DEFAULT_BASE_URL,
  META_MUSE_SUGGESTED_MODELS,
} from "./meta-muse-sandbox-helpers";

describe("meta-muse-sandbox", () => {
  it("merges loaded models ahead of suggested defaults without duplicates", () => {
    const merged = mergeModelSuggestions(META_MUSE_SUGGESTED_MODELS.chat, [
      { id: "muse-custom-pro" },
      { id: "muse-spark-1.3" },
    ]);
    expect(merged[0]).toBe("muse-custom-pro");
    expect(merged.filter((m) => m === "muse-spark-1.3")).toHaveLength(1);
    expect(META_MUSE_DEFAULT_BASE_URL).toBe("https://api.meta.ai/v1");
  });

  it("formats JSON safely", () => {
    expect(formatJsonSafe({ ok: true })).toContain('"ok": true');
  });

  it("mounts MetaMuseSandbox in Feature Sandbox without server-only imports", () => {
    const panelSource = fs.readFileSync(
      path.join(process.cwd(), "src", "features", "audio", "piper-tts-sandbox-panel.tsx"),
      "utf8",
    );
    const sandboxSource = fs.readFileSync(
      path.join(process.cwd(), "src", "features", "audio", "meta-muse-sandbox.tsx"),
      "utf8",
    );
    expect(panelSource).toContain("MetaMuseSandbox");
    expect(sandboxSource).not.toContain("@/lib/ai-providers/meta-muse");
  });
});

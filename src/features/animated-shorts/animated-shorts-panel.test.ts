import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  getNavigableShotIds,
  stepLightboxSheet,
  stepLightboxShotId,
} from "./lightbox-navigation";

const PANEL_PATH = path.join(
  process.cwd(),
  "src/features/animated-shorts/animated-shorts-panel.tsx",
);

describe("AnimatedShortsPanel", () => {
  it("exposes stills review, pipeline actions, media, shots, story, and packaging tabs", () => {
    const src = fs.readFileSync(PANEL_PATH, "utf8");
    expect(src).toContain("/api/animated-shorts/episodes");
    expect(src).toContain("/api/animated-shorts/styles");
    expect(src).toContain("/api/animated-shorts/media/");
    expect(src).toContain("/run");
    expect(src).toContain("Preview Gộp (");
    expect(src).toContain("Kho (");
    expect(src).toContain("StyleSkillsGallery");
    expect(src).toContain("1. Tạo Voice");
    expect(src).toContain("piper:duyoryx3175.onnx");
    expect(src).toContain("zerotts:2.zip");
    expect(src).toContain("Draft (Nhanh");
    expect(src).toContain("Balanced");
    expect(src).toContain("Final");
    expect(src).toContain("Stop Job");
    expect(src).toContain("Xóa tập");
    expect(src).toContain("handleDeleteEpisode");
    expect(src).toContain("handleDeleteSkill");
    expect(src).toContain("selected.metrics");
    expect(src).toContain("Video & Voice");
    expect(src).toContain("Thoại & Timing");
    expect(src).toContain("Kịch bản (story.md)");
    expect(src).toContain("Âm thanh & Đóng gói");
  });

  it("renders comfortable cinema-sized shot and preview-sheet lightbox with left/right buttons, keyboard navigation, and individual stills open by default", () => {
    const src = fs.readFileSync(PANEL_PATH, "utf8");
    expect(src).toContain("h-[82vh] w-[84vw] max-w-[1220px]");
    expect(src).toContain("useState(true)");
    expect(src).toContain('e.key === "ArrowLeft"');
    expect(src).toContain('e.key === "ArrowRight"');
    expect(src).toContain('e.key === "Escape"');
    expect(src).toContain("ChevronLeft");
    expect(src).toContain("ChevronRight");
    expect(src).toContain("stepLightboxShotId");
    expect(src).toContain("stepLightboxSheet");
    expect(src).toContain("readRemoteVipWorkerBrowserConfig");
    expect(src).toContain("remoteEndpoint");
    expect(src).toContain("/api/animated-shorts/queue");
    expect(src).toContain("Hàng đợi Render");
  });
});

describe("lightbox-navigation helpers", () => {
  it("orders navigable shot IDs by shot list order and appends extra still IDs sorted", () => {
    const ordered = getNavigableShotIds(
      [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }],
      [4, 2, 7, 1],
    );
    expect(ordered).toEqual([1, 2, 4, 7]);
  });

  it("steps forward/backward through shots with smooth wrap-around", () => {
    const ids = [1, 2, 3, 24];
    expect(stepLightboxShotId(ids, 1, 1)).toBe(2);
    expect(stepLightboxShotId(ids, 24, 1)).toBe(1);
    expect(stepLightboxShotId(ids, 1, -1)).toBe(24);
    expect(stepLightboxShotId(ids, 3, -1)).toBe(2);
  });

  it("handles empty or unknown shot IDs safely without throwing", () => {
    expect(stepLightboxShotId([], 5, 1)).toBe(5);
    expect(stepLightboxShotId([10, 20], 99, 1)).toBe(10);
    expect(getNavigableShotIds([{ id: 1 }], [])).toEqual([]);
  });

  it("steps preview sheets left/right with wrap-around and ignores invalid counts", () => {
    expect(stepLightboxSheet(2, 1, 1)).toBe(2);
    expect(stepLightboxSheet(2, 2, 1)).toBe(1);
    expect(stepLightboxSheet(2, 1, -1)).toBe(2);
    expect(stepLightboxSheet(1, 1, 1)).toBe(1);
    expect(stepLightboxSheet(0, 1, -1)).toBe(1);
  });
});

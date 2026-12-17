import { describe, expect, it } from "vitest";
import { analyzeAudioSamples, estimateVietnameseDurationSec, VIENEU_PRESETS } from "./vieneu-waveform-helpers";

describe("VieNeu waveform & audio analysis helpers", () => {
  it("detects clean studio audio and suggests pause-aligned 6-8s segments", () => {
    const sr = 16000;
    const totalSec = 16;
    const samples = new Float32Array(sr * totalSec);
    // Create 3 clean speech blocks with 0.5s dead silences between them
    const addTone = (startSec: number, endSec: number) => {
      for (let i = Math.floor(startSec * sr); i < Math.floor(endSec * sr); i++) {
        samples[i] = Math.sin((2 * Math.PI * 220 * i) / sr) * 0.2;
      }
    };
    addTone(0.5, 4.0);
    addTone(4.6, 8.2);
    addTone(8.8, 12.2);
    addTone(12.8, 15.6);

    const res = analyzeAudioSamples(samples, sr, 100);
    expect(res.duration).toBeCloseTo(16, 1);
    expect(res.peaks.length).toBe(100);
    expect(res.pauses.length).toBeGreaterThanOrEqual(3);
    expect(res.denoiseRecommended).toBe(false);
    expect(res.suggestions.length).toBeGreaterThanOrEqual(1);
    expect(res.suggestions[0].length).toBeGreaterThanOrEqual(6);
    expect(res.suggestions[0].length).toBeLessThanOrEqual(8);
  });

  it("recommends denoise when noise floor is high", () => {
    const sr = 8000;
    const samples = new Float32Array(sr * 6);
    for (let i = 0; i < samples.length; i++) {
      samples[i] = ((i % 17) / 17 - 0.5) * 0.08; // steady loud hiss
    }
    const res = analyzeAudioSamples(samples, sr, 60);
    expect(res.denoiseRecommended).toBe(true);
  });

  it("estimates duration and exposes 1-pass story defaults", () => {
    expect(estimateVietnameseDurationSec("Một hai ba bốn năm sáu bảy", 1.0)).toBeGreaterThanOrEqual(1);
    expect(VIENEU_PRESETS.story.repetition_penalty).toBe(1.08);
    expect(VIENEU_PRESETS.story.temperature).toBe(0.55);
    expect(VIENEU_PRESETS.story.merge_lines).toBe(true);
  });
});

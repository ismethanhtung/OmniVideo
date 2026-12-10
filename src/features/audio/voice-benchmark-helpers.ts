export type BenchmarkPresetKey = "ep2_shots_3_14" | "ep2_full" | "quick_3_lines";

export const KOKORO_VOICE_OPTIONS = [
  { id: "am_michael", label: "am_michael (US Male)" },
  { id: "am_adam", label: "am_adam (US Male)" },
  { id: "af_heart", label: "af_heart (US Female)" },
  { id: "af_bella", label: "af_bella (US Female)" },
  { id: "bf_emma", label: "bf_emma (UK Female)" },
  { id: "bm_george", label: "bm_george (UK Male)" },
] as const;

export const BENCHMARK_SCRIPT_PRESETS: Record<
  BenchmarkPresetKey,
  { label: string; text: string }
> = {
  ep2_shots_3_14: {
    label: "EP2 Shots 3–14 (12 câu - đoạn vừa chạy)",
    text: [
      "From August to January, it belongs to France.",
      "It sits in the middle of a narrow river, right on the border.",
      "The whole island is only 200 meters long, and 40 meters wide.",
      "Nobody lives there.",
      "There are no houses, no shops, and tourists are banned from stepping foot on it.",
      "All that stands there is a single stone monument surrounded by trees.",
      "You see, back in 1659, France and Spain had been at war for 24 years.",
      "Both sides were exhausted, and ready to sign a peace treaty.",
      "But neither king wanted to step onto the other country's land to sign it.",
      "So they picked this tiny island right in the middle of the river.",
      "Workers built wooden bridges from both shores, meeting in the center.",
      "Inside a giant tent, the two kings signed the Treaty of the Pyrenees.",
    ].join("\n"),
  },
  ep2_full: {
    label: "EP2 Full (20 câu)",
    text: [
      "There is an island in Europe that changes countries twice a year.",
      "From February to July, it belongs to Spain.",
      "From August to January, it belongs to France.",
      "It sits in the middle of a narrow river, right on the border.",
      "The whole island is only 200 meters long, and 40 meters wide.",
      "Nobody lives there.",
      "There are no houses, no shops, and tourists are banned from stepping foot on it.",
      "All that stands there is a single stone monument surrounded by trees.",
      "You see, back in 1659, France and Spain had been at war for 24 years.",
      "Both sides were exhausted, and ready to sign a peace treaty.",
      "But neither king wanted to step onto the other country's land to sign it.",
      "So they picked this tiny island right in the middle of the river.",
      "Workers built wooden bridges from both shores, meeting in the center.",
      "Inside a giant tent, the two kings signed the Treaty of the Pyrenees.",
      "A year later, King Louis XIV even married the Spanish princess right there to seal the peace.",
      "Afterward, they couldn't agree on who should keep the island.",
      "So they split it by the calendar: six months for Spain, six months for France.",
      "It has switched hands more than 700 times.",
      "Today, the only people allowed on the island are local officials.",
      "They cross over every six months to tidy the grass, raise their flag, and hand the island right back.",
    ].join("\n"),
  },
  quick_3_lines: {
    label: "Test nhanh (3 câu)",
    text: [
      "From August to January, it belongs to France.",
      "It sits in the middle of a narrow river, right on the border.",
      "The whole island is only 200 meters long, and 40 meters wide.",
    ].join("\n"),
  },
};

export type LocalPiperModelOption = {
  id: string;
  label: string;
  modelPath: string;
  configPath: string;
};

export type ZeroTtsVoiceOption = {
  id: string;
  name: string;
  isPreset: boolean;
  filePath?: string;
  format?: "preset" | "npz" | "zip" | "audio";
  description?: string;
};

export function pickDefaultZeroTtsVoice(voices: ZeroTtsVoiceOption[]): string {
  const voice2 = voices.find(
    (v) =>
      v.id === "custom_2_zip" ||
      v.filePath?.endsWith("/2.zip") ||
      v.filePath?.endsWith("\\2.zip") ||
      v.name.trim().toLowerCase() === "2 (zip)",
  );
  if (voice2) return voice2.id;

  const firstCustom = voices.find((v) => !v.isPreset);
  if (firstCustom) return firstCustom.id;

  return voices[0]?.id ?? "maichi";
}

export function speedToPiperLengthScale(speed: number): number {
  if (!Number.isFinite(speed) || speed <= 0) return 1.0;
  return Number(Math.max(0.5, Math.min(2.0, 1 / speed)).toFixed(2));
}

export function formatSeconds(ms: number): string {
  if (!Number.isFinite(ms) || ms < 0) return "0.00s";
  return `${(ms / 1000).toFixed(2)}s`;
}

export function computeRealtimeFactor(
  audioDurationMs: number | null,
  wallTimeMs: number,
): number | null {
  if (
    audioDurationMs === null ||
    !Number.isFinite(audioDurationMs) ||
    audioDurationMs <= 0 ||
    !Number.isFinite(wallTimeMs) ||
    wallTimeMs <= 0
  ) {
    return null;
  }
  return Number((audioDurationMs / wallTimeMs).toFixed(2));
}

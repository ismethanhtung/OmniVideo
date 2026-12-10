"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AudioWaveform,
  Download,
  Gauge,
  Loader2,
  Play,
  RefreshCw,
  Sparkles,
  Trash2,
  Zap,
} from "lucide-react";

import {
  BENCHMARK_SCRIPT_PRESETS,
  computeRealtimeFactor,
  formatSeconds,
  KOKORO_VOICE_OPTIONS,
  pickDefaultZeroTtsVoice,
  speedToPiperLengthScale,
  type BenchmarkPresetKey,
  type LocalPiperModelOption,
  type ZeroTtsVoiceOption,
} from "./voice-benchmark-helpers";

type EngineKey = "kokoro" | "piper" | "zerotts";

type EngineRunResult = {
  audioUrl: string;
  mimeType: string;
  byteLength: number;
  wallTimeMs: number;
  serverTimeMs: number;
  audioDurationMs: number | null;
  detailLabel: string;
  extraNotes: string[];
};

type EngineState = {
  status: "idle" | "running" | "success" | "error";
  startedAtMs: number | null;
  elapsedMs: number;
  error: string | null;
  result: EngineRunResult | null;
};

const INITIAL_ENGINE_STATE: EngineState = {
  status: "idle",
  startedAtMs: null,
  elapsedMs: 0,
  error: null,
  result: null,
};

function base64ToWavUrl(base64: string, mimeType = "audio/wav"): string {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType });
  return URL.createObjectURL(blob);
}

function readWavDurationMsFromBase64(base64: string): number | null {
  try {
    const binary = atob(base64.slice(0, 128));
    if (binary.length < 44) return null;
    const view = new DataView(new ArrayBuffer(44));
    for (let i = 0; i < 44; i++) view.setUint8(i, binary.charCodeAt(i));
    const byteRate = view.getUint32(28, true);
    const dataSize = view.getUint32(40, true);
    if (!byteRate || !dataSize) return null;
    return Math.round((dataSize / byteRate) * 1000);
  } catch {
    return null;
  }
}

export function VoiceBenchmarkSandbox() {
  const [text, setText] = useState(BENCHMARK_SCRIPT_PRESETS.ep2_shots_3_14.text);
  const [activePreset, setActivePreset] = useState<BenchmarkPresetKey>("ep2_shots_3_14");

  // Kokoro settings
  const [kokoroVoice, setKokoroVoice] = useState("am_michael");
  const [kokoroSpeed, setKokoroSpeed] = useState("1.15");

  // Piper settings
  const [piperModels, setPiperModels] = useState<LocalPiperModelOption[]>([]);
  const [piperModelId, setPiperModelId] = useState("");
  const [piperSpeed, setPiperSpeed] = useState("1.15");
  const [loadingPiperModels, setLoadingPiperModels] = useState(true);

  // ZeroTTS settings
  const [zeroTtsVoices, setZeroTtsVoices] = useState<ZeroTtsVoiceOption[]>([]);
  const [zeroTtsVoiceId, setZeroTtsVoiceId] = useState("");
  const [zeroTtsSpeed, setZeroTtsSpeed] = useState("1.0");
  const [zeroTtsNormalizeVi, setZeroTtsNormalizeVi] = useState(false);
  const [loadingZeroTtsVoices, setLoadingZeroTtsVoices] = useState(true);

  // Engine states
  const [engines, setEngines] = useState<Record<EngineKey, EngineState>>({
    kokoro: INITIAL_ENGINE_STATE,
    piper: INITIAL_ENGINE_STATE,
    zerotts: INITIAL_ENGINE_STATE,
  });
  const [batchMode, setBatchMode] = useState<"idle" | "sequential" | "parallel">("idle");

  // Keep track of object URLs to revoke on cleanup
  const urlsRef = useRef<string[]>([]);

  useEffect(() => {
    const urls = urlsRef.current;
    return () => {
      for (const url of urls) URL.revokeObjectURL(url);
    };
  }, []);

  const loadModelsAndVoices = async () => {
    setLoadingPiperModels(true);
    setLoadingZeroTtsVoices(true);

    try {
      const res = await fetch("/api/audio/piper-models", { cache: "no-store" });
      const body = (await res.json()) as { ok?: boolean; data?: LocalPiperModelOption[] };
      if (res.ok && body.ok && Array.isArray(body.data)) {
        setPiperModels(body.data);
        setPiperModelId((prev) =>
          prev && body.data!.some((m) => m.id === prev)
            ? prev
            : (body.data![0]?.id ?? ""),
        );
      }
    } catch {
      // ignore
    } finally {
      setLoadingPiperModels(false);
    }

    try {
      const res = await fetch("/api/audio/zerotts-voices", { cache: "no-store" });
      const body = (await res.json()) as {
        ok?: boolean;
        data?: {
          presetVoices?: ZeroTtsVoiceOption[];
          customVoices?: ZeroTtsVoiceOption[];
        };
      };
      if (res.ok && body.ok && body.data) {
        const allVoices = [
          ...(body.data.customVoices ?? []),
          ...(body.data.presetVoices ?? []),
        ];
        setZeroTtsVoices(allVoices);
        setZeroTtsVoiceId((prev) =>
          prev && allVoices.some((v) => v.id === prev)
            ? prev
            : pickDefaultZeroTtsVoice(allVoices),
        );
      }
    } catch {
      // ignore
    } finally {
      setLoadingZeroTtsVoices(false);
    }
  };

  useEffect(() => {
    void loadModelsAndVoices();
  }, []);

  // Live timer tick for any running engine
  const anyRunning =
    engines.kokoro.status === "running" ||
    engines.piper.status === "running" ||
    engines.zerotts.status === "running";

  useEffect(() => {
    if (!anyRunning) return;
    const id = window.setInterval(() => {
      const now = Date.now();
      setEngines((prev) => {
        const next = { ...prev };
        for (const key of ["kokoro", "piper", "zerotts"] as const) {
          if (next[key].status === "running" && next[key].startedAtMs) {
            next[key] = {
              ...next[key],
              elapsedMs: now - next[key].startedAtMs,
            };
          }
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [anyRunning]);

  const selectedPiperModel = useMemo(
    () => piperModels.find((m) => m.id === piperModelId) ?? piperModels[0] ?? null,
    [piperModels, piperModelId],
  );

  const selectedZeroTtsVoice = useMemo(
    () => zeroTtsVoices.find((v) => v.id === zeroTtsVoiceId) ?? zeroTtsVoices[0] ?? null,
    [zeroTtsVoices, zeroTtsVoiceId],
  );

  const textStats = useMemo(() => {
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    return { lines: lines.length, words, chars: text.trim().length };
  }, [text]);

  const runKokoro = async () => {
    const startedAt = Date.now();
    setEngines((prev) => ({
      ...prev,
      kokoro: {
        status: "running",
        startedAtMs: startedAt,
        elapsedMs: 0,
        error: null,
        result: prev.kokoro.result,
      },
    }));

    try {
      const speedNum = Number(kokoroSpeed) || 1.15;
      const res = await fetch("/api/audio/kokoro-tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          voice: kokoroVoice,
          speed: speedNum,
          gapSec: 0.06,
        }),
      });
      const body = (await res.json()) as {
        ok?: boolean;
        error?: string;
        data?: {
          audioBase64: string;
          mimeType: string;
          byteLength: number;
          durationMs: number;
          modelLoadMs: number;
          synthesisMs: number;
          generationDurationMs: number;
          lineCount: number;
          voice: string;
          speed: number;
        };
      };
      if (!res.ok || !body.ok || !body.data) {
        throw new Error(body.error || "Kokoro TTS failed.");
      }

      const wallTimeMs = Date.now() - startedAt;
      const audioUrl = base64ToWavUrl(body.data.audioBase64, body.data.mimeType);
      urlsRef.current.push(audioUrl);

      setEngines((prev) => ({
        ...prev,
        kokoro: {
          status: "success",
          startedAtMs: null,
          elapsedMs: wallTimeMs,
          error: null,
          result: {
            audioUrl,
            mimeType: body.data!.mimeType,
            byteLength: body.data!.byteLength,
            wallTimeMs,
            serverTimeMs: body.data!.generationDurationMs,
            audioDurationMs: body.data!.durationMs,
            detailLabel: `${body.data!.voice} @ ${body.data!.speed}x`,
            extraNotes: [
              `Model load: ${formatSeconds(body.data!.modelLoadMs)}`,
              `Synth: ${formatSeconds(body.data!.synthesisMs)} (${body.data!.lineCount} lines)`,
            ],
          },
        },
      }));
    } catch (err) {
      const wallTimeMs = Date.now() - startedAt;
      setEngines((prev) => ({
        ...prev,
        kokoro: {
          status: "error",
          startedAtMs: null,
          elapsedMs: wallTimeMs,
          error: err instanceof Error ? err.message : "Kokoro TTS failed.",
          result: prev.kokoro.result,
        },
      }));
    }
  };

  const runPiper = async () => {
    const startedAt = Date.now();
    setEngines((prev) => ({
      ...prev,
      piper: {
        status: "running",
        startedAtMs: startedAt,
        elapsedMs: 0,
        error: null,
        result: prev.piper.result,
      },
    }));

    try {
      if (!selectedPiperModel) {
        throw new Error("Không tìm thấy Piper model nào trong thư mục piper/.");
      }
      const speedNum = Number(piperSpeed) || 1.15;
      const lengthScale = speedToPiperLengthScale(speedNum);

      const res = await fetch("/api/audio/piper-tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          binaryPath: "piper",
          modelPath: selectedPiperModel.modelPath,
          configPath: selectedPiperModel.configPath,
          lengthScale,
          sentenceSilence: 0.06,
        }),
      });
      const body = (await res.json()) as {
        ok?: boolean;
        error?: string;
        data?: {
          audioBase64: string;
          mimeType: string;
          byteLength: number;
          durationMs: number;
        };
      };
      if (!res.ok || !body.ok || !body.data) {
        throw new Error(body.error || "Piper TTS failed.");
      }

      const wallTimeMs = Date.now() - startedAt;
      const audioUrl = base64ToWavUrl(body.data.audioBase64, body.data.mimeType);
      urlsRef.current.push(audioUrl);
      const audioDurationMs = readWavDurationMsFromBase64(body.data.audioBase64);

      setEngines((prev) => ({
        ...prev,
        piper: {
          status: "success",
          startedAtMs: null,
          elapsedMs: wallTimeMs,
          error: null,
          result: {
            audioUrl,
            mimeType: body.data!.mimeType,
            byteLength: body.data!.byteLength,
            wallTimeMs,
            serverTimeMs: body.data!.durationMs,
            audioDurationMs,
            detailLabel: `${selectedPiperModel.label} (len=${lengthScale})`,
            extraNotes: [`Piper exec: ${formatSeconds(body.data!.durationMs)}`],
          },
        },
      }));
    } catch (err) {
      const wallTimeMs = Date.now() - startedAt;
      setEngines((prev) => ({
        ...prev,
        piper: {
          status: "error",
          startedAtMs: null,
          elapsedMs: wallTimeMs,
          error: err instanceof Error ? err.message : "Piper TTS failed.",
          result: prev.piper.result,
        },
      }));
    }
  };

  const runZeroTts = async () => {
    const startedAt = Date.now();
    setEngines((prev) => ({
      ...prev,
      zerotts: {
        status: "running",
        startedAtMs: startedAt,
        elapsedMs: 0,
        error: null,
        result: prev.zerotts.result,
      },
    }));

    try {
      const speedNum = Number(zeroTtsSpeed) || 1.0;
      const res = await fetch("/api/audio/zerotts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          voice: selectedZeroTtsVoice?.id ?? "maichi",
          customVoicePath: selectedZeroTtsVoice?.filePath,
          speed: speedNum,
          normalizeVi: zeroTtsNormalizeVi,
          cfgScale: 1.0,
          sentenceSilence: 0.06,
        }),
      });
      const body = (await res.json()) as {
        ok?: boolean;
        error?: string;
        data?: {
          audioBase64: string;
          mimeType: string;
          byteLength: number;
          durationMs: number;
          generationDurationMs: number;
          segmentCount?: number;
        };
      };
      if (!res.ok || !body.ok || !body.data) {
        throw new Error(body.error || "ZeroTTS failed.");
      }

      const wallTimeMs = Date.now() - startedAt;
      const audioUrl = base64ToWavUrl(body.data.audioBase64, body.data.mimeType);
      urlsRef.current.push(audioUrl);

      setEngines((prev) => ({
        ...prev,
        zerotts: {
          status: "success",
          startedAtMs: null,
          elapsedMs: wallTimeMs,
          error: null,
          result: {
            audioUrl,
            mimeType: body.data!.mimeType,
            byteLength: body.data!.byteLength,
            wallTimeMs,
            serverTimeMs: body.data!.generationDurationMs,
            audioDurationMs: body.data!.durationMs,
            detailLabel: `${selectedZeroTtsVoice?.name ?? "ZeroTTS"} @ ${speedNum}x`,
            extraNotes: [
              `Inference: ${formatSeconds(body.data!.generationDurationMs)}`,
              ...(body.data!.segmentCount
                ? [`Segments: ${body.data!.segmentCount}`]
                : []),
            ],
          },
        },
      }));
    } catch (err) {
      const wallTimeMs = Date.now() - startedAt;
      setEngines((prev) => ({
        ...prev,
        zerotts: {
          status: "error",
          startedAtMs: null,
          elapsedMs: wallTimeMs,
          error: err instanceof Error ? err.message : "ZeroTTS failed.",
          result: prev.zerotts.result,
        },
      }));
    }
  };

  const runAllSequential = async () => {
    if (!text.trim()) return;
    setBatchMode("sequential");
    try {
      await runKokoro();
      await runPiper();
      await runZeroTts();
    } finally {
      setBatchMode("idle");
    }
  };

  const runAllParallel = async () => {
    if (!text.trim()) return;
    setBatchMode("parallel");
    try {
      await Promise.all([runKokoro(), runPiper(), runZeroTts()]);
    } finally {
      setBatchMode("idle");
    }
  };

  const clearResults = () => {
    setEngines({
      kokoro: INITIAL_ENGINE_STATE,
      piper: INITIAL_ENGINE_STATE,
      zerotts: INITIAL_ENGINE_STATE,
    });
  };

  const summaryRows = useMemo(() => {
    const items: Array<{
      key: EngineKey;
      name: string;
      result: EngineRunResult;
      rtf: number | null;
    }> = [];
    if (engines.kokoro.result) {
      items.push({
        key: "kokoro",
        name: "Kokoro TTS (No DTW)",
        result: engines.kokoro.result,
        rtf: computeRealtimeFactor(
          engines.kokoro.result.audioDurationMs,
          engines.kokoro.result.wallTimeMs,
        ),
      });
    }
    if (engines.piper.result) {
      items.push({
        key: "piper",
        name: "Piper TTS (OmniVideo)",
        result: engines.piper.result,
        rtf: computeRealtimeFactor(
          engines.piper.result.audioDurationMs,
          engines.piper.result.wallTimeMs,
        ),
      });
    }
    if (engines.zerotts.result) {
      items.push({
        key: "zerotts",
        name: "ZeroTTS Voice Clone",
        result: engines.zerotts.result,
        rtf: computeRealtimeFactor(
          engines.zerotts.result.audioDurationMs,
          engines.zerotts.result.wallTimeMs,
        ),
      });
    }
    return items;
  }, [engines]);

  const fastestKey = useMemo(() => {
    if (summaryRows.length < 2) return null;
    return summaryRows.reduce((best, item) =>
      item.result.wallTimeMs < best.result.wallTimeMs ? item : best,
    ).key;
  }, [summaryRows]);

  return (
    <section className="space-y-3 border-b border-main pb-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Gauge className="h-4 w-4 text-accent" />
          <h2 className="text-[13px] font-semibold text-main">
            Voice Benchmark Lab — Kokoro TTS vs Piper TTS vs ZeroTTS Clone
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void loadModelsAndVoices()}
            className="inline-flex items-center gap-1 border border-main bg-main px-2 py-1 text-[11px] font-medium text-muted transition hover:text-main"
            title="Reload Piper models and ZeroTTS voices"
          >
            <RefreshCw className="h-3 w-3" />
            Refresh voices
          </button>
          <button
            type="button"
            onClick={clearResults}
            disabled={anyRunning}
            className="inline-flex items-center gap-1 border border-main bg-main px-2 py-1 text-[11px] font-medium text-muted transition hover:text-main disabled:opacity-50"
          >
            <Trash2 className="h-3 w-3" />
            Clear
          </button>
        </div>
      </div>

      {/* Diagnostic hint about Animated Shorts 165.5s bottleneck */}
      <div className="border border-main bg-secondary/20 px-3 py-2 text-[11px] text-muted">
        <span className="font-semibold text-main">Vì sao Animated Shorts chạy voice tới 165.5s?</span>{" "}
        File <code className="text-main">animated-shorts/scripts/voice.mjs</code> đang gọi{" "}
        <code className="text-main">tts.generate()</code> riêng lẻ cho{" "}
        <span className="font-semibold text-main">từng từ một</span> (~200 lần inference) để đo word-level DTW alignment.
        Ở đây Kokoro chạy thẳng theo từng câu (không DTW từng từ) để bạn đo đúng tốc độ thật và nghe so sánh 3 engine.
      </div>

      {/* Shared Script Input + Presets + Batch Actions */}
      <div className="space-y-2.5 border border-main bg-secondary/20 p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {(Object.keys(BENCHMARK_SCRIPT_PRESETS) as BenchmarkPresetKey[]).map((key) => {
              const preset = BENCHMARK_SCRIPT_PRESETS[key];
              const active = activePreset === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setActivePreset(key);
                    setText(preset.text);
                  }}
                  className={`border px-2 py-1 text-[11px] font-medium transition ${
                    active
                      ? "border-accent bg-accent/15 text-main"
                      : "border-main bg-main text-muted hover:text-main"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
          <span className="text-[11px] text-muted">
            {textStats.lines} dòng · {textStats.words} từ · {textStats.chars} ký tự
          </span>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={6}
          className="w-full border border-main bg-main p-2.5 font-mono text-[11px] leading-relaxed text-main outline-none focus:border-accent"
          placeholder="Nhập đoạn văn bản cần benchmark (mỗi câu 1 dòng)..."
        />

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void runAllSequential()}
            disabled={anyRunning || !text.trim()}
            className="inline-flex items-center gap-1.5 bg-accent px-3 py-1.5 text-[11px] font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
          >
            {batchMode === "sequential" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Play className="h-3.5 w-3.5" />
            )}
            Chạy cả 3 (Tuần tự — đo tốc độ chuẩn)
          </button>
          <button
            type="button"
            onClick={() => void runAllParallel()}
            disabled={anyRunning || !text.trim()}
            className="inline-flex items-center gap-1.5 border border-main bg-main px-3 py-1.5 text-[11px] font-semibold text-main transition hover:border-accent disabled:opacity-50"
          >
            {batchMode === "parallel" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Zap className="h-3.5 w-3.5" />
            )}
            Chạy cả 3 (Song song)
          </button>
        </div>
      </div>

      {/* 3 Side-by-Side Engine Cards */}
      <div className="grid gap-3.5 xl:grid-cols-3">
        {/* Card 1: Kokoro TTS */}
        <div className="flex flex-col justify-between space-y-3 border border-main bg-secondary/10 p-3.5">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                <h3 className="text-[12px] font-semibold text-main">1. Kokoro TTS</h3>
              </div>
              <span className="text-[10px] font-medium text-muted">
                kokoro-js (q8 CPU, no DTW)
              </span>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)_84px] gap-2">
              <label className="block">
                <span className="mb-1 block text-[10px] font-semibold text-muted">Voice</span>
                <select
                  value={kokoroVoice}
                  onChange={(e) => setKokoroVoice(e.target.value)}
                  className="w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main outline-none focus:border-accent"
                >
                  {KOKORO_VOICE_OPTIONS.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-[10px] font-semibold text-muted">Speed</span>
                <input
                  type="number"
                  step="0.05"
                  min="0.5"
                  max="2.0"
                  value={kokoroSpeed}
                  onChange={(e) => setKokoroSpeed(e.target.value)}
                  className="w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main outline-none focus:border-accent"
                />
              </label>
            </div>

            <button
              type="button"
              onClick={() => void runKokoro()}
              disabled={engines.kokoro.status === "running" || !text.trim()}
              className="inline-flex w-full items-center justify-center gap-1.5 border border-main bg-main px-2.5 py-1.5 text-[11px] font-semibold text-main transition hover:border-accent disabled:opacity-50"
            >
              {engines.kokoro.status === "running" ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-accent" />
                  Đang chạy Kokoro... ({formatSeconds(engines.kokoro.elapsedMs)})
                </>
              ) : (
                <>
                  <Play className="h-3 w-3" />
                  Chạy thử Kokoro
                </>
              )}
            </button>
          </div>

          <EngineResultView
            engine={engines.kokoro}
            downloadName={`benchmark-kokoro-${kokoroVoice}.wav`}
            isFastest={fastestKey === "kokoro"}
          />
        </div>

        {/* Card 2: Piper TTS */}
        <div className="flex flex-col justify-between space-y-3 border border-main bg-secondary/10 p-3.5">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <AudioWaveform className="h-3.5 w-3.5 text-accent" />
                <h3 className="text-[12px] font-semibold text-main">2. Piper TTS (OmniVideo)</h3>
              </div>
              <span className="text-[10px] font-medium text-muted">
                Local ONNX
              </span>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)_84px] gap-2">
              <label className="block">
                <span className="mb-1 block text-[10px] font-semibold text-muted">
                  Local Piper Model
                </span>
                <select
                  value={piperModelId}
                  onChange={(e) => setPiperModelId(e.target.value)}
                  disabled={loadingPiperModels || piperModels.length === 0}
                  className="w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main outline-none focus:border-accent disabled:opacity-60"
                >
                  {piperModels.length === 0 ? (
                    <option value="">
                      {loadingPiperModels ? "Đang tải..." : "Không có model trong piper/"}
                    </option>
                  ) : (
                    piperModels.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.label}
                      </option>
                    ))
                  )}
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-[10px] font-semibold text-muted">Speed</span>
                <input
                  type="number"
                  step="0.05"
                  min="0.5"
                  max="2.0"
                  value={piperSpeed}
                  onChange={(e) => setPiperSpeed(e.target.value)}
                  className="w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main outline-none focus:border-accent"
                />
              </label>
            </div>

            <button
              type="button"
              onClick={() => void runPiper()}
              disabled={engines.piper.status === "running" || !text.trim() || !selectedPiperModel}
              className="inline-flex w-full items-center justify-center gap-1.5 border border-main bg-main px-2.5 py-1.5 text-[11px] font-semibold text-main transition hover:border-accent disabled:opacity-50"
            >
              {engines.piper.status === "running" ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-accent" />
                  Đang chạy Piper... ({formatSeconds(engines.piper.elapsedMs)})
                </>
              ) : (
                <>
                  <Play className="h-3 w-3" />
                  Chạy thử Piper
                </>
              )}
            </button>
          </div>

          <EngineResultView
            engine={engines.piper}
            downloadName={`benchmark-piper-${selectedPiperModel?.label ?? "model"}.wav`}
            isFastest={fastestKey === "piper"}
          />
        </div>

        {/* Card 3: ZeroTTS Voice Clone */}
        <div className="flex flex-col justify-between space-y-3 border border-main bg-secondary/10 p-3.5">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                <h3 className="text-[12px] font-semibold text-main">3. ZeroTTS Voice Clone</h3>
              </div>
              <span className="text-[10px] font-medium text-muted">
                Clone Pack (2.zip)
              </span>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)_84px] gap-2">
              <label className="block">
                <span className="mb-1 block text-[10px] font-semibold text-muted">
                  Voice / Clone Pack
                </span>
                <select
                  value={zeroTtsVoiceId}
                  onChange={(e) => setZeroTtsVoiceId(e.target.value)}
                  disabled={loadingZeroTtsVoices || zeroTtsVoices.length === 0}
                  className="w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main outline-none focus:border-accent disabled:opacity-60"
                >
                  {zeroTtsVoices.length === 0 ? (
                    <option value="">
                      {loadingZeroTtsVoices ? "Đang tải..." : "Không có voice"}
                    </option>
                  ) : (
                    zeroTtsVoices.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.name}
                      </option>
                    ))
                  )}
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-[10px] font-semibold text-muted">Speed</span>
                <input
                  type="number"
                  step="0.05"
                  min="0.5"
                  max="2.0"
                  value={zeroTtsSpeed}
                  onChange={(e) => setZeroTtsSpeed(e.target.value)}
                  className="w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main outline-none focus:border-accent"
                />
              </label>
            </div>

            <div className="flex items-center justify-between gap-2 text-[10px] text-muted">
              <span className="truncate" title={selectedZeroTtsVoice?.filePath || "Preset"}>
                {selectedZeroTtsVoice?.filePath
                  ? selectedZeroTtsVoice.filePath
                  : "Built-in preset"}
              </span>
              <label className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-main">
                <input
                  type="checkbox"
                  checked={zeroTtsNormalizeVi}
                  onChange={(e) => setZeroTtsNormalizeVi(e.target.checked)}
                />
                Normalize VI
              </label>
            </div>

            <button
              type="button"
              onClick={() => void runZeroTts()}
              disabled={engines.zerotts.status === "running" || !text.trim()}
              className="inline-flex w-full items-center justify-center gap-1.5 border border-main bg-main px-2.5 py-1.5 text-[11px] font-semibold text-main transition hover:border-accent disabled:opacity-50"
            >
              {engines.zerotts.status === "running" ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-accent" />
                  Đang chạy ZeroTTS... ({formatSeconds(engines.zerotts.elapsedMs)})
                </>
              ) : (
                <>
                  <Play className="h-3 w-3" />
                  Chạy thử ZeroTTS
                </>
              )}
            </button>
          </div>

          <EngineResultView
            engine={engines.zerotts}
            downloadName={`benchmark-zerotts-${selectedZeroTtsVoice?.id ?? "voice"}.wav`}
            isFastest={fastestKey === "zerotts"}
          />
        </div>
      </div>

      {/* Comparison Summary Table */}
      {summaryRows.length > 0 && (
        <div className="overflow-x-auto border border-main bg-main">
          <table className="w-full text-left text-[11px]">
            <thead className="border-b border-main bg-secondary/20 text-[10px] uppercase text-muted">
              <tr>
                <th className="px-3 py-2 font-semibold">Engine</th>
                <th className="px-3 py-2 font-semibold">Config</th>
                <th className="px-3 py-2 font-semibold">Tổng thời gian (Wall)</th>
                <th className="px-3 py-2 font-semibold">Thời lượng Audio</th>
                <th className="px-3 py-2 font-semibold">Tốc độ (x Realtime)</th>
                <th className="px-3 py-2 font-semibold">Dung lượng</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-main">
              {summaryRows.map((row) => (
                <tr key={row.key} className="text-main">
                  <td className="px-3 py-2 font-semibold">
                    {row.name}
                    {fastestKey === row.key && (
                      <span className="ml-1.5 text-[10px] font-semibold text-emerald-500">
                        (Nhanh nhất)
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-2 text-muted">{row.result.detailLabel}</td>
                  <td className="px-3 py-2 font-mono font-semibold">
                    {formatSeconds(row.result.wallTimeMs)}
                  </td>
                  <td className="px-3 py-2 font-mono">
                    {row.result.audioDurationMs !== null
                      ? formatSeconds(row.result.audioDurationMs)
                      : "—"}
                  </td>
                  <td className="px-3 py-2 font-mono">
                    {row.rtf !== null ? `${row.rtf.toFixed(2)}x` : "—"}
                  </td>
                  <td className="px-3 py-2 font-mono text-muted">
                    {(row.result.byteLength / 1024).toFixed(0)} KB
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function EngineResultView({
  engine,
  downloadName,
  isFastest,
}: {
  engine: EngineState;
  downloadName: string;
  isFastest: boolean;
}) {
  if (engine.error) {
    return (
      <div className="border border-rose-500/40 bg-rose-500/10 px-2.5 py-2 text-[11px] text-rose-500">
        {engine.error}
      </div>
    );
  }

  if (!engine.result) {
    return (
      <div className="border border-dashed border-main px-2.5 py-3 text-center text-[11px] text-muted">
        {engine.status === "running"
          ? `Đang tổng hợp giọng nói... ${formatSeconds(engine.elapsedMs)}`
          : "Chưa chạy — bấm Chạy thử hoặc Chạy cả 3"}
      </div>
    );
  }

  const r = engine.result;
  const rtf = computeRealtimeFactor(r.audioDurationMs, r.wallTimeMs);

  return (
    <div className="space-y-2 border border-main bg-main p-2.5">
      <div className="flex flex-wrap items-center justify-between gap-1 text-[11px]">
        <span className="font-mono font-semibold text-main">
          {formatSeconds(r.wallTimeMs)}
          {isFastest && (
            <span className="ml-1.5 text-[10px] font-semibold text-emerald-500">
              ★ Fastest
            </span>
          )}
        </span>
        <span className="font-mono text-[10px] text-muted">
          {r.audioDurationMs !== null ? `Audio ${formatSeconds(r.audioDurationMs)}` : ""}
          {rtf !== null ? ` · ${rtf.toFixed(2)}x RT` : ""}
        </span>
      </div>

      <audio controls src={r.audioUrl} className="h-8 w-full" />

      <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-muted">
        <span className="truncate">{r.extraNotes.join(" · ")}</span>
        <a
          href={r.audioUrl}
          download={downloadName}
          className="inline-flex shrink-0 items-center gap-1 font-medium text-main hover:text-accent"
        >
          <Download className="h-3 w-3" />
          WAV ({(r.byteLength / 1024).toFixed(0)} KB)
        </a>
      </div>
    </div>
  );
}

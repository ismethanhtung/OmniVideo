"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  Download,
  Edit3,
  Loader2,
  Music,
  Pause,
  Play,
  SlidersHorizontal,
  Square,
  Trash2,
  Volume2,
} from "lucide-react";
import {
  analyzeAudioSamples,
  estimateVietnameseDurationSec,
  VIENEU_PRESETS,
  VIENEU_SAMPLE_SCRIPTS,
  type AudioAnalysis,
  type VieNeuPresetId,
} from "./vieneu-waveform-helpers";

const api = "/api/audio/vieneu";
const headers = { "x-vieneu": "lab" };
const engines = { turbo: "VieNeu v3 Turbo", zero: "ZeroTTS" };
type Mode = keyof typeof engines;

type Voice = {
  id: string;
  name: string;
  mode: Mode;
  clean?: boolean;
  offset?: number;
  length?: number;
  refDuration?: number;
  sourceDuration?: number;
  hybridFullEmb?: boolean;
  lufs20?: boolean;
  hasPreview?: boolean;
  createdAt?: string;
};

type ChunkMetric = {
  text: string;
  offset: number;
  duration: number;
};

type TakeResult = {
  id: string;
  createdAt: string;
  audio: string;
  seconds: number;
  duration: number;
  rtf: number;
  memory: number;
  text: string;
  label: string;
  mode: Mode;
  mastered?: boolean;
  chunks?: ChunkMetric[];
};

const messages: Record<string, string> = {
  LOCAL: "Hãy mở lab qua localhost trên máy chạy OmniVideo.",
  BUSY: "Lab đang xử lý một yêu cầu khác. Hãy chờ hoàn tất.",
  REFERENCE: "Chọn MP3 hoặc WAV có ít nhất 3 giây giọng rõ từ mốc đã chọn.",
  SIZE: "Tệp vượt giới hạn 12 MiB.",
  HOT: "Đã dừng vì macOS báo nhiệt độ cao. Hãy để máy nguội.",
  MEMORY: "Đã dừng để bảo vệ bộ nhớ. Hãy đóng bớt ứng dụng.",
  TIMEOUT: "Đã dừng do quá thời gian xử lý. Hãy thử đoạn ngắn hơn.",
  STOPPED: "Đã dừng tác vụ.",
  MISSING: "Không tìm thấy giọng đã lưu cho model này.",
  INPUT: "Kiểm tra văn bản và thông số giọng.",
  DENOISER: "Thiếu model lọc mẫu. Hãy tắt khử nhiễu hoặc tải model theo hướng dẫn của lab.",
  ENGINE: "Không chạy được engine. Kiểm tra môi trường theo docs/vieneu-lab.md.",
  DEMO_WRITE_DISABLED: "Lab chỉ dành cho chủ máy.",
};

const inputCls =
  "w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main outline-none transition-colors focus:border-accent";
const boxCls = "border border-main bg-secondary/20 p-4";

async function call(suffix: string, init?: RequestInit) {
  const res = await fetch(api + suffix, {
    ...init,
    headers: { ...headers, ...init?.headers },
    cache: "no-store",
  });
  const data = await res.json();
  if (!res.ok) throw new Error(messages[data.errorCode || data.error] || messages.ENGINE);
  return data;
}

function fmtClock(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const s = Math.floor(sec);
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

export function VieNeuVoiceLabPanel() {
  const mode = "turbo" as const;

  // Saved voice library
  const [voices, setVoices] = useState<Voice[]>([]);
  const [saved, setSaved] = useState("");
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameText, setRenameText] = useState("");
  const [previewingVoiceId, setPreviewingVoiceId] = useState<string | null>(null);
  const refPreviewAudio = useRef<HTMLAudioElement | null>(null);

  // Source reference audio & waveform
  const [file, setFile] = useState<File>();
  const [sampleUrl, setSampleUrl] = useState("");
  const [analysis, setAnalysis] = useState<AudioAnalysis | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [name, setName] = useState("");
  const [offset, setOffset] = useState(0);
  const [length, setLength] = useState(7);
  const [clean, setClean] = useState(false);
  const [duration, setDuration] = useState(0);
  const [previewPlaying, setPreviewPlaying] = useState(false);
  const [playhead, setPlayhead] = useState(0);

  // Synthesis controls (strict 1-pass optimal pipeline)
  const [text, setText] = useState<string>(VIENEU_SAMPLE_SCRIPTS[0].text);
  const [preset, setPreset] = useState<VieNeuPresetId>("story");
  const [temperature, setTemperature] = useState(VIENEU_PRESETS.story.temperature);
  const [topK, setTopK] = useState(VIENEU_PRESETS.story.top_k);
  const [topP, setTopP] = useState(VIENEU_PRESETS.story.top_p);
  const [repPenalty, setRepPenalty] = useState(VIENEU_PRESETS.story.repetition_penalty);
  const [gapS, setGapS] = useState(VIENEU_PRESETS.story.gap_s);
  const [seed, setSeed] = useState(42);
  const [mergeLines, setMergeLines] = useState(VIENEU_PRESETS.story.merge_lines);
  const [matchRms, setMatchRms] = useState(VIENEU_PRESETS.story.match_rms);
  const [master, setMaster] = useState(true);
  const [speed, setSpeed] = useState(1.0);
  const [threads, setThreads] = useState(3);
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Results & job status
  const [takes, setTakes] = useState<TakeResult[]>([]);
  const [activeChunkIdx, setActiveChunkIdx] = useState<number | null>(null);
  const [bgmList, setBgmList] = useState<Array<{ source: string; label: string }>>([]);
  const [backgroundMusic, setBackgroundMusic] = useState("");
  const [bgmVolume, setBgmVolume] = useState("0.25");
  const [busy, setBusy] = useState<Mode>();
  const [busyLabel, setBusyLabel] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const job = useRef("");
  const player = useRef<HTMLAudioElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const mainResultPlayer = useRef<HTMLAudioElement>(null);
  const bgmAudioRef = useRef<HTMLAudioElement>(null);
  const clipEnd = useRef(0);

  function report(e: unknown) {
    setError(e instanceof Error ? e.message : messages.ENGINE);
  }

  useEffect(() => {
    call("")
      .then((list: Voice[]) => {
        setVoices(list);
        if (list.length) {
          const remembered = typeof window !== "undefined" ? window.localStorage.getItem("vieneu:selectedVoiceId") : null;
          const match = remembered && list.find(v => v.id === remembered);
          setSaved(prev => prev || (match ? match.id : list[0].id));
        }
      })
      .catch(report);
    fetch("/api/video-processing/background-music", { method: "GET", cache: "no-store" })
      .then(res => res.json())
      .then((payload: { ok?: boolean; data?: Array<{ source: string; label: string }> }) => {
        if (payload.ok && Array.isArray(payload.data)) {
          setBgmList(payload.data);
        }
      })
      .catch(() => {});
    return () => {
      if (job.current) void call("?job=" + job.current, { method: "DELETE", keepalive: true }).catch(() => {});
    };
  }, []);

  useEffect(() => {
    if (!bgmAudioRef.current) return;
    bgmAudioRef.current.volume = Math.min(1, Math.max(0, Number(bgmVolume) || 0.25));
  }, [bgmVolume]);

  useEffect(() => {
    const bgm = bgmAudioRef.current;
    if (!bgm) return;
    if (!backgroundMusic) {
      bgm.pause();
      bgm.currentTime = 0;
      return;
    }
    bgm.volume = Math.min(1, Math.max(0, Number(bgmVolume) || 0.25));
    const speech = mainResultPlayer.current;
    if (speech && !speech.paused && !speech.ended) {
      bgm.currentTime = bgm.duration ? speech.currentTime % bgm.duration : speech.currentTime;
      void bgm.play().catch(() => {});
    }
  }, [backgroundMusic]);

  useEffect(() => {
    if (saved && typeof window !== "undefined") {
      window.localStorage.setItem("vieneu:selectedVoiceId", saved);
    }
  }, [saved]);

  useEffect(() => {
    const url = file ? URL.createObjectURL(file) : "";
    setSampleUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  // Decode uploaded audio for waveform & automatic clean-segment detection
  useEffect(() => {
    if (!file) {
      setAnalysis(null);
      return;
    }
    let cancelled = false;
    setAnalyzing(true);
    (async () => {
      try {
        const buf = await file.arrayBuffer();
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        const decoded = await ctx.decodeAudioData(buf);
        const mono = new Float32Array(decoded.length);
        const chCount = decoded.numberOfChannels;
        for (let c = 0; c < chCount; c++) {
          const ch = decoded.getChannelData(c);
          for (let i = 0; i < decoded.length; i++) mono[i] += ch[i] / chCount;
        }
        await ctx.close();
        if (cancelled) return;
        const res = analyzeAudioSamples(mono, decoded.sampleRate, 160);
        setAnalysis(res);
        setDuration(res.duration);
        setClean(res.denoiseRecommended);
        if (res.suggestions.length) {
          setOffset(res.suggestions[0].offset);
          setLength(res.suggestions[0].length);
        }
      } catch {
        if (!cancelled) setAnalysis(null);
      } finally {
        if (!cancelled) setAnalyzing(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [file]);

  const activeVoice = useMemo(() => voices.find(v => v.id === saved), [voices, saved]);
  const end = Math.min(duration, offset + length);
  const validEnroll = !!file && offset >= 0 && offset <= 3600 && end - offset >= 3 - 1e-6;
  const wordCount = useMemo(() => text.trim().split(/\s+/).filter(Boolean).length, [text]);
  const estSeconds = useMemo(() => estimateVietnameseDurationSec(text, speed), [text, speed]);
  const latestTake = takes[0] ?? null;
  const olderTakes = takes.slice(1);

  // Render crisp square waveform
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !analysis) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth || 300;
    const h = canvas.clientHeight || 68;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const dur = Math.max(0.1, analysis.duration);
    const selX = (offset / dur) * w;
    const selW = (Math.min(dur - offset, length) / dur) * w;

    ctx.fillStyle = "rgba(120, 120, 120, 0.12)";
    for (const p of analysis.pauses) {
      ctx.fillRect((p.start / dur) * w, 0, Math.max(1, ((p.end - p.start) / dur) * w), h);
    }

    ctx.fillStyle = "rgba(0, 122, 255, 0.14)";
    ctx.fillRect(selX, 0, selW, h);
    ctx.strokeStyle = "rgba(0, 122, 255, 0.85)";
    ctx.lineWidth = 1;
    ctx.strokeRect(selX + 0.5, 0.5, Math.max(1, selW - 1), h - 1);

    const peaks = analysis.peaks;
    const maxPeak = Math.max(0.05, ...peaks);
    const barW = w / peaks.length;
    const midY = h / 2;
    for (let i = 0; i < peaks.length; i++) {
      const t = (i / peaks.length) * dur;
      const inSel = t >= offset && t <= offset + length;
      const barH = Math.max(2, (peaks[i] / maxPeak) * (h * 0.82));
      ctx.fillStyle = inSel ? "#007aff" : "rgba(115, 115, 115, 0.45)";
      ctx.fillRect(i * barW, midY - barH / 2, Math.max(1, barW - 0.8), barH);
    }

    if (playhead > 0 && playhead <= dur) {
      ctx.fillStyle = "#ef4444";
      ctx.fillRect((playhead / dur) * w - 0.5, 0, 1, h);
    }
  }, [analysis, offset, length, playhead]);

  useEffect(() => {
    if (!previewPlaying) return;
    let frame: number;
    function tick() {
      const audio = player.current;
      if (!audio || audio.currentTime >= clipEnd.current) {
        audio?.pause();
        setPreviewPlaying(false);
      } else {
        setPlayhead(audio.currentTime);
        frame = requestAnimationFrame(tick);
      }
    }
    tick();
    return () => cancelAnimationFrame(frame);
  }, [previewPlaying]);

  function applyPreset(id: VieNeuPresetId) {
    const p = VIENEU_PRESETS[id];
    setPreset(id);
    setTemperature(p.temperature);
    setTopK(p.top_k);
    setTopP(p.top_p);
    setRepPenalty(p.repetition_penalty);
    setGapS(p.gap_s);
    setMergeLines(p.merge_lines);
    setMatchRms(p.match_rms);
  }

  function chooseFile(f?: File) {
    if (!f) return;
    setError("");
    setNotice("");
    setPreviewPlaying(false);
    setPlayhead(0);
    setDuration(0);
    setOffset(0);
    setLength(7);
    if (f.size > 12 * 1024 * 1024 || !f.size || !/\.(mp3|wav)$/i.test(f.name)) {
      setFile(undefined);
      setError(f.size > 12 * 1024 * 1024 ? messages.SIZE : messages.REFERENCE);
      return;
    }
    setFile(f);
    setName(f.name.replace(/\.[^.]+$/, "").trim().slice(0, 48) || "Giọng mới");
  }

  async function loadProjectSample() {
    setError("");
    setNotice("");
    try {
      const res = await fetch(api + "?sample=1", { headers, cache: "no-store" });
      if (!res.ok) throw new Error("Không tìm thấy public/voice/1.mp3");
      const blob = await res.blob();
      chooseFile(new File([blob], "1.mp3", { type: "audio/mpeg" }));
    } catch (e) {
      report(e);
    }
  }

  function handleCanvasClick(e: React.MouseEvent<HTMLCanvasElement>) {
    if (!analysis || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const clickedSec = Math.floor(ratio * analysis.duration * 10) / 10;
    const maxOffset = Math.max(0, Number((analysis.duration - 3).toFixed(1)));
    player.current?.pause();
    setPreviewPlaying(false);
    setOffset(Math.min(maxOffset, clickedSec));
  }

  function listenClip(customOffset?: number, customLength?: number) {
    const audio = player.current;
    if (!audio) return;
    if (previewPlaying && customOffset === undefined) {
      audio.pause();
      return;
    }
    const startSec = customOffset ?? offset;
    const lenSec = customLength ?? length;
    audio.currentTime = startSec;
    clipEnd.current = Math.min(duration || 999, startSec + lenSec);
    setPreviewPlaying(true);
    void audio.play().catch(() => {
      setPreviewPlaying(false);
      setError(messages.REFERENCE);
    });
  }

  function insertEmotionTag(tag: string) {
    const el = textareaRef.current;
    if (!el) {
      setText(prev => (prev + " " + tag).slice(0, 3000));
      return;
    }
    const start = el.selectionStart ?? text.length;
    const endPos = el.selectionEnd ?? text.length;
    const next = (text.slice(0, start) + " " + tag + " " + text.slice(endPos)).replace(/\s{2,}/g, " ").slice(0, 3000);
    setText(next);
    requestAnimationFrame(() => {
      el.focus();
      const pos = Math.min(next.length, start + tag.length + 2);
      el.setSelectionRange(pos, pos);
    });
  }

  async function previewSavedVoice(voiceId: string) {
    if (previewingVoiceId === voiceId && refPreviewAudio.current) {
      refPreviewAudio.current.pause();
      setPreviewingVoiceId(null);
      return;
    }
    try {
      refPreviewAudio.current?.pause();
      const res = await fetch(`${api}?preview=${voiceId}`, { headers, cache: "no-store" });
      if (!res.ok) throw new Error("Giọng cũ chưa có bản nghe thử mẫu. Hãy tạo lại từ tệp gốc.");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      refPreviewAudio.current = audio;
      setPreviewingVoiceId(voiceId);
      audio.onended = () => {
        setPreviewingVoiceId(null);
        URL.revokeObjectURL(url);
      };
      audio.onerror = () => {
        setPreviewingVoiceId(null);
        URL.revokeObjectURL(url);
      };
      await audio.play();
    } catch (e) {
      setPreviewingVoiceId(null);
      report(e);
    }
  }

  async function submitRename(voiceId: string) {
    const trimmed = renameText.trim();
    if (!trimmed) return;
    try {
      await call("", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: voiceId, name: trimmed }),
      });
      setVoices(prev => prev.map(v => (v.id === voiceId ? { ...v, name: trimmed } : v)));
      setRenamingId(null);
    } catch (e) {
      report(e);
    }
  }

  async function removeVoice(voiceId: string) {
    if (!confirm("Xóa giọng đã lưu khỏi máy?")) return;
    try {
      await call("?voice=" + voiceId, { method: "DELETE" });
      setVoices(prev => prev.filter(v => v.id !== voiceId));
      if (saved === voiceId) setSaved("");
      setNotice("");
    } catch (e) {
      report(e);
    }
  }

  async function generate(engine: Mode, enroll = false) {
    if (job.current) return;
    if (engine !== "zero" && !saved && file && file.size > 12 * 1024 * 1024) {
      setError(messages.SIZE);
      return;
    }
    setError("");
    setNotice("");
    setBusy(engine);
    setBusyLabel(
      enroll
        ? "Đang phân tích & lưu hồ sơ giọng mẫu..."
        : engine === "zero"
          ? "Đang tạo giọng đọc bằng ZeroTTS..."
          : "Đang tạo giọng đọc 48 kHz chuẩn nhất...",
    );
    player.current?.pause();
    try {
      const id = crypto.randomUUID();
      job.current = id;
      const form = new FormData();
      const zero = engine === "zero";
      const args: Record<string, string | number | boolean> = enroll
        ? { action: "enroll", mode: engine, name: name.trim(), offset, length, threads, clean }
        : zero
          ? { mode: engine, text, speed, threads, compare: false, saved: "" }
          : {
              mode: engine,
              preset,
              text,
              speed,
              threads,
              compare: false,
              saved,
              temperature,
              top_k: topK,
              top_p: topP,
              repetition_penalty: repPenalty,
              gap_s: gapS,
              seed,
              merge_lines: mergeLines,
              match_rms: matchRms,
              master,
            };
      for (const [k, v] of Object.entries(args)) form.set(k, String(v));
      if (enroll && file) form.set("file", file);
      const data = await call("", { method: "POST", body: form, headers: { ...headers, "x-job": id } });
      if (enroll) {
        const voice: Voice = {
          id: data.voiceId,
          name: name.trim(),
          mode: engine,
          clean,
          offset,
          length,
          refDuration: data.refDuration,
          sourceDuration: data.sourceDuration,
          hybridFullEmb: data.hybridFullEmb,
          lufs20: data.lufs20,
          hasPreview: data.hasPreview,
          createdAt: new Date().toISOString(),
        };
        setVoices(prev => [voice, ...prev]);
        setSaved(voice.id);
        setNotice(`Đã lưu giọng “${voice.name}” (${data.seconds.toFixed(1)}s · ${data.memory} MiB).`);
        return;
      }
      const label = zero
        ? "ZeroTTS · 1.zip · 1.2×"
        : [activeVoice?.name || "", `${speed.toFixed(1)}×`, master ? "Ấm giọng" : "Âm mộc"].filter(Boolean).join(" · ");
      const take: TakeResult = {
        ...data,
        id,
        createdAt: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
        text,
        mode: engine,
        label,
      };
      setTakes(prev => [take, ...prev].slice(0, 8));
      setActiveChunkIdx(null);
    } catch (e) {
      report(e);
    } finally {
      setBusy(undefined);
      setBusyLabel("");
      job.current = "";
    }
  }

  function handleSpeechPlay() {
    const bgm = bgmAudioRef.current;
    const speech = mainResultPlayer.current;
    if (!bgm || !backgroundMusic || !speech) return;
    bgm.volume = Math.min(1, Math.max(0, Number(bgmVolume) || 0.25));
    bgm.currentTime = bgm.duration ? speech.currentTime % bgm.duration : speech.currentTime;
    void bgm.play().catch(() => {});
  }

  function handleSpeechPause() {
    bgmAudioRef.current?.pause();
  }

  function handleSpeechSeeked() {
    const bgm = bgmAudioRef.current;
    const speech = mainResultPlayer.current;
    if (!bgm || !backgroundMusic || !speech) return;
    bgm.currentTime = bgm.duration ? speech.currentTime % bgm.duration : speech.currentTime;
  }

  function handleSpeechEnded() {
    const bgm = bgmAudioRef.current;
    if (!bgm) return;
    bgm.pause();
    bgm.currentTime = 0;
  }

  function jumpToChunk(idx: number, offsetSec: number) {
    const el = mainResultPlayer.current;
    if (!el) return;
    el.currentTime = offsetSec;
    setActiveChunkIdx(idx);
    void el.play().catch(() => {});
  }

  async function promoteChunkAsVoice(take: TakeResult, chunk: ChunkMetric, idx: number) {
    if (job.current) return;
    setError("");
    setNotice("");
    setBusy("turbo");
    setBusyLabel(`Đang khóa đoạn #${idx + 1} làm giọng mẫu chuẩn...`);
    try {
      const bin = atob(take.audio);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const wavFile = new File([bytes], `golden-chunk-${idx + 1}.wav`, { type: "audio/wav" });
      const clipLen = Math.min(8, Math.max(3, Number(chunk.duration.toFixed(1))));
      const baseName = (activeVoice?.name || "Giọng chuẩn").replace(/\s*·\s*Chuẩn #\d+$/, "").slice(0, 34);
      const newName = `${baseName} · Chuẩn #${idx + 1}`;
      const id = crypto.randomUUID();
      job.current = id;
      const form = new FormData();
      form.set("action", "enroll");
      form.set("mode", "turbo");
      form.set("name", newName);
      form.set("offset", String(chunk.offset));
      form.set("length", String(clipLen));
      form.set("threads", String(threads));
      form.set("clean", "false");
      if (activeVoice?.id) form.set("anchorVoiceId", activeVoice.id);
      form.set("file", wavFile);
      const data = await call("", { method: "POST", body: form, headers: { ...headers, "x-job": id } });
      const voice: Voice = {
        id: data.voiceId,
        name: newName,
        mode: "turbo",
        clean: false,
        offset: chunk.offset,
        length: clipLen,
        refDuration: data.refDuration,
        sourceDuration: data.sourceDuration,
        hybridFullEmb: true,
        lufs20: true,
        hasPreview: data.hasPreview,
        createdAt: new Date().toISOString(),
      };
      setVoices(prev => [voice, ...prev]);
      setSaved(voice.id);
      setNotice(`Đã khóa đoạn #${idx + 1} thành giọng “${newName}” — bấm Tạo giọng đọc để áp dụng cho toàn bài.`);
    } catch (e) {
      report(e);
    } finally {
      setBusy(undefined);
      setBusyLabel("");
      job.current = "";
    }
  }

  return (
    <section className="w-full max-w-none border border-main bg-main">
      <fieldset
        disabled={!!busy}
        className="grid w-full gap-4 p-5 xl:grid-cols-[360px_minmax(0,1fr)] disabled:opacity-75"
      >
        {/* LEFT SIDEBAR: Source Voice + Saved Library (matches Video Tools Lab aside) */}
        <aside className="min-w-0 space-y-3">
          {/* Source Voice Enrollment */}
          <div className={boxCls}>
            <div className="flex items-center justify-between gap-2">
              <p className="text-[12px] font-semibold text-main">Giọng mẫu (Clone Voice)</p>
              <button
                type="button"
                onClick={loadProjectSample}
                className="border border-main bg-main px-2 py-0.5 text-[10px] font-semibold text-accent hover:bg-secondary/60"
              >
                Nạp 1.mp3
              </button>
            </div>

            <label className="mt-3 block">
              <span className="mb-1 block text-[10px] font-semibold text-muted">
                Tệp giọng mẫu (MP3 / WAV · tối đa 12 MB)
              </span>
              <input
                type="file"
                accept=".mp3,.wav"
                aria-label="Chọn tệp giọng mẫu"
                onChange={e => {
                  chooseFile(e.currentTarget.files?.[0]);
                  e.currentTarget.value = "";
                }}
                className="block w-full border border-main bg-main px-2 py-1.5 text-[11px] text-main file:mr-2 file:border-0 file:bg-secondary file:px-2 file:py-1 file:text-[10px] file:font-semibold file:text-main"
              />
            </label>

            {analyzing && (
              <p className="mt-2 flex items-center gap-1.5 text-[11px] text-muted">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-accent" /> Đang phân tích sóng âm...
              </p>
            )}

            {sampleUrl && (
              <div className="mt-3 space-y-2.5 border border-main bg-main p-2.5">
                <audio
                  key={sampleUrl}
                  ref={player}
                  src={sampleUrl}
                  preload="metadata"
                  onLoadedMetadata={e => {
                    const s = e.currentTarget.duration;
                    if (Number.isFinite(s) && !analysis) setDuration(s);
                  }}
                  onPause={() => setPreviewPlaying(false)}
                  onError={() => setError(messages.REFERENCE)}
                  className="hidden"
                />

                {analysis && (
                  <>
                    <div className="flex items-center justify-between text-[10px] text-muted">
                      <span>Bấm lên sóng âm để chọn mốc</span>
                      <span className="tabular-nums font-semibold text-main">
                        {offset.toFixed(1)}s – {end.toFixed(1)}s / {analysis.duration.toFixed(1)}s
                      </span>
                    </div>
                    <canvas
                      ref={canvasRef}
                      onClick={handleCanvasClick}
                      className="h-16 w-full cursor-crosshair border border-main bg-secondary/20"
                    />
                    <p className="text-[10px] leading-4 text-muted">{analysis.advice}</p>

                    {analysis.suggestions.length > 0 && (
                      <div className="space-y-1">
                        <span className="block text-[10px] font-semibold text-muted">
                          Đoạn tròn câu tự động gợi ý
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {analysis.suggestions.map((s, idx) => {
                            const active = Math.abs(offset - s.offset) < 0.15 && length === s.length;
                            return (
                              <button
                                key={s.label}
                                type="button"
                                onClick={() => {
                                  setOffset(s.offset);
                                  setLength(s.length);
                                  listenClip(s.offset, s.length);
                                }}
                                className={`border px-2 py-0.5 text-[10px] font-semibold ${
                                  active
                                    ? "border-accent bg-accent/15 text-accent"
                                    : "border-main bg-secondary/20 text-main hover:bg-secondary/50"
                                }`}
                              >
                                #{idx + 1} · {s.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </>
                )}

                <div className="grid grid-cols-2 gap-2">
                  <label className="block">
                    <span className="mb-1 block text-[10px] font-semibold text-muted">Bắt đầu (s)</span>
                    <input
                      type="number"
                      step="0.1"
                      min={0}
                      max={Math.min(3600, Math.max(0, duration - 3))}
                      value={offset}
                      onChange={e => {
                        player.current?.pause();
                        setOffset(Number(e.target.value));
                      }}
                      className={inputCls}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[10px] font-semibold text-muted">Độ dài (3–8s)</span>
                    <select
                      value={length}
                      onChange={e => {
                        player.current?.pause();
                        setLength(Number(e.target.value));
                      }}
                      className={inputCls}
                    >
                      {[3, 4, 5, 6, 7, 8].map(n => (
                        <option key={n} value={n}>
                          {n} giây
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <button
                  type="button"
                  disabled={!validEnroll}
                  onClick={() => listenClip()}
                  className="flex w-full items-center justify-center gap-1.5 border border-main bg-secondary py-1.5 text-[11px] font-semibold text-main hover:bg-secondary/70 disabled:opacity-50"
                >
                  {previewPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {previewPlaying
                    ? "Dừng nghe mẫu"
                    : `Nghe thử đoạn ${offset.toFixed(1)}s – ${end.toFixed(1)}s`}
                </button>
              </div>
            )}

            <label className="mt-3 block">
              <span className="mb-1 block text-[10px] font-semibold text-muted">Tên giọng lưu</span>
              <input
                value={name}
                maxLength={48}
                placeholder="Ví dụ: Giọng kể chuyện 1"
                onChange={e => setName(e.target.value)}
                className={inputCls}
              />
            </label>

            <label className="mt-2.5 flex items-center justify-between border border-main bg-main px-2.5 py-2 text-[11px]">
              <span className="font-semibold text-main">Khử nhiễu mẫu nền ồn</span>
              <input
                type="checkbox"
                checked={clean}
                onChange={e => setClean(e.target.checked)}
                className="h-4 w-4 accent-[var(--color-accent)]"
              />
            </label>

            <button
              type="button"
              disabled={!validEnroll || !name.trim()}
              onClick={() => generate(mode, true)}
              className="mt-3 w-full bg-accent px-3 py-2 text-[12px] font-semibold text-white hover:opacity-95 disabled:opacity-50"
            >
              Tạo & Lưu Giọng Mẫu
            </button>

            {notice && (
              <p role="status" className="mt-2 border border-main bg-main px-2.5 py-1.5 text-[11px] text-main">
                {notice}
              </p>
            )}
          </div>

          {/* Saved Voices Library */}
          <div className={boxCls}>
            <div className="flex items-center justify-between">
              <p className="text-[12px] font-semibold text-main">
                Thư viện giọng ({voices.length})
              </p>
              <span className="border border-main bg-main px-1.5 py-0.5 text-[10px] font-semibold text-muted">
                48 kHz
              </span>
            </div>

            {voices.length === 0 ? (
              <p className="mt-3 border border-main bg-main px-3 py-4 text-[11px] text-muted">
                Chưa có giọng nào. Nạp tệp MP3/WAV ở khung trên để lưu giọng đầu tiên.
              </p>
            ) : (
              <div className="mt-3 max-h-72 space-y-1.5 overflow-y-auto">
                {voices.map(v => {
                  const selected = v.id === saved;
                  const isRenaming = renamingId === v.id;
                  return (
                    <div
                      key={v.id}
                      onClick={() => {
                        if (!isRenaming) setSaved(v.id);
                      }}
                      className={`cursor-pointer border p-2 transition-colors ${
                        selected
                          ? "border-accent bg-secondary/35"
                          : "border-main bg-main hover:bg-secondary/20"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          {isRenaming ? (
                            <div className="flex items-center gap-1" onClick={e => e.stopPropagation()}>
                              <input
                                value={renameText}
                                maxLength={48}
                                onChange={e => setRenameText(e.target.value)}
                                onKeyDown={e => {
                                  if (e.key === "Enter") void submitRename(v.id);
                                  if (e.key === "Escape") setRenamingId(null);
                                }}
                                autoFocus
                                className="w-full border border-accent bg-main px-1.5 py-0.5 text-[11px] text-main outline-none"
                              />
                              <button
                                type="button"
                                onClick={() => void submitRename(v.id)}
                                className="border border-accent bg-accent p-1 text-white"
                              >
                                <Check className="h-3 w-3" />
                              </button>
                            </div>
                          ) : (
                            <p className="truncate text-[12px] font-semibold text-main">{v.name}</p>
                          )}
                          <p className="mt-0.5 truncate text-[10px] text-muted">
                            {[
                              v.clean ? "Đã lọc nhiễu" : "Âm mộc",
                              v.refDuration ? `Mẫu ${v.refDuration}s` : null,
                              v.hybridFullEmb ? "Chuẩn hóa 30s" : null,
                            ]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1" onClick={e => e.stopPropagation()}>
                          {v.hasPreview && (
                            <button
                              type="button"
                              title="Nghe đoạn mẫu gốc"
                              onClick={() => void previewSavedVoice(v.id)}
                              className="inline-flex h-6 w-6 items-center justify-center border border-main bg-secondary text-main hover:bg-secondary/70"
                            >
                              {previewingVoiceId === v.id ? (
                                <Square className="h-3 w-3" />
                              ) : (
                                <Volume2 className="h-3 w-3" />
                              )}
                            </button>
                          )}
                          <button
                            type="button"
                            title="Đổi tên"
                            onClick={() => {
                              setRenamingId(v.id);
                              setRenameText(v.name);
                            }}
                            className="inline-flex h-6 w-6 items-center justify-center border border-main bg-secondary text-main hover:bg-secondary/70"
                          >
                            <Edit3 className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            title="Xóa giọng"
                            onClick={() => void removeVoice(v.id)}
                            className="inline-flex h-6 w-6 items-center justify-center border border-main bg-secondary text-muted hover:text-red-500"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </aside>

        {/* RIGHT WORKSPACE: 1-Click Synthesis + Clean Output Player */}
        <div className="min-w-0 space-y-4">
          {/* Script & Controls */}
          <div className={boxCls}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[12px] font-semibold text-main">
                  Nội dung đọc ·{" "}
                  <span className="text-accent">
                    {activeVoice ? activeVoice.name : "Chưa chọn giọng ở cột trái"}
                  </span>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1">
                {VIENEU_SAMPLE_SCRIPTS.map(s => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setText(s.text)}
                    className="border border-main bg-main px-2 py-0.5 text-[10px] font-semibold text-muted hover:border-accent hover:text-main"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] text-muted">
              <div className="flex flex-wrap items-center gap-1">
                <span className="font-semibold">Chèn cảm xúc:</span>
                {["[cười]", "[thở dài]", "[hắng giọng]"].map(tag => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => insertEmotionTag(tag)}
                    className="border border-main bg-main px-1.5 py-0.5 font-mono text-[10px] text-main hover:border-accent"
                  >
                    {tag}
                  </button>
                ))}
              </div>
              <span className="tabular-nums">
                {wordCount} từ · ước tính ~{estSeconds}s · {text.length}/3000 ký tự
              </span>
            </div>

            <textarea
              ref={textareaRef}
              rows={7}
              maxLength={3000}
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="Nhập hoặc dán đoạn văn bản tiếng Việt cần đọc..."
              className="mt-1.5 block w-full border border-main bg-main p-3 text-[13px] leading-6 text-main outline-none focus:border-accent"
            />

            {/* Single-row clean settings */}
            <div className="mt-3 grid gap-2.5 sm:grid-cols-4">
              <div className="border border-main bg-main p-2.5">
                <div className="flex items-center justify-between text-[10px] font-semibold text-muted">
                  <span>Chất lượng</span>
                </div>
                <select
                  value={preset}
                  onChange={e => applyPreset(e.target.value as VieNeuPresetId)}
                  className="mt-1.5 w-full border border-main bg-secondary/20 px-2 py-1 text-[11px] text-main outline-none focus:border-accent"
                >
                  <option value="story">Kể chuyện mượt (Khuyên dùng)</option>
                  <option value="faithful">Ổn định · Bám sát mẫu</option>
                  <option value="default">Nguyên bản SDK</option>
                </select>
              </div>

              <div className="border border-main bg-main p-2.5">
                <div className="flex items-center justify-between text-[10px] font-semibold text-muted">
                  <span>Tốc độ</span>
                  <span className="tabular-nums text-main">{speed.toFixed(1)}×</span>
                </div>
                <input
                  type="range"
                  min="0.8"
                  max="1.4"
                  step="0.1"
                  value={speed}
                  onChange={e => setSpeed(Number(e.target.value))}
                  className="mt-2 w-full accent-[var(--color-accent)]"
                />
              </div>

              <label className="flex items-center justify-between border border-main bg-main px-3 py-2 text-[11px]">
                <div>
                  <span className="block font-semibold text-main">Làm ấm giọng</span>
                  <span className="block text-[10px] text-muted">Studio Master nhẹ</span>
                </div>
                <input
                  type="checkbox"
                  checked={master}
                  onChange={e => setMaster(e.target.checked)}
                  className="h-4 w-4 accent-[var(--color-accent)]"
                />
              </label>

              <div className="border border-main bg-main p-2.5">
                <span className="block text-[10px] font-semibold text-muted">Luồng CPU</span>
                <select
                  value={threads}
                  onChange={e => setThreads(Number(e.target.value))}
                  className="mt-1.5 w-full border border-main bg-secondary/20 px-2 py-1 text-[11px] text-main outline-none focus:border-accent"
                >
                  <option value={1}>1 luồng · Nhẹ</option>
                  <option value={2}>2 luồng · Mát</option>
                  <option value={3}>3 luồng · Cân bằng</option>
                  <option value={4}>4 luồng · Nhanh nhất</option>
                </select>
              </div>
            </div>

            {/* Optional Technical Parameters (Collapsed by default) */}
            <div className="mt-3 border border-main bg-main">
              <button
                type="button"
                onClick={() => setShowAdvanced(v => !v)}
                className="flex w-full items-center justify-between px-3 py-2 text-[11px] font-semibold text-muted hover:text-main"
              >
                <span className="inline-flex items-center gap-1.5">
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Tùy chỉnh nâng cao (không bắt buộc — mặc định đã tối ưu sẵn)
                </span>
                <span>{showAdvanced ? "Đóng" : "Mở"}</span>
              </button>
              {showAdvanced && (
                <div className="grid gap-3 border-t border-main p-3 text-[11px] sm:grid-cols-3">
                  <label>
                    Temperature <strong className="float-right tabular-nums">{temperature.toFixed(2)}</strong>
                    <input type="range" min="0.4" max="1.0" step="0.02" value={temperature} onChange={e => setTemperature(Number(e.target.value))} className="mt-1 w-full accent-[var(--color-accent)]" />
                  </label>
                  <label>
                    Top-K <strong className="float-right tabular-nums">{topK}</strong>
                    <input type="range" min="10" max="60" step="1" value={topK} onChange={e => setTopK(Number(e.target.value))} className="mt-1 w-full accent-[var(--color-accent)]" />
                  </label>
                  <label>
                    Top-P <strong className="float-right tabular-nums">{topP.toFixed(2)}</strong>
                    <input type="range" min="0.7" max="1.0" step="0.01" value={topP} onChange={e => setTopP(Number(e.target.value))} className="mt-1 w-full accent-[var(--color-accent)]" />
                  </label>
                  <label>
                    Phạt lặp (Rep) <strong className="float-right tabular-nums">{repPenalty.toFixed(2)}</strong>
                    <input type="range" min="1.0" max="1.35" step="0.01" value={repPenalty} onChange={e => setRepPenalty(Number(e.target.value))} className="mt-1 w-full accent-[var(--color-accent)]" />
                  </label>
                  <label>
                    Nghỉ giữa đoạn <strong className="float-right tabular-nums">{gapS.toFixed(2)}s</strong>
                    <input type="range" min="0.2" max="1.0" step="0.02" value={gapS} onChange={e => setGapS(Number(e.target.value))} className="mt-1 w-full accent-[var(--color-accent)]" />
                  </label>
                  <label>
                    Seed
                    <input type="number" min={0} max={999999} value={seed} onChange={e => setSeed(Number(e.target.value) || 0)} className={`mt-1 ${inputCls}`} />
                  </label>
                  <label className="flex items-center gap-2 sm:col-span-3">
                    <input type="checkbox" checked={mergeLines} onChange={e => setMergeLines(e.target.checked)} className="accent-[var(--color-accent)]" />
                    <span>Tự gộp dòng ngắn liền hơi (giữ ngữ điệu kể chuyện mượt)</span>
                  </label>
                  <label className="flex items-center gap-2 sm:col-span-3">
                    <input type="checkbox" checked={matchRms} onChange={e => setMatchRms(e.target.checked)} className="accent-[var(--color-accent)]" />
                    <span>Tự cân bằng âm lượng đều giữa các đoạn</span>
                  </label>
                </div>
              )}
            </div>

            {/* Primary 1-Click Action Row */}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={!text.trim() || !activeVoice}
                onClick={() => generate(mode)}
                className="flex flex-1 items-center justify-center gap-2 bg-accent px-4 py-2.5 text-[12px] font-semibold text-white hover:opacity-95 disabled:opacity-50"
              >
                <Play className="h-4 w-4" />
                Tạo giọng đọc 48 kHz
              </button>
              <button
                type="button"
                disabled={!text.trim()}
                onClick={() => generate("zero")}
                className="border border-main bg-secondary px-3 py-2.5 text-[11px] font-semibold text-main hover:bg-secondary/70 disabled:opacity-50"
              >
                Đọc thử ZeroTTS
              </button>
            </div>
          </div>

          {/* Background Music (Nhạc nền từ public/musics/) — đồng bộ với ZeroTTS Voice Lab */}
          <div className={boxCls}>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-muted">
                    Background Music (Nhạc nền)
                  </span>
                  {backgroundMusic ? (
                    <span className="flex items-center gap-1 text-[9px] font-semibold text-accent">
                      <Music className="h-3 w-3" /> Đang bật
                    </span>
                  ) : null}
                </div>
                <select
                  value={backgroundMusic}
                  onChange={e => setBackgroundMusic(e.target.value)}
                  className={inputCls}
                >
                  <option value="">Không</option>
                  {bgmList.map(bgm => (
                    <option key={bgm.source} value={bgm.source}>
                      {bgm.label}
                    </option>
                  ))}
                </select>
                <span className="mt-0.5 block text-[9px] text-muted">
                  Tự động quét nhạc từ <code>public/musics/</code>
                </span>
              </label>

              <div className="min-w-0 block">
                <div className="mb-1 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                  <span className="text-[10px] font-semibold text-muted">
                    BGM Volume ({Math.round(Number(bgmVolume) * 100)}%)
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {["0.15", "0.25", "0.40", "0.60"].map(val => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setBgmVolume(val)}
                        className={`border border-main px-1.5 py-0.5 text-[9px] ${
                          bgmVolume === val
                            ? "bg-accent font-semibold text-white"
                            : "bg-main text-muted hover:text-main"
                        }`}
                      >
                        {Math.round(Number(val) * 100)}%
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="1.0"
                  step="0.05"
                  value={bgmVolume}
                  onChange={e => setBgmVolume(e.target.value)}
                  disabled={!backgroundMusic}
                  className="w-full accent-[var(--color-accent)] disabled:opacity-40"
                />
              </div>
            </div>
          </div>

          {/* Running Status */}
          {busy && (
            <div role="status" className="flex items-center justify-between border border-accent bg-secondary/30 px-4 py-3 text-[12px]">
              <span className="flex items-center gap-2 font-semibold text-main">
                <Loader2 className="h-4 w-4 animate-spin text-accent" />
                {engines[busy]} · {busyLabel}
              </span>
              <button
                type="button"
                onClick={() => call("?job=" + job.current, { method: "DELETE" }).catch(report)}
                className="border border-main bg-main px-2.5 py-1 text-[11px] font-semibold text-red-500 hover:bg-secondary"
              >
                Dừng
              </button>
            </div>
          )}

          {error && (
            <p role="alert" className="border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-[12px] text-red-600 dark:text-red-400">
              {error}
            </p>
          )}

          {/* Latest Generated Output (1 single best result front-and-center) */}
          {latestTake && (
            <div className={boxCls}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[12px] font-semibold text-main">
                    Kết quả mới nhất · {latestTake.label}
                  </p>
                  <p className="mt-0.5 text-[10px] tabular-nums text-muted">
                    Thời lượng {latestTake.duration.toFixed(1)}s · Tạo trong {latestTake.seconds.toFixed(1)}s (RTF{" "}
                    {latestTake.rtf.toFixed(2)}) · {latestTake.memory} MiB
                  </p>
                </div>
                <a
                  download={`vieneu-${latestTake.createdAt.replace(/:/g, "")}.wav`}
                  href={"data:audio/wav;base64," + latestTake.audio}
                  className="inline-flex items-center gap-1.5 border border-accent bg-accent px-3 py-1.5 text-[11px] font-semibold text-white hover:opacity-95"
                >
                  <Download className="h-3.5 w-3.5" /> Tải WAV 48 kHz
                </a>
              </div>

              <audio
                ref={mainResultPlayer}
                controls
                src={"data:audio/wav;base64," + latestTake.audio}
                onPlay={handleSpeechPlay}
                onPause={handleSpeechPause}
                onSeeked={handleSpeechSeeked}
                onEnded={handleSpeechEnded}
                className="mt-3 h-10 w-full"
              />

              {backgroundMusic ? (
                <>
                  <audio
                    ref={bgmAudioRef}
                    src={backgroundMusic}
                    loop
                    preload="auto"
                    className="hidden"
                  />
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border border-accent/30 bg-accent/5 px-2.5 py-1.5 text-[10px] text-accent">
                    <span className="flex min-w-0 flex-wrap items-center gap-1.5 font-medium">
                      <Music className="h-3.5 w-3.5" />
                      Nhạc nền đang chạy cùng:{" "}
                      <strong className="break-all">
                        {bgmList.find(b => b.source === backgroundMusic)?.label || backgroundMusic}
                      </strong>{" "}
                      ({Math.round(Number(bgmVolume) * 100)}% âm lượng)
                    </span>
                    <span className="text-[9px] text-muted">
                      Tự động đồng bộ theo Play/Pause của giọng đọc
                    </span>
                  </div>
                </>
              ) : null}

              {latestTake.chunks && latestTake.chunks.length > 0 && (
                <div className="mt-3 space-y-1">
                  <p className="text-[10px] font-semibold text-muted">
                    Bấm từng đoạn để nghe kiểm tra — hoặc khóa đoạn ưng nhất làm giọng chuẩn cho toàn bộ các đoạn sau
                  </p>
                  {latestTake.chunks.map((c, idx) => (
                    <div
                      key={idx}
                      className={`flex items-start justify-between gap-2 border px-2.5 py-1.5 text-[11px] ${
                        activeChunkIdx === idx
                          ? "border-accent bg-secondary/35 text-main"
                          : "border-main bg-main text-main hover:bg-secondary/20"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => jumpToChunk(idx, c.offset)}
                        className="min-w-0 flex-1 text-left leading-5"
                      >
                        <span className="mr-1.5 font-mono text-[10px] text-muted">
                          [{fmtClock(c.offset)}]
                        </span>
                        {c.text}
                      </button>
                      <div className="flex shrink-0 items-center gap-1.5 pt-0.5">
                        <span className="font-mono text-[10px] text-muted">
                          {c.duration.toFixed(1)}s
                        </span>
                        {latestTake.mode === "turbo" && c.duration >= 3 && (
                          <button
                            type="button"
                            onClick={() => void promoteChunkAsVoice(latestTake, c, idx)}
                            title="Khóa sắc thái & nhịp điệu đoạn này làm giọng chuẩn cho toàn bộ các câu sau"
                            className="border border-accent bg-accent/10 px-2 py-0.5 text-[10px] font-semibold text-accent hover:bg-accent hover:text-white"
                          >
                            Đặt làm giọng chuẩn
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Optional Collapsed Older History */}
          {olderTakes.length > 0 && (
            <details className="border border-main bg-secondary/20 p-3">
              <summary className="cursor-pointer text-[11px] font-semibold text-muted">
                Các bản đã tạo trước đó ({olderTakes.length})
              </summary>
              <div className="mt-3 space-y-2">
                {olderTakes.map(r => (
                  <div key={r.id} className="border border-main bg-main p-2.5">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-main">
                        {r.label} ({r.createdAt}) · {r.duration.toFixed(1)}s
                      </span>
                      <a
                        download={`vieneu-${r.createdAt.replace(/:/g, "")}.wav`}
                        href={"data:audio/wav;base64," + r.audio}
                        className="text-[10px] font-semibold text-accent underline"
                      >
                        Tải WAV
                      </a>
                    </div>
                    <audio controls src={"data:audio/wav;base64," + r.audio} className="mt-2 h-8 w-full" />
                  </div>
                ))}
              </div>
            </details>
          )}
        </div>
      </fieldset>
    </section>
  );
}

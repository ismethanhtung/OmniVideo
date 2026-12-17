export type VieNeuPresetId = "story" | "faithful" | "default";

export interface VieNeuPresetConfig {
  id: VieNeuPresetId;
  name: string;
  badge?: string;
  desc: string;
  temperature: number;
  top_k: number;
  top_p: number;
  repetition_penalty: number;
  gap_s: number;
  merge_lines: boolean;
  match_rms: boolean;
  master: boolean;
}

export const VIENEU_PRESETS: Record<VieNeuPresetId, VieNeuPresetConfig> = {
  story: {
    id: "story",
    name: "Kể chuyện mượt (Khuyên dùng)",
    badge: "Chuẩn",
    desc: "Khóa âm sắc Split-RVQ (0.55 / 0.24) + Tự động neo theo Đoạn 1 + Cân bằng phổ & âm lượng.",
    temperature: 0.55,
    top_k: 18,
    top_p: 0.88,
    repetition_penalty: 1.08,
    gap_s: 0.48,
    merge_lines: true,
    match_rms: true,
    master: true,
  },
  faithful: {
    id: "faithful",
    name: "Ổn định · Bám sát mẫu",
    desc: "Nhiệt độ thấp (0.50 / 0.22) + neo Đoạn 1 giúp giữ màu giọng đồng nhất tối đa.",
    temperature: 0.50,
    top_k: 16,
    top_p: 0.85,
    repetition_penalty: 1.08,
    gap_s: 0.48,
    merge_lines: true,
    match_rms: true,
    master: true,
  },
  default: {
    id: "default",
    name: "Nguyên bản SDK",
    desc: "Thông số gốc của VieNeu v3 Turbo (Temp 0.80, Rep 1.20, không khóa RVQ).",
    temperature: 0.80,
    top_k: 25,
    top_p: 0.95,
    repetition_penalty: 1.20,
    gap_s: 0.50,
    merge_lines: false,
    match_rms: false,
    master: false,
  },
};

export const VIENEU_SAMPLE_SCRIPTS = [
  {
    id: "tran_binh_an",
    label: "Trần Bình An (Truyện dài)",
    text: `Trần Bình An vừa đi, thần sắc bỗng chốc trở nên ngẩn ngơ, ngỡ như đang rảo bước giữa ngõ Nê Bình nơi cố hương.
Đào Văn ở giữa nhân thế này, đã nặng lòng lo toan cho vợ con đến nhường nào.
Cha mẹ mình đã khuất núi từ lâu, liệu khi xưa có từng lo lắng cho Tiểu Bình An như thế chăng?
Trần Bình An dừng bước, thẫn thờ hồi lâu, rồi lại tiếp tục cất bước.
Một lát sau, Đào Văn đột nhiên xuất hiện ở cửa, cười hỏi: "Ấn chương ta vẫn không nhận, nhưng lại tò mò muốn biết trên hai con dấu kia khắc chữ gì."
Trần Bình An không quay đầu lại, khẽ lắc đầu nói: "Đào thúc thúc, chẳng có gì đâu, chỉ là vài chữ vụn vặt sao chép từ trong sách mà thôi."
Đào Văn cười nói: "Ngươi đúng là kẻ đọc sách."
Người trẻ tuổi đầu cài ngọc trâm, mình vận thanh sam ấy không nói gì thêm.`,
  },
  {
    id: "short_test",
    label: "Câu ngắn (Test nhanh)",
    text: "Chiều nay, mẹ gọi hỏi tôi đã ăn cơm chưa. Lúc ấy tôi mới nhận ra, đã lâu rồi chẳng có ai hỏi mình câu ấy.",
  },
  {
    id: "emotion_test",
    label: "Thử biểu cảm",
    text: "Người trưởng thành đôi khi chỉ cần một buổi chiều yên tĩnh [thở dài]. Nghe lại một bản nhạc cũ, rồi khẽ mỉm cười [cười] vì hóa ra mình cũng đã đi qua được chặng đường dài đến thế.",
  },
] as const;

export interface SegmentSuggestion {
  offset: number;
  length: number;
  speechRatio: number;
  label: string;
}

export interface AudioAnalysis {
  duration: number;
  peaks: number[];
  pauses: Array<{ start: number; end: number }>;
  rmsDb: number;
  peakDb: number;
  noiseFloorDb: number;
  speechMedianDb: number;
  snrDb: number;
  denoiseRecommended: boolean;
  advice: string;
  suggestions: SegmentSuggestion[];
}

function percentile(sorted: number[], p: number): number {
  if (!sorted.length) return -90;
  const idx = Math.min(sorted.length - 1, Math.max(0, Math.floor((p / 100) * sorted.length)));
  return sorted[idx];
}

export function analyzeAudioSamples(samples: Float32Array, sampleRate: number, bars = 180): AudioAnalysis {
  const duration = sampleRate > 0 ? samples.length / sampleRate : 0;
  const peaks: number[] = [];
  if (samples.length > 0 && bars > 0) {
    const step = Math.max(1, Math.floor(samples.length / bars));
    for (let i = 0; i < bars; i++) {
      const start = i * step;
      const end = Math.min(samples.length, start + step);
      let max = 0;
      for (let j = start; j < end; j++) {
        const v = Math.abs(samples[j]);
        if (v > max) max = v;
      }
      peaks.push(max);
    }
  }

  let sumSq = 0;
  let globalPeak = 0;
  for (let i = 0; i < samples.length; i++) {
    const v = samples[i];
    sumSq += v * v;
    const a = Math.abs(v);
    if (a > globalPeak) globalPeak = a;
  }
  const rms = samples.length ? Math.sqrt(sumSq / samples.length) : 0;
  const rmsDb = 20 * Math.log10(rms + 1e-9);
  const peakDb = 20 * Math.log10(globalPeak + 1e-9);

  // 50ms RMS windows for noise floor & pause detection
  const win = Math.max(1, Math.floor(0.05 * sampleRate));
  const nWin = Math.floor(samples.length / win);
  const winDb: number[] = [];
  for (let w = 0; w < nWin; w++) {
    let s = 0;
    const base = w * win;
    for (let j = 0; j < win; j++) {
      const v = samples[base + j];
      s += v * v;
    }
    winDb.push(20 * Math.log10(Math.sqrt(s / win) + 1e-9));
  }

  const sortedDb = [...winDb].sort((a, b) => a - b);
  const noiseFloorDb = percentile(sortedDb, 5);
  const speechMedianDb = percentile(sortedDb, 75);
  const snrDb = Math.max(0, speechMedianDb - noiseFloorDb);

  // Adaptive pause threshold: max(-42 dB, speechMedian - 18 dB)
  const pauseThresh = Math.min(-32, Math.max(-44, speechMedianDb - 18));
  const pauses: Array<{ start: number; end: number }> = [];
  let inPause = false;
  let pStart = 0;
  for (let i = 0; i < winDb.length; i++) {
    const isSil = winDb[i] < pauseThresh;
    if (isSil && !inPause) {
      inPause = true;
      pStart = i;
    } else if (!isSil && inPause) {
      inPause = false;
      if (i - pStart >= 3) {
        pauses.push({ start: Number((pStart * 0.05).toFixed(2)), end: Number((i * 0.05).toFixed(2)) });
      }
    }
  }
  if (inPause && winDb.length - pStart >= 3) {
    pauses.push({ start: Number((pStart * 0.05).toFixed(2)), end: Number((winDb.length * 0.05).toFixed(2)) });
  }

  // Build candidate sentence-aligned windows (6.0s - 8.0s) from pause boundaries
  const boundaries = [0, ...pauses.map(p => Number(((p.start + p.end) / 2).toFixed(1))), Number(duration.toFixed(1))];
  const uniqBounds = Array.from(new Set(boundaries)).sort((a, b) => a - b);
  const candidates: Array<SegmentSuggestion & { score: number }> = [];

  for (let i = 0; i < uniqBounds.length; i++) {
    for (let j = i + 1; j < uniqBounds.length; j++) {
      const a = uniqBounds[i];
      const b = uniqBounds[j];
      const len = b - a;
      if (len < 5.5 || len > 8.0) continue;
      const wStart = Math.max(0, Math.floor(a / 0.05));
      const wEnd = Math.min(winDb.length, Math.floor(b / 0.05));
      if (wEnd <= wStart) continue;
      let speechWins = 0;
      for (let k = wStart; k < wEnd; k++) {
        if (winDb[k] >= pauseThresh) speechWins++;
      }
      const speechRatio = speechWins / (wEnd - wStart);
      // Prefer ~7.0s-7.8s rich speech clips with high speech ratio
      const lenBonus = 1 - Math.abs(len - 7.2) / 6.0;
      const score = speechRatio * 0.72 + lenBonus * 0.28;
      candidates.push({
        offset: Number(a.toFixed(1)),
        length: Math.min(8, Math.max(3, Math.round(len))),
        speechRatio: Number(speechRatio.toFixed(2)),
        label: `${a.toFixed(1)}–${(a + Math.min(8, Math.max(3, Math.round(len)))).toFixed(1)}s`,
        score,
      });
    }
  }

  // Pick top 3 non-heavily-overlapping suggestions
  candidates.sort((x, y) => y.score - x.score);
  const suggestions: SegmentSuggestion[] = [];
  for (const c of candidates) {
    if (suggestions.length >= 3) break;
    if (suggestions.every(s => Math.abs(s.offset - c.offset) >= 2.5)) {
      suggestions.push({ offset: c.offset, length: c.length, speechRatio: c.speechRatio, label: c.label });
    }
  }
  if (!suggestions.length && duration >= 3) {
    const len = Math.min(7, Math.floor(duration));
    suggestions.push({ offset: 0, length: len, speechRatio: 0.75, label: `0.0–${len}.0s` });
  }

  const denoiseRecommended = noiseFloorDb > -48 || snrDb < 22;
  const advice = denoiseRecommended
    ? `Phát hiện tiếng ồn nền (${noiseFloorDb.toFixed(0)} dB, SNR ${snrDb.toFixed(0)} dB) — Khuyên BẬT khử nhiễu.`
    : `Nền thu âm rất sạch (${noiseFloorDb.toFixed(0)} dB, SNR ${snrDb.toFixed(0)} dB) — Khuyên TẮT khử nhiễu để giữ nguyên âm sắc mộc.`;

  return {
    duration,
    peaks,
    pauses,
    rmsDb: Number(rmsDb.toFixed(1)),
    peakDb: Number(peakDb.toFixed(1)),
    noiseFloorDb: Number(noiseFloorDb.toFixed(1)),
    speechMedianDb: Number(speechMedianDb.toFixed(1)),
    snrDb: Number(snrDb.toFixed(1)),
    denoiseRecommended,
    advice,
    suggestions,
  };
}

export function estimateVietnameseDurationSec(text: string, speed = 1): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (!words) return 0;
  // Average Vietnamese storytelling ~3.6 words/sec at 1x
  return Math.max(1, Math.round((words / 3.6) / Math.max(0.5, speed)));
}

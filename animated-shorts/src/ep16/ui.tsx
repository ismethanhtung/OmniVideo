import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import timing from "../../episodes/ep16/timing.json";

// ============================================================================
// SUBS — hand-broken per shot, consumed word-by-word against timing.json so a
// line never leaves an orphan word on screen. Every array sums to the exact
// word count of its narration line.
// ============================================================================
export const SUBS: Record<number, string[]> = {
  1: ["Hai giờ sáng.", "Bạn không ngủ.", "Trong đầu, một cuộc họp", "đang diễn ra."],
  2: [
    "Nếu mai bị sa thải?",
    "Nếu bố mẹ ốm?",
    "Nếu người đó không còn yêu bạn?",
    "Bạn diễn lại mọi kịch bản xấu nhất,",
    "như tập một vở kịch",
    "không bao giờ công diễn.",
  ],
  3: [
    "Sáng hôm sau, bạn mang ô",
    "giữa trời nắng, sạc dự phòng,",
    "thuốc đau đầu, và đến sớm",
    "năm mươi phút.",
  ],
  4: [
    "Tin nhắn gửi đi, bạn đọc lại ba lần.",
    "Câu nào cũng có thể bị hiểu sai.",
    "Bạn soạn sẵn lời xin lỗi",
    "cho trường hợp xấu nhất.",
  ],
  5: [
    "Không có gì xảy ra.",
    "Nhưng bạn vừa tiêu một buổi sáng",
    "để sống trong một tương lai",
    "không tồn tại.",
  ],
  6: ["Vì sao ta luôn chuẩn bị", "cho điều tồi tệ nhất?"],
  7: [
    "Ngày nhỏ, quên bài tập là một tội.",
    "Cô gọi bạn lên bảng.",
    "Cả lớp cười.",
    "Bạn học được: không chuẩn bị,",
    "nghĩa là đáng bị bêu.",
  ],
  8: ["Ở nhà, mỗi lần điểm kém,", "mẹ chỉ thở dài.", "Tiếng thở dài ấy", "đi theo bạn hai mươi năm."],
  9: [
    "Nên lớn lên, bạn chuẩn bị cho mọi cuộc trò chuyện khó.",
    "Bạn tập nói lời chia tay",
    "trước khi ai kịp rời đi.",
    "Rồi hôm đó, người bạn ngồi xuống,",
    "và mọi thứ bình thường.",
  ],
  10: [
    "Bạn tưởng tượng mình bị sa thải,",
    "tập nói em hiểu rồi.",
    "Nhưng sếp chỉ hỏi:",
    "ăn trưa chưa?",
  ],
  11: [
    "Bạn chờ kết quả xét nghiệm,",
    "và trong đầu đã viết xong di chúc.",
    "Bác sĩ nói: bình thường,",
    "nhớ ngủ đủ giấc.",
  ],
  12: [
    "Chiều đó trời mưa.",
    "Bạn để ô ở nhà.",
    "Lần đầu tiên, bạn không chuẩn bị.",
    "Ướt. Lạnh.",
    "Và không có gì tồi tệ xảy ra.",
  ],
  13: ["Điều tồi tệ nhất chưa từng đến.", "Nhưng những năm tháng đẹp nhất,", "bạn đã sống trong tư thế phòng thủ."],
  14: ["Bạn không cần chuẩn bị cho mọi điều tệ.", "Chỉ cần tin rằng mình đủ sức đối diện."],
};

type Word = { w: string; start: number; end: number };
type Chunk = { text: string; start: number; end: number };

export function buildChunks(words: Word[], shotId: number): Chunk[] {
  const lines = SUBS[shotId];
  if (lines) {
    let at = 0;
    const chunks: Chunk[] = [];
    for (const line of lines) {
      const n = line.split(" ").length;
      const slice = words.slice(at, at + n);
      if (!slice.length) break;
      chunks.push({ text: line, start: slice[0].start, end: slice[slice.length - 1].end });
      at += n;
    }
    if (at === words.length) return chunks;
  }
  const chunks: Chunk[] = [];
  let cur: Word[] = [];
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    cur.push(w);
    const hard = /[.!?…]$/.test(w.w);
    const soft = /[,;:]$/.test(w.w);
    if ((hard && cur.length >= 2) || (soft && cur.length >= 6) || cur.length >= 12 || i === words.length - 1) {
      chunks.push({ text: cur.map((x) => x.w).join(" "), start: cur[0].start, end: w.end });
      cur = [];
    }
  }
  return chunks;
}

// ============================================================================
// SUBTITLE — clean Bilibili card, one line at a time
// ============================================================================
export const SyncedSubtitle: React.FC<{ shotId: number; show?: boolean }> = ({ shotId, show = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!show) return null;

  const shotTiming = timing.shots.find((s) => s.id === shotId);
  if (!shotTiming) return null;

  const absTime = shotTiming.start + frame / fps;
  const chunks = buildChunks(shotTiming.words as Word[], shotId);
  let active = chunks[0]?.text ?? "";
  for (let i = 0; i < chunks.length; i++) {
    const nextStart = i + 1 < chunks.length ? chunks[i + 1].start : shotTiming.end;
    if (absTime >= chunks[i].start - 0.02 && absTime < nextStart) {
      active = chunks[i].text;
      break;
    }
  }

  return (
    <div style={{ position: "absolute", bottom: 30, left: 54, right: 54, textAlign: "center", pointerEvents: "none" }}>
      <span
        style={{
          fontFamily: "'Noto Sans', 'Helvetica Neue', Arial, sans-serif",
          fontSize: 31,
          fontWeight: 700,
          letterSpacing: 0.3,
          color: "#F8F6F0",
          textShadow:
            "0 2px 10px rgba(0,0,0,0.94), 0 0 3px rgba(0,0,0,0.96), -1px -1px 0 #111, 1px -1px 0 #111, -1px 1px 0 #111, 1px 1px 0 #111",
        }}
      >
        {active}
      </span>
    </div>
  );
};

// ============================================================================
// SMALL HUD PILLS
// ============================================================================
export const MonoPill: React.FC<{ children: React.ReactNode; color?: string; border?: string }> = ({
  children,
  color = "#EFE5D2",
  border = "rgba(239,229,210,0.35)",
}) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      padding: "6px 12px",
      borderRadius: 999,
      border: `1px solid ${border}`,
      background: "rgba(8,10,12,0.44)",
      color,
      fontFamily: "'SF Mono', 'Menlo', monospace",
      fontSize: 16,
      letterSpacing: 1.3,
      backdropFilter: "blur(3px)",
    }}
  >
    {children}
  </div>
);

// ============================================================================
// 2D WATERCOLOR TITLE CARD — an open umbrella under a bright sun
// ============================================================================
export const TitleCard: React.FC<{ captions?: boolean; forceFrame?: number }> = ({ captions = true, forceFrame }) => {
  const cur = useCurrentFrame();
  const frame = forceFrame ?? cur;
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const kickerOp = interpolate(frame, [3, 18], [0, 1], { extrapolateRight: "clamp" });
  const line1 = interpolate(frame, [8, 26], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const line2 = interpolate(frame, [16, 34], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const line3 = interpolate(frame, [24, 44], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const subOp = interpolate(frame, [40, 56], [0, 1], { extrapolateRight: "clamp" });
  const umbrellaRot = Math.sin(t * 0.9) * 2.2;
  const float = Math.sin(t * 0.8) * 4;

  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 38% 40%, #4a4a42 0%, #2b2e2c 55%, #121614 100%)" }}>
      {/* watercolour stains */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 22% 64%, rgba(212,160,96,0.16) 0%, rgba(0,0,0,0) 34%), radial-gradient(circle at 78% 30%, rgba(120,150,170,0.14) 0%, rgba(0,0,0,0) 30%)",
        }}
      />
      <svg viewBox="0 0 1280 720" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <defs>
          <filter id="wc">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="table" tableValues="0 0.05" />
            </feComponentTransfer>
          </filter>
          <radialGradient id="sunG" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE6B0" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#F2B968" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#F2B968" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* sun */}
        <g transform="translate(1010 170)">
          <circle r="150" fill="url(#sunG)" />
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2 + t * 0.04;
            return (
              <line
                key={i}
                x1={Math.cos(a) * 58}
                y1={Math.sin(a) * 58}
                x2={Math.cos(a) * (78 + (i % 3) * 9)}
                y2={Math.sin(a) * (78 + (i % 3) * 9)}
                stroke="#F0C27C"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.55"
              />
            );
          })}
          <circle r="44" fill="#F6D49A" opacity="0.95" />
        </g>

        {/* umbrella, open under the sun */}
        <g transform={`translate(880 ${470 + float}) rotate(${umbrellaRot})`}>
          <path d="M 0 -170 C 96 -168 150 -112 156 -24 L -156 -24 C -150 -112 -96 -168 0 -170 Z" fill="#C25A48" opacity="0.92" />
          <path d="M 0 -170 C 42 -168 74 -118 78 -24 L 0 -24 Z" fill="#D9765E" opacity="0.9" />
          <path d="M 0 -170 C -42 -168 -74 -118 -78 -24 L 0 -24 Z" fill="#A9493B" opacity="0.9" />
          {[-156, -104, -52, 0, 52, 104, 156].map((x, i) => (
            <line key={i} x1={x} y1={-24} x2={x * 0.12} y2={-168} stroke="#6E2F27" strokeWidth="2.4" opacity="0.55" />
          ))}
          <path d="M 0 -24 L 0 112 Q 0 150 -30 150 Q -56 150 -56 124" stroke="#3A2B21" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M 0 -170 L 0 -196" stroke="#3A2B21" strokeWidth="6" strokeLinecap="round" />
        </g>

        {/* wet ground line + small reflection */}
        <line x1="720" y1="612" x2="1210" y2="612" stroke="#131816" strokeWidth="3" opacity="0.6" />
        <line x1="790" y1="624" x2="1150" y2="624" stroke="#B8745E" strokeWidth="2" opacity="0.28" />

        {/* flying papers */}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${660 + i * 74} ${[246, 306, 214][i] + Math.sin(t + i) * 6}) rotate(${i * 14 - 12})`}>
            <rect x="-22" y="-28" width="44" height="56" fill="#E8DDC2" opacity="0.5" stroke="#1a1e1c" strokeWidth="1.6" />
            <line x1="-13" y1="-14" x2="13" y2="-14" stroke="#8a7f6c" strokeWidth="1.6" />
            <line x1="-13" y1="-4" x2="8" y2="-4" stroke="#8a7f6c" strokeWidth="1.6" />
          </g>
        ))}
        <rect x="0" y="0" width="1280" height="720" filter="url(#wc)" opacity="0.7" />
      </svg>

      <div style={{ position: "absolute", left: 108, top: 150, color: "#F2EAD8" }}>
        <div
          style={{
            opacity: kickerOp,
            fontFamily: "'Noto Sans', Arial, sans-serif",
            fontSize: 18,
            letterSpacing: 9,
            color: "#D9B784",
            marginBottom: 18,
          }}
        >
          MỘT CHIẾC Ô · MỘT ĐỜI PHÒNG THỦ
        </div>
        <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 68, fontWeight: 800, lineHeight: 1.1, letterSpacing: 1.2 }}>
          <div style={{ opacity: line1 }}>TẠI SAO TA LUÔN</div>
          <div style={{ opacity: line2 }}>CHUẨN BỊ CHO</div>
          <div style={{ opacity: line3, color: "#E08A6E" }}>ĐIỀU TỒI TỆ NHẤT?</div>
        </div>
        <div
          style={{
            opacity: subOp,
            marginTop: 26,
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontStyle: "italic",
            fontSize: 26,
            letterSpacing: 1.1,
            color: "#CDC3B1",
          }}
        >
          có những cơn mưa không bao giờ đến
        </div>
      </div>

      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 150, background: "linear-gradient(to top, rgba(8,12,14,0.72), rgba(8,12,14,0))" }} />
      <SyncedSubtitle shotId={6} show={captions} />
    </AbsoluteFill>
  );
};

// ============================================================================
// CLOSING QUOTE — two serif lines over the rooftop
// ============================================================================
export const ClosingQuote: React.FC<{ frame: number }> = ({ frame }) => {
  const op = interpolate(frame, [34, 62], [0, 1], { extrapolateRight: "clamp" });
  const y = interpolate(frame, [34, 70], [16, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 92,
        textAlign: "center",
        opacity: op,
        transform: `translateY(${y}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: 33,
          lineHeight: 1.5,
          letterSpacing: 1.5,
          color: "#F1E4CB",
          textShadow: "0 2px 16px rgba(0,0,0,0.92)",
        }}
      >
        ĐIỀU TỒI TỆ NHẤT CHƯA TỪNG ĐẾN.
        <br />
        CHỈ CÓ CUỘC ĐỜI LÀ ĐI QUA THẬT.
      </div>
    </div>
  );
};

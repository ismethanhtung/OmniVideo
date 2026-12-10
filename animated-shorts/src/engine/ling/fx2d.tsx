// 2D overlay FX measured from the 灵魂手术刀Ling reference videos (all draw on twos with boil).
// Use them as DOM/SVG layers on top of a <Stage> inside the same <AbsoluteFill>.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { boilJitter, hash01 } from "./OnTwos";

const useDrawing = (step = 2) => Math.floor(useCurrentFrame() / step);

/** Thin white concentric rings expanding from a point (sound / ringing / "too loud") — ref 1.mp4 @0:12, @0:33 */
export const SoundRings: React.FC<{ cx: number; cy: number; count?: number; maxR?: number; speed?: number; opacity?: number }> = ({
  cx, cy, count = 3, maxR = 560, speed = 0.55, opacity = 0.85,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = (Math.floor(frame / 2) * 2) / fps;
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }} viewBox={`0 0 ${width} ${height}`}>
      {Array.from({ length: count }).map((_, i) => {
        const p = (t * speed + i / count) % 1;
        const r = 40 + p * maxR;
        return (
          <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke="#F4F2EE"
            strokeWidth={3.2 - p * 1.6} opacity={opacity * Math.sin(p * Math.PI)} />
        );
      })}
    </svg>
  );
};

/** Radial manga speed lines (shock / outburst) — ref 1.mp4 @1:42. Tapered black wedges that re-roll every drawing. */
export const SpeedLines: React.FC<{ count?: number; inner?: number; opacity?: number; color?: string }> = ({
  count = 46, inner = 0.42, opacity = 0.9, color = "#151312",
}) => {
  const { width, height } = useVideoConfig();
  const d = useDrawing(2);
  const cx = width / 2, cy = height / 2;
  const R = Math.hypot(cx, cy) * 1.05;
  const paths: string[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + boilJitter(d, i) * 0.05;
    const r0 = R * (inner + hash01(d * 3.1 + i) * 0.22);
    const w = 0.006 + hash01(i * 9.3 + d) * 0.012;
    const x0 = cx + Math.cos(a) * r0, y0 = cy + Math.sin(a) * r0;
    const xa = cx + Math.cos(a - w) * R, ya = cy + Math.sin(a - w) * R;
    const xb = cx + Math.cos(a + w) * R, yb = cy + Math.sin(a + w) * R;
    paths.push(`M${x0.toFixed(1)},${y0.toFixed(1)} L${xa.toFixed(1)},${ya.toFixed(1)} L${xb.toFixed(1)},${yb.toFixed(1)} Z`);
  }
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }} viewBox={`0 0 ${width} ${height}`}>
      <path d={paths.join(" ")} fill={color} opacity={opacity} />
    </svg>
  );
};

/** Over-exposed white bloom flash used as an emphasis / transition beat — ref 1.mp4 @0:31.6 */
export const WhiteFlash: React.FC<{ at: number; dur?: number; peak?: number; color?: string }> = ({ at, dur = 14, peak = 0.92, color = "#FFF8EC" }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [at - dur * 0.45, at, at + dur * 0.55], [0, peak, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (o <= 0.001) return null;
  return <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, ${color} 0%, ${color} 35%, rgba(255,248,236,0.6) 100%)`, opacity: o }} />;
};

/** Floating red-orange orbs = irritation / anger seeping out — ref 1.mp4 @1:00, @2:48 */
export const IrritationOrbs: React.FC<{ cx: number; cy: number; count?: number; spread?: number }> = ({ cx, cy, count = 22, spread = 220 }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = (Math.floor(frame / 2) * 2) / fps;
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }} viewBox={`0 0 ${width} ${height}`}>
      {Array.from({ length: count }).map((_, i) => {
        const p = (t * (0.25 + hash01(i) * 0.3) + hash01(i * 7.7)) % 1;
        const ang = hash01(i * 3.3) * Math.PI * 2;
        const r = p * spread;
        const x = cx + Math.cos(ang) * r, y = cy + Math.sin(ang) * r * 0.75 - p * 60;
        const rad = 5 + hash01(i * 1.9) * 9;
        return <circle key={i} cx={x} cy={y} r={rad} fill={i % 3 === 0 ? "#F06A3A" : "#E2422E"} opacity={Math.sin(p * Math.PI) * 0.9} />;
      })}
    </svg>
  );
};

/** Black cinematic letterbox bars with an optional small serif line inside the top bar — ref 2.mp4 @1:00 */
export const Letterbox: React.FC<{ amount?: number; topText?: string; bottomText?: string }> = ({ amount = 0.12, topText, bottomText }) => {
  const { height } = useVideoConfig();
  const h = height * amount;
  const serif = "'Times New Roman','Noto Serif',Georgia,'Songti SC',serif";
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h, background: "#0B0B0C", display: "flex", alignItems: "center", justifyContent: "center", color: "#CFCAC0", fontFamily: serif, fontSize: h * 0.28, letterSpacing: 3 }}>{topText}</div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: h, background: "#0B0B0C", display: "flex", alignItems: "center", justifyContent: "center", color: "#EDE8DE", fontFamily: serif, fontSize: h * 0.36, fontWeight: 700, letterSpacing: 4 }}>{bottomText}</div>
    </>
  );
};

/** Hand-drawn slanted rain streaks rendered on twos (lightweight 2D overlay matching Ling night-rain scenes) */
export const RainOverlay: React.FC<{ count?: number; opacity?: number; slant?: number; color?: string }> = ({
  count = 72, opacity = 0.34, slant = -18, color = "#DCE8F8",
}) => {
  const { width, height } = useVideoConfig();
  const d = useDrawing(2);
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0, pointerEvents: "none" }} viewBox={`0 0 ${width} ${height}`}>
      {Array.from({ length: count }).map((_, i) => {
        const speed = 42 + hash01(i * 3.7) * 55;
        const x0 = hash01(i * 11.3) * (width + 200) - 80;
        const y0 = ((hash01(i * 7.1) * height + d * speed) % (height + 140)) - 70;
        const len = 32 + hash01(i * 5.9) * 52;
        return (
          <line key={i} x1={x0} y1={y0} x2={x0 + slant} y2={y0 + len}
            stroke={color} strokeWidth={1.1 + hash01(i * 2.3) * 1.1}
            opacity={opacity * (0.45 + hash01(i * 9.1) * 0.55)} strokeLinecap="round" />
        );
      })}
    </svg>
  );
};

/** 2D Polaroid memory frame dropping into a watercolor card with hand-drawn boiling ink sketch inside */
export const PolaroidCard: React.FC<{
  x: number; y: number; rot: number; caption: string; revealAt?: number;
  bg?: string; children?: React.ReactNode;
}> = ({ x, y, rot, caption, revealAt = 4, bg = "#E9DFC9", children }) => {
  const frame = useCurrentFrame();
  const d = useDrawing(2);
  const p = interpolate(frame, [revealAt, revealAt + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ease = 1 - Math.pow(1 - p, 3);
  const dy = (1 - ease) * -60;
  const wob = boilJitter(d, x) * 0.6;
  return (
    <div style={{
      position: "absolute", left: x, top: y + dy, opacity: ease,
      transform: `rotate(${rot + wob}deg) scale(${0.92 + 0.08 * ease})`,
      width: 244, background: "#F7F4EC", padding: "14px 14px 36px 14px",
      boxShadow: "0 14px 28px rgba(12,16,24,0.38)", border: "2px solid #221F1D",
    }}>
      <div style={{ width: 212, height: 184, background: bg, border: "2px solid #221F1D", position: "relative", overflow: "hidden" }}>
        {children}
      </div>
      <div style={{
        marginTop: 10, textAlign: "center", color: "#231F1D",
        fontFamily: "'Times New Roman','Noto Serif',Georgia,serif", fontSize: 18, fontWeight: 700, letterSpacing: 1,
      }}>{caption}</div>
    </div>
  );
};

/** Watercolor paper background (mottled, fibrous) for 2D "thesis cards" — ref 2.mp4 @0:33 (teal), 3.mp4 @2:12 (vermilion) */
export const WatercolorPaper: React.FC<{ base: string; dark: string; light: string; seed?: number }> = ({ base, dark, light, seed = 3 }) => {
  const { width, height } = useVideoConfig();
  const id = `wc${seed}`;
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }} viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <filter id={id} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.0032 0.0052" numOctaves={4} seed={seed} result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1.25 -0.35" result="a" />
          <feFlood floodColor={dark} result="d" />
          <feComposite in="d" in2="a" operator="in" result="dm" />
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={seed + 9} result="f" />
          <feColorMatrix in="f" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.10 0" result="fib" />
          <feMerge><feMergeNode in="dm" /><feMergeNode in="fib" /></feMerge>
        </filter>
        <radialGradient id={`${id}g`} cx="42%" cy="40%" r="75%">
          <stop offset="0%" stopColor={light} /><stop offset="60%" stopColor={base} /><stop offset="100%" stopColor={dark} />
        </radialGradient>
      </defs>
      <rect width={width} height={height} fill={`url(#${id}g)`} />
      <rect width={width} height={height} filter={`url(#${id})`} opacity={0.55} />
    </svg>
  );
};

/** Big calligraphic thesis word + small serif lines (2D card typography) — ref 3.mp4 @1:00 "孤单", @2:15 "占有欲" */
export const ThesisWord: React.FC<{ word: string; small?: string; x: number; y: number; size?: number; color?: string; revealAt?: number }> = ({
  word, small, x, y, size = 150, color = "#141312", revealAt = 6,
}) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [revealAt, revealAt + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const rise = interpolate(frame, [revealAt, revealAt + 12], [14, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: x, top: y, color, opacity: o, transform: `translateY(${rise}px)`, zIndex: 2 }}>
      <div style={{ fontFamily: "'Times New Roman','Noto Serif',Georgia,'Songti SC',serif", fontSize: size, fontWeight: 900, lineHeight: 1.05, whiteSpace: "nowrap" }}>{word}</div>
      {small ? <div style={{ fontFamily: "'Times New Roman','Noto Serif',Georgia,'Songti SC',serif", fontSize: Math.max(18, size * 0.17), marginTop: size * 0.14, opacity: 0.8, letterSpacing: 3 }}>{small}</div> : null}
    </div>
  );
};

const VI_SERIF = "'Times New Roman','Noto Serif',Georgia,'Songti SC',serif";
const VI_SANS = "'SF Pro Display',-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,'Noto Sans',sans-serif";

/** Bilibili-style crisp white subtitle with soft dark halo — Vietnamese-safe sans stack & refined 27px cinema size. */
export const LingSubtitle: React.FC<{ text: string; bottom?: number; size?: number }> = ({ text, bottom = 28, size = 27 }) => (
  <div style={{ position: "absolute", left: 64, right: 64, bottom, textAlign: "center", pointerEvents: "none", lineHeight: 1.32 }}>
    <span style={{ fontFamily: VI_SANS, fontSize: size, fontWeight: 700, letterSpacing: 0.5, color: "#FBFAF6",
      textShadow: "0 0 5px rgba(0,0,0,0.9), 0 2px 3px rgba(0,0,0,0.95), 0 0 12px rgba(0,0,0,0.55)" }}>{text}</span>
  </div>
);

/**
 * Split-screen dark editorial thesis panel sliding over half of a live 3D shot
 * (exact signature device from 4.mp4 @53s, @165s, @193s).
 */
export const SplitEditorialCard: React.FC<{
  side?: "right" | "left";
  tag?: string;
  title: string;
  sub?: string;
  revealAt?: number;
  widthPct?: number;
}> = ({ side = "right", tag, title, sub, revealAt = 6, widthPct = 43 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [revealAt, revealAt + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ease = 1 - Math.pow(1 - p, 3);
  const tx = (1 - ease) * (side === "right" ? 40 : -40);
  return (
    <div style={{
      position: "absolute", top: 0, bottom: 0,
      [side]: 0, width: `${widthPct}%`,
      background: "rgba(11, 12, 16, 0.90)",
      opacity: ease, transform: `translateX(${tx}px)`,
      display: "flex", flexDirection: "column", justifyContent: "center",
      padding: "0 52px", pointerEvents: "none",
      borderLeft: side === "right" ? "2px solid rgba(255,255,255,0.08)" : undefined,
      borderRight: side === "left" ? "2px solid rgba(255,255,255,0.08)" : undefined,
    }}>
      <div style={{ borderLeft: "3px solid #D96846", paddingLeft: 20 }}>
        {tag ? (
          <div style={{ fontFamily: VI_SERIF, fontSize: 16, color: "#B8B2A6", letterSpacing: 2, marginBottom: 10 }}>
            {tag}
          </div>
        ) : null}
        <div style={{ fontFamily: VI_SERIF, fontSize: 42, fontWeight: 900, color: "#F6F2EA", lineHeight: 1.15, letterSpacing: 0.8 }}>
          {title}
        </div>
        {sub ? (
          <div style={{ fontFamily: VI_SERIF, fontSize: 19, color: "#CFC9BE", marginTop: 14, lineHeight: 1.45, letterSpacing: 0.4 }}>
            {sub}
          </div>
        ) : null}
      </div>
    </div>
  );
};

// =============================================================================================
// ENGINE v2.5 FLEXIBLE EDITORIAL TYPOGRAPHY & TRANSITIONS (Measured from 5.mp4 — 8 Layouts!)
// =============================================================================================

/**
 * Unconstrained Full-Bleed Gouache Poster + Minimalist 2D Ink Silhouette Card (ref 5.mp4):
 *  - variant="vertical-right": Smoky slate-blue fog + monumental vertical side title + doorway silhouette (5.mp4 @2:09)
 *  - variant="left-bold": Dusty rose/warm wash + giant bold left title + hoop/bench silhouette (5.mp4 @0:39)
 *  - variant="crimson-stamps": Deep crimson wash + circle & square black seal stamps + fedora silhouette (5.mp4 @3:09)
 */
export const MinimalSilhouetteCard: React.FC<{
  variant: "vertical-right" | "left-bold" | "crimson-stamps";
  title: string;
  whisper?: string;
  stamps?: [string, string];
  silhouette?: "doorway" | "hoop" | "fedora" | "bench";
  bgBase?: string;
  bgDark?: string;
  bgLight?: string;
  revealAt?: number;
}> = ({
  variant,
  title,
  whisper,
  stamps,
  silhouette = variant === "vertical-right" ? "doorway" : variant === "left-bold" ? "hoop" : "fedora",
  bgBase = variant === "vertical-right" ? "#6C7D8C" : variant === "left-bold" ? "#D68395" : "#B43D2C",
  bgDark = variant === "vertical-right" ? "#3B4A58" : variant === "left-bold" ? "#B05F74" : "#7E2216",
  bgLight = variant === "vertical-right" ? "#9BAABA" : variant === "left-bold" ? "#EBA4B4" : "#D45A45",
  revealAt = 6,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [revealAt, revealAt + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ease = 1 - Math.pow(1 - p, 3);
  const wp = interpolate(frame, [revealAt + 12, revealAt + 26], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ink = "#14161A";

  const renderSilhouette = (xOff: number, yLine: number) => (
    <svg width="100%" height="100%" viewBox="0 0 1280 720" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {/* Minimal hairline horizon */}
      <line x1={xOff - 320} y1={yLine} x2={xOff + 420} y2={yLine} stroke={ink} strokeWidth={3} strokeLinecap="round" />
      {silhouette === "doorway" ? (
        <g transform={`translate(${xOff}, ${yLine})`}>
          {/* Solitary dark stickman facing empty doorway frame (5.mp4 @2:09) */}
          <circle cx={-120} cy={-125} r={34} fill={ink} />
          <line x1={-120} y1={-91} x2={-120} y2={-4} stroke={ink} strokeWidth={4} />
          <path d="M-120 -75 Q-145 -98 -138 -118 M-120 -75 Q-95 -98 -102 -118" stroke="#8C9AA6" strokeWidth={2.5} fill="none" />
          {/* Empty open doorway frame */}
          <path d="M40 0 L40 -138 L145 -138 L145 0" stroke={ink} strokeWidth={3.2} fill="none" />
          <line x1={28} y1={-138} x2={157} y2={-138} stroke={ink} strokeWidth={2.2} />
        </g>
      ) : silhouette === "hoop" ? (
        <g transform={`translate(${xOff}, ${yLine})`}>
          {/* Box seat + tiny cap stickman + basketball hoop (5.mp4 @0:39) */}
          <rect x={-52} y={-68} width={96} height={68} fill="none" stroke={ink} strokeWidth={2.6} />
          <circle cx={-4} cy={-114} r={20} fill={ink} />
          <line x1={-24} y1={-122} x2={22} y2={-122} stroke={ink} strokeWidth={4} />
          <line x1={-4} y1={-94} x2={-4} y2={-68} stroke={ink} strokeWidth={3} />
          <path d="M-4 -84 L-22 -72 M-4 -84 L14 -72" stroke={ink} strokeWidth={2.5} />
          {/* Tall minimalist hoop */}
          <line x1={130} y1={-42} x2={130} y2={-230} stroke={ink} strokeWidth={2.6} />
          <rect x={152} y={-258} width={66} height={54} fill="none" stroke={ink} strokeWidth={2.6} />
          <line x1={130} y1={-230} x2={152} y2={-244} stroke={ink} strokeWidth={2.4} />
          <path d="M164 -204 L170 -180 L198 -180 L204 -204" fill="none" stroke={ink} strokeWidth={2.2} />
        </g>
      ) : silhouette === "fedora" ? (
        <g transform={`translate(${xOff}, ${yLine})`}>
          {/* Minimal desk + tiny fedora silhouette (5.mp4 @3:09) */}
          <path d="M-120 0 L-120 -36 L-55 -36 L-55 0" fill="none" stroke={ink} strokeWidth={2.2} />
          <circle cx={96} cy={-54} r={14} fill={ink} />
          <line x1={74} y1={-62} x2={118} y2={-62} stroke={ink} strokeWidth={3.5} />
          <rect x={85} y={-73} width={22} height={11} fill={ink} />
          <line x1={96} y1={-40} x2={96} y2={0} stroke={ink} strokeWidth={2.6} />
        </g>
      ) : (
        <g transform={`translate(${xOff}, ${yLine})`}>
          <line x1={-90} y1={-46} x2={90} y2={-46} stroke={ink} strokeWidth={4} />
          <line x1={-68} y1={-46} x2={-68} y2={0} stroke={ink} strokeWidth={3} />
          <line x1={68} y1={-46} x2={68} y2={0} stroke={ink} strokeWidth={3} />
          <circle cx={0} cy={-94} r={24} fill={ink} />
          <line x1={0} y1={-70} x2={0} y2={-46} stroke={ink} strokeWidth={3.2} />
        </g>
      )}
    </svg>
  );

  return (
    <AbsoluteFill>
      <WatercolorPaper base={bgBase} dark={bgDark} light={bgLight} seed={variant.length * 13} />
      {variant === "vertical-right" ? (
        <>
          {renderSilhouette(370, 505)}
          {/* Clean horizontal right-side editorial title (NEVER broken upright vertical Vietnamese letters!) */}
          <div style={{
            position: "absolute", right: 92, top: "36%", maxWidth: 520, textAlign: "right",
            fontFamily: VI_SERIF, fontSize: 64, fontWeight: 800, color: ink,
            letterSpacing: 3, lineHeight: 1.15,
            opacity: ease, transform: `translateY(${(1 - ease) * 24}px)`,
          }}>
            {title}
            {whisper ? (
              <div style={{
                fontFamily: VI_SERIF, fontSize: 19, fontWeight: 400, color: "rgba(20,24,30,0.76)",
                letterSpacing: 1.5, marginTop: 16, opacity: wp,
              }}>
                {whisper}
              </div>
            ) : null}
          </div>
        </>
      ) : variant === "left-bold" ? (
        <>
          {renderSilhouette(860, 490)}
          <div style={{
            position: "absolute", left: 136, top: "37%",
            opacity: ease, transform: `translateY(${(1 - ease) * 22}px)`,
          }}>
            <div style={{ fontFamily: VI_SANS, fontSize: 76, fontWeight: 800, color: ink, letterSpacing: 4, lineHeight: 1.08 }}>
              {title}
            </div>
            {whisper ? (
              <div style={{ fontFamily: VI_SERIF, fontSize: 20, color: "rgba(24,18,22,0.74)", marginTop: 18, letterSpacing: 1.5, opacity: wp }}>
                {whisper}
              </div>
            ) : null}
          </div>
        </>
      ) : (
        <>
          {renderSilhouette(640, 520)}
          {/* Deep crimson geometric ink stamps (circle + square, auto-sized for Vietnamese or CJK!) */}
          {(() => {
            const s0 = stamps ? stamps[0] : title.slice(0, Math.ceil(title.length / 2));
            const s1 = stamps ? stamps[1] : title.slice(Math.ceil(title.length / 2));
            const maxLen = Math.max(s0.length, s1.length);
            const sz = maxLen > 2 ? 140 : 118;
            const fs = maxLen > 4 ? 26 : maxLen > 2 ? 32 : 48;
            return (
              <div style={{
                position: "absolute", left: 0, right: 0, top: 190,
                display: "flex", justifyContent: "center", gap: 32,
                opacity: ease, transform: `scale(${0.92 + 0.08 * ease})`,
              }}>
                <div style={{
                  width: sz, height: sz, borderRadius: "50%", background: ink, color: bgBase,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: VI_SANS, fontSize: fs, fontWeight: 800, letterSpacing: 1.5,
                }}>
                  {s0}
                </div>
                <div style={{
                  width: sz, height: sz, borderRadius: 6, background: ink, color: bgBase,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: VI_SANS, fontSize: fs, fontWeight: 800, letterSpacing: 1.5,
                }}>
                  {s1}
                </div>
              </div>
            );
          })()}
          {whisper ? (
            <div style={{
              position: "absolute", left: 0, right: 0, top: 552, textAlign: "center",
              fontFamily: VI_SERIF, fontSize: 19, color: "rgba(20,14,14,0.82)", letterSpacing: 2, opacity: wp,
            }}>
              {whisper}
            </div>
          ) : null}
        </>
      )}
    </AbsoluteFill>
  );
};

/**
 * Picture-in-Picture Live Editorial Layout (exact 5.mp4 @1:15 & @2:33!):
 * Smoothly shrinks & frames the live 3D shot into a left window (~48-52%) against a dark textured backdrop,
 * pairing it with either multi-tier horizontal text or dual vertical poetry columns on the right!
 */
export const PiPEditorialFrame: React.FC<{
  children: React.ReactNode;
  tag?: string;
  title: string;
  sub?: string;
  vertical?: boolean;
  shrinkAt?: number;
}> = ({ children, tag, title, sub, vertical = false, shrinkAt = 8 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [shrinkAt, shrinkAt + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ease = 1 - Math.pow(1 - p, 3);
  const scale = interpolate(ease, [0, 1], [1, 0.49]);
  const tx = interpolate(ease, [0, 1], [0, -295]);
  const ty = interpolate(ease, [0, 1], [0, -10]);
  const tp = interpolate(frame, [shrinkAt + 8, shrinkAt + 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 75% 45%, #1E2026 0%, #0D0E12 100%)" }}>
      <div style={{
        position: "absolute", inset: 0,
        transform: `translate(${tx}px, ${ty}px) scale(${scale})`,
        border: ease > 0.1 ? "3px solid rgba(255,255,255,0.22)" : "none",
        boxShadow: ease > 0.1 ? "0 18px 60px rgba(0,0,0,0.65)" : "none",
        overflow: "hidden",
      }}>
        {children}
      </div>
      {vertical ? (
        <div style={{
          position: "absolute", left: "55%", right: 68, top: 90, bottom: 110,
          display: "flex", flexDirection: "column", justifyContent: "center",
          borderLeft: "2px solid rgba(235,228,214,0.28)", paddingLeft: 28,
          opacity: tp, transform: `translateY(${(1 - tp) * 16}px)`, pointerEvents: "none",
        }}>
          <div style={{
            fontFamily: VI_SERIF, fontSize: 40, fontWeight: 900,
            color: "#F4EFE6", letterSpacing: 2, lineHeight: 1.2,
          }}>
            {title}
          </div>
          {sub ? (
            <div style={{
              fontFamily: VI_SERIF, fontSize: 20, fontStyle: "italic",
              color: "rgba(218,212,202,0.72)", letterSpacing: 1, marginTop: 18, lineHeight: 1.48,
            }}>
              {sub}
            </div>
          ) : null}
        </div>
      ) : (
        <div style={{
          position: "absolute", left: "54%", right: 64, top: 0, bottom: 0,
          display: "flex", flexDirection: "column", justifyContent: "center",
          opacity: tp, transform: `translateY(${(1 - tp) * 18}px)`, pointerEvents: "none",
        }}>
          {tag ? <div style={{ fontFamily: VI_SERIF, fontSize: 17, color: "#9C968B", letterSpacing: 2, marginBottom: 10 }}>{tag}</div> : null}
          <div style={{ fontFamily: VI_SERIF, fontSize: 36, fontWeight: 900, color: "#F6F2EA", lineHeight: 1.25 }}>{title}</div>
          {sub ? <div style={{ fontFamily: VI_SERIF, fontSize: 19, color: "#C6C0B4", marginTop: 14, lineHeight: 1.48 }}>{sub}</div> : null}
        </div>
      )}
    </AbsoluteFill>
  );
};

/** Translucent Ghost Watermark Title floating poetically inside a live 3D scene (ref 5.mp4 @3:45) */
export const GhostWatermarkTitle: React.FC<{
  small?: string;
  main: string;
  x?: number;
  y?: number;
  revealAt?: number;
}> = ({ small, main, x = 50, y = 30, revealAt = 10 }) => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [revealAt, revealAt + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{
      position: "absolute", left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)",
      textAlign: "center", pointerEvents: "none", opacity: op,
    }}>
      {small ? (
        <div style={{ fontFamily: VI_SERIF, fontSize: 17, color: "rgba(240,234,224,0.62)", letterSpacing: 3, marginBottom: 6 }}>
          {small}
        </div>
      ) : null}
      <div style={{
        fontFamily: VI_SERIF, fontSize: 48, fontWeight: 900,
        color: "rgba(244,238,228,0.42)", letterSpacing: 4,
        textShadow: "0 2px 18px rgba(0,0,0,0.45)",
      }}>
        {main}
      </div>
    </div>
  );
};

/**
 * Seamless Zoom-In / White-Bloom Transition Wrapper (ref 5.mp4 zoom-into-cut & @3:21 white flash).
 * Apply at the end of a shot to zoom cleanly into the subject before cutting to the next scene.
 */
export const ZoomCutTransition: React.FC<{
  children: React.ReactNode;
  dur: number;
  zoomOutStart?: number;
  zoomInEnd?: number;
  maxScale?: number;
  flashColor?: string;
}> = ({ children, dur, zoomOutStart = 0, zoomInEnd = 10, maxScale = 1.28, flashColor = "rgba(255,250,242,0.92)" }) => {
  const frame = useCurrentFrame();
  let scale = 1;
  let flash = 0;
  if (zoomOutStart > 0 && frame < zoomOutStart) {
    const p = interpolate(frame, [0, zoomOutStart], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    scale = 1 + (maxScale - 1) * p * p;
    flash = p * 0.45;
  }
  if (zoomInEnd > 0 && frame > dur - zoomInEnd) {
    const p = interpolate(frame, [dur - zoomInEnd, dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    scale = 1 + (maxScale - 1) * p * p;
    flash = Math.max(flash, Math.pow(p, 2.2));
  }
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${scale})`, transformOrigin: "50% 48%" }}>
        {children}
      </AbsoluteFill>
      {flash > 0.01 ? (
        <AbsoluteFill style={{ background: flashColor, opacity: flash, pointerEvents: "none" }} />
      ) : null}
    </AbsoluteFill>
  );
};

/**
 * Museum-Grade Psychology / Sociology Terminology Book-Plate (Engine v2.8 — User-Mandated for Scenes 3, 9, 12 ONLY).
 * Replaces overly simplistic 2-line silhouette posters and bans vertical broken Vietnamese text.
 * Features:
 *  - Rich multi-layered hand-painted gouache & aged paper wash + double archival frame & corner registration marks
 *  - Detailed multi-layer ink & watercolor editorial illustration (`crowd-island` | `thorn-shell` | `unshared-timeline`)
 *  - Authoritative horizontal Vietnamese serif title + italic scientific English/Latin term + concise editorial note
 */
export const PsychologyConceptPlate: React.FC<{
  index: string;
  category: string;
  title: string;
  term: string;
  definition: string;
  motif:
    | "crowd-island"
    | "thorn-shell"
    | "unshared-timeline"
    | "hedonic-wheel"
    | "mirage-summit"
    | "still-anchor"
    | "looking-glass"
    | "spotlight-stage"
    | "unwatched-terrace"
    | "sunk-ledger"
    | "escalation-anchor"
    | "open-departure"
    | "safe-harbor-cage"
    | "viaduct-train"
    | "unlived-compass"
    | "mental-entropy"
    | "cognitive-load-desk"
    | "cleared-corner"
    | "midnight-cart"
    | "scarcity-mirror"
    | "full-table-love"
    | "choice-labyrinth"
    | "opportunity-shadow"
    | "chosen-garden"
    | "hollow-crown"
    | "attribution-trap"
    | "honest-craftsman"
    | "midnight-tribunal"
    | "replay-projector"
    | "kind-witness"
    | "distant-bird-cage"
    | "mold-table"
    | "two-paths-blessing"
    | "patched-coat"
    | "intermittent-thorn"
    | "warm-boundary-door"
    | "ripple-lantern"
    | "invisible-burden"
    | "shared-umbrella-arc"
    | "vinyl-window"
    | "anchored-crowd"
    | "inner-hearth"
    | "hedgehog-armor-heart"
    | "preemptive-rejection-shield"
    | "midnight-unarmoring"
    | "diverging-dinner-shadows"
    | "invisible-glass-wall"
    | "packed-inner-suitcase"
    | "storm-shelter-bond"
    | "peacetime-drift-corridor"
    | "relearning-gentle-fire"
    | "passing-twilight-trains"
    | "unburied-contact-ghost"
    | "paper-lantern-release"
    | "web-of-familiar-masks"
    | "parallel-night-train-seats"
    | "steaming-noodle-confession"
    | "gyges-invisible-ring"
    | "panopticon-dark-switch"
    | "inner-compass-lantern"
    | "mimetic-triangle-gaze"
    | "proximity-balcony-glare"
    | "own-horizon-window"
    | "ninety-nine-white-bricks"
    | "villain-single-candle"
    | "healthy-thorn-boundary"
    | "marionette-office-theater"
    | "exhaustion-status-badge"
    | "unplugged-clock-exit"
    | "glass-elevator-unmasking"
    | "magnifying-crown-core"
    | "unguarded-steward-key"
    | "hundred-innocent-pebbles"
    | "diluted-guilt-shield"
    | "one-hand-stops-stone"
    | "wald-red-bullet-plane"
    | "glass-floor-graveyard"
    | "map-of-silent-wrecks";
  layout?: "art-left" | "art-right";
  palette?: "slate" | "ochre" | "crimson";
  revealAt?: number;
}> = ({
  index,
  category,
  title,
  term,
  definition,
  motif,
  layout = "art-left",
  palette = "slate",
  revealAt = 4,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const prog = interpolate(frame, [revealAt + 4, Math.max(revealAt + 56, Math.round(durationInFrames * 0.78))], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const p = interpolate(frame, [revealAt, revealAt + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ease = 1 - Math.pow(1 - p, 3);
  const subP = interpolate(frame, [revealAt + 8, revealAt + 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const boilStep = Math.floor(frame / 3);
  const wob = Math.sin(boilStep * 1.7) * 1.2;
  const pulse = 0.5 + 0.5 * Math.sin(t * 3.2);

  const themes = {
    slate: { base: "#3C4652", dark: "#212832", light: "#566372", accent: "#D8B67C", wash: "rgba(216,182,124,0.16)", paperInk: "#ECE4D4", mutedInk: "rgba(236,228,212,0.72)", line: "rgba(236,228,212,0.26)" },
    ochre: { base: "#4A433B", dark: "#28231E", light: "#685E52", accent: "#DCA868", wash: "rgba(136,158,176,0.18)", paperInk: "#EFE7D6", mutedInk: "rgba(239,231,214,0.74)", line: "rgba(239,231,214,0.26)" },
    crimson: { base: "#4E3432", dark: "#2A1A19", light: "#6E4A46", accent: "#E4BE88", wash: "rgba(228,190,136,0.16)", paperInk: "#F2E9DA", mutedInk: "rgba(242,233,218,0.76)", line: "rgba(242,233,218,0.26)" },
  };
  const th = themes[palette];
  const artFirst = layout === "art-left";

  const renderIllustration = () => (
    <svg width="520" height="420" viewBox="0 0 520 420" style={{ overflow: "visible", opacity: ease, transform: `translateY(${(1 - ease) * 14}px)` }}>
      {/* Soft gouache wash discs + architectural grid lines */}
      <ellipse cx="260" cy="215" rx="195" ry="155" fill={th.wash} />
      <ellipse cx={245 + wob} cy="210" rx="142" ry="142" fill="none" stroke={th.line} strokeWidth="1.2" strokeDasharray="5 5" />
      <line x1="36" y1="215" x2="484" y2="215" stroke={th.line} strokeWidth="1" />
      <line x1="260" y1="32" x2="260" y2="388" stroke={th.line} strokeWidth="1" />

      {motif === "crowd-island" ? (
        <g>
          {/* Architectural stone bridge arch & distant hatched crowd silhouettes */}
          <path d="M52 292 Q260 258 468 292" fill="none" stroke={th.mutedInk} strokeWidth="2.2" />
          {/* 14 sketched crowd figures streaming across background bridge */}
          {Array.from({ length: 14 }).map((_, i) => {
            const cx = 74 + i * 28 + (i % 2) * 4;
            const cy = 246 + Math.sin((i / 13) * Math.PI) * -14;
            return (
              <g key={i} opacity={0.34 + (i % 3) * 0.08}>
                <circle cx={cx} cy={cy - 22} r={9.5} fill="none" stroke={th.paperInk} strokeWidth="1.8" />
                <line x1={cx} y1={cy - 12} x2={cx} y2={cy + 20} stroke={th.paperInk} strokeWidth="1.8" />
                <line x1={cx - 6} y1={cy + 20} x2={cx - 10} y2={cy + 34} stroke={th.paperInk} strokeWidth="1.5" />
                <line x1={cx + 6} y1={cy + 20} x2={cx + 10} y2={cy + 34} stroke={th.paperInk} strokeWidth="1.5" />
              </g>
            );
          })}
          {/* Foreground isolated stone island + ripples + solitary luminous figure */}
          <ellipse cx="260" cy="336" rx="92" ry="18" fill="none" stroke={th.accent} strokeWidth="1.8" opacity="0.7" />
          <ellipse cx="260" cy="336" rx="128" ry="26" fill="none" stroke={th.line} strokeWidth="1.2" />
          <path d="M206 334 Q260 316 314 334 L302 346 L218 346 Z" fill={th.dark} stroke={th.paperInk} strokeWidth="2.2" />
          {/* Long diagonal cross-hatched shadow */}
          <path d="M260 326 L346 352 L328 358 L252 332 Z" fill="rgba(12,14,18,0.45)" />
          <circle cx={260} cy={248 + wob * 0.5} r={24} fill={th.paperInk} stroke={th.dark} strokeWidth="2.8" />
          <line x1="251" y1={247 + wob * 0.5} x2="256" y2={247 + wob * 0.5} stroke={th.dark} strokeWidth="2.4" />
          <line x1="264" y1={247 + wob * 0.5} x2="269" y2={247 + wob * 0.5} stroke={th.dark} strokeWidth="2.4" />
          <line x1="260" y1="272" x2="260" y2="326" stroke={th.paperInk} strokeWidth="3" />
          <path d="M260 286 L244 308 M260 286 L276 308" stroke={th.paperInk} strokeWidth="2.4" />
        </g>
      ) : motif === "thorn-shell" ? (
        <g>
          {/* Schopenhauer's Hedgehog Dilemma: concentric protective ink rings + delicate radial quills + warm inner heart */}
          {[74, 108, 142].map((r, idx) => (
            <circle
              key={idx}
              cx="260"
              cy="212"
              r={r + (idx === 1 ? wob : 0)}
              fill="none"
              stroke={idx === 0 ? th.accent : th.paperInk}
              strokeWidth={idx === 0 ? 2.4 : 1.5}
              opacity={0.78 - idx * 0.18}
              strokeDasharray={idx === 2 ? "8 5" : undefined}
            />
          ))}
          {/* 24 fine protective radial ink quills around the shell */}
          {Array.from({ length: 24 }).map((_, i) => {
            const a = (i / 24) * Math.PI * 2;
            const r0 = 106 + (i % 2) * 8;
            const r1 = 132 + (i % 3) * 12;
            return (
              <line
                key={i}
                x1={260 + Math.cos(a) * r0}
                y1={212 + Math.sin(a) * r0}
                x2={260 + Math.cos(a) * r1}
                y2={212 + Math.sin(a) * r1}
                stroke={th.paperInk}
                strokeWidth="1.6"
                opacity="0.62"
              />
            );
          })}
          {/* Guarded figure inside shell with warm glowing ember at chest */}
          <circle cx="260" cy="176" r="24" fill={th.paperInk} stroke={th.dark} strokeWidth="2.8" />
          <path d="M250 176 Q254 179 258 176 M263 176 Q267 179 271 176" fill="none" stroke={th.dark} strokeWidth="2.2" />
          <line x1="260" y1="200" x2="260" y2="264" stroke={th.paperInk} strokeWidth="3" />
          <path d="M260 214 L242 232 L254 242 M260 214 L278 232 L266 242" fill="none" stroke={th.paperInk} strokeWidth="2.4" />
          <circle cx="260" cy="222" r="7.5" fill={th.accent} />
          {/* Two distant figures outside the boundary ring */}
          {[-168, 168].map((dx, k) => (
            <g key={k} opacity="0.46">
              <circle cx={260 + dx} cy="196" r="15" fill="none" stroke={th.paperInk} strokeWidth="2" />
              <line x1={260 + dx} y1="211" x2={260 + dx} y2="258" stroke={th.paperInk} strokeWidth="2" />
            </g>
          ))}
        </g>
      ) : motif === "unshared-timeline" ? (
        <g>
          {/* Shared-History Deficit: Two cliffs separated by vintage clock dials & unspooled memory threads */}
          <path d="M36 332 L176 332 L156 382 L36 382 Z" fill={th.dark} stroke={th.paperInk} strokeWidth="2.2" />
          <path d="M344 332 L484 332 L484 382 L364 382 Z" fill={th.dark} stroke={th.paperInk} strokeWidth="2.2" />
          {/* Central floating vintage clock dial (unshared years) */}
          <circle cx="260" cy="186" r="58" fill={th.dark} stroke={th.accent} strokeWidth="2.4" />
          <circle cx="260" cy="186" r="50" fill="none" stroke={th.line} strokeWidth="1.2" />
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return (
              <line
                key={i}
                x1={260 + Math.cos(a) * 43}
                y1={186 + Math.sin(a) * 43}
                x2={260 + Math.cos(a) * 50}
                y2={186 + Math.sin(a) * 50}
                stroke={th.paperInk}
                strokeWidth="1.8"
              />
            );
          })}
          <line x1="260" y1="186" x2="260" y2="152" stroke={th.accent} strokeWidth="2.6" strokeLinecap="round" />
          <line x1="260" y1="186" x2="286" y2="198" stroke={th.paperInk} strokeWidth="2.2" strokeLinecap="round" />
          {/* Left & Right figures + drifting memory threads trying to bridge the chasm */}
          <circle cx="128" cy="256" r="21" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="128" y1="277" x2="128" y2="332" stroke={th.paperInk} strokeWidth="2.8" />
          <circle cx="392" cy="256" r="21" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="392" y1="277" x2="392" y2="332" stroke={th.paperInk} strokeWidth="2.8" />
          <path d={`M148 286 Q212 ${262 + wob * 2} 244 294`} fill="none" stroke={th.accent} strokeWidth="2" strokeDasharray="5 4" />
          <path d={`M372 286 Q308 ${312 - wob * 2} 276 294`} fill="none" stroke={th.accent} strokeWidth="2" strokeDasharray="5 4" />
        </g>
      ) : motif === "hedonic-wheel" ? (
        <g>
          {/* Hedonic Treadmill: Mechanical spoked wheel + conveyor belt + suspended receding lantern */}
          <circle cx="242" cy="252" r="106" fill={th.dark} stroke={th.paperInk} strokeWidth="2.4" />
          <circle cx="242" cy="252" r="88" fill="none" stroke={th.accent} strokeWidth="1.6" strokeDasharray="7 5" />
          <circle cx="242" cy="252" r="22" fill="none" stroke={th.paperInk} strokeWidth="2.2" />
          {Array.from({ length: 16 }).map((_, i) => {
            const a = (i / 16) * Math.PI * 2 + boilStep * 0.08;
            return (
              <g key={i}>
                <line
                  x1={242 + Math.cos(a) * 106}
                  y1={252 + Math.sin(a) * 106}
                  x2={242 + Math.cos(a) * 116}
                  y2={252 + Math.sin(a) * 116}
                  stroke={th.paperInk}
                  strokeWidth="3.2"
                />
                {i % 2 === 0 ? (
                  <line
                    x1={242 + Math.cos(a) * 22}
                    y1={252 + Math.sin(a) * 22}
                    x2={242 + Math.cos(a) * 88}
                    y2={252 + Math.sin(a) * 88}
                    stroke={th.line}
                    strokeWidth="1.6"
                  />
                ) : null}
              </g>
            );
          })}
          {/* Conveyor belt track atop wheel + arched boom arm holding uncatchable warm lantern */}
          <line x1="96" y1="145" x2="388" y2="145" stroke={th.paperInk} strokeWidth="3" />
          <path d="M168 252 C152 96, 362 54, 412 104" fill="none" stroke={th.mutedInk} strokeWidth="2.4" />
          <line x1="412" y1="104" x2="412" y2="132" stroke={th.paperInk} strokeWidth="1.8" />
          <circle cx="412" cy={146 + wob} r="26" fill="rgba(228,186,112,0.22)" />
          <rect x="401" y={132 + wob} width="22" height="28" rx="4" fill={th.accent} stroke={th.dark} strokeWidth="2" />
          {/* Running stickman leaning forward on top of wheel */}
          <circle cx="256" cy={78 + wob * 0.6} r="21" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="252" y1={99 + wob * 0.6} x2="238" y2="128" stroke={th.paperInk} strokeWidth="2.8" />
          <path d="M246 108 L278 102 M246 108 L220 118" stroke={th.paperInk} strokeWidth="2.3" fill="none" />
          <path d="M238 128 L264 144 M238 128 L212 144" stroke={th.paperInk} strokeWidth="2.5" fill="none" />
        </g>
      ) : motif === "mirage-summit" ? (
        <g>
          {/* Arrival Fallacy: Conquered foreground peak overshadowed by 3 higher misty phantom peaks */}
          <path d="M286 356 L388 108 L482 356 Z" fill="rgba(22,26,34,0.42)" stroke={th.line} strokeWidth="1.8" strokeDasharray="6 4" />
          <path d="M196 356 L306 146 L418 356 Z" fill="rgba(28,32,42,0.62)" stroke={th.mutedInk} strokeWidth="2" />
          {/* Drifting horizontal mist bands */}
          <ellipse cx="328" cy={214 + wob} rx="146" ry="16" fill={th.wash} />
          <ellipse cx="282" cy={268 - wob} rx="164" ry="18" fill={th.wash} />
          {/* Foreground conquered rocky peak + small flag + tiny climber looking up */}
          <path d="M54 364 L166 232 L264 364 Z" fill={th.dark} stroke={th.paperInk} strokeWidth="2.6" />
          <line x1="184" y1="236" x2="184" y2="196" stroke={th.accent} strokeWidth="2.2" />
          <path d="M184 196 L210 205 L184 214 Z" fill={th.accent} />
          <circle cx="152" cy="186" r="18" fill={th.paperInk} stroke={th.dark} strokeWidth="2.5" />
          <line x1="152" y1="204" x2="152" y2="244" stroke={th.paperInk} strokeWidth="2.6" />
          {/* Dotted sightline up toward phantom higher summit */}
          <line x1="172" y1="180" x2="378" y2="114" stroke={th.accent} strokeWidth="1.8" strokeDasharray="5 5" />
          <circle cx="388" cy="96" r="9" fill="none" stroke={th.accent} strokeWidth="2" />
        </g>
      ) : motif === "still-anchor" ? (
        <g>
          {/* Grounded Ambition & Still Core: Upward canopy reaching moon + deep unshakable roots below horizon */}
          {/* Warm crescent moon + wind streaks rushing past */}
          <circle cx="378" cy="86" r="24" fill={th.accent} opacity="0.88" />
          <circle cx="388" cy="80" r="21" fill={th.base} />
          <path d={`M58 ${132 + wob} Q156 124 214 134`} fill="none" stroke={th.line} strokeWidth="1.6" />
          <path d={`M308 ${148 - wob} Q404 140 468 152`} fill="none" stroke={th.line} strokeWidth="1.6" />
          {/* Painterly layered canopy discs */}
          <ellipse cx="260" cy="128" rx="92" ry="56" fill={th.wash} stroke={th.paperInk} strokeWidth="2" />
          <ellipse cx="222" cy="144" rx="58" ry="38" fill="rgba(236,228,212,0.10)" stroke={th.mutedInk} strokeWidth="1.6" />
          <ellipse cx="298" cy="142" rx="62" ry="40" fill="rgba(236,228,212,0.10)" stroke={th.mutedInk} strokeWidth="1.6" />
          {/* Trunk + calm seated figure leaning at base */}
          <path d="M252 246 L255 158 L265 158 L268 246 Z" fill={th.paperInk} />
          <path d="M258 172 L226 142 M262 168 L296 138" stroke={th.paperInk} strokeWidth="2.8" fill="none" />
          <circle cx="224" cy="212" r="15" fill={th.paperInk} stroke={th.dark} strokeWidth="2.4" />
          <path d="M224 227 L228 246 L208 246" stroke={th.paperInk} strokeWidth="2.4" fill="none" />
          {/* Ground stone horizon line */}
          <line x1="48" y1="246" x2="472" y2="246" stroke={th.accent} strokeWidth="2.4" />
          {/* Deep intricate underground root network anchoring into dark stone */}
          <path d="M260 246 C258 286, 224 316, 172 358" fill="none" stroke={th.paperInk} strokeWidth="2.8" />
          <path d="M260 246 C262 288, 298 318, 352 358" fill="none" stroke={th.paperInk} strokeWidth="2.8" />
          <path d="M260 246 C260 296, 254 334, 260 374" fill="none" stroke={th.accent} strokeWidth="2.6" />
          <path d="M236 294 C208 304, 184 322, 142 334" fill="none" stroke={th.mutedInk} strokeWidth="1.8" />
          <path d="M284 294 C312 304, 338 322, 378 334" fill="none" stroke={th.mutedInk} strokeWidth="1.8" />
          <path d="M248 322 L218 366 M272 322 L302 366" fill="none" stroke={th.mutedInk} strokeWidth="1.8" />
        </g>
      ) : motif === "looking-glass" ? (
        <g>
          {/* Looking-Glass Self (Cooley): 3 beveled antique mirrors surrounding a central figure with distorted reflections */}
          {[
            { x: 64, y: 84, w: 96, h: 186, skew: -6, rScaleY: 1.26 },
            { x: 212, y: 58, w: 96, h: 186, skew: 0, rScaleY: 0.78 },
            { x: 360, y: 84, w: 96, h: 186, skew: 6, rScaleY: 1.05 },
          ].map((m, idx) => (
            <g key={idx} transform={`translate(${m.x}, ${m.y}) skewY(${m.skew})`}>
              <rect x="0" y="0" width={m.w} height={m.h} rx="6" fill={th.dark} stroke={th.accent} strokeWidth="2.4" />
              <rect x="7" y="7" width={m.w - 14} height={m.h - 14} fill="none" stroke={th.line} strokeWidth="1.2" />
              <line x1="16" y1="36" x2="46" y2="14" stroke={th.line} strokeWidth="1.4" />
              {/* Distorted phantom reflection inside each mirror */}
              <ellipse cx={m.w / 2} cy={78} rx={14} ry={14 * m.rScaleY} fill="none" stroke={th.mutedInk} strokeWidth="1.8" strokeDasharray="4 3" />
              <line x1={m.w / 2} y1={78 + 14 * m.rScaleY} x2={m.w / 2} y2={148} stroke={th.mutedInk} strokeWidth="1.8" />
            </g>
          ))}
          {/* Dotted judgment gaze rays converging onto central figure */}
          <line x1="160" y1="186" x2="236" y2="294" stroke={th.accent} strokeWidth="1.6" strokeDasharray="5 5" />
          <line x1="260" y1="244" x2="260" y2="282" stroke={th.accent} strokeWidth="1.6" strokeDasharray="5 5" />
          <line x1="360" y1="186" x2="284" y2="294" stroke={th.accent} strokeWidth="1.6" strokeDasharray="5 5" />
          {/* Real solitary figure standing below on tiled floor */}
          <ellipse cx="260" cy="364" rx="88" ry="14" fill="none" stroke={th.line} strokeWidth="1.4" />
          <circle cx="260" cy={298 + wob * 0.5} r="22" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="260" y1="320" x2="260" y2="362" stroke={th.paperInk} strokeWidth="2.8" />
          <path d="M260 332 L242 350 M260 332 L278 350" stroke={th.paperInk} strokeWidth="2.2" fill="none" />
        </g>
      ) : motif === "spotlight-stage" ? (
        <g>
          {/* Spotlight Effect (Gilovich): Harsh overhead spotlight cone on tiny stage figure vs 3 rows of EMPTY theater seats */}
          {/* Rigging lamp + translucent spotlight cone */}
          <rect x="242" y="38" width="36" height="22" rx="3" fill={th.paperInk} stroke={th.dark} strokeWidth="2" />
          <polygon points="246,60 274,60 356,246 164,246" fill="rgba(228,190,136,0.20)" stroke={th.accent} strokeWidth="1.4" strokeDasharray="6 4" />
          {/* Stage wooden deck */}
          <line x1="76" y1="246" x2="444" y2="246" stroke={th.paperInk} strokeWidth="2.8" />
          <ellipse cx="260" cy="246" rx="82" ry="12" fill="rgba(228,190,136,0.25)" stroke={th.accent} strokeWidth="1.8" />
          {/* Self-conscious figure frozen at center of spotlight */}
          <circle cx="260" cy={176 + wob * 0.5} r="20" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="260" y1="196" x2="260" y2="244" stroke={th.paperInk} strokeWidth="2.8" />
          <path d="M260 208 L244 224 M260 208 L276 224" stroke={th.paperInk} strokeWidth="2.2" fill="none" />
          {/* 2 curved rows of completely EMPTY theater seat backs in foreground shadow */}
          {[296, 344].map((ry, rIdx) => (
            <g key={rIdx} opacity={0.72 - rIdx * 0.14}>
              {Array.from({ length: 7 }).map((_, cIdx) => {
                const sx = 92 + cIdx * 52;
                return (
                  <path
                    key={cIdx}
                    d={`M${sx} ${ry + 28} L${sx} ${ry + 8} Q${sx + 18} ${ry - 4} ${sx + 36} ${ry + 8} L${sx + 36} ${ry + 28} Z`}
                    fill={th.dark}
                    stroke={th.mutedInk}
                    strokeWidth="1.8"
                  />
                );
              })}
            </g>
          ))}
        </g>
      ) : motif === "unwatched-terrace" ? (
        <g>
          {/* Quiet Self-Acceptance: Diagonal storm rain outside vs peaceful terrace balustrade, steaming teacup & calm reader */}
          {/* Slanting rain streaks across upper sky */}
          {Array.from({ length: 14 }).map((_, i) => {
            const rx = 68 + i * 30;
            const ry = 54 + (i % 3) * 28;
            return (
              <line
                key={i}
                x1={rx}
                y1={ry}
                x2={rx - 18}
                y2={ry + 44}
                stroke={th.line}
                strokeWidth="1.5"
              />
            );
          })}
          {/* Sheltering veranda eave + warm hanging paper lantern */}
          <path d="M44 134 L318 134 L296 112 L44 112 Z" fill={th.dark} stroke={th.paperInk} strokeWidth="2.2" />
          <line x1="264" y1="134" x2="264" y2="162" stroke={th.paperInk} strokeWidth="1.8" />
          <circle cx="264" cy={176 + wob * 0.6} r="22" fill="rgba(228,190,136,0.24)" />
          <rect x="253" y={162 + wob * 0.6} width="22" height="28" rx="5" fill={th.accent} stroke={th.dark} strokeWidth="2" />
          {/* Stone terrace balustrade + steaming porcelain cup + calm seated figure */}
          <line x1="48" y1="304" x2="472" y2="304" stroke={th.paperInk} strokeWidth="2.8" />
          <line x1="48" y1="352" x2="472" y2="352" stroke={th.mutedInk} strokeWidth="1.8" />
          {Array.from({ length: 8 }).map((_, bIdx) => (
            <line key={bIdx} x1={76 + bIdx * 52} y1="304" x2={76 + bIdx * 52} y2="352" stroke={th.mutedInk} strokeWidth="2.2" />
          ))}
          {/* Steaming teacup resting peacefully on balustrade */}
          <rect x="248" y="284" width="24" height="20" rx="3" fill={th.paperInk} stroke={th.dark} strokeWidth="2" />
          <path d={`M256 278 Q${252 + wob} 264 258 252`} fill="none" stroke={th.accent} strokeWidth="2" />
          <path d={`M265 278 Q${269 - wob} 262 263 248`} fill="none" stroke={th.accent} strokeWidth="1.8" />
          {/* Calm seated figure smiling under shelter */}
          <circle cx="158" cy="238" r="22" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <path d="M150 238 Q154 242 158 238 M161 238 Q165 242 169 238" fill="none" stroke={th.dark} strokeWidth="2" />
          <line x1="158" y1="260" x2="158" y2="304" stroke={th.paperInk} strokeWidth="2.8" />
        </g>
      ) : motif === "sunk-ledger" ? (
        <g>
          {/* Sunk Cost Fallacy (Thaler & Arkes): Pier figure gripping iron chain of a submerged chest while a fresh boat waits */}
          {/* Waterline & dark depth strata */}
          <rect x="48" y="226" width="424" height="148" rx="6" fill="rgba(18,24,34,0.44)" />
          <path d={`M48 ${226 + wob * 0.5} Q154 218 260 ${226 - wob * 0.5} T472 226`} fill="none" stroke={th.accent} strokeWidth="2.2" />
          <line x1="72" y1="268" x2="292" y2="268" stroke={th.line} strokeWidth="1.2" strokeDasharray="6 5" />
          <line x1="88" y1="312" x2="274" y2="312" stroke={th.line} strokeWidth="1.2" strokeDasharray="4 6" />
          {/* Wooden pier on left-center + solitary figure leaning down gripping chain */}
          <rect x="54" y="196" width="194" height="14" fill={th.dark} stroke={th.paperInk} strokeWidth="2.2" />
          <line x1="84" y1="210" x2="84" y2="366" stroke={th.mutedInk} strokeWidth="4" />
          <line x1="214" y1="210" x2="214" y2="366" stroke={th.mutedInk} strokeWidth="4" />
          <circle cx="176" cy={138 + wob * 0.5} r="20" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="176" y1="158" x2="170" y2="196" stroke={th.paperInk} strokeWidth="2.8" />
          <path d="M174 168 L194 192 M174 168 L156 184" stroke={th.paperInk} strokeWidth="2.3" fill="none" />
          {/* Heavy iron chain descending underwater to sunken time-chest */}
          {Array.from({ length: 7 }).map((_, idx) => (
            <ellipse
              key={idx}
              cx={194 - idx * 3}
              cy={202 + idx * 18}
              rx="4.5"
              ry="8"
              fill="none"
              stroke={th.accent}
              strokeWidth="2.1"
            />
          ))}
          <rect x="132" y="318" width="88" height="48" rx="4" fill={th.dark} stroke={th.paperInk} strokeWidth="2.4" />
          <line x1="132" y1="336" x2="220" y2="336" stroke={th.accent} strokeWidth="2" />
          <circle cx="176" cy="336" r="5" fill={th.accent} />
          {/* Contrast on right: Light wooden skiff + sail waiting at surface toward warm horizon */}
          <circle cx="404" cy="96" r="24" fill="rgba(228,190,136,0.24)" />
          <circle cx="404" cy="96" r="13" fill={th.accent} opacity="0.86" />
          <path d="M324 222 L438 222 L418 242 L344 242 Z" fill={th.dark} stroke={th.paperInk} strokeWidth="2.2" />
          <line x1="382" y1="132" x2="382" y2="222" stroke={th.paperInk} strokeWidth="2.2" />
          <path d="M384 136 L432 206 L384 206 Z" fill="rgba(236,228,212,0.18)" stroke={th.paperInk} strokeWidth="2" />
        </g>
      ) : motif === "escalation-anchor" ? (
        <g>
          {/* Escalation of Commitment (Barry Staw): Stepping deeper down notched sunken stairs despite sunlit exit at top */}
          {/* Sunlit open doorway at top-left ground level */}
          <rect x="66" y="54" width="64" height="106" fill="rgba(228,190,136,0.22)" stroke={th.accent} strokeWidth="2.4" />
          <polygon points="130,160 218,184 218,144 130,54" fill="rgba(228,190,136,0.10)" />
          <line x1="48" y1="160" x2="156" y2="160" stroke={th.paperInk} strokeWidth="2.6" />
          {/* 7 descending stone steps carved deeper into dark pit */}
          {Array.from({ length: 7 }).map((_, sIdx) => {
            const sx = 142 + sIdx * 42;
            const sy = 160 + sIdx * 28;
            return (
              <g key={sIdx}>
                <rect x={sx} y={sy} width="46" height={374 - sy} fill={th.dark} stroke={th.paperInk} strokeWidth="2" />
                <line x1={sx + 12} y1={sy + 14} x2={sx + 32} y2={sy + 14} stroke={th.line} strokeWidth="1.5" />
              </g>
            );
          })}
          {/* Solitary figure on step 5 still descending toward unlit broken lantern at bottom */}
          <circle cx="328" cy={224 + wob * 0.5} r="19" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="328" y1="243" x2="332" y2="274" stroke={th.paperInk} strokeWidth="2.8" />
          <path d="M332 274 L348 298 M332 274 L314 294" stroke={th.paperInk} strokeWidth="2.3" fill="none" />
          <path d="M330 252 L352 262 M330 252 L310 260" stroke={th.paperInk} strokeWidth="2.1" fill="none" />
          {/* Unlit cracked lantern sitting cold on lowest step */}
          <rect x="404" y="302" width="22" height="26" rx="3" fill="none" stroke={th.mutedInk} strokeWidth="2" />
          <line x1="408" y1="308" x2="422" y2="322" stroke={th.accent} strokeWidth="1.6" />
        </g>
      ) : motif === "open-departure" ? (
        <g>
          {/* Prospective Agency & Open Departure: Old ticket left on bench; dead-end track vs curving open horizon track */}
          {/* Diverging railway tracks: left branch hits mossy stone wall, right branch curves gracefully toward warm sun */}
          <rect x="68" y="108" width="114" height="58" rx="3" fill={th.dark} stroke={th.mutedInk} strokeWidth="2.2" />
          <line x1="84" y1="126" x2="162" y2="126" stroke={th.line} strokeWidth="1.5" />
          <path d="M214 364 L132 166 M246 364 L158 166" fill="none" stroke={th.mutedInk} strokeWidth="2.2" strokeDasharray="6 4" />
          {/* Right open curving railway toward glowing sunrise & rising birds */}
          <circle cx="408" cy="96" r="32" fill="rgba(228,190,136,0.22)" />
          <circle cx="408" cy="96" r="16" fill={th.accent} opacity="0.9" />
          <path d="M226 364 Q276 238 388 142" fill="none" stroke={th.paperInk} strokeWidth="2.8" />
          <path d="M262 364 Q308 248 418 152" fill="none" stroke={th.paperInk} strokeWidth="2.8" />
          {Array.from({ length: 8 }).map((_, tIdx) => {
            const uT = tIdx / 7;
            const tx = 232 + uT * 152;
            const ty = 348 - uT * 188;
            return <line key={tIdx} x1={tx - 16} y1={ty} x2={tx + 22} y2={ty + 8} stroke={th.accent} strokeWidth="2" />;
          })}
          <path d={`M346 ${84 + wob} Q354 76 362 84 Q370 76 378 84`} fill="none" stroke={th.paperInk} strokeWidth="1.8" />
          <path d={`M382 ${64 - wob} Q388 58 394 64 Q400 58 406 64`} fill="none" stroke={th.paperInk} strokeWidth="1.6" />
          {/* Foreground station wooden bench with old notched paper ticket resting peacefully */}
          <rect x="64" y="294" width="136" height="14" rx="2" fill={th.dark} stroke={th.paperInk} strokeWidth="2.2" />
          <line x1="82" y1="308" x2="82" y2="352" stroke={th.paperInk} strokeWidth="2.6" />
          <line x1="182" y1="308" x2="182" y2="352" stroke={th.paperInk} strokeWidth="2.6" />
          <rect x="114" y="276" width="42" height="18" rx="2" transform="rotate(-8 135 285)" fill={th.accent} stroke={th.dark} strokeWidth="1.8" />
        </g>
      ) : motif === "safe-harbor-cage" ? (
        <g>
          {/* Inaction Regret (Gilovich & Medvec): Unscratched boat chained inside iron harbor cage vs open starry sea */}
          {/* Open rolling ocean & crescent moon on right */}
          <circle cx="418" cy="84" r="18" fill={th.accent} opacity="0.88" />
          <circle cx="426" cy="79" r="15" fill={th.base} />
          <path d={`M276 ${258 + wob} Q334 242 388 258 T476 254`} fill="none" stroke={th.paperInk} strokeWidth="2.2" />
          <path d={`M288 ${292 - wob} Q346 278 402 292 T476 288`} fill="none" stroke={th.mutedInk} strokeWidth="1.8" />
          {/* Sheltered shallow basin & vertical iron breakwater bars caging the pristine boat */}
          <rect x="54" y="258" width="218" height="96" rx="4" fill="rgba(18,24,34,0.42)" stroke={th.line} strokeWidth="1.5" />
          <path d="M98 252 L212 252 L194 274 L116 274 Z" fill={th.dark} stroke={th.paperInk} strokeWidth="2.2" />
          <line x1="155" y1="162" x2="155" y2="252" stroke={th.paperInk} strokeWidth="2.2" />
          <path d="M157 168 L198 232 L157 232 Z" fill="rgba(236,228,212,0.16)" stroke={th.mutedInk} strokeWidth="1.8" />
          <circle cx="132" cy={214 + wob * 0.4} r="16" fill={th.paperInk} stroke={th.dark} strokeWidth="2.4" />
          <line x1="132" y1="230" x2="132" y2="252" stroke={th.paperInk} strokeWidth="2.4" />
          {/* Heavy iron harbor grate locking the cove */}
          {Array.from({ length: 6 }).map((_, bIdx) => (
            <line key={bIdx} x1={258 + bIdx * 6} y1="108" x2={258 + bIdx * 6} y2="354" stroke={bIdx === 0 ? th.accent : th.mutedInk} strokeWidth={bIdx === 0 ? "3" : "1.4"} />
          ))}
          <rect x="248" y="198" width="24" height="28" rx="3" fill={th.dark} stroke={th.accent} strokeWidth="2" />
        </g>
      ) : motif === "viaduct-train" ? (
        <g>
          {/* Counterfactual Thinking: Watching a glowing express train cross a distant stone viaduct from behind window mullions */}
          {/* Distant arched viaduct & glowing train cars */}
          <line x1="64" y1="224" x2="456" y2="224" stroke={th.mutedInk} strokeWidth="2.4" />
          {Array.from({ length: 6 }).map((_, aIdx) => (
            <path key={aIdx} d={`M${82 + aIdx * 62} 292 L${82 + aIdx * 62} 244 A22 22 0 0 1 ${126 + aIdx * 62} 244 L${126 + aIdx * 62} 292`} fill="none" stroke={th.line} strokeWidth="1.8" />
          ))}
          {[226, 286, 346].map((cx, cIdx) => (
            <g key={cIdx} transform={`translate(${cx + wob}, 198)`}>
              <rect x="0" y="0" width="52" height="22" rx="3" fill={th.dark} stroke={th.paperInk} strokeWidth="2" />
              <rect x="8" y="5" width="14" height="9" fill={th.accent} />
              <rect x="28" y="5" width="14" height="9" fill={th.accent} />
            </g>
          ))}
          {/* Foreground interior window frame & solitary watcher in silhouette */}
          <rect x="52" y="58" width="416" height="308" fill="none" stroke={th.paperInk} strokeWidth="3.2" />
          <line x1="260" y1="58" x2="260" y2="366" stroke={th.paperInk} strokeWidth="2.4" />
          <line x1="52" y1="182" x2="468" y2="182" stroke={th.paperInk} strokeWidth="2.2" />
          <circle cx="148" cy="278" r="24" fill={th.paperInk} stroke={th.dark} strokeWidth="2.8" />
          <line x1="148" y1="302" x2="148" y2="364" stroke={th.paperInk} strokeWidth="3" />
        </g>
      ) : motif === "unlived-compass" ? (
        <g>
          {/* Existential Courage: Open brass compass pointing past an unlatched gate toward rising horizon */}
          <circle cx="196" cy="216" r="96" fill={th.dark} stroke={th.paperInk} strokeWidth="2.8" />
          <circle cx="196" cy="216" r="84" fill="none" stroke={th.line} strokeWidth="1.4" strokeDasharray="4 4" />
          {Array.from({ length: 12 }).map((_, dIdx) => {
            const a = (dIdx / 12) * Math.PI * 2;
            return (
              <line
                key={dIdx}
                x1={196 + Math.cos(a) * 74}
                y1={216 + Math.sin(a) * 74}
                x2={196 + Math.cos(a) * 84}
                y2={216 + Math.sin(a) * 84}
                stroke={th.mutedInk}
                strokeWidth="1.8"
              />
            );
          })}
          <polygon points={`196,216 258,${172 + wob} 204,226`} fill={th.accent} />
          <polygon points="196,216 142,256 188,206" fill="none" stroke={th.mutedInk} strokeWidth="1.8" />
          <circle cx="196" cy="216" r="7" fill={th.paperInk} />
          {/* Open doorway & sunlit path on right */}
          <rect x="338" y="96" width="96" height="224" fill="rgba(228,190,136,0.18)" stroke={th.accent} strokeWidth="2.4" />
          <path d="M338 320 Q386 248 416 188" fill="none" stroke={th.paperInk} strokeWidth="2.4" />
          <circle cx="394" cy="136" r="15" fill={th.accent} />
        </g>
      ) : motif === "mental-entropy" ? (
        <g>
          {/* Externalized Mental Entropy: Tangled mind-scribble on left mirrored 1:1 by cluttered floor piles on right */}
          <line x1="260" y1="62" x2="260" y2="358" stroke={th.accent} strokeWidth="1.8" strokeDasharray="6 5" />
          {/* Left: Profile head filled with tangled ink loops */}
          <circle cx="148" cy="198" r="64" fill={th.dark} stroke={th.paperInk} strokeWidth="2.8" />
          <path
            d={`M114 182 C136 ${136 + wob}, 188 152, 168 196 C142 238, 108 212, 148 174 C188 144, 198 224, 136 232`}
            fill="none"
            stroke={th.accent}
            strokeWidth="2.2"
          />
          <line x1="148" y1="262" x2="148" y2="344" stroke={th.paperInk} strokeWidth="3" />
          {/* Right: Toppling stacks of books, papers & tilted cups mirroring the inner chaos */}
          <line x1="284" y1="336" x2="466" y2="336" stroke={th.paperInk} strokeWidth="2.6" />
          {Array.from({ length: 7 }).map((_, kIdx) => (
            <rect
              key={kIdx}
              x={306 + (kIdx % 2) * 58}
              y={312 - kIdx * 22}
              width="52"
              height="16"
              rx="2"
              transform={`rotate(${(kIdx % 3 - 1) * 9} ${332 + (kIdx % 2) * 58} ${320 - kIdx * 22})`}
              fill={th.dark}
              stroke={th.paperInk}
              strokeWidth="1.9"
            />
          ))}
          <rect x="424" y="308" width="22" height="26" rx="3" transform="rotate(18 435 321)" fill="none" stroke={th.accent} strokeWidth="2" />
        </g>
      ) : motif === "cognitive-load-desk" ? (
        <g>
          {/* Visual Cortex Competition (Princeton): Unfinished surrounding clutter firing attention arrows at tired brain */}
          <circle cx="260" cy={224 + wob * 0.4} r="26" fill={th.paperInk} stroke={th.dark} strokeWidth="2.8" />
          <line x1="248" y1="222" x2="256" y2="222" stroke={th.dark} strokeWidth="2.2" />
          <line x1="264" y1="222" x2="272" y2="222" stroke={th.dark} strokeWidth="2.2" />
          <line x1="260" y1="250" x2="260" y2="306" stroke={th.paperInk} strokeWidth="2.8" />
          <line x1="168" y1="306" x2="352" y2="306" stroke={th.paperInk} strokeWidth="2.8" />
          {/* 8 orbiting clutter icons with dotted attention vectors */}
          {Array.from({ length: 8 }).map((_, oIdx) => {
            const a = (oIdx / 8) * Math.PI * 2 - 0.3;
            const ox = 260 + Math.cos(a) * 148;
            const oy = 214 + Math.sin(a) * 118;
            return (
              <g key={oIdx}>
                <rect x={ox - 18} y={oy - 13} width="36" height="26" rx="3" fill={th.dark} stroke={th.mutedInk} strokeWidth="1.9" />
                <line
                  x1={ox - Math.cos(a) * 24}
                  y1={oy - Math.sin(a) * 20}
                  x2={260 + Math.cos(a) * 38}
                  y2={220 + Math.sin(a) * 34}
                  stroke={th.accent}
                  strokeWidth="1.6"
                  strokeDasharray="4 4"
                />
              </g>
            );
          })}
        </g>
      ) : motif === "cleared-corner" ? (
        <g>
          {/* Micro-Order Sanctuary: Open shutters, diagonal warm sunbeam, 3 neat books & steaming teapot */}
          <rect x="92" y="64" width="164" height="156" fill="rgba(228,190,136,0.18)" stroke={th.paperInk} strokeWidth="2.4" />
          <polygon points="92,64 256,64 428,298 184,298" fill="rgba(228,190,136,0.12)" />
          {/* Open wooden shutters flanking window */}
          <rect x="52" y="64" width="38" height="156" fill={th.dark} stroke={th.paperInk} strokeWidth="2" />
          <rect x="258" y="64" width="38" height="156" fill={th.dark} stroke={th.paperInk} strokeWidth="2" />
          {/* Clean calm desk surface + 3 aligned upright books + steaming teapot */}
          <line x1="76" y1="298" x2="452" y2="298" stroke={th.paperInk} strokeWidth="3" />
          <line x1="118" y1="298" x2="118" y2="364" stroke={th.paperInk} strokeWidth="2.8" />
          <line x1="412" y1="298" x2="412" y2="364" stroke={th.paperInk} strokeWidth="2.8" />
          {[154, 174, 194].map((bx, bIdx) => (
            <rect key={bIdx} x={bx} y={232 + bIdx * 6} width="16" height={66 - bIdx * 6} fill={th.dark} stroke={th.paperInk} strokeWidth="2" />
          ))}
          <ellipse cx="332" cy="278" rx="28" ry="20" fill={th.accent} stroke={th.dark} strokeWidth="2.2" />
          <path d={`M332 250 Q${326 + wob} 232 334 214`} fill="none" stroke={th.accent} strokeWidth="2.2" />
        </g>
      ) : motif === "midnight-cart" ? (
        <g>
          {/* Emotional Hunger: Hollow-chested figure pushing an overflowing convenience-store cart in night rain */}
          <rect x="64" y="64" width="168" height="36" rx="4" fill="rgba(228,190,136,0.22)" stroke={th.accent} strokeWidth="2.2" />
          <line x1="48" y1="348" x2="472" y2="348" stroke={th.paperInk} strokeWidth="2.6" />
          {/* Solitary figure with dashed hollow circle inside torso */}
          <circle cx="152" cy={186 + wob * 0.4} r="22" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="152" y1="208" x2="152" y2="298" stroke={th.paperInk} strokeWidth="2.8" />
          <circle cx="152" cy="248" r="15" fill={th.base} stroke={th.accent} strokeWidth="2" strokeDasharray="4 3" />
          <line x1="152" y1="232" x2="232" y2="242" stroke={th.paperInk} strokeWidth="2.4" />
          <path d="M152 298 L132 346 M152 298 L174 346" stroke={th.paperInk} strokeWidth="2.5" fill="none" />
          {/* Wire shopping cart piled high with random impulse boxes */}
          <polygon points="232,236 392,236 368,314 248,314" fill="rgba(20,24,32,0.45)" stroke={th.paperInk} strokeWidth="2.4" />
          <line x1="268" y1="236" x2="276" y2="314" stroke={th.line} strokeWidth="1.5" />
          <line x1="312" y1="236" x2="312" y2="314" stroke={th.line} strokeWidth="1.5" />
          <line x1="356" y1="236" x2="348" y2="314" stroke={th.line} strokeWidth="1.5" />
          <circle cx="264" cy="332" r="14" fill="none" stroke={th.paperInk} strokeWidth="2.4" />
          <circle cx="354" cy="332" r="14" fill="none" stroke={th.paperInk} strokeWidth="2.4" />
          {[0, 1, 2, 3, 4].map((pIdx) => (
            <rect
              key={pIdx}
              x={256 + pIdx * 22}
              y={196 - (pIdx % 2) * 18}
              width="28"
              height="38"
              rx="2"
              transform={`rotate(${(pIdx - 2) * 8} ${270 + pIdx * 22} 215)`}
              fill={pIdx % 2 === 0 ? th.accent : th.dark}
              stroke={th.paperInk}
              strokeWidth="1.8"
            />
          ))}
        </g>
      ) : motif === "scarcity-mirror" ? (
        <g>
          {/* Cracked Bottomless Vessel (Emotional Starvation) vs Whole Vessel (Inner Sufficiency) */}
          <line x1="260" y1="68" x2="260" y2="356" stroke={th.line} strokeWidth="1.6" strokeDasharray="5 5" />
          {/* Left: Cracked leaking goblet with drops pouring straight out the bottom */}
          <path d="M104 148 L196 148 L178 264 L122 264 Z" fill={th.dark} stroke={th.paperInk} strokeWidth="2.6" />
          <polyline points="152,164 140,198 158,224 144,264" fill="none" stroke={th.accent} strokeWidth="2.2" />
          <circle cx="146" cy={292 + wob * 2} r="4.5" fill={th.accent} />
          <circle cx="152" cy={322 + wob * 2} r="4" fill={th.accent} opacity="0.7" />
          {/* Right: Whole warm vessel holding steady golden tea */}
          <path d="M318 164 L414 164 L398 268 L334 268 Z" fill={th.dark} stroke={th.paperInk} strokeWidth="2.6" />
          <rect x="330" y="198" width="72" height="66" rx="4" fill="rgba(228,190,136,0.34)" />
          <line x1="328" y1="198" x2="404" y2="198" stroke={th.accent} strokeWidth="2.4" />
          <path d={`M366 150 Q${360 + wob} 130 368 112`} fill="none" stroke={th.accent} strokeWidth="2" />
        </g>
      ) : motif === "full-table-love" ? (
        <g>
          {/* Intentional Love from Inner Wholeness: Two calm whole figures sharing warm tea across a sunlit table */}
          <circle cx="260" cy="108" r="28" fill="rgba(228,190,136,0.22)" />
          <circle cx="260" cy="108" r="14" fill={th.accent} />
          <line x1="128" y1="278" x2="392" y2="278" stroke={th.paperInk} strokeWidth="3" />
          <line x1="168" y1="278" x2="168" y2="352" stroke={th.paperInk} strokeWidth="2.6" />
          <line x1="352" y1="278" x2="352" y2="352" stroke={th.paperInk} strokeWidth="2.6" />
          {/* Warm teapot & two cups in center */}
          <ellipse cx="260" cy="260" rx="22" ry="16" fill={th.accent} stroke={th.dark} strokeWidth="2" />
          <rect x="208" y="258" width="18" height="18" rx="2" fill={th.paperInk} stroke={th.dark} strokeWidth="1.8" />
          <rect x="294" y="258" width="18" height="18" rx="2" fill={th.paperInk} stroke={th.dark} strokeWidth="1.8" />
          {/* Two whole, peaceful seated companions facing each other */}
          <circle cx="144" cy="204" r="21" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="144" y1="225" x2="144" y2="278" stroke={th.paperInk} strokeWidth="2.8" />
          <circle cx="376" cy="204" r="21" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="376" y1="225" x2="376" y2="278" stroke={th.paperInk} strokeWidth="2.8" />
        </g>
      ) : motif === "choice-labyrinth" ? (
        <g>
          {/* Paradox of Choice (Barry Schwartz): Tiny frozen figure facing 7 radiating arched doorways */}
          {Array.from({ length: 7 }).map((_, dIdx) => {
            const dx = 64 + dIdx * 58;
            const dy = 96 + Math.abs(dIdx - 3) * 16;
            return (
              <g key={dIdx}>
                <path d={`M${dx} ${dy + 118} L${dx} ${dy + 22} A22 22 0 0 1 ${dx + 44} ${dy + 22} L${dx + 44} ${dy + 118} Z`} fill={th.dark} stroke={dIdx === 3 ? th.accent : th.paperInk} strokeWidth="2" />
                <line x1="260" y1="308" x2={dx + 22} y2={dy + 122} stroke={th.accent} strokeWidth="1.4" strokeDasharray="4 4" />
              </g>
            );
          })}
          <circle cx="260" cy={286 + wob * 0.4} r="20" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="260" y1="306" x2="260" y2="356" stroke={th.paperInk} strokeWidth="2.8" />
        </g>
      ) : motif === "opportunity-shadow" ? (
        <g>
          {/* Opportunity Cost Regret: Holding one warm cup while haunted by 4 dotted ghost vessels behind */}
          {[92, 168, 352, 424].map((gx, gIdx) => (
            <rect key={gIdx} x={gx - 18} y={136 + (gIdx % 2) * 28} width="36" height="52" rx="4" fill="none" stroke={th.mutedInk} strokeWidth="1.8" strokeDasharray="5 4" />
          ))}
          <line x1="112" y1="312" x2="408" y2="312" stroke={th.paperInk} strokeWidth="2.8" />
          <circle cx="260" cy="214" r="22" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="260" y1="236" x2="260" y2="312" stroke={th.paperInk} strokeWidth="2.8" />
          <rect x="246" y="282" width="28" height="30" rx="3" fill={th.accent} stroke={th.dark} strokeWidth="2" />
        </g>
      ) : motif === "chosen-garden" ? (
        <g>
          {/* Wholehearted Commitment: Closing surrounding shutters to tend one thriving sapling in a courtyard */}
          <rect x="138" y="88" width="244" height="252" rx="6" fill="rgba(20,24,32,0.34)" stroke={th.paperInk} strokeWidth="2.4" />
          <circle cx="322" cy="132" r="16" fill={th.accent} />
          <line x1="256" y1="312" x2="256" y2="206" stroke={th.paperInk} strokeWidth="3" />
          <ellipse cx="256" cy="186" rx="46" ry="32" fill={th.wash} stroke={th.accent} strokeWidth="2.2" />
          <circle cx="192" cy="248" r="18" fill={th.paperInk} stroke={th.dark} strokeWidth="2.4" />
          <line x1="192" y1="266" x2="192" y2="312" stroke={th.paperInk} strokeWidth="2.6" />
          <line x1="154" y1="312" x2="366" y2="312" stroke={th.paperInk} strokeWidth="2.4" />
        </g>
      ) : motif === "hollow-crown" ? (
        <g>
          {/* Impostor Phenomenon (Clance & Imes): Tall pedestal & oversized medal casting shadow over tiny anxious figure */}
          <rect x="172" y="236" width="176" height="122" fill={th.dark} stroke={th.paperInk} strokeWidth="2.6" />
          <line x1="154" y1="236" x2="366" y2="236" stroke={th.accent} strokeWidth="3" />
          <circle cx="260" cy={184 + wob * 0.4} r="18" fill={th.paperInk} stroke={th.dark} strokeWidth="2.5" />
          <line x1="260" y1="202" x2="260" y2="236" stroke={th.paperInk} strokeWidth="2.6" />
          {/* Oversized suspended laurel/crown frame above head */}
          <polygon points="212,118 232,84 260,106 288,84 308,118" fill="none" stroke={th.accent} strokeWidth="2.6" strokeDasharray="5 3" />
        </g>
      ) : motif === "attribution-trap" ? (
        <g>
          {/* Discounting Praise: Deflecting warm praise arrows with a shield labeled luck while magnifying one tiny crack */}
          <circle cx="276" cy="232" r="22" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="276" y1="254" x2="276" y2="336" stroke={th.paperInk} strokeWidth="2.8" />
          <path d="M216 168 Q194 232 216 296" fill="none" stroke={th.accent} strokeWidth="3.2" />
          {[148, 212, 274].map((ay, aIdx) => (
            <line key={aIdx} x1="78" y1={ay} x2="196" y2={ay + 12} stroke={th.paperInk} strokeWidth="2" strokeDasharray="6 4" />
          ))}
          <circle cx="378" cy="248" r="38" fill="none" stroke={th.accent} strokeWidth="2.4" />
          <polyline points="368,236 382,248 372,262" fill="none" stroke={th.paperInk} strokeWidth="2.2" />
        </g>
      ) : motif === "honest-craftsman" ? (
        <g>
          {/* Owning Imperfect Mastery: Solid brick-by-brick workbench built by one's own steady hands */}
          {Array.from({ length: 4 }).map((_, rIdx) =>
            Array.from({ length: 4 - (rIdx % 2) }).map((__, cIdx) => (
              <rect
                key={`${rIdx}-${cIdx}`}
                x={132 + cIdx * 64 + (rIdx % 2) * 32}
                y={316 - rIdx * 28}
                width="58"
                height="24"
                fill={th.dark}
                stroke={th.paperInk}
                strokeWidth="2"
              />
            ))
          )}
          <circle cx="260" cy="154" r="21" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="260" y1="175" x2="260" y2="232" stroke={th.paperInk} strokeWidth="2.8" />
          <rect x="284" y="198" width="44" height="20" fill={th.accent} stroke={th.dark} strokeWidth="2" />
        </g>
      ) : motif === "midnight-tribunal" ? (
        <g>
          {/* Self-Surveillance: One tired figure on stage judged by 3 elevated judge desks bearing the SAME face */}
          {[116, 260, 404].map((jx, jIdx) => (
            <g key={jIdx}>
              <rect x={jx - 42} y="122" width="84" height="48" fill={th.dark} stroke={th.paperInk} strokeWidth="2.2" />
              <circle cx={jx} cy="96" r="16" fill="none" stroke={th.mutedInk} strokeWidth="2" />
              <line x1={jx} y1="170" x2="260" y2="278" stroke={th.accent} strokeWidth="1.5" strokeDasharray="5 5" />
            </g>
          ))}
          <circle cx="260" cy={298 + wob * 0.4} r="21" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="260" y1="319" x2="260" y2="364" stroke={th.paperInk} strokeWidth="2.8" />
        </g>
      ) : motif === "replay-projector" ? (
        <g>
          {/* Post-Event Rumination Loop: Film-reel loops spinning above a 2 AM bed */}
          <rect x="84" y="294" width="216" height="42" rx="4" fill={th.dark} stroke={th.paperInk} strokeWidth="2.4" />
          <circle cx="128" cy="274" r="18" fill={th.paperInk} stroke={th.dark} strokeWidth="2.4" />
          <circle cx="224" cy="146" r="46" fill="none" stroke={th.accent} strokeWidth="2.4" />
          <circle cx="348" cy="146" r="46" fill="none" stroke={th.accent} strokeWidth="2.4" />
          <line x1="224" y1="100" x2="348" y2="100" stroke={th.paperInk} strokeWidth="2.2" />
          <line x1="224" y1="192" x2="348" y2="192" stroke={th.paperInk} strokeWidth="2.2" />
        </g>
      ) : motif === "kind-witness" ? (
        <g>
          {/* Compassionate Self-Distancing: Stepping off the harsh stage to sit peacefully beside oneself on a park bench */}
          <line x1="92" y1="308" x2="428" y2="308" stroke={th.paperInk} strokeWidth="3" />
          <circle cx="212" cy="236" r="20" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="212" y1="256" x2="212" y2="308" stroke={th.paperInk} strokeWidth="2.8" />
          <circle cx="298" cy="236" r="20" fill="none" stroke={th.accent} strokeWidth="2.4" />
          <line x1="298" y1="256" x2="298" y2="308" stroke={th.accent} strokeWidth="2.4" />
          <circle cx="388" cy="106" r="18" fill={th.accent} opacity="0.85" />
        </g>
      ) : motif === "distant-bird-cage" ? (
        <g>
          {/* Conformity Threat: Admiring a distant flying bird while locking a cage latch nearby */}
          <path d={`M364 ${96 + wob} Q382 78 398 96 Q414 78 432 96`} fill="none" stroke={th.accent} strokeWidth="2.4" />
          <path d="M112 328 L112 176 A68 68 0 0 1 248 176 L248 328 Z" fill="rgba(20,24,32,0.36)" stroke={th.paperInk} strokeWidth="2.6" />
          {[146, 180, 214].map((bx, bIdx) => (
            <line key={bIdx} x1={bx} y1="122" x2={bx} y2="328" stroke={th.mutedInk} strokeWidth="1.8" />
          ))}
          <rect x="238" y="232" width="22" height="26" rx="3" fill={th.accent} stroke={th.dark} strokeWidth="2" />
        </g>
      ) : motif === "mold-table" ? (
        <g>
          {/* Norm Enforcement: Four uniform square silhouettes around a table staring at one empty chair beside an open door */}
          <rect x="108" y="246" width="212" height="18" fill={th.dark} stroke={th.paperInk} strokeWidth="2.2" />
          {[132, 184, 236, 288].map((sx, sIdx) => (
            <rect key={sIdx} x={sx - 14} y="196" width="28" height="46" fill={th.paperInk} stroke={th.dark} strokeWidth="2" />
          ))}
          <rect x="372" y="108" width="76" height="212" fill="rgba(228,190,136,0.22)" stroke={th.accent} strokeWidth="2.4" />
        </g>
      ) : motif === "two-paths-blessing" ? (
        <g>
          {/* Respecting Autonomy: Two distinct roads diverging cleanly under the same warm sky without fences */}
          <circle cx="260" cy="92" r="22" fill={th.accent} opacity="0.88" />
          <path d="M260 358 Q232 248 124 168" fill="none" stroke={th.paperInk} strokeWidth="3" />
          <path d="M260 358 Q288 248 396 168" fill="none" stroke={th.accent} strokeWidth="3" />
          <circle cx="146" cy="154" r="15" fill={th.paperInk} stroke={th.dark} strokeWidth="2.2" />
          <circle cx="374" cy="154" r="15" fill={th.paperInk} stroke={th.dark} strokeWidth="2.2" />
        </g>
      ) : motif === "patched-coat" ? (
        <g>
          {/* Self-Abandonment: Coat stitched repeatedly over the same jagged tear while cold wind arrows blow through */}
          <path d="M168 104 L352 104 L382 332 L138 332 Z" fill={th.dark} stroke={th.paperInk} strokeWidth="2.6" />
          <polyline points="248,136 272,178 242,222 274,268 252,308" fill="none" stroke={th.accent} strokeWidth="2.6" />
          {[156, 198, 242, 286].map((sy, sIdx) => (
            <line key={sIdx} x1="232" y1={sy} x2="286" y2={sy - 6} stroke={th.paperInk} strokeWidth="2" />
          ))}
        </g>
      ) : motif === "intermittent-thorn" ? (
        <g>
          {/* Betrayal Blindness: Hands gripping a thorny stem tightly waiting for one faded petal */}
          <path d="M260 356 Q248 232 264 118" fill="none" stroke={th.paperInk} strokeWidth="3.2" />
          {[168, 208, 248, 288, 322].map((ty, tIdx) => (
            <polygon
              key={tIdx}
              points={tIdx % 2 === 0 ? `258,${ty} 234,${ty - 10} 258,${ty - 18}` : `262,${ty} 286,${ty - 10} 262,${ty - 18}`}
              fill={th.accent}
            />
          ))}
          <ellipse cx="266" cy="106" rx="22" ry="14" fill="none" stroke={th.mutedInk} strokeWidth="2" strokeDasharray="4 3" />
        </g>
      ) : motif === "warm-boundary-door" ? (
        <g>
          {/* Dignified Boundaries: Solid closed oak door keeping storm wind outside while a warm hearth lamp glows within */}
          <line x1="256" y1="68" x2="256" y2="356" stroke={th.paperInk} strokeWidth="4" />
          {Array.from({ length: 6 }).map((_, wIdx) => (
            <line key={wIdx} x1="68" y1={112 + wIdx * 36} x2="224" y2={132 + wIdx * 36} stroke={th.mutedInk} strokeWidth="1.8" />
          ))}
          <circle cx="348" cy={186 + wob * 0.5} r="28" fill="rgba(228,190,136,0.24)" />
          <rect x="336" y="172" width="24" height="32" rx="4" fill={th.accent} stroke={th.dark} strokeWidth="2" />
          <circle cx="348" cy="274" r="19" fill={th.paperInk} stroke={th.dark} strokeWidth="2.4" />
          <line x1="348" y1="293" x2="348" y2="348" stroke={th.paperInk} strokeWidth="2.6" />
        </g>
      ) : motif === "ripple-lantern" ? (
        <g>
          {/* Upgraded Engine v3.0 Animated Prosocial Ripple Effect: Central giver passing a warm flame across 3 human degrees */}
          {[0, 1, 2].map((wIdx) => {
            const rp = ((t * 0.36 + wIdx * 0.33) % 1);
            return (
              <ellipse
                key={`wave-${wIdx}`}
                cx="260"
                cy="318"
                rx={42 + rp * 184}
                ry={12 + rp * 44}
                fill="none"
                stroke={th.accent}
                strokeWidth={2.2 - rp * 1.4}
                opacity={(1 - rp) * 0.72}
              />
            );
          })}
          {/* Curved social-network bridges connecting Degree 1 -> Degree 2 -> Degree 3 figures */}
          {[
            { x: 142, y: 176, litAt: 0.25 },
            { x: 378, y: 176, litAt: 0.35 },
            { x: 92, y: 292, litAt: 0.58 },
            { x: 428, y: 292, litAt: 0.68 },
          ].map((node, nIdx) => {
            const lit = Math.max(0, Math.min(1, (prog - node.litAt) / 0.22));
            return (
              <g key={`deg-${nIdx}`}>
                <path
                  d={`M260 256 Q${(260 + node.x) / 2} ${Math.min(256, node.y) - 28} ${node.x} ${node.y + 18}`}
                  fill="none"
                  stroke={lit > 0.1 ? th.accent : th.line}
                  strokeWidth={1.6 + lit * 0.8}
                  strokeDasharray="6 4"
                />
                {/* Traveling spark packet along bridge */}
                <circle
                  cx={260 + (node.x - 260) * Math.min(1, prog * 1.25)}
                  cy={256 + (node.y - 246) * Math.min(1, prog * 1.25) - Math.sin(Math.min(1, prog * 1.25) * Math.PI) * 18}
                  r="4.5"
                  fill={th.accent}
                  opacity={prog > 0.05 && lit < 0.98 ? 0.95 : 0}
                />
                {lit > 0.05 ? <circle cx={node.x} cy={node.y - 2} r={22 + pulse * 5} fill="rgba(228,190,136,0.22)" opacity={lit} /> : null}
                <circle cx={node.x} cy={node.y - 8} r="16" fill={th.paperInk} stroke={th.dark} strokeWidth="2.4" />
                <path
                  d={lit > 0.4 ? `M${node.x - 5} ${node.y - 5} Q${node.x} ${node.y} ${node.x + 5} ${node.y - 5}` : `M${node.x - 5} ${node.y - 4} L${node.x + 5} ${node.y - 4}`}
                  fill="none"
                  stroke={th.dark}
                  strokeWidth="1.8"
                />
                <line x1={node.x} y1={node.y + 8} x2={node.x} y2={node.y + 46} stroke={th.paperInk} strokeWidth="2.5" />
                <rect x={node.x - 7} y={node.y + 16} width="14" height="18" rx="3" fill={lit > 0.2 ? th.accent : th.dark} stroke={th.paperInk} strokeWidth="1.6" />
              </g>
            );
          })}
          {/* Central human figure holding the first warm paper lantern */}
          <circle cx="260" cy={248 + wob * 0.4} r={34 + pulse * 6} fill="rgba(228,190,136,0.26)" />
          <circle cx="260" cy={208 + wob * 0.4} r="22" fill={th.paperInk} stroke={th.dark} strokeWidth="2.8" />
          <path d={`M253 ${212 + wob * 0.4} Q260 ${218 + wob * 0.4} 267 ${212 + wob * 0.4}`} fill="none" stroke={th.dark} strokeWidth="2.2" />
          <line x1="260" y1={230 + wob * 0.4} x2="260" y2="314" stroke={th.paperInk} strokeWidth="3" />
          <path d="M260 248 L244 264 M260 248 L276 264" stroke={th.paperInk} strokeWidth="2.4" fill="none" />
          <rect x="249" y={256 + wob * 0.5} width="22" height="28" rx="5" fill={th.accent} stroke={th.dark} strokeWidth="2.2" />
        </g>
      ) : motif === "invisible-burden" ? (
        <g>
          {/* Hidden Struggles: Ordinary calm commuter silhouette carrying an unseen heavy stone outline inside an umbrella */}
          <path d="M148 184 A112 86 0 0 1 372 184 Z" fill={th.dark} stroke={th.paperInk} strokeWidth="2.6" />
          <line x1="260" y1="184" x2="260" y2="278" stroke={th.paperInk} strokeWidth="2.4" />
          <circle cx="260" cy="242" r="20" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="260" y1="262" x2="260" y2="352" stroke={th.paperInk} strokeWidth="2.8" />
          <ellipse cx="260" cy="148" rx="48" ry="26" fill="none" stroke={th.accent} strokeWidth="2" strokeDasharray="5 4" />
        </g>
      ) : motif === "shared-umbrella-arc" ? (
        <g>
          {/* Quiet Human Solidarity: A tilted umbrella sheltering a weary stranger in slanting rain */}
          {Array.from({ length: 10 }).map((_, rIdx) => (
            <line key={rIdx} x1={74 + rIdx * 38} y1="68" x2={56 + rIdx * 38} y2="124" stroke={th.line} strokeWidth="1.5" />
          ))}
          <path d="M132 192 A128 88 0 0 1 388 192 Z" fill={th.dark} stroke={th.accent} strokeWidth="2.8" />
          <circle cx="218" cy="252" r="20" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="218" y1="272" x2="218" y2="348" stroke={th.paperInk} strokeWidth="2.8" />
          <circle cx="302" cy="256" r="20" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="302" y1="276" x2="302" y2="348" stroke={th.paperInk} strokeWidth="2.8" />
        </g>
      ) : motif === "vinyl-window" ? (
        <g>
          {/* Capacity to Be Alone (Donald Winnicott): Spinning vinyl turntable & dry-branch vase beside an evening window */}
          <rect x="86" y="256" width="198" height="28" rx="3" fill={th.dark} stroke={th.paperInk} strokeWidth="2.4" />
          <ellipse cx="184" cy="252" rx="64" ry="14" fill={th.accent} stroke={th.dark} strokeWidth="2" />
          <line x1="248" y1="234" x2="202" y2="250" stroke={th.paperInk} strokeWidth="2.4" />
          {/* Ceramic vase with graceful dry branches */}
          <path d="M352 246 L388 246 L396 316 L344 316 Z" fill={th.dark} stroke={th.paperInk} strokeWidth="2.4" />
          <path d="M370 246 Q352 178 326 132 M370 246 Q388 168 416 124" fill="none" stroke={th.paperInk} strokeWidth="2.2" />
          <line x1="64" y1="316" x2="456" y2="316" stroke={th.paperInk} strokeWidth="2.8" />
        </g>
      ) : motif === "anchored-crowd" ? (
        <g>
          {/* Self-Possession Amid Social Noise: Calm luminous central figure surrounded by swirling crowd silhouettes */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((cIdx) => {
            const a = (cIdx / 8) * Math.PI * 2;
            return (
              <circle
                key={cIdx}
                cx={260 + Math.cos(a) * 138}
                cy={216 + Math.sin(a) * 104}
                r="16"
                fill="none"
                stroke={th.mutedInk}
                strokeWidth="1.8"
                strokeDasharray="4 4"
              />
            );
          })}
          <circle cx="260" cy="216" r="68" fill={th.wash} stroke={th.accent} strokeWidth="2.2" />
          <circle cx="260" cy="196" r="22" fill={th.paperInk} stroke={th.dark} strokeWidth="2.8" />
          <line x1="260" y1="218" x2="260" y2="274" stroke={th.paperInk} strokeWidth="3" />
        </g>
      ) : motif === "hedgehog-armor-heart" ? (
        <g>
          {/* EP41 #1 — Defensive Cynicism & Vulnerability Armor: Spiked iron shell flexing outward while a fragile glowing heart pulses inside */}
          <ellipse cx="260" cy="354" rx="116" ry="16" fill="rgba(12,14,18,0.34)" />
          {/* Approaching outside arrows deflected by the bristling thorn plates */}
          {[
            { x0: 54, y0: 118, x1: 142, y1: 162 },
            { x0: 466, y0: 126, x1: 378, y1: 168 },
            { x0: 66, y0: 274, x1: 146, y1: 242 },
          ].map((ar, aIdx) => {
            const fly = (prog * 1.4 + aIdx * 0.28) % 1;
            const ax = ar.x0 + (ar.x1 - ar.x0) * fly;
            const ay = ar.y0 + (ar.y1 - ar.y0) * fly;
            return (
              <g key={aIdx} opacity={1 - fly * 0.5}>
                <line x1={ax - (ar.x1 - ar.x0) * 0.24} y1={ay - (ar.y1 - ar.y0) * 0.24} x2={ax} y2={ay} stroke={th.mutedInk} strokeWidth="2" />
                <circle cx={ax} cy={ay} r="3" fill={th.accent} />
              </g>
            );
          })}
          {/* Segmented dark iron thorn shell surrounding the figure, breathing & flexing quills */}
          {Array.from({ length: 18 }).map((_, qIdx) => {
            const a = -Math.PI * 0.92 + (qIdx / 17) * Math.PI * 1.84;
            const flex = 6 * Math.sin(t * 2.8 + qIdx * 0.45);
            const rIn = 104 + flex * 0.4;
            const rOut = 138 + (qIdx % 2) * 14 + flex;
            const xBaseL = 260 + Math.cos(a - 0.055) * rIn;
            const yBaseL = 216 + Math.sin(a - 0.055) * rIn;
            const xBaseR = 260 + Math.cos(a + 0.055) * rIn;
            const yBaseR = 216 + Math.sin(a + 0.055) * rIn;
            const xTip = 260 + Math.cos(a) * rOut;
            const yTip = 216 + Math.sin(a) * rOut;
            return (
              <polygon
                key={qIdx}
                points={`${xBaseL},${yBaseL} ${xTip},${yTip} ${xBaseR},${yBaseR}`}
                fill={th.dark}
                stroke={th.paperInk}
                strokeWidth="1.7"
              />
            );
          })}
          <circle cx="260" cy="216" r="104" fill="rgba(22,26,34,0.68)" stroke={th.paperInk} strokeWidth="2.8" />
          {/* Guarded stickman inside the thorn dome with crossed arms, cold brow — yet X-ray warm pulsing heart lantern in chest! */}
          <circle cx="260" cy={152 + wob * 0.4} r="24" fill={th.paperInk} stroke={th.dark} strokeWidth="2.8" />
          <line x1="248" y1={146 + wob * 0.4} x2="257" y2={150 + wob * 0.4} stroke={th.dark} strokeWidth="2.4" />
          <line x1="272" y1={145 + wob * 0.4} x2="263" y2={150 + wob * 0.4} stroke={th.dark} strokeWidth="2.4" />
          <path d={`M253 ${161 + wob * 0.4} L268 ${158 + wob * 0.4}`} stroke={th.dark} strokeWidth="2.2" />
          <line x1="260" y1="176" x2="260" y2="306" stroke={th.paperInk} strokeWidth="3" />
          <path d="M260 298 L242 346 M260 298 L278 346" stroke={th.paperInk} strokeWidth="2.8" fill="none" />
          {/* Pulsing warm golden heart-flame glowing softly inside chest */}
          <circle cx="260" cy="226" r={30 + pulse * 10} fill="rgba(232,188,120,0.32)" />
          <path
            d={`M260 ${242 + pulse * 2} C242 228, 238 208, 251 205 C257 204, 260 210, 260 214 C260 210, 263 204, 269 205 C282 208, 278 228, 260 ${242 + pulse * 2} Z`}
            fill={th.accent}
            stroke={th.dark}
            strokeWidth="2"
          />
        </g>
      ) : motif === "preemptive-rejection-shield" ? (
        <g>
          {/* EP41 #2 — Fearful-Avoidant Preemptive Push-Away: Pushing away a warm extended hand behind a spiked wall while crying unseen */}
          <line x1="56" y1="338" x2="464" y2="338" stroke={th.paperInk} strokeWidth="2.8" />
          {/* Left figure approaching gently offering a glowing warm flower/lantern */}
          <g transform={`translate(${prog * 18}, 0)`}>
            <circle cx="132" cy={206 + wob * 0.4} r="22" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
            <path d="M126 210 Q133 216 139 210" fill="none" stroke={th.dark} strokeWidth="2" />
            <line x1="132" y1="228" x2="132" y2="300" stroke={th.paperInk} strokeWidth="2.8" />
            <path d="M132 300 L116 338 M132 300 L148 338" stroke={th.paperInk} strokeWidth="2.6" fill="none" />
            <line x1="132" y1="244" x2="184" y2="236" stroke={th.paperInk} strokeWidth="2.6" />
            <circle cx="192" cy="232" r={16 + pulse * 4} fill="rgba(228,190,136,0.28)" />
            <circle cx="192" cy="232" r="8" fill={th.accent} stroke={th.dark} strokeWidth="1.8" />
          </g>
          {/* Heavy spiked iron barricade pushed forward between them */}
          <g transform={`translate(${-prog * 22}, 0)`}>
            <rect x="246" y="132" width="18" height="206" rx="3" fill={th.dark} stroke={th.paperInk} strokeWidth="2.4" />
            {[154, 190, 226, 262, 298].map((sy, sIdx) => (
              <polygon key={sIdx} points={`246,${sy - 9} 222,${sy} 246,${sy + 9}`} fill={th.accent} stroke={th.dark} strokeWidth="1.5" />
            ))}
            {/* Right guarded figure bracing hands against the back of the shield while a single tear drops unseen! */}
            <circle cx="348" cy={204 + wob * 0.4} r="23" fill={th.paperInk} stroke={th.dark} strokeWidth="2.8" />
            <line x1="338" y1={198 + wob * 0.4} x2="346" y2={202 + wob * 0.4} stroke={th.dark} strokeWidth="2" />
            <path d={`M340 ${214 + wob * 0.4} Q348 ${209 + wob * 0.4} 355 ${214 + wob * 0.4}`} fill="none" stroke={th.dark} strokeWidth="2" />
            {/* Falling hidden tear behind the shield */}
            <circle cx="335" cy={214 + ((t * 28) % 34)} r="3.5" fill="#DCEEFF" opacity={1 - ((t * 28) % 34) / 36} />
            <line x1="348" y1="227" x2="354" y2="300" stroke={th.paperInk} strokeWidth="2.8" />
            <path d="M354 300 L334 338 M354 300 L374 338" stroke={th.paperInk} strokeWidth="2.6" fill="none" />
            <path d="M348 242 L264 228 M348 254 L264 248" stroke={th.paperInk} strokeWidth="2.5" fill="none" />
          </g>
        </g>
      ) : motif === "midnight-unarmoring" ? (
        <g>
          {/* EP41 #3 — Midnight Unarmoring & Kintsugi Self-Compassion: Discarded thorn-shell halves on floor while mending a cracked keepsake */}
          <circle cx="404" cy="84" r="24" fill={th.accent} opacity="0.86" />
          <circle cx="414" cy="78" r="21" fill={th.base} />
          <line x1="52" y1="342" x2="468" y2="342" stroke={th.paperInk} strokeWidth="2.8" />
          {/* Two discarded open halves of the thorny armor shell resting harmlessly on the floor */}
          <path d="M74 342 A58 54 0 0 1 168 302 L152 342 Z" fill={th.dark} stroke={th.mutedInk} strokeWidth="2.2" />
          <path d="M446 342 A58 54 0 0 0 352 302 L368 342 Z" fill={th.dark} stroke={th.mutedInk} strokeWidth="2.2" />
          {/* Warm desk lamp casting soft golden cone onto workbench */}
          <line x1="322" y1="272" x2="322" y2="188" stroke={th.paperInk} strokeWidth="2.6" />
          <line x1="322" y1="188" x2="284" y2="174" stroke={th.paperInk} strokeWidth="2.6" />
          <polygon points="272,174 296,174 326,272 224,272" fill="rgba(232,192,126,0.20)" />
          <path d="M268 176 L300 176 L292 158 L276 158 Z" fill={th.accent} stroke={th.dark} strokeWidth="2" />
          <rect x="196" y="272" width="152" height="10" rx="2" fill={th.dark} stroke={th.paperInk} strokeWidth="2.2" />
          <line x1="212" y1="282" x2="212" y2="342" stroke={th.paperInk} strokeWidth="2.4" />
          <line x1="332" y1="282" x2="332" y2="342" stroke={th.paperInk} strokeWidth="2.4" />
          {/* Unarmored figure leaning tenderly over the lamp mending a golden-veined heart */}
          <circle cx="228" cy={196 + wob * 0.4} r="22" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <path d={`M222 ${202 + wob * 0.4} Q229 ${208 + wob * 0.4} 236 ${202 + wob * 0.4}`} fill="none" stroke={th.dark} strokeWidth="2" />
          <line x1="228" y1="218" x2="222" y2="292" stroke={th.paperInk} strokeWidth="2.8" />
          <path d="M226 234 L264 256" stroke={th.paperInk} strokeWidth="2.4" fill="none" />
          {/* Kintsugi heart glowing brighter as `prog` mends the seam */}
          <circle cx="274" cy="254" r={16 + prog * 12 + pulse * 4} fill="rgba(236,196,124,0.30)" />
          <circle cx="274" cy="256" r="13" fill={th.paperInk} stroke={th.accent} strokeWidth="2.4" />
          <polyline points="274,243 270,255 278,261 273,269" fill="none" stroke={th.accent} strokeWidth={1.6 + prog * 1.6} />
        </g>
      ) : motif === "diverging-dinner-shadows" ? (
        <g>
          {/* EP42 #1 — Quiet Quitting in Relationships: Two people sit calmly at dinner while their wall shadows pick up suitcases & walk away! */}
          <line x1="44" y1="344" x2="476" y2="344" stroke={th.paperInk} strokeWidth="2.8" />
          {/* Background wall shadows walking AWAY toward opposite edges carrying suitcases! */}
          {([-1, 1] as const).map((dir) => {
            const sx = 260 + dir * (78 + prog * 96);
            const step = Math.sin(t * 4.5 + dir) * 9;
            return (
              <g key={dir} opacity={0.44}>
                <circle cx={sx} cy="136" r="23" fill={th.dark} />
                <line x1={sx} y1="159" x2={sx} y2="254" stroke={th.dark} strokeWidth="7" strokeLinecap="round" />
                <line x1={sx} y1="254" x2={sx - step} y2="338" stroke={th.dark} strokeWidth="6" strokeLinecap="round" />
                <line x1={sx} y1="254" x2={sx + step} y2="338" stroke={th.dark} strokeWidth="6" strokeLinecap="round" />
                {/* Shadow arm carrying shadow suitcase */}
                <line x1={sx} y1="186" x2={sx + dir * 20} y2="246" stroke={th.dark} strokeWidth="5.5" strokeLinecap="round" />
                <rect x={sx + dir * 20 - 16} y="246" width="32" height="24" rx="3" fill={th.dark} />
              </g>
            );
          })}
          {/* Overhead dining pendant lamp */}
          <line x1="260" y1="44" x2="260" y2="108" stroke={th.paperInk} strokeWidth="2" />
          <path d="M234 126 L286 126 L274 106 L246 106 Z" fill={th.accent} stroke={th.dark} strokeWidth="2.2" />
          <circle cx="260" cy="134" r={22 + pulse * 4} fill="rgba(228,190,136,0.22)" />
          {/* Neat wooden dinner table + 2 untouched bowls */}
          <rect x="176" y="276" width="168" height="10" rx="2" fill={th.dark} stroke={th.paperInk} strokeWidth="2.4" />
          <line x1="194" y1="286" x2="194" y2="344" stroke={th.paperInk} strokeWidth="2.6" />
          <line x1="326" y1="286" x2="326" y2="344" stroke={th.paperInk} strokeWidth="2.6" />
          <path d="M208 268 A14 10 0 0 0 236 268 Z" fill={th.paperInk} stroke={th.dark} strokeWidth="1.8" />
          <path d="M284 268 A14 10 0 0 0 312 268 Z" fill={th.paperInk} stroke={th.dark} strokeWidth="1.8" />
          {/* Foreground couple seated completely still at the table with downcast numb faces */}
          <circle cx="152" cy={218 + wob * 0.3} r="21" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="157" y1={218 + wob * 0.3} x2="165" y2={218 + wob * 0.3} stroke={th.dark} strokeWidth="2" />
          <path d="M152 239 L152 296 L176 296 L176 344" fill="none" stroke={th.paperInk} strokeWidth="2.8" />
          <circle cx="368" cy={218 - wob * 0.3} r="21" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="355" y1={218 - wob * 0.3} x2="363" y2={218 - wob * 0.3} stroke={th.dark} strokeWidth="2" />
          <path d="M368 239 L368 296 L344 296 L344 344" fill="none" stroke={th.paperInk} strokeWidth="2.8" />
        </g>
      ) : motif === "invisible-glass-wall" ? (
        <g>
          {/* EP42 #2 — Emotional Detachment Barrier: Thick soundproof glass wall rising between two people on the same sofa */}
          <rect x="88" y="282" width="344" height="44" rx="8" fill={th.dark} stroke={th.paperInk} strokeWidth="2.4" />
          <line x1="108" y1="326" x2="108" y2="352" stroke={th.paperInk} strokeWidth="3" />
          <line x1="412" y1="326" x2="412" y2="352" stroke={th.paperInk} strokeWidth="3" />
          {/* Left partner speaking earnestly — sound arcs bounce off the invisible center glass & fall as droplets */}
          <circle cx="164" cy={208 + wob * 0.4} r="22" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <circle cx="172" cy={207 + wob * 0.4} r="2.6" fill={th.dark} />
          <line x1="164" y1="230" x2="164" y2="284" stroke={th.paperInk} strokeWidth="2.8" />
          <path d="M164 246 L212 236" stroke={th.paperInk} strokeWidth="2.4" />
          {[0, 1, 2].map((wIdx) => {
            const wp = ((t * 0.6 + wIdx * 0.33) % 1);
            const wx = 196 + wp * 52;
            return (
              <path
                key={wIdx}
                d={`M${wx} ${194 - wp * 8} Q${wx + 10} 208 ${wx} ${222 + wp * 8}`}
                fill="none"
                stroke={th.accent}
                strokeWidth="2.2"
                opacity={1 - wp * 0.75}
              />
            );
          })}
          {/* Rising soundproof glass wall dividing the sofa in half */}
          <rect
            x="252"
            y={74 + (1 - prog) * 120}
            width="16"
            height={278 - (1 - prog) * 120}
            rx="2"
            fill="rgba(210,228,246,0.22)"
            stroke={th.paperInk}
            strokeWidth="2.2"
          />
          <line x1="257" y1={96 + (1 - prog) * 120} x2="263" y2={142 + (1 - prog) * 120} stroke="#FFFFFF" strokeWidth="1.8" opacity="0.65" />
          {/* Right partner turned slightly away on the exact same sofa, checked out internally */}
          <circle cx="356" cy={208 - wob * 0.3} r="22" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="362" y1={208 - wob * 0.3} x2="370" y2={208 - wob * 0.3} stroke={th.dark} strokeWidth="2.2" />
          <line x1="356" y1="230" x2="362" y2="284" stroke={th.paperInk} strokeWidth="2.8" />
        </g>
      ) : motif === "packed-inner-suitcase" ? (
        <g>
          {/* EP42 #3 — Pre-Grieved Departure: Calm seated figure with a packed suitcase & open horizon door already inside their silhouette */}
          <line x1="56" y1="346" x2="464" y2="346" stroke={th.paperInk} strokeWidth="2.8" />
          {/* Large upper-torso & head silhouette framing an inner packed suitcase & receding footsteps */}
          <circle cx="226" cy="126" r="34" fill={th.paperInk} stroke={th.dark} strokeWidth="3" />
          <line x1="236" y1="126" x2="246" y2="126" stroke={th.dark} strokeWidth="2.4" />
          <path d="M162 346 L174 176 Q226 162 278 176 L290 346 Z" fill={th.dark} stroke={th.paperInk} strokeWidth="2.8" />
          {/* Packed vintage suitcase glowing inside the chest */}
          <rect x="192" y={224 + wob * 0.5} width="68" height="48" rx="5" fill={th.accent} stroke={th.dark} strokeWidth="2.4" />
          <path d={`M214 ${224 + wob * 0.5} L214 ${213 + wob * 0.5} L238 ${213 + wob * 0.5} L238 ${224 + wob * 0.5}`} fill="none" stroke={th.paperInk} strokeWidth="2.4" />
          <line x1="206" y1={224 + wob * 0.5} x2="206" y2={272 + wob * 0.5} stroke={th.dark} strokeWidth="2.2" />
          <line x1="246" y1={224 + wob * 0.5} x2="246" y2={272 + wob * 0.5} stroke={th.dark} strokeWidth="2.2" />
          {/* Dotted departing footsteps leading out to a distant open doorway on the right */}
          {[0, 1, 2, 3, 4].map((fIdx) => (
            <ellipse
              key={fIdx}
              cx={304 + fIdx * 24}
              cy={334 - fIdx * 10 + (fIdx % 2) * 6}
              rx="6"
              ry="3"
              fill={th.accent}
              opacity={prog > fIdx * 0.18 ? 0.88 : 0.15}
            />
          ))}
          <rect x="404" y="182" width="46" height="106" fill="rgba(236,198,132,0.28)" stroke={th.accent} strokeWidth="2.4" />
        </g>
      ) : motif === "storm-shelter-bond" ? (
        <g>
          {/* EP43 #1 — Shared-Adversity Bonding: Two figures leaning tightly together holding up one roof against howling storm rain */}
          {Array.from({ length: 14 }).map((_, rIdx) => {
            const fall = ((t * 1.4 + rIdx * 0.19) % 1);
            const rx = 64 + rIdx * 32 - fall * 28;
            const ry = 48 + fall * 110;
            return <line key={rIdx} x1={rx} y1={ry} x2={rx - 14} y2={ry + 32} stroke={th.line} strokeWidth="1.7" />;
          })}
          <line x1="56" y1="344" x2="464" y2="344" stroke={th.paperInk} strokeWidth="2.8" />
          {/* Pitched wooden shelter roof held aloft together against wind */}
          <g transform={`rotate(${Math.sin(t * 3.6) * 1.8} 260 172)`}>
            <path d="M126 196 L260 124 L394 196 L372 208 L260 148 L148 208 Z" fill={th.dark} stroke={th.accent} strokeWidth="2.6" />
          </g>
          {/* Warm glowing hearth-flame between their shoulders */}
          <circle cx="260" cy="252" r={36 + pulse * 8} fill="rgba(232,190,122,0.28)" />
          {/* Two figures leaning inward shoulder-to-shoulder bracing the roof */}
          <circle cx="228" cy={222 + wob * 0.4} r="20" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="228" y1="242" x2="212" y2="344" stroke={th.paperInk} strokeWidth="2.8" />
          <line x1="224" y1="254" x2="196" y2="188" stroke={th.paperInk} strokeWidth="2.6" />
          <circle cx="292" cy={222 - wob * 0.4} r="20" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="292" y1="242" x2="308" y2="344" stroke={th.paperInk} strokeWidth="2.8" />
          <line x1="296" y1="254" x2="324" y2="188" stroke={th.paperInk} strokeWidth="2.6" />
          <path d="M224 274 Q260 288 296 274" fill="none" stroke={th.accent} strokeWidth="2.6" />
        </g>
      ) : motif === "peacetime-drift-corridor" ? (
        <g>
          {/* EP43 #2 — Peacetime Intimacy Drift: Old shared bicycle left dusty in the middle while two figures drift apart in calm sun */}
          <line x1="46" y1="342" x2="474" y2="342" stroke={th.paperInk} strokeWidth="2.6" />
          {/* Perspective luxury hall columns */}
          {[96, 178, 342, 424].map((px, pIdx) => (
            <line key={pIdx} x1={px} y1="78" x2={px} y2="342" stroke={th.line} strokeWidth="2" />
          ))}
          {/* Dusty old shared spoked bicycle parked untouched at center */}
          <g opacity="0.62">
            <circle cx="232" cy="316" r="24" fill="none" stroke={th.mutedInk} strokeWidth="2.2" />
            <circle cx="292" cy="316" r="24" fill="none" stroke={th.mutedInk} strokeWidth="2.2" />
            <path d="M232 316 L256 286 L286 286 L262 316 Z M256 286 L248 274 M286 286 L292 316" fill="none" stroke={th.mutedInk} strokeWidth="2" />
          </g>
          {/* Two figures drifting slowly further apart toward left & right edges */}
          <g transform={`translate(${-prog * 44}, 0)`}>
            <circle cx="152" cy={218 + wob * 0.4} r="21" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
            <line x1="143" y1={218 + wob * 0.4} x2="150" y2={218 + wob * 0.4} stroke={th.dark} strokeWidth="2" />
            <line x1="152" y1="239" x2="152" y2="304" stroke={th.paperInk} strokeWidth="2.8" />
            <path d="M152 304 L138 342 M152 304 L166 342" stroke={th.paperInk} strokeWidth="2.5" fill="none" />
          </g>
          <g transform={`translate(${prog * 44}, 0)`}>
            <circle cx="368" cy={218 - wob * 0.4} r="21" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
            <line x1="370" y1={218 - wob * 0.4} x2="377" y2={218 - wob * 0.4} stroke={th.dark} strokeWidth="2" />
            <line x1="368" y1="239" x2="368" y2="304" stroke={th.paperInk} strokeWidth="2.8" />
            <path d="M368 304 L354 342 M368 304 L382 342" stroke={th.paperInk} strokeWidth="2.5" fill="none" />
          </g>
        </g>
      ) : motif === "relearning-gentle-fire" ? (
        <g>
          {/* EP43 #3 — Intentional Peacetime Intimacy: Tending a steady small hearth lamp together without needing a storm */}
          <line x1="56" y1="342" x2="464" y2="342" stroke={th.paperInk} strokeWidth="2.8" />
          <circle cx="260" cy="272" r={42 + pulse * 10} fill="rgba(232,190,122,0.28)" />
          {/* Warm small hearth brazier & rising golden embers */}
          <path d="M232 342 L242 308 L278 308 L288 342 Z" fill={th.dark} stroke={th.paperInk} strokeWidth="2.4" />
          <path
            d={`M260 ${256 - pulse * 8} C244 276, 242 298, 260 306 C278 298, 276 276, 260 ${256 - pulse * 8} Z`}
            fill={th.accent}
            stroke={th.dark}
            strokeWidth="2"
          />
          {[0, 1, 2].map((eIdx) => {
            const ep = ((t * 0.55 + eIdx * 0.33) % 1);
            return <circle key={eIdx} cx={252 + eIdx * 8 + Math.sin(ep * 6) * 5} cy={252 - ep * 64} r="3" fill={th.accent} opacity={1 - ep} />;
          })}
          {/* Two seated figures leaning in gently offering wood/warmth with connected hands */}
          <circle cx="168" cy={234 + wob * 0.4} r="21" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <path d={`M164 ${239 + wob * 0.4} Q171 ${245 + wob * 0.4} 177 ${239 + wob * 0.4}`} fill="none" stroke={th.dark} strokeWidth="2" />
          <path d="M168 255 L164 312 L192 342" fill="none" stroke={th.paperInk} strokeWidth="2.8" />
          <line x1="168" y1="272" x2="232" y2="282" stroke={th.paperInk} strokeWidth="2.5" />

          <circle cx="352" cy={234 - wob * 0.4} r="21" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <path d={`M343 ${239 - wob * 0.4} Q349 ${245 - wob * 0.4} 356 ${239 - wob * 0.4}`} fill="none" stroke={th.dark} strokeWidth="2" />
          <path d="M352 255 L356 312 L328 342" fill="none" stroke={th.paperInk} strokeWidth="2.8" />
          <line x1="352" y1="272" x2="288" y2="282" stroke={th.paperInk} strokeWidth="2.5" />
        </g>
      ) : motif === "passing-twilight-trains" ? (
        <g>
          {/* EP44 #1 — Ambiguous Loss (Pauline Boss): Two opposite commuter trains gliding past each other at dusk */}
          {/* Upper train moving LEFT */}
          <g transform={`translate(${54 - prog * 108}, 0)`}>
            <rect x="44" y="88" width="432" height="92" rx="10" fill={th.dark} stroke={th.paperInk} strokeWidth="2.6" />
            <line x1="48" y1="158" x2="472" y2="158" stroke={th.accent} strokeWidth="3" />
            {[74, 174, 274, 374].map((wx, wIdx) => (
              <g key={wIdx}>
                <rect x={wx} y="104" width="76" height="44" rx="4" fill={wIdx === 2 ? "rgba(236,196,126,0.42)" : "rgba(218,228,242,0.16)"} stroke={th.paperInk} strokeWidth="1.8" />
                {wIdx === 2 ? (
                  <g>
                    <circle cx={wx + 38} cy="124" r="11" fill={th.paperInk} stroke={th.dark} strokeWidth="2" />
                    <line x1={wx + 38} y1="135" x2={wx + 38} y2="148" stroke={th.paperInk} strokeWidth="2.4" />
                  </g>
                ) : null}
              </g>
            ))}
          </g>
          <line x1="28" y1="188" x2="492" y2="188" stroke={th.mutedInk} strokeWidth="2.2" />
          {/* Lower train moving RIGHT */}
          <g transform={`translate(${-54 + prog * 108}, 0)`}>
            <rect x="44" y="226" width="432" height="92" rx="10" fill={th.dark} stroke={th.paperInk} strokeWidth="2.6" />
            <line x1="48" y1="296" x2="472" y2="296" stroke={th.accent} strokeWidth="3" />
            {[74, 174, 274, 374].map((wx, wIdx) => (
              <g key={wIdx}>
                <rect x={wx} y="242" width="76" height="44" rx="4" fill={wIdx === 1 ? "rgba(236,196,126,0.42)" : "rgba(218,228,242,0.16)"} stroke={th.paperInk} strokeWidth="1.8" />
                {wIdx === 1 ? (
                  <g>
                    <circle cx={wx + 38} cy="262" r="11" fill={th.paperInk} stroke={th.dark} strokeWidth="2" />
                    <line x1={wx + 38} y1="273" x2={wx + 38} y2="286" stroke={th.paperInk} strokeWidth="2.4" />
                  </g>
                ) : null}
              </g>
            ))}
          </g>
          <line x1="28" y1="326" x2="492" y2="326" stroke={th.mutedInk} strokeWidth="2.2" />
          {/* Fleeting golden memory thread stretching & snapping softly between the two passing windows */}
          <line
            x1={312 + (54 - prog * 108)}
            y1="148"
            x2={212 + (-54 + prog * 108)}
            y2="242"
            stroke={th.accent}
            strokeWidth="2"
            strokeDasharray="5 5"
            opacity={1 - Math.abs(prog - 0.5) * 1.4}
          />
        </g>
      ) : motif === "unburied-contact-ghost" ? (
        <g>
          {/* EP44 #2 — Grief Without Funeral: An uncalled contact card drifting down into silent water beside an empty chair */}
          <line x1="48" y1="228" x2="472" y2="228" stroke={th.accent} strokeWidth="2.2" />
          {/* Above water: solitary wooden chair & unextinguished waiting candle on the pier */}
          <path d="M112 228 L112 146 M112 188 L158 188 L158 228" fill="none" stroke={th.paperInk} strokeWidth="2.8" />
          <rect x="184" y="202" width="12" height="26" fill={th.paperInk} stroke={th.dark} strokeWidth="1.8" />
          <circle cx="190" cy={194 + wob * 0.4} r={10 + pulse * 3} fill="rgba(232,190,122,0.34)" />
          <circle cx="190" cy={195 + wob * 0.4} r="4.5" fill={th.accent} />
          {/* Below water: contact name-card sinking slowly with rising air bubbles */}
          <g transform={`translate(308, ${256 + prog * 54}) rotate(${-6 + Math.sin(t * 2) * 4})`}>
            <rect x="-68" y="-24" width="136" height="48" rx="6" fill={th.dark} stroke={th.paperInk} strokeWidth="2.2" />
            <circle cx="-38" cy="0" r="12" fill="none" stroke={th.accent} strokeWidth="2" />
            <line x1="-14" y1="-6" x2="46" y2="-6" stroke={th.paperInk} strokeWidth="2.4" />
            <line x1="-14" y1="8" x2="26" y2="8" stroke={th.mutedInk} strokeWidth="1.8" />
          </g>
          {[0, 1, 2].map((bIdx) => {
            const bp = ((t * 0.48 + bIdx * 0.33) % 1);
            return <circle key={bIdx} cx={296 + bIdx * 14} cy={310 - bp * 76} r={3.5 - bp * 1.5} fill="none" stroke={th.paperInk} strokeWidth="1.4" opacity={1 - bp} />;
          })}
        </g>
      ) : motif === "paper-lantern-release" ? (
        <g>
          {/* EP44 #3 — Self-Authored Farewell Ceremony: Releasing a glowing sky lantern from a quiet pier into starry dusk */}
          {[
            [92, 74], [168, 56], [356, 66], [426, 98], [284, 48],
          ].map(([sx, sy], sIdx) => (
            <circle key={sIdx} cx={sx} cy={sy} r={1.8 + (sIdx % 2)} fill={th.paperInk} opacity={0.45 + 0.4 * Math.sin(t * 2.5 + sIdx)} />
          ))}
          <line x1="48" y1="326" x2="256" y2="326" stroke={th.paperInk} strokeWidth="3" />
          <line x1="96" y1="326" x2="96" y2="362" stroke={th.paperInk} strokeWidth="3" />
          <line x1="224" y1="326" x2="224" y2="362" stroke={th.paperInk} strokeWidth="3" />
          <line x1="256" y1="336" x2="472" y2="336" stroke={th.line} strokeWidth="1.8" strokeDasharray="8 5" />
          {/* Calm figure on wooden pier looking upward with released hands */}
          <circle cx="176" cy={218 + wob * 0.4} r="21" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <path d={`M173 ${222 + wob * 0.4} Q180 ${228 + wob * 0.4} 186 ${221 + wob * 0.4}`} fill="none" stroke={th.dark} strokeWidth="2" />
          <line x1="176" y1="239" x2="176" y2="294" stroke={th.paperInk} strokeWidth="2.8" />
          <path d="M176 294 L162 326 M176 294 L190 326" stroke={th.paperInk} strokeWidth="2.6" fill="none" />
          <path d="M176 250 L224 214 M176 256 L228 228" stroke={th.paperInk} strokeWidth="2.3" fill="none" />
          {/* Ascending warm paper sky-lantern + water reflection */}
          <g transform={`translate(${284 + prog * 54}, ${202 - prog * 96})`}>
            <circle cx="0" cy="0" r={34 + pulse * 6} fill="rgba(236,194,122,0.28)" />
            <path d="M-18 -20 L18 -20 L14 20 L-14 20 Z" fill={th.accent} stroke={th.dark} strokeWidth="2.2" />
            <circle cx="0" cy="12" r="4.5" fill="#FFF8E2" />
          </g>
          <ellipse cx={284 + prog * 54} cy="348" rx={18 - prog * 6} ry="4" fill={th.accent} opacity="0.35" />
        </g>
      ) : motif === "web-of-familiar-masks" ? (
        <g>
          {/* EP45 #1 — Consequence Web of Lifelong Acquaintances: Central figure wearing a heavy smiling mask tethered by 6 judgment strings */}
          {[0, 1, 2, 3, 4, 5].map((nIdx) => {
            const a = (nIdx / 6) * Math.PI * 2 - Math.PI / 6;
            const nx = 260 + Math.cos(a) * 164;
            const ny = 212 + Math.sin(a) * 124;
            return (
              <g key={nIdx}>
                <line x1="260" y1="204" x2={nx} y2={ny} stroke={th.line} strokeWidth="1.8" strokeDasharray="5 4" />
                <circle cx={nx} cy={ny} r="16" fill={th.dark} stroke={th.mutedInk} strokeWidth="2" />
                <circle cx={nx + (260 - nx) * 0.03} cy={ny} r="3" fill={th.accent} />
              </g>
            );
          })}
          {/* Central figure exhausted inside, holding a stiff smiling porcelain mask in front of their face */}
          <circle cx="246" cy={196 + wob * 0.4} r="23" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="238" y1={194 + wob * 0.4} x2="246" y2={198 + wob * 0.4} stroke={th.dark} strokeWidth="2" />
          <line x1="246" y1="219" x2="246" y2="304" stroke={th.paperInk} strokeWidth="2.8" />
          <path d="M246 304 L230 346 M246 304 L262 346" stroke={th.paperInk} strokeWidth="2.6" fill="none" />
          {/* Held smiling porcelain mask detached slightly forward */}
          <g transform={`translate(${14 + Math.sin(t * 2.2) * 4}, 0)`}>
            <line x1="232" y1="238" x2="274" y2="212" stroke={th.paperInk} strokeWidth="2.4" />
            <ellipse cx="282" cy="194" rx="18" ry="22" fill={th.accent} stroke={th.dark} strokeWidth="2.4" />
            <path d="M275 198 Q283 206 290 198" fill="none" stroke={th.dark} strokeWidth="2.2" />
          </g>
        </g>
      ) : motif === "parallel-night-train-seats" ? (
        <g>
          {/* EP45 #2 — Stranger-on-a-Train Phenomenon (Zick Rubin): Two strangers seated side-by-side by a rainy night window, masks lowered, dark knot unspooling safely */}
          <rect x="64" y="68" width="392" height="176" rx="10" fill={th.dark} stroke={th.paperInk} strokeWidth="2.8" />
          {/* Passing night streetlight blurs & rain streaks drifting across the train window */}
          {[0, 1, 2, 3].map((lIdx) => {
            const lx = 430 - (((t * 75 + lIdx * 96) % 350));
            return <circle key={lIdx} cx={lx} cy={126 + (lIdx % 2) * 28} r={10 + (lIdx % 2) * 5} fill="rgba(236,196,124,0.25)" />;
          })}
          {Array.from({ length: 8 }).map((_, rIdx) => (
            <line key={rIdx} x1={96 + rIdx * 44} y1="84" x2={82 + rIdx * 44} y2="128" stroke={th.line} strokeWidth="1.5" />
          ))}
          {/* Train bench & two strangers sitting parallel looking toward the rain while a tangled dark knot unspools into a calm golden thread */}
          <rect x="84" y="308" width="352" height="14" rx="3" fill={th.dark} stroke={th.paperInk} strokeWidth="2.4" />
          <circle cx="192" cy={226 + wob * 0.4} r="22" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <path d={`M186 ${231 + wob * 0.4} Q193 ${237 + wob * 0.4} 200 ${231 + wob * 0.4}`} fill="none" stroke={th.dark} strokeWidth="2" />
          <line x1="192" y1="248" x2="192" y2="308" stroke={th.paperInk} strokeWidth="2.8" />

          <circle cx="324" cy={226 - wob * 0.4} r="22" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <path d={`M317 ${231 - wob * 0.4} Q324 ${236 - wob * 0.4} 331 ${231 - wob * 0.4}`} fill="none" stroke={th.dark} strokeWidth="2" />
          <line x1="324" y1="248" x2="324" y2="308" stroke={th.paperInk} strokeWidth="2.8" />
          {/* Unspooling confession thread between them */}
          <path
            d={`M206 264 C224 238, 232 288, 252 260 C272 236, 286 262, ${260 + prog * 54} 254`}
            fill="none"
            stroke={th.accent}
            strokeWidth="2.4"
          />
        </g>
      ) : motif === "steaming-noodle-confession" ? (
        <g>
          {/* EP45 #3 — Ephemeral Sanctuary: Under a midnight rain canopy & warm bulb, heavy chest stones dissolve into rising noodle steam */}
          <path d="M58 112 L462 112 L434 78 L86 78 Z" fill={th.dark} stroke={th.paperInk} strokeWidth="2.4" />
          <line x1="260" y1="112" x2="260" y2="146" stroke={th.paperInk} strokeWidth="2" />
          <circle cx="260" cy="156" r={24 + pulse * 5} fill="rgba(236,196,124,0.28)" />
          <circle cx="260" cy="156" r="8" fill={th.accent} stroke={th.dark} strokeWidth="1.8" />
          <line x1="56" y1="346" x2="464" y2="346" stroke={th.paperInk} strokeWidth="2.8" />
          {/* Folding street table + two steaming bowls */}
          <rect x="184" y="278" width="152" height="9" rx="2" fill={th.dark} stroke={th.paperInk} strokeWidth="2.2" />
          <line x1="202" y1="287" x2="192" y2="346" stroke={th.paperInk} strokeWidth="2.4" />
          <line x1="318" y1="287" x2="328" y2="346" stroke={th.paperInk} strokeWidth="2.4" />
          <path d="M214 268 A16 11 0 0 0 246 268 Z" fill={th.accent} stroke={th.dark} strokeWidth="1.8" />
          <path d="M274 268 A16 11 0 0 0 306 268 Z" fill={th.accent} stroke={th.dark} strokeWidth="1.8" />
          {/* Rising steam plumes carrying heavy dark stones up & dissolving them */}
          {[0, 1, 2].map((sIdx) => {
            const sp = ((t * 0.45 + sIdx * 0.33) % 1);
            const sy = 256 - sp * 92;
            const sx = 232 + sIdx * 26 + Math.sin(sp * 6 + sIdx) * 10;
            return (
              <g key={sIdx} opacity={1 - sp * 0.85}>
                <path d={`M${sx} ${sy + 18} Q${sx - 8} ${sy + 8} ${sx + 4} ${sy}`} fill="none" stroke={th.paperInk} strokeWidth="1.8" />
                <rect x={sx - 5 * (1 - sp)} y={sy - 5 * (1 - sp)} width={10 * (1 - sp)} height={8 * (1 - sp)} rx="2" fill={th.accent} />
              </g>
            );
          })}
          {/* Two strangers seated on low plastic stools sharing quiet warmth */}
          <circle cx="148" cy={218 + wob * 0.4} r="21" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <path d={`M146 ${223 + wob * 0.4} Q153 ${229 + wob * 0.4} 159 ${223 + wob * 0.4}`} fill="none" stroke={th.dark} strokeWidth="2" />
          <path d="M148 239 L148 302 L174 302 L174 346" fill="none" stroke={th.paperInk} strokeWidth="2.6" />
          <rect x="132" y="306" width="28" height="40" rx="3" fill={th.dark} stroke={th.mutedInk} strokeWidth="1.8" />

          <circle cx="372" cy={218 - wob * 0.4} r="21" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <path d={`M361 ${223 - wob * 0.4} Q367 ${229 - wob * 0.4} 374 ${223 - wob * 0.4}`} fill="none" stroke={th.dark} strokeWidth="2" />
          <path d="M372 239 L372 302 L346 302 L346 346" fill="none" stroke={th.paperInk} strokeWidth="2.6" />
          <rect x="360" y="306" width="28" height="40" rx="3" fill={th.dark} stroke={th.mutedInk} strokeWidth="1.8" />
        </g>
      ) : motif === "gyges-invisible-ring" ? (
        <g>
          {/* EP46 #1 — Plato's Ring of Gyges: Turning brass ring renders citizen dashed/translucent while detached dark shadow reaches for doorknob under dead CCTV */}
          <line x1="46" y1="346" x2="474" y2="346" stroke={th.paperInk} strokeWidth="2.8" />
          {/* Dead overhead CCTV camera in upper-left corner (off LED, drooped barrel, cut power spark) */}
          <g transform="translate(88, 86)">
            <line x1="-34" y1="-16" x2="0" y2="0" stroke={th.paperInk} strokeWidth="3" />
            <g transform="rotate(24)">
              <rect x="-12" y="-14" width="58" height="26" rx="4" fill={th.dark} stroke={th.mutedInk} strokeWidth="2.2" />
              <rect x="46" y="-9" width="12" height="16" rx="2" fill={th.dark} stroke={th.mutedInk} strokeWidth="1.8" />
              <circle cx="34" cy="-5" r="3.2" fill="#464A52" />
            </g>
            <line x1="16" y1="-26" x2="36" y2="-6" stroke={th.accent} strokeWidth="2" opacity="0.7" />
            <line x1="36" y1="-26" x2="16" y2="-6" stroke={th.accent} strokeWidth="2" opacity="0.7" />
          </g>
          {/* Closed wooden vault/room door on right with glinting brass doorknob */}
          <rect x="386" y="124" width="68" height="222" rx="3" fill={th.dark} stroke={th.paperInk} strokeWidth="2.6" />
          <rect x="398" y="142" width="44" height="78" fill="none" stroke={th.line} strokeWidth="1.6" />
          <rect x="398" y="238" width="44" height="86" fill="none" stroke={th.line} strokeWidth="1.6" />
          <circle cx="399" cy="242" r={6.5 + pulse * 1.4} fill={th.accent} stroke={th.dark} strokeWidth="1.8" />
          {/* Detached pitch-dark shadow self creeping forward from feet & stretching hand onto doorknob! */}
          <g transform={`translate(${174 + prog * 96}, 0)`} opacity={0.78}>
            <ellipse cx="14" cy="346" rx="38" ry="6" fill="rgba(10,12,16,0.55)" />
            <circle cx="18" cy={192 + wob * 0.5} r="22" fill="#111318" stroke={th.dark} strokeWidth="2" />
            <circle cx="26" cy={190 + wob * 0.5} r="2.6" fill={th.accent} />
            <path d="M18 214 Q26 258 16 302" fill="none" stroke="#111318" strokeWidth="8" strokeLinecap="round" />
            <path d="M16 302 L-2 344 M16 302 L34 344" stroke="#111318" strokeWidth="6.5" strokeLinecap="round" />
            <path
              d={`M20 232 Q${68 + prog * 18} ${224 - wob * 2} ${124 - prog * 6} 242`}
              fill="none"
              stroke="#111318"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </g>
          {/* Citizen turning the golden Ring of Gyges — body fades into dashed translucent outline as `prog` advances */}
          <g opacity={0.92 - prog * 0.52}>
            <circle
              cx="158"
              cy={194 + wob * 0.4}
              r="22"
              fill="rgba(236,228,212,0.18)"
              stroke={th.paperInk}
              strokeWidth="2.5"
              strokeDasharray="6 4"
            />
            <line x1="158" y1="216" x2="158" y2="300" stroke={th.paperInk} strokeWidth="2.6" strokeDasharray="6 4" />
            <path d="M158 300 L142 346 M158 300 L174 346" stroke={th.paperInk} strokeWidth="2.5" strokeDasharray="6 4" fill="none" />
            <path d="M158 236 L194 244 M158 242 L188 250" stroke={th.paperInk} strokeWidth="2.3" fill="none" />
          </g>
          {/* Rotating luminous brass Ring of Gyges held between hands */}
          <g transform={`translate(198, ${245 + wob * 0.4}) rotate(${frame * 2.4})`}>
            <circle cx="0" cy="0" r={19 + pulse * 5} fill="rgba(228,190,126,0.25)" />
            <circle cx="0" cy="0" r="10" fill="none" stroke={th.accent} strokeWidth="3.4" />
            <rect x="-3.5" y="-14" width="7" height="5" rx="1" fill="#FFF3D2" stroke={th.dark} strokeWidth="1.2" />
          </g>
        </g>
      ) : motif === "panopticon-dark-switch" ? (
        <g>
          {/* EP46 #2 — External Deterrence vs True Conscience: Overhead Panopticon eye closes shutter while polite masks fall off below */}
          <line x1="48" y1="346" x2="472" y2="346" stroke={th.paperInk} strokeWidth="2.8" />
          {/* Fading surveillance spotlight cone as the Panopticon eye shuts */}
          <polygon
            points="260,118 82,346 438,346"
            fill="rgba(228,190,132,0.22)"
            opacity={Math.max(0.05, 1 - prog * 0.92)}
          />
          {/* Giant overhead Panopticon Eye closing its heavy iron eyelid as `prog` -> 1 */}
          <g transform="translate(260, 96)">
            <path d="M-86 0 Q0 -52 86 0 Q0 52 -86 0 Z" fill={th.dark} stroke={th.paperInk} strokeWidth="2.8" />
            <circle cx="0" cy="0" r="24" fill="none" stroke={th.accent} strokeWidth="2.4" opacity={1 - prog * 0.75} />
            <circle cx={Math.sin(t * 2) * 5 * (1 - prog)} cy="0" r="10" fill={th.accent} opacity={1 - prog * 0.85} />
            {/* Descending iron eyelid shutter */}
            <path
              d={`M-86 0 Q0 -52 86 0 Q0 ${-52 + prog * 104} -86 0 Z`}
              fill={th.base}
              stroke={th.paperInk}
              strokeWidth="2.4"
            />
          </g>
          {/* Three figures below dropping polite smiling porcelain masks as darkness falls */}
          {[132, 260, 388].map((fx, idx) => {
            const dropY = prog * (44 + idx * 6);
            const dropRot = (idx - 1) * 18 + prog * 34;
            return (
              <g key={idx}>
                <circle cx={fx} cy={222 + wob * 0.4 * (idx - 1)} r="20" fill={th.dark} stroke={th.paperInk} strokeWidth="2.5" />
                {/* Sharp cunning brow & calculating grin unmasked once the eye shuts */}
                <line x1={fx - 9} y1={217} x2={fx - 2} y2={221} stroke={th.accent} strokeWidth="2" />
                <line x1={fx + 9} y1={217} x2={fx + 2} y2={221} stroke={th.accent} strokeWidth="2" />
                <path d={`M${fx - 7} 229 L${fx + 8} 226`} stroke={th.paperInk} strokeWidth="2" />
                <line x1={fx} y1="242" x2={fx} y2="304" stroke={th.paperInk} strokeWidth="2.8" />
                <path d={`M${fx} 304 L${fx - 14} 346 M${fx} 304 L${fx + 14} 346`} stroke={th.paperInk} strokeWidth="2.5" fill="none" />
                <path d={`M${fx} 254 L${fx + 22} 266`} stroke={th.paperInk} strokeWidth="2.3" />
                {/* Falling polite smiling porcelain mask */}
                <g transform={`translate(${fx + 24 + prog * 10}, ${226 + dropY}) rotate(${dropRot})`}>
                  <ellipse cx="0" cy="0" rx="14" ry="17" fill={th.paperInk} stroke={th.dark} strokeWidth="2" />
                  <path d="M-6 3 Q0 9 6 3" fill="none" stroke={th.dark} strokeWidth="2" />
                </g>
              </g>
            );
          })}
        </g>
      ) : motif === "inner-compass-lantern" ? (
        <g>
          {/* EP46 #3 — Autonomous Moral Integrity: In total blackout, figure lit from within by chest compass-lantern sets key safely back on table */}
          <rect x="48" y="58" width="424" height="288" rx="14" fill="rgba(12,15,20,0.56)" stroke={th.line} strokeWidth="1.5" />
          <line x1="48" y1="346" x2="472" y2="346" stroke={th.paperInk} strokeWidth="2.8" />
          {/* Warm concentric glow radiating outward from the figure's own chest in the dark */}
          <circle cx="212" cy="236" r={92 + pulse * 14} fill="rgba(232,190,122,0.14)" />
          <circle cx="212" cy="236" r={54 + pulse * 8} fill="rgba(232,190,122,0.26)" />
          {/* Wooden table on right receiving the returned brass key / wallet */}
          <rect x="292" y="274" width="136" height="10" rx="2" fill={th.dark} stroke={th.paperInk} strokeWidth="2.4" />
          <line x1="308" y1="284" x2="308" y2="346" stroke={th.paperInk} strokeWidth="2.6" />
          <line x1="412" y1="284" x2="412" y2="346" stroke={th.paperInk} strokeWidth="2.6" />
          {/* Solitary upright figure in the dark with steady peaceful expression */}
          <circle cx="204" cy={176 + wob * 0.4} r="23" fill={th.paperInk} stroke={th.dark} strokeWidth="2.8" />
          <path d={`M199 ${181 + wob * 0.4} Q206 ${187 + wob * 0.4} 213 ${181 + wob * 0.4}`} fill="none" stroke={th.dark} strokeWidth="2" />
          <line x1="204" y1="199" x2="204" y2="298" stroke={th.paperInk} strokeWidth="3" />
          <path d="M204 298 L186 346 M204 298 L222 346" stroke={th.paperInk} strokeWidth="2.8" fill="none" />
          {/* Inner chest compass-lantern */}
          <circle cx="204" cy="234" r="18" fill={th.dark} stroke={th.accent} strokeWidth="2.4" />
          <polygon
            points={`204,${220 - pulse * 2} 209,234 204,${248 + pulse * 2} 199,234`}
            fill={th.accent}
          />
          {/* Hand gently placing found brass key back onto the table (`prog` lowers key to tabletop) */}
          <path d={`M204 226 Q262 232 ${296 + prog * 28} ${246 + prog * 18}`} fill="none" stroke={th.paperInk} strokeWidth="2.6" />
          <g transform={`translate(${304 + prog * 30}, ${248 + prog * 18}) rotate(${(1 - prog) * -18})`}>
            <circle cx="0" cy="0" r="7" fill="none" stroke={th.accent} strokeWidth="2.6" />
            <line x1="7" y1="0" x2="26" y2="0" stroke={th.accent} strokeWidth="2.6" />
            <line x1="20" y1="0" x2="20" y2="6" stroke={th.accent} strokeWidth="2.4" />
            <line x1="25" y1="0" x2="25" y2="6" stroke={th.accent} strokeWidth="2.4" />
          </g>
        </g>
      ) : motif === "mimetic-triangle-gaze" ? (
        <g>
          {/* EP47 #1 — René Girard's Mimetic Desire Triangle: Subject A desires the apex object ONLY after Neighbor B's gaze illuminates it */}
          <line x1="52" y1="344" x2="468" y2="344" stroke={th.paperInk} strokeWidth="2.6" />
          {/* Girard triangular desire geometry lines */}
          <polygon
            points="126,256 394,256 260,114"
            fill="rgba(228,190,132,0.08)"
            stroke={th.line}
            strokeWidth="1.6"
            strokeDasharray="6 5"
          />
          {/* Mediator / Neighbor B (right) projecting golden desire beam onto apex object */}
          <polygon
            points="382,238 268,104 250,126"
            fill="rgba(232,190,120,0.26)"
            opacity={0.45 + pulse * 0.4}
          />
          {/* Apex pedestal + ordinary stone/orb suddenly glowing gold under B's gaze */}
          <rect x="238" y="136" width="44" height="28" rx="2" fill={th.dark} stroke={th.paperInk} strokeWidth="2.2" />
          <circle cx="260" cy={114 + wob * 0.5} r={22 + pulse * 6} fill="rgba(236,196,122,0.28)" />
          <circle cx="260" cy={114 + wob * 0.5} r="13" fill={th.accent} stroke={th.dark} strokeWidth="2.4" />
          {/* Neighbor B (Mediator) on right pointing admiringly at the apex object */}
          <circle cx="394" cy={244 - wob * 0.4} r="21" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <circle cx="386" cy={242 - wob * 0.4} r="2.6" fill={th.dark} />
          <line x1="394" y1="265" x2="394" y2="312" stroke={th.paperInk} strokeWidth="2.8" />
          <path d="M394 312 L380 344 M394 312 L408 344" stroke={th.paperInk} strokeWidth="2.5" fill="none" />
          <line x1="394" y1="274" x2="338" y2="214" stroke={th.paperInk} strokeWidth="2.6" />
          {/* Subject A on left: horizontal gaze arrow watches B first, then yearning arm reaches up toward apex! */}
          <line
            x1="154"
            y1="244"
            x2={154 + prog * 206}
            y2="244"
            stroke={th.accent}
            strokeWidth="2.4"
            strokeDasharray="5 4"
          />
          <line
            x1="138"
            y1="232"
            x2={138 + prog * 108}
            y2={232 - prog * 102}
            stroke={th.accent}
            strokeWidth="2.6"
          />
          <circle cx="126" cy={244 + wob * 0.4} r="21" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <circle cx="134" cy={243 + wob * 0.4} r="2.6" fill={th.dark} />
          <line x1="126" y1="265" x2="126" y2="312" stroke={th.paperInk} strokeWidth="2.8" />
          <path d="M126 312 L112 344 M126 312 L140 344" stroke={th.paperInk} strokeWidth="2.5" fill="none" />
          <line x1="126" y1="274" x2={166 + prog * 22} y2={236 - prog * 28} stroke={th.paperInk} strokeWidth="2.6" />
        </g>
      ) : motif === "proximity-balcony-glare" ? (
        <g>
          {/* EP47 #2 — Proximity Envy Radius: Calm distant skyscraper on horizon vs blinding golden glare from adjacent neighbor's balcony */}
          {/* Far-left quiet horizon skyscraper under crescent moon (zero disturbance) */}
          <circle cx="82" cy="78" r="14" fill={th.paperInk} opacity="0.55" />
          <circle cx="88" cy="74" r="12" fill={th.base} />
          <rect x="64" y="124" width="34" height="132" fill={th.dark} stroke={th.mutedInk} strokeWidth="1.6" opacity="0.55" />
          <line x1="81" y1="106" x2="81" y2="124" stroke={th.mutedInk} strokeWidth="1.6" opacity="0.55" />
          {/* Right side: neighbor's adjacent luxury balcony 1.8m away blasting golden glare across narrow alley! */}
          <rect x="358" y="92" width="114" height="256" fill={th.dark} stroke={th.paperInk} strokeWidth="2.6" />
          <circle cx="412" cy="144" r={30 + pulse * 8} fill="rgba(242,200,118,0.42)" />
          <path d="M394 136 L430 136 L420 158 L404 158 Z" fill={th.accent} stroke={th.dark} strokeWidth="2" />
          {/* Piercing glare rays shooting left through hero's iron window bars onto sleepless bed */}
          <polygon
            points={`358,136 124,${214 - prog * 12} 124,${296 + prog * 12} 358,208`}
            fill="rgba(238,196,118,0.26)"
          />
          {/* Hero's modest room on left-center with barred window & sleepless figure sitting up on bed */}
          <rect x="116" y="132" width="186" height="216" fill="rgba(18,22,28,0.52)" stroke={th.paperInk} strokeWidth="2.6" />
          {[256, 272, 288].map((bx, bIdx) => (
            <line key={bIdx} x1={bx} y1="146" x2={bx} y2="238" stroke={th.paperInk} strokeWidth="2" />
          ))}
          <rect x="128" y="298" width="146" height="32" rx="4" fill={th.dark} stroke={th.paperInk} strokeWidth="2.2" />
          <circle cx="176" cy={244 + wob * 0.5} r="20" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <path d={`M179 ${246 + wob * 0.5} Q184 ${249 + wob * 0.5} 189 ${246 + wob * 0.5}`} fill="none" stroke={th.dark} strokeWidth="2" />
          <line x1="176" y1="264" x2="182" y2="298" stroke={th.paperInk} strokeWidth="2.8" />
          <path d="M178 272 L198 250" stroke={th.paperInk} strokeWidth="2.4" />
        </g>
      ) : motif === "own-horizon-window" ? (
        <g>
          {/* EP47 #3 — Closing the Comparison Shutter & Opening One's Own Dawn River Horizon */}
          <line x1="48" y1="346" x2="472" y2="346" stroke={th.paperInk} strokeWidth="2.8" />
          {/* Right side wall: wooden shutter swung shut to block neighbor glare */}
          <rect x="394" y="128" width="48" height="142" fill={th.dark} stroke={th.paperInk} strokeWidth="2.4" />
          <line x1="398" y1="156" x2="438" y2="156" stroke={th.mutedInk} strokeWidth="1.8" />
          <line x1="398" y1="184" x2="438" y2="184" stroke={th.mutedInk} strokeWidth="1.8" />
          <line x1="398" y1="212" x2="438" y2="212" stroke={th.mutedInk} strokeWidth="1.8" />
          <circle cx="404" cy="198" r="3.5" fill={th.accent} />
          {/* Center-left wide front casement window opening onto serene dawn sun, river ripples & birds */}
          <rect x="92" y="88" width="248" height="174" rx="4" fill="rgba(232,192,126,0.18)" stroke={th.paperInk} strokeWidth="2.8" />
          <circle cx="216" cy={166 - prog * 18} r={26 + pulse * 4} fill={th.accent} opacity="0.88" />
          <line x1="104" y1="196" x2="328" y2="196" stroke={th.paperInk} strokeWidth="1.8" />
          {[212, 228, 242].map((ry, rIdx) => (
            <line
              key={rIdx}
              x1={156 + rIdx * 12 + Math.sin(t * 2 + rIdx) * 8}
              y1={ry}
              x2={276 - rIdx * 12 + Math.sin(t * 2 + rIdx) * 8}
              y2={ry}
              stroke={th.accent}
              strokeWidth="2"
            />
          ))}
          {/* Outward-swinging wooden casement shutters opening wider with `prog` */}
          <polygon
            points={`92,88 ${92 - 22 - prog * 26},${102 - prog * 6} ${92 - 22 - prog * 26},${248 + prog * 6} 92,262`}
            fill={th.dark}
            stroke={th.paperInk}
            strokeWidth="2.2"
          />
          <polygon
            points={`340,88 ${340 + 22 + prog * 26},${102 - prog * 6} ${340 + 22 + prog * 26},${248 + prog * 6} 340,262`}
            fill={th.dark}
            stroke={th.paperInk}
            strokeWidth="2.2"
          />
          {/* Calm stickman breathing in the open dawn horizon */}
          <circle cx="216" cy={236 + wob * 0.4} r="21" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="216" y1="257" x2="216" y2="308" stroke={th.paperInk} strokeWidth="2.8" />
          <path d="M216 308 L200 346 M216 308 L232 346" stroke={th.paperInk} strokeWidth="2.6" fill="none" />
          <path d="M216 268 L176 248 M216 268 L256 248" stroke={th.paperInk} strokeWidth="2.4" fill="none" />
        </g>
      ) : motif === "ninety-nine-white-bricks" ? (
        <g>
          {/* EP48 #1 — Aronson Gain-Loss Asymmetry: 99 neatly stacked white bricks tipped violently upward by 1 tiny black pebble! */}
          <line x1="48" y1="348" x2="472" y2="348" stroke={th.paperInk} strokeWidth="2.8" />
          {/* Central monumental balance pillar */}
          <rect x="242" y="326" width="36" height="22" fill={th.dark} stroke={th.paperInk} strokeWidth="2.2" />
          <line x1="260" y1="126" x2="260" y2="326" stroke={th.paperInk} strokeWidth="4.2" />
          <circle cx="260" cy="126" r="11" fill={th.accent} stroke={th.dark} strokeWidth="2.2" />
          {/* Dynamic tipping cross-beam: 1 tiny black pebble on right slams pan DOWN while 99 white bricks fly UP */}
          {(() => {
            const deg = 4 + prog * 19 + Math.sin(t * 3.2) * 1.2;
            const rad = (deg * Math.PI) / 180;
            const arm = 148;
            const lx = 260 - Math.cos(rad) * arm;
            const ly = 126 - Math.sin(rad) * arm;
            const rx = 260 + Math.cos(rad) * arm;
            const ry = 126 + Math.sin(rad) * arm;
            return (
              <g>
                <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={th.accent} strokeWidth="4" strokeLinecap="round" />
                {/* Left Pan: 99 stacked white bricks lifted high */}
                <line x1={lx} y1={ly} x2={lx - 38} y2={ly + 84} stroke={th.mutedInk} strokeWidth="1.8" />
                <line x1={lx} y1={ly} x2={lx + 38} y2={ly + 84} stroke={th.mutedInk} strokeWidth="1.8" />
                <path d={`M${lx - 48} ${ly + 84} Q${lx} ${ly + 98} ${lx + 48} ${ly + 84} Z`} fill={th.dark} stroke={th.paperInk} strokeWidth="2.2" />
                {Array.from({ length: 20 }).map((_, bIdx) => {
                  const row = Math.floor(bIdx / 4);
                  const col = bIdx % 4;
                  return (
                    <rect
                      key={bIdx}
                      x={lx - 36 + col * 18}
                      y={ly + 71 - row * 12}
                      width="16"
                      height="10"
                      rx="1"
                      fill={th.paperInk}
                      stroke={th.dark}
                      strokeWidth="1.3"
                    />
                  );
                })}
                {/* Right Pan: 1 tiny pitch-black pebble slamming heavy toward the ground */}
                <line x1={rx} y1={ry} x2={rx - 38} y2={ry + 84} stroke={th.mutedInk} strokeWidth="1.8" />
                <line x1={rx} y1={ry} x2={rx + 38} y2={ry + 84} stroke={th.mutedInk} strokeWidth="1.8" />
                <path d={`M${rx - 48} ${ry + 84} Q${rx} ${ry + 98} ${rx + 48} ${ry + 84} Z`} fill={th.dark} stroke={th.paperInk} strokeWidth="2.2" />
                <circle cx={rx} cy={ry + 76} r="7.5" fill="#0D0F14" stroke={th.accent} strokeWidth="1.8" />
              </g>
            );
          })()}
          {/* Exhausted good-person stickman standing bewildered beside the pillar */}
          <circle cx="192" cy={262 + wob * 0.4} r="18" fill={th.paperInk} stroke={th.dark} strokeWidth="2.4" />
          <line x1="192" y1="280" x2="192" y2="318" stroke={th.paperInk} strokeWidth="2.6" />
          <path d="M192 318 L180 348 M192 318 L204 348" stroke={th.paperInk} strokeWidth="2.4" fill="none" />
        </g>
      ) : motif === "villain-single-candle" ? (
        <g>
          {/* EP48 #2 — Low Expectation Contrast Bonus: Mountain of dark stones crowned with 1 tiny candle receiving worshipful halo rings */}
          <line x1="48" y1="346" x2="472" y2="346" stroke={th.paperInk} strokeWidth="2.8" />
          {/* Mountain of dark jagged stones (years of harshness) */}
          <polygon points="94,346 146,248 208,218 274,252 322,346" fill={th.dark} stroke={th.paperInk} strokeWidth="2.6" />
          <polyline points="134,296 184,264 234,288 278,274" fill="none" stroke={th.line} strokeWidth="1.8" />
          {/* Single tiny wax candle perched on top radiating huge praise halo rings */}
          {[24, 48, 74].map((r, idx) => (
            <circle
              key={idx}
              cx="208"
              cy="176"
              r={r + ((t * 22 + idx * 8) % 18)}
              fill="none"
              stroke={th.accent}
              strokeWidth={2.2 - idx * 0.5}
              opacity={0.75 - idx * 0.22}
            />
          ))}
          <rect x="202" y="188" width="12" height="30" rx="2" fill={th.paperInk} stroke={th.dark} strokeWidth="1.8" />
          <path
            d={`M208 ${164 - pulse * 5} C201 174, 201 184, 208 186 C215 184, 215 174, 208 ${164 - pulse * 5} Z`}
            fill={th.accent}
            stroke={th.dark}
            strokeWidth="1.6"
          />
          {/* Crowd on right applauding & bowing in awe at the single tiny candle */}
          {[356, 416].map((cx, cIdx) => (
            <g key={cIdx}>
              <circle cx={cx} cy={238 + cIdx * 8 + wob * 0.4} r="19" fill={th.paperInk} stroke={th.dark} strokeWidth="2.4" />
              <line x1={cx} y1={257 + cIdx * 8} x2={cx + 6} y2="308" stroke={th.paperInk} strokeWidth="2.6" />
              <path d={`M${cx + 6} 308 L${cx - 8} 346 M${cx + 6} 308 L${cx + 18} 346`} stroke={th.paperInk} strokeWidth="2.4" fill="none" />
              <path d={`M${cx} ${268 + cIdx * 8} L${cx - 28} ${248 + cIdx * 4}`} stroke={th.paperInk} strokeWidth="2.3" />
            </g>
          ))}
        </g>
      ) : motif === "healthy-thorn-boundary" ? (
        <g>
          {/* EP48 #3 — Kindness With Spine: Setting down unfair boxes & drawing a warm golden threshold boundary line */}
          <line x1="48" y1="346" x2="472" y2="346" stroke={th.paperInk} strokeWidth="2.8" />
          {/* Unfair stacked cartons set firmly down on the floor behind hero */}
          <rect x="74" y="298" width="54" height="48" rx="2" fill={th.dark} stroke={th.mutedInk} strokeWidth="2" />
          <rect x="80" y="256" width="46" height="42" rx="2" fill={th.dark} stroke={th.mutedInk} strokeWidth="2" />
          {/* Upright, calm protagonist standing tall & holding up a firm boundary hand */}
          <circle cx="192" cy={188 + wob * 0.4} r="22" fill={th.paperInk} stroke={th.dark} strokeWidth="2.8" />
          <path d={`M190 ${193 + wob * 0.4} Q197 ${197 + wob * 0.4} 203 ${192 + wob * 0.4}`} fill="none" stroke={th.dark} strokeWidth="2" />
          <line x1="192" y1="210" x2="192" y2="298" stroke={th.paperInk} strokeWidth="3" />
          <path d="M192 298 L176 346 M192 298 L208 346" stroke={th.paperInk} strokeWidth="2.8" fill="none" />
          <path d="M192 232 L242 224 L242 206" fill="none" stroke={th.paperInk} strokeWidth="2.8" strokeLinecap="round" />
          {/* Crisp glowing golden threshold boundary line & doorway pillar rising at x = 264 */}
          <line x1="264" y1={346 - prog * 236} x2="264" y2="346" stroke={th.accent} strokeWidth="4" />
          <circle cx="264" cy="346" r={10 + pulse * 4} fill="rgba(232,190,122,0.35)" />
          {/* Two demanding figures with extra boxes pausing respectfully outside the clear boundary */}
          {[338, 408].map((nx, idx) => (
            <g key={idx} opacity={0.68}>
              <circle cx={nx} cy="212" r="19" fill="none" stroke={th.paperInk} strokeWidth="2.2" />
              <line x1={nx} y1="231" x2={nx} y2="302" stroke={th.paperInk} strokeWidth="2.4" />
              <path d={`M${nx} 302 L${nx - 12} 346 M${nx} 302 L${nx + 12} 346`} stroke={th.paperInk} strokeWidth="2.2" fill="none" />
              <rect x={nx - 32} y="242" width="26" height="22" fill={th.dark} stroke={th.paperInk} strokeWidth="1.8" />
            </g>
          ))}
        </g>
      ) : motif === "marionette-office-theater" ? (
        <g>
          {/* EP49 #1 — Performative Busyness (Graeber): Overhead wooden marionette cross-bar pulling frantic typing hands at blank monitors */}
          <line x1="44" y1="346" x2="476" y2="346" stroke={th.paperInk} strokeWidth="2.8" />
          {/* Overhead wooden puppet X-bar rocking rhythmically */}
          {(() => {
            const tilt = Math.sin(t * 3.8) * 5;
            return (
              <g>
                <g transform={`translate(260, 74) rotate(${tilt})`}>
                  <rect x="-156" y="-8" width="312" height="16" rx="3" fill={th.dark} stroke={th.accent} strokeWidth="2.4" />
                  <line x1="-112" y1="-18" x2="112" y2="18" stroke={th.paperInk} strokeWidth="3.2" />
                </g>
                {/* 3 office desks + blank glowing screens + puppeted stickmen jerking arms & side-eyeing neighbors */}
                {[136, 260, 384].map((dx, idx) => {
                  const armJerk = ((boilStep + idx) % 2 === 0 ? -7 : 7);
                  return (
                    <g key={idx}>
                      {/* Taut puppet strings from overhead bar down to head & typing wrists */}
                      <line x1={dx - 12} y1="82" x2={dx + 14} y2={252 + armJerk} stroke={th.line} strokeWidth="1.7" />
                      <line x1={dx + 12} y1="82" x2={dx - 8} y2={208} stroke={th.line} strokeWidth="1.7" />
                      {/* Desk & BLANK empty monitor */}
                      <rect x={dx - 46} y="274" width="92" height="8" fill={th.dark} stroke={th.paperInk} strokeWidth="2" />
                      <line x1={dx - 38} y1="282" x2={dx - 38} y2="346" stroke={th.paperInk} strokeWidth="2.2" />
                      <line x1={dx + 38} y1="282" x2={dx + 38} y2="346" stroke={th.paperInk} strokeWidth="2.2" />
                      <rect x={dx + 6} y="230" width="34" height="28" rx="2" fill="rgba(226,236,248,0.18)" stroke={th.accent} strokeWidth="2" />
                      <line x1={dx + 23} y1="258" x2={dx + 23} y2="274" stroke={th.paperInk} strokeWidth="2.2" />
                      {/* Frantic typing stickman casting furtive side-eye */}
                      <circle cx={dx - 16} cy="212" r="17" fill={th.paperInk} stroke={th.dark} strokeWidth="2.4" />
                      <circle cx={dx - 10} cy="212" r="2.5" fill={th.dark} />
                      <path d={`M${dx - 16} 229 L${dx - 18} 296 L${dx - 4} 346`} fill="none" stroke={th.paperInk} strokeWidth="2.5" />
                      <line x1={dx - 16} y1="244" x2={dx + 14} y2={256 + armJerk} stroke={th.paperInk} strokeWidth="2.4" />
                    </g>
                  );
                })}
              </g>
            );
          })()}
        </g>
      ) : motif === "exhaustion-status-badge" ? (
        <g>
          {/* EP49 #2 — Exhaustion as Modern Status Jewelry (Silvia Bellezza): Chained briefcase & dark eye-ring mask displayed on trophy pedestal */}
          <line x1="56" y1="346" x2="464" y2="346" stroke={th.paperInk} strokeWidth="2.8" />
          {/* Museum trophy pedestal & spotlight */}
          <polygon points="260,56 154,262 366,262" fill="rgba(232,190,122,0.16)" />
          <rect x="196" y="254" width="128" height="92" fill={th.dark} stroke={th.paperInk} strokeWidth="2.6" />
          <rect x="182" y="242" width="156" height="14" rx="2" fill={th.dark} stroke={th.accent} strokeWidth="2.4" />
          {/* Laurel medal ribbon framing heavy chained briefcase & hollow-eyed mask */}
          <circle cx="260" cy={164 + wob * 0.5} r={58 + pulse * 3} fill="none" stroke={th.accent} strokeWidth="2.6" strokeDasharray="8 4" />
          <rect x="228" y={168 + wob * 0.5} width="64" height="44" rx="4" fill={th.dark} stroke={th.accent} strokeWidth="2.6" />
          <path d={`M248 ${168 + wob * 0.5} L248 ${156 + wob * 0.5} L272 ${156 + wob * 0.5} L272 ${168 + wob * 0.5}`} fill="none" stroke={th.accent} strokeWidth="2.4" />
          {/* Exhausted eye-bag mask badge above briefcase */}
          <circle cx="260" cy={128 + wob * 0.5} r="20" fill={th.paperInk} stroke={th.dark} strokeWidth="2.4" />
          <path d={`M249 ${130 + wob * 0.5} Q254 ${136 + wob * 0.5} 258 ${130 + wob * 0.5} M263 ${130 + wob * 0.5} Q267 ${136 + wob * 0.5} 272 ${130 + wob * 0.5}`} fill="none" stroke={th.dark} strokeWidth="2.2" />
          {/* Two stickmen flanking pedestal admiring the exhaustion trophy */}
          {[118, 402].map((fx, idx) => (
            <g key={idx}>
              <circle cx={fx} cy="226" r="19" fill={th.paperInk} stroke={th.dark} strokeWidth="2.4" />
              <line x1={fx} y1="245" x2={fx} y2="304" stroke={th.paperInk} strokeWidth="2.6" />
              <path d={`M${fx} 304 L${fx - 13} 346 M${fx} 304 L${fx + 13} 346`} stroke={th.paperInk} strokeWidth="2.4" fill="none" />
            </g>
          ))}
        </g>
      ) : motif === "unplugged-clock-exit" ? (
        <g>
          {/* EP49 #3 — Reclaiming Real Time: Brass scissors snip overhead puppet strings as calm figure walks out of cubicle grid into night breeze */}
          <line x1="46" y1="346" x2="474" y2="346" stroke={th.paperInk} strokeWidth="2.8" />
          {/* Left cramped cubicle grid + severed curling puppet strings */}
          <rect x="64" y="138" width="152" height="208" fill="rgba(16,20,26,0.45)" stroke={th.mutedInk} strokeWidth="2" />
          {[96, 136, 176].map((sx, sIdx) => (
            <path
              key={sIdx}
              d={`M${sx} 56 Q${sx + 16 * prog} ${102 - prog * 28} ${sx - 10 * prog} ${142 - prog * 38}`}
              fill="none"
              stroke={th.line}
              strokeWidth="1.8"
            />
          ))}
          {/* Animated brass scissors closing blades to snip the strings */}
          <g transform={`translate(184, 118) rotate(${-16 + prog * 14})`}>
            <line x1="-38" y1={-14 + prog * 11} x2="26" y2={10 - prog * 8} stroke={th.accent} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="-38" y1={14 - prog * 11} x2="26" y2={-10 + prog * 8} stroke={th.accent} strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="-44" cy={-16 + prog * 9} r="8" fill="none" stroke={th.accent} strokeWidth="2.4" />
            <circle cx="-44" cy={16 - prog * 9} r="8" fill="none" stroke={th.accent} strokeWidth="2.4" />
          </g>
          {/* Unhurried figure walking freely rightward into starry night air */}
          <circle cx="424" cy="88" r="18" fill={th.accent} opacity="0.86" />
          <circle cx="432" cy="83" r="15" fill={th.base} />
          <g transform={`translate(${288 + prog * 58}, 0)`}>
            <circle cx="0" cy={196 + wob * 0.4} r="22" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
            <path d={`M0 ${201 + wob * 0.4} Q7 ${207 + wob * 0.4} 13 ${201 + wob * 0.4}`} fill="none" stroke={th.dark} strokeWidth="2" />
            <line x1="0" y1="218" x2="0" y2="296" stroke={th.paperInk} strokeWidth="2.8" />
            <line x1="0" y1="296" x2={-16 * Math.sin(t * 4)} y2="346" stroke={th.paperInk} strokeWidth="2.6" />
            <line x1="0" y1="296" x2={18 * Math.sin(t * 4)} y2="346" stroke={th.paperInk} strokeWidth="2.6" />
            <line x1="0" y1="236" x2={-14} y2="274" stroke={th.paperInk} strokeWidth="2.4" />
            <line x1="0" y1="236" x2={16} y2="272" stroke={th.paperInk} strokeWidth="2.4" />
          </g>
        </g>
      ) : motif === "glass-elevator-unmasking" ? (
        <g>
          {/* EP50 #1 — Power Amplification (Robert Caro): Rising panoramic glass elevator shedding humble outer shell as cabin reaches top floor */}
          {/* Vertical skyscraper elevator shaft & floor markers */}
          <line x1="168" y1="44" x2="168" y2="366" stroke={th.mutedInk} strokeWidth="2.2" />
          <line x1="352" y1="44" x2="352" y2="366" stroke={th.mutedInk} strokeWidth="2.2" />
          {[96, 206, 316].map((fy, idx) => (
            <g key={idx}>
              <line x1="142" y1={fy} x2="168" y2={fy} stroke={th.accent} strokeWidth="2" />
              <line x1="352" y1={fy} x2="378" y2={fy} stroke={th.accent} strokeWidth="2" />
            </g>
          ))}
          {/* Ascending glass elevator cabin */}
          <g transform={`translate(0, ${(1 - prog) * 76 - 24})`}>
            <rect x="182" y="106" width="156" height="198" rx="6" fill="rgba(214,230,246,0.16)" stroke={th.accent} strokeWidth="2.8" />
            <line x1="260" y1="44" x2="260" y2="106" stroke={th.paperInk} strokeWidth="2.4" />
            {/* Shed humble bowed outer coat drifting away downward behind him */}
            <g transform={`translate(${-28 - prog * 26}, ${22 + prog * 42})`} opacity={0.62 - prog * 0.35}>
              <circle cx="248" cy="176" r="19" fill="none" stroke={th.paperInk} strokeWidth="2" strokeDasharray="5 4" />
              <path d="M248 195 Q234 236 244 282" fill="none" stroke={th.paperInk} strokeWidth="2.2" strokeDasharray="5 4" />
            </g>
            {/* Unmasked authoritative figure inside cabin standing tall with chin lifted & hands clasped behind back */}
            <circle cx="266" cy={166 + wob * 0.3} r="22" fill={th.paperInk} stroke={th.dark} strokeWidth="2.8" />
            <line x1="268" y1={162 + wob * 0.3} x2="278" y2={160 + wob * 0.3} stroke={th.dark} strokeWidth="2.2" />
            <line x1="266" y1="188" x2="266" y2="262" stroke={th.paperInk} strokeWidth="3.2" />
            <path d="M266 262 L250 302 M266 262 L282 302" stroke={th.paperInk} strokeWidth="2.8" fill="none" />
            <path d="M266 206 L248 234 L262 242" fill="none" stroke={th.paperInk} strokeWidth="2.5" />
          </g>
        </g>
      ) : motif === "magnifying-crown-core" ? (
        <g>
          {/* EP50 #2 — Power as Optical Magnifier: Giant brass magnifying lens over chest enlarging the small seed already within */}
          <line x1="56" y1="348" x2="464" y2="348" stroke={th.paperInk} strokeWidth="2.8" />
          {/* Standing figure at center */}
          <circle cx="214" cy={148 + wob * 0.4} r="24" fill={th.paperInk} stroke={th.dark} strokeWidth="2.8" />
          <line x1="214" y1="172" x2="214" y2="292" stroke={th.paperInk} strokeWidth="3" />
          <path d="M214 292 L194 348 M214 292 L234 348" stroke={th.paperInk} strokeWidth="2.8" fill="none" />
          {/* Tiny seed inside chest + optical projection rays into giant brass magnifying glass */}
          <circle cx="214" cy="218" r="7" fill={th.accent} />
          <polygon points="214,212 332,138 332,276 214,224" fill="rgba(232,190,122,0.18)" />
          {/* Giant brass-rimmed optical magnifying lens revealing 5x magnified split flame / thorn core */}
          <g transform={`translate(${332 + wob * 0.5}, 206)`}>
            <circle cx="0" cy="0" r="74" fill={th.dark} stroke={th.accent} strokeWidth="4.2" />
            <circle cx="0" cy="0" r="66" fill="none" stroke={th.line} strokeWidth="1.4" />
            <line x1="52" y1="52" x2="96" y2="96" stroke={th.accent} strokeWidth="7" strokeLinecap="round" />
            {/* Left half of magnified core: warm hearth flame; Right half: sharp dark thorn */}
            <path
              d={`M-18 ${26} C-38 4, -34 -24, -14 ${-36 - pulse * 5} C-2 -18, -2 6, -18 26 Z`}
              fill={th.accent}
            />
            <line x1="2" y1="-54" x2="2" y2="54" stroke={th.line} strokeWidth="1.5" strokeDasharray="4 4" />
            <polygon points="24,-38 42,28 12,28" fill="#14171E" stroke={th.paperInk} strokeWidth="2" />
          </g>
        </g>
      ) : motif === "unguarded-steward-key" ? (
        <g>
          {/* EP50 #3 — Steward Leadership: Using top-floor master key to hold the shelter door open for someone climbing in the rain */}
          {/* Ascending stone staircase from left rain to upper-right lit terrace doorway */}
          <path d="M56 346 L146 346 L146 306 L226 306 L226 266 L306 266 L306 226 L462 226" fill="none" stroke={th.paperInk} strokeWidth="3" />
          {/* Open warm shelter doorway at top landing */}
          <rect x="372" y="76" width="76" height="150" fill="rgba(236,196,124,0.28)" stroke={th.accent} strokeWidth="2.8" />
          {/* Top-floor figure holding master key & extending hand downward */}
          <circle cx="338" cy={128 + wob * 0.4} r="20" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <path d={`M330 ${133 + wob * 0.4} Q336 ${138 + wob * 0.4} 342 ${133 + wob * 0.4}`} fill="none" stroke={th.dark} strokeWidth="2" />
          <line x1="338" y1="148" x2="338" y2="196" stroke={th.paperInk} strokeWidth="2.8" />
          <path d="M338 196 L326 226 M338 196 L352 226" stroke={th.paperInk} strokeWidth="2.6" fill="none" />
          <line x1="338" y1="162" x2="376" y2="152" stroke={th.paperInk} strokeWidth="2.5" />
          <circle cx="384" cy="150" r="6" fill="none" stroke={th.accent} strokeWidth="2.4" />
          <line x1="338" y1="164" x2={284 - prog * 14} y2={198 + prog * 12} stroke={th.paperInk} strokeWidth="2.6" />
          {/* Climbing figure below reaching upward out of the rain */}
          <g transform={`translate(${184 + prog * 32}, ${-prog * 22})`}>
            <circle cx="0" cy="214" r="19" fill={th.paperInk} stroke={th.dark} strokeWidth="2.5" />
            <line x1="0" y1="233" x2="-6" y2="278" stroke={th.paperInk} strokeWidth="2.6" />
            <path d="M-6 278 L-20 306 M-6 278 L12 302" stroke={th.paperInk} strokeWidth="2.4" fill="none" />
            <line x1="0" y1="244" x2="48" y2="212" stroke={th.paperInk} strokeWidth="2.5" />
          </g>
        </g>
      ) : motif === "hundred-innocent-pebbles" ? (
        <g>
          {/* EP51 #1 — Bandura Diffusion of Responsibility: Dozens of glowing phone windows flicking tiny sparks that fuse into a crushing boulder */}
          <line x1="44" y1="352" x2="476" y2="352" stroke={th.paperInk} strokeWidth="2.8" />
          {/* Left & right apartment courtyard walls with glowing phone-screen windows */}
          {[0, 1].map((side) => {
            const wx0 = side === 0 ? 52 : 396;
            return (
              <g key={side}>
                <rect x={wx0} y="62" width="76" height="290" fill={th.dark} stroke={th.paperInk} strokeWidth="2.2" />
                {Array.from({ length: 8 }).map((_, wIdx) => {
                  const cx = wx0 + 14 + (wIdx % 2) * 28;
                  const cy = 82 + Math.floor(wIdx / 2) * 62;
                  const p = (t * 0.58 + wIdx * 0.13 + side * 0.25) % 1;
                  const sx = (cx + 10) * (1 - p) + 260 * p;
                  const sy = (cy + 12) * (1 - p) + (186 + prog * 28) * p - Math.sin(p * Math.PI) * 24;
                  return (
                    <g key={wIdx}>
                      <rect x={cx} y={cy} width="20" height="28" rx="2" fill="rgba(162,202,248,0.32)" stroke={th.accent} strokeWidth="1.4" />
                      <circle cx={sx} cy={sy} r={3.2} fill={th.accent} opacity={0.9 - p * 0.2} />
                    </g>
                  );
                })}
              </g>
            );
          })}
          {/* Converged crushing dark meteor boulder suspended above one curled figure in the alley well */}
          <g transform={`translate(260, ${172 + prog * 36})`}>
            <polygon
              points="-46,-18 -18,-44 26,-38 48,-8 36,32 -12,42 -44,18"
              fill={th.dark}
              stroke={th.accent}
              strokeWidth="2.8"
            />
          </g>
          {/* Curled solitary victim at bottom of alley well */}
          <circle cx="252" cy={306 + wob * 0.4} r="17" fill={th.paperInk} stroke={th.dark} strokeWidth="2.4" />
          <path d="M252 323 Q278 326 276 350 L236 350" fill="none" stroke={th.paperInk} strokeWidth="2.8" />
        </g>
      ) : motif === "diluted-guilt-shield" ? (
        <g>
          {/* EP51 #2 — Fractional Guilt Illusion: 5 calm figures each resting 1 finger on a giant horizontal spear under dotted '1/100' halos */}
          <line x1="46" y1="346" x2="474" y2="346" stroke={th.paperInk} strokeWidth="2.8" />
          {[96, 152, 208, 264, 320].map((fx, idx) => (
            <g key={idx}>
              {/* Dotted "innocent" halo ring floating over each participant */}
              <ellipse cx={fx} cy={166 + wob * 0.3} rx="18" ry="5.5" fill="none" stroke={th.accent} strokeWidth="1.8" strokeDasharray="3 3" />
              <circle cx={fx} cy="196" r="18" fill={th.paperInk} stroke={th.dark} strokeWidth="2.4" />
              <line x1={fx - 6} y1="196" x2={fx + 2} y2="196" stroke={th.dark} strokeWidth="2" />
              <line x1={fx} y1="214" x2={fx} y2="298" stroke={th.paperInk} strokeWidth="2.6" />
              <path d={`M${fx} 298 L${fx - 12} 346 M${fx} 298 L${fx + 12} 346`} stroke={th.paperInk} strokeWidth="2.4" fill="none" />
              {/* Just one fingertip lightly touching the collective spear shaft */}
              <line x1={fx} y1="234" x2={fx + 12 + prog * 16} y2="246" stroke={th.paperInk} strokeWidth="2.2" />
            </g>
          ))}
          {/* Heavy collective iron spear sliding rightward toward solitary target */}
          <g transform={`translate(${prog * 26}, 0)`}>
            <line x1="82" y1="248" x2="412" y2="248" stroke={th.accent} strokeWidth="6" strokeLinecap="round" />
            <polygon points="412,234 448,248 412,262" fill={th.accent} stroke={th.dark} strokeWidth="2" />
          </g>
        </g>
      ) : motif === "one-hand-stops-stone" ? (
        <g>
          {/* EP51 #3 — Moral Courage Breaker: One witness steps out of the window grid to hold a protective umbrella over the fallen stranger */}
          <line x1="46" y1="346" x2="474" y2="346" stroke={th.paperInk} strokeWidth="2.8" />
          {/* Background window grid with one open dark window that the witness left behind */}
          {Array.from({ length: 6 }).map((_, idx) => {
            const wx = 78 + idx * 62;
            const isExited = idx === 2;
            return (
              <rect
                key={idx}
                x={wx}
                y="74"
                width="36"
                height="48"
                rx="2"
                fill={isExited ? th.dark : "rgba(170,204,244,0.18)"}
                stroke={isExited ? th.accent : th.line}
                strokeWidth={isExited ? 2.2 : 1.5}
              />
            );
          })}
          {/* Incoming pebble sparks deflecting harmlessly off the witness's held dome umbrella! */}
          {[0, 1, 2, 3].map((sIdx) => {
            const p = (t * 0.75 + sIdx * 0.25) % 1;
            const hitX = 252 + (sIdx - 1.5) * 28;
            const x = p < 0.6 ? hitX : hitX + (sIdx < 2 ? -1 : 1) * (p - 0.6) * 95;
            const y = p < 0.6 ? 118 + (p / 0.6) * 58 : 176 + (p - 0.6) * 64;
            return <circle key={sIdx} cx={x} cy={y} r="3.5" fill={th.accent} opacity={1 - p * 0.7} />;
          })}
          {/* Witness standing upright holding ribbed protective umbrella dome over crouched neighbor */}
          <path d="M192 198 A76 58 0 0 1 344 198 Z" fill={th.accent} stroke={th.dark} strokeWidth="2.6" />
          <line x1="268" y1="198" x2="242" y2="262" stroke={th.paperInk} strokeWidth="2.8" />
          <circle cx="216" cy={214 + wob * 0.4} r="20" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="216" y1="234" x2="216" y2="302" stroke={th.paperInk} strokeWidth="2.8" />
          <path d="M216 302 L200 346 M216 302 L232 346" stroke={th.paperInk} strokeWidth="2.6" fill="none" />
          <line x1="216" y1="250" x2="244" y2="254" stroke={th.paperInk} strokeWidth="2.6" />
          {/* Protected figure rising slowly beneath the shelter */}
          <circle cx="294" cy={268 - prog * 14} r="18" fill={th.paperInk} stroke={th.dark} strokeWidth="2.5" />
          <path d={`M294 ${286 - prog * 14} L288 322 L308 346`} fill="none" stroke={th.paperInk} strokeWidth="2.6" />
        </g>
      ) : motif === "wald-red-bullet-plane" ? (
        <g>
          {/* EP52 #1 — Abraham Wald 1943 Survivorship Bias Diagram: Red bullet dots on wings/tail vs golden warning crosshairs on clean engines & cockpit */}
          {/* Twin-propeller WWII bomber top-down archival blueprint silhouette */}
          <g transform="translate(260, 212)">
            {/* Main wings */}
            <polygon points="-206,-14 -32,-34 32,-34 206,-14 196,24 32,36 -32,36 -196,24" fill={th.dark} stroke={th.paperInk} strokeWidth="2.6" />
            {/* Fuselage & H-tail */}
            <path d="M0 -132 C18 -124, 24 -76, 22 44 L14 118 L-14 118 L-22 44 C-24 -76, -18 -124, 0 -132 Z" fill={th.dark} stroke={th.paperInk} strokeWidth="2.6" />
            <rect x="-74" y="102" width="148" height="24" rx="4" fill={th.dark} stroke={th.paperInk} strokeWidth="2.4" />
            <rect x="-78" y="92" width="12" height="44" rx="2" fill={th.dark} stroke={th.paperInk} strokeWidth="2" />
            <rect x="66" y="92" width="12" height="44" rx="2" fill={th.dark} stroke={th.paperInk} strokeWidth="2" />
            {/* Twin engine nacelles + spinning prop blur discs */}
            {[-78, 78].map((ex, idx) => (
              <g key={idx} transform={`translate(${ex}, -26)`}>
                <rect x="-16" y="-34" width="32" height="62" rx="8" fill={th.base} stroke={th.paperInk} strokeWidth="2.2" />
                <ellipse cx="0" cy="-40" rx={22} ry="5" fill="rgba(236,228,212,0.35)" />
              </g>
            ))}
            {/* Crimson bullet-hole clusters ONLY on outer wings, aft hull & tail */}
            {[
              [-168, 2], [-148, -8], [-132, 12], [-178, 14], [-118, -4],
              [166, 4], [146, -10], [128, 10], [176, -4], [116, 14],
              [-8, 52], [10, 68], [-6, 86], [8, 36], [-44, 114], [46, 112],
            ].map(([hx, hy], hIdx) => (
              <circle
                key={hIdx}
                cx={hx}
                cy={hy}
                r={4.6 + (hIdx % 2) * 0.8}
                fill="#E04338"
                stroke="#FAF2E4"
                strokeWidth="1.2"
              />
            ))}
            {/* Abraham Wald's pulsing golden target crosshairs on the UNTOUCHED cockpit & twin engines! */}
            {[
              [0, -68],
              [-78, -24],
              [78, -24],
            ].map(([tx, ty], tIdx) => {
              const r = 24 + pulse * 5;
              return (
                <g key={tIdx} transform={`translate(${tx}, ${ty})`} opacity={0.4 + prog * 0.6}>
                  <circle cx="0" cy="0" r={r} fill="rgba(236,194,116,0.16)" stroke={th.accent} strokeWidth="2.4" strokeDasharray="6 4" />
                  <line x1={-r - 6} y1="0" x2={-r + 8} y2="0" stroke={th.accent} strokeWidth="2.2" />
                  <line x1={r - 8} y1="0" x2={r + 6} y2="0" stroke={th.accent} strokeWidth="2.2" />
                  <line x1="0" y1={-r - 6} x2="0" y2={-r + 8} stroke={th.accent} strokeWidth="2.2" />
                  <line x1="0" y1={r - 8} x2="0" y2={r + 6} stroke={th.accent} strokeWidth="2.2" />
                </g>
              );
            })}
          </g>
        </g>
      ) : motif === "glass-floor-graveyard" ? (
        <g>
          {/* EP52 #2 — The Invisible 99 Below the Stage: 1 spotlighted survivor on a glass floor above a dark vault of broken-wing planes */}
          {/* Upper spotlight & triumphant speaker on podium */}
          <polygon points="260,38 192,196 328,196" fill="rgba(238,198,124,0.22)" />
          <circle cx="260" cy={112 + wob * 0.4} r="18" fill={th.paperInk} stroke={th.dark} strokeWidth="2.5" />
          <line x1="260" y1="130" x2="260" y2="162" stroke={th.paperInk} strokeWidth="2.8" />
          <path d="M260 140 L236 118 M260 140 L286 116" stroke={th.paperInk} strokeWidth="2.4" />
          <rect x="236" y="156" width="48" height="40" fill={th.dark} stroke={th.accent} strokeWidth="2.2" />
          {/* Translucent smoked-glass stage floor dividing visible survivor from silent graveyard */}
          <rect x="44" y="196" width="432" height="10" rx="2" fill="rgba(210,228,244,0.28)" stroke={th.paperInk} strokeWidth="2.4" />
          {/* Shadowy under-vault revealing dozens of broken-wing planes & wrecks as `prog` illuminates below */}
          <rect x="48" y="206" width="424" height="152" fill="rgba(12,15,20,0.62)" />
          {[
            [108, 258, -18], [204, 286, 14], [312, 254, -24],
            [404, 294, 19], [154, 326, 9], [274, 328, -12], [364, 332, -8],
          ].map(([wx, wy, rot], idx) => (
            <g key={idx} transform={`translate(${wx}, ${wy}) rotate(${rot})`} opacity={0.32 + prog * 0.52}>
              <line x1="-32" y1="0" x2="14" y2="0" stroke={th.paperInk} strokeWidth="3.2" />
              <line x1="18" y1="4" x2="36" y2="16" stroke={th.mutedInk} strokeWidth="2.6" />
              <line x1="-4" y1="-22" x2="-4" y2="22" stroke={th.paperInk} strokeWidth="3.4" />
            </g>
          ))}
        </g>
      ) : motif === "map-of-silent-wrecks" ? (
        <g>
          {/* EP52 #3 — Charting What Did Not Return: Investigator kneeling on pier lowering lantern below waterline to map sunken wrecks */}
          {/* Waterline + 1 small lit sailboat gliding calmly above */}
          <line x1="156" y1="186" x2="474" y2="186" stroke={th.accent} strokeWidth="2.2" />
          <g transform={`translate(${346 + prog * 48}, 184)`}>
            <polygon points="-24,0 24,0 16,-10 -16,-10" fill={th.paperInk} />
            <polygon points="-2,-12 -2,-46 20,-14" fill={th.accent} />
          </g>
          {/* Left stone pier + kneeling investigator lowering warm lantern deep underwater */}
          <path d="M46 186 L168 186 L168 354 L46 354 Z" fill={th.dark} stroke={th.paperInk} strokeWidth="2.6" />
          <circle cx="132" cy={124 + wob * 0.4} r="19" fill={th.paperInk} stroke={th.dark} strokeWidth="2.5" />
          <circle cx="141" cy={124 + wob * 0.4} r="5" fill="none" stroke={th.dark} strokeWidth="1.8" />
          <path d="M132 143 L124 172 L144 186" fill="none" stroke={th.paperInk} strokeWidth="2.8" />
          <line x1="128" y1="154" x2="216" y2="164" stroke={th.paperInk} strokeWidth="2.5" />
          {/* Submerged brass lantern descending (`prog`) to illuminate 3 sunken hulls on seabed */}
          <line x1="216" y1="164" x2="216" y2={234 + prog * 42} stroke={th.accent} strokeWidth="2" strokeDasharray="4 3" />
          <circle cx="216" cy={246 + prog * 42} r={58 + pulse * 10} fill="rgba(236,194,120,0.22)" />
          <rect x="208" y={236 + prog * 42} width="16" height="22" rx="3" fill={th.accent} stroke={th.dark} strokeWidth="1.8" />
          {[226, 318, 412].map((sx, sIdx) => (
            <g key={sIdx} transform={`translate(${sx}, ${328 - (sIdx % 2) * 14}) rotate(${sIdx === 1 ? 14 : -12})`} opacity={0.45 + prog * 0.45}>
              <path d="M-34 0 L34 0 L24 16 L-24 16 Z" fill={th.dark} stroke={th.paperInk} strokeWidth="2" />
              <line x1="-4" y1="0" x2="4" y2="-28" stroke={th.paperInk} strokeWidth="2.2" />
            </g>
          ))}
        </g>
      ) : (
        <g>
          {/* Mature Solitude & Inner Hearth: Warm self-lit lantern carried calmly inside one's own stride */}
          <line x1="68" y1="336" x2="452" y2="336" stroke={th.paperInk} strokeWidth="2.8" />
          <circle cx="236" cy="186" r="22" fill={th.paperInk} stroke={th.dark} strokeWidth="2.6" />
          <line x1="236" y1="208" x2="236" y2="292" stroke={th.paperInk} strokeWidth="2.8" />
          <path d="M236 292 L214 336 M236 292 L262 336" stroke={th.paperInk} strokeWidth="2.6" fill="none" />
          <line x1="236" y1="226" x2="296" y2="236" stroke={th.paperInk} strokeWidth="2.4" />
          <circle cx="304" cy={256 + wob * 0.6} r="32" fill="rgba(228,190,136,0.26)" />
          <rect x="292" y={240 + wob * 0.6} width="24" height="32" rx="5" fill={th.accent} stroke={th.dark} strokeWidth="2.2" />
        </g>
      )}
    </svg>
  );

  return (
    <AbsoluteFill>
      <WatercolorPaper base={th.base} dark={th.dark} light={th.light} seed={index.charCodeAt(0) * 19 + 7} />
      {/* Double archival book-plate border + corner registration crosshairs */}
      <div style={{ position: "absolute", inset: 28, border: `1px solid ${th.line}`, pointerEvents: "none" }} />
      <div style={{ position: "absolute", inset: 35, border: `1px solid rgba(236,228,212,0.12)`, pointerEvents: "none" }} />
      <div style={{
        position: "absolute", left: 54, right: 54, top: 48,
        display: "flex", justifyContent: "space-between", alignItems: "center",
        fontFamily: VI_SANS, fontSize: 12, fontWeight: 600, letterSpacing: 3, color: th.mutedInk, opacity: ease,
      }}>
        <span>HỒ SƠ TÂM LÝ HỌC · MỤC {index}</span>
        <span style={{ fontFamily: VI_SERIF, fontStyle: "italic", letterSpacing: 1.5 }}>{term}</span>
      </div>

      {/* Main asymmetric horizontal split: Rich Illustration <-> Classical Editorial Definition */}
      <div style={{
        position: "absolute", left: 68, right: 68, top: 86, bottom: 96,
        display: "flex", flexDirection: artFirst ? "row" : "row-reverse",
        alignItems: "center", justifyContent: "space-between", gap: 44,
      }}>
        <div style={{ flex: "0 0 520px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {renderIllustration()}
        </div>
        <div style={{
          flex: 1, opacity: ease, transform: `translateY(${(1 - ease) * 18}px)`,
          borderLeft: artFirst ? `1.5px solid ${th.line}` : undefined,
          borderRight: !artFirst ? `1.5px solid ${th.line}` : undefined,
          paddingLeft: artFirst ? 40 : 0,
          paddingRight: !artFirst ? 40 : 0,
        }}>
          <div style={{ fontFamily: VI_SANS, fontSize: 13, fontWeight: 700, color: th.accent, letterSpacing: 3.5, textTransform: "uppercase", marginBottom: 14 }}>
            {category}
          </div>
          <div style={{ fontFamily: VI_SERIF, fontSize: 42, fontWeight: 800, color: th.paperInk, lineHeight: 1.18, letterSpacing: 1.2 }}>
            {title}
          </div>
          <div style={{ fontFamily: VI_SERIF, fontStyle: "italic", fontSize: 19, color: th.accent, marginTop: 10, letterSpacing: 0.8 }}>
            {term}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0" }}>
            <div style={{ width: 46, height: 1.5, background: th.accent, opacity: 0.75 }} />
            <div style={{ width: 6, height: 6, transform: "rotate(45deg)", background: th.accent }} />
            <div style={{ width: 96, height: 1, background: th.line }} />
          </div>
          <div style={{ fontFamily: VI_SERIF, fontSize: 20, color: th.mutedInk, lineHeight: 1.62, opacity: subP }}>
            {definition}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

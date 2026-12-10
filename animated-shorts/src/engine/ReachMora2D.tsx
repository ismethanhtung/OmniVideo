import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { M, blinkAt, clamp, idleLife, impactShake, lerp } from "./MotionKit";

// ── ReachMora Style Bible Palette ────────────────────────────────────────────
export const RM_INK = "#18161B";
export const RM_LW = 6;
export const RM_COLORS = {
  gold: "#F2C14E",
  red: "#C8242C",
  lime: "#B8F04A",
  cream: "#FFF6DC",
  sky: "#7FC8F8",
  pink: "#FF6FA0",
  white: "#FFFFFF",
  green: "#5FCB72",
  orange: "#FF9A3C",
  paper: "#FAF4E6",
  nightBg: "#161B33",
  nightAmbient: "#4C5CA0",
};

export type RMColorKey = keyof typeof RM_COLORS;
export const rmColor = (c: string) => RM_COLORS[c as RMColorKey] ?? c;

// ── Camera Wrapper (Continuous Slow Push-In + Stamp Shake + Vignette) ────────
export const RMCamera: React.FC<{
  dur: number;
  zoomFrom?: number;
  zoomTo?: number;
  panX?: [number, number];
  panY?: [number, number];
  shakeAt?: number;
  shakeAmp?: number;
  whipOut?: boolean;
  children: React.ReactNode;
}> = ({
  dur,
  zoomFrom = 1.0,
  zoomTo = 1.07,
  panX = [0, 0],
  panY = [0, 0],
  shakeAt = -999,
  shakeAmp = 16,
  whipOut = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const u = clamp(frame / Math.max(1, dur));
  const zoom = lerp(zoomFrom, zoomTo, M.smooth(u));
  const px = lerp(panX[0], panX[1], M.smooth(u));
  const py = lerp(panY[0], panY[1], M.smooth(u));
  const sk = impactShake(frame, shakeAt, shakeAmp);

  // Optional 5-frame whip-pan out at the very end of the shot
  const whipX =
    whipOut && frame >= dur - 6
      ? -M.easeIn((frame - (dur - 6)) / 6) * 1920
      : 0;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", backgroundColor: "#0e101c" }}>
      <div
        style={{
          width: "100%",
          height: "100%",
          transformOrigin: "50% 50%",
          transform: `translate(${px + sk.x + whipX}px, ${py + sk.y}px) scale(${zoom}) rotate(${sk.rot}deg)`,
          willChange: "transform",
        }}
      >
        {children}
      </div>
      {/* Subtle cinematic vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0) 62%, rgba(10,12,24,0.38) 100%)",
        }}
      />
    </div>
  );
};

// ── Night Lighting Pool Overlay (Multiply Darkness + Warm Lamp Pools) ────────
export const RMNightLighting: React.FC<{
  pools: Array<{ x: number; y: number; r: number; warm?: boolean }>;
  opacity?: number;
}> = ({ pools, opacity = 0.52 }) => (
  <g pointerEvents="none">
    <defs>
      <mask id="rmNightMask">
        <rect width={1920} height={1080} fill="#ffffff" />
        {pools.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.r} fill="#000000" opacity={0.82} />
        ))}
      </mask>
      {pools.map((p, i) => (
        <radialGradient key={`wg_${i}`} id={`rmWarm_${i}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={p.warm === false ? "#93c5fd" : "#fde68a"} stopOpacity="0.28" />
          <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
        </radialGradient>
      ))}
    </defs>
    <rect width={1920} height={1080} fill="#18214a" opacity={opacity} mask="url(#rmNightMask)" />
    {pools.map((p, i) => (
      <circle key={`glow_${i}`} cx={p.x} cy={p.y} r={p.r * 1.15} fill={`url(#rmWarm_${i})`} />
    ))}
  </g>
);

// ── ReachMora Round-Head Cel-Shaded Puppet ───────────────────────────────────
export type RMEmotion =
  | "neutral"
  | "happy"
  | "smug"
  | "shocked"
  | "nervous"
  | "sad"
  | "angry"
  | "thinking"
  | "excited"
  | "greedy";

export type RMPose =
  | "idle"
  | "present"
  | "explain"
  | "think"
  | "celebrate"
  | "shrug"
  | "point"
  | "facepalm"
  | "stressed"
  | "arms_crossed";

export interface RMPuppetProps {
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  skin?: string;
  outfit?: "suit" | "hoodie" | "sweater" | "dress" | "tshirt";
  color?: string;
  tie?: string;
  hair?: "short" | "slick" | "bun" | "long" | "curly" | "bald";
  hairColor?: string;
  hat?: "none" | "fedora" | "cap";
  hatColor?: string;
  glasses?: boolean;
  moustache?: boolean;
  beard?: boolean;
  emotion?: RMEmotion;
  pose?: RMPose;
  talk?: boolean;
  seed?: number;
}

export const ReachMoraPuppet: React.FC<RMPuppetProps> = ({
  x,
  y,
  scale = 1,
  facing = 1,
  skin = "#F4CFAF",
  outfit = "suit",
  color = "#3B4660",
  tie = "#C8242C",
  hair = "slick",
  hairColor = "#2B211E",
  hat = "none",
  hatColor = "#2A3042",
  glasses = false,
  moustache = false,
  beard = false,
  emotion = "neutral",
  pose = "idle",
  talk = false,
  seed = 1,
}) => {
  const frame = useCurrentFrame();
  const life = idleLife(frame, seed);
  const blink = blinkAt(frame, seed);
  const mouthOpen = talk ? Math.abs(Math.sin(frame * 0.62 + seed)) > 0.35 : false;

  // Arm endpoints by pose (origin at feet y=0, shoulders y=-270)
  const shY = -268 + life.bob * 0.5;
  let lArm = `M -56 ${shY} Q -92 ${shY + 65} -74 ${shY + 132}`;
  let rArm = `M 56 ${shY} Q 92 ${shY + 65} 74 ${shY + 132}`;

  if (pose === "present") {
    lArm = `M -56 ${shY} Q -95 ${shY + 60} -68 ${shY + 115}`;
    rArm = `M 56 ${shY} Q 112 ${shY + 28} 165 ${shY - 22}`;
  } else if (pose === "explain") {
    const wave = Math.sin(frame * 0.3) * 14;
    lArm = `M -56 ${shY} Q -118 ${shY + 25} -135 ${shY - 12 + wave}`;
    rArm = `M 56 ${shY} Q 118 ${shY + 25} 135 ${shY - 12 - wave}`;
  } else if (pose === "think") {
    lArm = `M -56 ${shY} Q -90 ${shY + 65} -64 ${shY + 115}`;
    rArm = `M 56 ${shY} Q 108 ${shY + 12} 42 ${shY - 56}`;
  } else if (pose === "celebrate") {
    const j = Math.sin(frame * 0.4) * 12;
    lArm = `M -56 ${shY} Q -110 ${shY - 45} -125 ${shY - 115 + j}`;
    rArm = `M 56 ${shY} Q 110 ${shY - 45} 125 ${shY - 115 - j}`;
  } else if (pose === "point") {
    lArm = `M -56 ${shY} Q -84 ${shY + 60} -58 ${shY + 118}`;
    rArm = `M 56 ${shY} Q 125 ${shY - 10} 195 ${shY - 24}`;
  } else if (pose === "shrug") {
    lArm = `M -56 ${shY} Q -118 ${shY + 35} -138 ${shY - 25}`;
    rArm = `M 56 ${shY} Q 118 ${shY + 35} 138 ${shY - 25}`;
  } else if (pose === "facepalm") {
    lArm = `M -56 ${shY} Q -88 ${shY + 65} -68 ${shY + 120}`;
    rArm = `M 56 ${shY} Q 96 ${shY - 25} 18 ${shY - 98}`;
  } else if (pose === "stressed") {
    lArm = `M -56 ${shY} Q -120 ${shY - 30} -68 ${shY - 105}`;
    rArm = `M 56 ${shY} Q 120 ${shY - 30} 68 ${shY - 105}`;
  } else if (pose === "arms_crossed") {
    lArm = `M -56 ${shY} Q -92 ${shY + 52} 28 ${shY + 58}`;
    rArm = `M 56 ${shY} Q 92 ${shY + 52} -28 ${shY + 64}`;
  }

  return (
    <g transform={`translate(${x}, ${y}) scale(${facing * scale}, ${scale})`}>
      {/* Contact Shadow */}
      <ellipse cx={0} cy={4} rx={76} ry={16} fill="rgba(12,14,26,0.34)" />

      {/* Legs & Shoes */}
      <g stroke={RM_INK} strokeWidth={12} strokeLinecap="round">
        <line x1={-28} y1={-118} x2={-32} y2={-6} />
        <line x1={28} y1={-118} x2={32} y2={-6} />
      </g>
      <ellipse cx={-24} cy={-4} rx={24} ry={11} fill="#1E1C24" stroke={RM_INK} strokeWidth={5} />
      <ellipse cx={40} cy={-4} rx={24} ry={11} fill="#1E1C24" stroke={RM_INK} strokeWidth={5} />

      {/* Arms (Uniform Ink + Skin Hands) */}
      <path d={lArm} fill="none" stroke={RM_INK} strokeWidth={14} strokeLinecap="round" />
      <path d={lArm} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" />
      <path d={rArm} fill="none" stroke={RM_INK} strokeWidth={14} strokeLinecap="round" />
      <path d={rArm} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" />

      {/* Cel-Shaded Torso with 1 Hard Shadow */}
      <g transform={`translate(0, ${life.bob * 0.5})`}>
        {outfit === "dress" ? (
          <path
            d="M -52 -282 L 52 -282 L 78 -98 L -78 -98 Z"
            fill={color}
            stroke={RM_INK}
            strokeWidth={RM_LW}
            strokeLinejoin="round"
          />
        ) : (
          <rect
            x={-64}
            y={-288}
            width={128}
            height={178}
            rx={44}
            fill={color}
            stroke={RM_INK}
            strokeWidth={RM_LW}
          />
        )}
        {/* Hard Right-Side Cel Shadow */}
        <path
          d="M 24 -286 Q 62 -282 62 -242 L 62 -152 Q 62 -112 24 -112 L 24 -286 Z"
          fill="rgba(0,0,0,0.18)"
        />
        {/* Suit Shirt + Tie */}
        {outfit === "suit" && (
          <g>
            <polygon points="-24,-288 24,-288 0,-212" fill="#FFFFFF" stroke={RM_INK} strokeWidth={4.5} strokeLinejoin="round" />
            {tie !== "none" && (
              <polygon points="-7,-276 7,-276 11,-222 0,-206 -11,-222" fill={tie} stroke={RM_INK} strokeWidth={3.5} strokeLinejoin="round" />
            )}
          </g>
        )}
        {outfit === "hoodie" && (
          <path d="M -26 -286 Q 0 -254 26 -286" fill="none" stroke={RM_INK} strokeWidth={4.5} />
        )}
      </g>

      {/* Round-Head Cel-Shaded Head */}
      <g transform={`translate(0, ${-366 + life.bob}) rotate(${life.headTilt})`}>
        <circle cx={0} cy={0} r={86} fill={skin} stroke={RM_INK} strokeWidth={RM_LW} />
        {/* Hard Crescent Cel Shadow on Head */}
        <path
          d="M 38 -76 A 86 86 0 0 1 38 76 A 64 76 0 0 0 38 -76 Z"
          fill="rgba(0,0,0,0.12)"
        />

        {/* Hair Styles */}
        {hair === "slick" && (
          <path
            d="M -84 -16 C -80 -95, 76 -98, 84 -18 C 52 -46, -24 -42, -84 -16 Z"
            fill={hairColor}
            stroke={RM_INK}
            strokeWidth={RM_LW}
            strokeLinejoin="round"
          />
        )}
        {hair === "short" && (
          <path
            d="M -82 -14 C -74 -92, 74 -92, 82 -14 Q 32 -44 -20 -36 Q -55 -30 -82 -14 Z"
            fill={hairColor}
            stroke={RM_INK}
            strokeWidth={RM_LW}
          />
        )}
        {hair === "bun" && (
          <g>
            <circle cx={-12} cy={-96} r={30} fill={hairColor} stroke={RM_INK} strokeWidth={RM_LW} />
            <path d="M -82 -18 C -72 -92, 72 -92, 82 -18 Q 0 -46 -82 -18 Z" fill={hairColor} stroke={RM_INK} strokeWidth={RM_LW} />
          </g>
        )}
        {hair === "curly" && (
          <g fill={hairColor} stroke={RM_INK} strokeWidth={5}>
            <circle cx={-56} cy={-64} r={28} />
            <circle cx={-16} cy={-82} r={32} />
            <circle cx={32} cy={-78} r={30} />
            <circle cx={64} cy={-54} r={26} />
          </g>
        )}

        {/* Facial Expressions */}
        <g transform="translate(14, 4)">
          {/* Eyes */}
          {blink > 0.6 ? (
            <g stroke={RM_INK} strokeWidth={5.5} strokeLinecap="round">
              <line x1={-34} y1={-12} x2={-12} y2={-12} />
              <line x1={14} y1={-12} x2={36} y2={-12} />
            </g>
          ) : emotion === "shocked" || emotion === "nervous" ? (
            <g>
              <circle cx={-22} cy={-14} r={16} fill="#FFFFFF" stroke={RM_INK} strokeWidth={5} />
              <circle cx={24} cy={-14} r={16} fill="#FFFFFF" stroke={RM_INK} strokeWidth={5} />
              <circle cx={-20} cy={-14} r={5} fill={RM_INK} />
              <circle cx={26} cy={-14} r={5} fill={RM_INK} />
            </g>
          ) : emotion === "greedy" ? (
            <g fontFamily="'Montserrat', sans-serif" fontWeight={900} fontSize={36} fill="#16a34a" stroke={RM_INK} strokeWidth={1.5} textAnchor="middle">
              <text x={-22} y={-2}>$</text>
              <text x={24} y={-2}>$</text>
            </g>
          ) : (
            <g>
              <circle cx={-22} cy={-14} r={8.5} fill={RM_INK} />
              <circle cx={24} cy={-14} r={8.5} fill={RM_INK} />
              <circle cx={-25} cy={-17} r={3} fill="#FFFFFF" />
              <circle cx={21} cy={-17} r={3} fill="#FFFFFF" />
            </g>
          )}

          {/* Eyebrows */}
          {emotion === "smug" && (
            <g stroke={RM_INK} strokeWidth={5.5} strokeLinecap="round">
              <path d="M -38 -34 Q -22 -42 -8 -30" fill="none" />
              <path d="M 10 -34 Q 24 -48 40 -34" fill="none" />
            </g>
          )}
          {emotion === "angry" && (
            <g stroke={RM_INK} strokeWidth={6} strokeLinecap="round">
              <line x1={-38} y1={-38} x2={-8} y2={-26} />
              <line x1={40} y1={-38} x2={10} y2={-26} />
            </g>
          )}
          {(emotion === "sad" || emotion === "nervous") && (
            <g stroke={RM_INK} strokeWidth={5} strokeLinecap="round">
              <line x1={-38} y1={-28} x2={-10} y2={-38} />
              <line x1={40} y1={-28} x2={12} y2={-38} />
            </g>
          )}

          {/* Glasses */}
          {glasses && (
            <g fill="rgba(255,255,255,0.22)" stroke={RM_INK} strokeWidth={4.5}>
              <circle cx={-22} cy={-14} r={20} />
              <circle cx={24} cy={-14} r={20} />
              <line x1={-2} y1={-14} x2={4} y2={-14} />
            </g>
          )}

          {/* Moustache */}
          {moustache && (
            <path
              d="M -26 14 Q -12 2 2 12 Q 16 2 30 14 Q 14 22 2 16 Q -10 22 -26 14 Z"
              fill={hairColor}
              stroke={RM_INK}
              strokeWidth={3.5}
              strokeLinejoin="round"
            />
          )}

          {/* Mouth (with optional automatic lip-sync when talk=true) */}
          {mouthOpen ? (
            <ellipse cx={2} cy={28} rx={15} ry={11} fill="#881337" stroke={RM_INK} strokeWidth={4.5} />
          ) : emotion === "happy" || emotion === "excited" || emotion === "greedy" ? (
            <path d="M -22 20 Q 2 44 26 20 Z" fill="#FFFFFF" stroke={RM_INK} strokeWidth={4.5} strokeLinejoin="round" />
          ) : emotion === "smug" ? (
            <path d="M -14 26 Q 6 34 26 18" fill="none" stroke={RM_INK} strokeWidth={5} strokeLinecap="round" />
          ) : emotion === "shocked" ? (
            <ellipse cx={2} cy={28} rx={12} ry={16} fill="#334155" stroke={RM_INK} strokeWidth={5} />
          ) : emotion === "sad" || emotion === "nervous" || emotion === "angry" ? (
            <path d="M -16 34 Q 2 20 20 34" fill="none" stroke={RM_INK} strokeWidth={5} strokeLinecap="round" />
          ) : (
            <line x1={-14} y1={26} x2={18} y2={24} stroke={RM_INK} strokeWidth={5} strokeLinecap="round" />
          )}
        </g>

        {/* Beard */}
        {beard && (
          <path
            d="M -68 24 Q 0 112 68 24 Q 28 52 -28 52 Z"
            fill={hairColor}
            stroke={RM_INK}
            strokeWidth={5}
            opacity={0.92}
          />
        )}

        {/* Fedora / Cap Hats */}
        {hat === "fedora" && (
          <g transform="translate(0, -68) rotate(-4)">
            <ellipse cx={0} cy={14} rx={112} ry={18} fill={hatColor} stroke={RM_INK} strokeWidth={RM_LW} />
            <path d="M -68 12 L -52 -54 Q 0 -64 52 -54 L 68 12 Z" fill={hatColor} stroke={RM_INK} strokeWidth={RM_LW} strokeLinejoin="round" />
            <rect x={-64} y={-8} width={128} height={18} fill={RM_COLORS.gold} stroke={RM_INK} strokeWidth={4} />
          </g>
        )}
        {hat === "cap" && (
          <g transform="translate(0, -62)">
            <path d="M -78 10 C -72 -58, 72 -58, 78 10 Z" fill={hatColor} stroke={RM_INK} strokeWidth={RM_LW} />
            <path d="M -52 10 L 106 14 Q 88 -4 34 -4 Z" fill={hatColor} stroke={RM_INK} strokeWidth={5} />
          </g>
        )}

        {/* Emotion Sweat Drop / Sparkles */}
        {emotion === "nervous" && (
          <path
            d={`M -72 ${-30 + (frame % 18) * 1.4} Q -84 ${-10 + (frame % 18) * 1.4} -72 ${-2 + (frame % 18) * 1.4} Q -60 ${-10 + (frame % 18) * 1.4} -72 ${-30 + (frame % 18) * 1.4} Z`}
            fill="#7FC8F8"
            stroke={RM_INK}
            strokeWidth={3.5}
          />
        )}
        {(emotion === "excited" || emotion === "greedy") && (
          <g fill={RM_COLORS.gold} stroke={RM_INK} strokeWidth={3}>
            <polygon points="-98,-60 -90,-42 -72,-34 -90,-26 -98,-8 -106,-26 -124,-34 -106,-42" />
            <polygon points="104,-52 110,-40 122,-34 110,-28 104,-16 98,-28 86,-34 98,-40" />
          </g>
        )}
      </g>
    </g>
  );
};

// ── ReachMora Signature Graphic Effects ──────────────────────────────────────

export const PopLabel: React.FC<{
  text: string;
  x: number;
  y: number;
  atFrame?: number;
  color?: string;
  size?: number;
  rot?: number;
}> = ({ text, x, y, atFrame = 0, color = "lime", size = 104, rot = -5 }) => {
  const frame = useCurrentFrame();
  if (frame < atFrame) return null;
  const sc = M.pop((frame - atFrame) / 9);
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(${sc}) skewX(-10)`}>
      <text
        x={0}
        y={0}
        textAnchor="middle"
        fontFamily="'Montserrat', 'Arial Black', sans-serif"
        fontWeight={900}
        fontSize={size}
        fill={rmColor(color)}
        stroke={RM_INK}
        strokeWidth={18}
        strokeLinejoin="round"
        paintOrder="stroke fill"
      >
        {text}
      </text>
    </g>
  );
};

export const RubberStamp: React.FC<{
  text: string;
  x: number;
  y: number;
  atFrame: number;
  color?: string;
  size?: number;
  rot?: number;
}> = ({ text, x, y, atFrame, color = "red", size = 128, rot = -11 }) => {
  const frame = useCurrentFrame();
  if (frame < atFrame) return null;
  const u = clamp((frame - atFrame) / 6);
  const sc = 2.6 - 1.6 * M.easeOut(u);
  const alpha = clamp((frame - atFrame) / 4);
  const col = rmColor(color);
  const boxW = Math.max(420, text.length * size * 0.66 + 90);
  const boxH = size * 1.38;

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(${sc})`} opacity={alpha}>
      <rect x={-boxW / 2} y={-boxH / 2} width={boxW} height={boxH} rx={18} fill="rgba(255,255,255,0.08)" stroke={col} strokeWidth={14} />
      <rect x={-boxW / 2 + 16} y={-boxH / 2 + 16} width={boxW - 32} height={boxH - 32} rx={10} fill="none" stroke={col} strokeWidth={5} />
      <text
        x={0}
        y={size * 0.34}
        textAnchor="middle"
        fontFamily="'Montserrat', 'Impact', sans-serif"
        fontWeight={900}
        fontSize={size}
        fill={col}
        letterSpacing="0.06em"
      >
        {text}
      </text>
    </g>
  );
};

export const LocationTag: React.FC<{ text: string; atFrame?: number }> = ({
  text,
  atFrame = 4,
}) => {
  const frame = useCurrentFrame();
  if (frame < atFrame) return null;
  const a = M.easeOut((frame - atFrame) / 10);
  const w = text.length * 26 + 76;
  return (
    <g transform={`translate(${70 - 60 * (1 - a)}, 950)`} opacity={a}>
      <rect x={0} y={-48} width={w} height={68} rx={10} fill="rgba(10,12,26,0.86)" stroke={RM_INK} strokeWidth={4} />
      <rect x={0} y={-48} width={12} height={68} rx={3} fill={RM_COLORS.gold} />
      <text x={36} y={0} fontFamily="'Montserrat', sans-serif" fontWeight={900} fontSize={38} fill={RM_COLORS.cream}>
        {text}
      </text>
    </g>
  );
};

export const LowerThird: React.FC<{
  name: string;
  sub: string;
  atFrame?: number;
}> = ({ name, sub, atFrame = 6 }) => {
  const frame = useCurrentFrame();
  if (frame < atFrame) return null;
  const sc = M.back((frame - atFrame) / 12, 1.4);
  const w = Math.max(name.length * 42, sub.length * 24, 420) + 90;
  return (
    <g transform={`translate(90, 915) scale(${sc})`}>
      <rect x={0} y={-76} width={w} height={148} rx={10} fill="#0D0F1E" stroke={RM_INK} strokeWidth={5} />
      <rect x={4} y={-72} width={18} height={140} fill={RM_COLORS.gold} />
      <text x={44} y={-2} fontFamily="'Montserrat', sans-serif" fontWeight={900} fontSize={62} fill={RM_COLORS.cream}>
        {name}
      </text>
      <text x={46} y={48} fontFamily="'Montserrat', sans-serif" fontWeight={800} fontSize={32} fill={RM_COLORS.gold} letterSpacing="0.08em">
        {sub}
      </text>
    </g>
  );
};

export const RedMarkerRing: React.FC<{
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  atFrame: number;
}> = ({ cx, cy, rx, ry, atFrame }) => {
  const frame = useCurrentFrame();
  if (frame < atFrame) return null;
  const u = M.easeOut((frame - atFrame) / 14);
  const perim = 2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2);
  return (
    <ellipse
      cx={cx}
      cy={cy}
      rx={rx}
      ry={ry}
      fill="none"
      stroke={RM_COLORS.red}
      strokeWidth={14}
      strokeLinecap="round"
      strokeDasharray={perim}
      strokeDashoffset={perim * (1 - u * 0.96)}
      transform={`rotate(-8, ${cx}, ${cy})`}
    />
  );
};

export const ChapterCard: React.FC<{
  title: string;
  sub?: string;
  dur: number;
}> = ({ title, sub, dur }) => {
  const frame = useCurrentFrame();
  const words = title.split(/\s+/);
  const visibleCount = Math.min(words.length, Math.floor((frame / Math.max(1, dur * 0.65)) * words.length) + 1);
  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", display: "block" }}>
      <rect width={1920} height={1080} fill="#0F1016" />
      {sub && (
        <text
          x={960}
          y={415}
          textAnchor="middle"
          fontFamily="'Montserrat', sans-serif"
          fontWeight={800}
          fontSize={42}
          fill={RM_COLORS.gold}
          letterSpacing="0.18em"
          opacity={M.easeOut(frame / 10)}
        >
          {sub}
        </text>
      )}
      <text
        x={960}
        y={565}
        textAnchor="middle"
        fontFamily="'Montserrat', 'Georgia', serif"
        fontWeight={900}
        fontSize={106}
        fill="#FFFFFF"
      >
        {words.slice(0, visibleCount).join(" ")}
      </text>
    </svg>
  );
};

// ── Iconic ReachMora Polaroid Freeze Ending ──────────────────────────────────
export const PolaroidFreeze: React.FC<{
  atFrame: number;
  caption: string;
  ringX?: number;
  ringY?: number;
  children: React.ReactNode;
}> = ({ atFrame, caption, ringX = 960, ringY = 470, children }) => {
  const frame = useCurrentFrame();
  if (frame < atFrame) return <>{children}</>;

  const local = frame - atFrame;
  const flash = Math.max(0, 1 - local / 7);
  const settle = M.back(local / 14, 1.4);
  const sc = lerp(1.0, 0.72, M.easeOut(local / 12));
  const rot = lerp(0, -4.5, M.easeOut(local / 12));

  return (
    <g>
      <rect width={1920} height={1080} fill="#141726" />
      <g transform={`translate(960, 505) rotate(${rot}) scale(${sc * (0.94 + settle * 0.06)}) translate(-960, -540)`}>
        {/* White Polaroid Paper Border */}
        <rect x={-55} y={-55} width={2030} height={1330} rx={18} fill="#FFFDF7" stroke={RM_INK} strokeWidth={12} />
        <g>{children}</g>
        <RedMarkerRing cx={ringX} cy={ringY} rx={175} ry={175} atFrame={atFrame + 8} />
        {/* Handwritten Payoff Caption at Bottom of Polaroid */}
        <text
          x={960}
          y={1210}
          textAnchor="middle"
          fontFamily="'Montserrat', sans-serif"
          fontWeight={900}
          fontSize={82}
          fill={RM_INK}
        >
          {caption}
        </text>
      </g>
      {flash > 0.01 && <rect width={1920} height={1080} fill="#FFFFFF" opacity={flash} />}
    </g>
  );
};

// ── Bottom Crisp Caption Bar (Optional, Vietnamese-ready) ────────────────────
export const RMSubtitle: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = interpolate(frame, [0, Math.round(fps * 0.14)], [0.94, 1], {
    extrapolateRight: "clamp",
  });
  if (!text) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        right: 90,
        bottom: 34,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      <div
        style={{
          fontFamily: "'Montserrat', 'Helvetica Neue', Arial, sans-serif",
          fontWeight: 900,
          fontSize: 34,
          lineHeight: 1.25,
          textAlign: "center",
          color: "#FFF6DC",
          backgroundColor: "rgba(18, 20, 32, 0.78)",
          padding: "10px 26px",
          borderRadius: 14,
          border: "3px solid #18161B",
          transform: `scale(${pop})`,
          boxShadow: "0 6px 18px rgba(0,0,0,0.45)",
        }}
      >
        {text}
      </div>
    </div>
  );
};

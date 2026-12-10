import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// ── Motion & Easing Helpers ──────────────────────────────────────────────────

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
export const easeInOutCubic = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
export const easeOutBack = (t: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  const x = clamp01(t);
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

// ── Camera Wrapper (100% Pure 2D Smooth Pan / Zoom / Shake) ──────────────────

export const CinemaCamera: React.FC<{
  zoom?: number;
  x?: number;
  y?: number;
  rotate?: number;
  shake?: number;
  children: React.ReactNode;
}> = ({ zoom = 1, x = 0, y = 0, rotate = 0, shake = 0, children }) => {
  const frame = useCurrentFrame();
  const sx = shake > 0 ? Math.sin(frame * 2.7) * shake * 14 : 0;
  const sy = shake > 0 ? Math.cos(frame * 3.3) * shake * 10 : 0;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        backgroundColor: "#0b1020",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          transformOrigin: "50% 50%",
          transform: `translate(${x + sx}px, ${y + sy}px) scale(${zoom}) rotate(${rotate}deg)`,
          willChange: "transform",
        }}
      >
        {children}
      </div>
    </div>
  );
};

// ── Viral Bold Word-Synced Captions ──────────────────────────────────────────

export type WordTiming = { w: string; start: number; end: number };

export const CinemaCaption: React.FC<{
  words?: WordTiming[];
  fallbackText?: string;
  shotStartSec?: number;
}> = ({ words, fallbackText = "", shotStartSec = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = shotStartSec + frame / fps;

  let activeText = "";
  let popScale = 1;

  if (words && words.length > 0) {
    // Group words into punchy 2-word chunks (or 1 long word) just like viral Shorts
    let activeIdx = words.findIndex((w) => t >= w.start - 0.04 && t <= w.end + 0.08);
    if (activeIdx === -1) {
      activeIdx = words.reduce((best, w, i) => (t >= w.start ? i : best), 0);
    }
    const chunkStart = Math.floor(activeIdx / 2) * 2;
    const chunk = words.slice(chunkStart, chunkStart + 2);
    activeText = chunk.map((c) => c.w).join(" ");
    const firstWordStart = chunk[0]?.start ?? t;
    const elapsedFrames = Math.max(0, (t - firstWordStart) * fps);
    popScale = interpolate(
      spring({ frame: elapsedFrames, fps, config: { damping: 14, stiffness: 280, mass: 0.5 } }),
      [0, 1],
      [0.86, 1],
    );
  } else {
    activeText = fallbackText;
  }

  if (!activeText) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        bottom: 430,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      <div
        style={{
          fontFamily: "'Montserrat', 'Inter', 'Helvetica Neue', Arial, sans-serif",
          fontWeight: 900,
          fontSize: 64,
          lineHeight: 1.12,
          textAlign: "center",
          color: "#ffffff",
          letterSpacing: "-0.01em",
          transform: `scale(${popScale})`,
          WebkitTextStroke: "14px #0e131f",
          paintOrder: "stroke fill",
          textShadow: "0 8px 22px rgba(0, 0, 0, 0.55)",
        }}
      >
        {activeText}
      </div>
    </div>
  );
};

// ── Articulated 2-Bone IK Stick-Capsule Character Rig ────────────────────────

export type CharacterMood =
  | "neutral"
  | "grin"
  | "happy"
  | "happyArc"
  | "frown"
  | "suspicious"
  | "shock"
  | "terrified"
  | "sad"
  | "ghost";

export type CharacterHair =
  | "spiky"
  | "blueCap"
  | "yellowCap"
  | "blackCap"
  | "grandma"
  | "pilot"
  | "officeSpiky"
  | "beanie";

export type CharacterPose = "idle" | "walk" | "sit" | "stepIn" | "slouch";

export type ArmMode =
  | "relaxed"
  | "swing"
  | "holdPhone"
  | "holdCoffee"
  | "holdSign"
  | "pointRight"
  | "pointLeft"
  | "wave"
  | "typing"
  | "chopsticks";

export interface VectorCharacterProps {
  x?: number;
  y?: number;
  scale?: number;
  facing?: 1 | -1;
  shirtColor?: string;
  shirtDark?: string;
  hair?: CharacterHair;
  mood?: CharacterMood;
  pose?: CharacterPose;
  armMode?: ArmMode;
  walkSpeed?: number;
  lookX?: number; // -1..1
  lookY?: number; // -1..1
  hasBadge?: boolean;
  opacity?: number;
  seed?: number;
  signText?: [string, string];
}

const INK = "#222736";

export const VectorCharacter: React.FC<VectorCharacterProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  facing = 1,
  shirtColor = "#8c68c9",
  shirtDark = "#6d4aa8",
  hair = "spiky",
  mood = "neutral",
  pose = "idle",
  armMode = "relaxed",
  walkSpeed = 1,
  lookX = 0,
  lookY = 0,
  hasBadge = true,
  opacity = 1,
  seed = 1,
  signText = ["WILL FLY", "FOR FOOD"],
}) => {
  const frame = useCurrentFrame();
  const uid = `vc_${seed}_${hair}`;

  // Organic breathing & micro-acting
  const breath = Math.sin(frame * 0.11 + seed * 1.7) * 2.2;
  const walkPhase = frame * 0.24 * walkSpeed + seed;
  const isWalking = pose === "walk";
  const walkBounce = isWalking ? Math.abs(Math.sin(walkPhase)) * -8 : 0;

  // Periodic natural blink (~every 95 frames)
  const blinkCycle = (frame + seed * 37) % 96;
  const isBlinking =
    mood !== "shock" &&
    mood !== "terrified" &&
    mood !== "happyArc" &&
    mood !== "ghost" &&
    blinkCycle >= 91 &&
    blinkCycle <= 95;

  // Subtle head tilt synced to breath or walk
  const headTilt =
    pose === "slouch"
      ? 9
      : mood === "suspicious"
        ? -4
        : mood === "terrified"
          ? Math.sin(frame * 1.1) * 2.5
          : Math.sin(frame * 0.07 + seed) * 2.4;

  // 2-bone Leg Kinematics (origin at feet y = 0, hips at y = -112)
  const hipY = pose === "sit" ? -92 : -112 + walkBounce;
  const torsoTopY = hipY - 110;
  const headCenterY = torsoTopY - 56 + breath * 0.6;

  // Compute Left & Right leg knee + foot positions
  let lKnee = { x: -14, y: -56 };
  let lFoot = { x: -16, y: 0 };
  let rKnee = { x: 14, y: -56 };
  let rFoot = { x: 16, y: 0 };

  if (pose === "walk") {
    const sL = Math.sin(walkPhase);
    const sR = Math.sin(walkPhase + Math.PI);
    const liftL = Math.max(0, Math.cos(walkPhase)) * 18;
    const liftR = Math.max(0, Math.cos(walkPhase + Math.PI)) * 18;
    lFoot = { x: sL * 34, y: -liftL };
    rFoot = { x: sR * 34, y: -liftR };
    lKnee = { x: sL * 22 + 10, y: (hipY + lFoot.y) * 0.5 - liftL * 0.3 };
    rKnee = { x: sR * 22 + 10, y: (hipY + rFoot.y) * 0.5 - liftR * 0.3 };
  } else if (pose === "stepIn") {
    const step = Math.sin(frame * 0.18) * 14;
    lFoot = { x: -18, y: 0 };
    lKnee = { x: -14, y: -56 };
    rFoot = { x: 26 + step, y: -12 };
    rKnee = { x: 22 + step * 0.6, y: -62 };
  } else if (pose === "sit") {
    lKnee = { x: 34, y: hipY + 12 };
    lFoot = { x: 36, y: -6 };
    rKnee = { x: 46, y: hipY + 12 };
    rFoot = { x: 48, y: -6 };
  } else if (pose === "slouch") {
    lKnee = { x: -16, y: -52 };
    lFoot = { x: -18, y: 0 };
    rKnee = { x: 18, y: -52 };
    rFoot = { x: 16, y: 0 };
  }

  // Compute Arm Kinematics (shoulders at y = torsoTopY + 26)
  const shY = torsoTopY + 26 + breath * 0.5;
  let bElbow = { x: -34, y: shY + 34 };
  let bHand = { x: -30, y: shY + 68 };
  let fElbow = { x: 34, y: shY + 34 };
  let fHand = { x: 30, y: shY + 68 };

  if (armMode === "swing" || (pose === "walk" && armMode === "relaxed")) {
    const sw = Math.sin(walkPhase) * 24;
    bElbow = { x: -24 - sw * 0.5, y: shY + 32 };
    bHand = { x: -20 - sw, y: shY + 62 };
    fElbow = { x: 24 + sw * 0.5, y: shY + 32 };
    fHand = { x: 20 + sw, y: shY + 62 };
  } else if (armMode === "holdPhone") {
    bElbow = { x: -28, y: shY + 38 };
    bHand = { x: -22, y: shY + 68 };
    fElbow = { x: 34, y: shY + 36 };
    fHand = { x: 54, y: shY + 12 };
  } else if (armMode === "holdCoffee") {
    bElbow = { x: -28, y: shY + 36 };
    bHand = { x: -24, y: shY + 66 };
    fElbow = { x: 34, y: shY + 34 };
    fHand = { x: 52, y: shY + 22 };
  } else if (armMode === "pointRight") {
    bElbow = { x: -28, y: shY + 36 };
    bHand = { x: -22, y: shY + 66 };
    fElbow = { x: 46, y: shY + 6 };
    fHand = { x: 96, y: shY - 2 };
  } else if (armMode === "pointLeft") {
    bElbow = { x: -46, y: shY + 6 };
    bHand = { x: -96, y: shY - 2 };
    fElbow = { x: 28, y: shY + 36 };
    fHand = { x: 22, y: shY + 66 };
  } else if (armMode === "wave") {
    const wv = Math.sin(frame * 0.35) * 14;
    bElbow = { x: -28, y: shY + 36 };
    bHand = { x: -22, y: shY + 66 };
    fElbow = { x: 44, y: shY + 8 };
    fHand = { x: 58 + wv, y: shY - 34 };
  } else if (armMode === "typing") {
    const tp = Math.sin(frame * 0.6) * 5;
    bElbow = { x: 26, y: shY + 26 };
    bHand = { x: 58, y: shY + 24 + tp };
    fElbow = { x: 34, y: shY + 28 };
    fHand = { x: 64, y: shY + 26 - tp };
  } else if (armMode === "chopsticks") {
    const ch = Math.sin(frame * 0.25) * 6;
    bElbow = { x: -26, y: shY + 34 };
    bHand = { x: -16, y: shY + 54 };
    fElbow = { x: 36, y: shY + 24 };
    fHand = { x: 58, y: shY + 14 + ch };
  } else if (armMode === "holdSign") {
    bElbow = { x: 24, y: shY + 24 };
    bHand = { x: 54, y: shY + 18 };
    fElbow = { x: 34, y: shY + 32 };
    fHand = { x: 62, y: shY + 28 };
  }

  const isGhost = mood === "ghost";
  const bodyOpacity = isGhost ? 0.82 : opacity;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${facing * scale}, ${scale})`}
      opacity={bodyOpacity}
    >
      <defs>
        <radialGradient id={`${uid}_head`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor={isGhost ? "#e8fcff" : "#ffffff"} />
          <stop offset="72%" stopColor={isGhost ? "#c0f0ff" : "#f6f8fc"} />
          <stop offset="100%" stopColor={isGhost ? "#8ad8f8" : "#dce4f0"} />
        </radialGradient>
        <linearGradient id={`${uid}_shirt`} x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stopColor={shirtColor} />
          <stop offset="75%" stopColor={shirtColor} />
          <stop offset="100%" stopColor={shirtDark} />
        </linearGradient>
      </defs>

      {/* Soft ground shadow */}
      {!isGhost && (
        <ellipse cx={pose === "sit" ? 16 : 0} cy={4} rx={42} ry={9} fill="rgba(15,23,42,0.22)" />
      )}

      {/* Ghost glowing tail instead of legs */}
      {isGhost ? (
        <path
          d={`M -34 ${torsoTopY + 10} Q -40 ${torsoTopY + 95} 0 ${torsoTopY + 145} Q 40 ${torsoTopY + 95} 34 ${torsoTopY + 10} Z`}
          fill="rgba(180,240,255,0.45)"
          stroke="rgba(220,250,255,0.8)"
          strokeWidth={3}
        />
      ) : (
        <>
          {/* Back Arm */}
          <path
            d={`M -20 ${shY} Q ${bElbow.x} ${bElbow.y} ${bHand.x} ${bHand.y}`}
            fill="none"
            stroke={INK}
            strokeWidth={7.5}
            strokeLinecap="round"
          />

          {/* Legs (2-bone articulated with shoes) */}
          <g stroke={INK} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d={`M -11 ${hipY} L ${lKnee.x} ${lKnee.y} L ${lFoot.x} ${lFoot.y} L ${lFoot.x + 15} ${lFoot.y}`} />
            <path d={`M 11 ${hipY} L ${rKnee.x} ${rKnee.y} L ${rFoot.x} ${rFoot.y} L ${rFoot.x + 15} ${rFoot.y}`} />
          </g>

          {/* Capsule Hoodie / Shirt Torso */}
          <rect
            x={-34}
            y={torsoTopY + breath * 0.5}
            width={68}
            height={114}
            rx={33}
            fill={`url(#${uid}_shirt)`}
            stroke={INK}
            strokeWidth={5.5}
          />
          {/* Subtle hoodie neckline & pocket stitch */}
          <path
            d={`M -12 ${torsoTopY + 8 + breath * 0.5} Q 0 ${torsoTopY + 26 + breath * 0.5} 12 ${torsoTopY + 8 + breath * 0.5}`}
            fill="none"
            stroke={INK}
            strokeWidth={3.5}
            strokeLinecap="round"
            opacity={0.55}
          />
          {hasBadge && (
            <g transform={`translate(14, ${torsoTopY + 56 + breath * 0.5})`}>
              <rect x={-7} y={-9} width={14} height={18} rx={3} fill="#ffffff" stroke={INK} strokeWidth={2.5} />
              <line x1={-3} y1={-2} x2={3} y2={-2} stroke="#64748b" strokeWidth={2} />
              <line x1={-3} y1={3} x2={2} y2={3} stroke="#94a3b8" strokeWidth={1.8} />
            </g>
          )}

          {/* Front Arm */}
          <path
            d={`M 20 ${shY} Q ${fElbow.x} ${fElbow.y} ${fHand.x} ${fHand.y}`}
            fill="none"
            stroke={INK}
            strokeWidth={7.5}
            strokeLinecap="round"
          />

          {/* Handheld Props */}
          {armMode === "holdPhone" && (
            <g transform={`translate(${fHand.x + 4}, ${fHand.y - 12}) rotate(-12)`}>
              <rect x={-13} y={-22} width={26} height={42} rx={5} fill="#1e293b" stroke={INK} strokeWidth={3} />
              <rect x={-9} y={-16} width={18} height={28} rx={2} fill="#bae6fd" />
            </g>
          )}
          {armMode === "holdCoffee" && (
            <g transform={`translate(${fHand.x + 6}, ${fHand.y - 2})`}>
              <path d="M -9 -14 L 9 -14 L 7 14 L -7 14 Z" fill="#f8fafc" stroke={INK} strokeWidth={3} />
              <rect x={-10} y={-5} width={20} height={11} rx={2} fill="#c08552" stroke={INK} strokeWidth={2} />
              <rect x={-11} y={-19} width={22} height={6} rx={2} fill="#e2e8f0" stroke={INK} strokeWidth={2.5} />
            </g>
          )}
          {armMode === "chopsticks" && (
            <g transform={`translate(${fHand.x}, ${fHand.y})`}>
              <line x1={-4} y1={4} x2={36} y2={-8} stroke="#854d0e" strokeWidth={3} strokeLinecap="round" />
              <line x1={-4} y1={8} x2={36} y2={2} stroke="#a16207" strokeWidth={3} strokeLinecap="round" />
            </g>
          )}
          {armMode === "holdSign" && (
            <g transform={`translate(${fHand.x + 38}, ${fHand.y - 10}) rotate(-3)`}>
              <rect x={-64} y={-38} width={128} height={76} rx={4} fill="#d4a373" stroke="#6c4a2b" strokeWidth={4} />
              <text
                x={0}
                y={-6}
                textAnchor="middle"
                fontFamily="'Montserrat', sans-serif"
                fontWeight={900}
                fontSize={19}
                fill="#291d12"
              >
                {signText[0]}
              </text>
              <text
                x={0}
                y={20}
                textAnchor="middle"
                fontFamily="'Montserrat', sans-serif"
                fontWeight={900}
                fontSize={19}
                fill="#291d12"
              >
                {signText[1]}
              </text>
            </g>
          )}
        </>
      )}

      {/* Head Group with Micro-Acting Tilt */}
      <g transform={`translate(0, ${headCenterY}) rotate(${headTilt})`}>
        {/* Crisp White Shaded Circular Head */}
        <ellipse
          cx={0}
          cy={0}
          rx={55}
          ry={51}
          fill={`url(#${uid}_head)`}
          stroke={isGhost ? "#7dd3fc" : INK}
          strokeWidth={5.5}
        />

        {/* Facial Expressions */}
        <g transform={`translate(${8 + lookX * 7}, ${2 + lookY * 5})`}>
          {/* Eyes */}
          {isBlinking ? (
            <g stroke={INK} strokeWidth={4.5} strokeLinecap="round">
              <line x1={-22} y1={-6} x2={-8} y2={-6} />
              <line x1={12} y1={-6} x2={26} y2={-6} />
            </g>
          ) : mood === "happyArc" ? (
            <g fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round">
              <path d="M -22 -4 Q -15 -16 -8 -4" />
              <path d="M 10 -4 Q 17 -16 24 -4" />
            </g>
          ) : mood === "shock" || mood === "terrified" ? (
            <g>
              <circle cx={-15} cy={-8} r={12} fill="#ffffff" stroke={INK} strokeWidth={4} />
              <circle cx={18} cy={-8} r={12} fill="#ffffff" stroke={INK} strokeWidth={4} />
              <circle cx={-14 + lookX * 3} cy={-8 + lookY * 3} r={3.6} fill={INK} />
              <circle cx={19 + lookX * 3} cy={-8 + lookY * 3} r={3.6} fill={INK} />
              {/* Worried / Shocked Brows */}
              <path
                d={mood === "terrified" ? "M -28 -25 Q -15 -31 -4 -22" : "M -26 -24 L -5 -26"}
                fill="none"
                stroke={INK}
                strokeWidth={4}
                strokeLinecap="round"
              />
              <path
                d={mood === "terrified" ? "M 8 -22 Q 19 -31 30 -25" : "M 8 -26 L 29 -24"}
                fill="none"
                stroke={INK}
                strokeWidth={4}
                strokeLinecap="round"
              />
            </g>
          ) : (
            <g>
              <ellipse cx={-15} cy={-7} rx={5.2} ry={6.5} fill={INK} />
              <ellipse cx={17} cy={-7} rx={5.2} ry={6.5} fill={INK} />
              {/* Eyebrows based on mood */}
              {mood === "suspicious" && (
                <g stroke={INK} strokeWidth={4.2} strokeLinecap="round">
                  <line x1={-25} y1={-17} x2={-6} y2={-13} />
                  <line x1={27} y1={-17} x2={8} y2={-13} />
                </g>
              )}
              {(mood === "frown" || mood === "sad") && (
                <g stroke={INK} strokeWidth={4} strokeLinecap="round">
                  <line x1={-25} y1={-16} x2={-8} y2={-21} />
                  <line x1={27} y1={-16} x2={10} y2={-21} />
                </g>
              )}
            </g>
          )}

          {/* Mouths */}
          {mood === "grin" || mood === "happyArc" ? (
            <g transform="translate(1, 12)">
              <path
                d="M -21 -2 L 21 -2 Q 20 20 0 20 Q -20 20 -21 -2 Z"
                fill="#ffffff"
                stroke={INK}
                strokeWidth={4}
                strokeLinejoin="round"
              />
              <line x1={-17} y1={7} x2={17} y2={7} stroke={INK} strokeWidth={2.5} />
            </g>
          ) : mood === "happy" ? (
            <path d="M -12 14 Q 1 25 14 14" fill="none" stroke={INK} strokeWidth={4.2} strokeLinecap="round" />
          ) : mood === "frown" || mood === "sad" || mood === "terrified" ? (
            <path d="M -12 22 Q 1 11 14 22" fill="none" stroke={INK} strokeWidth={4.2} strokeLinecap="round" />
          ) : mood === "shock" ? (
            <ellipse cx={1} cy={18} rx={9} ry={11} fill="#334155" stroke={INK} strokeWidth={4} />
          ) : mood === "ghost" ? (
            <path d="M -10 16 Q -4 11 1 16 Q 6 21 12 16" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
          ) : (
            <path d="M -9 16 Q 2 18 11 15" fill="none" stroke={INK} strokeWidth={4.2} strokeLinecap="round" />
          )}
        </g>

        {/* Hair / Hat Styles */}
        {hair === "spiky" && (
          <g>
            <path
              d="M -52 -24 L -32 -46 L -14 -40 L 6 -66 L 24 -42 L 48 -46 L 56 -20 Q 20 -34 -52 -24 Z"
              fill="#5d3c2c"
              stroke={INK}
              strokeWidth={5}
              strokeLinejoin="round"
            />
            <path d="M -16 -46 L 6 -58 L 16 -44" fill="none" stroke="#855841" strokeWidth={4} strokeLinecap="round" />
          </g>
        )}
        {hair === "blueCap" && (
          <g>
            <path d="M -50 -22 C -48 -62, 48 -62, 50 -22 Z" fill="#2b6cb0" stroke={INK} strokeWidth={5} />
            <path d="M -46 -22 L 66 -20 Q 56 -32 22 -30 Z" fill="#1e4e8c" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
          </g>
        )}
        {hair === "yellowCap" && (
          <g>
            <path d="M -50 -22 C -48 -62, 48 -62, 50 -22 Z" fill="#ecc94b" stroke={INK} strokeWidth={5} />
            <path d="M -44 -22 L 68 -20 Q 58 -32 24 -30 Z" fill="#d69e2e" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
          </g>
        )}
        {hair === "blackCap" && (
          <g>
            <path d="M -50 -22 C -48 -62, 48 -62, 50 -22 Z" fill="#334155" stroke={INK} strokeWidth={5} />
            <path d="M -44 -22 L 64 -20 Q 54 -31 24 -29 Z" fill="#1e293b" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
          </g>
        )}
        {hair === "grandma" && (
          <g>
            <circle cx={-8} cy={-56} r={22} fill="#cbd5e1" stroke={INK} strokeWidth={5} />
            <path d="M -50 -22 C -42 -58, 42 -58, 50 -22 Q 0 -34 -50 -22 Z" fill="#e2e8f0" stroke={INK} strokeWidth={5} />
            {/* Grandma round glasses */}
            <g transform="translate(8, 2)" fill="none" stroke="#475569" strokeWidth={3.2}>
              <circle cx={-15} cy={-7} r={12} />
              <circle cx={17} cy={-7} r={12} />
              <line x1={-3} y1={-7} x2={5} y2={-7} />
            </g>
          </g>
        )}
        {hair === "pilot" && (
          <g>
            <path d="M -54 -24 L -48 -58 Q 0 -68 48 -58 L 54 -24 Z" fill="#f8fafc" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <rect x={-52} y={-32} width={104} height={11} fill="#1e293b" />
            <circle cx={0} cy={-44} r={7} fill="#eab308" stroke={INK} strokeWidth={2.5} />
            <path d="M -42 -21 L 66 -18 Q 52 -28 20 -26 Z" fill="#0f172a" stroke={INK} strokeWidth={4} />
          </g>
        )}
        {hair === "officeSpiky" && (
          <path
            d="M -50 -22 L -44 -48 L -18 -38 L 4 -62 L 26 -40 L 48 -50 L 52 -20 Q 10 -34 -50 -22 Z"
            fill="#1e293b"
            stroke={INK}
            strokeWidth={5}
            strokeLinejoin="round"
          />
        )}
        {hair === "beanie" && (
          <g>
            <circle cx={0} cy={-64} r={11} fill="#eab308" stroke={INK} strokeWidth={4} />
            <path d="M -50 -20 C -46 -64, 46 -64, 50 -20 Z" fill="#3b5998" stroke={INK} strokeWidth={5} />
            <rect x={-52} y={-28} width={104} height={13} rx={6} fill="#eab308" stroke={INK} strokeWidth={4} />
          </g>
        )}
      </g>
    </g>
  );
};

// ── Signature Glass Teleportation Pod ────────────────────────────────────────

export interface TeleportPodProps {
  x?: number;
  y?: number;
  scale?: number;
  label?: string;
  statusText?: string;
  statusColor?: string;
  scanProgress?: number; // 0..1
  dissolveProgress?: number; // 0..1
  steamProgress?: number; // 0..1
  glitchIntensity?: number; // 0..1
  bioPrintProgress?: number; // 0..1
  ghostRiseProgress?: number; // 0..1
  innerGlow?: number; // 0..1
  children?: React.ReactNode;
}

export const TeleportPod: React.FC<TeleportPodProps> = ({
  x = 540,
  y = 1480,
  scale = 1,
  label = "NEW YORK",
  statusText = "OPEN",
  statusColor = "#38bdf8",
  scanProgress = 0,
  dissolveProgress = 0,
  steamProgress = 0,
  glitchIntensity = 0,
  bioPrintProgress = 0,
  ghostRiseProgress = 0,
  innerGlow = 0.25,
  children,
}) => {
  const frame = useCurrentFrame();
  const uid = `pod_${label.replace(/\s+/g, "")}_${Math.round(x)}`;

  const podW = 340;
  const podH = 620;
  const glassTop = -podH + 86;
  const glassH = podH - 134;

  const scanY = glassTop + scanProgress * glassH;
  const printY = -48 - bioPrintProgress * glassH;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id={`${uid}_metal`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#b8c4d4" />
          <stop offset="28%" stopColor="#f1f5f9" />
          <stop offset="68%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#8fa0b5" />
        </linearGradient>
        <linearGradient id={`${uid}_glass`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1b436e" stopOpacity="0.88" />
          <stop offset="25%" stopColor="#3b82c4" stopOpacity="0.58" />
          <stop offset="55%" stopColor="#60b2f0" stopOpacity="0.42" />
          <stop offset="85%" stopColor="#286299" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#153252" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id={`${uid}_aura`} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#7dd3fc" stopOpacity={0.65 + innerGlow * 0.35} />
          <stop offset="60%" stopColor="#0ea5e9" stopOpacity={0.25 + innerGlow * 0.3} />
          <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${uid}_clip`}>
          <rect x={-podW / 2 + 16} y={glassTop} width={podW - 32} height={glassH} rx={6} />
        </clipPath>
      </defs>

      {/* Floor Shadow */}
      <ellipse cx={0} cy={14} rx={podW * 0.56} ry={22} fill="rgba(10,18,36,0.34)" />

      {/* Back Glass Chamber */}
      <rect
        x={-podW / 2 + 12}
        y={glassTop}
        width={podW - 24}
        height={glassH}
        fill={`url(#${uid}_glass)`}
        stroke="#475569"
        strokeWidth={4}
      />

      {/* Inner Cyan Glow */}
      <rect
        x={-podW / 2 + 14}
        y={glassTop}
        width={podW - 28}
        height={glassH}
        fill={`url(#${uid}_aura)`}
      />

      {/* Character / Contents inside the Pod */}
      <g clipPath={`url(#${uid}_clip)`}>
        <g opacity={Math.max(0, 1 - dissolveProgress * 1.15)}>{children}</g>

        {/* Blue Laser Scan Curtain */}
        {scanProgress > 0.01 && scanProgress < 0.99 && (
          <g>
            <rect
              x={-podW / 2 + 16}
              y={glassTop}
              width={podW - 32}
              height={Math.max(0, scanY - glassTop)}
              fill="rgba(56, 189, 248, 0.24)"
            />
            {Array.from({ length: 8 }).map((_, i) => (
              <line
                key={i}
                x1={-podW / 2 + 16}
                y1={scanY - i * 9}
                x2={podW / 2 - 16}
                y2={scanY - i * 9}
                stroke="#e0f2fe"
                strokeWidth={i === 0 ? 7 : 2.2}
                opacity={1 - i * 0.12}
              />
            ))}
          </g>
        )}

        {/* Dissolution / Teleportation Energy Pillar & Sparkles */}
        {dissolveProgress > 0.02 && (
          <g opacity={Math.sin(clamp01(dissolveProgress) * Math.PI)}>
            <rect
              x={-podW / 2 + 24}
              y={glassTop}
              width={podW - 48}
              height={glassH}
              fill="rgba(125, 211, 252, 0.65)"
            />
            {Array.from({ length: 18 }).map((_, i) => {
              const px = Math.sin(i * 4.3 + frame * 0.2) * 110;
              const py = -50 - ((i * 37 + frame * 18) % glassH);
              const r = 4 + (i % 4) * 3;
              return <circle key={i} cx={px} cy={py} r={r} fill="#ffffff" opacity={0.9} />;
            })}
          </g>
        )}

        {/* Bio-Ink 3D Printer Beam */}
        {bioPrintProgress > 0.01 && bioPrintProgress < 0.99 && (
          <g>
            <rect
              x={-podW / 2 + 16}
              y={glassTop}
              width={podW - 32}
              height={Math.max(0, printY - glassTop)}
              fill="rgba(15, 23, 42, 0.72)"
            />
            <line
              x1={-podW / 2 + 16}
              y1={printY}
              x2={podW / 2 - 16}
              y2={printY}
              stroke="#38bdf8"
              strokeWidth={8}
            />
            <line
              x1={-podW / 2 + 16}
              y1={printY}
              x2={podW / 2 - 16}
              y2={printY}
              stroke="#ffffff"
              strokeWidth={3}
            />
          </g>
        )}
      </g>

      {/* Front Glass Specular Reflection Stripes */}
      <g opacity={0.28} pointerEvents="none">
        <polygon
          points={`${-podW / 2 + 32},${glassTop} ${-podW / 2 + 78},${glassTop} ${-podW / 2 + 44},${-48} ${-podW / 2 + 18},${-48}`}
          fill="#ffffff"
        />
        <polygon
          points={`${podW / 2 - 66},${glassTop} ${podW / 2 - 42},${glassTop} ${podW / 2 - 68},${-48} ${podW / 2 - 86},${-48}`}
          fill="#e0f2fe"
        />
      </g>

      {/* Side Metallic Pillars */}
      <rect x={-podW / 2 + 6} y={glassTop} width={16} height={glassH} fill={`url(#${uid}_metal)`} stroke="#334155" strokeWidth={3.5} />
      <rect x={podW / 2 - 22} y={glassTop} width={16} height={glassH} fill={`url(#${uid}_metal)`} stroke="#334155" strokeWidth={3.5} />

      {/* Header Canopy */}
      <path
        d={`M ${-podW / 2 - 8} ${glassTop + 4} L ${-podW / 2 + 12} ${-podH} Q 0 ${-podH - 18} ${podW / 2 - 12} ${-podH} L ${podW / 2 + 8} ${glassTop + 4} Z`}
        fill={`url(#${uid}_metal)`}
        stroke="#334155"
        strokeWidth={4.5}
        strokeLinejoin="round"
      />
      <text
        x={0}
        y={-podH + 54}
        textAnchor="middle"
        fontFamily="'Montserrat', 'Helvetica Neue', Arial, sans-serif"
        fontWeight={800}
        fontSize={38}
        letterSpacing="0.04em"
        fill="#1e293b"
      >
        {label}
      </text>

      {/* Metallic Pedestal Base & Glowing LED Readout */}
      <path
        d={`M ${-podW / 2 - 16} 8 L ${-podW / 2 + 6} -48 L ${podW / 2 - 6} -48 L ${podW / 2 + 16} 8 Z`}
        fill={`url(#${uid}_metal)`}
        stroke="#334155"
        strokeWidth={4.5}
        strokeLinejoin="round"
      />
      <rect x={-78} y={-34} width={156} height={30} rx={5} fill="#0f172a" stroke="#475569" strokeWidth={2.5} />
      <text
        x={0}
        y={-13}
        textAnchor="middle"
        fontFamily="'JetBrains Mono', monospace"
        fontWeight={800}
        fontSize={17}
        fill={statusColor}
      >
        {statusText}
      </text>

      {/* Steam Puffs on Arrival */}
      {steamProgress > 0.01 && (
        <g opacity={(1 - clamp01(steamProgress)) * 0.78}>
          <circle cx={-podW / 2 - steamProgress * 95} cy={-80 - steamProgress * 40} r={38 + steamProgress * 42} fill="#e2e8f0" />
          <circle cx={podW / 2 + steamProgress * 105} cy={-95 - steamProgress * 55} r={42 + steamProgress * 48} fill="#f1f5f9" />
          <circle cx={-podW / 2 + 20 - steamProgress * 60} cy={-35 - steamProgress * 30} r={28 + steamProgress * 30} fill="#ffffff" />
          <circle cx={podW / 2 - 15 + steamProgress * 70} cy={-40 - steamProgress * 35} r={32 + steamProgress * 34} fill="#ffffff" />
        </g>
      )}

      {/* Glitch Electric Lightning Bolts */}
      {glitchIntensity > 0.05 && (
        <g
          stroke="#e0f2fe"
          strokeWidth={5}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.75 + Math.sin(frame * 1.9) * 0.25}
        >
          <path d={`M ${-podW / 2} ${glassTop + 80} L ${-80 + Math.sin(frame * 3) * 18} ${glassTop + 140} L -20 ${glassTop + 120} L 65 ${glassTop + 210} L ${podW / 2} ${glassTop + 180}`} />
          <path
            d={`M ${-podW / 2 + 10} ${glassTop + 310} L -40 ${glassTop + 260} L 15 ${glassTop + 330} L ${podW / 2 - 10} ${glassTop + 275}`}
            stroke="#38bdf8"
            strokeWidth={4}
          />
          <path
            d={`M -110 ${glassTop + 10} L -70 ${glassTop + 95} L -130 ${glassTop + 160}`}
            stroke="#ffffff"
            strokeWidth={3.5}
          />
        </g>
      )}

      {/* Subtle Translucent Ghost Rising Out of Pod */}
      {ghostRiseProgress > 0.02 && (
        <g
          transform={`translate(${Math.sin(ghostRiseProgress * 7) * 28}, ${-podH - ghostRiseProgress * 360})`}
          opacity={Math.sin(clamp01(ghostRiseProgress) * Math.PI) * 0.85}
        >
          <VectorCharacter x={0} y={80} scale={0.58} mood="ghost" hair="spiky" hasBadge={false} />
        </g>
      )}
    </g>
  );
};

// ── Soft Sunlit Puff Tree & Sakura Tree ──────────────────────────────────────

export const PuffTree: React.FC<{
  x: number;
  y: number;
  scale?: number;
  variant?: "green" | "sakura" | "nightGreen";
}> = ({ x, y, scale = 1, variant = "green" }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame * 0.045 + x * 0.01) * 1.8;
  const uid = `tree_${variant}_${Math.round(x)}`;

  const colors =
    variant === "sakura"
      ? { hi: "#ffe4ec", mid: "#f9a8c4", lo: "#d86c94", trunk: "#5b3b3c" }
      : variant === "nightGreen"
        ? { hi: "#4e7a52", mid: "#2e5238", lo: "#1a3324", trunk: "#2e241f" }
        : { hi: "#a8d96f", mid: "#6ea84f", lo: "#3e7036", trunk: "#6d4c3d" };

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <radialGradient id={uid} cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor={colors.hi} />
          <stop offset="55%" stopColor={colors.mid} />
          <stop offset="100%" stopColor={colors.lo} />
        </radialGradient>
      </defs>
      {/* Trunk */}
      <path d="M -18 0 L -11 -260 L 11 -260 L 18 0 Z" fill={colors.trunk} />
      <path d="M -6 -190 L -52 -245" stroke={colors.trunk} strokeWidth={12} strokeLinecap="round" />
      <path d="M 6 -210 L 58 -260" stroke={colors.trunk} strokeWidth={11} strokeLinecap="round" />
      {/* Foliage Puffs */}
      <g transform={`rotate(${sway}, 0, -250)`}>
        <circle cx={-72} cy={-295} r={78} fill={`url(#${uid})`} />
        <circle cx={78} cy={-285} r={76} fill={`url(#${uid})`} />
        <circle cx={0} cy={-350} r={96} fill={`url(#${uid})`} />
        <circle cx={-36} cy={-260} r={66} fill={`url(#${uid})`} />
        <circle cx={42} cy={-255} r={64} fill={`url(#${uid})`} />
      </g>
    </g>
  );
};

// ── Reusable City Backdrops ──────────────────────────────────────────────────

export const NYDayBackdrop: React.FC<{ showTaxi?: boolean; taxiProgress?: number }> = ({
  showTaxi = false,
  taxiProgress = 0,
}) => {
  return (
    <g>
      <defs>
        <linearGradient id="nySky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#77b5f5" />
          <stop offset="48%" stopColor="#cde5fa" />
          <stop offset="82%" stopColor="#fdf1d6" />
          <stop offset="100%" stopColor="#f5e3c3" />
        </linearGradient>
        <radialGradient id="nySun" cx="25%" cy="18%" r="45%">
          <stop offset="0%" stopColor="#fff9db" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#fff9db" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#nySky)" />
      <rect width={1080} height={1200} fill="url(#nySun)" />

      {/* Misty Distant NY Skyline & Empire State Spire */}
      <g fill="#b5cae0" opacity={0.72}>
        <rect x={80} y={620} width={110} height={680} />
        <rect x={230} y={540} width={130} height={760} />
        <rect x={495} y={360} width={90} height={940} />
        <rect x={515} y={280} width={50} height={90} />
        <rect x={536} y={140} width={8} height={145} />
        <rect x={680} y={580} width={125} height={720} />
        <rect x={845} y={490} width={150} height={810} />
      </g>

      {/* Brownstone Side Buildings */}
      <g>
        <rect x={-20} y={680} width={210} height={660} fill="#b97a56" stroke="#6c4530" strokeWidth={4} />
        {[740, 860, 980, 1100].map((wy) => (
          <g key={wy}>
            <rect x={25} y={wy} width={52} height={72} rx={4} fill="#d8ecfa" stroke="#6c4530" strokeWidth={4} />
            <rect x={105} y={wy} width={52} height={72} rx={4} fill="#d8ecfa" stroke="#6c4530" strokeWidth={4} />
          </g>
        ))}
        <rect x={890} y={650} width={210} height={690} fill="#c4855c" stroke="#6c4530" strokeWidth={4} />
        {[720, 840, 960, 1080].map((wy) => (
          <g key={wy}>
            <rect x={925} y={wy} width={52} height={72} rx={4} fill="#d8ecfa" stroke="#6c4530" strokeWidth={4} />
            <rect x={1005} y={wy} width={52} height={72} rx={4} fill="#d8ecfa" stroke="#6c4530" strokeWidth={4} />
          </g>
        ))}
      </g>

      {/* Park Trees */}
      <PuffTree x={215} y={1290} scale={1.15} variant="green" />
      <PuffTree x={845} y={1290} scale={1.18} variant="green" />

      {/* Park Wrought-Iron Fence */}
      <g stroke="#4a4238" strokeWidth={5}>
        <line x1={0} y1={1225} x2={1080} y2={1225} />
        <line x1={0} y1={1295} x2={1080} y2={1295} />
        {Array.from({ length: 28 }).map((_, i) => (
          <line key={i} x1={i * 40 + 10} y1={1215} x2={i * 40 + 10} y2={1300} />
        ))}
      </g>

      {/* Asphalt Road */}
      <rect x={0} y={1300} width={1080} height={175} fill="#5c6473" />
      {Array.from({ length: 7 }).map((_, i) => (
        <rect key={i} x={i * 180 + 25} y={1380} width={95} height={14} rx={5} fill="#e2e8f0" opacity={0.85} />
      ))}

      {/* Optional NYC Yellow Cab */}
      {showTaxi && (
        <g transform={`translate(${interpolate(taxiProgress, [0, 1], [-320, 1280])}, 1365)`}>
          <rect x={-130} y={-55} width={260} height={58} rx={16} fill="#facc15" stroke={INK} strokeWidth={5} />
          <path d="M -82 -55 L -52 -102 L 48 -102 L 85 -55 Z" fill="#fde047" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <rect x={-44} y={-92} width={86} height={32} rx={5} fill="#bae6fd" stroke={INK} strokeWidth={3.5} />
          <rect x={-22} y={-118} width={44} height={16} rx={4} fill="#fef08a" stroke={INK} strokeWidth={3} />
          <circle cx={-74} cy={6} r={24} fill="#1e293b" stroke={INK} strokeWidth={4} />
          <circle cx={-74} cy={6} r={10} fill="#cbd5e1" />
          <circle cx={74} cy={6} r={24} fill="#1e293b" stroke={INK} strokeWidth={4} />
          <circle cx={74} cy={6} r={10} fill="#cbd5e1" />
        </g>
      )}

      {/* Sidewalk */}
      <rect x={0} y={1468} width={1080} height={452} fill="#cbd2dc" />
      <line x1={0} y1={1468} x2={1080} y2={1468} stroke="#94a3b8" strokeWidth={8} />

      {/* Classic Red Fire Hydrant */}
      <g transform="translate(945, 1480)">
        <rect x={-24} y={-96} width={48} height={96} rx={10} fill="#dc2626" stroke={INK} strokeWidth={4.5} />
        <path d="M -28 -90 Q 0 -122 28 -90 Z" fill="#ef4444" stroke={INK} strokeWidth={4.5} />
        <rect x={-36} y={-70} width={14} height={22} rx={4} fill="#b91c1c" stroke={INK} strokeWidth={3.5} />
        <rect x={22} y={-70} width={14} height={22} rx={4} fill="#b91c1c" stroke={INK} strokeWidth={3.5} />
        <rect x={-30} y={-14} width={60} height={16} rx={4} fill="#b91c1c" stroke={INK} strokeWidth={4} />
      </g>
    </g>
  );
};

export const TokyoNightBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const blink = Math.sin(frame * 0.25) > 0 ? 1 : 0.35;

  return (
    <g>
      <defs>
        <linearGradient id="tokyoSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#191330" />
          <stop offset="45%" stopColor="#432856" />
          <stop offset="78%" stopColor="#944a6e" />
          <stop offset="100%" stopColor="#c97482" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#tokyoSky)" />

      {/* Crescent Moon */}
      <g transform="translate(835, 220)">
        <circle cx={0} cy={0} r={42} fill="#fef9c3" />
        <circle cx={-16} cy={-8} r={36} fill="#25193d" />
      </g>

      {/* Soft Glowing Bokeh Orbs */}
      <circle cx={290} cy={310} r={88} fill="#f472b6" opacity={0.14} />
      <circle cx={640} cy={520} r={115} fill="#fb923c" opacity={0.13} />
      <circle cx={490} cy={1040} r={130} fill="#f9a8d4" opacity={0.16} />

      {/* Glowing Tokyo Tower */}
      <g transform="translate(540, 1280)">
        {/* Tower Silhouette Lattice */}
        <path d="M -120 0 L -22 -740 L 22 -740 L 120 0" fill="none" stroke="#ff6b3d" strokeWidth={14} strokeLinejoin="round" />
        <path d="M -92 -180 L 92 -180 M -68 -360 L 68 -360 M -44 -540 L 44 -540" stroke="#fff7ed" strokeWidth={12} />
        <path d="M -90 -180 L 68 -360 M 90 -180 L -68 -360 M -66 -360 L 44 -540 M 66 -360 L -44 -540" stroke="#ff8855" strokeWidth={6} />
        {/* Observation Deck */}
        <rect x={-72} y={-405} width={144} height={36} rx={6} fill="#fff7ed" stroke="#f97316" strokeWidth={5} />
        {/* Spire & Blinking Red Beacon */}
        <line x1={0} y1={-740} x2={0} y2={-990} stroke="#ff6b3d" strokeWidth={10} />
        <circle cx={0} cy={-995} r={11} fill="#ef4444" opacity={blink} />
      </g>

      {/* Background Tokyo Buildings with Warm Lit Windows */}
      <g>
        <rect x={0} y={640} width={285} height={660} fill="#31244d" />
        <rect x={760} y={590} width={320} height={710} fill="#2b2045" />
        {[690, 770, 850, 930, 1010].map((wy) => (
          <g key={wy} fill="#fde68a" opacity={0.62}>
            <rect x={45} y={wy} width={38} height={46} rx={3} />
            <rect x={115} y={wy} width={38} height={46} rx={3} />
            <rect x={185} y={wy} width={38} height={46} rx={3} />
            <rect x={805} y={wy} width={40} height={46} rx={3} />
            <rect x={875} y={wy} width={40} height={46} rx={3} />
            <rect x={945} y={wy} width={40} height={46} rx={3} />
          </g>
        ))}
      </g>

      {/* Neon Japanese Sushi Shopfront on Right */}
      <g transform="translate(770, 1050)">
        <rect x={0} y={0} width={310} height={260} fill="#1f1733" stroke="#f472b6" strokeWidth={4} />
        <rect x={18} y={24} width={274} height={74} rx={8} fill="#3b1d54" stroke="#f9a8d4" strokeWidth={3} />
        <text x={155} y={76} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={44} fill="#fef08a">
          すし 寿司
        </text>
        {/* Warm shop doorway + little waving lucky cat */}
        <rect x={48} y={120} width={115} height={140} rx={6} fill="#fef3c7" opacity={0.92} />
        <circle cx={105} cy={205} r={24} fill="#ffffff" stroke="#334155" strokeWidth={3} />
        <circle cx={98} cy={202} r={3} fill="#1e293b" />
        <circle cx={112} cy={202} r={3} fill="#1e293b" />
      </g>

      {/* Sakura Cherry Blossom Tree */}
      <PuffTree x={925} y={1310} scale={1.15} variant="sakura" />

      {/* Gently Falling Sakura Petals */}
      {Array.from({ length: 12 }).map((_, i) => {
        const px = ((i * 103 + frame * (2.2 + (i % 3))) % 1140) - 30;
        const py = ((i * 167 + frame * (3.2 + (i % 2))) % 1500) + 120;
        return (
          <ellipse
            key={i}
            cx={px}
            cy={py}
            rx={9}
            ry={5}
            fill="#fbcfe8"
            opacity={0.78}
            transform={`rotate(${frame * 3 + i * 40}, ${px}, ${py})`}
          />
        );
      })}

      {/* Road & Japanese Zebra Crosswalk */}
      <rect x={0} y={1300} width={1080} height={185} fill="#2d3047" />
      {Array.from({ length: 7 }).map((_, i) => (
        <rect key={i} x={i * 155 + 24} y={1330} width={96} height={124} rx={4} fill="#e2e8f0" opacity={0.86} />
      ))}

      {/* Sidewalk */}
      <rect x={0} y={1480} width={1080} height={440} fill="#444763" />
      <line x1={0} y1={1480} x2={1080} y2={1480} stroke="#6c7296" strokeWidth={7} />
    </g>
  );
};

// ── Night Rain Layer (Animated Streaks + Puddle Splashes) ────────────────────

export const RainOverlay: React.FC<{ intensity?: number }> = ({ intensity = 1 }) => {
  const frame = useCurrentFrame();
  const count = Math.round(36 * intensity);
  return (
    <g pointerEvents="none">
      {Array.from({ length: count }).map((_, i) => {
        const rx = ((i * 89 + frame * 7) % 1160) - 40;
        const ry = ((i * 137 + frame * 46) % 1680) - 60;
        return (
          <line
            key={i}
            x1={rx}
            y1={ry}
            x2={rx - 14}
            y2={ry + 54}
            stroke="#bae6fd"
            strokeWidth={2.5}
            opacity={0.36}
            strokeLinecap="round"
          />
        );
      })}
      {/* Puddle Ripples */}
      {Array.from({ length: 7 }).map((_, i) => {
        const phase = ((frame + i * 11) % 24) / 24;
        const cx = 110 + i * 145;
        const cy = 1525 + (i % 3) * 45;
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx={6 + phase * 36}
            ry={2 + phase * 10}
            fill="none"
            stroke="#bae6fd"
            strokeWidth={2.5}
            opacity={(1 - phase) * 0.45}
          />
        );
      })}
    </g>
  );
};

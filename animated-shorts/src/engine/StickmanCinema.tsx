import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

export type Asset1Variant =
  | "kid1_bob"
  | "kid2_glasses_tufts"
  | "kid3_ponytail_glasses"
  | "kid4_tufts"
  | "kid5_pigtails"
  | "kid6_sidepart";

export type StickmanMood =
  | "tired"
  | "happy"
  | "smile"
  | "overloaded"
  | "angry"
  | "crying"
  | "shocked"
  | "calm"
  | "cold"
  | "awkward"
  | "back";

export type StickmanPose =
  | "stand"
  | "walk"
  | "sit"
  | "holdPhone"
  | "hugRight"
  | "hugLeft"
  | "pointRight"
  | "pointLeft"
  | "handsOnHead"
  | "slouch";

export type ShadeTone = "warm" | "cool" | "dark" | "red" | "soft";

const INK = "#16191D";
const HEAD_WHITE = "#F7F6F2";

const SHADE_COLORS: Record<ShadeTone, { fill: string; opacity: number }> = {
  warm: { fill: "#5B4A3C", opacity: 0.34 },
  cool: { fill: "#283952", opacity: 0.42 },
  dark: { fill: "#1A2230", opacity: 0.52 },
  red: { fill: "#8E2822", opacity: 0.32 },
  soft: { fill: "#46505C", opacity: 0.25 },
};

/**
 * Smooth camera pan / zoom / shake wrapper for 1280x720 16:9 cinema shots.
 */
export const CinemaCam: React.FC<{
  dur: number;
  zoomFrom?: number;
  zoomTo?: number;
  panXFrom?: number;
  panXTo?: number;
  panYFrom?: number;
  panYTo?: number;
  shake?: number;
  children: React.ReactNode;
}> = ({
  dur,
  zoomFrom = 1,
  zoomTo = 1.05,
  panXFrom = 0,
  panXTo = 0,
  panYFrom = 0,
  panYTo = 0,
  shake = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const progress = Math.min(1, Math.max(0, frame / Math.max(1, dur - 1)));
  const ease = progress * progress * (3 - 2 * progress);

  const scale = zoomFrom + (zoomTo - zoomFrom) * ease;
  const tx = panXFrom + (panXTo - panXFrom) * ease;
  const ty = panYFrom + (panYTo - panYFrom) * ease;

  const sx = shake > 0 ? Math.sin(frame * 1.9) * shake : 0;
  const sy = shake > 0 ? Math.cos(frame * 2.4) * shake : 0;

  return (
    <g
      transform={`translate(${(640 + tx + sx).toFixed(1)}, ${(360 + ty + sy).toFixed(1)}) scale(${scale.toFixed(4)}) translate(-640, -360)`}
    >
      {children}
    </g>
  );
};

/**
 * Clean 1-line cinema subtitle at bottom center (matching 1.mp4 visual grammar).
 */
export const StickmanSubtitle: React.FC<{ text: string }> = ({ text }) => {
  if (!text) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        bottom: 34,
        textAlign: "center",
        pointerEvents: "none",
        fontFamily: '"Plus Jakarta Sans", "Inter", system-ui, sans-serif',
        fontSize: 32,
        fontWeight: 800,
        lineHeight: 1.32,
        color: "#FFFFFF",
        letterSpacing: "-0.01em",
        textShadow:
          "0 2px 10px rgba(0,0,0,0.85), -2px -2px 0 #111, 2px -2px 0 #111, -2px 2px 0 #111, 2px 2px 0 #111",
      }}
    >
      {text}
    </div>
  );
};

/**
 * Asset #1 Stickman Character with 2-tone cel-shaded head, Asset #1 hair/glasses DNA,
 * articulated stick limbs, cast floor shadow, and 11 psychological anime/comic expressions!
 */
export const Asset1Stickman: React.FC<{
  variant: Asset1Variant;
  x: number;
  y: number; // floor Y coordinate
  scale?: number;
  flipX?: boolean;
  mood?: StickmanMood;
  pose?: StickmanPose;
  shade?: ShadeTone;
  shadeSide?: "left" | "right" | "bottom";
  castShadow?: boolean;
  showBody?: boolean;
  headClipId?: string;
}> = ({
  variant,
  x,
  y,
  scale = 1,
  flipX = false,
  mood = "tired",
  pose = "stand",
  shade = "cool",
  shadeSide = "bottom",
  castShadow = true,
  showBody = true,
  headClipId,
}) => {
  const frame = useCurrentFrame();
  const uid = headClipId ?? `hclip-${variant}-${Math.round(x)}-${Math.round(y)}`;

  // Living micro-animations
  const breath = Math.sin(frame * 0.11 + x * 0.02) * 2.2;
  const walkPhase = pose === "walk" ? frame * 0.24 : 0;
  const legSwing = pose === "walk" ? Math.sin(walkPhase) * 24 : 0;
  const walkBob = pose === "walk" ? Math.abs(Math.cos(walkPhase)) * 6 : 0;
  const shiver =
    mood === "overloaded" || mood === "angry" ? Math.sin(frame * 1.4) * 1.6 : 0;
  const blinkCycle = (frame + Math.round(x)) % 115;
  const isBlinking =
    blinkCycle > 110 &&
    mood !== "happy" &&
    mood !== "angry" &&
    mood !== "crying" &&
    mood !== "back";

  const hasGlasses =
    variant === "kid2_glasses_tufts" || variant === "kid3_ponytail_glasses";
  const shadeCfg = SHADE_COLORS[shade];

  // Head center in local coordinates (origin = floor between feet)
  const headR = 58;
  const hipY = pose === "sit" ? -64 : -92;
  const shY = pose === "slouch" ? -144 : pose === "sit" ? -128 : -154;
  const headCY = shY - headR - 6 + breath - walkBob;

  return (
    <g
      transform={`translate(${(x + shiver).toFixed(1)}, ${y.toFixed(1)}) scale(${(flipX ? -scale : scale).toFixed(3)}, ${scale.toFixed(3)})`}
    >
      <defs>
        <clipPath id={uid}>
          <circle cx="0" cy={headCY} r={headR} />
        </clipPath>
      </defs>

      {/* Soft elliptical cast shadow on floor */}
      {castShadow && showBody && (
        <ellipse
          cx="0"
          cy="3"
          rx="42"
          ry="10"
          fill="#0C1118"
          opacity="0.34"
        />
      )}

      {/* ─── ARTICULATED STICKMAN BODY (Thin expressive ink lines like 1.mp4) ─── */}
      {showBody && (
        <g
          stroke={INK}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          {/* Legs */}
          {pose === "sit" ? (
            <>
              <path d={`M -7 ${hipY} L -26 ${hipY + 12} L -22 0`} />
              <path d={`M 7 ${hipY} L 26 ${hipY + 12} L 22 0`} />
            </>
          ) : (
            <>
              <path
                d={`M -5 ${hipY} Q ${(-12 + legSwing * 0.4).toFixed(1)} -44 ${(-14 + legSwing).toFixed(1)} 0`}
              />
              <path
                d={`M 5 ${hipY} Q ${(12 - legSwing * 0.4).toFixed(1)} -44 ${(14 - legSwing).toFixed(1)} 0`}
              />
            </>
          )}

          {/* Spine / Torso */}
          <path
            d={
              pose === "slouch"
                ? `M 0 ${hipY} Q -10 ${(hipY + shY) * 0.5} 0 ${shY}`
                : `M 0 ${hipY} L 0 ${shY}`
            }
            strokeWidth="4.6"
          />

          {/* Arms by Pose */}
          {pose === "holdPhone" ? (
            <>
              <path d={`M 0 ${shY + 8} Q -24 ${shY + 34} -6 ${shY + 46}`} />
              <path d={`M 0 ${shY + 8} Q 26 ${shY + 32} 10 ${shY + 44}`} />
              {/* Glowing mini smartphone */}
              <rect
                x="-6"
                y={shY + 34}
                width="16"
                height="24"
                rx="3"
                fill="#E0F5FF"
                stroke={INK}
                strokeWidth="2.4"
              />
            </>
          ) : pose === "hugRight" ? (
            <>
              <path d={`M 0 ${shY + 8} Q -20 ${shY + 38} -16 ${shY + 62}`} />
              <path d={`M 0 ${shY + 8} Q 42 ${shY + 2} 84 ${shY + 12}`} />
            </>
          ) : pose === "hugLeft" ? (
            <>
              <path d={`M 0 ${shY + 8} Q -42 ${shY + 2} -84 ${shY + 12}`} />
              <path d={`M 0 ${shY + 8} Q 20 ${shY + 38} 16 ${shY + 62}`} />
            </>
          ) : pose === "pointRight" ? (
            <>
              <path d={`M 0 ${shY + 8} Q -18 ${shY + 38} -14 ${shY + 62}`} />
              <path d={`M 0 ${shY + 8} L 44 ${shY - 4} L 76 ${shY - 14}`} />
            </>
          ) : pose === "pointLeft" ? (
            <>
              <path d={`M 0 ${shY + 8} L -44 ${shY - 4} L -76 ${shY - 14}`} />
              <path d={`M 0 ${shY + 8} Q 18 ${shY + 38} 14 ${shY + 62}`} />
            </>
          ) : pose === "handsOnHead" ? (
            <>
              <path d={`M 0 ${shY + 8} Q -54 ${shY - 18} -46 ${headCY + 4}`} />
              <path d={`M 0 ${shY + 8} Q 54 ${shY - 18} 46 ${headCY + 4}`} />
            </>
          ) : (
            <>
              <path
                d={`M 0 ${shY + 8} Q ${(-18 - legSwing * 0.4).toFixed(1)} ${shY + 38} ${(-14 - legSwing * 0.6).toFixed(1)} ${shY + 66}`}
              />
              <path
                d={`M 0 ${shY + 8} Q ${(18 + legSwing * 0.4).toFixed(1)} ${shY + 38} ${(14 + legSwing * 0.6).toFixed(1)} ${shY + 66}`}
              />
            </>
          )}
        </g>
      )}

      {/* ─── ASSET #1 HEAD + HAIR + CEL-SHADING + EXPRESSIONS ─── */}
      <g>
        {/* Back Hair Layer (Bob flaps, Ponytail, Twin Pigtails) */}
        {variant === "kid1_bob" && (
          <path
            d={`M -56 ${headCY + 8} L -72 ${headCY + 52} C -48 ${headCY + 62}, 48 ${headCY + 62}, 72 ${headCY + 52} L 56 ${headCY + 8} Z`}
            fill={HEAD_WHITE}
            stroke={INK}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
        )}
        {variant === "kid3_ponytail_glasses" && (
          <g>
            <path
              d={`M -4 ${headCY - 52} C -8 ${headCY - 92}, -42 ${headCY - 108}, -66 ${headCY - 92} C -84 ${headCY - 78}, -78 ${headCY - 48}, -62 ${headCY - 38} C -68 ${headCY - 28}, -68 ${headCY - 18}, -58 ${headCY - 20} C -42 ${headCY - 24}, -34 ${headCY - 42}, -38 ${headCY - 58} C -40 ${headCY - 70}, -26 ${headCY - 72}, -16 ${headCY - 56}`}
              fill={HEAD_WHITE}
              stroke={INK}
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={`M -56 ${headCY - 80} C -68 ${headCY - 70}, -66 ${headCY - 52}, -54 ${headCY - 42}`}
              fill="none"
              stroke={INK}
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        )}
        {variant === "kid5_pigtails" && (
          <g
            fill="none"
            stroke={INK}
            strokeWidth="4.2"
            strokeLinecap="round"
          >
            <path
              d={`M -52 ${headCY - 26} C -78 ${headCY - 58}, -106 ${headCY - 46}, -102 ${headCY - 12} C -100 ${headCY + 8}, -90 ${headCY + 20}, -96 ${headCY + 30} M -62 ${headCY - 20} C -82 ${headCY - 40}, -92 ${headCY - 26}, -84 ${headCY - 2} C -80 ${headCY + 10}, -76 ${headCY + 20}, -82 ${headCY + 30}`}
            />
            <path
              d={`M 52 ${headCY - 26} C 78 ${headCY - 58}, 106 ${headCY - 46}, 102 ${headCY - 12} C 100 ${headCY + 8}, 90 ${headCY + 20}, 96 ${headCY + 30} M 62 ${headCY - 20} C 82 ${headCY - 40}, 92 ${headCY - 26}, 84 ${headCY - 2} C 80 ${headCY + 10}, 76 ${headCY + 20}, 82 ${headCY + 30}`}
            />
          </g>
        )}
        {(variant === "kid2_glasses_tufts" || variant === "kid4_tufts") && (
          <path
            d={`M -8 ${headCY - 56} C -8 ${headCY - 74}, -2 ${headCY - 84}, 6 ${headCY - 86} M 0 ${headCY - 56} C 8 ${headCY - 72}, 18 ${headCY - 78}, 26 ${headCY - 76} M 10 ${headCY - 54} C 20 ${headCY - 66}, 30 ${headCY - 68}, 36 ${headCY - 62}`}
            fill="none"
            stroke={INK}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        )}

        {/* Asset #1 Cute Ears */}
        <circle
          cx={-headR - 3}
          cy={headCY + 4}
          r="9.5"
          fill={HEAD_WHITE}
          stroke={INK}
          strokeWidth="3.8"
        />
        <circle
          cx={headR + 3}
          cy={headCY + 4}
          r="9.5"
          fill={HEAD_WHITE}
          stroke={INK}
          strokeWidth="3.8"
        />

        {/* Base Head Circle */}
        <circle
          cx="0"
          cy={headCY}
          r={headR}
          fill={HEAD_WHITE}
          stroke={INK}
          strokeWidth="4.5"
        />

        {/* 2-TONE CINEMATIC CEL-SHADING CRESCENT (clipped cleanly to head!) */}
        <g clipPath={`url(#${uid})`}>
          {shadeSide === "bottom" && (
            <path
              d={`M ${-headR - 10} ${headCY + 6} Q 0 ${headCY + 28} ${headR + 10} ${headCY - 4} L ${headR + 10} ${headCY + headR + 10} L ${-headR - 10} ${headCY + headR + 10} Z`}
              fill={shadeCfg.fill}
              opacity={shadeCfg.opacity}
            />
          )}
          {shadeSide === "left" && (
            <path
              d={`M -4 ${headCY - headR - 10} Q 18 ${headCY} -12 ${headCY + headR + 10} L ${-headR - 10} ${headCY + headR + 10} L ${-headR - 10} ${headCY - headR - 10} Z`}
              fill={shadeCfg.fill}
              opacity={shadeCfg.opacity}
            />
          )}
          {shadeSide === "right" && (
            <path
              d={`M 4 ${headCY - headR - 10} Q -18 ${headCY} 12 ${headCY + headR + 10} L ${headR + 10} ${headCY + headR + 10} L ${headR + 10} ${headCY - headR - 10} Z`}
              fill={shadeCfg.fill}
              opacity={shadeCfg.opacity}
            />
          )}
          {mood === "back" && (
            <circle
              cx="0"
              cy={headCY}
              r={headR}
              fill={shadeCfg.fill}
              opacity={shadeCfg.opacity * 0.55}
            />
          )}
        </g>

        {/* Front Bangs (Asset #1 signatures) */}
        {mood !== "back" &&
          (variant === "kid1_bob" ||
            variant === "kid3_ponytail_glasses" ||
            variant === "kid5_pigtails") && (
            <path
              d={`M -54 ${headCY - 12} C -30 ${headCY - 20}, -6 ${headCY - 34}, 4 ${headCY - 56} C 12 ${headCY - 34}, 32 ${headCY - 20}, 54 ${headCY - 12}`}
              fill="none"
              stroke={INK}
              strokeWidth="4.0"
              strokeLinecap="round"
            />
          )}
        {mood !== "back" && variant === "kid6_sidepart" && (
          <g fill="none" stroke={INK} strokeLinecap="round">
            <path
              d={`M -54 ${headCY - 14} C -30 ${headCY - 24}, -4 ${headCY - 38}, 4 ${headCY - 56} C 14 ${headCY - 38}, 34 ${headCY - 24}, 54 ${headCY - 16}`}
              strokeWidth="4.0"
            />
            <path
              d={`M -44 ${headCY - 32} C -26 ${headCY - 38}, -12 ${headCY - 44}, -2 ${headCY - 56}`}
              strokeWidth="3.0"
            />
          </g>
        )}

        {/* ─── 11 PSYCHOLOGICAL ANIME/COMIC EXPRESSIONS (Exact style of 1.mp4!) ─── */}
        {mood !== "back" && (
          <g>
            {/* Gloom vertical lines on forehead for tired / cold / awkward */}
            {(mood === "tired" || mood === "cold") && (
              <g stroke={INK} strokeWidth="2.2" strokeLinecap="round" opacity="0.65">
                {[-28, -18, -8, 2, 12, 22].map((lx) => (
                  <line
                    key={lx}
                    x1={lx}
                    y1={headCY - 46}
                    x2={lx}
                    y2={headCY - 28}
                  />
                ))}
              </g>
            )}

            {/* Asset #1 Round Glasses (drawn behind/around eyes for kid2 & kid3) */}
            {hasGlasses && (
              <g stroke={INK} strokeWidth="3.6" fill={HEAD_WHITE} fillOpacity="0.25">
                <circle cx="-22" cy={headCY + 2} r="21" />
                <circle cx="22" cy={headCY + 2} r="21" />
                <line x1="-1" y1={headCY + 2} x2="1" y2={headCY + 2} />
              </g>
            )}

            {/* Eyes & Mouth by Mood */}
            {mood === "tired" && (
              <g>
                {/* Half-closed heavy eyelids */}
                <path
                  d={`M -36 ${headCY - 4} L -8 ${headCY - 4} A 14 14 0 0 1 -36 ${headCY - 4} Z`}
                  fill={HEAD_WHITE}
                  stroke={INK}
                  strokeWidth="3.4"
                />
                <path
                  d={`M 8 ${headCY - 4} L 36 ${headCY - 4} A 14 14 0 0 1 8 ${headCY - 4} Z`}
                  fill={HEAD_WHITE}
                  stroke={INK}
                  strokeWidth="3.4"
                />
                <circle cx="-22" cy={headCY + 2} r="2.8" fill={INK} />
                <circle cx="22" cy={headCY + 2} r="2.8" fill={INK} />
                {/* Flat tired mouth */}
                <path
                  d={`M -12 ${headCY + 26} Q 0 ${headCY + 24} 12 ${headCY + 26}`}
                  fill="none"
                  stroke={INK}
                  strokeWidth="3.4"
                  strokeLinecap="round"
                />
              </g>
            )}

            {mood === "cold" && (
              <g>
                <path
                  d={`M -36 ${headCY - 2} L -8 ${headCY + 4} A 14 12 0 0 1 -36 ${headCY - 2} Z`}
                  fill={HEAD_WHITE}
                  stroke={INK}
                  strokeWidth="3.4"
                />
                <path
                  d={`M 8 ${headCY + 4} L 36 ${headCY - 2} A 14 12 0 0 1 8 ${headCY + 4} Z`}
                  fill={HEAD_WHITE}
                  stroke={INK}
                  strokeWidth="3.4"
                />
                <circle cx="-22" cy={headCY + 6} r="2.8" fill={INK} />
                <circle cx="22" cy={headCY + 6} r="2.8" fill={INK} />
                <line
                  x1="-12"
                  y1={headCY + 28}
                  x2="12"
                  y2={headCY + 28}
                  stroke={INK}
                  strokeWidth="3.6"
                  strokeLinecap="round"
                />
              </g>
            )}

            {mood === "happy" && (
              <g>
                {/* Cheerful > < eyes */}
                <path
                  d={`M -32 ${headCY - 6} L -16 ${headCY + 2} L -32 ${headCY + 10}`}
                  fill="none"
                  stroke={INK}
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={`M 32 ${headCY - 6} L 16 ${headCY + 2} L 32 ${headCY + 10}`}
                  fill="none"
                  stroke={INK}
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Wide happy smile with warm red mouth */}
                <path
                  d={`M -20 ${headCY + 18} C -8 ${headCY + 22}, 8 ${headCY + 22}, 20 ${headCY + 18} C 16 ${headCY + 38}, -16 ${headCY + 38}, -20 ${headCY + 18} Z`}
                  fill="#B93B3B"
                  stroke={INK}
                  strokeWidth="3.4"
                  strokeLinejoin="round"
                />
              </g>
            )}

            {(mood === "smile" || mood === "calm") && (
              <g>
                {isBlinking ? (
                  <>
                    <line x1="-28" y1={headCY + 2} x2="-14" y2={headCY + 2} stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
                    <line x1="14" y1={headCY + 2} x2="28" y2={headCY + 2} stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
                  </>
                ) : (
                  <>
                    <ellipse cx="-22" cy={headCY + 2} rx="4.5" ry="7.2" fill={INK} />
                    <ellipse cx="22" cy={headCY + 2} rx="4.5" ry="7.2" fill={INK} />
                  </>
                )}
                {mood === "smile" ? (
                  <path
                    d={`M -16 ${headCY + 22} Q 0 ${headCY + 34} 16 ${headCY + 22}`}
                    fill="none"
                    stroke={INK}
                    strokeWidth="3.6"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d={`M -10 ${headCY + 24} Q 0 ${headCY + 28} 10 ${headCY + 24}`}
                    fill="none"
                    stroke={INK}
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                )}
              </g>
            )}

            {(mood === "overloaded" || mood === "awkward") && (
              <g>
                {/* Wide stressed eyes */}
                <circle cx="-21" cy={headCY - 2} r="15" fill={HEAD_WHITE} stroke={INK} strokeWidth="3.2" />
                <circle cx="21" cy={headCY - 2} r="13" fill={HEAD_WHITE} stroke={INK} strokeWidth="3.2" />
                <circle cx="-20" cy={headCY - 1} r="2.8" fill={INK} />
                <circle cx="20" cy={headCY - 1} r="2.8" fill={INK} />
                {/* Wavy anxious mouth ~~~ */}
                <path
                  d={`M -18 ${headCY + 24} Q -10 ${headCY + 18} -4 ${headCY + 24} T 10 ${headCY + 24} T 20 ${headCY + 22}`}
                  fill="none"
                  stroke={INK}
                  strokeWidth="3.4"
                  strokeLinecap="round"
                />
                {/* Large comic sweat drop */}
                <path
                  d={`M 48 ${headCY - 32} C 56 ${headCY - 18}, 58 ${headCY - 8}, 48 ${headCY - 6} C 38 ${headCY - 8}, 40 ${headCY - 18}, 48 ${headCY - 32} Z`}
                  fill="#E6F4FF"
                  stroke={INK}
                  strokeWidth="2.8"
                />
              </g>
            )}

            {mood === "angry" && (
              <g>
                {/* Furrowed brows + angry eyes */}
                <circle cx="-20" cy={headCY + 2} r="13" fill={HEAD_WHITE} stroke={INK} strokeWidth="3.2" />
                <circle cx="20" cy={headCY + 2} r="13" fill={HEAD_WHITE} stroke={INK} strokeWidth="3.2" />
                <circle cx="-18" cy={headCY + 3} r="3" fill={INK} />
                <circle cx="18" cy={headCY + 3} r="3" fill={INK} />
                <path d={`M -36 ${headCY - 16} L -6 ${headCY - 4} M 36 ${headCY - 16} L 6 ${headCY - 4}`} stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
                {/* Gritted teeth box */}
                <rect x="-18" y={headCY + 20} width="36" height="16" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
                <line x1="-18" y1={headCY + 28} x2="18" y2={headCY + 28} stroke={INK} strokeWidth="2.2" />
                <line x1="-6" y1={headCY + 20} x2="-6" y2={headCY + 36} stroke={INK} strokeWidth="2.2" />
                <line x1="6" y1={headCY + 20} x2="6" y2={headCY + 36} stroke={INK} strokeWidth="2.2" />
                {/* Anger vein mark on forehead */}
                <path
                  d={`M -34 ${headCY - 34} Q -28 ${headCY - 28} -34 ${headCY - 22} M -24 ${headCY - 34} Q -30 ${headCY - 28} -24 ${headCY - 22}`}
                  fill="none"
                  stroke="#D9443A"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </g>
            )}

            {mood === "shocked" && (
              <g>
                <circle cx="-21" cy={headCY - 2} r="15" fill={HEAD_WHITE} stroke={INK} strokeWidth="3.2" />
                <circle cx="21" cy={headCY - 2} r="15" fill={HEAD_WHITE} stroke={INK} strokeWidth="3.2" />
                <circle cx="-21" cy={headCY - 2} r="2.8" fill={INK} />
                <circle cx="21" cy={headCY - 2} r="2.8" fill={INK} />
                <ellipse cx="0" cy={headCY + 26} rx="9" ry="13" fill="#6F2626" stroke={INK} strokeWidth="3.4" />
              </g>
            )}

            {mood === "crying" && (
              <g>
                {/* Streaming tears */}
                <path
                  d={`M -24 ${headCY + 6} L -28 ${headCY + 44} M -18 ${headCY + 6} L -20 ${headCY + 46} M 18 ${headCY + 6} L 20 ${headCY + 46} M 24 ${headCY + 6} L 28 ${headCY + 44}`}
                  stroke="#9AD4F5"
                  strokeWidth="5"
                  strokeLinecap="round"
                  opacity="0.85"
                />
                <path d={`M -30 ${headCY - 4} L -14 ${headCY + 4} L -30 ${headCY + 10}`} fill="none" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
                <path d={`M 30 ${headCY - 4} L 14 ${headCY + 4} L 30 ${headCY + 10}`} fill="none" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
                <path
                  d={`M -14 ${headCY + 30} Q 0 ${headCY + 16} 14 ${headCY + 30} Z`}
                  fill="#B93B3B"
                  stroke={INK}
                  strokeWidth="3.2"
                />
              </g>
            )}
          </g>
        )}
      </g>
    </g>
  );
};

// ═════════════════════════════════════════════════════════════════════════════
// 10 MOODY CINEMATIC PERSPECTIVE SETS (Inspired by 1.mp4!)
// ═════════════════════════════════════════════════════════════════════════════

/** SET 1: Midnight Blue Bedroom with glowing phone & optional expanding red stress sphere */
export const BedroomNightSet: React.FC<{
  redBlobProgress?: number; // 0..1 expands crimson anxiety sphere
  phoneGlow?: boolean;
}> = ({ redBlobProgress = 0, phoneGlow = true }) => (
  <g>
    <defs>
      <linearGradient id="bedWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1B283C" />
        <stop offset="100%" stopColor="#101824" />
      </linearGradient>
      <radialGradient id="phoneHalo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#7FD4FF" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#7FD4FF" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#bedWall)" />
    {/* Floor */}
    <polygon points="0,540 1280,540 1280,720 0,720" fill="#0E141E" stroke={INK} strokeWidth="3" />
    {/* Window with night skyline */}
    <rect x="78" y="88" width="240" height="260" fill="#2A4266" stroke={INK} strokeWidth="4" />
    <rect x="108" y="210" width="42" height="138" fill="#18273D" />
    <rect x="165" y="170" width="52" height="178" fill="#152236" />
    <rect x="232" y="230" width="54" height="118" fill="#1B2C45" />
    <line x1="198" y1="88" x2="198" y2="348" stroke={INK} strokeWidth="4" />
    <line x1="78" y1="218" x2="318" y2="218" stroke={INK} strokeWidth="4" />
    {/* Moonlight cast on floor */}
    <polygon points="78,540 318,540 440,720 120,720" fill="#5D89C4" opacity="0.14" />
    {/* Bed in perspective */}
    <polygon points="440,460 1020,460 1120,620 380,620" fill="#233248" stroke={INK} strokeWidth="4" />
    <polygon points="380,620 1120,620 1120,680 380,680" fill="#182334" stroke={INK} strokeWidth="4" />
    <rect x="460" y="425" width="150" height="44" rx="14" fill="#3B4F6B" stroke={INK} strokeWidth="3.5" />
    {/* Optional glowing phone halo */}
    {phoneGlow && <circle cx="640" cy="410" r="220" fill="url(#phoneHalo)" />}
    {/* Optional expanding red anxiety sphere (iconic shot from 1.mp4!) */}
    {redBlobProgress > 0.01 && (
      <circle
        cx="640"
        cy="390"
        r={80 + redBlobProgress * 260}
        fill="#8E1A16"
        opacity={0.78 + redBlobProgress * 0.16}
        stroke="#4D0A08"
        strokeWidth="5"
      />
    )}
  </g>
);

/** SET 2: Golden Warm Sunset Alleyway (1-point perspective + overhead wires + lanterns) */
export const SunsetAlleySet: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="alleySky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#6C5B54" />
        <stop offset="52%" stopColor="#E6B27A" />
        <stop offset="100%" stopColor="#FFF4CC" />
      </linearGradient>
      <linearGradient id="alleyGround" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F5DCAA" />
        <stop offset="100%" stopColor="#7C6453" />
      </linearGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#alleySky)" />
    {/* Perspective Ground */}
    <polygon points="480,460 800,460 1280,720 0,720" fill="url(#alleyGround)" stroke={INK} strokeWidth="3" />
    {/* Left Building Wall */}
    <polygon points="0,0 480,220 480,460 0,680" fill="#5A4A42" stroke={INK} strokeWidth="4" />
    <polygon points="0,0 480,220 480,460 0,680" fill="none" stroke={INK} strokeWidth="1.5" transform="translate(3,-2)" opacity="0.5" />
    {/* Right Building Wall (warm lit) */}
    <polygon points="1280,0 800,220 800,460 1280,680" fill="#C99B6D" stroke={INK} strokeWidth="4" />
    {/* Architectural Shutter Lines & Windows */}
    {[120, 240, 360].map((x) => (
      <g key={x} stroke={INK} strokeWidth="2.5" opacity="0.7">
        <line x1={x} y1={x * 0.45} x2={x} y2={680 - x * 0.45} />
        <line x1={1280 - x} y1={x * 0.45} x2={1280 - x} y2={680 - x * 0.45} />
      </g>
    ))}
    {/* Vending Machine on Left */}
    <polygon points="110,360 270,385 270,645 110,665" fill="#46332D" stroke={INK} strokeWidth="3.5" />
    <polygon points="270,385 305,392 305,632 270,645" fill="#F2F0E6" stroke={INK} strokeWidth="3" />
    {/* Glowing Warm Lanterns on Right */}
    <circle cx="880" cy="360" r="24" fill="#FFBE6B" stroke={INK} strokeWidth="3" />
    <circle cx="920" cy="350" r="26" fill="#FFAA4D" stroke={INK} strokeWidth="3" />
    {/* Overhead Power Lines */}
    <g stroke={INK} strokeWidth="2" fill="none" opacity="0.65">
      <path d="M 160 80 Q 640 185 1120 75" />
      <path d="M 240 130 Q 640 215 1040 120" />
      <path d="M 320 175 Q 640 240 960 165" />
    </g>
    {/* Sunset Glow Flare at Vanishing Point */}
    <ellipse cx="640" cy="430" rx="220" ry="130" fill="#FFF7D6" opacity="0.52" />
  </g>
);

/** SET 3: Dark Perspective Hallway (Isolation metaphor) */
export const DarkHallwaySet: React.FC = () => (
  <g>
    <rect width="1280" height="720" fill="#23201E" />
    <polygon points="0,0 520,240 760,240 1280,0" fill="#191716" stroke={INK} strokeWidth="3" />
    <polygon points="0,720 520,440 760,440 1280,720" fill="#322C27" stroke={INK} strokeWidth="3" />
    <polygon points="0,0 520,240 520,440 0,720" fill="#3B342D" stroke={INK} strokeWidth="3" />
    <polygon points="1280,0 760,240 760,440 1280,720" fill="#463E34" stroke={INK} strokeWidth="3" />
    {/* Far Light Opening */}
    <rect x="520" y="240" width="240" height="200" fill="#7D725D" stroke={INK} strokeWidth="3" />
    <ellipse cx="640" cy="340" rx="180" ry="150" fill="#FFE6B3" opacity="0.22" />
  </g>
);

/** SET 4: Late-Night Office Cubicles (Cool fluorescent fatigue) */
export const OfficeNightSet: React.FC = () => (
  <g>
    <rect width="1280" height="720" fill="#273242" />
    {/* Perspective Ceiling Grid */}
    <polygon points="0,0 1280,0 1280,220 0,220" fill="#3A4554" stroke={INK} strokeWidth="3" />
    {[-200, 100, 400, 700, 1000, 1300].map((gx) => (
      <line key={gx} x1={gx} y1="0" x2={640 + (gx - 640) * 0.4} y2="220" stroke={INK} strokeWidth="2" opacity="0.45" />
    ))}
    {/* Cubicle Wall & Desk */}
    <rect x="0" y="470" width="1280" height="250" fill="#1D2633" stroke={INK} strokeWidth="4" />
    <polygon points="0,520 1280,520 1280,610 0,610" fill="#4B433C" stroke={INK} strokeWidth="3.5" />
    {/* Glowing Blue Monitors */}
    <rect x="140" y="370" width="190" height="125" rx="6" fill="#6390B8" stroke={INK} strokeWidth="4" />
    <rect x="920" y="370" width="210" height="125" rx="6" fill="#6390B8" stroke={INK} strokeWidth="4" />
    {/* Stacks of Documents */}
    <rect x="380" y="450" width="90" height="70" fill="#D5CDBF" stroke={INK} strokeWidth="3" />
    <rect x="800" y="440" width="85" height="80" fill="#C4BCAE" stroke={INK} strokeWidth="3" />
  </g>
);

/** SET 5: Warm Restaurant / Hotpot Table */
export const DiningTableSet: React.FC = () => (
  <g>
    <defs>
      <radialGradient id="lampWarm" cx="50%" cy="22%" r="68%">
        <stop offset="0%" stopColor="#FFE8B0" stopOpacity="0.95" />
        <stop offset="55%" stopColor="#B88E66" stopOpacity="0.88" />
        <stop offset="100%" stopColor="#46372C" stopOpacity="1" />
      </radialGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#lampWarm)" />
    {/* Hanging Pendant Lamp */}
    <line x1="640" y1="0" x2="640" y2="85" stroke={INK} strokeWidth="4" />
    <path d="M 560 130 Q 640 65 720 130 Z" fill="#5E493A" stroke={INK} strokeWidth="4" />
    <ellipse cx="640" cy="132" rx="65" ry="12" fill="#FFF7D6" />
    {/* Dining Table */}
    <polygon points="280,470 1000,470 1060,550 220,550" fill="#B57A4B" stroke={INK} strokeWidth="4" />
    <line x1="300" y1="550" x2="300" y2="720" stroke={INK} strokeWidth="7" />
    <line x1="980" y1="550" x2="980" y2="720" stroke={INK} strokeWidth="7" />
    {/* Hotpot & Drinks */}
    <ellipse cx="640" cy="496" rx="76" ry="22" fill="#F2D06B" stroke={INK} strokeWidth="3.5" />
    <rect x="470" y="425" width="26" height="62" rx="6" fill="#4B7B59" stroke={INK} strokeWidth="3" />
    <rect x="510" y="432" width="24" height="55" rx="6" fill="#5D8C6A" stroke={INK} strokeWidth="3" />
  </g>
);

/** SET 6: Phone Attack Metaphor (Glowing smartphone + ballooning red notification dots + speedlines!) */
export const PhoneAttackSet: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.35) * 0.08;
  const burst = interpolate(frame, [0, 35], [0.2, 1], { extrapolateRight: "clamp" });

  return (
    <g>
      <rect width="1280" height="720" fill="#E8C9A2" />
      {/* Manga Speedlines */}
      {Array.from({ length: 28 }).map((_, i) => {
        const ang = (i / 28) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={640 + Math.cos(ang) * 240}
            y1={360 + Math.sin(ang) * 240}
            x2={640 + Math.cos(ang) * 820}
            y2={360 + Math.sin(ang) * 820}
            stroke={INK}
            strokeWidth={i % 2 === 0 ? 3.5 : 1.8}
            opacity="0.45"
          />
        );
      })}
      {/* Smartphone */}
      <rect x="500" y="70" width="280" height="510" rx="22" fill="#FFFFFF" stroke={INK} strokeWidth="7" />
      {/* Voice message bars */}
      {[150, 220, 290, 360].map((by, idx) => (
        <rect
          key={by}
          x="530"
          y={by}
          width={140 + (idx % 2) * 55}
          height="42"
          rx="12"
          fill="#95EC69"
          stroke={INK}
          strokeWidth="2.8"
        />
      ))}
      {/* Attacking Giant Red Notification Dots */}
      <g transform={`translate(640, 280) scale(${(burst * pulse).toFixed(3)}) translate(-640, -280)`}>
        <circle cx="760" cy="180" r="68" fill="#E53935" stroke="#8E1A16" strokeWidth="4" />
        <text x="760" y="196" textAnchor="middle" fill="#FFFFFF" fontSize="42" fontWeight="900">15</text>
        <circle cx="910" cy="160" r="95" fill="#E53935" opacity="0.88" />
        <circle cx="515" cy="240" r="36" fill="#E53935" />
        <circle cx="430" cy="150" r="54" fill="#E53935" opacity="0.85" />
        <circle cx="840" cy="340" r="46" fill="#E53935" opacity="0.9" />
      </g>
    </g>
  );
};

/** SET 7: Psychological Projection Spotlight Room (Giant shadowy stickman on wall!) */
export const ProjectorRoomSet: React.FC = () => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame * 0.08) * 14;
  return (
    <g>
      <rect width="1280" height="720" fill="#171619" />
      {/* Projection Screen Wall */}
      <rect x="190" y="60" width="900" height="440" fill="#2A292E" stroke={INK} strokeWidth="5" />
      {/* Spotlight Circle */}
      <circle cx="640" cy="260" r="205" fill="#D5D2CA" opacity="0.85" />
      {/* Giant Projected Shadow Stickman */}
      <g transform={`translate(${(640 + sway).toFixed(1)}, 420)`} opacity="0.58">
        <circle cx="0" cy="-190" r="52" fill="#2B292D" />
        <line x1="0" y1="-138" x2="0" y2="-40" stroke="#2B292D" strokeWidth="14" strokeLinecap="round" />
        <line x1="0" y1="-115" x2="-58" y2="-52" stroke="#2B292D" strokeWidth="11" strokeLinecap="round" />
        <line x1="0" y1="-115" x2="58" y2="-52" stroke="#2B292D" strokeWidth="11" strokeLinecap="round" />
        <line x1="0" y1="-40" x2="-34" y2="55" stroke="#2B292D" strokeWidth="12" strokeLinecap="round" />
        <line x1="0" y1="-40" x2="34" y2="55" stroke="#2B292D" strokeWidth="12" strokeLinecap="round" />
      </g>
      {/* Foreground Desk/Floor */}
      <polygon points="0,520 1280,520 1280,720 0,720" fill="#121114" stroke={INK} strokeWidth="4" />
    </g>
  );
};

/** SET 8: Rainy Night Bus Stop (Animated diagonal rain + warm lightbox!) */
export const RainyBusStopSet: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <g>
      <rect width="1280" height="720" fill="#1D2733" />
      {/* Wet Road */}
      <rect x="0" y="530" width="1280" height="190" fill="#151C24" stroke={INK} strokeWidth="3" />
      {/* Bus Shelter Roof & Glass */}
      <rect x="180" y="130" width="900" height="40" fill="#2B3540" stroke={INK} strokeWidth="4" />
      <rect x="210" y="170" width="600" height="360" fill="#293645" fillOpacity="0.7" stroke={INK} strokeWidth="4" />
      {/* Glowing Warm Lightbox Ad Panel */}
      <rect x="830" y="170" width="210" height="360" fill="#FFF3D1" stroke={INK} strokeWidth="5" />
      {/* Bench */}
      <rect x="260" y="455" width="480" height="22" fill="#46525E" stroke={INK} strokeWidth="3.5" />
      <line x1="300" y1="477" x2="300" y2="530" stroke={INK} strokeWidth="6" />
      <line x1="700" y1="477" x2="700" y2="530" stroke={INK} strokeWidth="6" />
      {/* Animated Diagonal Rain */}
      <g stroke="#B8D4E8" strokeWidth="2" opacity="0.45">
        {Array.from({ length: 34 }).map((_, i) => {
          const rx = ((i * 87 + frame * 11) % 1360) - 40;
          const ry = ((i * 113 + frame * 26) % 760) - 40;
          return <line key={i} x1={rx} y1={ry} x2={rx - 14} y2={ry + 42} />;
        })}
      </g>
    </g>
  );
};

/** SET 9: Laundromat (Rows of washing machines + teal waiting chairs!) */
export const LaundromatSet: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <g>
      <rect width="1280" height="720" fill="#D5D7D3" />
      {/* Tiled Floor */}
      <polygon points="0,500 1280,500 1280,720 0,720" fill="#E8EAE6" stroke={INK} strokeWidth="3" />
      {[160, 320, 480, 640, 800, 960, 1120].map((tx) => (
        <line key={tx} x1={tx} y1="500" x2={tx + (tx - 640) * 0.45} y2="720" stroke="#B7BDB8" strokeWidth="2" />
      ))}
      {/* Row of Washing Machines */}
      {[120, 300, 480, 660, 840, 1020].map((mx, idx) => (
        <g key={mx}>
          <rect x={mx} y="160" width="165" height="330" fill="#ECEAE0" stroke={INK} strokeWidth="3.5" />
          <line x1={mx} y1="325" x2={mx + 165} y2="325" stroke={INK} strokeWidth="3" />
          <circle cx={mx + 82} cy="242" r="46" fill={idx % 2 === 0 ? "#8B7558" : "#6B7C88"} stroke={INK} strokeWidth="3.5" />
          <circle cx={mx + 82} cy="408" r="46" fill="#46505A" stroke={INK} strokeWidth="3.5" />
          {/* Subtle spinning highlight */}
          <path
            d={`M ${mx + 82} 242 L ${(mx + 82 + Math.cos(frame * 0.15 + idx) * 28).toFixed(1)} ${(242 + Math.sin(frame * 0.15 + idx) * 28).toFixed(1)}`}
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      ))}
      {/* Teal Waiting Chairs */}
      {[210, 410, 610, 810].map((cx) => (
        <g key={cx}>
          <rect x={cx} y="415" width="130" height="82" rx="4" fill="#6BB3B5" stroke={INK} strokeWidth="3.5" />
          <line x1={cx + 16} y1="497" x2={cx + 16} y2="575" stroke={INK} strokeWidth="4.5" />
          <line x1={cx + 114} y1="497" x2={cx + 114} y2="575" stroke={INK} strokeWidth="4.5" />
        </g>
      ))}
    </g>
  );
};

/** SET 10: Stairwell & Emotional Burst / Marbles Pile */
export const StairwellBurstSet: React.FC<{
  mode: "marbles" | "redBurst" | "calm";
}> = ({ mode }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <rect width="1280" height="720" fill={mode === "redBurst" ? "#C25941" : "#6D6256"} />
      {/* Steps on Right */}
      {[0, 1, 2, 3, 4, 5].map((st) => (
        <rect
          key={st}
          x={640 + st * 48}
          y={480 - st * 46}
          width={640}
          height={46}
          fill={mode === "redBurst" ? "#9C412D" : "#5A5045"}
          stroke={INK}
          strokeWidth="3.5"
        />
      ))}
      {/* Door Frame on Left */}
      <rect x="110" y="100" width="260" height="460" fill="#4D3729" stroke={INK} strokeWidth="4.5" />
      <rect x="0" y="540" width="1280" height="180" fill="#4B433B" stroke={INK} strokeWidth="3.5" />

      {/* Piling Emotion Marbles (Metaphor for suppressed feelings!) */}
      {mode === "marbles" &&
        Array.from({ length: 26 }).map((_, i) => {
          const mx = 120 + ((i * 97) % 1040);
          const my = 470 + ((i * 43) % 210);
          const drop = Math.min(1, Math.max(0, (frame - i * 1.5) / 14));
          return (
            <circle
              key={i}
              cx={mx}
              cy={my - (1 - drop) * 180}
              r={18 + (i % 3) * 6}
              fill={i % 4 === 0 ? "#E8D5A8" : "#D6D2C9"}
              stroke={INK}
              strokeWidth="2.5"
              opacity={drop}
            />
          );
        })}

      {/* Bursting Red Anger Bubbles */}
      {mode === "redBurst" &&
        Array.from({ length: 14 }).map((_, i) => {
          const bx = 420 + ((i * 73 + frame * (3 + (i % 4))) % 780);
          const by = 140 + ((i * 89) % 440);
          return (
            <circle
              key={i}
              cx={bx}
              cy={by}
              r={18 + (i % 4) * 14}
              fill="#E53935"
              opacity="0.82"
            />
          );
        })}
    </g>
  );
};

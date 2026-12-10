// Pure-2D Hybrid Backdrop + Animated Foreground Engine (ZERO WebGL!).
// Combines:
//  1. Stylized cartoon-ink illustrated 9:16 backdrops (fixed parallax environments: mountains, halls, chairs, sky)
//  2. Code-animated foreground props (rocking boats, waves, stakes, war table, flames, banners)
//  3. Live 2D drawToon characters rendered directly on transparent <canvas> (talking, blinking, walking, gesturing)
//  4. Pure CSS/DOM 2D atmosphere (mist, embers, sunbeams) + vignette — ultra-fast & ice-cold on MacBook Air M1 8GB.
import React, { useEffect, useRef } from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { drawToon, type ToonPose, type ToonSpec } from "./draw";

export type BackdropCam = {
  scaleFrom: number;
  scaleTo: number;
  xFrom?: number;
  xTo?: number;
  yFrom?: number;
  yTo?: number;
  shake?: number;
};

// Live 2D Cartoon Character drawn directly onto a transparent canvas (zero WebGL overhead!)
export const Toon2D: React.FC<{
  spec: ToonSpec;
  pose?: Omit<ToonPose, "t">;
  x: number; // % from left (0..100)
  y: number; // % from top for feet (0..100)
  xTo?: number; // optional walk destination %
  heightPct?: number; // character height as % of viewport height (e.g. 32)
  flip?: boolean;
  seed?: number;
  shadow?: boolean;
  dur?: number;
}> = ({
  spec,
  pose = {},
  x,
  y,
  xTo,
  heightPct = 34,
  flip = false,
  seed = 0,
  shadow = true,
  dur = 120,
}) => {
  const frame = useCurrentFrame();
  const { fps, height } = useVideoConfig();
  const t = frame / fps;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const progress =
    xTo !== undefined
      ? interpolate(frame, [0, Math.max(1, dur - 1)], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  const curX = xTo !== undefined ? x + (xTo - x) * progress : x;
  const isWalking = xTo !== undefined && progress > 0 && progress < 1 ? (pose.walk ?? 1) : (pose.walk ?? 0);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const g = c.getContext("2d");
    if (!g) return;
    drawToon(g, spec, { ...pose, walk: isWalking, t: t + seed * 1.37 });
  });

  const pxH = Math.round((heightPct / 100) * height);
  const pxW = Math.round(pxH * 0.75);

  return (
    <div
      style={{
        position: "absolute",
        left: `${curX}%`,
        top: `${y}%`,
        width: pxW,
        height: pxH,
        transform: `translate(-50%, -98%) scaleX(${flip ? -1 : 1})`,
        pointerEvents: "none",
      }}
    >
      {shadow ? (
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: "1%",
            width: "58%",
            height: "7%",
            transform: "translateX(-50%)",
            borderRadius: "50%",
            background: "rgba(12, 10, 18, 0.38)",
            filter: "blur(6px)",
          }}
        />
      ) : null}
      <canvas
        ref={canvasRef}
        width={768}
        height={1024}
        style={{ width: "100%", height: "100%", display: "block" }}
      />
    </div>
  );
};

// ---- Code-Animated Ink-Outlined Foreground Props ----

export const AnimatedRiverWaves: React.FC<{ topPct?: number; color?: string; opacity?: number }> = ({
  topPct = 66,
  color = "#1f6f96",
  opacity = 0.55,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const shift1 = -12 + ((t * 14) % 24);
  const shift2 = 12 - ((t * 10) % 24);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: `${topPct}%`,
        bottom: 0,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      <svg
        viewBox="0 0 1200 260"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          left: "-15%",
          width: "130%",
          height: "65%",
          top: 0,
          transform: `translateX(${shift1}%)`,
          opacity,
        }}
      >
        <path
          d="M0,45 Q75,15 150,45 T300,45 T450,45 T600,45 T750,45 T900,45 T1050,45 T1200,45 L1200,260 L0,260 Z"
          fill={color}
          stroke="#161212"
          strokeWidth="4"
        />
      </svg>
      <svg
        viewBox="0 0 1200 260"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          left: "-15%",
          width: "130%",
          height: "65%",
          top: "26%",
          transform: `translateX(${shift2}%)`,
          opacity: opacity * 0.85,
        }}
      >
        <path
          d="M0,50 Q90,22 180,50 T360,50 T540,50 T720,50 T900,50 T1080,50 T1200,50 L1200,260 L0,260 Z"
          fill={color}
          stroke="#161212"
          strokeWidth="4"
        />
      </svg>
    </div>
  );
};

// Code-animated rocking Đại Việt wooden boat (accepts Toon2D passengers inside!)
export const AnimatedVietBoat: React.FC<{
  xFrom: number;
  xTo: number;
  yPct: number;
  scale?: number;
  flip?: boolean;
  dur: number;
  children?: React.ReactNode;
}> = ({ xFrom, xTo, yPct, scale = 1, flip = false, dur, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const p = interpolate(frame, [0, Math.max(1, dur - 1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const x = xFrom + (xTo - xFrom) * p;
  const rock = Math.sin(t * 3.1) * 2.8;
  const bob = Math.cos(t * 2.7) * 1.1;
  const oarAngle = Math.sin(t * 5.2) * 20;

  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${yPct + bob}%`,
        width: `${58 * scale}%`,
        height: `${24 * scale}%`,
        transform: `translate(-50%, -50%) scaleX(${flip ? -1 : 1}) rotate(${rock}deg)`,
        pointerEvents: "none",
      }}
    >
      {/* Passengers standing inside the boat */}
      <div style={{ position: "absolute", inset: 0, bottom: "22%" }}>{children}</div>

      {/* Boat hull + animated oar + red pennant */}
      <svg
        viewBox="0 0 600 220"
        style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: "100%", overflow: "visible" }}
      >
        {/* Flag pole + fluttering crimson pennant */}
        <line x1="92" y1="125" x2="92" y2="-10" stroke="#161212" strokeWidth="7" strokeLinecap="round" />
        <path
          d={`M95,-4 Q145,${6 + Math.sin(t * 7) * 8} 190,${14 + Math.cos(t * 6) * 7} L168,36 Q135,34 95,42 Z`}
          fill="#dc2626"
          stroke="#161212"
          strokeWidth="5"
        />
        {/* Hull */}
        <path
          d="M25,112 Q70,185 155,192 L455,192 Q545,182 585,96 Q540,122 465,126 L130,126 Q65,125 25,112 Z"
          fill="#7c4a26"
          stroke="#161212"
          strokeWidth="7"
          strokeLinejoin="round"
        />
        {/* Wood plank stripe */}
        <path d="M72,152 L532,152" stroke="#4a2b14" strokeWidth="5" />
        <path d="M110,174 L496,174" stroke="#4a2b14" strokeWidth="4" />
        {/* Animated rowing oar */}
        <g transform={`translate(320, 146) rotate(${oarAngle})`}>
          <line x1="0" y1="0" x2="-48" y2="85" stroke="#5a3418" strokeWidth="10" strokeLinecap="round" />
          <line x1="0" y1="0" x2="-48" y2="85" stroke="#161212" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="-54" cy="94" rx="14" ry="26" transform="rotate(28 -54 94)" fill="#a16207" stroke="#161212" strokeWidth="5" />
        </g>
      </svg>
    </div>
  );
};

// Code-animated Giant Nam Hán Dragon Warship (tilting + burning!)
export const AnimatedDragonWarship: React.FC<{
  xPct: number;
  yPct: number;
  tiltDeg?: number;
  burning?: boolean;
  scale?: number;
  children?: React.ReactNode;
}> = ({ xPct, yPct, tiltDeg = 12, burning = true, scale = 1, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const rock = tiltDeg + Math.sin(t * 2.6) * 2.4;
  const bob = Math.cos(t * 2.2) * 0.9;
  const fl = Math.sin(t * 14) * 14;

  return (
    <div
      style={{
        position: "absolute",
        left: `${xPct}%`,
        top: `${yPct + bob}%`,
        width: `${78 * scale}%`,
        height: `${44 * scale}%`,
        transform: `translate(-50%, -50%) rotate(${rock}deg)`,
        pointerEvents: "none",
      }}
    >
      {/* Deck passengers (e.g. panicked Hoằng Tháo) */}
      <div style={{ position: "absolute", inset: 0 }}>{children}</div>

      <svg viewBox="0 0 760 440" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* Main mast + battened crimson/black sail */}
        <rect x="355" y="45" width="16" height="255" fill="#4a2e1b" stroke="#161212" strokeWidth="5" />
        <path
          d="M225,65 Q365,48 515,72 L495,235 Q365,220 245,235 Z"
          fill="#7f1d1d"
          stroke="#161212"
          strokeWidth="6"
        />
        {[110, 152, 194].map((ly) => (
          <line key={ly} x1="236" y1={ly} x2="504" y2={ly} stroke="#161212" strokeWidth="6" />
        ))}
        {/* Rear command pavilion */}
        <rect x="85" y="195" width="155" height="92" fill="#4e2c1e" stroke="#161212" strokeWidth="6" />
        <path d="M62,198 L162,145 L265,198 Z" fill="#1e293b" stroke="#161212" strokeWidth="6" strokeLinejoin="round" />
        {/* Massive hull + golden dragon prow */}
        <path
          d="M55,278 L645,278 L715,210 L690,348 Q610,382 480,382 L175,382 Q90,375 55,278 Z"
          fill="#3b261c"
          stroke="#161212"
          strokeWidth="7"
          strokeLinejoin="round"
        />
        {/* Golden dragon head at prow */}
        <path
          d="M680,228 Q730,192 746,216 Q725,244 696,246 Z"
          fill="#f59e0b"
          stroke="#161212"
          strokeWidth="5"
        />
        {/* Red shields along hull */}
        {[220, 310, 400, 490, 575].map((sx) => (
          <circle key={sx} cx={sx} cy="306" r="22" fill="#991b1b" stroke="#161212" strokeWidth="5" />
        ))}
        {/* Roaring animated flames */}
        {burning ? (
          <g>
            <path
              d={`M250,278 Q230,190 ${285 + fl},115 Q340,190 330,278 Z`}
              fill="#f97316"
              stroke="#161212"
              strokeWidth="5"
            />
            <path
              d={`M270,278 Q265,215 ${290 + fl * 0.6},165 Q318,215 312,278 Z`}
              fill="#fde047"
            />
            <path
              d={`M485,278 Q465,205 ${515 - fl},135 Q560,205 550,278 Z`}
              fill="#f97316"
              stroke="#161212"
              strokeWidth="5"
            />
            <path
              d={`M505,278 Q498,225 ${518 - fl * 0.5},180 Q540,225 534,278 Z`}
              fill="#fde047"
            />
          </g>
        ) : null}
      </svg>
    </div>
  );
};

// Code-animated Iron-Tipped Stakes (Bãi cọc Bạch Đằng)
export const AnimatedStakeRow: React.FC<{ topPct?: number; rise?: boolean; dur?: number }> = ({
  topPct = 62,
  rise = false,
  dur = 120,
}) => {
  const frame = useCurrentFrame();
  const offsetY = rise
    ? interpolate(frame, [0, Math.max(1, dur * 0.55)], [18, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      })
    : 0;

  const stakes = [
    { x: 10, h: 170, rot: -6 },
    { x: 24, h: 205, rot: 4 },
    { x: 38, h: 185, rot: -4 },
    { x: 52, h: 215, rot: 5 },
    { x: 66, h: 190, rot: -5 },
    { x: 80, h: 200, rot: 3 },
    { x: 92, h: 175, rot: -4 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: `${topPct + offsetY}%`,
        height: "36%",
        pointerEvents: "none",
      }}
    >
      <svg viewBox="0 0 1080 320" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {stakes.map((st, idx) => {
          const cx = (st.x / 100) * 1080;
          const topY = 300 - st.h;
          return (
            <g key={idx} transform={`translate(${cx}, 300) rotate(${st.rot}) translate(${-cx}, -300)`}>
              {/* Wooden trunk */}
              <polygon
                points={`${cx - 18},320 ${cx + 18},320 ${cx + 13},${topY + 46} ${cx - 13},${topY + 46}`}
                fill="#5c3a21"
                stroke="#161212"
                strokeWidth="6"
              />
              {/* Gleaming forged iron spike tip */}
              <polygon
                points={`${cx - 14},${topY + 48} ${cx + 14},${topY + 48} ${cx},${topY - 18}`}
                fill="#cbd5e1"
                stroke="#161212"
                strokeWidth="6"
                strokeLinejoin="round"
              />
              <line x1={cx} y1={topY - 12} x2={cx} y2={topY + 44} stroke="#f8fafc" strokeWidth="3" />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

// Code-animated Foreground War Map Table (for War Council Hall scene)
export const AnimatedWarTable: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: "50%",
      bottom: "2%",
      width: "92%",
      height: "24%",
      transform: "translateX(-50%)",
      pointerEvents: "none",
    }}
  >
    <svg viewBox="0 0 980 240" style={{ width: "100%", height: "100%" }}>
      <polygon
        points="65,45 915,45 960,185 20,185"
        fill="#6b4226"
        stroke="#161212"
        strokeWidth="7"
        strokeLinejoin="round"
      />
      <rect x="20" y="185" width="940" height="32" fill="#4a2b14" stroke="#161212" strokeWidth="7" />
      {/* Unrolled parchment river map */}
      <polygon
        points="210,64 770,64 805,165 175,165"
        fill="#f5e6c4"
        stroke="#161212"
        strokeWidth="5"
      />
      <path
        d="M235,126 Q380,82 515,122 T755,102"
        fill="none"
        stroke="#2563eb"
        strokeWidth="12"
        strokeLinecap="round"
      />
      {/* Red tactical stake markers */}
      {[360, 445, 525, 610].map((mx) => (
        <circle key={mx} cx={mx} cy="116" r="10" fill="#dc2626" stroke="#161212" strokeWidth="4" />
      ))}
    </svg>
  </div>
);

// Code-animated Fluttering Victory Banners
export const AnimatedVictoryBanners: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const wave = Math.sin(t * 5.5) * 16;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {[
        { left: "10%", flip: false },
        { left: "90%", flip: true },
      ].map((b, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: b.left,
            top: "26%",
            width: "26%",
            height: "46%",
            transform: `translateX(-50%) scaleX(${b.flip ? -1 : 1})`,
          }}
        >
          <svg viewBox="0 0 260 440" style={{ width: "100%", height: "100%", overflow: "visible" }}>
            <line x1="28" y1="20" x2="28" y2="430" stroke="#5c3a21" strokeWidth="14" strokeLinecap="round" />
            <line x1="28" y1="20" x2="28" y2="430" stroke="#161212" strokeWidth="4" strokeLinecap="round" />
            <circle cx="28" cy="18" r="14" fill="#facc15" stroke="#161212" strokeWidth="5" />
            <path
              d={`M35,34 Q130,${22 + wave} 225,${44 - wave * 0.6} L205,152 Q120,${134 + wave} 35,148 Z`}
              fill="#b91c1c"
              stroke="#161212"
              strokeWidth="6"
            />
            <circle cx="118" cy={92 + wave * 0.4} r="24" fill="#facc15" stroke="#161212" strokeWidth="4" />
          </svg>
        </div>
      ))}
    </AbsoluteFill>
  );
};

// Lightweight 2D floating sparks/sun-motes
const FloatingMotes: React.FC<{ color: string; count?: number }> = ({ color, count = 18 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {Array.from({ length: count }).map((_, i) => {
        const seed = i + 1;
        const bx = ((seed * 37.3) % 94) + 3;
        const speed = 12 + (seed % 5) * 4;
        const y = 106 - ((t * speed + seed * 19) % 112);
        const drift = Math.sin(t * 2.1 + seed) * 2.5;
        const sz = 5 + (seed % 4) * 2.5;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${bx + drift}%`,
              top: `${y}%`,
              width: sz,
              height: sz,
              borderRadius: "50%",
              backgroundColor: color,
              boxShadow: `0 0 ${sz * 2}px ${color}`,
              opacity: 0.72,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

export const StageHybridBackdrop: React.FC<{
  backdrop: string;
  cam: BackdropCam;
  dur: number;
  backdropFilter?: string;
  motesColor?: string;
  vignette?: number;
  children?: React.ReactNode;
}> = ({
  backdrop,
  cam,
  dur,
  backdropFilter,
  motesColor,
  vignette = 0.42,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const progress = interpolate(frame, [0, Math.max(1, dur - 1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  const scale = cam.scaleFrom + (cam.scaleTo - cam.scaleFrom) * progress;
  const x = (cam.xFrom ?? 0) + ((cam.xTo ?? 0) - (cam.xFrom ?? 0)) * progress;
  const y = (cam.yFrom ?? 0) + ((cam.yTo ?? 0) - (cam.yFrom ?? 0)) * progress;
  const shakeK = cam.shake ?? 0;
  const shakeX = shakeK ? Math.sin(t * 32) * 0.5 * shakeK : 0;
  const shakeY = shakeK ? Math.cos(t * 28) * 0.4 * shakeK : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0e1118", overflow: "hidden" }}>
      {/* Layer 1: Stylized 2D Cartoon Illustrated Backdrop (0.5x parallax feel) */}
      <AbsoluteFill
        style={{
          transform: `translate3d(${(x + shakeX).toFixed(2)}%, ${(y + shakeY).toFixed(2)}%, 0) scale(${scale.toFixed(4)})`,
          transformOrigin: "center center",
          filter: backdropFilter,
        }}
      >
        <Img
          src={staticFile(backdrop)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>

      {/* Layer 2 & 3: Code-Animated Foreground Props + Living 2D Toon Cast */}
      <AbsoluteFill
        style={{
          transform: shakeK
            ? `translate3d(${(shakeX * 1.4).toFixed(2)}%, ${(shakeY * 1.4).toFixed(2)}%, 0)`
            : undefined,
        }}
      >
        {children}
      </AbsoluteFill>

      {/* Layer 4: Subtle 2D Atmosphere + Vignette */}
      {motesColor ? <FloatingMotes color={motesColor} /> : null}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background: `radial-gradient(ellipse 78% 78% at 50% 44%, transparent 48%, rgba(10, 12, 20, ${vignette}) 100%),
                       linear-gradient(to top, rgba(8, 10, 16, 0.56) 0%, transparent 25%)`,
        }}
      />
    </AbsoluteFill>
  );
};

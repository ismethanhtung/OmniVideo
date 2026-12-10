// Pure-2D Hybrid 2.5D Engine (ZERO WebGL — ultra-fast & ice-cold on MacBook Air M1 8GB).
// Combines high-detail 9:16 painted illustrations with smooth Ken Burns camera motion,
// subtle organic handheld sway, animated 2D parallax atmosphere (mist, embers, sunbeams),
// cinematic vignette, and smooth fade-in transitions.
import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type AtmosphereKind = "mist" | "embers" | "sunbeams" | "night" | "none";

export type Cam25D = {
  scaleFrom: number;
  scaleTo: number;
  xFrom?: number; // percentage offset (-6 .. +6)
  xTo?: number;
  yFrom?: number; // percentage offset (-6 .. +6)
  yTo?: number;
  rotFrom?: number; // subtle degrees (-1.5 .. +1.5)
  rotTo?: number;
  shake?: number; // battle impact camera shake (0 .. 1)
  sway?: number; // subtle breathing motion (0 .. 1)
};

export type Shot25DConfig = {
  id: number;
  art: string; // path relative to animated-shorts/public/, e.g. "ep4/art/s01.png"
  cam: Cam25D;
  atmosphere?: AtmosphereKind;
  tint?: string; // optional subtle color grade overlay
  vignette?: number; // 0 .. 1
};

// Deterministic pseudo-random helper for particle placement
const prng = (seed: number) => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

const EmbersLayer: React.FC<{ t: number; count?: number; warm?: boolean }> = ({
  t,
  count = 22,
  warm = true,
}) => (
  <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
    {Array.from({ length: count }).map((_, i) => {
      const seed = i + 1;
      const baseX = prng(seed * 3.1) * 100;
      const speed = 14 + prng(seed * 7.3) * 22;
      const phase = prng(seed * 11.7) * 100;
      const y = 108 - ((t * speed + phase) % 116);
      const drift = Math.sin(t * (1.8 + prng(seed) * 2) + seed) * 2.8;
      const size = 4 + prng(seed * 5.9) * 8;
      const opacity = Math.max(0, Math.min(0.85, Math.sin((y / 100) * Math.PI) * 0.9));
      const color = warm
        ? i % 3 === 0
          ? "#fef08a"
          : "#fb923c"
        : "#fde68a";
      return (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${baseX + drift}%`,
            top: `${y}%`,
            width: size,
            height: size,
            borderRadius: "50%",
            backgroundColor: color,
            boxShadow: `0 0 ${size * 2.2}px ${color}`,
            opacity,
          }}
        />
      );
    })}
  </AbsoluteFill>
);

const MistLayer: React.FC<{ t: number; dark?: boolean }> = ({ t, dark = false }) => {
  const shift1 = -10 + ((t * 2.6) % 20);
  const shift2 = 8 - ((t * 1.9) % 16);
  const col = dark ? "148, 178, 224" : "238, 245, 255";
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: "-10% -25%",
          transform: `translateX(${shift1}%)`,
          background: `radial-gradient(ellipse 60% 24% at 35% 78%, rgba(${col}, 0.24), transparent 70%),
                       radial-gradient(ellipse 55% 20% at 72% 65%, rgba(${col}, 0.18), transparent 72%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: "-10% -25%",
          transform: `translateX(${shift2}%)`,
          background: `radial-gradient(ellipse 65% 22% at 60% 85%, rgba(${col}, 0.22), transparent 68%)`,
        }}
      />
    </AbsoluteFill>
  );
};

const SunbeamsLayer: React.FC<{ t: number }> = ({ t }) => {
  const pulse = 0.18 + Math.sin(t * 1.4) * 0.05;
  const shift = Math.sin(t * 0.5) * 3;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: "-20%",
          transform: `translateX(${shift}%) rotate(-18deg)`,
          background: `linear-gradient(90deg,
            transparent 15%,
            rgba(255, 224, 150, ${pulse}) 28%,
            transparent 40%,
            rgba(255, 238, 185, ${pulse * 0.85}) 54%,
            transparent 66%,
            rgba(255, 215, 130, ${pulse * 0.7}) 78%,
            transparent 90%)`,
          mixBlendMode: "screen",
        }}
      />
    </AbsoluteFill>
  );
};

export const Stage25D: React.FC<{
  shot: Shot25DConfig;
  dur: number;
  fadeInFrames?: number;
}> = ({ shot, dur, fadeInFrames = 6 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const progress = interpolate(frame, [0, Math.max(1, dur - 1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  const c = shot.cam;
  const scale = c.scaleFrom + (c.scaleTo - c.scaleFrom) * progress;
  const x = (c.xFrom ?? 0) + ((c.xTo ?? 0) - (c.xFrom ?? 0)) * progress;
  const y = (c.yFrom ?? 0) + ((c.yTo ?? 0) - (c.yFrom ?? 0)) * progress;
  const rot = (c.rotFrom ?? 0) + ((c.rotTo ?? 0) - (c.rotFrom ?? 0)) * progress;

  const swayK = c.sway ?? 0.6;
  const swayX = Math.sin(t * 1.1) * 0.35 * swayK;
  const swayY = Math.cos(t * 0.85 + 0.7) * 0.25 * swayK;

  const shakeK = c.shake ?? 0;
  const shakeX = shakeK ? Math.sin(t * 34) * 0.55 * shakeK : 0;
  const shakeY = shakeK ? Math.cos(t * 29 + 1.3) * 0.45 * shakeK : 0;

  const fadeOpacity =
    fadeInFrames > 0
      ? interpolate(frame, [0, fadeInFrames], [0.25, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  const vig = shot.vignette ?? 0.48;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0c12", overflow: "hidden" }}>
      {/* Main 2.5D Moving Illustration Layer */}
      <AbsoluteFill
        style={{
          opacity: fadeOpacity,
          transform: `translate3d(${(x + swayX + shakeX).toFixed(3)}%, ${(y + swayY + shakeY).toFixed(3)}%, 0) scale(${scale.toFixed(4)}) rotate(${rot.toFixed(3)}deg)`,
          transformOrigin: "center center",
          willChange: "transform",
        }}
      >
        <Img
          src={staticFile(shot.art)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AbsoluteFill>

      {/* Atmospheric 2.5D Foreground Layers */}
      {shot.atmosphere === "mist" ? <MistLayer t={t} /> : null}
      {shot.atmosphere === "night" ? (
        <>
          <MistLayer t={t} dark />
          <EmbersLayer t={t} count={18} warm />
        </>
      ) : null}
      {shot.atmosphere === "embers" ? <EmbersLayer t={t} count={28} warm /> : null}
      {shot.atmosphere === "sunbeams" ? (
        <>
          <SunbeamsLayer t={t} />
          <EmbersLayer t={t} count={14} warm={false} />
        </>
      ) : null}

      {/* Optional subtle color tint */}
      {shot.tint ? (
        <AbsoluteFill
          style={{
            backgroundColor: shot.tint,
            mixBlendMode: "soft-light",
            pointerEvents: "none",
          }}
        />
      ) : null}

      {/* Cinematic Vignette + bottom caption readability gradient */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background: `radial-gradient(ellipse 75% 75% at 50% 45%, transparent 45%, rgba(8, 10, 18, ${vig}) 100%),
                       linear-gradient(to top, rgba(6, 8, 14, 0.58) 0%, transparent 28%)`,
        }}
      />
    </AbsoluteFill>
  );
};

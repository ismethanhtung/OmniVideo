// Ported & enhanced from skill-rick-clips (cartoon-short-kit/engine/motion.js + reachmora-2d-longform/engine/kit.py)
// Smooth, continuous, "animated" physics for cameras, puppets, stamps, and pop labels.

export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ramp = (f: number, a: number, b: number) =>
  b === a ? (f >= b ? 1 : 0) : clamp((f - a) / (b - a));

export const M = {
  /** Smootherstep — buttery camera glides with zero corner jerk */
  smooth: (t: number) => {
    const u = clamp(t);
    return u * u * u * (u * (u * 6 - 15) + 10);
  },
  /** Fast start, soft land — burst reveals and whip pans */
  easeOut: (t: number) => 1 - Math.pow(1 - clamp(t), 3),
  /** Slow start, fast finish */
  easeIn: (t: number) => Math.pow(clamp(t), 3),
  /** Snappy overshoot then settle — pose changes, lower thirds, stamps */
  back: (t: number, s = 1.7) => {
    const u = clamp(t) - 1;
    return u * u * ((s + 1) * u + s) + 1;
  },
  /** Wind-up anticipation then overshoot — physical character actions */
  anticip: (t: number, s = 0.12) => {
    const u = clamp(t);
    return u < 0.25 ? -s * Math.sin((u / 0.25) * Math.PI) : M.back((u - 0.25) / 0.75);
  },
  /** Damped harmonic spring settle wobble (t in seconds) */
  spring: (t: number, freq = 3, damp = 5) => {
    const u = Math.max(0, t);
    return 1 - Math.exp(-damp * u) * Math.cos(freq * 2 * Math.PI * u);
  },
  /** ReachMora pop: 0 -> 1.15 -> 1 */
  pop: (t: number) => {
    const u = clamp(t);
    if (u <= 0) return 0;
    if (u >= 1) return 1;
    return u < 0.6
      ? 1.15 * M.easeOut(u / 0.6)
      : 1.15 - 0.15 * (0.5 - 0.5 * Math.cos(Math.PI * ((u - 0.6) / 0.4)));
  },
};

/** Centripetal Catmull-Rom spline through 2D/3D points */
export const spline = (pts: number[][], u: number): number[] => {
  const n = pts.length - 1;
  const x = clamp(u) * n;
  const i = Math.min(n - 1, Math.floor(x));
  const t = x - i;
  const p0 = pts[Math.max(0, i - 1)]!;
  const p1 = pts[i]!;
  const p2 = pts[i + 1]!;
  const p3 = pts[Math.min(n, i + 2)]!;
  return p1.map(
    (_, k) =>
      0.5 *
      (2 * p1[k]! +
        (-p0[k]! + p2[k]!) * t +
        (2 * p0[k]! - 5 * p1[k]! + 4 * p2[k]! - p3[k]!) * t * t +
        (-p0[k]! + 3 * p1[k]! - 3 * p2[k]! + p3[k]!) * t * t * t),
  );
};

/** Organic idle life: breathing bob + subtle body sway + head tilt */
export const idleLife = (f: number, seed = 1) => ({
  bob: 4.5 * Math.sin((f + seed * 11) * 0.11),
  tilt: 1.2 * Math.sin((f + seed * 7) * 0.05),
  headTilt: 1.6 * Math.sin((f + seed * 5) * 0.037 + 1),
});

/** Natural 4-frame eye blink every 1.3-2.3s (returns 0..1 lid closure) */
export const blinkAt = (f: number, seed = 1) => {
  const per = 44 + ((seed * 17) % 37);
  const ph = (f + seed * 13) % per;
  return ph < 2 ? 0.5 : ph < 4 ? 1 : 0;
};

/** 7-frame decaying camera impact shake (for rubber stamps, slams, twists) */
export const impactShake = (f: number, hitFrame: number, amp = 14) => {
  const d = f - hitFrame;
  if (d < 0 || d >= 8) return { x: 0, y: 0, rot: 0 };
  const decay = 1 - d / 8;
  const sign = d % 2 === 0 ? 1 : -1;
  return {
    x: sign * amp * decay,
    y: -sign * amp * 0.65 * decay,
    rot: sign * 1.1 * decay,
  };
};

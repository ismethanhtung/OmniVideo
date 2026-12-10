// "On twos / threes" stepping — the single biggest reason the reference looks hand-drawn.
// Measured on public/video/1.mp4: the whole picture (camera included) only updates ~12–15× per second.
// Wrap any shot: <OnTwos step={2}> ... </OnTwos>  (step 2 @30fps ≈ 15 drawings/s, step 3 ≈ 10/s)
import React from "react";
import { Freeze, useCurrentFrame } from "remotion";

export const OnTwos: React.FC<{ step?: number; children: React.ReactNode }> = ({ step = 2, children }) => {
  const frame = useCurrentFrame();
  const held = Math.floor(frame / Math.max(1, step)) * Math.max(1, step);
  return <Freeze frame={held}>{children}</Freeze>;
};

/** Stepped clock helper for anything you animate manually (returns seconds quantized to the drawing rate). */
export const steppedTime = (frame: number, fps: number, step = 2) =>
  (Math.floor(frame / Math.max(1, step)) * Math.max(1, step)) / fps;

/** Deterministic hash in [0,1) — use for per-drawing boil offsets. */
export const hash01 = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Signed boil jitter in [-1,1] for a given drawing index + channel. */
export const boilJitter = (drawing: number, channel: number) => hash01(drawing * 13.37 + channel * 7.91) * 2 - 1;

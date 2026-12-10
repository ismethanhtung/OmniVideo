import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { RenderQuality } from "../engine/Stage";
import { totalFrames16, shotSpans16, stillsCount16 } from "./spans";
import { Shot1, Shot2, Shot3, Shot4, Shot5, Shot6, Shot7 } from "./shotsA";
import { Shot8, Shot9, Shot10, Shot11, Shot12, Shot13, Shot14 } from "./shotsB";

export interface Ep16Props {
  captions?: boolean;
  music?: boolean;
  quality?: RenderQuality;
}

const SHOT_COMPONENTS: React.FC<{ quality?: RenderQuality; captions?: boolean }>[] = [
  Shot1,
  Shot2,
  Shot3,
  Shot4,
  Shot5,
  Shot6,
  Shot7,
  Shot8,
  Shot9,
  Shot10,
  Shot11,
  Shot12,
  Shot13,
  Shot14,
];

export const Episode16: React.FC<Ep16Props> = ({ captions = true, music = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const spans = shotSpans16(fps);

  const fadeIn = interpolate(frame, [0, 12], [1, 0], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 18, durationInFrames - 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0e10" }}>
      <Audio src={staticFile(music ? "ep16/mix.wav" : "ep16/voice.wav")} />

      {spans.map((span, i) => {
        const C = SHOT_COMPONENTS[i];
        return (
          <Sequence key={span.id} from={span.from} durationInFrames={span.dur}>
            <C quality={quality} captions={captions} />
          </Sequence>
        );
      })}

      <AbsoluteFill style={{ backgroundColor: "#000", opacity: Math.max(fadeIn, fadeOut), pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};

// ============================================================================
// STILLS
// ============================================================================
const PREVIEW: Record<number, number> = {
  1: 70,
  2: 150,
  3: 100,
  4: 120,
  5: 95,
  6: 30,
  7: 150,
  8: 95,
  9: 200,
  10: 100,
  11: 110,
  12: 150,
  13: 95,
  14: 70,
};

export const ShotStill16: React.FC<{ id?: number; quality?: RenderQuality }> = ({ id = 1, quality = "balanced" }) => {
  const C = SHOT_COMPONENTS[id - 1];
  return C ? <C quality={quality} captions={false} /> : null;
};

export const StillsSequence16: React.FC<{ previewFrame?: number; quality?: RenderQuality }> = ({
  previewFrame = 40,
  quality = "balanced",
}) => {
  const frame = useCurrentFrame();
  const shotId = Math.min(stillsCount16, Math.max(1, frame + 1));
  return (
    <Freeze frame={PREVIEW[shotId] ?? previewFrame}>
      <ShotStill16 id={shotId} quality={quality} />
    </Freeze>
  );
};

// keep the export list stable for Root.tsx
export { totalFrames16, shotSpans16, stillsCount16 };

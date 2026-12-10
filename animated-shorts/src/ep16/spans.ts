import timing from "../../episodes/ep16/timing.json";

export const TAIL = 0.8;

export const totalFrames16 = (fps: number) => Math.ceil((timing.total + TAIL) * fps);
export const stillsCount16 = timing.shots.length;

export const shotSpans16 = (fps: number) =>
  timing.shots.map((s, i) => {
    const from = i === 0 ? 0 : Math.round(s.start * fps);
    const end =
      i + 1 < timing.shots.length ? Math.round(timing.shots[i + 1].start * fps) : totalFrames16(fps);
    return { id: s.id, from, dur: Math.max(1, end - from), startSec: s.start, endSec: s.end };
  });

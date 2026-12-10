import timing from "../../episodes/ep20/timing.json";

export const TAIL = 1.0;

export const totalFrames20 = (fps = 30) => Math.ceil((timing.total + TAIL) * fps);
export const stillsCount20 = timing.shots.length;

export const shotSpans20 = (fps = 30) =>
  timing.shots.map((s, i) => {
    const from = i === 0 ? 0 : Math.round(s.start * fps);
    const end =
      i + 1 < timing.shots.length ? Math.round(timing.shots[i + 1].start * fps) : totalFrames20(fps);
    return {
      id: s.id,
      from,
      dur: Math.max(30, end - from),
      startSec: s.start,
      endSec: s.end,
      words: s.words,
    };
  });

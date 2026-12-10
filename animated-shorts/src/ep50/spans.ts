import timing from "../../episodes/ep50/timing.json";

export const TAIL = 1.6;
export const totalFrames50 = (fps = 30) => Math.ceil((timing.total + TAIL) * fps);

export const shotSpans50 = (fps = 30) =>
  timing.shots.map((s, i) => {
    const from = i === 0 ? 0 : Math.round(s.start * fps);
    const end = i + 1 < timing.shots.length ? Math.round(timing.shots[i + 1].start * fps) : totalFrames50(fps);
    return { id: s.id, from, dur: Math.max(24, end - from) };
  });

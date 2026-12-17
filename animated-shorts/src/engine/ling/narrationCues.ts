export type TimedWord = { w: string; start: number; end: number };
export type NarrationCue = { text: string; start: number; end: number };

const softBreak = /[,;:]$/u;
const hardBreak = /[.!?…]$/u;

/** Keep Vietnamese captions readable while preserving the original word timing. */
export function buildNarrationCues(words: readonly TimedWord[]): NarrationCue[] {
  const cues: NarrationCue[] = [];
  let first = 0;
  while (first < words.length) {
    let last = first;
    let text = words[first].w;
    while (last + 1 < words.length && !hardBreak.test(words[last].w)) {
      const next = words[last + 1];
      const count = last - first + 1;
      if (count >= 10 || text.length + next.w.length + 1 > 53 ||
          next.end - words[first].start > 2.65 || next.start - words[last].end > 0.32 ||
          (count >= 4 && softBreak.test(words[last].w))) break;
      text += ' ' + next.w;
      last++;
    }
    const nextStart = words[last + 1]?.start ?? Infinity;
    cues.push({text, start: words[first].start, end: Math.min(nextStart, words[last].end + 0.095)});
    first = last + 1;
  }
  return cues;
}

export function narrationAt(cues: readonly NarrationCue[], frame: number, fps: number, shotStart: number): string {
  const time = (Math.round(shotStart * fps) + frame) / fps;
  return cues.find(({start, end}) => time + 0.5 / fps >= start && time + 0.5 / fps < end)?.text ?? '';
}

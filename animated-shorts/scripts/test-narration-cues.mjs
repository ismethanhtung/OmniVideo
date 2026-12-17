import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { buildNarrationCues, narrationAt } from '../src/engine/ling/narrationCues.ts';

for (const episode of ['ep51', 'ep52']) {
  test(`${episode} cues retain narration and fit a short line`, () => {
    const {shots} = JSON.parse(readFileSync(new URL(`../episodes/${episode}/timing.json`, import.meta.url), 'utf8'));
    for (const {start, words} of shots) {
      const cues = buildNarrationCues(words);
      assert.equal(cues.map((cue) => cue.text).join(' '), words.map(({w}) => w).join(' '));
      for (const [i, cue] of cues.entries()) {
        assert.ok(cue.text.length <= 53 && cue.end >= cue.start);
        assert.ok(i === 0 || cues[i - 1].end <= cue.start);
        for (const fps of [15, 30]) {
          const frame = Math.round((cue.start + cue.end) / 2 * fps) - Math.round(start * fps);
          assert.equal(narrationAt(cues, frame, fps, start), cue.text);
        }
      }
    }
  });
}
test('no caption during a substantial silence or with empty timing', () => {
  const cues = buildNarrationCues([{w:'Này.',start:2,end:2.2},{w:'Chào.',start:3,end:3.2}]);
  assert.equal(narrationAt(cues, 15, 30, 2), '');
  assert.equal(narrationAt([], 0, 30, 0), '');
});

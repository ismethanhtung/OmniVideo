import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {cueAt,duration,fps,spans} from '../src/unsaid/timeline.mjs';

test('scene cuts and captions form a readable preview',()=>{
  assert.ok(duration/fps>=45 && duration/fps<=60);
  for(const [i,shot] of spans.entries()){
    assert.equal(shot.from,i?spans[i-1].from+spans[i-1].frames:0);
    for(const [j,[at,text]] of shot.cues.entries()){
      assert.equal(cueAt(shot.cues,at),text);
      assert.ok(text.length<58);
      assert.ok((shot.cues[j+1]?.[0]??shot.frames/fps)-at>=1.3-1e-8);
    }
  }
});
test('caption-only cut preserves the exact narration',()=>{
  const shots=JSON.parse(readFileSync(new URL('../episodes/unsaid/shots.json',import.meta.url),'utf8'));
  const captions=spans.flatMap(s=>s.cues.map(([,text])=>text)).join(' ');
  assert.equal(captions,shots.map(s=>s.text).join(' '));
});

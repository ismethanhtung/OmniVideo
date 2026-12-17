import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname, join} from 'node:path';
import {test} from 'node:test';
import {FPS, SHOTS, sampleCue, spans, totalFrames} from '../src/sour-grapes/timeline.ts';

const main = join(dirname(fileURLToPath(import.meta.url)), '..');
test('silent edit has continuous four-act timing and readable cards', () => {
  assert.equal(FPS, 15);
  assert.equal(totalFrames / FPS, 215);
  assert.equal(spans.length, 24);
  assert.equal(new Set(SHOTS.map(shot => shot.id)).size, spans.length);
  let frame = 0;
  for (const span of spans) {
    assert.equal(span.from, frame);
    assert.equal(sampleCue(span, 0), '');
    assert.ok(span.still > 0 && span.still < 1);
    const captions = span.captions;
    for (const [index, cue] of captions.entries()) {
      const start = Math.ceil(cue.at * FPS);
      const change = captions.at(index+1)?.at ?? span.seconds;
      assert.ok(change - cue.at >= 2.1, `The cue in ${span.id} needs a longer hold`);
      assert.equal(sampleCue(span, start), cue.text);
    }
    frame += span.frames;
  }
  assert.equal(totalFrames, frame);
});

test('episode script matches the edit and remains visually driven', () => {
  const metadata = JSON.parse(readFileSync(join(main, 'episodes/sour-grapes/shots.json'), 'utf8'));
  assert.deepEqual(metadata, SHOTS.map(({id,seconds,captions}) => ({
    id,seconds,text:captions.map(cue => cue.text).join(' '),
  })));
  const source = ['Episode','index','Actors','Ceramic','Sets','setsAct1','setsAct2','setsAct3','setsAct4']
    .map(name => readFileSync(join(main,'src/sour-grapes',name+'.tsx'),'utf8')).join('\n');
  assert.doesNotMatch(source, /from\s+['"]\.\.\/ep\d|<Audio|<Video|https?:\/\//);
  assert.match(source, /<CarriedProp state=\{loc\}/);
  assert.match(source, /upperBodyPose:carrier\.arms/);
  const story = readFileSync(join(main, 'episodes/sour-grapes/story.md'), 'utf8');
  assert.match(story, /^# Con cáo và chùm nho/m);
});

test('episode timing describes the silent cut without fabricated voice timing', () => {
  const timing = JSON.parse(readFileSync(join(main, 'episodes/sour-grapes/timing.json'), 'utf8'));
  assert.deepEqual(timing, {
    total: totalFrames / FPS,
    shots: spans.map(({id,from,frames}) => ({id,start:from / FPS,end:(from + frames) / FPS})),
  });
});

test('captions never spill past cuts and all four acts carry a complete narrative',()=>{
  for(const span of spans){
    assert.equal(sampleCue(span,-1),'');
    assert.equal(sampleCue(span,span.frames),'');
    for(const {text} of span.captions) assert.ok(text.length<=55,text);
  }
  assert.ok(totalFrames>180*FPS);
  assert.equal(spans[16].id,'experiment');
  assert.equal(spans[18].id,'address');
  assert.match(spans.at(-1).captions.at(-1).text,/thêm ít đất/);
});

test('illustrations do not shift the kitchen, locksmith or wheel out of sync',()=>{
  assert.deepEqual(spans.map(s=>s.camera), [
    0,1,2,3,4,5,
    0,1,2,3,4,null,
    0,1,2,3,null,4,
    0,1,2,3,4,5,
  ]);
  assert.deepEqual(spans.filter(s=>s.camera===null).map(s=>s.id),['elster','experiment']);
  assert.deepEqual(spans.filter(s=>s.act===3).map(s=>s.id),
    ['address','glaze','permission','wheel','witness','more']);
});

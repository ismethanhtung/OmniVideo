// Continuous Parametric Facial Rig — v2 "brush-pen" renderer, rebuilt from frame-by-frame study of
// public/video/1.mp4, 2.mp4, 3.mp4 (see references/STYLE_BIBLE.md §1).
// Every feature is a continuous float (smooth blending) AND every stroke is a tapered brush stroke whose
// control points boil (re-roll 1–3px) on each new drawing, exactly like the reference.

export interface FaceParams {
  /** 0 = closed line/arc, 0.5 = relaxed half-lid (straight upper lid over a bowl), 1.0 = full round, 1.15 = wide */
  eyeOpen: number;
  /** 0 = closed eyes drawn as flat line, 1 = happy ⌒ ⌒ arches (only visible when eyeOpen < 0.12) */
  eyeArc: number;
  /** -1 = sad (inner brow ends raised), 0 = level, +1 = angry V-brows / angry slanted lids */
  browAngle: number;
  /** -1 = low heavy brows, 0 = normal, +1 = high raised surprised brows */
  browLift: number;
  /** 0.55 = pinpoint anxious pupil, 1.0 = normal dot */
  pupilScale: number;
  lookX: number;
  lookY: number;
  /** -1 = frown, 0 = flat, +1 = wide smile */
  mouthSmile: number;
  /** 0 = closed stroke, 1 = wide open */
  mouthOpen: number;
  /** 0 = D-shape when open, 1 = O-shape */
  mouthRound: number;
  /** 0 = smooth, 1 = trembling wavy "~~~" mouth */
  mouthWave: number;
  blush: number;
  sweat: number;
  tears: number;
  /** 0..1 "> <" squeezed laughing eyes (ref 1.mp4 @0:03, @0:33) */
  chevron?: number;
  /** 0..1 watery-shine pupils: small white vertical pills with ink outline (ref 3.mp4 @1:03, @2:27) */
  shine?: number;
  /** 0..1 red anger-vein pop mark on the forehead (ref 2.mp4 @3:09) */
  anger?: number;
  /** 0..1 gritted teeth box (ref 2.mp4 @3:09) */
  teeth?: number;
  /** 0..1 vertical gloom/dread hatch lines across the forehead (ref 5.mp4 @0:24, @1:57, @3:30) */
  gloom?: number;
  /** 0..1 eyelid blink closure multiplier (0 = normal eyeOpen, 1 = fully blinked closed) */
  blink?: number;
  /** Optional asymmetric left/right eye scale multipliers for expressive micro-acting (default 1.0) */
  eyeScaleL?: number;
  eyeScaleR?: number;
  /** Engine v3.0: 0..1 exhausted dark under-eye crescents / sleepless bags beneath lower eyelids */
  underEye?: number;
  /** Engine v3.0: -1..+1 asymmetric brow tilt/lift (skeptical cynical armor, conflicted tenderness) */
  browAsym?: number;
  /** Engine v3.0: -1..+1 asymmetric crooked smile / smirk / bitten lip independent of gaze */
  mouthAsym?: number;
  /** Engine v3.0: 0..1 single glistening tear droplet clinging to ONE eye corner before falling */
  cornerTear?: number;
  /** Engine v3.0: 0..1 emotional pupil & lower-lid micro-tremor when holding back heartbreak */
  pupilTremble?: number;
}

export const FACES: Record<string, FaceParams> = {
  sleepy: { eyeOpen: 0.06, eyeArc: 0.15, browAngle: -0.2, browLift: -0.35, pupilScale: 0.9, lookX: 0, lookY: 0.1, mouthSmile: 0.05, mouthOpen: 0.04, mouthRound: 0.4, mouthWave: 0, blush: 0.1, sweat: 0, tears: 0 },
  yawn: { eyeOpen: 0.04, eyeArc: 0.6, browAngle: -0.35, browLift: 0.45, pupilScale: 0.9, lookX: 0, lookY: -0.1, mouthSmile: -0.1, mouthOpen: 0.95, mouthRound: 0.95, mouthWave: 0, blush: 0.2, sweat: 0, tears: 0.35 },
  calm: { eyeOpen: 0.52, eyeArc: 0, browAngle: 0, browLift: 0, pupilScale: 1.0, lookX: 0, lookY: 0, mouthSmile: 0.32, mouthOpen: 0, mouthRound: 0, mouthWave: 0, blush: 0, sweat: 0, tears: 0 },
  /** Iconic Ling deadpan: flat heavy lids, tiny pupils, flat mouth (ref 1.mp4 @0:54) */
  deadpan: { eyeOpen: 0.42, eyeArc: 0, browAngle: 0.05, browLift: -0.15, pupilScale: 0.85, lookX: 0, lookY: 0.1, mouthSmile: -0.05, mouthOpen: 0, mouthRound: 0, mouthWave: 0, blush: 0, sweat: 0, tears: 0 },
  warmSmile: { eyeOpen: 0.8, eyeArc: 0, browAngle: 0.05, browLift: 0.2, pupilScale: 1.0, lookX: 0, lookY: -0.05, mouthSmile: 0.85, mouthOpen: 0, mouthRound: 0, mouthWave: 0, blush: 0.5, sweat: 0, tears: 0 },
  /** ^ ^ closed arches + open D smile + blush (ref 1.mp4 @0:03 right friend) */
  happyArc: { eyeOpen: 0.02, eyeArc: 1.0, browAngle: 0, browLift: 0.25, pupilScale: 1, lookX: 0, lookY: 0, mouthSmile: 1.0, mouthOpen: 0.7, mouthRound: 0.05, mouthWave: 0, blush: 0.7, sweat: 0, tears: 0 },
  /** > < squeezed eyes + huge D laugh + tears of laughter (ref 1.mp4 @0:33) */
  bigLaugh: { eyeOpen: 0.02, eyeArc: 0.5, browAngle: 0, browLift: 0.3, pupilScale: 1, lookX: 0, lookY: 0, mouthSmile: 1.0, mouthOpen: 0.95, mouthRound: 0.05, mouthWave: 0, blush: 0.2, sweat: 0, tears: 0.9, chevron: 1 },
  /** Sneaky delighted grin with shine pupils and /// blush (ref 3.mp4 @1:03) */
  gleeful: { eyeOpen: 0.06, eyeArc: 0.85, browAngle: 0.1, browLift: 0.15, pupilScale: 1, lookX: 0, lookY: 0, mouthSmile: 1.0, mouthOpen: 0.62, mouthRound: 0.05, mouthWave: 0, blush: 0.85, sweat: 0, tears: 0, shine: 1 },
  shocked: { eyeOpen: 1.12, eyeArc: 0, browAngle: -0.1, browLift: 0.9, pupilScale: 0.55, lookX: 0, lookY: 0, mouthSmile: 0, mouthOpen: 0.75, mouthRound: 1.0, mouthWave: 0, blush: 0, sweat: 0.3, tears: 0 },
  /** Round eyes, pinpoint pupils, wavy mouth, sweat (ref 1.mp4 @2:00, 3.mp4 @0:28) */
  anxious: { eyeOpen: 1.04, eyeArc: 0, browAngle: -0.45, browLift: 0.5, pupilScale: 0.55, lookX: 0, lookY: 0.05, mouthSmile: -0.1, mouthOpen: 0, mouthRound: 0, mouthWave: 1.0, blush: 0, sweat: 1.0, tears: 0 },
  /** Half-round sad eyes with shine pupils, wavy mouth, big tears (ref 3.mp4 @2:27) */
  crying: { eyeOpen: 0.82, eyeArc: 0, browAngle: -0.85, browLift: 0.35, pupilScale: 1, lookX: 0, lookY: 0.1, mouthSmile: -0.4, mouthOpen: 0, mouthRound: 0, mouthWave: 0.8, blush: 0, sweat: 0, tears: 1.0, shine: 1 },
  /** Droopy sad lids, small frown (ref 2.mp4 @3:33) */
  sad: { eyeOpen: 0.55, eyeArc: 0, browAngle: -0.8, browLift: 0.25, pupilScale: 0.9, lookX: 0, lookY: 0.15, mouthSmile: -0.6, mouthOpen: 0, mouthRound: 0, mouthWave: 0.15, blush: 0, sweat: 0, tears: 0 },
  /** Half-lid sideways glance + one-sided smile (ref 2.mp4 @2:14 right) */
  smirk: { eyeOpen: 0.42, eyeArc: 0, browAngle: 0.25, browLift: 0.05, pupilScale: 0.95, lookX: 0.5, lookY: 0, mouthSmile: 0.6, mouthOpen: 0, mouthRound: 0, mouthWave: 0, blush: 0.1, sweat: 0, tears: 0 },
  /** Slanted angry lids, frown (ref 1.mp4 @0:12) */
  annoyed: { eyeOpen: 0.5, eyeArc: 0, browAngle: 0.85, browLift: -0.3, pupilScale: 0.8, lookX: 0, lookY: 0, mouthSmile: -0.65, mouthOpen: 0, mouthRound: 0, mouthWave: 0, blush: 0, sweat: 0, tears: 0, anger: 0.6 },
  /** Wide round eyes + vein + gritted teeth (ref 2.mp4 @3:09) */
  furious: { eyeOpen: 1.05, eyeArc: 0, browAngle: 0.95, browLift: -0.2, pupilScale: 0.55, lookX: 0, lookY: 0, mouthSmile: -0.2, mouthOpen: 0, mouthRound: 0, mouthWave: 0, blush: 0, sweat: 0, tears: 0, anger: 1, teeth: 1 },
  /** Shouting: angry brows + open O + vein (ref 1.mp4 @1:42) */
  yelling: { eyeOpen: 0.8, eyeArc: 0, browAngle: 0.9, browLift: -0.15, pupilScale: 0.6, lookX: 0, lookY: 0, mouthSmile: -0.3, mouthOpen: 0.85, mouthRound: 0.8, mouthWave: 0, blush: 0, sweat: 0, tears: 0, anger: 1 },
  peaceful: { eyeOpen: 0.02, eyeArc: 0.8, browAngle: 0.05, browLift: 0.1, pupilScale: 1, lookX: 0, lookY: 0, mouthSmile: 0.6, mouthOpen: 0, mouthRound: 0, mouthWave: 0, blush: 0.3, sweat: 0, tears: 0 },
  /** Iconic 5.mp4 @0:24, @1:57, @3:30 gloom/dread: half-lid flat eyes + vertical forehead hatch lines */
  gloom: { eyeOpen: 0.48, eyeArc: 0, browAngle: -0.1, browLift: -0.25, pupilScale: 0.85, lookX: 0, lookY: 0.12, mouthSmile: -0.12, mouthOpen: 0, mouthRound: 0, mouthWave: 0, blush: 0, sweat: 0, tears: 0, gloom: 1.0 },
  /** Awkward pressure with wide asymmetric eyes + double sweat + wavy mouth (ref 5.mp4 @2:16) */
  awkwardSweat: { eyeOpen: 1.02, eyeArc: 0, browAngle: -0.35, browLift: 0.45, pupilScale: 0.62, lookX: -0.18, lookY: 0.05, mouthSmile: -0.08, mouthOpen: 0, mouthRound: 0, mouthWave: 0.95, blush: 0, sweat: 1.0, tears: 0, eyeScaleL: 1.06, eyeScaleR: 0.96 },
  /** Gentle closed-arc release smile (ref 5.mp4 @3:42, @3:54) */
  gentleClosed: { eyeOpen: 0.02, eyeArc: 0.35, browAngle: -0.15, browLift: 0.15, pupilScale: 1, lookX: 0, lookY: 0, mouthSmile: 0.48, mouthOpen: 0, mouthRound: 0, mouthWave: 0, blush: 0.18, sweat: 0, tears: 0 },

  // -------------------- Engine v3.0 Hyper-Nuanced Adult Psychological Expressions (20 Presets) --------------------
  /** Sharp asymmetric raised brow, half-lidded guarded eyes, cold crooked smirk — daytime "thorn shell" */
  cynicalArmor: { eyeOpen: 0.44, eyeArc: 0, browAngle: 0.35, browLift: -0.10, pupilScale: 0.86, lookX: 0.28, lookY: -0.04, mouthSmile: 0.28, mouthOpen: 0, mouthRound: 0, mouthWave: 0, blush: 0, sweat: 0, tears: 0, browAsym: 0.75, mouthAsym: 0.85, eyeScaleL: 0.94, eyeScaleR: 1.05 },
  /** Sideways half-lidded gaze, flat tight mouth, slight brow furrow — cool emotional wall */
  coldDismissive: { eyeOpen: 0.38, eyeArc: 0, browAngle: 0.22, browLift: -0.22, pupilScale: 0.82, lookX: -0.52, lookY: 0.06, mouthSmile: -0.18, mouthOpen: 0, mouthRound: 0, mouthWave: 0, blush: 0, sweat: 0, tears: 0, browAsym: -0.35 },
  /** Smiling mouth corners + deeply sad inner-raised brows + watery shine + single corner tear — smiling while breaking */
  bitterSmile: { eyeOpen: 0.68, eyeArc: 0, browAngle: -0.78, browLift: 0.32, pupilScale: 0.96, lookX: 0.08, lookY: 0.08, mouthSmile: 0.56, mouthOpen: 0, mouthRound: 0, mouthWave: 0.08, blush: 0.15, sweat: 0, tears: 0, shine: 1, cornerTear: 0.92, mouthAsym: 0.35, underEye: 0.35 },
  /** Polite stiff smile + heavy under-eye exhaustion + gloom lines + sweat — "tôi ổn mà" */
  forcedFine: { eyeOpen: 0.72, eyeArc: 0, browAngle: -0.38, browLift: 0.28, pupilScale: 0.74, lookX: 0, lookY: 0, mouthSmile: 0.64, mouthOpen: 0, mouthRound: 0, mouthWave: 0.18, blush: 0, sweat: 0.55, tears: 0, gloom: 0.65, underEye: 0.80, eyeScaleL: 1.04, eyeScaleR: 0.95 },
  /** Wide glistening eyes, trembling pupils, bitten wavering lip, clinging corner tear — refusing to cry in public */
  holdingBackTears: { eyeOpen: 0.94, eyeArc: 0, browAngle: -0.82, browLift: 0.42, pupilScale: 0.92, lookX: 0, lookY: -0.06, mouthSmile: -0.32, mouthOpen: 0, mouthRound: 0, mouthWave: 0.48, blush: 0.38, sweat: 0, tears: 0, shine: 1, cornerTear: 1.0, pupilTremble: 0.95 },
  /** Half-open drained eyes, pinpoint pupils, deep insomnia under-eye circles, numb slack mouth */
  hollowExhausted: { eyeOpen: 0.38, eyeArc: 0, browAngle: -0.24, browLift: -0.28, pupilScale: 0.58, lookX: 0, lookY: 0.18, mouthSmile: -0.14, mouthOpen: 0.08, mouthRound: 0.7, mouthWave: 0, blush: 0, sweat: 0, tears: 0, underEye: 1.0, gloom: 0.45 },
  /** Blank thousand-yard stare across a silent dinner table — emotional detachment */
  numbDisconnect: { eyeOpen: 0.54, eyeArc: 0, browAngle: -0.05, browLift: -0.12, pupilScale: 0.68, lookX: -0.22, lookY: 0.14, mouthSmile: -0.04, mouthOpen: 0, mouthRound: 0, mouthWave: 0, blush: 0, sweat: 0, tears: 0, underEye: 0.52 },
  /** Softly narrowed warm eyes, sad-sweet brows, crooked wistful smile — remembering stormy days together */
  wistfulNostalgia: { eyeOpen: 0.50, eyeArc: 0, browAngle: -0.46, browLift: 0.16, pupilScale: 1.0, lookX: -0.18, lookY: -0.08, mouthSmile: 0.42, mouthOpen: 0, mouthRound: 0, mouthWave: 0, blush: 0.26, sweat: 0, tears: 0, mouthAsym: 0.32 },
  /** Wide softened glistening eyes, open vulnerable brows, parted breath, warm cheek blush */
  tenderVulnerability: { eyeOpen: 0.92, eyeArc: 0, browAngle: -0.52, browLift: 0.38, pupilScale: 1.02, lookX: 0, lookY: -0.04, mouthSmile: 0.12, mouthOpen: 0.22, mouthRound: 0.85, mouthWave: 0, blush: 0.48, sweat: 0, tears: 0, shine: 1, pupilTremble: 0.45 },
  /** Downcast gaze, heavy sad brows, tight small frown, subtle under-eye shadow */
  quietRegret: { eyeOpen: 0.44, eyeArc: 0, browAngle: -0.68, browLift: 0.12, pupilScale: 0.88, lookX: 0.12, lookY: 0.36, mouthSmile: -0.44, mouthOpen: 0, mouthRound: 0, mouthWave: 0, blush: 0, sweat: 0, tears: 0, underEye: 0.48 },
  /** Sharp lateral side-eye glance with skeptical asymmetric brow */
  guardedSideEye: { eyeOpen: 0.48, eyeArc: 0, browAngle: 0.18, browLift: -0.08, pupilScale: 0.84, lookX: 0.68, lookY: 0, mouthSmile: -0.10, mouthOpen: 0, mouthRound: 0, mouthWave: 0, blush: 0, sweat: 0.2, tears: 0, browAsym: 0.72 },
  /** Gently closed eyelids, soft upward arc, single tear of relief, peaceful unburdened smile */
  softCatharsis: { eyeOpen: 0.03, eyeArc: 0.48, browAngle: -0.32, browLift: 0.22, pupilScale: 1, lookX: 0, lookY: 0, mouthSmile: 0.56, mouthOpen: 0, mouthRound: 0, mouthWave: 0, blush: 0.32, sweat: 0, tears: 0, cornerTear: 0.88 },
  /** Sudden wide recognition — spotting a once-beloved silhouette through a passing train window */
  startledRecognition: { eyeOpen: 1.14, eyeArc: 0, browAngle: -0.28, browLift: 0.82, pupilScale: 0.62, lookX: 0.24, lookY: -0.04, mouthSmile: -0.05, mouthOpen: 0.38, mouthRound: 0.92, mouthWave: 0, blush: 0.15, sweat: 0, tears: 0, pupilTremble: 0.65, browAsym: 0.28 },
  /** Glistening half-lidded eyes looking aside in a quiet room, corner tear & sleepless shadow */
  lonelyAche: { eyeOpen: 0.56, eyeArc: 0, browAngle: -0.74, browLift: 0.24, pupilScale: 0.94, lookX: -0.26, lookY: 0.16, mouthSmile: -0.38, mouthOpen: 0, mouthRound: 0, mouthWave: 0.22, blush: 0.12, sweat: 0, tears: 0, cornerTear: 0.72, underEye: 0.58 },
  /** Opening up honestly to a kind stranger at night — soft shine eyes, warm blush, gentle speaking mouth */
  warmConfession: { eyeOpen: 0.78, eyeArc: 0, browAngle: -0.34, browLift: 0.24, pupilScale: 1.0, lookX: 0.16, lookY: -0.02, mouthSmile: 0.48, mouthOpen: 0.28, mouthRound: 0.35, mouthWave: 0, blush: 0.42, sweat: 0, tears: 0, shine: 1 },
  /** Attentive, deeply compassionate listener — slightly tilted warm brows, calm steady gaze, gentle half-smile */
  empatheticListen: { eyeOpen: 0.66, eyeArc: 0, browAngle: -0.26, browLift: 0.18, pupilScale: 1.0, lookX: -0.18, lookY: 0, mouthSmile: 0.36, mouthOpen: 0, mouthRound: 0, mouthWave: 0, blush: 0.18, sweat: 0, tears: 0, browAsym: -0.22 },
  /** Flared defensive snap — angry-anxious brows, pinpoint pupils, sharp open retort hiding panic */
  defensiveSnap: { eyeOpen: 0.96, eyeArc: 0, browAngle: 0.74, browLift: 0.18, pupilScale: 0.58, lookX: 0, lookY: 0, mouthSmile: -0.35, mouthOpen: 0.56, mouthRound: 0.45, mouthWave: 0, blush: 0.22, sweat: 0.45, tears: 0, pupilTremble: 0.55 },
  /** Tightly squeezed chevron eyes, trembling wavy frown, streaming tears in the dark */
  silentSob: { eyeOpen: 0.02, eyeArc: 0, browAngle: -0.92, browLift: 0.36, pupilScale: 1, lookX: 0, lookY: 0, mouthSmile: -0.55, mouthOpen: 0, mouthRound: 0, mouthWave: 0.92, blush: 0.48, sweat: 0, tears: 1.0, chevron: 1 },
  /** Anxious downcast eyes, asymmetric bitten lip holding back words */
  bitingLip: { eyeOpen: 0.62, eyeArc: 0, browAngle: -0.56, browLift: 0.22, pupilScale: 0.78, lookX: -0.16, lookY: 0.26, mouthSmile: -0.22, mouthOpen: 0, mouthRound: 0, mouthWave: 0.26, blush: 0.20, sweat: 0.30, tears: 0, mouthAsym: -0.65, pupilTremble: 0.65 },
  /** Grounded, luminous calm after letting go — soft half-lidded eyes, level brows, warm balanced smile */
  sereneAcceptance: { eyeOpen: 0.54, eyeArc: 0, browAngle: -0.06, browLift: 0.12, pupilScale: 1.0, lookX: 0, lookY: -0.04, mouthSmile: 0.58, mouthOpen: 0, mouthRound: 0, mouthWave: 0, blush: 0.26, sweat: 0, tears: 0 },
};
// Back-compat aliases used by ep14
FACES.angry = FACES.annoyed;

const mix = (a: number, b: number, t: number) => a + (b - a) * Math.max(0, Math.min(1, t));
const opt = (v: number | undefined) => v ?? 0;

export function lerpFace(a: FaceParams, b: FaceParams, t: number): FaceParams {
  return {
    eyeOpen: mix(a.eyeOpen, b.eyeOpen, t), eyeArc: mix(a.eyeArc, b.eyeArc, t),
    browAngle: mix(a.browAngle, b.browAngle, t), browLift: mix(a.browLift, b.browLift, t),
    pupilScale: mix(a.pupilScale, b.pupilScale, t), lookX: mix(a.lookX, b.lookX, t), lookY: mix(a.lookY, b.lookY, t),
    mouthSmile: mix(a.mouthSmile, b.mouthSmile, t), mouthOpen: mix(a.mouthOpen, b.mouthOpen, t),
    mouthRound: mix(a.mouthRound, b.mouthRound, t), mouthWave: mix(a.mouthWave, b.mouthWave, t),
    blush: mix(a.blush, b.blush, t), sweat: mix(a.sweat, b.sweat, t), tears: mix(a.tears, b.tears, t),
    chevron: mix(opt(a.chevron), opt(b.chevron), t), shine: mix(opt(a.shine), opt(b.shine), t),
    anger: mix(opt(a.anger), opt(b.anger), t), teeth: mix(opt(a.teeth), opt(b.teeth), t),
    gloom: mix(opt(a.gloom), opt(b.gloom), t), blink: mix(opt(a.blink), opt(b.blink), t),
    eyeScaleL: mix(a.eyeScaleL ?? 1, b.eyeScaleL ?? 1, t),
    eyeScaleR: mix(a.eyeScaleR ?? 1, b.eyeScaleR ?? 1, t),
    underEye: mix(opt(a.underEye), opt(b.underEye), t),
    browAsym: mix(opt(a.browAsym), opt(b.browAsym), t),
    mouthAsym: mix(opt(a.mouthAsym), opt(b.mouthAsym), t),
    cornerTear: mix(opt(a.cornerTear), opt(b.cornerTear), t),
    pupilTremble: mix(opt(a.pupilTremble), opt(b.pupilTremble), t),
  };
}

/**
 * Injects natural living eye performance (seeded periodic 2-drawing blinks + subtle step-held gaze saccades)
 * measured from 5.mp4 so characters NEVER stare dead-eyed like static mannequins.
 */
export function applyNaturalEyeLife(
  face: FaceParams,
  time: number,
  seed = 1,
  enableBlink = true,
  enableSaccade = true,
): FaceParams {
  if (opt(face.chevron) > 0.4 || face.eyeOpen < 0.2) return face;
  let blinkAmt = opt(face.blink);
  if (enableBlink) {
    // Seeded natural blink interval between 2.7s and 4.3s (never synchronized across characters!)
    const period = 2.7 + h01(seed * 17.3) * 1.6;
    const phaseOffset = h01(seed * 31.7) * period;
    const localT = (time + phaseOffset) % period;
    const cycleIdx = Math.floor((time + phaseOffset) / period);
    // Crisp 0.16s blink (≈ 2-3 drawings on twos)
    if (localT < 0.16) {
      const p = localT / 0.16;
      blinkAmt = Math.max(blinkAmt, p < 0.5 ? p * 2 : (1 - p) * 2);
    }
    // Natural occasional double-blink (~28% of cycles) for expressive human feel
    if (h01(cycleIdx * 11.1 + seed * 5.3) > 0.72 && localT >= 0.24 && localT < 0.39) {
      const p = (localT - 0.24) / 0.15;
      blinkAmt = Math.max(blinkAmt, p < 0.5 ? p * 2 : (1 - p) * 2);
    }
  }
  let dx = 0, dy = 0;
  if (enableSaccade) {
    // Step-held micro-saccades every ~1.6s (eyes hold steady, then dart subtly — never robotic sine drift)
    const step = Math.floor((time + h01(seed * 9.7) * 2.0) / 1.65);
    dx = (h01(step * 23.1 + seed * 4.1) - 0.5) * 0.18;
    dy = (h01(step * 41.7 + seed * 8.3) - 0.5) * 0.10;
  }
  return {
    ...face,
    blink: blinkAmt,
    lookX: Math.max(-1, Math.min(1, face.lookX + dx)),
    lookY: Math.max(-1, Math.min(1, face.lookY + dy)),
  };
}

/**
 * Multi-key face timeline. `u` is normalized shot time. Keys can be given a `snap` length (fraction of shot)
 * to reproduce the reference's FAST expression changes (4–8 frames with in-betweens, then a long hold).
 */
export function sampleFaceTimeline(keys: Array<{ at: number; face: FaceParams; snap?: number }>, u: number): FaceParams {
  if (keys.length === 0) return FACES.calm;
  if (u <= keys[0].at) return keys[0].face;
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (u >= a.at && u <= b.at) {
      const span = b.snap !== undefined ? Math.min(b.snap, b.at - a.at) : b.at - a.at;
      const startAt = b.at - span; // change happens at the END of the interval (hold, then pop)
      if (u < startAt) return a.face;
      const raw = (u - startAt) / Math.max(0.0001, span);
      const e = 1 - Math.pow(1 - raw, 3); // ease-out: snappy in, soft settle
      return lerpFace(a.face, b.face, e);
    }
  }
  return keys[keys.length - 1].face;
}

// ---------------------------------------------------------------------------------------------
// Brush-pen primitives
// ---------------------------------------------------------------------------------------------
type P = [number, number];
const INK = "#1B1716";

const h01 = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const jit = (drawing: number, ch: number, amp: number) => (h01(drawing * 13.37 + ch * 7.91) * 2 - 1) * amp;

function quad(a: P, c: P, b: P, n = 20): P[] {
  const out: P[] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), u = 1 - t;
    out.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]);
  }
  return out;
}

const smooth01 = (e0: number, e1: number, x: number) => { const t = Math.max(0, Math.min(1, (x - e0) / Math.max(1e-5, e1 - e0))); return t * t * (3 - 2 * t); };

/** Filled tapered stroke along a polyline (brush-pen). taper = fraction of length that tapers at each end. */
function brush(ctx: CanvasRenderingContext2D, pts: P[], w: number, taperA = 0.22, taperB = 0.22, minW = 0.18, color = INK) {
  if (pts.length < 2) return;
  const L: P[] = [], R: P[] = [];
  for (let i = 0; i < pts.length; i++) {
    const t = i / (pts.length - 1);
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[Math.min(pts.length - 1, i + 1)];
    let tx = p1[0] - p0[0], ty = p1[1] - p0[1];
    const len = Math.hypot(tx, ty) || 1; tx /= len; ty /= len;
    const prof = minW + (1 - minW) * smooth01(0, taperA, t) * smooth01(0, taperB, 1 - t);
    const hw = (w * prof) / 2;
    L.push([pts[i][0] - ty * hw, pts[i][1] + tx * hw]);
    R.push([pts[i][0] + ty * hw, pts[i][1] - tx * hw]);
  }
  ctx.beginPath();
  ctx.moveTo(L[0][0], L[0][1]);
  for (const p of L) ctx.lineTo(p[0], p[1]);
  for (let i = R.length - 1; i >= 0; i--) ctx.lineTo(R[i][0], R[i][1]);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function ellipseArc(cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n = 28): P[] {
  const out: P[] = [];
  for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * (i / (n - 1)); out.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); }
  return out;
}

function drop(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, fill: string) {
  ctx.beginPath();
  ctx.moveTo(x, y - s * 1.25);
  ctx.bezierCurveTo(x + s * 0.95, y - s * 0.1, x + s * 0.9, y + s * 0.95, x, y + s * 0.95);
  ctx.bezierCurveTo(x - s * 0.9, y + s * 0.95, x - s * 0.95, y - s * 0.1, x, y - s * 1.25);
  ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
  ctx.lineWidth = Math.max(2.5, s * 0.22); ctx.strokeStyle = INK; ctx.stroke();
}

export type HairStyle = "none" | "stubble" | "tuft" | "parted" | "messy";

export interface FaceDrawOptions {
  /** Drawing index (re-rolls brush jitter). Pass Math.floor(time * boilFps). */
  drawing?: number;
  /** Boil amplitude in canvas px (512 canvas). Reference ≈ 2.2 */
  boil?: number;
  hair?: HairStyle;
  /** Show tiny nose dot */
  nose?: boolean;
}

/**
 * Draws the face on a transparent 512×512 canvas mapped onto the front cap of the 3D head.
 */
export function drawOrganicFaceCanvas(
  canvas: HTMLCanvasElement,
  f: FaceParams,
  time: number,
  hasGlasses = false,
  isBack = false,
  options: FaceDrawOptions = {},
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  ctx.lineCap = "round"; ctx.lineJoin = "round";

  const d = options.drawing ?? Math.floor(time * 10);
  const B = options.boil ?? 2.2;
  const J = (ch: number, k = 1) => jit(d, ch, B * k);

  // Hair (also visible from the back)
  if (options.hair === "stubble") {
    for (let i = 0; i < 7; i++) {
      const x = W * (0.3 + i * 0.067) + J(200 + i);
      const y = H * (0.07 + Math.abs(i - 3) * 0.012);
      brush(ctx, quad([x, y], [x + J(210 + i, 0.6), y + 11], [x + J(220 + i, 0.8), y + 22], 6), 6.5, 0.1, 0.5, 0.25);
    }
  } else if (options.hair === "tuft") {
    for (let i = 0; i < 3; i++) {
      const x0 = W * (0.42 + i * 0.07);
      brush(ctx, quad([x0, H * 0.13], [x0 - 10 + i * 8 + J(230 + i), H * 0.02], [x0 + 26 + J(240 + i), H * 0.03 + i * 4]), 7, 0.15, 0.5, 0.2);
    }
  } else if (options.hair === "parted") {
    // Soft hand-drawn side-parted bangs sweeping cleanly across upper forehead (zero ugly hats needed!)
    brush(ctx, quad([W * 0.34, H * 0.07], [W * 0.22 + J(245), H * 0.11], [W * 0.15, H * 0.21], 14), 8.5, 0.2, 0.45, 0.2);
    brush(ctx, quad([W * 0.36, H * 0.06], [W * 0.56 + J(246), H * 0.10], [W * 0.78, H * 0.19], 16), 9.0, 0.2, 0.45, 0.2);
    brush(ctx, quad([W * 0.44, H * 0.05], [W * 0.64 + J(247), H * 0.08], [W * 0.84, H * 0.15], 14), 7.5, 0.2, 0.5, 0.18);
  } else if (options.hair === "messy") {
    // Expressive tousled brush-stroke locks for tired/artistic adult characters
    for (let i = 0; i < 5; i++) {
      const x0 = W * (0.24 + i * 0.125);
      const dir = i % 2 === 0 ? -1 : 1;
      brush(ctx, quad([x0, H * 0.13], [x0 + dir * 16 + J(250 + i), H * 0.03], [x0 + dir * 32, H * 0.08 + (i % 3) * 5], 12), 7.5, 0.15, 0.5, 0.18);
    }
  }
  if (isBack) return;

  const cx = W * 0.5;
  const eyeY = H * 0.44;
  const eyeDx = W * 0.165;
  const rx0 = W * 0.128, ry0 = H * 0.108;
  const chev = opt(f.chevron), shine = opt(f.shine);
  const gloomAmt = opt(f.gloom);
  const blinkAmt = Math.max(0, Math.min(1, opt(f.blink)));

  // Iconic 5.mp4 vertical gloom/dread forehead hatch lines + cool forehead shadow wash
  if (gloomAmt > 0.05) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, gloomAmt);
    const grad = ctx.createLinearGradient(0, H * 0.04, 0, H * 0.34);
    grad.addColorStop(0, "rgba(74, 86, 108, 0.36)");
    grad.addColorStop(1, "rgba(74, 86, 108, 0.0)");
    ctx.fillStyle = grad;
    ctx.fillRect(W * 0.12, H * 0.04, W * 0.76, H * 0.32);
    for (let i = 0; i < 9; i++) {
      const lx = W * (0.24 + i * 0.065) + J(260 + i, 0.6);
      const topY = H * (0.06 + Math.abs(i - 4) * 0.012);
      const len = H * (0.145 + (i % 2 === 0 ? 0.032 : -0.008));
      brush(ctx, [[lx, topY], [lx + J(275 + i, 0.4), topY + len]], 4.2, 0.15, 0.55, 0.12, "#22242A");
    }
    ctx.restore();
  }

  // Blush "///" hatches
  if (f.blush > 0.03) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, f.blush) * 0.85;
    for (const side of [-1, 1]) {
      const bx = cx + side * eyeDx * 1.42, by = eyeY + H * 0.15;
      for (let k = -1; k <= 1; k++) {
        const x = bx + k * 13 + J(300 + k + side * 5, 0.5);
        brush(ctx, [[x - 6, by + 11], [x + 6, by - 11]], 4.5, 0.3, 0.3, 0.3, "#E2766E");
      }
    }
    ctx.restore();
  }

  // ---------------- EYES ----------------
  const effEyeOpen = f.eyeOpen * (1 - blinkAmt);
  for (const side of [-1, 1]) {
    const eScale = side < 0 ? (f.eyeScaleL ?? 1) : (f.eyeScaleR ?? 1);
    const ex = cx + side * eyeDx + J(10 + side, 0.6);
    const ey = eyeY + J(12 + side, 0.6);
    const wide = Math.max(1, effEyeOpen);
    const rx = rx0 * eScale * (0.92 + 0.08 * Math.min(1, effEyeOpen) + blinkAmt * 0.06) * (1 + (wide - 1) * 0.6);
    const ry = ry0 * eScale * (1 + (wide - 1) * 0.8);
    // Angry: inner end of lid lower; sad: inner end higher. Inner side = towards nose (−side).
    const tilt = f.browAngle * ry * 0.38;
    const innerX = ex - side * rx, outerX = ex + side * rx;

    if (chev > 0.5) {
      // "> <" squeezed eyes: apex points to the nose side
      const tip: P = [ex - side * rx * 0.45 + J(20 + side), ey + J(21 + side, 0.5)];
      brush(ctx, quad([ex + side * rx * 0.75, ey - ry * 0.65], [ex + side * rx * 0.1, ey - ry * 0.32], tip, 10), 10, 0.25, 0.08, 0.3);
      brush(ctx, quad(tip, [ex + side * rx * 0.1, ey + ry * 0.28], [ex + side * rx * 0.75, ey + ry * 0.55], 10), 10, 0.08, 0.25, 0.3);
    } else if (effEyeOpen < 0.12) {
      // Closed: flat blink line → happy ⌒ arch (when actively blinking, force crisp flat/slight-dip crease)
      const activeArch = blinkAmt > 0.5 ? 0 : f.eyeArc;
      const arch = mix(ry * 0.12, -ry * 0.85, activeArch);
      brush(ctx, quad([ex - rx * 0.85, ey + ry * 0.15], [ex + J(30 + side), ey + ry * 0.15 + arch], [ex + rx * 0.85, ey + ry * 0.15], 18), 10.5, 0.25, 0.25, 0.25);
      if (shine > 0.4 && blinkAmt < 0.4) {
        // tiny white shine under the arch (gleeful)
        ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.roundRect(ex - 4, ey + ry * 0.15 + 4, 8, 16, 4); ctx.fill(); ctx.stroke();
      }
    } else {
      const o = Math.min(1, effEyeOpen);
      // Lid line height: o=1 → top of ellipse, o=0.5 → slightly above center
      const lidY = ey - ry + (1 - o) * ry * 1.55;
      const lidInnerY = lidY + tilt, lidOuterY = lidY - tilt * 0.6;
      // Eye-white wash so cel lighting still breathes
      ctx.save();
      ctx.beginPath(); ctx.ellipse(ex, ey, rx, ry, 0, 0, Math.PI * 2); ctx.clip();
      ctx.beginPath();
      ctx.moveTo(innerX - side * 30, lidInnerY); ctx.lineTo(outerX + side * 30, lidOuterY);
      ctx.lineTo(outerX + side * 30, ey + ry + 30); ctx.lineTo(innerX - side * 30, ey + ry + 30); ctx.closePath();
      ctx.clip();
      // NO eye-white fill: in the reference the inside of the eye is the same paint as the head.

      // Pupil
      const pr = 7.5 * f.pupilScale;
      const trem = Math.max(f.mouthWave > 0.5 ? 1 : 0, opt(f.pupilTremble));
      const jitter = trem > 0.05 ? Math.sin(time * 26 + side * 1.7) * 1.9 * trem : 0;
      const jitterY = opt(f.pupilTremble) > 0.1 ? Math.cos(time * 22 + side) * 1.3 * opt(f.pupilTremble) : 0;
      const px = ex + f.lookX * rx * 0.48 + jitter;
      const lidAtPx = mix(lidInnerY, lidOuterY, (px - innerX) / (outerX - innerX));
      const py = Math.max(lidAtPx + pr + 4, ey + f.lookY * ry * 0.45 + ry * 0.05 + jitterY);
      if (shine > 0.4) {
        ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = INK; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(px - 5.5, py - 11, 11, 22, 5.5); ctx.fill(); ctx.stroke();
      } else {
        ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      if (o >= 0.97) {
        // Full round eye: single brush loop, slightly heavier on top
        const top = ellipseArc(ex, ey, rx, ry, Math.PI, Math.PI * 2, 24).map(([x, y], i) => [x + J(40 + i % 3, 0.3), y] as P);
        const bot = ellipseArc(ex, ey, rx, ry, 0, Math.PI, 24);
        brush(ctx, top, 9.5, 0.04, 0.04, 0.7);
        brush(ctx, bot, 7.5, 0.04, 0.04, 0.7);
      } else {
        // Bowl under a straight-ish heavy lid (THE Ling look)
        const dy = (lidY - ey) / ry;
        const a0 = Math.asin(Math.max(-0.98, Math.min(0.98, dy)));
        const bowl = ellipseArc(ex, ey, rx, ry, a0, Math.PI - a0, 26);
        brush(ctx, bowl, 7.5, 0.12, 0.12, 0.45);
        // Lid overshoots the bowl a little on both ends
        const lidA: P = [innerX - side * 6 + J(50 + side), lidInnerY + J(51 + side, 0.4)];
        const lidB: P = [outerX + side * 8 + J(52 + side), lidOuterY + J(53 + side, 0.4)];
        const lidC: P = [(lidA[0] + lidB[0]) / 2, (lidA[1] + lidB[1]) / 2 - ry * 0.06 * o];
        brush(ctx, quad(lidA, lidC, lidB, 14), 11, 0.15, 0.2, 0.35);
      }
    }

    // Engine v3.0 Under-eye exhaustion crescents / insomnia bags
    const underAmt = opt(f.underEye);
    if (underAmt > 0.05) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, underAmt) * 0.62;
      const uy = ey + ry * 1.14;
      brush(
        ctx,
        quad([ex - rx * 0.68, uy - 4], [ex + J(58 + side, 0.4), uy + 11], [ex + rx * 0.72, uy - 2], 14),
        5.5,
        0.35,
        0.35,
        0.15,
        "#353238",
      );
      ctx.restore();
    }

    // Brows: leaf-shaped strokes (with Engine v3.0 browAsym support!)
    const asymLift = opt(f.browAsym) * side * H * 0.028;
    const asymTilt = opt(f.browAsym) * side * 0.38;
    const effBrowAngle = f.browAngle + asymTilt;
    const browY = eyeY - ry0 - H * 0.055 - f.browLift * H * 0.045 - asymLift;
    const bIn: P = [ex - side * rx * 0.62, browY + effBrowAngle * H * 0.035 + J(60 + side, 0.6)];
    const bOut: P = [ex + side * rx * 0.85, browY - effBrowAngle * H * 0.022 + J(61 + side, 0.6)];
    const bMid: P = [(bIn[0] + bOut[0]) / 2, Math.min(bIn[1], bOut[1]) - H * 0.022 - Math.max(0, f.browLift) * 6];
    brush(ctx, quad(side < 0 ? bOut : bIn, bMid, side < 0 ? bIn : bOut, 16), 10, 0.45, 0.45, 0.1);
  }

  if (hasGlasses) {
    ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 5;
    for (const side of [-1, 1]) { ctx.beginPath(); ctx.ellipse(cx + side * eyeDx, eyeY + 4, rx0 * 1.18, ry0 * 1.12, 0, 0, Math.PI * 2); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(cx - eyeDx + rx0 * 1.18, eyeY + 4); ctx.lineTo(cx + eyeDx - rx0 * 1.18, eyeY + 4); ctx.stroke();
    ctx.restore();
  }

  // Nose: faint dot
  if (options.nose !== false) {
    ctx.fillStyle = "rgba(40,34,32,0.22)";
    ctx.beginPath(); ctx.arc(cx + J(70, 0.4), eyeY + ry0 * 1.12, 5, 0, Math.PI * 2); ctx.fill();
  }

  // ---------------- MOUTH ----------------
  const my = H * 0.675 + J(80, 0.5);
  if (opt(f.teeth) > 0.5) {
    const tw = 112, th = 46;
    ctx.fillStyle = "#FBFAF7"; ctx.strokeStyle = INK; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.roundRect(cx - tw / 2, my - th / 2, tw, th, 8); ctx.fill(); ctx.stroke();
    ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx - tw / 2, my); ctx.lineTo(cx + tw / 2, my);
    for (let k = 1; k < 5; k++) { const x = cx - tw / 2 + (tw / 5) * k; ctx.moveTo(x, my - th / 2); ctx.lineTo(x, my + th / 2); }
    ctx.stroke();
  } else if (f.mouthOpen > 0.14) {
    // Reference laugh mouth spans ~40% of the head width and hangs low on the face
    const halfW = mix(124, 40, f.mouthRound) * (0.62 + f.mouthOpen * 0.38);
    const openH = mix(24, 108, f.mouthOpen) * mix(1, 0.85, f.mouthRound);
    const topY = my - 12;
    const corner = f.mouthSmile * 14; // corners lift when smiling
    const mouthPath = () => {
      ctx.beginPath();
      if (f.mouthRound > 0.6) {
        ctx.ellipse(cx, my + openH * 0.18, halfW, openH * 0.6, 0, 0, Math.PI * 2);
      } else {
        // D-mouth: almost-straight top lip, deep round bottom (ref 1.mp4 @0:33, 3.mp4 @1:03)
        ctx.moveTo(cx - halfW, topY - corner);
        ctx.quadraticCurveTo(cx, topY + corner * 0.35, cx + halfW, topY - corner);
        ctx.bezierCurveTo(cx + halfW * 0.92, topY + openH * 1.15, cx - halfW * 0.92, topY + openH * 1.15, cx - halfW, topY - corner);
      }
      ctx.closePath();
    };
    ctx.save();
    mouthPath();
    ctx.fillStyle = "#7A2A24"; ctx.fill();
    ctx.clip();
    if (f.mouthRound < 0.6 && f.mouthOpen > 0.4) {
      ctx.fillStyle = "#E07C70";
      ctx.beginPath(); ctx.ellipse(cx, topY + openH * 0.92, halfW * 0.6, openH * 0.36, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    mouthPath();
    ctx.lineWidth = 5.5; ctx.strokeStyle = INK; ctx.stroke();
  } else if (f.mouthWave > 0.12) {
    const mw = 58, amp = 7 + f.mouthWave * 7;
    const pts: P[] = [];
    for (let i = 0; i <= 30; i++) {
      const t = i / 30;
      pts.push([cx - mw + t * mw * 2, my - f.mouthSmile * 10 * Math.sin(t * Math.PI) + Math.sin(t * Math.PI * 4 + J(81, 0.6)) * amp * f.mouthWave]);
    }
    brush(ctx, pts, 7.5, 0.18, 0.18, 0.35);
  } else {
    const mw = mix(44, 66, Math.abs(f.mouthSmile));
    const curve = f.mouthSmile * 40;
    const lopsided = f.lookX * 10 + opt(f.mouthAsym) * 18;
    brush(ctx, quad([cx - mw, my - curve * 0.15 + lopsided], [cx + opt(f.mouthAsym) * 10 + J(82), my + curve], [cx + mw, my - curve * 0.15 - lopsided], 20), 8, 0.28, 0.28, 0.2);
  }

  // Anger vein pop (red) top-left forehead
  if (opt(f.anger) > 0.05) {
    ctx.save(); ctx.globalAlpha = Math.min(1, opt(f.anger));
    const ax = W * 0.27, ay = H * 0.2;
    const seg = (a: P, c: P, b: P) => brush(ctx, quad(a, c, b, 10), 7, 0.2, 0.2, 0.3, "#D2392E");
    seg([ax - 26, ay - 6], [ax - 8, ay - 8], [ax - 6, ay - 26]);
    seg([ax + 6, ay - 26], [ax + 8, ay - 8], [ax + 26, ay - 6]);
    seg([ax + 26, ay + 6], [ax + 8, ay + 8], [ax + 6, ay + 26]);
    seg([ax - 6, ay + 26], [ax - 8, ay + 8], [ax - 26, ay + 6]);
    ctx.restore();
  }

  // Sweat drops (white, ink outline) upper-right — animated sliding second drop (ref 5.mp4 @2:17)
  if (f.sweat > 0.05) {
    ctx.save(); ctx.globalAlpha = Math.min(1, f.sweat);
    const slide1 = ((time * 0.45) % 1) * 14;
    const slide2 = ((time * 0.65 + 0.35) % 1) * 26;
    drop(ctx, W * 0.82 + J(90), H * 0.23 + slide1, 17, "#F4FAFF");
    if (f.sweat > 0.45) {
      ctx.globalAlpha = Math.min(1, f.sweat) * (1 - ((time * 0.65 + 0.35) % 1) * 0.45);
      drop(ctx, W * 0.87 + J(91), H * 0.33 + slide2, 11, "#F4FAFF");
    }
    ctx.restore();
  }

  // Tears at outer lower corners
  if (f.tears > 0.05) {
    ctx.save(); ctx.globalAlpha = Math.min(1, f.tears);
    for (const side of [-1, 1]) {
      const tx = cx + side * (eyeDx + rx0 * (chev > 0.5 ? 0.55 : 1.0));
      drop(ctx, tx, eyeY + ry0 * (chev > 0.5 ? 0.75 : 0.65) + J(95 + side), chev > 0.5 ? 11 : 15, "#FFFFFF");
    }
    ctx.restore();
  }

  // Engine v3.0 Single glistening corner tear (clinging quietly to one eye corner — subtle adult heartbreak)
  if (opt(f.cornerTear) > 0.05) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, opt(f.cornerTear));
    const pulse = 1 + Math.sin(time * 5.2) * 0.08;
    const tx = cx + (eyeDx + rx0 * 0.88);
    const ty = eyeY + ry0 * 0.72 + J(98, 0.4);
    drop(ctx, tx, ty, 11.5 * pulse, "#F4FAFF");
    ctx.restore();
  }
}

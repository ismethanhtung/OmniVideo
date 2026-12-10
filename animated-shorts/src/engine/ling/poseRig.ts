// Continuous Parametric Pose Rig modeled after public/video/3.mp4 (灵魂手术刀Ling)
// Supports smooth joint-by-joint blending between ANY two poses (wakeStretch, yawn, shrug,
// thinkScratch, wave, slumpTired, jumpJoy, liePhoneBed, walk) + organic squash & stretch!
import type { V3 } from "../Stage";

export interface RigPose {
  /** Root body height offset (for jumps, sitting, crouching) */
  rootY: number;
  /** Whole-body rotation [rx, ry, rz] (e.g. rz = -PI/2 for lying sideways on bed!) */
  bodyRot: V3;
  /** Spine top (shoulder) offset relative to hip */
  shoulder: V3;
  /** Head tilt [pitch, yaw, roll] */
  headTilt: V3;
  /** Organic squash & stretch [sx, sy, sz] */
  headScale: V3;
  lElbow: V3;
  lWrist: V3;
  rElbow: V3;
  rWrist: V3;
  lKnee: V3;
  lAnkle: V3;
  rKnee: V3;
  rAnkle: V3;
  /** Optional relative foot vector from ankle to toe tip (default outward-forward ┘ └: [-0.115, 0, +0.095]) */
  lFootTip?: V3;
  rFootTip?: V3;
}

const DEFAULT_L_FOOT: V3 = [-0.115, 0, 0.095];
const DEFAULT_R_FOOT: V3 = [0.115, 0, 0.095];

const lerpV3 = (a: V3, b: V3, t: number): V3 => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

export const POSES: Record<string, RigPose> = {
  // Slender Ling idle measured from 4.mp4 @1s, @85s, @197s: narrow stance, arms tucked close to hips, crisp ┘ └ feet!
  idle: {
    rootY: 0,
    bodyRot: [0, 0, 0],
    shoulder: [0, 0.89, 0],
    headTilt: [0, 0, 0],
    headScale: [1, 1, 1],
    lElbow: [-0.12, 0.72, 0.03],
    lWrist: [-0.08, 0.52, 0.05],
    rElbow: [0.12, 0.72, 0.03],
    rWrist: [0.08, 0.52, 0.05],
    lKnee: [-0.055, 0.29, 0.01],
    lAnkle: [-0.055, 0.015, 0.0],
    rKnee: [0.055, 0.29, 0.01],
    rAnkle: [0.055, 0.015, 0.0],
    lFootTip: [-0.115, 0, 0.095],
    rFootTip: [0.115, 0, 0.095],
  },
  // Signature morning stretch: arms reaching high overhead, chest lifted, head tilted back!
  wakeStretch: {
    rootY: 0.06,
    bodyRot: [-0.08, 0, 0],
    shoulder: [0, 1.08, -0.04],
    headTilt: [-0.24, 0, 0.06],
    headScale: [0.95, 1.06, 1.0],
    lElbow: [-0.34, 1.30, 0.04],
    lWrist: [-0.46, 1.62, 0.02],
    rElbow: [0.34, 1.30, 0.04],
    rWrist: [0.46, 1.62, 0.02],
    lKnee: [-0.13, 0.32, 0.0],
    lAnkle: [-0.14, 0.02, 0.0],
    rKnee: [0.13, 0.32, 0.0],
    rAnkle: [0.14, 0.02, 0.0],
  },
  // Expressive shrug ("chịu thôi / không biết nữa")
  shrug: {
    rootY: -0.02,
    bodyRot: [0, 0, 0.04],
    shoulder: [0, 1.02, 0],
    headTilt: [0.05, 0.08, -0.14],
    headScale: [1.04, 0.96, 1.0],
    lElbow: [-0.26, 0.88, 0.12],
    lWrist: [-0.42, 1.04, 0.24],
    rElbow: [0.26, 0.88, 0.12],
    rWrist: [0.42, 1.04, 0.24],
    lKnee: [-0.12, 0.30, 0.02],
    lAnkle: [-0.13, 0.02, 0.0],
    rKnee: [0.12, 0.30, 0.02],
    rAnkle: [0.13, 0.02, 0.0],
  },
  // Hand scratching cheek/head in thought
  thinkScratch: {
    rootY: 0,
    bodyRot: [0.03, 0.08, 0],
    shoulder: [0, 0.99, 0.02],
    headTilt: [-0.08, -0.14, 0.12],
    headScale: [1.0, 1.0, 1.0],
    lElbow: [-0.22, 0.82, 0.06],
    lWrist: [-0.12, 0.64, 0.12],
    rElbow: [0.32, 1.05, 0.14],
    rWrist: [0.28, 1.32, 0.20],
    lKnee: [-0.11, 0.30, 0.03],
    lAnkle: [-0.12, 0.02, 0.0],
    rKnee: [0.11, 0.30, 0.01],
    rAnkle: [0.12, 0.02, 0.0],
  },
  // Enthusiastic wave
  wave: {
    rootY: 0.02,
    bodyRot: [0, 0, -0.05],
    shoulder: [0, 1.02, 0],
    headTilt: [-0.04, 0.05, -0.08],
    headScale: [1.02, 0.98, 1.0],
    lElbow: [-0.20, 0.84, 0.04],
    lWrist: [-0.16, 0.62, 0.06],
    rElbow: [0.28, 1.08, 0.10],
    rWrist: [0.44, 1.42, 0.14],
    lKnee: [-0.11, 0.30, 0.02],
    lAnkle: [-0.12, 0.02, 0.0],
    rKnee: [0.11, 0.30, 0.02],
    rAnkle: [0.12, 0.02, 0.0],
  },
  // Exhausted / deflated slump
  slumpTired: {
    rootY: -0.09,
    bodyRot: [0.16, 0, 0],
    shoulder: [0, 0.88, 0.10],
    headTilt: [0.28, 0, -0.06],
    headScale: [1.06, 0.93, 1.0],
    lElbow: [-0.18, 0.68, 0.16],
    lWrist: [-0.15, 0.44, 0.22],
    rElbow: [0.18, 0.68, 0.16],
    rWrist: [0.15, 0.44, 0.22],
    lKnee: [-0.12, 0.26, 0.08],
    lAnkle: [-0.12, 0.02, 0.0],
    rKnee: [0.12, 0.26, 0.08],
    rAnkle: [0.12, 0.02, 0.0],
  },
  // Joyful leap with stretch!
  jumpJoy: {
    rootY: 0.34,
    bodyRot: [-0.06, 0, 0],
    shoulder: [0, 1.05, 0],
    headTilt: [-0.12, 0, 0.05],
    headScale: [0.94, 1.08, 1.0],
    lElbow: [-0.32, 1.24, 0.08],
    lWrist: [-0.46, 1.54, 0.10],
    rElbow: [0.32, 1.24, 0.08],
    rWrist: [0.46, 1.54, 0.10],
    lKnee: [-0.16, 0.38, 0.14],
    lAnkle: [-0.18, 0.12, -0.06],
    rKnee: [0.16, 0.38, 0.14],
    rAnkle: [0.18, 0.12, -0.06],
  },
  // Lying sideways on pillow holding phone above face (exact 00:10..00:16 of public/video/3.mp4!)
  liePhoneBed: {
    rootY: 0,
    bodyRot: [0, 0, -Math.PI * 0.48],
    shoulder: [0, 0.98, 0],
    headTilt: [0, 0, 0.08],
    headScale: [1.03, 0.97, 1.0],
    lElbow: [-0.26, 1.08, 0.14],
    lWrist: [-0.08, 1.18, 0.34],
    rElbow: [0.24, 1.06, 0.14],
    rWrist: [0.08, 1.18, 0.34],
    lKnee: [-0.10, 0.30, 0.12],
    lAnkle: [-0.12, 0.04, 0.02],
    rKnee: [0.10, 0.32, 0.08],
    rAnkle: [0.12, 0.04, -0.02],
  },
};

// ---- Reference-measured poses (STYLE_BIBLE §1) ----
/** Standing stiffly, elbows bent outwards, ✕ hands at hip level (ref 1.mp4 @2:00 "你以为自己在讨厌…") */
POSES.standElbowsOut = {
  rootY: 0, bodyRot: [0, 0, 0], shoulder: [0, 1.0, 0], headTilt: [0.04, 0, 0], headScale: [1, 1, 1],
  lElbow: [-0.24, 0.86, 0.02], lWrist: [-0.27, 0.6, 0.06], rElbow: [0.24, 0.86, 0.02], rWrist: [0.27, 0.6, 0.06],
  lKnee: [-0.08, 0.3, 0.0], lAnkle: [-0.09, 0.02, 0], rKnee: [0.08, 0.3, 0.0], rAnkle: [0.09, 0.02, 0],
};
/** Seated on a ledge/bed, knees as "Λ", both hands holding phone at chest (ref 2.mp4 @0:17, 3.mp4 @0:00) */
POSES.sitHoldPhone = {
  rootY: -0.12, bodyRot: [0.05, 0, 0], shoulder: [0, 0.98, 0.02], headTilt: [0.16, 0, 0], headScale: [1, 1, 1],
  lElbow: [-0.2, 0.74, 0.14], lWrist: [-0.05, 0.84, 0.3], rElbow: [0.2, 0.74, 0.14], rWrist: [0.05, 0.84, 0.3],
  lKnee: [-0.14, 0.52, 0.3], lAnkle: [-0.1, 0.06, 0.36], rKnee: [0.14, 0.52, 0.3], rAnkle: [0.1, 0.06, 0.36],
};
/** Seated on a bench, knees forward, hands resting on knees (ref 2.mp4 @2:14 left) */
POSES.sitBench = {
  rootY: -0.1, bodyRot: [0, 0, 0], shoulder: [0, 0.98, 0], headTilt: [0, 0, 0], headScale: [1, 1, 1],
  lElbow: [-0.22, 0.74, 0.1], lWrist: [-0.16, 0.56, 0.28], rElbow: [0.22, 0.74, 0.1], rWrist: [0.16, 0.56, 0.28],
  lKnee: [-0.14, 0.52, 0.34], lAnkle: [-0.15, 0.04, 0.38], rKnee: [0.14, 0.52, 0.34], rAnkle: [0.15, 0.04, 0.38],
};
/** Both hands cupping the cheeks / chin, swooning (ref 2.mp4 @0:11) */
POSES.handsCheeks = {
  rootY: 0, bodyRot: [0, 0, 0], shoulder: [0, 1.0, 0], headTilt: [-0.05, 0, 0.06], headScale: [1.03, 0.97, 1],
  lElbow: [-0.16, 0.86, 0.16], lWrist: [-0.13, 1.08, 0.24], rElbow: [0.16, 0.86, 0.16], rWrist: [0.13, 1.08, 0.24],
  lKnee: [-0.1, 0.3, 0.02], lAnkle: [-0.11, 0.02, 0], rKnee: [0.1, 0.3, 0.02], rAnkle: [0.11, 0.02, 0],
};
/** Friends: one arm around the buddy's shoulder (ref 1.mp4 @0:03) — use mirrored on the other character */
POSES.armAroundFriend = {
  rootY: 0, bodyRot: [0, 0, 0.03], shoulder: [0, 1.0, 0], headTilt: [0, 0, -0.08], headScale: [1, 1, 1],
  lElbow: [-0.2, 0.84, 0.04], lWrist: [-0.24, 0.62, 0.08], rElbow: [0.36, 0.98, 0.06], rWrist: [0.62, 1.04, 0.02],
  lKnee: [-0.1, 0.3, 0.02], lAnkle: [-0.11, 0.02, 0], rKnee: [0.1, 0.3, 0.02], rAnkle: [0.11, 0.02, 0],
};
/** Fists clenched up by the face in frustration (ref 1.mp4 @1:51) */
POSES.fistsUp = {
  rootY: 0, bodyRot: [0.06, 0, 0], shoulder: [0, 1.0, 0.02], headTilt: [0.08, 0, 0], headScale: [1.04, 0.96, 1],
  lElbow: [-0.3, 0.86, 0.12], lWrist: [-0.24, 1.08, 0.2], rElbow: [0.3, 0.86, 0.12], rWrist: [0.24, 1.08, 0.2],
  lKnee: [-0.12, 0.3, 0.02], lAnkle: [-0.14, 0.02, 0], rKnee: [0.12, 0.3, 0.02], rAnkle: [0.14, 0.02, 0],
};

// ---- Acting & everyday storytelling poses (Engine v2.1) ----
/** Seated at a dining/cafe/beer table, elbows resting forward */
POSES.sitTable = {
  rootY: -0.14, bodyRot: [0.06, 0, 0], shoulder: [0, 0.98, 0.04], headTilt: [0.02, 0, 0], headScale: [1, 1, 1],
  lElbow: [-0.24, 0.78, 0.22], lWrist: [-0.14, 0.78, 0.44], rElbow: [0.24, 0.78, 0.22], rWrist: [0.14, 0.78, 0.44],
  lKnee: [-0.15, 0.50, 0.34], lAnkle: [-0.15, 0.04, 0.38], rKnee: [0.15, 0.50, 0.34], rAnkle: [0.15, 0.04, 0.38],
};
/** Seated raising a glass in a cheerful toast */
POSES.raiseGlass = {
  rootY: -0.12, bodyRot: [0.02, 0, -0.04], shoulder: [0, 1.0, 0.04], headTilt: [-0.08, 0, -0.06], headScale: [1.02, 0.98, 1],
  lElbow: [-0.24, 0.78, 0.20], lWrist: [-0.14, 0.78, 0.42], rElbow: [0.28, 0.94, 0.28], rWrist: [0.18, 1.14, 0.52],
  lKnee: [-0.15, 0.50, 0.34], lAnkle: [-0.15, 0.04, 0.38], rKnee: [0.15, 0.50, 0.34], rAnkle: [0.15, 0.04, 0.38],
};
/** Seated slumped with head bowed looking down at glass or floor */
POSES.sitSlumpHandsDown = {
  rootY: -0.16, bodyRot: [0.16, 0, 0], shoulder: [0, 0.92, 0.10], headTilt: [0.30, 0, -0.04], headScale: [1.04, 0.95, 1],
  lElbow: [-0.22, 0.72, 0.16], lWrist: [-0.12, 0.58, 0.32], rElbow: [0.22, 0.72, 0.16], rWrist: [0.12, 0.58, 0.32],
  lKnee: [-0.15, 0.50, 0.34], lAnkle: [-0.15, 0.04, 0.38], rKnee: [0.15, 0.50, 0.34], rAnkle: [0.15, 0.04, 0.38],
};
/** Seated inside parked car gripping steering wheel, leaning forward tiredly */
POSES.sitCarSteer = {
  rootY: -0.14, bodyRot: [0.12, 0, 0], shoulder: [0, 0.95, 0.08], headTilt: [0.22, 0, 0.03], headScale: [1.03, 0.97, 1],
  lElbow: [-0.26, 0.84, 0.22], lWrist: [-0.18, 0.98, 0.48], rElbow: [0.26, 0.84, 0.22], rWrist: [0.18, 0.98, 0.48],
  lKnee: [-0.16, 0.48, 0.36], lAnkle: [-0.16, 0.08, 0.52], rKnee: [0.16, 0.48, 0.36], rAnkle: [0.16, 0.08, 0.52],
};
/** Seated gamer leaning toward monitor, hands on keyboard & mouse */
POSES.sitGamer = {
  rootY: -0.14, bodyRot: [0.14, 0, 0], shoulder: [0, 0.95, 0.08], headTilt: [-0.06, 0, 0], headScale: [1, 1, 1],
  lElbow: [-0.26, 0.78, 0.20], lWrist: [-0.18, 0.76, 0.44], rElbow: [0.26, 0.78, 0.20], rWrist: [0.22, 0.76, 0.44],
  lKnee: [-0.14, 0.50, 0.32], lAnkle: [-0.14, 0.04, 0.36], rKnee: [0.14, 0.50, 0.32], rAnkle: [0.14, 0.04, 0.36],
};
/** Reaching across to heartily pat a buddy on the back */
POSES.patBack = {
  rootY: 0, bodyRot: [0.05, 0.14, 0.06], shoulder: [0.04, 1.0, 0.02], headTilt: [-0.04, 0.16, -0.06], headScale: [1.03, 0.97, 1],
  lElbow: [-0.22, 0.84, 0.06], lWrist: [-0.26, 0.62, 0.10], rElbow: [0.36, 0.96, 0.14], rWrist: [0.64, 0.98, 0.18],
  lKnee: [-0.12, 0.30, 0.02], lAnkle: [-0.12, 0.02, 0], rKnee: [0.12, 0.30, 0.04], rAnkle: [0.13, 0.02, 0],
};
/** Energetic wrench/hammer raised high (about to "fix" buddy's problem) */
POSES.hammerRepairUp = {
  rootY: 0.03, bodyRot: [-0.08, -0.12, -0.06], shoulder: [0, 1.04, -0.02], headTilt: [-0.06, -0.08, -0.08], headScale: [0.96, 1.05, 1],
  lElbow: [-0.24, 0.84, 0.14], lWrist: [-0.16, 0.78, 0.34], rElbow: [0.32, 1.18, 0.08], rWrist: [0.26, 1.52, 0.12],
  lKnee: [-0.12, 0.30, 0.02], lAnkle: [-0.13, 0.02, 0], rKnee: [0.12, 0.30, 0.02], rAnkle: [0.13, 0.02, 0],
};
/** Energetic wrench/hammer swinging down onto workbench */
POSES.hammerRepairDown = {
  rootY: -0.04, bodyRot: [0.18, -0.06, 0.05], shoulder: [0, 0.94, 0.10], headTilt: [0.14, 0, 0.04], headScale: [1.06, 0.94, 1],
  lElbow: [-0.24, 0.78, 0.18], lWrist: [-0.14, 0.76, 0.36], rElbow: [0.26, 0.88, 0.24], rWrist: [0.10, 0.80, 0.50],
  lKnee: [-0.12, 0.28, 0.04], lAnkle: [-0.13, 0.02, 0], rKnee: [0.12, 0.28, 0.04], rAnkle: [0.13, 0.02, 0],
};
/** Holding a heavy stone/weight close to chest with both hands */
POSES.holdBoulder = {
  rootY: -0.04, bodyRot: [0.08, 0, 0], shoulder: [0, 0.96, 0.04], headTilt: [0.12, 0, 0], headScale: [1.02, 0.98, 1],
  lElbow: [-0.28, 0.82, 0.16], lWrist: [-0.14, 0.82, 0.36], rElbow: [0.28, 0.82, 0.16], rWrist: [0.14, 0.82, 0.36],
  lKnee: [-0.13, 0.29, 0.04], lAnkle: [-0.14, 0.02, 0], rKnee: [0.13, 0.29, 0.04], rAnkle: [0.14, 0.02, 0],
};
/** Seated pressing a cold drink can gently against cheek (emotional thaw) */
POSES.holdCanToCheek = {
  rootY: -0.10, bodyRot: [0.02, 0, 0.03], shoulder: [0, 0.98, 0.02], headTilt: [0.04, -0.06, 0.10], headScale: [1.01, 0.99, 1],
  lElbow: [-0.22, 0.74, 0.12], lWrist: [-0.16, 0.56, 0.28], rElbow: [0.28, 0.96, 0.18], rWrist: [0.22, 1.24, 0.28],
  lKnee: [-0.14, 0.52, 0.34], lAnkle: [-0.15, 0.04, 0.38], rKnee: [0.14, 0.52, 0.34], rAnkle: [0.15, 0.04, 0.38],
};
/** Standing leaning elbows/wrists onto a railing or window sill */
POSES.leanRailing = {
  rootY: -0.02, bodyRot: [0.14, 0, 0], shoulder: [0, 0.96, 0.08], headTilt: [0.08, 0, 0], headScale: [1, 1, 1],
  lElbow: [-0.24, 0.82, 0.22], lWrist: [-0.14, 0.86, 0.40], rElbow: [0.24, 0.82, 0.22], rWrist: [0.14, 0.86, 0.40],
  lKnee: [-0.11, 0.30, 0.03], lAnkle: [-0.12, 0.02, 0], rKnee: [0.11, 0.30, 0.03], rAnkle: [0.12, 0.02, 0],
};
/** Standing raising right hand to trigger hallway motion-sensor light */
POSES.waveSensor = {
  rootY: 0.02, bodyRot: [-0.04, 0, -0.03], shoulder: [0, 1.02, 0], headTilt: [-0.20, 0, -0.04], headScale: [0.98, 1.03, 1],
  lElbow: [-0.20, 0.84, 0.04], lWrist: [-0.22, 0.62, 0.08], rElbow: [0.24, 1.16, 0.10], rWrist: [0.28, 1.54, 0.14],
  lKnee: [-0.11, 0.30, 0.02], lAnkle: [-0.12, 0.02, 0], rKnee: [0.11, 0.30, 0.02], rAnkle: [0.12, 0.02, 0],
};

/** Add a brief squash-and-stretch head pop (impulse in 0..1) on sudden expression snaps */
export function addHeadPop(pose: RigPose, impulse: number, pitchOffset = 0): RigPose {
  const p = Math.max(0, Math.min(1, impulse));
  if (p < 0.001) return pose;
  return {
    ...pose,
    headScale: [pose.headScale[0] * (1 + 0.07 * p), pose.headScale[1] * (1 - 0.06 * p), pose.headScale[2]],
    headTilt: [pose.headTilt[0] + pitchOffset * p, pose.headTilt[1], pose.headTilt[2]],
  };
}

/** Add subtle living hand/head micro-acting so seated or standing characters never freeze */
export function addTalkGesture(pose: RigPose, t: number, amp = 1): RigPose {
  const g1 = Math.sin(t * 4.2) * 0.035 * amp;
  const g2 = Math.cos(t * 3.1) * 0.028 * amp;
  return {
    ...pose,
    headTilt: [pose.headTilt[0] + Math.sin(t * 2.6) * 0.03 * amp, pose.headTilt[1] + Math.sin(t * 1.9) * 0.04 * amp, pose.headTilt[2] + Math.cos(t * 2.1) * 0.03 * amp],
    rWrist: [pose.rWrist[0] + g2, pose.rWrist[1] + Math.abs(g1), pose.rWrist[2] + g1 * 0.6],
    lWrist: [pose.lWrist[0] - g2 * 0.5, pose.lWrist[1] + Math.abs(g2) * 0.6, pose.lWrist[2]],
  };
}

/** Mirror a RigPose left↔right cleanly (e.g. second friend putting arm around shoulder) */
export function mirrorPose(p: RigPose): RigPose {
  const m = (v: V3): V3 => [-v[0], v[1], v[2]];
  return {
    ...p,
    bodyRot: [p.bodyRot[0], -p.bodyRot[1], -p.bodyRot[2]],
    headTilt: [p.headTilt[0], -p.headTilt[1], -p.headTilt[2]],
    lElbow: m(p.rElbow), lWrist: m(p.rWrist), rElbow: m(p.lElbow), rWrist: m(p.lWrist),
    lKnee: m(p.rKnee), lAnkle: m(p.rAnkle), rKnee: m(p.lKnee), rAnkle: m(p.lAnkle),
    lFootTip: p.rFootTip ? m(p.rFootTip) : undefined,
    rFootTip: p.lFootTip ? m(p.lFootTip) : undefined,
  };
}

/** Cute wide-kneed M-squat (ref 4.mp4 @197.5s–200s sunset alley): elbows out, ✕ hands tucked between knees */
POSES.squatDown = {
  rootY: -0.22, bodyRot: [0.04, 0, 0], shoulder: [0, 0.88, 0], headTilt: [0.04, 0, 0], headScale: [1.03, 0.97, 1],
  lElbow: [-0.26, 0.68, 0.06], lWrist: [-0.06, 0.48, 0.14], rElbow: [0.26, 0.68, 0.06], rWrist: [0.06, 0.48, 0.14],
  lKnee: [-0.22, 0.56, 0.14], lAnkle: [-0.16, 0.235, 0.04], rKnee: [0.22, 0.56, 0.14], rAnkle: [0.16, 0.235, 0.04],
  lFootTip: [-0.13, 0, 0.08], rFootTip: [0.13, 0, 0.08],
};
/** Seated at a study desk with crisp V-bent forearms resting on desk surface (ref 4.mp4 @9s) */
POSES.sitStudyDesk = {
  rootY: -0.14, bodyRot: [0.06, 0, 0], shoulder: [0, 0.89, 0.02], headTilt: [0.04, -0.04, 0], headScale: [1, 1, 1],
  lElbow: [-0.14, 0.60, 0.16], lWrist: [-0.04, 0.78, 0.36], rElbow: [0.16, 0.60, 0.16], rWrist: [0.24, 0.78, 0.36],
  lKnee: [-0.12, 0.48, 0.32], lAnkle: [-0.12, 0.04, 0.36], rKnee: [0.12, 0.48, 0.32], rAnkle: [0.12, 0.04, 0.36],
  lFootTip: [-0.11, 0, 0.10], rFootTip: [0.11, 0, 0.10],
};
/** Holding a balloon/kite string out to one side with crisp L-bent arm (ref 4.mp4 @1s) */
POSES.holdStringRight = {
  rootY: 0, bodyRot: [0, 0, 0], shoulder: [0, 0.89, 0], headTilt: [-0.02, 0, 0.02], headScale: [1, 1, 1],
  lElbow: [-0.08, 0.68, 0.02], lWrist: [-0.06, 0.46, 0.04],
  rElbow: [0.26, 0.86, 0.04], rWrist: [0.34, 0.60, 0.08],
  lKnee: [-0.04, 0.29, 0.01], lAnkle: [-0.04, 0.015, 0], rKnee: [0.04, 0.29, 0.01], rAnkle: [0.04, 0.015, 0],
  lFootTip: [-0.11, 0, 0.09], rFootTip: [0.11, 0, 0.09],
};
/** Kid holding a red balloon string raised diagonally left (ref 4.mp4 @1s left) */
POSES.holdBalloonLeft = {
  rootY: 0, bodyRot: [0, 0, -0.04], shoulder: [0, 0.89, 0], headTilt: [-0.06, 0, -0.05], headScale: [1.02, 0.98, 1],
  lElbow: [-0.26, 0.84, 0.04], lWrist: [-0.42, 0.92, 0.06],
  rElbow: [0.10, 0.72, 0.02], rWrist: [0.08, 0.50, 0.04],
  lKnee: [-0.04, 0.29, 0.01], lAnkle: [-0.04, 0.015, 0], rKnee: [0.04, 0.29, 0.01], rAnkle: [0.04, 0.015, 0],
  lFootTip: [-0.11, 0, 0.09], rFootTip: [0.11, 0, 0.09],
};

/**
 * Natural Ling Walk Cycle rebuilt from frame-by-frame measurement of 4.mp4 @85s & @196s!
 * Features: crisp knee lift with outward-forward flare, trailing lifted ankle with drooping toe tip,
 * grounded flat stance foot, tucked slender arms with subtle counter-swing, and gentle body bounce.
 * `phase` in cycles (recommended speed: time * 1.15 for relaxed stroll, time * 1.55 for brisk walk).
 */
export function walkPose(phase: number): RigPose {
  const a = phase * Math.PI * 2;
  // Evaluate one leg at angle `th` (sin>0 = swing forward/lifted, sin<0 = planted push-back)
  const leg = (th: number, side: -1 | 1) => {
    const s = Math.sin(th);
    const lift = Math.max(0, Math.sin(th - 0.35)); // peaks during mid-swing passing
    // Knee flares slightly outward + bends crisply forward on lift (exact 4.mp4 @196s silhouette!)
    const kneeX = side * (0.055 + lift * 0.105);
    const kneeY = 0.29 + lift * 0.085;
    const kneeZ = s * 0.145 + lift * 0.095;
    // Ankle swings smoothly forward on contact, trails back on push-off, lifts cleanly off ground mid-swing
    const ankleX = side * (0.060 + lift * 0.035);
    const ankleY = 0.015 + Math.pow(lift, 1.35) * 0.115;
    const ankleZ = s * 0.22 - lift * 0.045;
    // L-foot stays FLAT on ground during stance, DROOPS gently at toe tip when lifted (natural ankle inertia!)
    const footTip: V3 = [
      side * (0.112 - lift * 0.018),
      lift > 0.05 ? -lift * 0.055 : 0,
      0.098 - lift * 0.025,
    ];
    return { knee: [kneeX, kneeY, kneeZ] as V3, ankle: [ankleX, ankleY, ankleZ] as V3, footTip };
  };

  const L = leg(a, -1);
  const R = leg(a + Math.PI, 1);
  // Subtle natural double-frequency vertical bounce (dips slightly on contact, rises on passing)
  const bounce = Math.abs(Math.sin(a)) * 0.026 - 0.010;
  const armS = Math.sin(a); // counter-phase to legs
  return {
    rootY: bounce,
    bodyRot: [0.03, 0, Math.sin(a) * 0.025],
    shoulder: [0, 0.89, 0.01],
    headTilt: [0.015, 0, -Math.sin(a) * 0.035],
    headScale: [1, 1, 1],
    // Tucked-in slender arms swinging gently near the hips (never splayed out awkwardly!)
    lElbow: [-0.115, 0.72, -armS * 0.055 + 0.01],
    lWrist: [-0.085, 0.51 + Math.max(0, -armS) * 0.03, -armS * 0.125 + 0.02],
    rElbow: [0.115, 0.72, armS * 0.055 + 0.01],
    rWrist: [0.085, 0.51 + Math.max(0, armS) * 0.03, armS * 0.125 + 0.02],
    lKnee: L.knee,
    lAnkle: L.ankle,
    rKnee: R.knee,
    rAnkle: R.ankle,
    lFootTip: L.footTip,
    rFootTip: R.footTip,
  };
}

export function lerpPose(a: RigPose, b: RigPose, t: number): RigPose {
  const c = Math.max(0, Math.min(1, t));
  return {
    rootY: a.rootY + (b.rootY - a.rootY) * c,
    bodyRot: lerpV3(a.bodyRot, b.bodyRot, c),
    shoulder: lerpV3(a.shoulder, b.shoulder, c),
    headTilt: lerpV3(a.headTilt, b.headTilt, c),
    headScale: lerpV3(a.headScale, b.headScale, c),
    lElbow: lerpV3(a.lElbow, b.lElbow, c),
    lWrist: lerpV3(a.lWrist, b.lWrist, c),
    rElbow: lerpV3(a.rElbow, b.rElbow, c),
    rWrist: lerpV3(a.rWrist, b.rWrist, c),
    lKnee: lerpV3(a.lKnee, b.lKnee, c),
    lAnkle: lerpV3(a.lAnkle, b.lAnkle, c),
    rKnee: lerpV3(a.rKnee, b.rKnee, c),
    rAnkle: lerpV3(a.rAnkle, b.rAnkle, c),
    lFootTip: lerpV3(a.lFootTip ?? DEFAULT_L_FOOT, b.lFootTip ?? DEFAULT_L_FOOT, c),
    rFootTip: lerpV3(a.rFootTip ?? DEFAULT_R_FOOT, b.rFootTip ?? DEFAULT_R_FOOT, c),
  };
}

/**
 * Evaluates a multi-keyframe pose timeline with smooth cubic easing between poses.
 */
export function samplePoseTimeline(
  keys: Array<{ at: number; pose: RigPose; snap?: number }>,
  t: number,
): RigPose {
  if (keys.length === 0) return POSES.idle;
  if (t <= keys[0].at) return keys[0].pose;
  if (t >= keys[keys.length - 1].at) return keys[keys.length - 1].pose;
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (t >= a.at && t <= b.at) {
      // Reference acting = hold, then a quick move (with overshoot-free ease-out) into the next pose
      const span = b.snap !== undefined ? Math.min(b.snap, b.at - a.at) : b.at - a.at;
      const startAt = b.at - span;
      if (t < startAt) return a.pose;
      const raw = (t - startAt) / Math.max(0.0001, span);
      const u = b.snap !== undefined ? 1 - Math.pow(1 - raw, 3) : raw * raw * (3 - 2 * raw);
      return lerpPose(a.pose, b.pose, u);
    }
  }
  return keys[keys.length - 1].pose;
}

// ============================================================================
// ENGINE v2.7 — DISTANCE-LOCKED LOCOMOTION & PERFECTIONISM ACTING POSES
// Permanently eliminates "đi mà đứng yên" (walking in place), foot sliding,
// and moonwalking (wrong rotY vs travel direction).
// ============================================================================

/** Standing before an easel/board/doorway with right hand raised halfway, hesitating to begin */
POSES.hesitateHand = {
  rootY: 0, bodyRot: [0.04, -0.05, 0], shoulder: [0, 0.94, 0.02], headTilt: [0.08, -0.06, 0.05], headScale: [1.01, 0.99, 1],
  lElbow: [-0.16, 0.72, 0.04], lWrist: [-0.12, 0.54, 0.08],
  rElbow: [0.22, 0.86, 0.18], rWrist: [0.16, 1.04, 0.36],
  lKnee: [-0.08, 0.29, 0.01], lAnkle: [-0.08, 0.015, 0], rKnee: [0.08, 0.29, 0.02], rAnkle: [0.08, 0.015, 0],
};

/** Confident fluid brush/pen stroke forward onto an easel or wall */
POSES.paintStroke = {
  rootY: 0.01, bodyRot: [0.06, 0.08, -0.03], shoulder: [0, 0.98, 0.04], headTilt: [-0.03, 0.06, -0.04], headScale: [1, 1, 1],
  lElbow: [-0.22, 0.78, 0.12], lWrist: [-0.16, 0.74, 0.28],
  rElbow: [0.26, 0.96, 0.24], rWrist: [0.18, 1.12, 0.50],
  lKnee: [-0.10, 0.30, 0.02], lAnkle: [-0.11, 0.015, 0], rKnee: [0.10, 0.30, 0.04], rAnkle: [0.11, 0.015, 0.03],
};

/** Seated behind a study desk with elbows propped on tabletop & both hands cupping cheeks (ZERO table clipping!) */
POSES.sitHandsCheeks = {
  rootY: -0.14, bodyRot: [0.08, 0, 0], shoulder: [0, 0.92, 0.04], headTilt: [0.06, 0, 0.05], headScale: [1.03, 0.97, 1],
  lElbow: [-0.18, 0.78, 0.34], lWrist: [-0.13, 1.06, 0.22],
  rElbow: [0.18, 0.78, 0.34], rWrist: [0.13, 1.06, 0.22],
  lKnee: [-0.12, 0.48, 0.32], lAnkle: [-0.12, 0.04, 0.36],
  rKnee: [0.12, 0.48, 0.32], rAnkle: [0.12, 0.04, 0.36],
  lFootTip: [-0.11, 0, 0.10], rFootTip: [0.11, 0, 0.10],
};

// -------------------- Engine v3.0 Expressive Psychological & Craft Poses --------------------
/** Curled up alone hugging knees to chest on floor/bed corner (vulnerability after taking off armor) */
POSES.sitCurlKnees = {
  rootY: -0.26, bodyRot: [0.22, 0, 0], shoulder: [0, 0.84, 0.06], headTilt: [0.26, 0, 0.04], headScale: [1.02, 0.98, 1],
  lElbow: [-0.18, 0.62, 0.18], lWrist: [0.04, 0.56, 0.32],
  rElbow: [0.18, 0.62, 0.18], rWrist: [-0.04, 0.56, 0.32],
  lKnee: [-0.10, 0.62, 0.26], lAnkle: [-0.10, 0.26, 0.20],
  rKnee: [0.10, 0.62, 0.26], rAnkle: [0.10, 0.26, 0.20],
  lFootTip: [-0.09, 0.24, 0.30], rFootTip: [0.09, 0.24, 0.30],
};

/** Seated leaning closely over a watchmaker/repair workbench with both wrists converged on delicate work */
POSES.sitRepairPrecision = {
  rootY: -0.14, bodyRot: [0.18, 0, 0], shoulder: [0, 0.90, 0.08], headTilt: [0.24, -0.04, 0.03], headScale: [1, 1, 1],
  lElbow: [-0.22, 0.74, 0.24], lWrist: [-0.06, 0.72, 0.38],
  rElbow: [0.22, 0.74, 0.24], rWrist: [0.06, 0.72, 0.38],
  lKnee: [-0.12, 0.48, 0.30], lAnkle: [-0.12, 0.04, 0.34],
  rKnee: [0.12, 0.48, 0.30], rAnkle: [0.12, 0.04, 0.34],
  lFootTip: [-0.11, 0, 0.10], rFootTip: [0.11, 0, 0.10],
};

/** Standing guarded with arms crossed tightly over chest & chin slightly tilted (defensive cynicism armor) */
POSES.standCrossArmsCold = {
  rootY: 0, bodyRot: [-0.04, 0.06, 0], shoulder: [0, 0.94, -0.01], headTilt: [-0.08, -0.08, -0.04], headScale: [1, 1, 1],
  lElbow: [-0.22, 0.70, 0.08], lWrist: [0.12, 0.72, 0.14],
  rElbow: [0.22, 0.70, 0.08], rWrist: [-0.12, 0.70, 0.15],
  lKnee: [-0.08, 0.29, 0], lAnkle: [-0.09, 0.015, 0],
  rKnee: [0.08, 0.29, 0.01], rAnkle: [0.10, 0.015, 0.02],
};

/** Standing reaching one hesitant trembling hand forward in mid-air toward someone departing */
POSES.standReachOutHesitant = {
  rootY: 0, bodyRot: [0.08, -0.04, 0], shoulder: [0, 0.92, 0.04], headTilt: [0.04, -0.05, 0.04], headScale: [1.01, 0.99, 1],
  lElbow: [-0.15, 0.66, -0.02], lWrist: [-0.12, 0.46, 0.02],
  rElbow: [0.18, 0.82, 0.22], rWrist: [0.10, 0.92, 0.46],
  lKnee: [-0.07, 0.29, 0], lAnkle: [-0.08, 0.015, -0.02],
  rKnee: [0.08, 0.29, 0.05], rAnkle: [0.08, 0.015, 0.08],
};

/** Seated on a low plastic stool / counter leaning gently over a steaming midnight noodle bowl */
POSES.sitEatNoodles = {
  rootY: -0.14, bodyRot: [0.14, 0, 0], shoulder: [0, 0.90, 0.06], headTilt: [0.16, 0.04, 0.02], headScale: [1, 1, 1],
  lElbow: [-0.20, 0.74, 0.22], lWrist: [-0.10, 0.72, 0.36],
  rElbow: [0.22, 0.78, 0.22], rWrist: [0.06, 0.86, 0.34],
  lKnee: [-0.13, 0.48, 0.32], lAnkle: [-0.12, 0.04, 0.36],
  rKnee: [0.13, 0.48, 0.32], rAnkle: [0.12, 0.04, 0.36],
  lFootTip: [-0.11, 0, 0.10], rFootTip: [0.11, 0, 0.10],
};

/** Kneeling beside an open suitcase on the floor quietly folding/packing belongings */
POSES.kneelPackSuitcase = {
  rootY: -0.34, bodyRot: [0.24, 0, 0], shoulder: [0, 0.86, 0.08], headTilt: [0.26, 0, 0.03], headScale: [1, 1, 1],
  lElbow: [-0.20, 0.64, 0.18], lWrist: [-0.08, 0.48, 0.34],
  rElbow: [0.20, 0.64, 0.18], rWrist: [0.08, 0.48, 0.34],
  lKnee: [-0.11, 0.36, 0.22], lAnkle: [-0.11, 0.36, -0.06],
  rKnee: [0.11, 0.36, 0.22], rAnkle: [0.11, 0.36, -0.06],
  lFootTip: [-0.10, 0.34, -0.14], rFootTip: [0.10, 0.34, -0.14],
};

/** Standing gripping a travel suitcase handle cleanly at the right side */
POSES.standHoldSuitcaseRight = {
  rootY: 0, bodyRot: [0, 0, -0.02], shoulder: [0, 0.93, 0], headTilt: [0.04, 0, 0.02], headScale: [1, 1, 1],
  lElbow: [-0.14, 0.68, 0.02], lWrist: [-0.12, 0.48, 0.04],
  rElbow: [0.22, 0.68, 0.02], rWrist: [0.24, 0.48, 0.04],
  lKnee: [-0.07, 0.29, 0.01], lAnkle: [-0.07, 0.015, 0],
  rKnee: [0.07, 0.29, 0.01], rAnkle: [0.07, 0.015, 0],
};

/** Seated slightly turned away with drooped shoulders (emotional detachment at a shared table/sofa) */
POSES.sitBackToBack = {
  rootY: -0.10, bodyRot: [0.10, 0.18, 0.04], shoulder: [0.02, 0.88, 0.02], headTilt: [0.18, 0.14, 0.05], headScale: [1, 1, 1],
  lElbow: [-0.16, 0.66, 0.14], lWrist: [-0.08, 0.56, 0.24],
  rElbow: [0.18, 0.64, 0.10], rWrist: [0.12, 0.54, 0.20],
  lKnee: [-0.11, 0.48, 0.32], lAnkle: [-0.11, 0.04, 0.36],
  rKnee: [0.12, 0.48, 0.30], rAnkle: [0.12, 0.04, 0.34],
  lFootTip: [-0.11, 0, 0.10], rFootTip: [0.11, 0, 0.10],
};

/**
 * Engine v3.0 Physical Hand-Prop Locking Templates (`CARRY_UPPER`).
 * Pass `upperBodyPose: CARRY_UPPER.xxx.arms` to `walkAlongPath` or `choreographPath`,
 * and wrap the 3D prop in `<CarriedProp state={loc} localPos={CARRY_UPPER.xxx.anchor}>`
 * so the character's hands STAY 100% LOCKED onto the object while walking, turning, and stopping!
 */
export interface UpperBodyCarrySpec {
  arms: Pick<RigPose, "lElbow" | "lWrist" | "rElbow" | "rWrist">;
  /** Exact local [x, y, z] prop origin matching the locked hands */
  anchor: V3;
}

export const CARRY_UPPER = {
  /** Carrying a medium cardboard box / archive crate / storage bin with BOTH hands in front */
  twoHandsBox: {
    arms: {
      lElbow: [-0.22, 0.72, 0.12] as V3,
      lWrist: [-0.17, 0.68, 0.30] as V3,
      rElbow: [0.22, 0.72, 0.12] as V3,
      rWrist: [0.17, 0.68, 0.30] as V3,
    },
    anchor: [0, 0.72, 0.32] as V3,
  },
  /** Carrying a serving tray / pair of bowls / tea tray level with BOTH hands */
  twoHandsTray: {
    arms: {
      lElbow: [-0.20, 0.72, 0.10] as V3,
      lWrist: [-0.15, 0.76, 0.28] as V3,
      rElbow: [0.20, 0.72, 0.10] as V3,
      rWrist: [0.15, 0.76, 0.28] as V3,
    },
    anchor: [0, 0.77, 0.30] as V3,
  },
  /** Gripping a suitcase / briefcase / toolbag handle at the right side while walking */
  rightHandSuitcase: {
    arms: {
      lElbow: [-0.14, 0.68, 0.02] as V3,
      lWrist: [-0.12, 0.48, 0.04] as V3,
      rElbow: [0.22, 0.68, 0.03] as V3,
      rWrist: [0.25, 0.48, 0.05] as V3,
    },
    anchor: [0.26, 0.28, 0.05] as V3,
  },
  /** Holding a glowing lantern / paper bag forward-right at waist/chest height */
  rightHandLantern: {
    arms: {
      lElbow: [-0.14, 0.68, 0.02] as V3,
      lWrist: [-0.11, 0.48, 0.04] as V3,
      rElbow: [0.22, 0.76, 0.12] as V3,
      rWrist: [0.24, 0.80, 0.28] as V3,
    },
    anchor: [0.24, 0.66, 0.30] as V3,
  },
  /** Holding an open DomeUmbrellaProp aloft in the right hand above head height */
  rightHandUmbrella: {
    arms: {
      lElbow: [-0.14, 0.68, 0.02] as V3,
      lWrist: [-0.11, 0.48, 0.04] as V3,
      rElbow: [0.26, 0.84, 0.10] as V3,
      rWrist: [0.34, 0.98, 0.15] as V3,
    },
    anchor: [0.34, 0.98, 0.15] as V3,
  },
  /** Holding a warm mug / paper cup / phone in the right hand near chest */
  rightHandMug: {
    arms: {
      lElbow: [-0.14, 0.68, 0.02] as V3,
      lWrist: [-0.11, 0.48, 0.04] as V3,
      rElbow: [0.20, 0.72, 0.12] as V3,
      rWrist: [0.14, 0.82, 0.24] as V3,
    },
    anchor: [0.14, 0.82, 0.26] as V3,
  },
  /** Hugging a precious keepsake / broken clock / photo frame / book tenderly against the chest */
  hugKeepsakeToChest: {
    arms: {
      lElbow: [-0.20, 0.70, 0.12] as V3,
      lWrist: [-0.06, 0.78, 0.20] as V3,
      rElbow: [0.20, 0.70, 0.12] as V3,
      rWrist: [0.06, 0.78, 0.20] as V3,
    },
    anchor: [0, 0.78, 0.21] as V3,
  },
} as const;

export function applyUpperBodyCarry(
  pose: RigPose,
  upper?: Partial<Pick<RigPose, "lElbow" | "lWrist" | "rElbow" | "rWrist">>,
): RigPose {
  if (!upper) return pose;
  return {
    ...pose,
    lElbow: upper.lElbow ?? pose.lElbow,
    lWrist: upper.lWrist ?? pose.lWrist,
    rElbow: upper.rElbow ?? pose.rElbow,
    rWrist: upper.rWrist ?? pose.rWrist,
  };
}

export const STRIDE_METERS_PER_CYCLE = 0.85;

export interface WalkAlongOptions {
  /** Normalized shot time [0..1] when walking begins (default 0) */
  walkStart?: number;
  /** Normalized shot time [0..1] when walking ends and character settles into stopPose (default 1) */
  walkEnd?: number;
  /** Pose before walkStart (default POSES.idle) */
  startPose?: RigPose;
  /** Pose after walkEnd or when distance is ~0 (default POSES.idle) */
  stopPose?: RigPose;
  /** Character scale so stride length scales proportionally (default 1) */
  scale?: number;
  /** Initial stride cycle offset [0..1] so multiple walkers aren't in lockstep */
  phaseOffset?: number;
  /** Blend window in normalized u when starting/stopping inside a shot (default 0.07) */
  blendWindow?: number;
  /** Optional world Y rotation to turn toward after stopping */
  faceTargetRotY?: number;
  /**
   * Engine v3.0 Upper-Body Carry Lock (e.g. `CARRY_UPPER.twoHandsBox.arms`):
   * Keeps arms & hands 100% locked onto a carried prop before, DURING, and after walking (ZERO swinging empty arms!).
   */
  upperBodyPose?: Partial<Pick<RigPose, "lElbow" | "lWrist" | "rElbow" | "rWrist">>;
}

export interface LocomotionState {
  pos: V3;
  rotY: number;
  pose: RigPose;
  moving: boolean;
  progress: number;
}

const smooth01 = (x: number) => {
  const c = Math.max(0, Math.min(1, x));
  return c * c * (3 - 2 * c);
};

/**
 * Physics-coupled point-to-point locomotion for hero & featured characters.
 * - `rotY` is computed directly as `Math.atan2(dx, dz)` (since local +Z is forward in OrganicStickman3D).
 * - Stride phase is driven strictly by `distanceTraveled / (0.85 * scale)`, NEVER raw `time * freq`.
 * - If `hypot(dx, dz) < 0.04` OR `u` is outside `[walkStart, walkEnd]`, automatically settles into `stopPose`
 *   so a character can NEVER walk in place ("đi mà đứng yên") or moonwalk!
 */
export function walkAlongPath(from: V3, to: V3, u: number, opts: WalkAlongOptions = {}): LocomotionState {
  const startPose = applyUpperBodyCarry(opts.startPose ?? POSES.idle, opts.upperBodyPose);
  const stopPose = applyUpperBodyCarry(opts.stopPose ?? POSES.idle, opts.upperBodyPose);
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const dz = to[2] - from[2];
  const horizDist = Math.hypot(dx, dz);

  // Hard guard: zero/negligible travel distance => stand still, NEVER pump legs in place!
  if (horizDist < 0.04) {
    return {
      pos: [from[0], from[1], from[2]],
      rotY: opts.faceTargetRotY ?? 0,
      pose: stopPose,
      moving: false,
      progress: 0,
    };
  }

  const wStart = Math.max(0, Math.min(0.98, opts.walkStart ?? 0));
  const wEnd = Math.max(wStart + 0.02, Math.min(1, opts.walkEnd ?? 1));
  const bw = Math.max(0.02, opts.blendWindow ?? 0.07);
  const travelHeading = Math.atan2(dx, dz);

  if (u <= wStart) {
    return {
      pos: [from[0], from[1], from[2]],
      rotY: travelHeading,
      pose: startPose,
      moving: false,
      progress: 0,
    };
  }

  const rawP = Math.max(0, Math.min(1, (u - wStart) / (wEnd - wStart)));
  // Keep constant velocity when walking through the whole cut; ease gently only on in-shot starts/stops
  let easedP = rawP;
  if (wStart > 0.001 && wEnd < 0.999) {
    easedP = smooth01(rawP);
  } else if (wStart > 0.001) {
    easedP = rawP * rawP * 0.28 + rawP * 0.72;
  } else if (wEnd < 0.999) {
    easedP = 1 - Math.pow(1 - rawP, 1.45);
  }

  const pos: V3 = [from[0] + dx * easedP, from[1] + dy * easedP, from[2] + dz * easedP];
  const strideLen = STRIDE_METERS_PER_CYCLE * Math.max(0.35, opts.scale ?? 1);
  const distTraveled = horizDist * easedP;
  const stepPose = applyUpperBodyCarry(
    walkPose((opts.phaseOffset ?? 0) + distTraveled / strideLen),
    opts.upperBodyPose,
  );

  if (u >= wEnd) {
    const settleT = smooth01((u - wEnd) / bw);
    const finalRot = opts.faceTargetRotY !== undefined
      ? travelHeading + (opts.faceTargetRotY - travelHeading) * settleT
      : travelHeading;
    return {
      pos: [to[0], to[1], to[2]],
      rotY: finalRot,
      pose: applyUpperBodyCarry(lerpPose(stepPose, stopPose, Math.max(0.85, settleT)), opts.upperBodyPose),
      moving: false,
      progress: 1,
    };
  }

  let weight = 1;
  if (wStart > 0.001 && u - wStart < bw) {
    weight = Math.min(weight, smooth01((u - wStart) / bw));
  }
  if (wEnd < 0.999 && wEnd - u < bw) {
    weight = Math.min(weight, smooth01((wEnd - u) / bw));
  }

  const baseRest = u - wStart < (wEnd - wStart) * 0.5 ? startPose : stopPose;
  return {
    pos,
    rotY: travelHeading,
    pose: applyUpperBodyCarry(weight >= 0.999 ? stepPose : lerpPose(baseRest, stepPose, weight), opts.upperBodyPose),
    moving: weight > 0.05,
    progress: easedP,
  };
}

export interface ChoreoKeyframe {
  at: number;
  pos: V3;
  rotY?: number;
  pose?: RigPose;
}

/**
 * Engine v3.0 Multi-Beat Character Choreography (`choreographPath`):
 * Chains arbitrary action phases in a single shot (e.g. walk along sidewalk -> climb steps onto train/porch ->
 * pause & turn -> lower smoothly onto a seat!), automatically driving distance-locked stride legs whenever
 * horizontal travel >= 0.06m and smoothly interpolating poses/rotations when turning or sitting down.
 */
export function choreographPath(
  stages: ChoreoKeyframe[],
  u: number,
  opts: {
    upperBodyPose?: Partial<Pick<RigPose, "lElbow" | "lWrist" | "rElbow" | "rWrist">>;
    scale?: number;
    phaseOffset?: number;
  } = {},
): LocomotionState {
  if (stages.length === 0) {
    return { pos: [0, 0, 0], rotY: 0, pose: applyUpperBodyCarry(POSES.idle, opts.upperBodyPose), moving: false, progress: 0 };
  }
  if (stages.length === 1 || u <= stages[0].at) {
    const s0 = stages[0];
    const nextHeading = stages.length > 1 && Math.hypot(stages[1].pos[0] - s0.pos[0], stages[1].pos[2] - s0.pos[2]) >= 0.06
      ? Math.atan2(stages[1].pos[0] - s0.pos[0], stages[1].pos[2] - s0.pos[2])
      : 0;
    return {
      pos: [...s0.pos] as V3,
      rotY: s0.rotY ?? nextHeading,
      pose: applyUpperBodyCarry(s0.pose ?? POSES.idle, opts.upperBodyPose),
      moving: false,
      progress: 0,
    };
  }

  let accDist = 0;
  const strideLen = STRIDE_METERS_PER_CYCLE * Math.max(0.35, opts.scale ?? 1);
  let lastHeading = stages[0].rotY ?? 0;

  for (let i = 0; i < stages.length - 1; i++) {
    const a = stages[i];
    const b = stages[i + 1];
    const dx = b.pos[0] - a.pos[0];
    const dy = b.pos[1] - a.pos[1];
    const dz = b.pos[2] - a.pos[2];
    const segDist = Math.hypot(dx, dz);
    const isWalkSeg = segDist >= 0.06;
    if (isWalkSeg) lastHeading = Math.atan2(dx, dz);

    if (u <= b.at || i === stages.length - 2) {
      const span = Math.max(0.0001, b.at - a.at);
      const raw = Math.max(0, Math.min(1, (u - a.at) / span));
      const e = smooth01(raw);
      const pos: V3 = [a.pos[0] + dx * e, a.pos[1] + dy * e, a.pos[2] + dz * e];
      if (isWalkSeg && u < b.at) {
        const curDist = accDist + segDist * e;
        const step = applyUpperBodyCarry(walkPose((opts.phaseOffset ?? 0) + curDist / strideLen), opts.upperBodyPose);
        const startP = applyUpperBodyCarry(a.pose ?? POSES.idle, opts.upperBodyPose);
        const endP = applyUpperBodyCarry(b.pose ?? POSES.idle, opts.upperBodyPose);
        const edgeBlend = Math.min(1, Math.min(raw, 1 - raw) / 0.14);
        const baseP = raw < 0.5 ? startP : endP;
        const rotA = a.rotY ?? lastHeading;
        const rotB = b.rotY ?? lastHeading;
        const curRot = raw < 0.15
          ? rotA + (lastHeading - rotA) * smooth01(raw / 0.15)
          : raw > 0.85 && b.rotY !== undefined
            ? lastHeading + (rotB - lastHeading) * smooth01((raw - 0.85) / 0.15)
            : lastHeading;
        return {
          pos,
          rotY: curRot,
          pose: edgeBlend >= 0.999 ? step : lerpPose(baseP, step, edgeBlend),
          moving: edgeBlend > 0.1,
          progress: e,
        };
      }
      // Pure transition / turn / sit-down segment (minimal horizontal travel)
      const poseA = applyUpperBodyCarry(a.pose ?? POSES.idle, opts.upperBodyPose);
      const poseB = applyUpperBodyCarry(b.pose ?? poseA, opts.upperBodyPose);
      const rotA = a.rotY ?? lastHeading;
      const rotB = b.rotY ?? rotA;
      return {
        pos,
        rotY: rotA + (rotB - rotA) * e,
        pose: lerpPose(poseA, poseB, e),
        moving: false,
        progress: e,
      };
    }
    accDist += segDist;
  }

  const last = stages[stages.length - 1];
  return {
    pos: [...last.pos] as V3,
    rotY: last.rotY ?? lastHeading,
    pose: applyUpperBodyCarry(last.pose ?? POSES.idle, opts.upperBodyPose),
    moving: false,
    progress: 1,
  };
}

/**
 * Continuous off-screen-wrapping lane locomotion for crowd pedestrians.
 * Always pass `laneStart` and `laneEnd` well outside camera frustum / deep in fog (span >= 24m)
 * so wraparound never pops on screen, and stride cycles match exact ground speed!
 */
export function crowdLaneState(
  laneStart: V3,
  laneEnd: V3,
  speed: number,
  time: number,
  seed: number,
  scale = 1,
): { pos: V3; rotY: number; pose: RigPose } {
  const dx = laneEnd[0] - laneStart[0];
  const dy = laneEnd[1] - laneStart[1];
  const dz = laneEnd[2] - laneStart[2];
  const span = Math.hypot(dx, dz);
  if (span < 0.1 || speed <= 0.02) {
    return { pos: [laneStart[0], laneStart[1], laneStart[2]], rotY: 0, pose: POSES.idle };
  }
  const h = (n: number) => {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  const offset0 = h(seed * 1.73) * span;
  const totalDist = offset0 + Math.max(0, time) * speed;
  const wrapped = ((totalDist % span) + span) % span;
  const frac = wrapped / span;
  const strideLen = STRIDE_METERS_PER_CYCLE * Math.max(0.35, scale);
  return {
    pos: [laneStart[0] + dx * frac, laneStart[1] + dy * frac, laneStart[2] + dz * frac],
    rotY: Math.atan2(dx, dz),
    pose: walkPose(h(seed * 5.17) + totalDist / strideLen),
  };
}

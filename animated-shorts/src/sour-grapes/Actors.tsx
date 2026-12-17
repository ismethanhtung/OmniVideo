import React from 'react';
import {type V3} from '../engine/Stage';
import {CarriedProp} from '../engine/ling/decor3d';
import {OrganicStickman3D} from '../engine/ling/OrganicStickman3D';
import {CARRY_UPPER, POSES, choreographPath, samplePoseTimeline, type RigPose} from '../engine/ling/poseRig';
import {Cyl} from '../engine/kit';
import {Envelope} from './Ceramic';
import {FACES,sampleFaceTimeline} from '../engine/ling/faceRig';

const carrier = CARRY_UPPER.hugKeepsakeToChest;
const youthFace = [
  {at:0,face:FACES.calm}, {at:.30,face:FACES.tenderVulnerability,snap:.14},
  {at:.69,face:FACES.warmSmile,snap:.18},
];
const refusedFace = [
  {at:0,face:FACES.tenderVulnerability}, {at:.28,face:FACES.quietRegret,snap:.16},
  {at:.63,face:FACES.holdingBackTears,snap:.12}, {at:.86,face:FACES.coldDismissive,snap:.10},
];
const grownFace = [
  {at:0,face:FACES.calm}, {at:.28,face:FACES.wistfulNostalgia,snap:.12},
  {at:.65,face:FACES.quietRegret,snap:.16},
];
const faceAtWheel = [
  {at:0,face:FACES.tenderVulnerability}, {at:.35,face:FACES.awkwardSweat,snap:.15},
  {at:.68,face:FACES.warmSmile,snap:.19},
];

const faceAtEnding = [
  {at:0,face:{...FACES.wistfulNostalgia,mouthOpen:0}},
  {at:.49,face:{...FACES.warmSmile,mouthOpen:0,mouthSmile:.56,blush:.18},snap:.27},
  {at:.83,face:{...FACES.calm,mouthSmile:.54},snap:.19},
];

const adultSeat: V3 = [-.75,.12,.45];
const childSeat: V3 = [.48,.075,.59];
const rested: RigPose = {
  ...POSES.sitBench, rootY:-.12,
  shoulder:[0,.89,.027],
  rWrist:[.19,.55,.179], lWrist:[-.19,.53,.205],
  headTilt:[0,.04,0],
};
const touchClay: RigPose = {
  ...rested, shoulder:[0,.895,.044],
  lElbow:[-.22,.74,.40], lWrist:[-.074,.872,.664],
  rElbow:[.226,.74,.32], rWrist:[.08,.853,.54],
  headTilt:[.13,-.12,-.045],
};
const cartTurn: RigPose = {
  ...POSES.idle, rElbow:[.22,.76,.19], rWrist:[.31,.742,.29],
  headTilt:[-.06,-.065,0],
};
const curious: RigPose = {
  ...POSES.idle, lElbow:[-.24,.7,.15], lWrist:[-.29,.825,.29],
  headTilt:[-.12,.13,-.065],
};
const childAtWheel: RigPose = {
  ...rested, rootY:-.065, headTilt:[.10,.25,.1],
  lWrist:[-.098,.735,.37], rWrist:[.267,.76,.42],
};

export function Stool({pos}: {pos: V3}) {
  return <group position={pos}>
    <Cyl r={.238} h={.055} pos={[0,.375,0]} color="#83685A"/>
    <Cyl r={.047} r2={.072} h={.345} pos={[0,.181,0]} color="#6B5C54"/>
    <Cyl r={.147} h={.035} pos={[0,.028,0]} color="#79695E"/>
  </group>;
}
export function TwoStools() {
  return <>
    <Stool pos={[adultSeat[0],0,adultSeat[2]+.10]} />
    <group position={[childSeat[0],0,childSeat[2]+.09]} scale={[.86,.75,.86]}><Stool pos={[0,0,0]}/></group>
  </>;
}

export function YoungWalk({u,time}: {u:number;time:number}) {
  const loc = choreographPath([
    {at:0,pos:[-3.21,.01,1.42],rotY:1.66},
    {at:.45,pos:[-1.56,.01,1.15],rotY:1.65},
    {at:.68,pos:[-.83,.01,.77],rotY:2.18},
    {at:.81,pos:[-.83,.01,.77],rotY:2.79,pose:{...POSES.idle,headTilt:[-.06,-.26,.02]}},
  ],u,{upperBodyPose:carrier.arms});
  return <>
    <OrganicStickman3D {...loc} face={sampleFaceTimeline(youthFace,u)} time={time}
      hair="tuft" headColor="#EEE3D0" blinkSeed={16401}/>
    <CarriedProp state={loc} localPos={carrier.anchor}><Envelope /></CarriedProp>
  </>;
}

export function Refused({u,time}: {u:number;time:number}) {
  const loc = choreographPath([
    {at:0,pos:[-.58,.007,-3.75],rotY:.23,pose:POSES.idle},
    {at:.25,pos:[-.57,.007,-3.73],rotY:.15,pose:{...POSES.idle,headTilt:[.22,0,-.05]}},
    {at:.61,pos:[-.57,.007,-3.73],rotY:.075,pose:{...POSES.idle,headTilt:[.05,.21,.08]}},
    {at:.83,pos:[-.57,.007,-3.73],rotY:-.57,pose:POSES.idle},
    {at:1,pos:[-.91,.007,-3.36],rotY:-.68,pose:POSES.idle},
  ],u,{upperBodyPose:carrier.arms});
  return <>
    <OrganicStickman3D {...loc} face={sampleFaceTimeline(refusedFace,u)} time={time}
      hair="tuft" headColor="#EEE3D0" blinkSeed={16402}/>
    <CarriedProp state={loc} localPos={carrier.anchor}><Envelope open /></CarriedProp>
  </>;
}

export function FatherAndChild({u,time}: {u:number;time:number}) {
  const parent = choreographPath([
    {at:0,pos:[-.83,.01,.77],rotY:2.79},
    {at:.25,pos:[-.83,.01,.77],rotY:1.25,pose:POSES.idle},
    {at:.51,pos:[-.83,.01,.77],rotY:.48,pose:curious},
    {at:.87,pos:[-.83,.01,.77],rotY:.74,pose:POSES.idle},
  ],u);
  const child = choreographPath([
    {at:0,pos:[1.09,.01,1.40],rotY:-1.9,pose:POSES.idle},
    {at:.31,pos:[.45,.01,1.13],rotY:-1.91,pose:POSES.idle},
    {at:.51,pos:[.19,.01,1.08],rotY:-1.68,pose:curious},
    {at:.84,pos:[.19,.01,1.08],rotY:-1.68,pose:POSES.idle},
  ],u,{scale:.73});
  return <>
    <OrganicStickman3D {...parent} hair="stubble" hasGlasses headColor="#EEE0CC" blinkSeed={16403}
      face={sampleFaceTimeline(grownFace,u)} time={time} />
    <OrganicStickman3D {...child} hair="tuft" ponytail scale={.73} headColor="#F0E9D5" blinkSeed={16404}
      face={sampleFaceTimeline([{at:0,face:FACES.calm},{at:.54,face:FACES.tenderVulnerability,snap:.13}],u)} time={time} />
  </>;
}

export function ApproachWheel({u,time}: {u:number;time:number}) {
  const parent = choreographPath([
    {at:0,pos:[-2.5,.012,1.92],rotY:2.23},
    {at:.32,pos:[-1.5,.012,1.45],rotY:2.12},
    {at:.53,pos:[-.86,.012,.84],rotY:2.45,pose:POSES.idle},
    {at:.71,pos:[-.84,.012,.60],rotY:2.23,pose:cartTurn},
    {at:.94,pos:adultSeat,rotY:2.31,pose:rested},
  ],u);
  const child = choreographPath([
    {at:0,pos:[-1.04,.01,2.04],rotY:2.38},
    {at:.26,pos:[.06,.01,1.24],rotY:2.22},
    {at:.47,pos:[.49,.013,.79],rotY:-2.12,pose:curious},
    {at:.63,pos:childSeat,rotY:-2.17,pose:childAtWheel},
  ],u,{scale:.73});
  return <>
    <OrganicStickman3D {...parent} hair="stubble" hasGlasses headColor="#EEE0CC" blinkSeed={16405}
      face={sampleFaceTimeline(grownFace,u)} time={time} />
    <OrganicStickman3D {...child} hair="tuft" ponytail scale={.73} headColor="#F0E9D5" blinkSeed={16406}
      face={sampleFaceTimeline(youthFace,u)} time={time} />
  </>;
}

export function AtWheel({u,time,ending,reaction}: {u:number;time:number;ending:boolean;reaction?:number}) {
  const parentPose = samplePoseTimeline(ending ? [
    {at:0,pose:touchClay}, {at:.38,pose:{...rested,headTilt:[-.035,-.4,-.07]},snap:.21},
    {at:.70,pose:{...touchClay,lWrist:[-.081,.864,.659],headTilt:[.065,-.18,0]},snap:.24},
  ] : [
    {at:0,pose:rested}, {at:.29,pose:{...touchClay,lWrist:[-.075,.914,.626]},snap:.25},
    {at:.48,pose:touchClay,snap:.14}, {at:.77,pose:{...touchClay,headTilt:[.07,-.22,0]},snap:.19},
  ],u);
  const daughterPose = samplePoseTimeline([
    {at:0,pose:childAtWheel}, {at:.36,pose:{...childAtWheel,headTilt:[.04,-.25,-.01]},snap:.24},
    {at:.73,pose:{...childAtWheel,headTilt:[-.09,-.18,.05]},snap:.19},
  ],u);
  return <>
    <OrganicStickman3D pos={adultSeat} rotY={2.31} pose={parentPose} hair="stubble" hasGlasses
      headColor="#EEE0CC" blinkSeed={16407} face={sampleFaceTimeline(ending ? faceAtEnding : faceAtWheel,u)} time={time} />
    <OrganicStickman3D pos={childSeat} rotY={-2.17} pose={daughterPose} hair="tuft" ponytail scale={.73}
      headColor="#F0E9D5" blinkSeed={16408} face={sampleFaceTimeline(reaction===undefined ? youthFace : [
        {at:0,face:FACES.startledRecognition},
        {at:.36,face:FACES.tenderVulnerability,snap:.17},
        {at:.73,face:FACES.warmSmile,snap:.2},
      ],reaction??u)} time={time} />
  </>;
}

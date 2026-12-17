import React from "react";
import {DoubleSide} from "three";
import {Box,Cyl} from "../engine/kit";
import {LAYER_FX,type Look,type CamKeys,type V3} from "../engine/Stage";
import {lonelyNightRoomLook, nostalgicDuskLook, rainyDuskStreetLook} from "../engine/ling/moods";
import {StreetLampProp, PainterlyTree, UrbanApartmentFacade, SurrealMirrorWaterFloor} from "../engine/ling/decor3d";
import {choreographPath,POSES,type RigPose} from "../engine/ling/poseRig";
import {OrganicStickman3D} from "../engine/ling/OrganicStickman3D";
import {FACES,sampleFaceTimeline} from "../engine/ling/faceRig";
import {Pot} from "./Ceramic";

type Clock = {u:number;time:number};
const row = (n:number)=>Array.from({length:n},(_,i)=>i);
const ease=(t:number)=>{
  const a=Math.min(1,Math.max(0,t));
  return a*a*(3-2*a);
};
const wood="#925D43";
const edge="#4D3935";
const brass="#C09658";
const cream="#F2DBA8";
const jade="#558A81";
const midnight="#29394E";
const clay="#B95034";
const dye=[jade,clay,brass,midnight,cream];
const kitchen:Look={
  ...lonelyNightRoomLook,
  fog:"#69575B",
  fogNear:4,
  fogFar:13,
  sun:{pos:[-4,5,2],color:"#FFCF99",intensity:1.25,shadow:8},
  hemi:{sky:"#BACADD",ground:"#735555",intensity:.76},
  aperture:.36,
  ambient:.16,
  exposure:1.03,
  bloom:.34,
};
const island:Look={
  ...rainyDuskStreetLook,
  fog:"#556784",
  fogNear:4,
  fogFar:22,
  sun:{pos:[-3,6,-5],color:"#FFDDB7",intensity:1.62,shadow:14},
  hemi:{sky:"#BECAE5",ground:"#566688",intensity:.85},
  ambient:.15,
  aperture:.24,
  bloom:.55,
};
export const looks:Look[]=[
  kitchen,
  {...kitchen,aperture:.22},
  {...kitchen,aperture:.41},
  island,
  {
    ...nostalgicDuskLook,
    fog:"#DCA679",
    fogNear:5,
    fogFar:24,
    sun:{pos:[-5,3,-4],color:"#FFD185",intensity:2.21,shadow:16},
    hemi:{sky:"#FFDEC0",ground:"#726458",intensity:.84},
    ambient:.16,
  },
];
export const focus=[1.67,1.17,1.92,3.3,4.1];
export const cameras:CamKeys[]=[
  {waypoints:[
    {at:0,pos:[1.37,1.22,1.44],look:[.14,.84,.37],fov:34},
    {at:.45,pos:[.74,1.46,1.58],look:[0,.85,.39],fov:30},
    {at:1,pos:[.54,1.29,1.79],look:[0,1.12,.08],fov:36},
  ],sway:.011},
  {waypoints:[
    {at:0,pos:[-.44,1.31,.07],look:[0,.49,.35],fov:34},
    {at:.58,pos:[-.37,1.34,.72],look:[0,.49,.34],fov:29},
    {at:1,pos:[-.6,.98,1.28],look:[0,.67,.16],fov:35},
  ],sway:.005},
  {waypoints:[
    {at:0,pos:[-.67,.94,1.38],look:[.45,.9,-.16],fov:43},
    {at:.26,pos:[-.63,1.15,1.52],look:[.15,.68,.27],fov:42},
    {at:.49,pos:[-.47,1.18,1.6],look:[.55,1.02,-.18],fov:39},
    {at:1,pos:[-.23,1.13,.89],look:[.72,1.18,-.31],fov:34},
  ],sway:.013},
  {waypoints:[
    {at:0,pos:[-1.37,.49,2.14],look:[-.32,.24,-.18],fov:34},
    {at:.41,pos:[-.28,.8,2.72],look:[.03,.34,-.48],fov:39},
    {at:1,pos:[1.42,3.67,4.91],look:[0,.22,-2.15],fov:47},
  ],sway:.03},
  {waypoints:[
    {at:0,pos:[-2.43,2.46,4.42],look:[-3.11,.82,0],fov:42},
    {at:.48,pos:[-.18,1.17,3.63],look:[-.67,.89,0],fov:36},
    {at:1,pos:[3.54,1.05,2.45],look:[1.53,.94,0],fov:39},
  ],sway:.035},
];

function Pantry({time}:{time:number}){
  return <>
    <Box size={[12,.16,11]} pos={[0,-.08,0]} color={edge}/>
    <Box size={[11,5,.17]} pos={[0,2.45,-2.76]} color="#7B7C70"/>
    <Box size={[11,.2,.09]} pos={[0,.11,-2.63]} color={wood}/>
    {row(9).map(k=>
      <Box
        key={k}
        size={[.021,3,.031]}
        pos={[k-4,1.5,-2.66]}
        color="#625E52"/>
    )}
    <group position={[-1.21,1.67,-2.49]}>
      <Box size={[1.62,1.87,.11]} color={edge}/>
      <Box
        size={[1.51,1.75,.08]}
        pos={[0,0,.08]}
        color={midnight}
        emissive="#385274"
        emissiveIntensity={.41}/>
      {row(8).map(k=>
        <group key={k} position={[-.66+k*.186,-.86,.13]}>
          <Box
            size={[.18,.44+.35*Math.sin(k),.017]}
            pos={[0,.11,0]}
            color="#252E3D"/>
          <Box
            size={[.041,.057,.018]}
            pos={[.03,.12+.12*Math.sin(k),.013]}
            color={cream}
            emissive={brass}/>
        </group>
      )}
      <Box size={[.04,1.81,.1]} pos={[0,0,.16]} color={wood}/>
      <Box size={[1.58,.04,.1]} pos={[0,.31,.16]} color={wood}/>
      <Box size={[1.85,.08,.34]} pos={[0,-.94,.12]} color={wood}/>
      {[-1,1].map(sign=>
        <group
          key={sign}
          position={[sign*.7,1,.23]}
          rotation={[0,0,.04*Math.sin(time)+.05*sign]}>
          {row(4).map(k=>
            <Box
              key={k}
              size={[.081,2,.05]}
              pos={[(k-1.5)*.064,-1,k%2*.038]}
              color={k%2?"#9A6253":"#A96C57"}/>
          )}
        </group>
      )}
    </group>
    {[.76,1.41,2.02].map((y,i)=>
      <group key={y} position={[1.35,y,-2.42]}>
        <Box size={[2.62,.075,.44]} color={wood}/>
        <Box size={[2.65,.025,.03]} pos={[0,0,.22]} color={brass}/>
        {[-1,1].map(x=>
          <Box
            key={x}
            size={[.05,.39,.06]}
            pos={[x,-.16,0]}
            rot={[-.84,0,0]}
            color={edge}/>
        )}
        {row(7).map(k=>
          <group key={k} position={[(k-3)*.358,.038,.01]}>
            {k%3===i?
              <Pot
                pos={[0,0,0]}
                radius={.14}
                height={.15}
                glaze={dye[(k+i)%5]}/>:
              <>
                <Cyl
                  r={.084}
                  h={.26}
                  pos={[0,.13,0]}
                  color={dye[(i+k)%5]}/>
                <Cyl
                  r={.087}
                  h={.04}
                  pos={[0,.28,0]}
                  color={edge}/>
                <Cyl
                  r={.085}
                  h={.087}
                  pos={[0,.14,0]}
                  color="#DCC49A"/>
                <Box
                  size={[.06,.012,.004]}
                  pos={[0,.146,.086]}
                  color={edge}/>
              </>
            }
          </group>
        )}
      </group>
    )}
    <group position={[-.87,2.04,.42]}>
      <Cyl r={.009} h={1.74} pos={[0,.94,0]} color={edge}/>
      <Cyl r={.26} r2={.08} h={.17} color={jade}/>
      <Cyl
        r={.25}
        h={.02}
        pos={[0,-.091,0]}
        color={cream}
        emissive={cream}
        emissiveIntensity={.83}/>
      <pointLight
        position={[0,-.18,0]}
        color="#FFD294"
        intensity={1.17}
        distance={3.8}/>
    </group>
  </>;
}

function Dishes({time,u}:Clock){
  const pause=ease((u-.54)/.21);
  const scrub=.063*Math.sin(time*5)*(1-pause);
  const pose:RigPose={
    ...POSES.idle,
    headTilt:[.34-.28*pause,.47*pause,-.05],
    lElbow:[-.23,.67,.17],
    rElbow:[.21,.66,.18],
    lWrist:[-.143,.855,.35],
    rWrist:[scrub,.882,.34],
  };
  return <>
    <Pantry time={time}/>
    <OrganicStickman3D
      pos={[0,0,0]}
      pose={pose}
      hair="stubble" hasGlasses
      headColor="#EEE0CC"
      time={time}
      face={sampleFaceTimeline([
        {at:0,face:FACES.calm},
        {at:.42,face:FACES.wistfulNostalgia,snap:.18},
        {at:.75,face:FACES.startledRecognition,snap:.12},
      ],u)}/>
    <Box size={[3,.59,.56]} pos={[0,.3,.44]} color="#506264"/>
    {[-1,1].map(sign=>
      <group key={sign} position={[sign*.945,.68,.45]}>
        <Box size={[1.12,.12,.64]} color="#AD9680"/>
        <Box
          size={[1.1,.018,.64]}
          pos={[0,.06,0]}
          color="#D3B68E"/>
      </group>
    )}
    <Box size={[.78,.05,.65]} pos={[0,.602,.45]} color={midnight}/>
    {[-1,1].map(s=>
      <Box
        key={s}
        size={[.79,.12,.055]}
        pos={[0,.681,.45+s*.296]}
        color="#849597"/>
    )}
    <Cyl r={.022} h={.43} pos={[-.431,.94,.39]} color={brass}/>
    <Cyl
      r={.021}
      h={.414}
      pos={[-.234,1.147,.39]}
      rot={[0,0,Math.PI/2]}
      color={brass}/>
    <Cyl r={.027} h={.07} pos={[-.032,1.126,.39]} color="#6C5751"/>
    <Cyl
      r={.012}
      h={.237}
      pos={[-.032,.974,.39]}
      color="#99C7DE"
      emissive="#88C1D5"
      emissiveIntensity={.29}/>
    <Pot
      pos={[0,.764,.346]}
      radius={.161}
      height={.15}
      glaze="#D6C5AA"/>
    <Box
      size={[.076,.034,.068]}
      pos={[scrub,.858,.34]}
      color={brass}/>
    {row(13).map(k=>{
      const a=(time*2.88+k*.187)%1;
      return <mesh key={k} position={[-.032+a*.114*Math.sin(k*8),.862+.27*a*(1-a),.39+a*.088*Math.cos(k*5)]}>
        <sphereGeometry args={[.006,6,5]}/>
        <meshBasicMaterial color="#D9EEF0"/>
      </mesh>
    })}
    {row(3).map(k=>
      <Pot
        key={k}
        pos={[.642,.75+.046*k,.474]}
        radius={.17}
        height={.158}
        glaze={k===2?jade:cream}/>
    )}
    <Pot
      pos={[-.64,.75,.35]}
      radius={.081}
      type="bottle"
      height={.22}
      glaze={jade}/>
  </>;
}

function drawing(t:number):V3{
  const a=t*Math.PI;
  return [-.132*Math.cos(a),.496,.39-.11*Math.sin(a)];
}
function Sketch({time,u,answer}:Clock & {answer:boolean}){
  const progress=answer?1:ease(u/.83);
  const [tipX,y,z]=drawing(progress);
  const x=tipX+(answer?.16*ease(u/.17):0);
  const fold=answer?ease((u-.19)/.25):0;
  const angle=Math.PI*fold;
  const lift=.165*Math.sin(angle);
  // Rotate the near edge around the same axis as the page. The rig applies
  // rootY in world space before applying the child scale to its joints.
  const gripZ=.365-.156*Math.cos(angle);
  const gripY=.494+lift+.156*Math.sin(angle);
  const localGrip:V3=[-.143/.73,(gripY+.092)/.73,gripZ/.73];
  const turn=answer?ease(u/.28):ease((u-.84)/.16);
  const child:RigPose={
    ...POSES.sitStudyDesk,
    bodyRot:[0,0,0],
    rootY:-.092,
    headTilt:[.44-.62*turn,.89*turn,-.05],
    rWrist:[x/.73,(y+.15)/.73,z/.73],
    lWrist:localGrip,
    rElbow:[.21,.83,.19],
    lElbow:[-.26,.82+lift,.14+.19*fold],
  };
  const parent=choreographPath([
    {at:0,pos:[.95,0,-.73],rotY:-.63},
    {at:.23,pos:[.73,0,-.39],rotY:-.84,pose:POSES.hesitateHand},
    {at:.57,pos:[.73,0,-.39],rotY:-.87,pose:{...POSES.hesitateHand,headTilt:[.27,0,.06]}},
    {at:.84,pos:[.73,0,-.39],rotY:-.87,pose:{...POSES.idle,headTilt:[.24,-.11,-.03]}},
  ],u);
  return <>
    <Pantry time={time}/>
    <OrganicStickman3D
      pos={[0,0,0]}
      pose={child}
      scale={.73}
      time={time}
      hair="tuft" ponytail
      headColor="#F0E9D5"
      face={sampleFaceTimeline([
        {at:0,face:FACES.calm},
        {at:.37,face:FACES.warmSmile,snap:.23},
        {at:.84,face:FACES.tenderVulnerability,snap:.14},
      ],u)}/>
    {answer&&<OrganicStickman3D {...parent} time={time} hair="stubble" hasGlasses headColor="#EEE0CC"
      face={sampleFaceTimeline([
        {at:0,face:FACES.cynicalArmor},
        {at:.23,face:FACES.coldDismissive,snap:.09},
        {at:.48,face:FACES.startledRecognition,snap:.14},
        {at:.74,face:FACES.quietRegret,snap:.18},
      ],u)}/>}
    <Cyl r={.15} h={.045} pos={[0,.284,0]} color={wood}/>
    <Cyl r={.047} h={.27} pos={[0,.135,0]} color={edge}/>
    <Cyl r={.134} h={.026} pos={[0,.013,0]} color={wood}/>
    <Box size={[1.5,.054,.65]} pos={[0,.456,.45]} color={wood}/>
    {[-1,1].flatMap(a=>[-1,1].map(b=>
      <Box
        key={a*2+b}
        size={[.06,.43,.06]}
        pos={[a*.664,.215,.45+b*.26]}
        color={edge}/>
    ))}
    <Box
      size={[.48,.006,.34]}
      pos={[0,.487,.365]}
      rot={[0,-.064,0]}
      color={clay}/>
    <group position={[0,.494+lift,.365]} rotation-x={angle}>
    <group position={[0,-.492,-.365]}>
    <Box size={[.47,.004,.33]} pos={[0,.492,.365]} color={cream}/>
    <mesh
      position={[0,.496,.39]}
      rotation={[-Math.PI/2,0,0]}
      scale={[1,.21,1]}>
      <torusGeometry args={[.132,.005,6,36]}/>
      <meshBasicMaterial color={jade}/>
    </mesh>
    {row(64).map(k=>k/64<=progress&&
      <mesh key={k} position={drawing(k/64)}>
        <sphereGeometry args={[.004,6,5]}/>
        <meshBasicMaterial color={jade}/>
      </mesh>
    )}
    </group></group>
    <group position={[x,y,z]}>
      <Cyl
        r={.002} r2={.009}
        h={.023}
        pos={[0,.0115,0]}
        color={jade}/>
      <Cyl r={.009} h={.106} pos={[0,.076,0]} color={brass}/>
      <Cyl r={.009} h={.019} pos={[0,.138,0]} color={clay}/>
    </group>
    <group position={[-.444,.485,.47]}>
      <Cyl r={.06} h={.123} pos={[0,.062,0]} color={jade}/>
      <Cyl r={.061} h={.009} pos={[0,.114,0]} color={cream}/>
      {row(7).map(k=>
        <Cyl
          key={k}
          r={.008}
          h={.188}
          pos={[.016*(k-3),.135,.029*Math.sin(k)]}
          rot={[.13*Math.sin(k),0,(3-k)*.11]}
          color={dye[k%5]}/>
      )}
    </group>
    {row(3).map(k=>
      <Cyl
        key={k}
        r={.009}
        h={.18}
        pos={[.35,.493,.33+.057*k]}
        rot={[0,.19*k,Math.PI/2]}
        color={dye[k]}/>
    )}
    <Pot
      pos={[.505,.486,.58]}
      radius={.137}
      height={.13}
      glaze={jade}/>
  </>;
}

function Fold({points,color}:{points:V3[];color:string}){
  return <mesh castShadow receiveShadow>
    <bufferGeometry>
      <bufferAttribute
        attach="attributes-position"
        args={[new Float32Array(points.flat()),3]}/>
    </bufferGeometry>
    <meshBasicMaterial color={color} side={DoubleSide}/>
  </mesh>;
}
function Rejection({time,u}:Clock){
  const x=-.52+u*1.24;
  const z=-.1-1.56*u;
  const left:V3=[-.78,.36,0];
  const right:V3=[.78,.36,0];
  const tip:V3=[0,.55,0];
  return <>
    <group position={[x,.018+.018*Math.sin(time*1.7),z]}
      rotation={[.04*Math.sin(time),-.24+.41*u,.055*Math.cos(time*1.34)]}>
      {[-1,1].map(side=>{
        const a:V3=[-.46,0,.227*side];
        const b:V3=[.46,0,.227*side];
        const lip:V3=[0,.217,.252*side];
        return <group key={side}>
          <Fold points={[left,lip,a]} color="#C9AC94"/>
          <Fold points={[right,b,lip]} color="#DAC5A5"/>
          <Fold points={[a,lip,b]} color="#B29D8A"/>
          <Fold points={[left,tip,lip]} color="#D5BDA0"/>
          <Fold points={[right,lip,tip]} color="#F4D9AE"/>
        </group>;
      })}
      <group position={[0,.112,.245]} rotation={[-.114,0,0]}>
        {row(4).map(k=>
          <Box
            key={k}
            size={[.33-.026*k,.009,.005]}
            pos={[-.16,.046-.034*k,0]}
            color={midnight}/>
        )}
        <mesh position={[.197,0,.007]} rotation={[0,0,-.24]}>
          <ringGeometry args={[.065,.076,28]}/>
          <meshBasicMaterial color={clay}/>
        </mesh>
        <Box
          size={[.117,.023,.007]}
          pos={[.197,0,.008]}
          rot={[0,0,-.24]}
          color={clay}/>
      </group>
      <pointLight
        position={[0,.4,.53]}
        color="#FFBF75"
        intensity={.54}
        distance={2.4}/>
    </group>
    <SurrealMirrorWaterFloor
      time={time}
      color="#263C57"
      rippleCenters={[[x,z],[-2,-3],[2,-4]]}
      paperBoats={row(15).map(k=>({
        pos:[Math.sin(k*4.21)*4.2,.024,-2.7-.61*k+u*.83],
        rotY:.55*Math.sin(k+time*.35),
        glow:k%3?"#E6A973":"#97D6DB",
      }))}/>
    {row(9).map(k=>
      <group
        key={k}
        position={[(k%2?1:-1)*(3.6+.48*Math.cos(k)),0,-1.24*k]}>
        <Cyl r={.12} h={2.38} pos={[0,1.19,0]} color={edge}/>
        <Box size={[.69,.14,.6]} pos={[0,2.38,0]} color={wood}/>
        <Pot
          pos={[0,2.45,0]}
          radius={.33}
          height={.36}
          glaze={jade}/>
      </group>
    )}
    {row(43).map(k=>
      <mesh
        key={k}
        position={[5*Math.sin(k*32),.18+((k*.8+time*.095)%3),-9+(k*1.77)%10]}
        layers={LAYER_FX}>
        <sphereGeometry args={[.011+.009*Math.sin(k),6,5]}/>
        <meshBasicMaterial color={cream}/>
      </mesh>
    )}
  </>;
}

function Road({u,time}:Clock){
  const dad=choreographPath([
    {at:0,pos:[-3.69,0,-.27],rotY:1.46},
    {at:.45,pos:[-.97,0,-.23],rotY:1.54},
    {at:.82,pos:[1.24,0,-.18],rotY:1.44},
    {at:1,pos:[1.24,0,-.18],rotY:.87,pose:{...POSES.idle,headTilt:[-.09,.35,0]}},
  ],u);
  const girl=choreographPath([
    {at:0,pos:[-3,0,.39],rotY:1.49},
    {at:.43,pos:[-.35,0,.44],rotY:1.6},
    {at:.76,pos:[1.97,0,.36],rotY:1.68},
    {at:1,pos:[1.97,0,.36],rotY:-2.22,pose:{...POSES.idle,headTilt:[-.26,0,.09]}},
  ],u,{scale:.73});
  return <>
    <OrganicStickman3D {...dad}
      hair="stubble" hasGlasses
      headColor="#EEE0CC"
      time={time}
      face={sampleFaceTimeline([
        {at:0,face:FACES.tenderVulnerability},
        {at:.4,face:FACES.wistfulNostalgia,snap:.2},
        {at:.81,face:FACES.startledRecognition,snap:.1},
      ],u)}/>
    <OrganicStickman3D {...girl}
      hair="tuft" ponytail
      headColor="#F0E9D5"
      scale={.73}
      time={time}
      face={sampleFaceTimeline([
        {at:0,face:FACES.warmSmile},
        {at:.51,face:FACES.calm,snap:.12},
        {at:.83,face:FACES.tenderVulnerability,snap:.14},
      ],u)}/>
    <Box size={[36,.2,16]} pos={[0,-.24,-2]} color="#696567"/>
    {row(24).map(k=>
      <group key={k} position={[k-12,0,0]}>
        <Box
          size={[.992,.14,2.91]}
          pos={[0,-.07,.04]}
          color={k%3?"#B09C80":"#A99880"}/>
        <Box
          size={[.992,.14,.16]}
          pos={[0,-.07,1.56]}
          color="#D9BD98"/>
        <Box
          size={[.995,.59,.21]}
          pos={[0,.29,-1.29]}
          color="#877460"/>
        <Box
          size={[.999,.076,.28]}
          pos={[0,.62,-1.29]}
          color="#CEAA83"/>
        <Cyl r={.018} h={.77} pos={[0,1,-1.29]} color={midnight}/>
        <Cyl
          r={.027}
          h={1}
          pos={[0,1.37,-1.29]}
          rot={[0,0,Math.PI/2]}
          color={edge}/>
      </group>
    )}
    {[-8,0,8].map((x,k)=>
      <UrbanApartmentFacade
        key={x}
        pos={[x,0,-6.9]}
        seed={k+131}
        width={8}
        height={6.1}/>
    )}
    {[-7,-2,3,8].map((x,k)=>
      <group key={x}>
        <PainterlyTree
          pos={[x,-.1,-2.48]}
          time={time}
          seed={15+k}
          scale={1.14}/>
        <StreetLampProp
          pos={[x+1.49,0,-1.01]}
          height={3.11}
          lit={false}/>
      </group>
    )}
    <PainterlyTree
      pos={[-1.55,-.11,1.86]}
      time={time}
      seed={6}
      scale={1.31}/>
    {row(42).map(k=>{
      const phase=(time*.134+k*.381)%1;
      return <mesh key={k} position={[
        6*Math.sin(k*17)+.7*phase+.21*Math.sin(time+k),
        3.73*(1-phase),
        1.54*Math.cos(k*6.1),
      ]} rotation={[phase*7,k*.62,phase*5]} scale={[1,.39,1]} layers={LAYER_FX}>
        <circleGeometry args={[.049,7]}/>
        <meshBasicMaterial
          side={DoubleSide}
          color={k%3?brass:clay}/>
      </mesh>;
    })}
  </>;
}
export function Act3({i,u,time}:Clock & {i:number}){
  if(i===0)return <Dishes time={time} u={u}/>;
  if(i===1||i===2)return <Sketch time={time} u={u} answer={i===2}/>;
  if(i===3)return <Rejection time={time} u={u}/>;
  return <Road time={time} u={u}/>;
}

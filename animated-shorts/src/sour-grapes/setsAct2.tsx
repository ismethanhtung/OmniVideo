import React from "react";
import {Color} from "three";
import {LAYER_FX, type CamKeys, type Look, type V3} from "../engine/Stage";
import {Box, Cyl} from "../engine/kit";
import {
  PainterlyTree,
  AtmosphericParticles3D,
  SurrealMirrorWaterFloor,
} from "../engine/ling/decor3d";
import {nostalgicDuskLook, lonelyNightRoomLook} from "../engine/ling/moods";
import {Pot, glazePalette} from "./Ceramic";

type Beat = {i:number; u:number; time:number};

export const cameras:CamKeys[] = [
  {
    waypoints:[
      {at:0,pos:[-3.2,2.15,4.1],look:[-.94,.9,0],fov:40},
      {at:.43,pos:[-1.45,1.1,3.74],look:[-.31,.91,0],fov:39},
      {at:.77,pos:[.34,.62,3.2],look:[-.06,.99,0],fov:40},
      {at:1,pos:[1.05,.47,3.15],look:[.02,1.16,0],fov:41},
    ],
    sway:.012,
  },
  {
    waypoints:[
      {at:0,pos:[.67,.28,3.6],look:[-.08,.93,0],fov:38},
      {at:.32,pos:[.19,.69,3.63],look:[.02,1.04,0],fov:39},
      {at:.72,pos:[-.52,1.05,3.45],look:[.09,1.1,0],fov:40},
      {at:1,pos:[-.35,.6,3.15],look:[.07,.91,0],fov:39},
    ],
    sway:.014,
  },
  {
    waypoints:[
      {at:0,pos:[1.21,.69,2.07],look:[.08,.62,0],fov:32},
      {at:.4,pos:[.25,.57,1.73],look:[-.06,.67,0],fov:34},
      {at:.65,pos:[-1.12,.51,2.5],look:[-.41,.58,0],fov:36},
      {at:1,pos:[-2.86,.48,3.25],look:[-1.41,.69,0],fov:39},
    ],
    sway:.016,
  },
  {
    waypoints:[
      {at:0,pos:[1.53,2.39,1.49],look:[.68,1.89,0],fov:32},
      {at:.41,pos:[.04,1.69,1.71],look:[.68,1.77,0],fov:35},
      {at:.74,pos:[-.71,1.16,2.4],look:[.56,.98,0],fov:40},
      {at:1,pos:[-.48,1.79,3.19],look:[.55,.70,0],fov:39},
    ],
    sway:.01,
  },
  {
    waypoints:[
      {at:0,pos:[-.76,.37,2.42],look:[.09,1.02,0],fov:43},
      {at:.37,pos:[1.3,1.82,4.67],look:[.15,2.11,-1],fov:46},
      {at:.68,pos:[2.7,4.25,5.89],look:[-.14,3.05,-1],fov:47},
      {at:1,pos:[-.66,7.21,7.48],look:[0,3.94,-1.65],fov:51},
    ],
    sway:.021,
  },
];

const harvest: Look = {
  ...nostalgicDuskLook,
  fog:"#C48D78",
  fogNear:4.3,
  fogFar:18,
  sun:{
    pos:[-3,5,3],
    color:"#FFE1AE",
    intensity:1.74,
    shadow:10,
  },
  hemi:{
    sky:"#DDD4CC",
    ground:"#92695C",
    intensity:.86,
  },
  aperture:.39,
};

const memory: Look = {
  ...lonelyNightRoomLook,
  fog:"#34445F",
  fogNear:4.5,
  fogFar:22,
  sun:{
    pos:[3,7,3],
    color:"#B7E6FF",
    intensity:1.6,
    shadow:15,
  },
  aperture:.31,
  bloom:.58,
};

export const looks:Look[] = [
  harvest,
  {...harvest,aperture:.27},
  {...harvest,fog:"#AD807B",aperture:.42},
  memory,
  {...memory,aperture:.18,fogNear:9},
];

export const focus = [3.6,3.4,2.2,2.05,6];
const {sin,cos,PI} = Math;
const range = (n:number)=>Array.from({length:n},(_,i)=>i);
const smooth = (u:number,start:number,end:number)=>{
  const t = Math.max(0,Math.min(1,(u-start)/(end-start)));
  return t*t*(3-2*t);
};
const pulse = (u:number,start:number,end:number)=>{
  const t = Math.max(0,Math.min(1,(u-start)/(end-start)));
  return 4*t*(1-t);
};

type Shape = {
  p:V3;
  s:V3;
  c:string;
  tilt?:number;
};

function Oval({p,s,c,tilt=0}:Shape){
  return (
    <mesh
      position={p}
      scale={s}
      rotation-z={tilt}
      castShadow
      receiveShadow
    >
      <sphereGeometry args={[1,14,10]}/>
      <meshStandardMaterial color={c} roughness={.82}/>
    </mesh>
  );
}

const coat="#CA5A29";
const bib="#F7DCAD";
const boot="#402730";
const ink="#211D29";

type Expression={
  gaze:number;
  disdain:number;
  time:number;
  jump:number;
};

function Mask({gaze,disdain,time,jump}:Expression){
  const blink = Math.pow(Math.max(0,cos(time*1.95)),90);
  const slit = 1-.94*Math.max(blink,disdain*.78);
  const listen = .06*sin(time*4)-.46*disdain;
  return (
    <group
      position={[.32,.16,0]}
      rotation-z={gaze*.62-.12*jump}
      rotation-y={-.23+.16*gaze}
    >
      <Oval p={[0,.01,0]} s={[.221,.211,.213]} c={coat}/>
      <Oval p={[.13,-.066,0]} s={[.205,.094,.129]} c={bib}/>
      <Cyl
        pos={[.213,-.012,0]}
        r={.116}
        r2={.038}
        h={.234}
        rot={[0,0,-1.65]}
        color={coat}
      />
      <Oval p={[.332,-.005,0]} s={[.044,.036,.053]} c={ink}/>
      <Oval p={[.351,.013,.023]} s={[.009,.005,.01]} c={bib}/>
      {[-1,1].map(d=>(
        <group key={d}>
          <group
            position={[-.064,.115,.126*d]}
            rotation={[.24*d,0,.24-listen+.055*d*sin(time*5)]}
          >
            <Cyl
              r={.105}
              r2={.007}
              h={.254}
              pos={[0,.115,0]}
              color={boot}
              seg={5}
            />
            <Cyl
              r={.084}
              r2={.004}
              h={.207}
              pos={[.028,.09,.013*d]}
              color={coat}
              seg={5}
            />
            <Cyl
              r={.056}
              r2={.005}
              h={.143}
              pos={[.054,.085,.022*d]}
              color="#ED986B"
              seg={5}
            />
          </group>
          <Oval
            p={[-.018,-.071,d*.154]}
            s={[.163,.081,.071]}
            tilt={.22}
            c={bib}
          />
          <Oval
            p={[.113,.035,d*.176]}
            s={[.033,.047*slit,.022]}
            c={ink}
          />
          {slit>.3 && (
            <Oval
              p={[.127,.051,d*.194]}
              s={[.009,.009,.008]}
              c="#FFF3C6"
            />
          )}
          <Oval
            p={[.101,.102,d*.158]}
            s={[.048,.011,.012]}
            tilt={.28-.61*disdain}
            c={boot}
          />
          <Oval
            p={[.219,-.087,d*.105]}
            s={[.058,.006,.008]}
            tilt={.12+.32*disdain}
            c={boot}
          />
        </group>
      ))}
    </group>
  );
}

function Brush({time,jump,disdain}:{time:number;jump:number;disdain:number}){
  const flick = sin(time*3.5);
  return (
    <group
      position={[-.31,.018,0]}
      rotation={[0,.16*flick,.36-.81*disdain+.14*flick+.35*jump]}
    >
      <Oval p={[-.15,0,0]} s={[.214,.092,.088]} c="#B74824"/>
      <Oval p={[-.387,.022,0]} s={[.298,.134,.119]} c={coat} tilt={-.14}/>
      <group
        position={[-.534,.047,0]}
        rotation-z={-.3+.21*sin(time*3.5-.86)}
      >
        <Cyl
          r={.112}
          r2={.006}
          h={.292}
          pos={[-.133,0,0]}
          rot={[0,0,PI/2]}
          color={bib}
        />
      </group>
    </group>
  );
}

type LegProps={
  front:number;
  side:number;
  stride:number;
  lift:number;
  jump:number;
  bend:number;
};

function Leg({front,side,stride,lift,jump,bend}:LegProps){
  const reach = front*jump;
  const angle = stride*.46+reach*.93;
  const fold = .15+bend*.63+lift*.34;
  return (
    <group
      position={[front*.243,0,side*.094]}
      rotation-z={angle-front*fold}
    >
      <Oval
        p={[0,-.056,0]}
        s={[front>0?.08:.119,.157,.076]}
        c={coat}
      />
      <group
        position={[0,-.186,0]}
        rotation-z={front*fold*2}
      >
        <Cyl
          r={.039}
          r2={.061}
          h={.196}
          pos={[0,-.073,0]}
          color={boot}
        />
        <Oval
          p={[.028,-.179,0]}
          s={[.076,.04,.052]}
          c={boot}
          tilt={-angle-front*fold}
        />
      </group>
    </group>
  );
}

function Fox({i,u,time}:Beat){
  const arrive = smooth(u,.02,.64);
  const depart = smooth(u,.43,1);
  const turn = smooth(u,.31,.57);
  const steps = i===0?arrive*3.6:i===2?depart*4.6:0;
  const walking = i===0
    ? smooth(u,0,.12)*(1-smooth(u,.54,.65))
    : i===2?smooth(u,.42,.6)*(1-smooth(u,.91,1)):0;
  const spring = i===1?pulse(u,.15,.364):0;
  const last = i===1?pulse(u,.56,.844):0;
  const jump = spring*.57+last;
  const bend = i===1
    ? pulse(u,.045,.167)+pulse(u,.349,.438)+pulse(u,.452,.57)+pulse(u,.829,.97)
    : 0;
  const x = i===0
    ? -1.95+1.27*arrive
    : i===1
    ? -.68+.36*smooth(u,.15,.36)+.32*smooth(u,.56,.844)
    : -2.21*depart;
  const gaze = i===0
    ? .07+.91*smooth(u,.36,.71)
    : i===1
    ? .98-.91*smooth(u,.84,.99)
    : .05+.61*pulse(u,.02,.44)+.19*depart;
  const disdain = i===2?smooth(u,.1,.31):0;
  const height = .404+jump*.685-.104*bend+.021*walking*sin(steps*PI*4);
  return (
    <group position={[x,0,0]}>
      <mesh
        layers={LAYER_FX}
        position={[0,.012,0]}
        rotation-x={-PI/2}
        scale={[.66+.09*jump,.22+.08*jump,1]}
      >
        <circleGeometry args={[1,26]}/>
        <meshBasicMaterial
          color="#251B30"
          transparent
          opacity={.39-.27*jump}
          depthWrite={false}
        />
      </mesh>
      <group
        position={[0,height,0]}
        rotation={[0,i===2?-.92*PI*turn:0,.39*jump-.1*bend]}
      >
        <Brush time={time} disdain={disdain} jump={jump}/>
        <Oval p={[0,.018,0]} s={[.412,.164,.154]} c={coat}/>
        <Oval p={[.182,-.026,0]} s={[.207,.136,.155]} c={bib}/>
        <Oval p={[.267,.074,0]} s={[.173,.167,.152]} c={bib}/>
        {[-1,1].map(front=>[-1,1].map(side=>{
          const phase=steps*2*PI+(front===side?PI:0);
          return (
            <Leg
              key={front*3+side}
              front={front}
              side={side}
              stride={sin(phase)*walking}
              lift={Math.max(0,cos(phase))*walking}
              bend={bend}
              jump={jump}
            />
          );
        }))}
        <Mask gaze={gaze} disdain={disdain} time={time} jump={jump}/>
      </group>
    </group>
  );
}

const purple = ["#744383","#905379","#693968","#804985","#534679"];
const fruit = [6,7,5,3,1].flatMap((count,row)=>
  range(count).map(k=>{
    const a=k*2*PI/count+row*.53;
    const r=count===1?0:count*.021;
    return {
      x:r*cos(a),
      z:r*sin(a),
      y:-.116*row+.013*sin(a*3),
      pigment:purple[(k+row*2)%purple.length],
    };
  })
);

function Grapes({u,time,dream}:{u:number;time:number;dream:boolean}){
  const fade=dream?smooth(u,.25,.62):0;
  return (
    <group position={[.68,2.16,0]} rotation-z={.055*sin(time*1.7)}>
      <Cyl
        pos={[0,.13,0]}
        r={.018}
        h={.38}
        color="#735338"
        rot={[0,0,.08]}
      />
      {fruit.map(({x,y,z,pigment},n)=>{
        const fall=dream?smooth(u,.27+n*.013,.57+n*.013):0;
        const tint=new Color(pigment).lerp(new Color("#998C80"),fade);
        const size=.081*(1-fall);
        if(fall===1)return null;
        return (
          <group
            key={n}
            position={[x*(1+fall),y-1.3*fall,z*(1+fall)]}
          >
            <mesh castShadow>
              <sphereGeometry args={[size,14,12]}/>
              <meshStandardMaterial color={tint} roughness={.38}/>
            </mesh>
            <mesh
              layers={LAYER_FX}
              position={[-size*.41,size*.48,size*.76]}
              scale={[.22*size,.12*size,.09*size]}
            >
              <sphereGeometry args={[1,7,5]}/>
              <meshBasicMaterial color="#D5AED0"/>
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

const greens=["#586635","#6D773C","#7F7642","#9D833B","#5C6B46"];

function Trellis({time}:{time:number}){
  return (
    <group>
      {[-3.53,2.14].map(x=>(
        <group position={[x,0,-.42]} key={x}>
          <Box pos={[0,1.33,0]} size={[.16,2.71,.17]} color="#6A453A"/>
          <Box pos={[0,2.43,.32]} size={[.157,.128,1.28]} color="#986247"/>
          <Box
            size={[.101,.94,.1]}
            pos={[0,2.06,.38]}
            rot={[-.8,0,0]}
            color="#825143"
          />
          {[.17,.29,2.28,2.34].map(y=>(
            <Box
              key={y}
              size={[.18,.041,.19]}
              pos={[0,y,0]}
              color="#B58C61"
            />
          ))}
        </group>
      ))}
      {[-.59,.02,.51].map(z=>(
        <Box
          key={z}
          size={[10,.081,.092]}
          pos={[0,2.51,z]}
          color="#825640"
        />
      ))}
      {range(47).map(n=>{
        const x=-4+n*.158;
        return (
          <Oval
            key={n}
            p={[x,2.52+.121*sin(n*12),.46*cos(n*1.9)]}
            s={[.267,.067,.166]}
            c={greens[n%5]}
            tilt={cos(n)*.72+.12*sin(time*2+x)}
          />
        );
      })}
    </group>
  );
}

function Vineyard({time}:{time:number}){
  return (
    <>
      <Box
        pos={[0,-.11,-5]}
        size={[36,.22,26]}
        color="#AE7952"
      />
      {range(4).map(n=>(
        <Oval
          key={n}
          p={[-9+6*n,-1,-12-n%2]}
          s={[7,4+.78*cos(n),3]}
          c={n%2?"#846276":"#736579"}
        />
      ))}
      {[-6,-2,3,6].map((x,n)=>(
        <PainterlyTree
          key={n}
          pos={[x,0,-6.4-.4*n]}
          seed={34+n}
          scale={.82+.23*cos(n)}
          time={time}
        />
      ))}
      {range(12).map(n=>(
        <group key={n} position={[-7+1.17*n,0,-3.12]}>
          <Box
            pos={[0,.76,0]}
            size={[.08,1.56,.08]}
            color="#583C36"
            rot={[0,0,.06*sin(n)]}
          />
          <Oval
            p={[0,1.37,0]}
            s={[.76,.32,.39]}
            c={greens[n%5]}
            tilt={.11*cos(n)}
          />
          <Oval
            p={[.27,1.01,0]}
            s={[.124,.241,.15]}
            c={purple[n%5]}
          />
        </group>
      ))}
      {range(44).map(n=>{
        const x=-5+n*.22;
        const z=n%2===0?-1.08+.21*sin(n):1.12+.15*cos(n);
        return (
          <group key={n} position={[x,0,z]}>
            <Oval
              p={[0,.032,0]}
              s={[.17,.092,.11]}
              c={n%3?"#896148":"#C09571"}
              tilt={.21*sin(n)}
            />
            {[-1,1].map(d=>(
              <Oval
                key={d}
                p={[.08*d,.083,.06]}
                s={[.029,.19+.068*sin(n),.041]}
                c={greens[n%5]}
                tilt={d*.58+.2*sin(n+time*2)}
              />
            ))}
          </group>
        );
      })}
      <Trellis time={time}/>
      <AtmosphericParticles3D
        variant="dust-motes"
        count={37}
        time={time}
        center={[0,1.32,0]}
        span={[6,2.5,3]}
      />
    </>
  );
}

function ShardsOfColour({u,time}:Beat){
  return (
    <>
      <Grapes u={u} time={time} dream/>
      {[-1,0,1].map((side,n)=>{
        const t=smooth(u,.49+n*.09,.74+n*.09);
        const x=.68+.59*side*t;
        const y=.62+.11*sin(time*2+n)+.27*(1-t);
        return (
          <group
            key={n}
            position={[x,y,0]}
            rotation-y={time*.62}
            scale={.001+t}
          >
            <Pot
              pos={[0,0,0]}
              radius={.26}
              height={.23}
              tilt={side*.26*(1-t)}
              glaze={glazePalette[n]}
              colourMemory={1-smooth(u,.66,.95)}
            />
          </group>
        );
      })}
      <pointLight
        position={[.72,1.39,.54]}
        color="#FFCF8F"
        intensity={.61*(1-smooth(u,.38,.91))}
        distance={3}
      />
    </>
  );
}

function Library({u,time}:Beat){
  return (
    <>
      {range(11).map(n=>{
        const rise=smooth(u,n*.039,.61+n*.038);
        const a=.35*sin(n*1.65+time*.21);
        const depth=-n*(.39+.34*rise);
        const y=.66+n*.69+rise*.96;
        return (
          <group
            key={n}
            position={[.5*sin(n*.91),y,depth]}
            rotation={[0,a,.029*cos(time+n)]}
          >
            <Box
              size={[4.43,.086,.61]}
              pos={[0,-.043,0]}
              color="#68453D"
            />
            <Box
              size={[4.46,.012,.022]}
              pos={[0,-.032,.31]}
              color="#C28A4C"
              emissive="#F6AF6A"
              emissiveIntensity={.42}
            />
            {[-2,-1,0,1,2].map(k=>(
              <Pot
                key={k}
                pos={[k*.821,0,0]}
                type={(k+n)%3===1?"bottle":"bowl"}
                height={.32+.055*cos(n+k)}
                radius={.27+.036*sin(n+k)}
                glaze={glazePalette[(n+k+6)%6]}
                colourMemory={Math.max(0,1-rise-.07*n)}
              />
            ))}
          </group>
        );
      })}
      {[-1,1].map(d=>(
        <group key={d} position={[4*d,0,-5]}>
          {range(9).map(n=>(
            <Box
              key={n}
              size={[.09,14,.09]}
              pos={[0,6,4-n*1.32]}
              color="#465475"
            />
          ))}
        </group>
      ))}
      <pointLight
        color="#FFB576"
        position={[0,2.4+u*5,.4-u*4]}
        intensity={1.42}
        distance={4}
      />
    </>
  );
}

export function Act2(props:Beat){
  const {i,u,time}=props;
  if(i<=2){
    return (
      <>
        <Vineyard time={time}/>
        <Grapes u={u} time={time} dream={false}/>
        <Fox {...props}/>
      </>
    );
  }
  return (
    <>
      <SurrealMirrorWaterFloor
        time={time}
        color="#203249"
        rippleCenters={[[.68,0],[-1,-1.4],[1.79,-.54]]}
      />
      <AtmosphericParticles3D
        variant="fireflies"
        time={time}
        count={55}
        center={[0,i===3?1.39:4,-1.5]}
        span={i===3?[5,3,4]:[9,8,8]}
      />
      {i===3?<ShardsOfColour {...props}/>:<Library {...props}/>}
    </>
  );
}

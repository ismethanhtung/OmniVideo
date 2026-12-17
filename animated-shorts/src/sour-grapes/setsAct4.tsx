import React from 'react';
import {LAYER_FX, type CamKeys, type Look, type V3} from '../engine/Stage';
import {Box, Cyl} from '../engine/kit';
import {AtmosphericParticles3D} from '../engine/ling/decor3d';
import {ShopStreet, Market, glazedLook, marketLook, exteriorLook} from './Sets';
import {Pot} from './Ceramic';
import {FatherAndChild, ApproachWheel, AtWheel, TwoStools} from './Actors';

type Beat = {
  u: number;
  time: number;
};

function ramp(u:number, start:number, end:number) {
  const x = Math.max(0, Math.min(1, (u-start)/(end-start)));
  return x*x*(3-2*x);
}

export const cameras: CamKeys[] = [
  {
    waypoints: [
      {
        at: 0,
        pos: [-1.73,1.49,2.69],
        look: [-.77,1.14,.51],
        fov: 40,
      },
      {
        at: .36,
        pos: [-1.28,1.36,2.85],
        look: [-.45,1.04,.79],
        fov: 41,
      },
      {
        at: .68,
        pos: [-.42,1.23,2.97],
        look: [-.41,1.04,.77],
        fov: 42,
      },
      {
        at: 1,
        pos: [.09,1.17,2.92],
        look: [-.56,1.11,.58],
        fov: 40,
      },
    ],
    sway: .022,
  },
  {
    waypoints: [
      {
        at: 0,
        pos: [-1.48,1.31,1.79],
        look: [-1.08,1.17,.18],
        fov: 38,
      },
      {
        at: .34,
        pos: [-1.12,1.21,1.31],
        look: [-1.09,1.16,.21],
        fov: 34,
      },
      {
        at: .6,
        pos: [-1.09,1.18,.73],
        look: [-1.09,1.15,.02],
        fov: 36,
      },
      {
        at: .83,
        pos: [-1.09,1.15,.44],
        look: [-1.09,.91,-.35],
        fov: 40,
      },
      {
        at: 1,
        pos: [-1.03,1.08,.25],
        look: [-1.09,.89,-.38],
        fov: 42,
      },
    ],
    sway: .006,
  },
  {
    waypoints: [
      {
        at: 0,
        pos: [-3.83,2.18,4.12],
        look: [-.94,1.08,.16],
        fov: 47,
      },
      {
        at: .35,
        pos: [-2.86,1.79,3.46],
        look: [-.72,1,.44],
        fov: 45,
      },
      {
        at: .74,
        pos: [-2.02,1.56,2.99],
        look: [-.44,.89,.23],
        fov: 41,
      },
      {
        at: 1,
        pos: [-1.64,1.64,2.58],
        look: [-.36,.81,.25],
        fov: 40,
      },
    ],
    sway: .028,
  },
  {
    waypoints: [
      {
        at: 0,
        pos: [.31,1.67,-1.16],
        look: [-.33,.96,.19],
        fov: 40,
      },
      {
        at: .36,
        pos: [.01,1.41,-.91],
        look: [-.32,.91,.03],
        fov: 33,
      },
      {
        at: .71,
        pos: [-.29,1.22,-.78],
        look: [-.29,.88,-.02],
        fov: 32,
      },
      {
        at: 1,
        pos: [-.57,1.14,-.76],
        look: [-.29,.88,-.04],
        fov: 34,
      },
    ],
    sway: .008,
  },
  {
    waypoints: [
      {
        at: 0,
        pos: [-.55,1.19,-.73],
        look: [.18,.87,.44],
        fov: 38,
      },
      {
        at: .41,
        pos: [-.41,1.03,-.59],
        look: [.43,.88,.51],
        fov: 36,
      },
      {
        at: .78,
        pos: [-.26,.99,-.48],
        look: [.47,.89,.56],
        fov: 33,
      },
      {
        at: 1,
        pos: [-.18,1.01,-.51],
        look: [.44,.87,.52],
        fov: 34,
      },
    ],
    sway: .009,
  },
  {
    waypoints: [
      {
        at: 0,
        pos: [.13,1.33,-.79],
        look: [-.71,1.16,.42],
        fov: 34,
      },
      {
        at: .38,
        pos: [.41,1.37,-.89],
        look: [-.59,1.09,.36],
        fov: 38,
      },
      {
        at: .67,
        pos: [.55,1.51,-1.17],
        look: [-.28,1.01,.27],
        fov: 46,
      },
      {
        at: 1,
        pos: [.63,1.93,-1.96],
        look: [-.16,.85,.14],
        fov: 48,
      },
    ],
    sway: .014,
  },
];

const morning: Look = {
  ...marketLook,
  ambient: .175,
  hemi: {
    sky: '#BCD0E4',
    ground: '#A48371',
    intensity: .86,
  },
  sun: {
    pos: [-4.7,6.1,4.1],
    color: '#FFDBA6',
    intensity: 1.81,
    shadow: 10,
  },
  bloom: .36,
  aperture: .19,
  vignette: .33,
};

export const looks: Look[] = [
  {
    ...exteriorLook,
    ambient: .17,
    sun: {
      pos: [-3.7,4.6,5.3],
      color: '#FFD49B',
      intensity: 1.61,
      shadow: 9,
    },
    cool: '#4F6888',
    warm: '#F4C394',
    aperture: .23,
  },
  {
    ...glazedLook,
    fog: '#514359',
    fogNear: 2,
    fogFar: 8,
    vignette: .48,
    bloom: .58,
    ambient: .14,
    aperture: .12,
  },
  morning,
  {
    ...morning,
    aperture: .23,
    vignette: .4,
    warm: '#FCC389',
  },
  {
    ...morning,
    aperture: .26,
    cool: '#637B93',
    warm: '#FFD7A0',
    vignette: .38,
  },
  {
    ...morning,
    aperture: .14,
    vignette: .3,
    bloom: .44,
    exposure: 1.15,
  },
];

export const focus = [2.1,1.08,3.3,.86,1.32,2.05];

function WardKey({pos,scale,tilt,alloy}:{
  pos: V3;
  scale: number;
  tilt: number;
  alloy: string;
}) {
  return <group
    position={pos}
    scale={scale}
    rotation-z={tilt}
  >
    <mesh castShadow>
      <torusGeometry args={[.246,.051,8,40]}/>
      <meshStandardMaterial
        color={alloy}
        roughness={.47}
        metalness={.32}
      />
    </mesh>
    {[-1,1].map(side =>
      <mesh
        key={side}
        position-z={side*.045}
        layers={LAYER_FX}
      >
        <torusGeometry args={[.245,.01,6,40]}/>
        <meshStandardMaterial color="#DDAC6D"/>
      </mesh>
    )}
    <Cyl
      pos={[0,-.59,0]}
      h={.72}
      r={.047}
      color={alloy}
    />
    {[-.32,-.39,-.76].map(y =>
      <Cyl
        key={y}
        pos={[0,y,0]}
        h={.037}
        r={.074}
        color="#B58A52"
      />
    )}
    <Box
      pos={[.079,-.884,0]}
      size={[.13,.125,.042]}
      color={alloy}
    />
    {[-.846,-.921].map((y,i) =>
      <Box
        key={y}
        pos={[.16,y,0]}
        size={[i?.072:.113,.044,.042]}
        color={alloy}
      />
    )}
    <Cyl
      pos={[0,-.956,0]}
      r={.053}
      h={.028}
      color="#8B6746"
    />
  </group>;
}

function KeyCurtain({time,u,vision}: Beat & {vision:boolean}) {
  const lift = ramp(u,.25,.76);
  return <group position={[-1.09,1.17,.226]}>
    <Box
      size={[1.61,.041,.049]}
      pos={[0,.92,0]}
      color="#805936"
    />
    {[-3,-2,-1,0,1,2,3].map(n=>{
      const center = n===0;
      const distance = Math.abs(n);
      const sway = Math.sin(time*1.7 + n*2.3);
      const scale = vision && center ? .9 : .254;
      const retreat = vision ? lift*Math.sign(n)*.41 : 0;
      const y = center ? 0 : .12+Math.sin(n*1.3)*.14;
      const x = n*.216 + retreat;
      const h = .92-y-scale*.24;
      return <group
        key={n}
        position={[x,.92,0]}
        rotation-z={sway*(center?.022:.068)}
      >
        <Cyl
          pos={[0,-h/2,0]}
          h={h}
          r={.004}
          color="#AC8664"
        />
        <mesh
          position={[0,-h,0]}
          rotation-y={Math.PI/2}
        >
          <torusGeometry args={[.022,.005,5,16]}/>
          <meshStandardMaterial color="#AF885D"/>
        </mesh>
        <WardKey
          pos={[0,y-.92,0]}
          scale={scale}
          tilt={sway*.094}
          alloy={distance%2?'#B5A28A':'#CC904D'}
        />
      </group>;
    })}
  </group>;
}

function RememberedWindow({u,time}:Beat) {
  const restore = ramp(u,.09,.78);
  const vanish = ramp(u,.64,.85);
  return <>
    <ShopStreet
      time={time}
      raining={false}
      colourMemory={restore}
    />
    <Pot
      pos={[-1.09,.765,-.349]}
      radius={.25}
      height={.22}
      glaze="#5CA8A0"
    />
    <group position={[-1.09,1.17,.226]}>
      <group scale={1+vanish*2.25}>
        <group position={[1.09,-1.17,-.226]}>
          <KeyCurtain
            time={time}
            u={u}
            vision
          />
        </group>
      </group>
    </group>
    <AtmosphericParticles3D
      variant="dust-motes"
      time={time}
      span={[1.48,1.1,.83]}
      count={36}
      seed={431}
      center={[-1.07,1.31,-.43]}
    />
    <pointLight
      position={[-1.3,1.27,-.29]}
      color="#A9FFE3"
      intensity={.32*restore}
      decay={2}
      distance={1.3}
    />
  </>;
}

function ClayTray({pos}: {pos:V3}) {
  return <group
    position={pos}
    rotation-y={-.14}
  >
    <Box
      size={[.54,.018,.36]}
      pos={[0,.009,0]}
      color="#BC9768"
    />
    {[-1,1].map(s=>
      <group key={s}>
        <Box
          size={[.017,.054,.38]}
          pos={[s*.27,.03,0]}
          color="#947155"
        />
        <Box
          size={[.54,.054,.017]}
          pos={[0,.03,s*.18]}
          color="#AA8967"
        />
      </group>
    )}
    {[-.156,.012,.17].map((x,i)=>
      <group
        key={x}
        position={[x,.067,.05]}
        rotation-y={i*.56}
      >
        <mesh
          castShadow
          scale={[.084,.06,.079]}
        >
          <dodecahedronGeometry args={[1,1]}/>
          <meshStandardMaterial
            color={['#A8684D','#BC775C','#B57456'][i]}
            roughness={.77}
          />
        </mesh>
        <mesh
          position={[.015,.04,.008]}
          scale={[.067,.018,.048]}
        >
          <sphereGeometry args={[1,12,6]}/>
          <meshStandardMaterial color="#BB8067"/>
        </mesh>
      </group>
    )}
    {[-.14,-.102].map((z,i)=>
      <group
        key={z}
        position={[.049,.031,z]}
        rotation-z={Math.PI/2}
      >
        <Cyl
          h={.287}
          r={.011}
          pos={[0,.041,0]}
          color="#845333"
        />
        <Cyl
          h={.043}
          r={.012}
          pos={[0,-.09,0]}
          color="#C3B09C"
        />
        <Cyl
          h={.053}
          r={.011}
          r2={i?.002:.021}
          pos={[0,-.135,0]}
          color="#705349"
        />
      </group>
    )}
  </group>;
}

function WheelSlips({turn,force}: {turn:number;force:number}) {
  return <group
    position={[-.29,.718,-.06]}
    rotation-y={turn}
  >
    {[.172,.186,.231,.26].map((r,i)=>
      <mesh
        key={r}
        layers={LAYER_FX}
        rotation={[-Math.PI/2,0,i*1.16]}
        position-y={.034}
      >
        <torusGeometry args={[r,.0025+i*.0004,5,28,1.7+force*1.26]}/>
        <meshStandardMaterial
          color={i%2?'#CFA28C':'#91624A'}
          roughness={.29}
        />
      </mesh>
    )}
    {Array.from({length:13},(_,k)=>{
      const theta = k*2.41;
      const r = .163+.12*force*((k*17)%13)/13;
      return <mesh
        key={k}
        position={[Math.sin(theta)*r,.036,Math.cos(theta)*r]}
        scale={[.004+k%4*.002,.004,.012]}
        rotation-y={theta+.87}
        layers={LAYER_FX}
      >
        <sphereGeometry args={[1,7,4]}/>
        <meshStandardMaterial
          color={k%2?'#C9997E':'#BA8062'}
          roughness={.27}
        />
      </mesh>;
    })}
  </group>;
}

function MorningLeaves({time}: {time:number}) {
  return <group>
    {Array.from({length:18},(_,n)=>{
      const phase = (time*.093+n*.3819)%1;
      const wind = Math.sin(phase*7+n*1.7);
      const depth = n%2 ? 2.55 : -2.69;
      return <mesh
        key={n}
        position={[
          -3.2+6.4*((n*7)%19)/19+wind*.29,
          .012+3.41*(1-phase),
          depth+Math.cos(n*1.22)*.42,
        ]}
        rotation={[
          phase*5+n,
          wind*1.31,
          n*.66+phase*4,
        ]}
        scale={[.024,.005,.048]}
        layers={LAYER_FX}
      >
        <octahedronGeometry args={[1]}/>
        <meshStandardMaterial color={n%2?'#D0AC58':'#AE8252'}/>
      </mesh>;
    })}
  </group>;
}

function MorningMarket({i,u,time}:Beat & {i:number}) {
  const slip = ramp(u,.23,.61);
  const imperfection =
    i===2 ? .25 :
    i===3 ? .25+.75*slip :
    i===4 ? 1 :
    1-.22*ramp(u,.67,1);
  const turn = time*1.78;
  return <>
    <Market
      time={time}
      turn={turn}
      imperfection={imperfection}
    />
    <WheelSlips
      turn={turn}
      force={imperfection}
    />
    <ClayTray pos={[.71,.366,1.49]}/>
    <MorningLeaves time={time}/>
    <TwoStools/>
    {i===2 ?
      <ApproachWheel time={time} u={u}/> :
      <AtWheel
        time={time}
        u={i===4 ? .78+.22*u : u}
        reaction={i===4 ? u : undefined}
        ending={i===5}
      />
    }
  </>;
}

export function Act4({i,u,time}: Beat & {i:number}) {
  if(i===0) {
    return <>
      <ShopStreet
        time={time}
        locksmith
        raining={false}
        door={-.39}
      />
      <KeyCurtain
        time={time}
        u={u}
        vision={false}
      />
      <FatherAndChild
        time={time}
        u={u}
      />
    </>;
  }
  if(i===1) {
    return <RememberedWindow
      time={time}
      u={u}
    />;
  }
  return <MorningMarket
    i={i}
    u={u}
    time={time}
  />;
}

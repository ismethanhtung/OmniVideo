import React from 'react';
import {type CamKeys} from '../engine/Stage';
import {YoungWalk,Refused} from './Actors';

import {memo, useMemo} from 'react';
import {DoubleSide, Float32BufferAttribute} from 'three';
import {LAYER_FX, type Look, type V3} from '../engine/Stage';
import {Box, Cyl} from '../engine/kit';
import {AtmosphericParticles3D, OverheadWires, PainterlyTree, UrbanApartmentFacade} from '../engine/ling/decor3d';
import {LING_CINEMA, melancholyAlleyLook, rainyDuskStreetLook} from '../engine/ling/moods';
import {ApronRack, Pot, Wheel, WoodenBench, glazePalette} from './Ceramic';

const brick = ['#A17162','#8E6259','#AB806C','#947567','#A3826E'];
const plaster = ['#B49C7F','#AB937D','#B29C8E','#A29080'];
const timber = ['#9C7A61','#A48970','#93745B','#826852'];
const displayBowl: V3 = [-1.13,.762,-.49];

export const exteriorLook: Look = {
  ...rainyDuskStreetLook,
  hemi: {sky:'#AFC9DF',ground:'#86756D',intensity:.94},
  sun: {pos:[-3.7,6.6,5.3],color:'#D8E6F3',intensity:1.48,shadow:9},
  fog:'#64768D', fogNear:7, fogFar:26, ambient:.26, exposure:1.1, aperture:.13,
  vignette:.33, bloom:.44,
};
export const glazedLook: Look = {
  ...LING_CINEMA,
  hemi:{sky:'#CDCFBD',ground:'#826A5E',intensity:.87},
  sun:{pos:[-2.7,4.4,3.5],color:'#FFCEA1',intensity:1.82,shadow:8},
  ambient:.25, exposure:1.10, fog:'#796963', fogNear:7, fogFar:23,
  cool:'#627E9E', warm:'#FDD39E', aperture:.15, vignette:.32, bloom:.38,
};
export const memoryLook: Look = {
  ...glazedLook, fog:'#525B6D', saturation:.65, aperture:.21, vignette:.46,
  sun:{pos:[1,4.6,3.8],color:'#DDD0C0',intensity:1.38,shadow:10},
  hemi:{sky:'#ABBFCA',ground:'#6F685E',intensity:.9},
};
export const marketLook: Look = {
  ...melancholyAlleyLook,
  fog:'#B1B1BA', fogNear:9, fogFar:25,
  sun:{pos:[-5,8,3.2],color:'#FFDBA5',intensity:1.7,shadow:10},
  hemi:{sky:'#BACEE4',ground:'#99866D',intensity:.88},
  ambient:.24, exposure:1.11, aperture:.12, vignette:.32,
};

export const drizzle = (u: number) => u - Math.floor(u);
function Rain({time, count=154}: {time:number; count?:number}) {
  const points = useMemo(() => {
    const cells = new Float32Array(count * 6);
    for (let i=0; i<count; i++) {
      const x = (drizzle(i*.618+.27)-.5)*12;
      const z = drizzle(i*.317+0.09)*8;
      const y = drizzle(i*.171-time*(.39+(i%7)*.021))*5.9;
      const end = i*6;
      cells.set([x,y,z,x-.035,y-.143-(i%4)*.032,z+.006],end);
    }
    return new Float32BufferAttribute(cells,3);
  }, [time,count]);
  return <lineSegments layers={LAYER_FX}>
    <bufferGeometry><bufferAttribute attach="attributes-position" {...points} /></bufferGeometry>
    <lineBasicMaterial color="#C9D8E6" transparent opacity={.22} depthWrite={false}/>
  </lineSegments>;
}

export const FloorLine = ({pos,width,depth,color}: {pos:V3;width:number;depth:number;color:string}) => (
  <mesh layers={LAYER_FX} position={pos} rotation-x={-Math.PI/2}>
    <planeGeometry args={[width,depth]}/>
    <meshBasicMaterial color={color} transparent opacity={.53} depthWrite={false}/>
  </mesh>
);
const WindowPane = ({pos, size}: {pos:V3; size:[number,number]}) => (
  <mesh layers={LAYER_FX} position={pos} renderOrder={3}>
    <planeGeometry args={size} />
    <meshBasicMaterial color="#7294AC" side={DoubleSide} transparent opacity={.103} depthWrite={false}/>
  </mesh>
);

const WetPavement = memo(function WetPavement() {
  return <group>
    <Box size={[22,.20,13]} pos={[1,-.111,2.8]} color="#645C5B"/>
    <Box size={[15,.109,2.17]} pos={[.1,-.053,.95]} color="#A09187"/>
    {Array.from({length:28},(_,i) => <FloorLine key={i} width={.013} depth={2.13}
      pos={[-7.08+i*.54,.005,.94]} color={i%5 ? '#726F70' : '#776F66'}/>)}
    {[.22,.83,1.41,1.98].map(z => <FloorLine key={z} width={15} depth={.012}
      pos={[.1,.006,z]} color="#766B67"/>)}
    {Array.from({length:21},(_,i) => <Box key={i} size={[.66,.079,.13]}
      pos={[-6.75+i*.67,-.022,2.05]} color={i%4 ? '#867D78' : '#736C6B'} />)}
    {[[-1.7,2.69,.71,.27],[1.03,1.82,.47,.11],[2.22,3.17,.72,.19],[-.09,3.95,.58,.15],[-3.3,3.79,.96,.24]].map(([x,z,sx,sz],i) =>
      <mesh key={i} layers={LAYER_FX} position={[x,-.007 + (z < 2 ? .02 : 0),z]}
        scale={[sx,sz,1]} rotation={[-Math.PI/2,0,i*.16]}>
        <circleGeometry args={[1,29]}/>
        <meshStandardMaterial color={i%2 ? '#82939E' : '#767E96'} roughness={.18} metalness={.25}/>
      </mesh>)}
    <Box size={[.44,.019,.27]} pos={[2.48,-.004,2.33]} color="#463F3E"/>
    {Array.from({length:7},(_,i) => <Box key={i} size={[.012,.014,.245]}
      pos={[2.29+i*.058,.008,2.33]} color="#766B63" shadow={false}/>)}
  </group>;
});

const OverShop = memo(function OverShop() {
  return <group>
    <Box size={[9.1,2.36,.26]} pos={[.12,4.39,-.21]} color="#A38E81"/>
    <Box size={[9.3,.125,.48]} pos={[.15,3.1,-.02]} color="#756860"/>
    {[-3,-.72,1.62,3.5].map((x,i)=> <group key={x} position={[x,4.14,.02]}>
      <Box size={[.92,1.11,.10]} color="#605B68"/>
      <WindowPane pos={[0,0,.087]} size={[.82,1]}/>
      <Box size={[.067,1.16,.075]} pos={[-.463,0,.08]} color="#786855"/>
      <Box size={[.067,1.15,.075]} pos={[.463,0,.08]} color="#886E59"/>
      <Box size={[.90,.057,.075]} pos={[0,.19,.083]} color="#886E59"/>
      <Box size={[.069,1.1,.063]} pos={[.04,0,.08]} color="#886E59"/>
      <Box size={[1.15,.08,.26]} pos={[0,-.58,.09]} color="#A09180"/>
      {i<3 && <Box size={[.37,.53,.026]} pos={[i%2 ? -.21 : .20,.085,.067]} color={i%2 ? '#B4947C' : '#838D88'}/>}
      {i===3 && <Cyl r={.10} r2={.08} h={.16} pos={[.28,-.461,.17]} color="#906751" />}
    </group>)}
    <Cyl r={.04} h={5.3} pos={[2.37,2.72,.11]} color="#6C665F"/>
    {[.7,1.9,3.69,4.8].map(y => <Box key={y} size={[.13,.055,.099]} pos={[2.37,y,.103]} color="#A29589"/>)}
    <Box size={[.16,.13,.16]} pos={[2.38,5.34,.15]} color="#716D6C"/>
  </group>;
});

function Shelf({pos, colourMemory=1, seed=0}: {pos:V3; colourMemory?:number; seed?:number}) {
  return <group position={pos}>
    <Box size={[1.82,.075,.53]} pos={[0,0,0]} color="#926B50"/>
    <Box size={[1.8,.044,.037]} pos={[0,.004,.271]} color="#BD9270"/>
    {[-.72,.72].map(x => <Box key={x} size={[.047,.17,.308]}
      pos={[x,-.083,-.159]} rot={[.35,0,0]} color="#695140"/>)}
    {[0,1,2,3,4].map(i => seed===2 && i===0 ? null : <Pot key={i} pos={[-.71+i*.345,.043,.045+((i+seed)%2)*.031]}
      radius={.095+((i+seed)%3)*.023} height={.13+((i+2*seed)%4)*.035}
      glaze={glazePalette[(i+seed)%glazePalette.length]} type={(i+seed)%3===2 ? 'bottle' : 'bowl'}
      colourMemory={colourMemory}/>)}
  </group>;
}

const FrontFrame = memo(function FrontFrame() {
  return <group>
    <Box size={[8.9,.22,.35]} pos={[.11,2.89,-.022]} color="#B7A58E"/>
    {[-4.19,-2.1,1.46,3.39,4.48].map((x,i) => <group key={x} position={[x,0,.04]}>
      <Box size={[.27,2.88,.37]} pos={[0,1.44,-.1]} color={plaster[i%4]}/>
      {Array.from({length:11},(_,j) => <Box key={j} size={[.26,.019,.007]}
        pos={[0,.18+j*.205,.09]} color={brick[(j+i)%5]} shadow={false}/>)}
      <Box size={[.36,.131,.40]} pos={[0,.115,-.074]} color="#978779"/>
    </group>)}
    <Box size={[3.3,.19,.28]} pos={[-.33,.49,.012]} color="#8F7B6A"/>
    <Box size={[3.48,.052,.42]} pos={[-.33,.62,.056]} color="#9E8873"/>
    <Box size={[3.48,.09,.34]} pos={[-.33,2.57,-.005]} color="#725045"/>
    {[-1.99,-.81,.29,1.37].map(x => <Box key={x} size={[.064,1.97,.13]} pos={[x,1.6,.005]} color="#775846"/>)}
    <Box size={[3.35,.062,.095]} pos={[-.31,1.89,.009]} color="#8D6C58"/>
    <group position={[-.36,2.75,.18]}>
      <Cyl r={.074} h={.1} color="#8B765E" />
      <Cyl r={.137} r2={.085} h={.093} pos={[0,-.10,0]} color="#8D7154" />
      <mesh layers={LAYER_FX} position={[0,-.156,0]} rotation-x={Math.PI/2}>
        <circleGeometry args={[.065,22]} />
        <meshBasicMaterial color="#FFE0AF" side={DoubleSide}/>
      </mesh>
    </group>
    <Box size={[3.76,.085,.8]} pos={[-.33,2.6,.39]} rot={[.14,0,0]} color="#8E6753"/>
    {Array.from({length:16},(_,i) => <Box key={i}
      size={[.219,.019,.12]} pos={[-2.09+i*.233,2.54,.806]} color={i%2?'#9E785D':'#73574B'} shadow={false}/>)}
  </group>;
});

function KeyRack({pos}: {pos:V3}) {
  return <group position={pos}>
    <Box size={[1.47,1.18,.075]} color="#8D7860"/>
    {Array.from({length:28},(_,i)=> {
      const x=-.59+(i%7)*.194, y=.42-Math.floor(i/7)*.256;
      return <group key={i} position={[x,y,.063]} rotation-z={(i%3-1)*.13}>
        <mesh layers={LAYER_FX}>
          <torusGeometry args={[.036,.012,7,12]}/>
          <meshStandardMaterial color={i%2 ? '#BFB09A' : '#AA9878'} roughness={.54}/>
        </mesh>
        <Box size={[.026,.126,.018]} pos={[0,-.095,0]} color="#B3A489" shadow={false}/>
        <Box size={[.054,.017,.018]} pos={[.013,-.136,0]} color="#B3A489" shadow={false}/>
      </group>;
    })}
  </group>;
}

function CeramicInterior({locksmith, colourMemory}: {locksmith:boolean; colourMemory:number}) {
  return <group>
    <Box size={[3.55,.14,2.5]} pos={[-.30,.012,-1.44]} color="#B89C7B"/>
    <Box size={[3.63,2.83,.14]} pos={[-.30,1.43,-2.78]} color={locksmith ? '#8D9B9B' : '#BA977B'}/>
    <Box size={[.13,2.83,2.78]} pos={[1.43,1.43,-1.39]} color="#8A7664"/>
    <Box size={[.13,2.83,2.78]} pos={[-2.1,1.43,-1.39]} color="#8A6E61"/>
    {Array.from({length:17},(_,i) => <Box size={[.013,.007,2.49]} key={i}
      pos={[-2.02+i*.207,.088,-1.44]} color={timber[i%4]} shadow={false}/>)}
    <Box size={[3.62,.11,.052]} pos={[-.31,.136,-2.68]} color="#8A6E55"/>
    {locksmith ? <>
      <KeyRack pos={[.02,1.63,-2.63]} />
      <Box size={[1.57,.047,.58]} pos={[-.40,.78,-1.75]} color="#A58367"/>
      <Box size={[1.53,.72,.51]} pos={[-.40,.397,-1.75]} color="#7E695D"/>
      {[-.97,-.44,.1].map(x => <group key={x} position={[x,.63,-1.478]}>
        <Box size={[.43,.19,.025]} color="#9F876C"/>
        <Box size={[.102,.027,.034]} pos={[0,-.004,.025]} color="#66574E"/>
      </group>)}
      <Cyl r={.10} r2={.066} h={.16} pos={[.04,.88,-1.54]} color="#698080"/>
      <Box size={[.20,.08,.14]} pos={[.17,.84,-1.65]} color="#847376"/>
    </> : <>
      {[.82,1.34,1.94].map((y,i)=><Shelf key={y} pos={[-.74,y,-2.32]} seed={i} colourMemory={colourMemory}/>)}
      <Shelf pos={[-.43,.72,-.59]} colourMemory={colourMemory} seed={2}/>
      <Wheel pos={[.72,.74,-1.4]} turn={0} radius={.29} imperfect={.2}/>
      <ApronRack pos={[.89,1.81,-2.62]} />
      <Cyl r={.102} r2={.09} h={.19} pos={[-1.08,.17,-2.25]} color="#A5694C" />
      <Cyl r={.123} r2={.098} h={.22} pos={[-.79,.183,-2.31]} color="#8D7864" />
    </>}
    <Cyl r={.036} h={.26} pos={[-.69,2.66,-1.35]} color="#705847"/>
    <Cyl r={.232} r2={.125} h={.103} pos={[-.69,2.46,-1.35]} color={locksmith?'#5C6E71':'#A88055'}/>
    <pointLight position={[-.64,2.28,-1.27]} color={locksmith ? '#B5D3DE' : '#FFC486'}
      intensity={locksmith ? 7.0 : 8.2} distance={4.2} decay={2}/>
    <pointLight position={[-.7,1.12,-.48]} color={locksmith ? '#AAAA9E' : '#FFCE9C'}
      intensity={locksmith ? 1.7 : 4.2} distance={2.4} decay={2}/>
  </group>;
}

const StreetNeighbors = memo(function StreetNeighbors() {
  return <group>
    <UrbanApartmentFacade pos={[-6.4,2.32,-.29]} width={4.8} height={4.6} seed={91} isNight={false} floors={2} cols={3}/>
    <UrbanApartmentFacade pos={[6.77,2.60,-.28]} width={4.6} height={5.18} seed={124} isNight={false} floors={2} cols={3}/>
    <OverheadWires spanX={14} y={4.9} zPositions={[.44,1.4]} sag={.31} />
    <Box size={[.071,3.15,.069]} pos={[3.57,1.58,2.36]} color="#514F58"/>
    <Box size={[.49,.07,.23]} pos={[3.4,3.16,2.36]} rot={[0,0,.06]} color="#6B6360"/>
    <mesh layers={LAYER_FX} position={[3.325,3.118,2.36]} rotation-x={Math.PI / 2}>
      <circleGeometry args={[.11,22]}/>
      <meshBasicMaterial side={DoubleSide} color="#FFDEAF"/>
    </mesh>
    <pointLight position={[3.36,2.99,2.36]} color="#FFE4BA" intensity={6.6} distance={4.7} />
    <Cyl r={.22} r2={.149} h={.29} pos={[-2.66,.16,.43]} color="#AA7965" />
    <Cyl r={.22} r2={.192} h={.059} pos={[-2.66,.31,.43]} color="#B08B75" />
    <PainterlyTree pos={[-2.66,.32,.43]} scale={.26} seed={24} mood="rainy" />
    <WoodenBench pos={[3.61,.012,.25]} span={1.39} />
    <Box size={[.45,.48,.4]} pos={[4.51,.26,.54]} color="#706763"/>
    <Box size={[.47,.055,.42]} pos={[4.51,.515,.54]} color="#826F61"/>
  </group>;
});

export function ShopStreet({time, locksmith=false, colourMemory=1, raining=true, door=0}: {
  time:number; locksmith?:boolean; colourMemory?:number; raining?:boolean; door?:number;
}) {
  return <group>
    <WetPavement />
    <StreetNeighbors />
    <OverShop />
    <CeramicInterior locksmith={locksmith} colourMemory={colourMemory}/>
    <FrontFrame />
    <Box size={[1.98,2.81,.24]} pos={[-3.19,1.4,-.116]} color="#A5968A"/>
    <Box size={[.86,2.45,.12]} pos={[-3.47,1.23,.08]} color="#8B8581"/>
    <Box size={[.75,1.89,.021]} pos={[-3.47,1.29,.151]} color="#6A6970"/>
    {Array.from({length:22},(_,i)=><Box key={i} size={[.742,.017,.025]}
      pos={[-3.47,.358+i*.087,.163]} color={i%3 ? '#8A8786' : '#807C7B'} shadow={false}/>)}
    <Box size={[1.09,.091,.25]} pos={[-3.47,2.52,.129]} color="#756C66"/>
    <Box size={[.99,.202,.145]} pos={[-3.47,.159,.174]} color="#867B72"/>
    <Box size={[.86,.047,.17]} pos={[-3.47,.047,.217]} color="#A19180"/>
    <Box size={[.175,2.81,1.28]} pos={[-2.218,1.4,-.35]} color="#8B766E"/>
    <Box size={[.13,.917,.263]} pos={[-3.913,1.44,.132]} color="#9A8C7E"/>
    <Box size={[1.02,2.81,.20]} pos={[3.966,1.4,-.10]} color="#8B7972"/>
    <Box size={[.70,1.26,.071]} pos={[3.96,1.71,.03]} color="#746B68"/>
    <Box size={[.59,1.14,.019]} pos={[3.96,1.71,.073]} color="#969C9C"/>
    {[1.37,1.71,2.05].map(y=><Box key={y} size={[.61,.052,.027]} pos={[3.96,y,.085]} color="#85776D"/>)}
    <WindowPane pos={[-.31,1.6,.042]} size={[3.29,1.83]} />
    <group position={[1.48,0,.019]} rotation-y={door}>
      <Box size={[.065,2.46,.106]} pos={[.012,1.24,0]} color="#846752"/>
      <Box size={[.065,2.46,.106]} pos={[1.00,1.24,0]} color="#846752"/>
      <Box size={[1.03,.103,.106]} pos={[.51,.08,0]} color="#846752"/>
      <Box size={[1.03,.087,.106]} pos={[.51,2.42,0]} color="#846752"/>
      <Box size={[1.03,.057,.104]} pos={[.51,1.11,0]} color="#92725B"/>
      <Cyl r={.044} h={.108} pos={[.91,1.025,.077]} rot={[Math.PI/2,0,0]} color="#B39B73"/>
      <WindowPane pos={[.51,1.77,.023]} size={[.91,1.21]} />
      <Box size={[.91,.911,.06]} pos={[.51,.57,-.014]} color={locksmith ? '#7C7B72' : '#997157'}/>
      <Box size={[.78,.031,.02]} pos={[.51,.57,.022]} color="#80634E"/>
    </group>
    {raining && <Rain time={time} />}
  </group>;
}

export const Hallway = memo(function Hallway() {
  return <group>
    <Box size={[6,.16,8]} pos={[0,-.087,-1.09]} color="#A29283" />
    <Box size={[.19,3.56,8]} pos={[-2.15,1.785,-1.09]} color="#A39994" />
    <Box size={[.20,3.56,8]} pos={[2.15,1.785,-1.09]} color="#8C8784" />
    <Box size={[4.16,3.56,.19]} pos={[0,1.785,-5.03]} color="#9A8979" />
    {Array.from({length:13},(_,i)=><Box size={[4.05,.008,.021]} pos={[0,.001,2.77-i*.59]}
      color="#7D6D65" shadow={false} key={i} />)}
    {[-1.39,-.63,.17,.95,1.67].map(x => <Box key={x} size={[.022,.009,7.9]}
      pos={[x,.002,-1.1]} color="#867871" shadow={false} />)}
    {[-1,1].map(s => <group key={s} position={[s*2.04,0,-1.05]}>
      <Box size={[.11,.14,7.98]} pos={[0,.086,0]} color="#756358" />
      <Box size={[.057,.08,7.98]} pos={[-s*.03,1.18,0]} color="#A39082" />
      {[-2.65,-.20,1.71].map((z,i)=><group key={z} position={[-s*.014,0,z]} rotation-y={-s*Math.PI/2}>
        <Box size={[.88,2.26,.071]} pos={[0,1.13,0]} color={i%2?'#876D57':'#90715D'} />
        <Box size={[.75,.045,.021]} pos={[0,1.34,.05]} color="#AE937A" />
        <Box size={[.37,.33,.029]} pos={[-.13,1.68,.045]} color="#AA9E88" />
        <Box size={[.09,.09,.09]} pos={[.28,1.08,.085]} color="#B29676" />
      </group>)}
    </group>)}
    <Box size={[1.26,.90,.15]} pos={[-.34,1.40,-4.87]} color="#7E6D60" />
    <Box size={[1.17,.81,.025]} pos={[-.34,1.40,-4.77]} color="#B0A092" />
    {Array.from({length:11},(_,i)=> <group key={i} position={[-.8+i%4*.31,1.67-Math.floor(i/4)*.253,-4.743]}
      rotation-z={(i%3-1)*.055}>
      <Box size={[.21,.19,.005]} color={i===6?'#D6BD98':'#C8C0AE'} shadow={false} />
      {[0,1,2].map(j=><Box key={j} size={[.14-j*.014,.005,.003]} pos={[.008,.05-j*.035,.004]}
        color="#947F72" shadow={false}/>)}
    </group>)}
    <WoodenBench pos={[1.32,.01,-3.74]} span={1.15}/>
    {[-3.46,-.55,2.4].map((z,i)=><group key={z} position={[0,3.16,z]}>
      <Box size={[1.42,.075,.20]} color="#797B79"/>
      <mesh layers={LAYER_FX} rotation-x={Math.PI/2} position-y={-.045}>
        <planeGeometry args={[1.26,.132]} />
        <meshBasicMaterial color={i===0?'#FFEACF':'#D4E2E1'} side={DoubleSide}/>
      </mesh>
      <pointLight position={[0,-.25,0]} color={i===0?'#FFE1B3':'#DEF3F1'} intensity={5.4} distance={5.6} />
    </group>)}
    <Box size={[.53,1.07,.15]} pos={[.56,1.53,-4.86]} color="#7F8F97"/>
    <Box size={[.49,.055,.06]} pos={[.56,1.13,-4.776]} color="#A69B85"/>
  </group>;
});

export function MemoryShelf({time, colourMemory}: {time:number; colourMemory:number}) {
  return <group>
    <Box size={[12,.16,14]} pos={[0,-.10,-2.4]} color="#706E78" />
    <Box size={[12,.019,.12]} pos={[0,-.001,-1.48]} color="#9B8C83" />
    {[-4.98,-2.93,-.88,1.17,3.22,5.27].map((x,i) => <group key={x} position={[x,0,-2.55-i*.12]}>
      <Box size={[1.74,2.7,.13]} pos={[0,1.37,-.22]} color={plaster[i%plaster.length]} />
      <Box size={[.061,2.79,.52]} pos={[-.86,1.4,0]} color="#776256" />
      <Box size={[.063,2.79,.52]} pos={[.86,1.4,0]} color="#806759" />
      {[.51,1.11,1.69,2.27].map((y,j) => <Shelf key={y} pos={[0,y,.047]}
        seed={i+j} colourMemory={.12 + colourMemory*.57}/>)}
    </group>)}
    <Box size={[2.6,.033,1.5]} pos={[.1,.007,-.28]} color="#756F77"/>
    <Pot pos={[.10,1.19 + .08*Math.sin(time),.22]} radius={.39} height={.34}
      glaze="#70B7AC" tilt={.035*Math.sin(time*1.25)} colourMemory={colourMemory}/>
    <pointLight position={[.4,2.28,.26]} color="#FFD3AD" intensity={4.6*colourMemory} distance={3.0}/>
    {[[-1.72,2.02,-.55],[-.76,1.74,-.13],[1.28,1.39,-.59],[2.3,2.08,-1.30]].map((pos,i)=>
      <Pot key={i} pos={pos.map((v,j)=>j===1 ? v + .08*Math.sin(.8*time+i) : v) as V3}
        type={i%3===0?'bottle':'bowl'} radius={.16+i*.027} height={.20+i*.031}
        glaze={glazePalette[i]} tilt={Math.sin(time+i*.5)*.12} colourMemory={colourMemory}/>)}
    <AtmosphericParticles3D variant="dust-motes" count={22} span={[8,3.4,7]}
      center={[0,1.45,-1.63]} time={time} seed={40}/>
  </group>;
}


export const looks = [
  {...glazedLook,saturation:1.09},
  exteriorLook,
  {...glazedLook,ambient:.16,aperture:.1},
  {...memoryLook,ambient:.18,aperture:.12},
  memoryLook,
  {...memoryLook,saturation:.9},
];
export const focus=[1.55,3.9,1.06,.94,2.16,3.3];
export const cameras:CamKeys[]=[
  {waypoints:[
    {at:0,pos:[-1.89,1.19,1.41],look:[-1.17,.85,-.63],fov:37},
    {at:.62,pos:[-1.68,.99,1.09],look:[-1.13,.86,-.62],fov:33},
    {at:1,pos:[-1.3,.95,.89],look:[-1.09,.89,-.61],fov:31},
  ],sway:.018},
  {waypoints: [
    {at:0,pos:[-5.32,1.86,5.28],look:[-1.62,1.26,.32],fov:47},
    {at:.45,pos:[-3.46,1.51,3.67],look:[-1.07,1.16,.72],fov:44},
    {at:1,pos:[-1.73,1.49,2.69],look:[-.77,1.14,.51],fov:40},
  ],sway:.035},
  {
    waypoints:[
      {at:0,pos:[-.52,1.27,.85],look:[-.24,.76,-.09],fov:38},
      {at:.42,pos:[.03,1.63,.56],look:[-.08,.76,-.04],fov:36},
      {at:1,pos:[.29,1.47,.21],look:[.05,.762,.03],fov:32},
    ],
    sway:.009,
  },
  {
    waypoints:[
      {at:0,pos:[.04,1.51,.21],look:[.02,.76,.05],fov:32},
      {at:.48,pos:[-.12,1.71,.31],look:[-.02,.76,.03],fov:34},
      {at:1,pos:[-.56,1.41,.69],look:[-.08,.79,-.01],fov:39},
    ],
    sway:.012,
  },
  {waypoints:[
    {at:0,pos:[.77,1.42,-1.55],look:[-.52,1.05,-3.68],fov:39},
    {at:.38,pos:[.48,1.38,-1.83],look:[-.54,1.04,-3.68],fov:38},
    {at:1,pos:[-.01,1.39,-2.31],look:[-.53,1.11,-3.67],fov:37},
  ],sway:.022},
  {waypoints:[
    {at:0,pos:[-3.67,2.52,2.85],look:[-.21,1.23,-1.66],fov:44},
    {at:.55,pos:[-1.81,1.89,2.61],look:[-.23,1.51,-1.66],fov:40},
    {at:1,pos:[-.31,1.48,2.01],look:[.03,1.48,-1.13],fov:37},
  ],sway:.035},
];

const inks = [
  '#406D8F',
  '#C8A14C',
  '#343337',
  '#547C73',
  '#638D8D',
  '#5EA29B',
];

function PaintJar({index}:{index:number}){
  const colour=inks[index];
  return <group position={[-.42+.13*index,.751,-.28]}>
    <Cyl
      r={.047}
      r2={.041}
      h={.092}
      pos={[0,.046,0]}
      color="#806D58"
    />
    <Cyl
      r={.044}
      h={.051}
      pos={[0,.049,0]}
      color="#D6C6A7"
    />
    <Cyl
      r={.043}
      h={.018}
      pos={[0,.096,0]}
      color="#B7A988"
    />
    <Cyl
      r={.038}
      h={.004}
      pos={[0,.106,0]}
      color={colour}
      rough={.26}
    />
    <Box
      size={[.031,.026,.008]}
      pos={[0,.052,.043]}
      color={colour}
    />
    <Cyl
      r={.046}
      h={.009}
      pos={[.036,.005,.095]}
      color="#AF9879"
    />
    <Cyl
      r={.039}
      h={.003}
      pos={[.036,.011,.095]}
      color={colour}
    />
  </group>;
}

function Thumbprint({i,u}:{i:number;u:number}){
  const wet=Math.min(1,Math.max(0,(u-.115*i)*4));
  const x=(i%3-1)*.11;
  const z=i<3?-.05:.046;
  return <group
    position={[x,.004,z]}
    rotation-y={.35+.13*Math.sin(i)}
    scale={[.05+.95*wet,1,1]}>
    {Array.from({length:8},(_,j)=>
      <Box
        key={j}
        size={[.069+.011*Math.sin(j*i+1),.001,.007]}
        pos={[.004*Math.cos(j),.0002*j,.006*j-.02]}
        color={inks[i]}
        shadow={false}
      />
    )}
    <Cyl
      r={.004}
      h={.001}
      pos={[.042,.001,.025]}
      color={inks[i]}
    />
  </group>;
}

function AddressForm(){
  return <group rotation-y={-.18}>
    <Box
      size={[.305,.003,.38]}
      pos={[0,0,0]}
      color="#E5D6B8"
    />
    <Box
      size={[.146,.001,.012]}
      pos={[0,.002,-.14]}
      color="#625D55"
    />
    <Box
      size={[.086,.001,.006]}
      pos={[0,.002,-.119]}
      color="#918777"
    />
    {Array.from({length:7},(_,i)=>
      <group key={i} position={[-.119,.002,-.087+i*.029]}>
        <Box
          size={[.237,.0006,.0017]}
          pos={[.119,0,.007]}
          color="#B8AC9B"
        />
        {Array.from({length:i===6?3:6},(_,j)=>
          <Box
            key={j}
            pos={[.016+j*.034,.0008,0]}
            size={[.022+Math.sin(i*3+j)*.006,.001,.005]}
            rot={[0,.08*Math.cos(j+i),0]}
            color="#646373"
          />
        )}
      </group>
    )}
    <group position={[.077,.004,.121]} rotation-y={-.22}>
      <mesh rotation-x={Math.PI/2}>
        <torusGeometry args={[.029,.002,6,24]}/>
        <meshBasicMaterial color="#A65144"/>
      </mesh>
      {[-1,1].map(side=>
        <Box
          key={side}
          pos={[0,.001,0]}
          size={[.042,.001,.005]}
          rot={[0,side*.77,0]}
          color="#A65144"
        />
      )}
    </group>
  </group>;
}

function PrintDesk({returned,u,time}:{returned:boolean;u:number;time:number}){
  const swing=.045*Math.sin(time*1.2);
  return <group>
    <Box
      size={[5,.12,5]}
      pos={[0,-.06,0]}
      color="#514942"
    />
    {Array.from({length:8},(_,i)=>
      <Box
        key={i}
        size={[1.72,.053,.116]}
        pos={[0,.723,-.41+i*.118]}
        color={timber[i%4]}
      />
    )}
    {[-.76,.76].map(x=>[-.33,.33].map(z=>
      <Box
        key={x+'-'+z}
        size={[.073,.697,.073]}
        pos={[x,.348,z]}
        color="#76593F"
      />
    ))}
    <group position={[-.57,.75,.05]} rotation-y={.24}>
      {Array.from({length:5},(_,i)=>
        <group key={i} position={[0,.023+i*.046,0]} rotation-y={.051*i}>
          <Box size={[.24,.043,.315]} color={['#65483F','#6D7A76','#4B545B'][i%3]}/>
          <Box size={[.237,.033,.317]} pos={[.004,0,0]} color="#CCBCA0"/>
        </group>
      )}
      <Pot pos={[0,.232,0]} radius={.073} height={.088} glaze="#739B92"/>
    </group>
    {[0,1,2].map(index=><PaintJar key={index} index={index}/>)}
    <group position={[.32,.762,.027]} rotation-y={.22}>
      {[-1,1].map(side=>
        <group key={side} position={[side*.019,0,.013*side]} rotation-y={.073*side}>
          <Cyl r={.008} h={.315} rot={[1.571,0,0]} color="#69442D"/>
          <Cyl r={.009} h={.04} pos={[0,0,-.154]} rot={[1.571,0,0]} color="#B79A74"/>
          <Cyl r={.002} r2={.009} h={.055} pos={[0,0,-.201]} rot={[1.571,0,0]} color="#414043"/>
        </group>
      )}
    </group>
    <group position={[-.006,.755,.06]} rotation-y={.1}>
      <Box size={[.39,.004,.24]} color="#E6D9BA"/>
      {Array.from({length:14},(_,i)=>
        <Cyl
          key={i}
          r={.004}
          h={.001}
          pos={[-.175+i*.027,.0025,-.109]}
          color="#8F7459"
        />
      )}
      {inks.map((_,i)=><Thumbprint key={i} i={i} u={returned?1:u}/>)}
    </group>
    {returned&&<group position={[.015,.771,.012]}><AddressForm/></group>}
    <group position={[.47,.75,-.29]}>
      <Cyl r={.129} h={.026} pos={[0,.013,0]} color="#395550"/>
      <Cyl r={.014} h={.49} pos={[0,.26,0]} color="#957354"/>
      <group position={[0,.51,0]} rotation-z={swing}>
        <Cyl r={.013} h={.398} pos={[-.164,.094,0]} rot={[0,0,1.04]} color="#805F49"/>
        <Cyl r={.124} r2={.052} h={.103} pos={[-.329,.136,0]} color="#38645F"/>
        <Cyl r={.107} h={.008} pos={[-.329,.084,0]} color="#FFE1BA" emissive="#FFD69B" emissiveIntensity={.68}/>
        <pointLight position={[-.329,.041,0]} color={returned?'#BED5EF':'#FFD297'} intensity={1.09} distance={1.28}/>
      </group>
    </group>
    <AtmosphericParticles3D
      variant="dust-motes"
      count={36}
      span={[1.5,.58,.87]}
      center={[0,1.04,0]}
      seed={165}
      time={time}
    />
  </group>;
}

export function Act1({i,u,time}:{i:number;u:number;time:number}){
  switch(i){
    case 0:return <>
      <ShopStreet time={time} raining={false}/>
      <Pot pos={displayBowl} radius={.179} height={.164} glaze="#45ABA1"/>
      <pointLight position={[-1.12,1.13,-.31]} intensity={.42+.23*u} distance={1.1} color="#FFE1AB"/>
    </>;
    case 1:return <>
      <ShopStreet time={time}/>
      <YoungWalk u={u} time={time}/>
    </>;
    case 2:return <PrintDesk returned={false} u={u} time={time}/>;
    case 3:return <PrintDesk returned u={u} time={time}/>;
    case 4:return <>
      <Hallway/>
      <Refused u={u} time={time}/>
    </>;
    default:return <MemoryShelf time={time} colourMemory={1-.97*Math.min(1,u*1.17)}/>;
  }
}

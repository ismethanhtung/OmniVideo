import {memo} from 'react';
import {Color, Vector2} from 'three';
import {LAYER_FX, type V3} from '../engine/Stage';
import {Box, Cyl} from '../engine/kit';

export const glazePalette = ['#86B6AD', '#BC7F65', '#CAA980', '#77889D', '#C5B6A0', '#926C62'];
const inert = new Color('#928981');

const bowlProfile = [
  [.015, 0], [.325, 0], [.350, .07], [.36, .13], [.54, .23], [.76, .42],
  [.94, .62], [1, .79], [.988, .835], [.913, .84], [.905, .78],
  [.84, .59], [.66, .415], [.48, .26], [.27, .15], [.015, .135],
];
const bottleProfile = [
  [.01, 0], [.52, 0], [.64, .09], [.83, .24], [.91, .48], [.89, .65],
  [.68, .84], [.37, .98], [.31, 1.22], [.35, 1.27], [.35, 1.31],
  [.258, 1.31], [.248, 1.21], [.27, .99], [.64, .80], [.76, .56],
  [.73, .32], [.50, .15], [.01, .12],
];
const profiles = [bowlProfile, bottleProfile].map(profile =>
  profile.map(([x, y]) => new Vector2(x, y))
);

interface PotProps {
  pos: V3;
  radius?: number;
  height?: number;
  glaze?: string;
  type?: 'bowl' | 'bottle';
  colourMemory?: number;
  tilt?: number;
}

export const Pot = memo(function Pot({
  pos, radius = .2, height = .18, glaze = '#86B6AD', type = 'bowl', colourMemory = 1, tilt = 0,
}: PotProps) {
  const pigment = new Color(glaze).lerp(inert, 1 - colourMemory);
  const rim = pigment.clone().lerp(new Color('#FCDFB3'), .25);
  const bowl = type === 'bowl';
  return (
    <group position={pos} rotation={[0, 0, tilt]} scale={[radius, height, radius]}>
      <mesh castShadow receiveShadow>
        <latheGeometry args={[profiles[bowl ? 0 : 1], 28]} />
        <meshStandardMaterial color={pigment} roughness={.48} metalness={.035} />
      </mesh>
      <mesh layers={LAYER_FX} position-y={bowl ? .809 : 1.281} rotation-x={Math.PI / 2}>
        <torusGeometry args={[bowl ? .956 : .316, .018, 6, 36]} />
        <meshStandardMaterial color={rim} roughness={.56} />
      </mesh>
      {bowl && <mesh layers={LAYER_FX} position-y={.21} rotation-x={Math.PI / 2}>
        <torusGeometry args={[.487, .013, 5, 28]} />
        <meshStandardMaterial color={rim} roughness={.72} />
      </mesh>}
    </group>
  );
});

const foldedPaper = '#E7D5AE';
export const Envelope = ({open = false}: {open?: boolean}) => (
  <group rotation-x={-.28}>
    <Box size={[.32, .20, .011]} color={foldedPaper} shadow={false} />
    <mesh position={[0,.027,.008]} rotation-z={Math.PI}>
      <circleGeometry args={[.13,3]} />
      <meshBasicMaterial color={open ? '#916457' : '#AB8262'} />
    </mesh>
    <Box size={[.049,.025,.006]} pos={[.109,-.052,.01]} color="#AC705F" shadow={false} />
    <Box size={[.102,.008,.003]} pos={[-.072,-.05,.01]} color="#866B57" shadow={false} />
    <Box size={[.077,.008,.003]} pos={[-.085,-.071,.01]} color="#A99171" shadow={false} />
  </group>
);

export const Wheel = ({
  pos, turn, radius = .33, imperfect = 0, includeClay = true,
}: {pos: V3; turn: number; radius?: number; imperfect?: number; includeClay?: boolean}) => (
  <group position={pos}>
    <Cyl r={.37} r2={.33} h={.055} pos={[0,-.051,0]} color="#594B48" />
    <Cyl r={.275} r2={.295} h={.48} pos={[0,-.304,0]} color="#857973" />
    <Cyl r={.34} r2={.35} h={.105} pos={[0,-.585,0]} color="#5F514A" />
    <Box size={[.18,.059,.11]} pos={[.26,-.48,.19]} color="#4A5556" />
    <Box size={[.10,.025,.075]} pos={[.26,-.433,.22]} color="#8D7771" />
    <group rotation-y={turn}>
      <Cyl r={radius} h={.036} pos={[0,.013,0]} color="#AC937E" />
      {[.12,.20,.27].map(r => <mesh key={r} layers={LAYER_FX} position-y={.037} rotation-x={Math.PI / 2}>
        <torusGeometry args={[r,.0025,5,32]} />
        <meshStandardMaterial color="#67524B" />
      </mesh>)}
      {Array.from({length:9}, (_, i) => {
        const angle = 1.16 * i;
        return <Box key={i} size={[.02 + (i%3)*.01,.003,.032]}
          pos={[Math.cos(angle)*(.21 + (i%3)*.033),.038,Math.sin(angle)*(.21 + (i%3)*.033)]}
          rot={[0,angle,0]} color={i%2 ? '#977464' : '#745246'} shadow={false} />;
      })}
      {includeClay && <Pot pos={[.033 * imperfect,.039,0]} radius={.14 + imperfect*.014}
        height={.21 - imperfect*.116} glaze="#AE7660" tilt={imperfect*.19} />}
    </group>
  </group>
);

export const WoodenBench = ({pos, span = 1.9}: {pos: V3; span?: number}) => (
  <group position={pos}>
    {[-.21,0,.21].map((z,i) => <Box key={z} size={[span,.05,.20]}
      pos={[0,.34,z]} color={['#A38264','#997857','#AF8B63'][i]} />)}
    {[-1,1].map(side => <group key={side} position={[side*(span*.43),0,0]}>
      {[-.207,.207].map(z => <Box key={z} size={[.071,.345,.079]} pos={[0,.17,z]}
        rot={[z*.24,0,-.035*side]} color="#6E5945" />)}
      <Box size={[.065,.049,.44]} pos={[0,.125,0]} color="#715740" />
      <Box size={[.057,.052,.433]} pos={[0,.266,0]} color="#7C6650" />
    </group>)}
    <Box size={[span*.87,.046,.091]} pos={[0,.127,0]} color="#78604A" />
  </group>
);

export const ApronRack = ({pos}: {pos: V3}) => (
  <group position={pos}>
    <Box size={[.33,.059,.062]} color="#684E3C" />
    {[-.10,.10].map((x,i)=><group key={x} position={[x,-.13,.023]} rotation-z={i ? -.07 : .075}>
      <Box size={[.012,.17,.012]} pos={[-.043,.054,.002]} color="#87786C" />
      <Box size={[.012,.16,.012]} pos={[.046,.05,.002]} color="#958173" />
      <Box size={[.17,.277,.025]} pos={[0,-.14,0]} color={i ? '#947563' : '#718582'} />
      <Box size={[.075,.089,.008]} pos={[.023,-.169,.015]} color={i ? '#856858' : '#627473'} />
      <Box size={[.158,.015,.008]} pos={[0,-.269,.014]} color="#C1A884" />
    </group>)}
  </group>
);

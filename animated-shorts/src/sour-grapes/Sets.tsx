import {memo} from 'react';
import {Box, Cyl} from '../engine/kit';
import {AtmosphericParticles3D, OverheadWires, PainterlyTree, UrbanApartmentFacade} from '../engine/ling/decor3d';
import {ApronRack, Pot, Wheel, WoodenBench, glazePalette} from './Ceramic';
import {FloorLine} from './setsAct1';
export {ShopStreet, glazedLook, marketLook, exteriorLook} from './setsAct1';
const MarketStructure = memo(function MarketStructure() {
  return <group>
    <Box size={[16,.18,12.6]} pos={[0,-.101,-1]} color="#A49D8E"/>
    {Array.from({length:21}, (_,i) => <FloorLine key={i} width={.011} depth={12.55}
      pos={[-7.55+i*.75,-.006,-1]} color="#81786E"/>)}
    {Array.from({length:12}, (_,i) => <FloorLine key={i} width={15.8} depth={.013}
      pos={[0,-.005,-6.6+i*1.03]} color="#797267"/>)}
    <UrbanApartmentFacade pos={[-4.31,2.85,-5.1]} width={5.71} height={5.69} seed={62}
      isNight={false} floors={3} cols={4}/>
    <UrbanApartmentFacade pos={[2.24,2.92,-5.3]} width={7.02} height={5.82} seed={37}
      isNight={false} floors={3} cols={4}/>
    <PainterlyTree pos={[3.71,.014,-3.98]} scale={1.15} seed={41} mood="sunny" />
    <PainterlyTree pos={[-3.81,.014,-3.2]} scale={.81} seed={47} mood="autumn" />
    <UrbanApartmentFacade pos={[-4.6,2.85,4.87]} rotY={Math.PI} width={6.2} height={5.69} seed={82}
      isNight={false} floors={3} cols={5}/>
    <UrbanApartmentFacade pos={[2.34,2.92,4.85]} rotY={Math.PI} width={8.04} height={5.82} seed={107}
      isNight={false} floors={3} cols={5}/>
    <Box size={[.15,2.35,7.7]} pos={[5.9,1.178,-.14]} color="#A89786"/>
    <Box size={[.09,.095,7.7]} pos={[5.788,.137,-.14]} color="#7D7068"/>
    {[-2.1,.4,2.26].map((z,index) => <group key={z} position={[5.76,0,z]} rotation-y={-Math.PI/2}>
      <Box size={[1.22,1.16,.072]} pos={[0,1.45,.035]} color={index%2 ? '#747983' : '#827C73'}/>
      <Box size={[1.03,.985,.023]} pos={[0,1.45,.085]} color={index%2 ? '#8F9490' : '#918579'}/>
      {[-.385,0,.385].map(x=><Box key={x} size={[.039,1.022,.035]} pos={[x,1.45,.102]} color="#6E6861"/>)}
      <Box size={[1.17,.062,.25]} pos={[0,.83,.111]} color="#9D8B79"/>
    </group>)}
    <Box size={[.37,.30,.38]} pos={[4.99,.151,-.87]} color="#A18467" />
    <Box size={[.26,.33,.318]} pos={[5.04,.469,-.89]} rot={[0,.24,0]} color="#796C60" />
    <Box size={[.40,.037,.406]} pos={[4.99,.299,-.87]} color="#8E755D" />
    <PainterlyTree pos={[5.51,.014,-1.91]} scale={.72} seed={213} mood="autumn" />
    {[-2.97,2.89].map((x,i) => <group key={x} position={[x,0,3.11]} rotation-y={i ? -.21 : .19}>
      <WoodenBench pos={[0,.013,.21]} span={1.44}/>
      <Box size={[1.34,.060,.60]} pos={[0,.69,.28]} color={i ? '#AD997D' : '#A17E65'}/>
      <Box size={[1.19,.316,.55]} pos={[0,.48,.28]} color={i ? '#867C6D' : '#96735B'}/>
      {[0,1,2,3,4].map(j => <Pot key={j} pos={[-.48+j*.24,.724,.28]}
        radius={.079+(j%2)*.013} height={.10+(j%3)*.035} glaze={glazePalette[(j+i)%6]}
        type={j%3?'bowl':'bottle'}/>)}
      {[-.68,.68].map(offset=><Cyl key={offset} r={.037} h={2.46}
        pos={[offset,1.25,.64]} color="#766A5B"/>)}
      <Box size={[1.53,.025,1.20]} pos={[0,2.44,.32]} rot={[.15,0,0]} color={i ? '#7E9290' : '#AD8B6C'}/>
    </group>)}
    <PainterlyTree pos={[3.47,.015,3.94]} scale={.84} seed={76} mood="sunny" />
    <PainterlyTree pos={[-4.91,.015,3.76]} scale={.91} seed={71} mood="autumn" />
    <OverheadWires y={5.44} spanX={13.9} zPositions={[-4.21,-2.9,3.32]} sag={.45} />
    {[-1.73,1.71].map(x => <group key={x} position={[x,0,-.46]}>
      <Cyl r={.042} h={2.51} pos={[0,1.27,0]} color="#767160"/>
      <Box size={[.11,.055,.11]} pos={[0,.049,0]} color="#77716A"/>
      <Box size={[.17,.071,.15]} pos={[0,2.48,0]} color="#8A7463"/>
    </group>)}
    {Array.from({length:14},(_,i) => <Box key={i} size={[.252,.022,1.93]}
      pos={[-1.639+i*.252,2.56,-.61]} rot={[.11,0,0]}
      color={i%2 ? '#D3B99B' : '#936F63'} shadow={false} />)}
    <Box size={[3.68,.231,.034]} pos={[.02,2.367,.338]} color="#AC846E"/>
    <Box size={[3.68,.020,.039]} pos={[.02,2.253,.339]} color="#C1A389"/>
    {Array.from({length:10},(_,i) => <Cyl key={i} r={.037} r2={.021} h={.075}
      pos={[-1.58+i*.354,2.34,.357]} color={i%2 ? '#9E7764' : '#C8A989'} />)}
    <Box size={[2.69,.069,.65]} pos={[-.14,.683,-1.532]} color="#A17B59"/>
    {[-1.23,1.07].flatMap(x=>[-1.79,-1.27].map(z=><Box key={`${x}:${z}`}
      size={[.063,.675,.061]} pos={[x,.336,z]} color="#7A6450"/>))}
    {[-.97,-.65,-.32,.085,.42,.80].map((x,i)=> <Pot key={x} pos={[x,.724,-1.55]}
      radius={.1+i%2*.036} height={.16+(i%3)*.036} glaze={glazePalette[i]} type={i%2?'bowl':'bottle'}/>)}
    <ApronRack pos={[-1.72,1.57,-1.43]}/>
    <WoodenBench pos={[.43,.012,1.49]} span={1.23}/>
    <WoodenBench pos={[-2.66,.012,-.47]} span={1.16}/>
    <Cyl r={.16} r2={.118} h={.29} pos={[1.10,.155,-.52]} color="#8D8276"/>
    <Cyl r={.147} h={.012} pos={[1.10,.293,-.52]} color="#647E8A"/>
    <Box size={[.34,.034,.27]} pos={[.98,.442,-.41]} rot={[0,.2,0]} color="#748A8C"/>
  </group>;
});

export function Market({time, turn, imperfection=0}: {time:number; turn:number; imperfection?:number}) {
  return <group>
    <MarketStructure />
    <Wheel pos={[-.29,.718,-.06]} turn={turn} imperfect={imperfection}/>
    <AtmosphericParticles3D variant="dust-motes" count={16} span={[6.1,2.2,4.4]}
      center={[.06,1.37,-.92]} time={time} seed={82}/>
  </group>;
}

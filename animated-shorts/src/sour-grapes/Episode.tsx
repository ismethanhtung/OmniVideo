import React from 'react';
import {AbsoluteFill, Freeze, Sequence, useCurrentFrame} from 'remotion';
import {Stage} from '../engine/Stage';
import {LingSubtitle} from '../engine/ling/fx2d';
import {FPS, sampleCue, spans} from './timeline';
import * as studio from './setsAct1';
import * as vineyard from './setsAct2';
import * as home from './setsAct3';
import * as market from './setsAct4';

const acts = [
  {...studio, Scene:studio.Act1},
  {...vineyard, Scene:vineyard.Act2},
  {...home, Scene:home.Act3},
  {...market, Scene:market.Act4},
];

function PsychologyConceptPlate({test,u}:{test:boolean;u:number}){
  const gold='#e6bf80';
  const ivory='#efe5d0';
  const swing=4*Math.sin(9*u);
  const drop=test?115*Math.min(1,Math.max(0,(u-.14)*2)):0;
  const jump=test?0:66*Math.pow(Math.max(0,Math.sin(u*12)),2);
  return <AbsoluteFill style={{
    background:'radial-gradient(ellipse at 38% 37%,#465559,#263438 55%,#12191e)',
    color:ivory,fontFamily:'Arial,sans-serif'}}>
    <svg viewBox="0 0 1280 720" style={{position:'absolute',inset:0}}>
      <rect x="53" y="53" width="1174" height="557" fill="none" stroke={gold} opacity=".36"/>
      <path d="M100 156H1180M598 194V558" stroke={gold} opacity=".5"/>
      <g fill={gold} fontSize="20" letterSpacing="4">
        <text x="102" y="118">HỒ SƠ TÂM LÝ HỌC</text>
        <text x="1178" y="118" textAnchor="end">JON ELSTER　/　{test?'02':'01'}</text>
      </g>
      <g stroke={ivory} strokeWidth="3" fill="none" strokeLinecap="round">
        <path d="M130 542Q329 526 540 542M172 555H411M482 531Q468 350 501 209Q342 235 160 202"/>
        <path d="M500 542Q484 351 515 193Q360 218 170 185"/>
        <g transform={`rotate(${swing} 362 214)`}>
          <path d={`M362 221q-20 12 0 ${35+drop}`} stroke={gold}/>
          <g transform={`translate(361 ${256+drop})`}>
            <path d="M0 0Q33 -39 78 -20Q55 23 0 0Z" fill="#739686"/>
            {[4,3,2,1].map((n,r)=>Array.from({length:n},(_,k)=>
              <circle key={k} cx={(k-(n-1)/2)*24} cy={r*21+13} r={13}
                stroke={gold} fill={test?'#984f4a':'#644a56'}/>))}
          </g>
        </g>
        <g transform={`translate(${test?33*u:0} ${-jump})`}>
          <path fill="#ae6043" d="M226 504Q124 523 127 402Q149 446 197 444Q225 446 238 481L270 445L256 392L291 413L319 382L317 425L353 434L298 454L279 493L270 532H257L255 498L241 529H222Z"/>
          <path d="M127 402Q149 446 197 444L172 458L180 471L141 466Q127 438 127 402" fill={ivory}/>
          <path d="M318 426L351 434L299 454L278 492L275 460Z" fill={ivory}/>
          <circle cx="303" cy="424" r="4" fill="#1d2929" stroke="none"/>
          <circle cx="350" cy="434" r="6" fill="#1d2929" stroke="none"/>
        </g>
      </g>
      <g transform={`translate(655 ${265+15*Math.exp(-u*10)})`} opacity={Math.min(1,6*u)}>
        <text fill={gold} fontSize="24" letterSpacing="2">{test?'MỘT CÂU HỎI':'ADAPTIVE PREFERENCES'}</text>
        <text y="81" fill={ivory} fontSize="51" fontFamily="Times New Roman" fontWeight="bold">
          {test?'Khi giàn nho hạ xuống':'Sở thích thích nghi'}
        </text>
        {(test?['Nếu bỏ đi điều từng cản mình,','bạn có còn muốn thử?']:['Khi một điều cứ ở ngoài tầm tay,','ta có thể dần thôi muốn nó.']).map((line,i)=>
          <text key={line} y={157+43*i} fontSize="29" fill={ivory}>{line}</text>)}
      </g>
    </svg>
  </AbsoluteFill>;
}

function CinematicFrame({shotIndex}:{shotIndex:number}){
  const frame=useCurrentFrame();
  const shot=spans[shotIndex];
  const {act,camera:i}=shot;
  const u=frame/(shot.frames-1);
  const time=(frame+shot.from)/FPS;
  const {Scene,looks,focus,cameras}=acts[act];
  const cue=sampleCue(shot,frame);
  return <AbsoluteFill style={{background:'#171d22'}}>
    {i===null
      ? <PsychologyConceptPlate u={u} test={shot.id==='experiment'}/>
      : <Stage look={looks[i]} cam={cameras[i]} dur={shot.frames} focus={focus[i]} quality="balanced">
          <Scene i={i} u={u} time={time}/>
        </Stage>}
    {cue && <LingSubtitle text={cue} bottom={28} size={31}/>}
  </AbsoluteFill>;
}

export const Film=()=> <AbsoluteFill>
  {spans.map((shot,index)=><Sequence key={shot.id} from={shot.from} durationInFrames={shot.frames}>
    <CinematicFrame shotIndex={index}/>
  </Sequence>)}
</AbsoluteFill>;

export function Stills(){
  const index=Math.min(spans.length-1,useCurrentFrame());
  const shot=spans[index];
  return <Freeze key={shot.id} frame={Math.round(shot.still*(shot.frames-1))}>
    <CinematicFrame shotIndex={index}/>
  </Freeze>;
}

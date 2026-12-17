import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Film,Stills} from './Episode';
import {FPS,totalFrames} from './timeline';
const format={width:1280,height:720,fps:FPS};
registerRoot(()=><>
  <Composition id="SourGrapes" component={Film} durationInFrames={totalFrames} {...format}/>
  <Composition id="SourGrapesStills" component={Stills} durationInFrames={400} {...format}/>
</>);

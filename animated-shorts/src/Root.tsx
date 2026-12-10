import React from "react";
import { Composition } from "remotion";
import { Episode20, StillsSequence20, totalFrames20 } from "./ep20/Episode";
import { Episode21, StillsSequence21, totalFrames21 } from "./ep21/Episode";
import { Episode22, StillsSequence22 } from "./ep22/Episode";
import { totalFrames22 } from "./ep22/spans";
import { Episode23, StillsSequence23 } from "./ep23/Episode";
import { totalFrames23 } from "./ep23/spans";
import { Episode24, StillsSequence24 } from "./ep24/Episode";
import { totalFrames24 } from "./ep24/spans";
import { Episode25, StillsSequence25 } from "./ep25/Episode";
import { totalFrames25 } from "./ep25/spans";
import { Episode26, StillsSequence26 } from "./ep26/Episode";
import { totalFrames26 } from "./ep26/spans";
import { Episode27, StillsSequence27 } from "./ep27/Episode";
import { totalFrames27 } from "./ep27/spans";
import { Episode28, StillsSequence28 } from "./ep28/Episode";
import { totalFrames28 } from "./ep28/spans";
import { Episode29, StillsSequence29 } from "./ep29/Episode";
import { totalFrames29 } from "./ep29/spans";
import { Episode30, StillsSequence30 } from "./ep30/Episode";
import { totalFrames30 } from "./ep30/spans";
import { Episode31, StillsSequence31 } from "./ep31/Episode";
import { totalFrames31 } from "./ep31/spans";
import { Episode32, StillsSequence32 } from "./ep32/Episode";
import { totalFrames32 } from "./ep32/spans";
import { Episode33, StillsSequence33 } from "./ep33/Episode";
import { totalFrames33 } from "./ep33/spans";
import { Episode34, StillsSequence34 } from "./ep34/Episode";
import { totalFrames34 } from "./ep34/spans";
import { Episode35, StillsSequence35 } from "./ep35/Episode";
import { totalFrames35 } from "./ep35/spans";
import { Episode36, StillsSequence36 } from "./ep36/Episode";
import { totalFrames36 } from "./ep36/spans";
import { Episode37, StillsSequence37 } from "./ep37/Episode";
import { totalFrames37 } from "./ep37/spans";
import { Episode38, StillsSequence38 } from "./ep38/Episode";
import { totalFrames38 } from "./ep38/spans";
import { Episode39, StillsSequence39 } from "./ep39/Episode";
import { totalFrames39 } from "./ep39/spans";
import { Episode40, StillsSequence40 } from "./ep40/Episode";
import { totalFrames40 } from "./ep40/spans";
import { Episode41, StillsSequence41 } from "./ep41/Episode";
import { totalFrames41 } from "./ep41/spans";
import { Episode42, StillsSequence42 } from "./ep42/Episode";
import { totalFrames42 } from "./ep42/spans";
import { Episode43, StillsSequence43 } from "./ep43/Episode";
import { totalFrames43 } from "./ep43/spans";
import { Episode44, StillsSequence44 } from "./ep44/Episode";
import { totalFrames44 } from "./ep44/spans";
import { Episode45, StillsSequence45 } from "./ep45/Episode";
import { totalFrames45 } from "./ep45/spans";
import { Episode46, StillsSequence46 } from "./ep46/Episode";
import { totalFrames46 } from "./ep46/spans";
import { Episode47, StillsSequence47 } from "./ep47/Episode";
import { totalFrames47 } from "./ep47/spans";
import { Episode48, StillsSequence48 } from "./ep48/Episode";
import { totalFrames48 } from "./ep48/spans";
import { Episode49, StillsSequence49 } from "./ep49/Episode";
import { totalFrames49 } from "./ep49/spans";
import { Episode50, StillsSequence50 } from "./ep50/Episode";
import { totalFrames50 } from "./ep50/spans";
import { Episode51, StillsSequence51 } from "./ep51/Episode";
import { totalFrames51 } from "./ep51/spans";
import { Episode52, StillsSequence52 } from "./ep52/Episode";
import { totalFrames52 } from "./ep52/spans";
import { Episode16, ShotStill16, StillsSequence16, stillsCount16, totalFrames16 } from "./ep16/Episode";

export const Root: React.FC = () => (
  <>
    <Composition id="Short20" component={Episode20} width={1280} height={720} fps={30} durationInFrames={totalFrames20(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills20" component={StillsSequence20} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short21" component={Episode21} width={1280} height={720} fps={30} durationInFrames={totalFrames21()} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills21" component={StillsSequence21} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short22" component={Episode22} width={1280} height={720} fps={30} durationInFrames={totalFrames22(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short22Fast" component={Episode22} width={1280} height={720} fps={15} durationInFrames={totalFrames22(15)} defaultProps={{ captions: true, quality: "draft" }} />
    <Composition id="Stills22" component={StillsSequence22} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short23" component={Episode23} width={1280} height={720} fps={30} durationInFrames={totalFrames23(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short23Master15" component={Episode23} width={1280} height={720} fps={15} durationInFrames={totalFrames23(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills23" component={StillsSequence23} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short24" component={Episode24} width={1280} height={720} fps={30} durationInFrames={totalFrames24(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short24Master15" component={Episode24} width={1280} height={720} fps={15} durationInFrames={totalFrames24(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills24" component={StillsSequence24} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short25" component={Episode25} width={1280} height={720} fps={30} durationInFrames={totalFrames25(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short25Master15" component={Episode25} width={1280} height={720} fps={15} durationInFrames={totalFrames25(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills25" component={StillsSequence25} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short26" component={Episode26} width={1280} height={720} fps={30} durationInFrames={totalFrames26(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short26Master15" component={Episode26} width={1280} height={720} fps={15} durationInFrames={totalFrames26(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills26" component={StillsSequence26} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short27" component={Episode27} width={1280} height={720} fps={30} durationInFrames={totalFrames27(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short27Master15" component={Episode27} width={1280} height={720} fps={15} durationInFrames={totalFrames27(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills27" component={StillsSequence27} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short28" component={Episode28} width={1280} height={720} fps={30} durationInFrames={totalFrames28(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short28Master15" component={Episode28} width={1280} height={720} fps={15} durationInFrames={totalFrames28(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills28" component={StillsSequence28} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short29" component={Episode29} width={1280} height={720} fps={30} durationInFrames={totalFrames29(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short29Master15" component={Episode29} width={1280} height={720} fps={15} durationInFrames={totalFrames29(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills29" component={StillsSequence29} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short30" component={Episode30} width={1280} height={720} fps={30} durationInFrames={totalFrames30(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short30Master15" component={Episode30} width={1280} height={720} fps={15} durationInFrames={totalFrames30(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills30" component={StillsSequence30} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short31" component={Episode31} width={1280} height={720} fps={30} durationInFrames={totalFrames31(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short31Master15" component={Episode31} width={1280} height={720} fps={15} durationInFrames={totalFrames31(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills31" component={StillsSequence31} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short32" component={Episode32} width={1280} height={720} fps={30} durationInFrames={totalFrames32(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short32Master15" component={Episode32} width={1280} height={720} fps={15} durationInFrames={totalFrames32(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills32" component={StillsSequence32} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short33" component={Episode33} width={1280} height={720} fps={30} durationInFrames={totalFrames33(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short33Master15" component={Episode33} width={1280} height={720} fps={15} durationInFrames={totalFrames33(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills33" component={StillsSequence33} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short34" component={Episode34} width={1280} height={720} fps={30} durationInFrames={totalFrames34(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short34Master15" component={Episode34} width={1280} height={720} fps={15} durationInFrames={totalFrames34(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills34" component={StillsSequence34} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short35" component={Episode35} width={1280} height={720} fps={30} durationInFrames={totalFrames35(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short35Master15" component={Episode35} width={1280} height={720} fps={15} durationInFrames={totalFrames35(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills35" component={StillsSequence35} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short36" component={Episode36} width={1280} height={720} fps={30} durationInFrames={totalFrames36(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short36Master15" component={Episode36} width={1280} height={720} fps={15} durationInFrames={totalFrames36(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills36" component={StillsSequence36} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short37" component={Episode37} width={1280} height={720} fps={30} durationInFrames={totalFrames37(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short37Master15" component={Episode37} width={1280} height={720} fps={15} durationInFrames={totalFrames37(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills37" component={StillsSequence37} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short38" component={Episode38} width={1280} height={720} fps={30} durationInFrames={totalFrames38(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short38Master15" component={Episode38} width={1280} height={720} fps={15} durationInFrames={totalFrames38(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills38" component={StillsSequence38} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short39" component={Episode39} width={1280} height={720} fps={30} durationInFrames={totalFrames39(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short39Master15" component={Episode39} width={1280} height={720} fps={15} durationInFrames={totalFrames39(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills39" component={StillsSequence39} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short40" component={Episode40} width={1280} height={720} fps={30} durationInFrames={totalFrames40(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short40Master15" component={Episode40} width={1280} height={720} fps={15} durationInFrames={totalFrames40(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills40" component={StillsSequence40} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short41" component={Episode41} width={1280} height={720} fps={30} durationInFrames={totalFrames41(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short41Master15" component={Episode41} width={1280} height={720} fps={15} durationInFrames={totalFrames41(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills41" component={StillsSequence41} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short42" component={Episode42} width={1280} height={720} fps={30} durationInFrames={totalFrames42(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short42Master15" component={Episode42} width={1280} height={720} fps={15} durationInFrames={totalFrames42(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills42" component={StillsSequence42} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short43" component={Episode43} width={1280} height={720} fps={30} durationInFrames={totalFrames43(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short43Master15" component={Episode43} width={1280} height={720} fps={15} durationInFrames={totalFrames43(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills43" component={StillsSequence43} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short44" component={Episode44} width={1280} height={720} fps={30} durationInFrames={totalFrames44(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short44Master15" component={Episode44} width={1280} height={720} fps={15} durationInFrames={totalFrames44(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills44" component={StillsSequence44} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short45" component={Episode45} width={1280} height={720} fps={30} durationInFrames={totalFrames45(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short45Master15" component={Episode45} width={1280} height={720} fps={15} durationInFrames={totalFrames45(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills45" component={StillsSequence45} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short46" component={Episode46} width={1280} height={720} fps={30} durationInFrames={totalFrames46(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short46Master15" component={Episode46} width={1280} height={720} fps={15} durationInFrames={totalFrames46(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills46" component={StillsSequence46} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short47" component={Episode47} width={1280} height={720} fps={30} durationInFrames={totalFrames47(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short47Master15" component={Episode47} width={1280} height={720} fps={15} durationInFrames={totalFrames47(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills47" component={StillsSequence47} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short48" component={Episode48} width={1280} height={720} fps={30} durationInFrames={totalFrames48(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short48Master15" component={Episode48} width={1280} height={720} fps={15} durationInFrames={totalFrames48(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills48" component={StillsSequence48} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short49" component={Episode49} width={1280} height={720} fps={30} durationInFrames={totalFrames49(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short49Master15" component={Episode49} width={1280} height={720} fps={15} durationInFrames={totalFrames49(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills49" component={StillsSequence49} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short50" component={Episode50} width={1280} height={720} fps={30} durationInFrames={totalFrames50(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short50Master15" component={Episode50} width={1280} height={720} fps={15} durationInFrames={totalFrames50(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills50" component={StillsSequence50} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short51" component={Episode51} width={1280} height={720} fps={30} durationInFrames={totalFrames51(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short51Master15" component={Episode51} width={1280} height={720} fps={15} durationInFrames={totalFrames51(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills51" component={StillsSequence51} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short52" component={Episode52} width={1280} height={720} fps={30} durationInFrames={totalFrames52(30)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Short52Master15" component={Episode52} width={1280} height={720} fps={15} durationInFrames={totalFrames52(15)} defaultProps={{ captions: true, quality: "balanced" }} />
    <Composition id="Stills52" component={StillsSequence52} width={1280} height={720} fps={30} durationInFrames={400} defaultProps={{ quality: "balanced" }} />
    <Composition id="Short16" component={Episode16} width={1280} height={720} fps={30} durationInFrames={totalFrames16(30)} defaultProps={{ captions: true, music: true, quality: "balanced" }} />
    <Composition id="Shot16" component={ShotStill16} width={1280} height={720} fps={30} durationInFrames={300} defaultProps={{ id: 1, quality: "balanced" }} />
    <Composition id="Stills16" component={StillsSequence16} width={1280} height={720} fps={30} durationInFrames={stillsCount16} defaultProps={{ previewFrame: 50, quality: "draft" }} />
  </>
);

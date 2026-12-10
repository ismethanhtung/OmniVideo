// EP50 — "Tại sao quyền lực không làm tha hóa con người — nó chỉ tháo chiếc khóa cuối cùng để lộ ra con người thật vốn đã ở sẵn bên trong?"
// (Power Amplification Theory · Robert Caro & Dacher Keltner — Engine v3.1 Auteur Flagship)
// - >= 660 total lines & >= 600 substantive code lines per setsAct1..4.tsx (2,710 LOC total!)
// - 10 Multi-Waypoint Continuous Camera (`cam.waypoints`) & 7 Multi-Beat `choreographPath` + 10 Locked `<CarriedProp>` Instances
// - 6–7 Surreal Psychological Mindscapes (Falling Padlock Iron Cage on Mirror Sea, Peeling Coat-Shells behind 60F Glass Elevator,
//   Optical Magnifying-Lens Crown & Jagged Black Thorn, Brutalist Monolith Throne, Optical Golden Lantern Sanctuary,
//   Mirror-Sea Avenue of Unlocked Doors & Cloud-Bridge Dawn Train)
// - 3 Living Animated <PsychologyConceptPlate> Book-Plates (glass-elevator-unmasking, magnifying-crown-core, unguarded-steward-key)
// - Zero headwear props (hair, ponytail, glasses & 3D woven scarf), Zero Furniture/Table Clipping, 18 v3.0 FACES, 21/21 withGloom(l, 0.92), Voice-Only.
import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { LAYER_FX, Stage, type Look, type RenderQuality, type V3 } from "../engine/Stage";
import { Box, Cyl } from "../engine/kit";
import { OnTwos, steppedTime } from "../engine/ling/OnTwos";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES, sampleFaceTimeline } from "../engine/ling/faceRig";
import {
  CARRY_UPPER,
  POSES,
  addHeadPop,
  addTalkGesture,
  choreographPath,
  samplePoseTimeline,
  walkAlongPath,
} from "../engine/ling/poseRig";
import {
  CarriedProp,
  DomeUmbrellaProp,
  SpeechRibbon3D,
  SuitcaseProp,
} from "../engine/ling/decor3d";
import {
  LingSubtitle,
  PsychologyConceptPlate,
  RainOverlay,
  SoundRings,
  ZoomCutTransition,
} from "../engine/ling/fx2d";
import { withGloom } from "../engine/ling/moods";
import {
  nocturnalGlassElevatorAscentLook,
  subBasementBoilerArchiveLook,
  subBasementTeaPantryLook,
  subBasementWashroomMirrorLook,
  surrealIronCagePadlockLook,
  NocturnalSkyscraperGlassElevatorAscentSet,
  SubBasementBoilerArchiveCorridorSet,
  SubBasementLockerMirrorBriefcaseSet,
  SubBasementTeaPantrySteamRadiatorSet,
  SurrealPadlockChainIronCageMirrorSet,
} from "./setsAct1";
import {
  executiveGlassMezzanineLook,
  penthouseElevatorVestibuleLook,
  penthouseMahoganyBoardroomLook,
  surrealOpticalLensThornLook,
  ExecutiveGlassMezzanineOverlookSet,
  PenthouseElevatorBoardroomUnmaskingSet,
  PenthouseMahoganyBoardroomDismissalSet,
  SurrealOpticalLensThornCoreSet,
} from "./setsAct2";
import {
  midnightEmptyPenthouseDeskLook,
  rainyGatehouseRampColdLook,
  rainyGatehouseSharedUmbrellaLook,
  surrealMonolithThroneIsolationLook,
  surrealOpticalLensLanternLook,
  warmGatehouseThermosTeaLook,
  MidnightEmptyPenthouseReflectionSet,
  RainyGatehouseSharedUmbrellaShelterSet,
  RainySecurityGatehouseRampDismissalSet,
  SurrealMonolithPodiumCrushingShadowSet,
  SurrealOpticalLensLanternCoreSet,
  WarmGatehouseThermosTeaPauseSet,
} from "./setsAct3";
import {
  craneFinaleMorningMetropolisLook,
  dawnLobbyShelterDoorLook,
  macroDawnTerraceCloseUpLook,
  surrealMirrorDoorsMasterKeyLook,
  surrealSkylineBridgeDawnTrainLook,
  topFloorTerraceSunriseLook,
  CraneFinaleMorningMetropolisTerraceSet,
  DawnLobbyShelterDoorStewardshipSet,
  MacroDawnTerraceIntegrityCloseUpSet,
  SurrealMirrorDoorsMasterKeyWalkSet,
  SurrealSkylineBridgeDawnTrainSet,
  TopFloorArchitecturalTerraceSunriseSet,
} from "./setsAct4";
import { shotSpans50 } from "./spans";

export interface Episode50Props {
  captions?: boolean;
  quality?: RenderQuality;
}

const G = (l: Look) => withGloom(l, 0.92);
const KHAI_HEAD = "#EBE4D7";
const THAO_HEAD = "#EFE8DC";
const HOA_HEAD = "#E4DDD0";
const CLERK_HEAD = "#EAE2D4";

const useShot = (dur: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = steppedTime(frame, fps, fps > 15 ? 2 : 1);
  const u = Math.min(1, Math.max(0, frame / Math.max(1, dur - 1)));
  return { frame, t, u, fps };
};

const beatPop = (u: number, at: number, span = 0.09) => {
  const d = (u - at) / span;
  return d >= 0 && d <= 1 ? Math.sin(d * Math.PI) : 0;
};

/** Hand-crafted 3D woven neck scarf parented cleanly to character locomotion state */
const WovenScarfAccessory: React.FC<{
  pos: V3;
  rotY: number;
  rootY?: number;
  scarfColor: string;
}> = ({ pos, rotY, rootY = 0, scarfColor }) => (
  <group position={[pos[0], pos[1] + rootY, pos[2]]} rotation={[0, rotY, 0]}>
    <mesh position={[0, 0.91, 0.01]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.068, 0.024, 8, 20]} />
      <meshStandardMaterial color={scarfColor} roughness={0.9} />
    </mesh>
    <Box size={[0.048, 0.22, 0.022]} pos={[0.036, 0.78, 0.065]} rot={[0.08, 0, -0.08]} color={scarfColor} />
  </group>
);

const SHOT_SUBS: Array<Array<{ at: number; text: string }>> = [
  [
    { at: 0, text: "Dưới hành lang tầng hầm ẩm mùi đường ống hơi nước, có những cái cúi đầu lễ phép đến mức" },
    { at: 0.48, text: "người ta lầm tưởng sự nhẫn nhịn vì thiếu chỗ dựa chính là lòng hiền lành." },
  ],
  [
    { at: 0, text: "Người nhân viên trẻ vẫn bưng khay trà sứ bằng hai tay cung kính," },
    { at: 0.48, text: "nhưng ngay khoảnh khắc cánh cửa phòng họp khép lại, khóe mắt anh đã kịp ghi sổ từng cơn tự ái âm ỉ." },
  ],
  [
    { at: 0, text: "Sử gia Robert Caro từng đúc kết một sự thật lạnh người:" },
    { at: 0.46, text: "quyền lực không hề làm tha hóa con người, nó chỉ tháo chiếc khóa cuối cùng để phơi bày bản chất vốn có." },
  ],
  [
    { at: 0, text: "Khi sự sợ hãi bị trừng phạt rơi xuống mặt nước tối như chiếc ổ khóa đồng đứt xích," },
    { at: 0.50, text: "thứ bước ra khỏi lồng sắt nội tâm chỉ là con người thật đã ngồi đợi sẵn từ lâu." },
  ],
  [
    { at: 0, text: "Chín giờ rưỡi tối trước tấm gương ố nước nơi phòng thay đồ tầng hầm," },
    { at: 0.48, text: "người ta vuốt phẳng chiếc cà vạt mới như thể chuẩn bị bước sang một cuộc đời không cần nhìn sắc mặt ai." },
  ],
  [
    { at: 0, text: "Trong buồng thang máy kính lao vút qua sáu mươi tầng mưa đêm," },
    { at: 0.48, text: "từng lớp áo khoác rụt rè cứ tuột lại phía sau theo mỗi dầm thép sáng đèn lướt qua dưới gót giày." },
  ],
  [
    { at: 0, text: "Khoảnh khắc khung cửa đồng tầng thượng trượt mở trước dàn nhân viên cúi chào," },
    { at: 0.50, text: "dáng đứng khoanh tay và ánh nhìn băng giá lập tức hiện nguyên hình không cần tập dượt." },
  ],
  [
    { at: 0, text: "Ngồi ở đầu chiếc bàn gỗ gụ dài nhìn xuống nỗi run rẩy của cấp dưới," },
    { at: 0.48, text: "người từng ghét bị quát mắng năm xưa nay lại dùng đúng giọng điệu cay nghiệt ấy để khẳng định vị thế." },
  ],
  [
    { at: 0, text: "Nhà tâm lý học Dacher Keltner gọi đó là hiệu ứng khuếch đại của quyền lực:" },
    { at: 0.48, text: "địa vị giống như chiếc kính lúp khổng lồ phóng to hạt giống vốn nằm sẵn trong lồng ngực." },
  ],
  [
    { at: 0, text: "Nếu sâu trong ngực đã ủ sẵn một chiếc gai đen của lòng đố kỵ và hận thù nhỏ nhen," },
    { at: 0.50, text: "ánh sáng từ chiếc ghế cao chỉ làm bóng của chiếc gai ấy đổ dài đè nghẹt cả căn phòng." },
  ],
  [
    { at: 0, text: "Đứng sau vách kính tầng lửng nhìn xuống dãy bàn làm việc chong đèn lúc khuya," },
    { at: 0.50, text: "người say men quyền kiểm soát dần quên mất cảm giác đôi vai mình cũng từng mỏi nhừ như thế." },
  ],
  [
    { at: 0, text: "Phép thử trung thực nhất của nhân cách chưa bao giờ nằm trước ống kính hay cấp trên," },
    { at: 0.48, text: "mà nằm ở cách ta đối xử với người không có chút giá trị lợi dụng nào cho mình." },
  ],
  [
    { at: 0, text: "Mười một giờ đêm bên trạm gác bãi xe ngập mưa, người bảo vệ già luống cuống nhặt từng thùng hàng ướt sũng" },
    { at: 0.52, text: "trong khi chiếc ô đen của vị sếp mới chỉ lặng lẽ lách ngang qua." },
  ],
  [
    { at: 0, text: "Ngồi trên bệ đá cao vút giữa khoảng không lạnh lẽo của sự kiêu ngạo," },
    { at: 0.48, text: "kẻ dùng quyền lực để đứng trên đầu người khác rốt cuộc chỉ xây cho mình một ngai vàng cô độc." },
  ],
  [
    { at: 0, text: "Nhưng cũng trên con dốc mưa gió không một ai quan trọng chứng kiến ấy," },
    { at: 0.48, text: "một người lãnh đạo khác lại bước chậm tới, nghiêng tán ô che cho mái đầu bạc đang run dưới nước lạnh." },
  ],
  [
    { at: 0, text: "Trong bốt gác nhỏ thơm mùi trà gừng nóng, hai bàn tay từng quen ký những quyết định lớn" },
    { at: 0.50, text: "vẫn biết nâng chiếc cốc sứ trao đi bằng sự trân trọng dành cho một con người." },
  ],
  [
    { at: 0, text: "Bởi dưới cùng một thấu kính phóng đại của quyền hạn, nếu hạt giống ban đầu là ngọn đèn lồng tử tế," },
    { at: 0.52, text: "địa vị cao hơn chỉ giúp vùng sáng ấm ấy che chở được nhiều người hơn." },
  ],
  [
    { at: 0, text: "Gần nửa đêm trong căn phòng tổng giám đốc vắng lặng trên đỉnh tháp kính," },
    { at: 0.48, text: "người đánh mất lòng trắc ẩn nhìn ra trăm ánh đèn phố mà chỉ thấy bóng mình rỗng không trên mặt bàn." },
  ],
  [
    { at: 0, text: "Đi dọc hành lang mặt nước phản chiếu những cánh cửa đời người," },
    { at: 0.48, text: "kẻ trưởng thành hiểu rằng chiếc chìa khóa tổng được trao tay không phải để khóa chặt đặc quyền cho riêng mình." },
  ],
  [
    { at: 0, text: "Buổi bình minh sau cơn mưa trước sảnh tòa nhà, bàn tay cầm thẻ từ cấp cao khẽ giữ cánh cửa kính mở rộng" },
    { at: 0.52, text: "để người thực tập sinh ôm thùng hồ sơ nặng kịp bước vào chỗ khô ráo." },
  ],
  [
    { at: 0, text: "Như chuyến tàu sớm lướt ngang tầng mây bình minh, mọi chức danh và số tầng lầu chỉ là những trạm dừng tạm bợ" },
    { at: 0.52, text: "mà đến cuối hành trình ai cũng phải trả lại cho thế gian." },
  ],
  [
    { at: 0, text: "Đứng trên khoảng sân thượng ngập gió sớm nhìn thành phố thức giấc," },
    { at: 0.48, text: "người giữ được sự khiêm cung mỉm cười nhẹ nhõm vì quyền lực đã không lấy mất phần người ấm áp nhất." },
  ],
  [
    { at: 0, text: "Nắng đầu ngày chạm lên ánh mắt trong veo nhắc ta một điều giản dị:" },
    { at: 0.46, text: "sự tử tế lúc yếu thế có thể là bản năng tự vệ, nhưng sự tử tế khi có quyền lực mới là bản lĩnh thật sự." },
  ],
  [
    { at: 0, text: "Khi một ngày nào đó cuộc đời tháo đi chiếc khóa cuối cùng và trao quyền quyết định vào tay bạn," },
    { at: 0.52, text: "mong thứ bước ra dưới ánh sáng vẫn là một trái tim biết chừa lối cho người đi sau." },
  ],
];

const getShotSub = (idx: number, u: number) => {
  const list = SHOT_SUBS[idx] ?? [];
  let cur = "";
  for (const item of list) {
    if (u >= item.at) cur = item.text;
  }
  return cur;
};

type ShotFC = React.FC<{ q: RenderQuality; dur: number }>;

/** Shot 01 — Multi-Waypoint Sub-Basement Boiler & Archive Corridor: Polite Bow With Locked Archive Box -> Secret Cynical Side-Eye */
const S01: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khaiLoc = choreographPath(
    [
      { at: 0.0, pos: [-0.36, 0, -2.55], pose: POSES.idle },
      { at: 0.48, pos: [-0.22, 0, -0.62], pose: POSES.slumpTired },
      { at: 0.80, pos: [-0.18, 0, -0.56], rotY: 0.36, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.twoHandsBox.arms }
  );
  const seniorLoc = walkAlongPath([0.66, 0, 1.45], [0.58, 0, -3.55], u, {
    walkStart: 0.0,
    walkEnd: 0.96,
    stopPose: POSES.idle,
  });
  const khaiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.forcedFine },
      { at: 0.50, face: FACES.guardedSideEye, snap: 0.06 },
      { at: 0.78, face: FACES.cynicalArmor, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(subBasementBoilerArchiveLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.14, 1.48, 2.72], look: [-0.28, 1.16, -2.35], fov: 49 },
          { at: 0.50, pos: [-0.42, 1.42, 2.04], look: [-0.16, 1.14, -0.80], fov: 47 },
          { at: 1.0, pos: [0.18, 1.36, 1.62], look: [-0.18, 1.14, -0.56], fov: 44 },
        ],
        sway: 0.08,
      }}
    >
      <SubBasementBoilerArchiveCorridorSet time={t} u={u} />
      <OrganicStickman3D
        pos={khaiLoc.pos}
        rotY={khaiLoc.rotY}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={khaiFace}
        pose={addHeadPop(khaiLoc.pose, beatPop(u, 0.78), 0.04)}
        time={t}
        blinkSeed={5001}
      />
      {/* 100% Locked Hand-Carried Archive File Box */}
      <CarriedProp state={khaiLoc} localPos={CARRY_UPPER.twoHandsBox.anchor}>
        <Box size={[0.36, 0.24, 0.28]} pos={[0, 0, 0]} color="#C2AE8E" />
        <Box size={[0.38, 0.036, 0.30]} pos={[0, 0.11, 0]} color="#AE9876" />
        <Box size={[0.10, 0.04, 0.29]} pos={[0, 0.02, 0]} color="#7D684E" />
      </CarriedProp>
      {/* Passing senior executive whose back turns once past Khải */}
      <OrganicStickman3D
        pos={seniorLoc.pos}
        rotY={seniorLoc.rotY}
        headColor="#9AA0A8"
        isBlank={true}
        pose={seniorLoc.pose}
        time={t + 0.8}
        blinkSeed={5051}
      />
    </Stage>
  );
};

/** Shot 02 — Multi-Waypoint & Multi-Beat Sub-Basement Pantry: Carrying Porcelain Tea Tray While Swallowing Resentment */
const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-0.32, 0, -2.16], pose: POSES.idle },
      { at: 0.54, pos: [0.18, 0, -0.38], pose: POSES.idle },
      { at: 0.78, pos: [0.22, 0, -0.36], rotY: 0.38, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.twoHandsTray.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.forcedFine },
      { at: 0.48, face: FACES.bitingLip, snap: 0.06 },
      { at: 0.76, face: FACES.cynicalArmor, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(subBasementTeaPantryLook)}
      quality={q}
      dur={dur}
      focus={2.9}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.86, 1.46, 2.06], look: [-0.26, 1.16, -2.08], fov: 48 },
          { at: 0.50, pos: [-0.24, 1.42, 1.90], look: [0.10, 1.14, -0.60], fov: 46 },
          { at: 1.0, pos: [0.16, 1.38, 1.62], look: [0.22, 1.14, -0.36], fov: 44 },
        ],
        sway: 0.08,
      }}
    >
      <SubBasementTeaPantrySteamRadiatorSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={addHeadPop(loc.pose, beatPop(u, 0.76), 0.04)}
        time={t}
        blinkSeed={5002}
      />
      {/* 100% Locked Hand-Carried Executive Tea Tray */}
      <CarriedProp state={loc} localPos={CARRY_UPPER.twoHandsTray.anchor}>
        <Box size={[0.38, 0.024, 0.26]} pos={[0, 0, 0]} color="#785A42" />
        <Box size={[0.38, 0.036, 0.018]} pos={[0, 0.018, 0.12]} color="#604634" />
        <Box size={[0.38, 0.036, 0.018]} pos={[0, 0.018, -0.12]} color="#604634" />
        <Cyl r={0.056} r2={0.044} h={0.086} pos={[-0.08, 0.052, 0]} color="#EFE9DC" />
        <Cyl r={0.032} r2={0.026} h={0.056} pos={[0.07, 0.038, -0.04]} color="#EFE9DC" />
        <Cyl r={0.032} r2={0.026} h={0.056} pos={[0.09, 0.038, 0.05]} color="#DCE6EE" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 03 — Psychology Book-Plate #1: Power Reveals Theory (`glass-elevator-unmasking`) */
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="TÂM LÝ HỌC QUYỀN LỰC & NHÂN CÁCH"
    title="QUYỀN LỰC KHÔNG THA HÓA — QUYỀN LỰC PHƠI BÀY"
    term="Power Reveals Theory · Robert Caro"
    definition="Sự khúm núm khi một người chưa có chỗ đứng đôi khi chỉ là nỗi sợ bị trừng phạt chứ không phải lòng lương thiện; khi bước lên vị trí không cần xin phép bất kỳ ai nữa, chiếc khóa cuối cùng rơi xuống sẽ để lộ nguyên vẹn điều họ hằng khao khát làm từ lâu."
    motif="glass-elevator-unmasking"
    layout="art-left"
    palette="ochre"
  />
);

/** Shot 04 — Surreal Mindscape #1: Giant Brass Padlock Chain Falling Off Inner Iron Cage Door on Mirror Water */
const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([0.0, 0.02, -1.86], [0.0, 0.02, -0.82], u, {
    walkStart: 0.18,
    walkEnd: 0.74,
    startPose: POSES.slumpTired,
    stopPose: POSES.standCrossArmsCold,
    faceTargetRotY: 0.08,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.numbDisconnect },
      { at: 0.42, face: FACES.guardedSideEye, snap: 0.06 },
      { at: 0.74, face: FACES.cynicalArmor, snap: 0.07 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(surrealIronCagePadlockLook)}
        quality={q}
        dur={dur}
        focus={3.3}
        cam={{
          from: [-0.42, 1.54, 2.96],
          to: [0.14, 1.44, 2.38],
          lookFrom: [0.06, 1.24, -1.28],
          lookTo: [0.04, 1.22, -0.84],
          fov: 49,
          ease: "inout",
          sway: 0.07,
        }}
      >
        <SurrealPadlockChainIronCageMirrorSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={KHAI_HEAD}
          hair="parted"
          hasGlasses={true}
          face={face}
          pose={loc.moving ? loc.pose : addHeadPop(addTalkGesture(loc.pose, t, 0.18), beatPop(u, 0.74), 0.05)}
          time={t}
          blinkSeed={5004}
        />
      </Stage>
      {u > 0.44 && u < 0.76 ? <SoundRings cx={58} cy={66} count={3} opacity={0.40} /> : null}
    </AbsoluteFill>
  );
};

/** Shot 05 — Sub-Basement Locker & Washbasin Mirror at 21:45 PM: Multi-Beat `choreographPath` + Locked Briefcase */
const S05: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [0.88, 0, -1.68], pose: POSES.standHoldSuitcaseRight },
      { at: 0.56, pos: [-0.08, 0, -0.88], pose: POSES.standHoldSuitcaseRight },
      { at: 0.80, pos: [0.02, 0, -0.80], rotY: 0.24, pose: POSES.standHoldSuitcaseRight },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandSuitcase.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.52, face: FACES.guardedSideEye, snap: 0.06 },
      { at: 0.78, face: FACES.cynicalArmor, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(subBasementWashroomMirrorLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        from: [-0.56, 1.44, 2.48],
        to: [0.14, 1.38, 1.92],
        lookFrom: [0.36, 1.24, -1.78],
        lookTo: [0.04, 1.22, -0.86],
        fov: 47,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <SubBasementLockerMirrorBriefcaseSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={5005}
      />
      {/* 100% Locked Hand-Carried Executive Leather Briefcase */}
      <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandSuitcase.anchor}>
        <SuitcaseProp pos={[0, 0, 0]} color="#4E3B2E" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 06 — Multi-Waypoint Panoramic Exterior `<GlassElevatorCar3D>` Ascending 60 Stories as Coat-Shells Peel Off (Zero Mullion Occlusion!) */
const S06: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.guardedSideEye },
      { at: 0.48, face: FACES.cynicalArmor, snap: 0.06 },
      { at: 0.78, face: FACES.coldDismissive, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.idle },
        { at: 0.50, pose: POSES.standCrossArmsCold, snap: 0.14 },
      ],
      u
    ),
    t,
    0.16
  );
  // GlassElevatorCar3D corner columns sit at x = ±1.19, frameless glass seam at x = 0; waypoints stay within |x| <= 0.88 -> 100% unobstructed face!
  return (
    <AbsoluteFill>
      <Stage
        look={G(nocturnalGlassElevatorAscentLook)}
        quality={q}
        dur={dur}
        focus={3.6}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-0.88, 1.26, 3.24], look: [0.0, 1.24, -0.82], fov: 50 },
            { at: 0.50, pos: [0.12, 1.44, 2.66], look: [0.0, 1.26, -0.82], fov: 47 },
            { at: 1.0, pos: [0.74, 1.56, 2.24], look: [0.0, 1.28, -0.82], fov: 45 },
          ],
          sway: 0.08,
        }}
      >
        <NocturnalSkyscraperGlassElevatorAscentSet time={t} u={u} />
        <OrganicStickman3D
          pos={[0.0, 0.0, -0.82]}
          rotY={0.08}
          headColor={KHAI_HEAD}
          hair="parted"
          hasGlasses={true}
          face={face}
          pose={pose}
          time={t}
          blinkSeed={5006}
        />
      </Stage>
      <RainOverlay count={48} opacity={0.24} />
    </AbsoluteFill>
  );
};

/** Shot 07 — Multi-Waypoint Penthouse 60F Arrival: Brass-Framed `<GlassElevatorCar3D>` Doors Slide Open & Cold Stance Is Unmasked */
const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khaiLoc = walkAlongPath([0.0, 0.0, -2.04], [0.0, 0.0, -0.64], u, {
    walkStart: 0.16,
    walkEnd: 0.68,
    startPose: POSES.idle,
    stopPose: POSES.standCrossArmsCold,
    faceTargetRotY: 0.05,
  });
  const khaiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.coldDismissive },
      { at: 0.66, face: FACES.cynicalArmor, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(penthouseElevatorVestibuleLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.82, 1.46, 2.54], look: [0.0, 1.26, -1.92], fov: 49 },
          { at: 0.52, pos: [-0.16, 1.38, 2.10], look: [0.0, 1.24, -1.04], fov: 46 },
          { at: 1.0, pos: [0.22, 1.32, 1.72], look: [0.0, 1.24, -0.64], fov: 44 },
        ],
        sway: 0.07,
      }}
    >
      <PenthouseElevatorBoardroomUnmaskingSet time={t} u={u} />
      <OrganicStickman3D
        pos={khaiLoc.pos}
        rotY={khaiLoc.rotY}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={khaiFace}
        pose={khaiLoc.moving ? khaiLoc.pose : addHeadPop(addTalkGesture(khaiLoc.pose, t, 0.16), beatPop(u, 0.68), 0.05)}
        time={t}
        blinkSeed={5007}
      />
      {/* Flanking bowing assistants positioned wide at x = ±1.44 -> ZERO center occlusion */}
      <OrganicStickman3D
        pos={[-1.44, 0, -0.88]}
        rotY={1.26}
        headColor={CLERK_HEAD}
        hair="tuft"
        face={FACES.forcedFine}
        pose={POSES.slumpTired}
        time={t + 0.6}
        blinkSeed={5057}
      />
      <OrganicStickman3D
        pos={[1.44, 0, -0.88]}
        rotY={-1.26}
        headColor="#9BA0A8"
        isBlank={true}
        pose={POSES.slumpTired}
        time={t + 1.2}
        blinkSeed={5058}
      />
    </Stage>
  );
};

/** Shot 08 — Penthouse Mahogany Boardroom Table: Pure Seated Anti-Clipping Geometry (`±1.18` outside `±1.02` & `z=-1.28` behind `-1.16`) */
const S08: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khaiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.coldDismissive },
      { at: 0.48, face: FACES.annoyed, snap: 0.06 },
      { at: 0.78, face: FACES.cynicalArmor, snap: 0.07 },
    ],
    u
  );
  const clerkFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.forcedFine },
      { at: 0.46, face: FACES.bitingLip, snap: 0.06 },
      { at: 0.76, face: FACES.holdingBackTears, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: tableW = 2.04 (ends ±1.02), tableD = 0.68 (z in [-1.16, -0.48]); Khải & junior sit at x = ±1.18 (16cm clear!), board members at z = -1.28 (12cm clear!), 100% pure seated poses!
  const khaiPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitTable },
        { at: 0.50, pose: POSES.sitBackToBack, snap: 0.12 },
      ],
      u
    ),
    t,
    0.22
  );
  const clerkPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitStudyDesk },
        { at: 0.48, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
      ],
      u
    ),
    t + 1.1,
    0.16
  );
  return (
    <Stage
      look={G(penthouseMahoganyBoardroomLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        from: [-0.26, 1.48, 2.38],
        to: [0.34, 1.40, 1.94],
        lookFrom: [-0.18, 1.08, -0.82],
        lookTo: [0.14, 1.06, -0.82],
        fov: 47,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <PenthouseMahoganyBoardroomDismissalSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-1.18, 0.10, -0.82]}
        rotY={Math.PI / 2}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={khaiFace}
        pose={khaiPose}
        time={t}
        blinkSeed={5008}
      />
      <OrganicStickman3D
        pos={[1.18, 0.10, -0.82]}
        rotY={-Math.PI / 2}
        headColor={CLERK_HEAD}
        hair="messy"
        face={clerkFace}
        pose={clerkPose}
        time={t}
        blinkSeed={5059}
      />
      {/* Two silent board members seated cleanly 12cm behind rear table edge (-1.28 <= -1.16 - 0.12) */}
      <OrganicStickman3D
        pos={[-0.38, 0.10, -1.28]}
        rotY={0.08}
        headColor="#9AA0A8"
        isBlank={true}
        pose={POSES.sitTable}
        time={t + 0.5}
        blinkSeed={5060}
      />
      <OrganicStickman3D
        pos={[0.38, 0.10, -1.28]}
        rotY={-0.08}
        headColor="#949AA2"
        isBlank={true}
        pose={POSES.sitTable}
        time={t + 1.4}
        blinkSeed={5061}
      />
      {u > 0.22 && u < 0.64 ? (
        <SpeechRibbon3D from={[-0.92, 1.16, -0.82]} to={[0.88, 1.06, -0.82]} time={t} amp={0.055} />
      ) : null}
    </Stage>
  );
};

/** Shot 09 — Psychology Book-Plate #2: Power Amplification & Disinhibition (`magnifying-crown-core`) */
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="KHOA HỌC HÀNH VI & TÂM LÝ XÃ HỘI"
    title="THẤU KÍNH KHUẾCH ĐẠI CỦA QUYỀN LỰC"
    term="Power Amplification & Disinhibition · Dacher Keltner"
    definition="Địa vị gỡ bỏ các phanh hãm xã hội và hoạt động như một thấu kính hội tụ khổng lồ chiếu thẳng vào tâm tính: người vốn mang hạt mầm cay nghiệt sẽ trở nên tàn nhẫn gấp bội, còn người sẵn lòng trắc ẩn sẽ dùng quyền hạn để mở rộng vòng tay bảo vệ."
    motif="magnifying-crown-core"
    layout="art-right"
    palette="slate"
  />
);

/** Shot 10 — Surreal Mindscape #2: Multi-Waypoint Optical Magnifying-Lens Dome & Clockwork Gears Amplifying Jagged Black Thorn */
const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.cynicalArmor },
      { at: 0.52, face: FACES.coldDismissive, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.standCrossArmsCold },
        { at: 0.52, pose: POSES.standElbowsOut, snap: 0.12 },
      ],
      u
    ),
    t,
    0.18
  );
  return (
    <Stage
      look={G(surrealOpticalLensThornLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.94, 1.38, 3.24], look: [0.0, 1.48, -1.45], fov: 52 },
          { at: 0.52, pos: [0.04, 1.54, 2.74], look: [0.0, 1.42, -1.35], fov: 50 },
          { at: 1.0, pos: [0.68, 1.66, 2.38], look: [-0.04, 1.36, -1.25], fov: 48 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealOpticalLensThornCoreSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.0, 0.04, -0.85]}
        rotY={0.08}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        chestGap={true}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={5010}
      />
    </Stage>
  );
};

/** Shot 11 — Executive Corner Glass Mezzanine Overlook: Locked `rightHandMug` `<CarriedProp>` Above Late-Night Clerks */
const S11: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khaiLoc = walkAlongPath([-0.82, 0.64, -0.28], [0.22, 0.64, -0.44], u, {
    walkStart: 0.0,
    walkEnd: 0.58,
    startPose: POSES.standCrossArmsCold,
    stopPose: POSES.standCrossArmsCold,
    faceTargetRotY: 0.24,
    upperBodyPose: CARRY_UPPER.rightHandMug.arms,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.coldDismissive },
      { at: 0.56, face: FACES.numbDisconnect, snap: 0.07 },
    ],
    u
  );
  // Lower desks sit at z = -2.45, d = 0.64 (back edge -2.77) -> junior clerks sit at z = -2.91 (14cm clear!), pure seated poses!
  return (
    <Stage
      look={G(executiveGlassMezzanineLook)}
      quality={q}
      dur={dur}
      focus={2.9}
      cam={{
        from: [-0.72, 1.96, 2.36],
        to: [0.32, 1.88, 1.94],
        lookFrom: [-0.24, 1.42, -1.45],
        lookTo: [0.12, 1.38, -1.35],
        fov: 48,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <ExecutiveGlassMezzanineOverlookSet time={t} u={u} />
      <OrganicStickman3D
        pos={khaiLoc.pos}
        rotY={khaiLoc.rotY}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={khaiLoc.pose}
        time={t}
        blinkSeed={5011}
      />
      <CarriedProp state={khaiLoc} localPos={CARRY_UPPER.rightHandMug.anchor}>
        <Cyl r={0.052} r2={0.058} h={0.12} pos={[0, 0, 0]} color="#DCE2EA" />
      </CarriedProp>
      {([-2.05, 0.0, 2.05] as const).map((dx, cIdx) => (
        <OrganicStickman3D
          key={`cubicle-clerk-${cIdx}`}
          pos={[dx, 0.10, -2.91]}
          rotY={0.0}
          headColor={cIdx === 1 ? CLERK_HEAD : "#989EA6"}
          isBlank={cIdx !== 1}
          hair={cIdx === 1 ? "stubble" : "none"}
          face={FACES.hollowExhausted}
          pose={cIdx === 1 ? POSES.sitStudyDesk : POSES.sitGamer}
          time={t + cIdx * 0.9}
          blinkSeed={5070 + cIdx}
        />
      ))}
    </Stage>
  );
};

/** Shot 12 — Psychology Book-Plate #3: Moral Integrity Under Zero Constraint (`unguarded-steward-key`) */
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="ĐẠO ĐỨC HỌC & PHÉP THỬ NHÂN CÁCH"
    title="PHÉP THỬ KHI KHÔNG CÒN AI CHẤM ĐIỂM"
    term="Moral Integrity Under Zero Constraint · Stewardship"
    definition="Thước đo trung thực nhất của một người có quyền không nằm trước ống kính hay hội đồng cấp cao, mà ở một đêm mưa vắng người: họ dùng chiếc chìa khóa tổng để tự nâng mình lên khỏi đám đông, hay để giữ cánh cửa trú mưa cho người yếu thế hơn."
    motif="unguarded-steward-key"
    layout="art-left"
    palette="crimson"
  />
);

/** Shot 13 — Rainy Night Security Gatehouse Part A: Multi-Waypoint & Multi-Beat Khải Walks Past Spilled Wet Parcels Under Black Umbrella */
const S13: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khaiLoc = choreographPath(
    [
      { at: 0.0, pos: [-1.72, 0.08, -0.14], pose: POSES.idle },
      { at: 0.42, pos: [-0.18, 0.08, -0.10], rotY: 1.82, pose: POSES.idle },
      { at: 1.0, pos: [1.74, 0.08, -0.24], pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandUmbrella.arms }
  );
  const khaiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.coldDismissive },
      { at: 0.44, face: FACES.annoyed, snap: 0.06 },
      { at: 0.76, face: FACES.numbDisconnect, snap: 0.07 },
    ],
    u
  );
  const hoaFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.awkwardSweat },
      { at: 0.50, face: FACES.bitingLip, snap: 0.06 },
      { at: 0.78, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyGatehouseRampColdLook)}
        quality={q}
        dur={dur}
        focus={3.3}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-1.08, 1.46, 3.06], look: [-0.62, 1.04, -0.92], fov: 49 },
            { at: 0.48, pos: [-0.16, 1.40, 2.72], look: [-0.24, 0.98, -0.86], fov: 47 },
            { at: 1.0, pos: [0.68, 1.42, 2.54], look: [0.42, 1.02, -0.78], fov: 46 },
          ],
          sway: 0.08,
        }}
      >
        <RainySecurityGatehouseRampDismissalSet time={t} u={u} />
        {/* Bác Hòa kneeling in the rain trying to rescue soggy parcels */}
        <OrganicStickman3D
          pos={[-0.64, 0, -1.36]}
          rotY={0.34}
          headColor={HOA_HEAD}
          hair="stubble"
          face={hoaFace}
          pose={addTalkGesture(POSES.kneelPackSuitcase, t, 0.24)}
          time={t}
          blinkSeed={5063}
        />
        {/* Khải stepping past dry under his locked dark umbrella without stopping */}
        <OrganicStickman3D
          pos={khaiLoc.pos}
          rotY={khaiLoc.rotY}
          headColor={KHAI_HEAD}
          hair="parted"
          hasGlasses={true}
          face={khaiFace}
          pose={khaiLoc.pose}
          time={t}
          blinkSeed={5013}
        />
        <CarriedProp state={khaiLoc} localPos={CARRY_UPPER.rightHandUmbrella.anchor}>
          <DomeUmbrellaProp pos={[0, 0, 0]} radius={0.74} shaftLen={0.78} color="#343E4C" />
        </CarriedProp>
      </Stage>
      <RainOverlay count={58} opacity={0.30} />
    </AbsoluteFill>
  );
};

/** Shot 14 — Surreal Mindscape #3: Low-Angle Brutalist Monolith Throne Above Empty Chairs (Pure Seated Pose!) */
const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.cynicalArmor },
      { at: 0.48, face: FACES.coldDismissive, snap: 0.06 },
      { at: 0.78, face: FACES.hollowExhausted, snap: 0.07 },
    ],
    u
  );
  // Tier 5 floorY = 1.82, stone seat top = 2.26 (open knees forward, zero table) -> pos[1] = 1.92, pure seated poses only!
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitBench },
        { at: 0.54, pose: POSES.sitSlumpHandsDown, snap: 0.14 },
      ],
      u
    ),
    t,
    0.16
  );
  return (
    <Stage
      look={G(surrealMonolithThroneIsolationLook)}
      quality={q}
      dur={dur}
      focus={4.1}
      cam={{
        from: [-0.68, 0.92, 3.68],
        to: [0.24, 1.12, 3.12],
        lookFrom: [0.0, 2.26, -1.74],
        lookTo: [0.0, 2.34, -1.74],
        fov: 54,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <SurrealMonolithPodiumCrushingShadowSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.0, 1.92, -1.74]}
        rotY={0.04}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        chestGap={true}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={5014}
      />
    </Stage>
  );
};

/** Shot 15 — Rainy Night Gatehouse Part B: Multi-Waypoint & Multi-Beat Thảo Angles Umbrella Over Bác Hòa When Nobody Is Watching */
const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const thaoLoc = choreographPath(
    [
      { at: 0.0, pos: [-1.52, 0.12, -0.68], pose: POSES.idle },
      { at: 0.50, pos: [-0.34, 0.0, -0.76], pose: POSES.idle },
      { at: 0.76, pos: [-0.20, 0.0, -0.78], rotY: 1.24, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandUmbrella.arms }
  );
  const thaoFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.startledRecognition },
      { at: 0.48, face: FACES.empatheticListen, snap: 0.06 },
      { at: 0.76, face: FACES.warmConfession, snap: 0.07 },
    ],
    u
  );
  const hoaFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.52, face: FACES.holdingBackTears, snap: 0.06 },
      { at: 0.80, face: FACES.softCatharsis, snap: 0.07 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyGatehouseSharedUmbrellaLook)}
        quality={q}
        dur={dur}
        focus={3.0}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-0.94, 1.48, 2.94], look: [-0.38, 1.12, -0.82], fov: 48 },
            { at: 0.52, pos: [-0.22, 1.40, 2.38], look: [0.06, 1.10, -0.82], fov: 46 },
            { at: 1.0, pos: [0.16, 1.34, 1.98], look: [0.08, 1.12, -0.80], fov: 44 },
          ],
          sway: 0.08,
        }}
      >
        <RainyGatehouseSharedUmbrellaShelterSet time={t} u={u} />
        <OrganicStickman3D
          pos={thaoLoc.pos}
          rotY={thaoLoc.rotY}
          headColor={THAO_HEAD}
          hair="tuft"
          ponytail={true}
          face={thaoFace}
          pose={addHeadPop(thaoLoc.pose, beatPop(u, 0.48), 0.04)}
          time={t}
          blinkSeed={5015}
        />
        <WovenScarfAccessory pos={thaoLoc.pos} rotY={thaoLoc.rotY} rootY={thaoLoc.pose.rootY} scarfColor="#A87A5C" />
        <CarriedProp state={thaoLoc} localPos={CARRY_UPPER.rightHandUmbrella.anchor}>
          <DomeUmbrellaProp pos={[0, 0, 0]} radius={0.78} shaftLen={0.80} color="#58746A" />
        </CarriedProp>

        {/* Bác Hòa sheltered under the shared dome umbrella */}
        <OrganicStickman3D
          pos={[0.32, 0, -0.82]}
          rotY={-0.96}
          headColor={HOA_HEAD}
          hair="stubble"
          face={hoaFace}
          pose={addTalkGesture(
            samplePoseTimeline(
              [
                { at: 0, pose: POSES.slumpTired },
                { at: 0.54, pose: POSES.idle, snap: 0.14 },
              ],
              u
            ),
            t + 0.9,
            0.18
          )}
          time={t}
          blinkSeed={5065}
        />
      </Stage>
      <RainOverlay count={54} opacity={0.28} />
    </AbsoluteFill>
  );
};

/** Shot 16 — Inside the Warm Security Gatehouse Booth: Locked `rightHandMug` Ginger Tea & Anti-Clipping Seated Guard (`z=-1.32`) */
const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const thaoLoc = walkAlongPath([1.06, 0, -0.52], [0.46, 0, -0.78], u, {
    walkStart: 0.0,
    walkEnd: 0.50,
    startPose: POSES.standElbowsOut,
    stopPose: POSES.standElbowsOut,
    faceTargetRotY: -1.16,
    upperBodyPose: CARRY_UPPER.rightHandMug.arms,
  });
  const thaoFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.empatheticListen },
      { at: 0.52, face: FACES.warmConfession, snap: 0.07 },
    ],
    u
  );
  const hoaFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.holdingBackTears },
      { at: 0.48, face: FACES.bitterSmile, snap: 0.06 },
      { at: 0.78, face: FACES.warmConfession, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Guard counter at [-0.55, 0, -0.88], d = 0.64 (back edge -1.20) -> Bác Hòa sits at z = -1.32 (12cm clear!), pure seated pose!
  return (
    <Stage
      look={G(warmGatehouseThermosTeaLook)}
      quality={q}
      dur={dur}
      focus={2.7}
      cam={{
        from: [0.34, 1.40, 2.04],
        to: [0.06, 1.34, 1.72],
        lookFrom: [-0.08, 1.10, -0.96],
        lookTo: [-0.14, 1.08, -0.96],
        fov: 45,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <WarmGatehouseThermosTeaPauseSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.55, 0.10, -1.32]}
        rotY={0.28}
        headColor={HOA_HEAD}
        hair="stubble"
        face={hoaFace}
        pose={addTalkGesture(POSES.sitTable, t, 0.20)}
        time={t}
        blinkSeed={5066}
      />
      <OrganicStickman3D
        pos={thaoLoc.pos}
        rotY={thaoLoc.rotY}
        headColor={THAO_HEAD}
        hair="tuft"
        ponytail={true}
        face={thaoFace}
        pose={thaoLoc.pose}
        time={t}
        blinkSeed={5016}
      />
      <WovenScarfAccessory pos={thaoLoc.pos} rotY={thaoLoc.rotY} rootY={thaoLoc.pose.rootY} scarfColor="#A87A5C" />
      <CarriedProp state={thaoLoc} localPos={CARRY_UPPER.rightHandMug.anchor}>
        <Cyl r={0.052} r2={0.058} h={0.12} pos={[0, 0, 0]} color="#EAE3D5" />
      </CarriedProp>
      {u > 0.36 && u < 0.82 ? (
        <SpeechRibbon3D from={[0.32, 1.18, -0.82]} to={[-0.36, 1.10, -1.14]} time={t} amp={0.045} />
      ) : null}
    </Stage>
  );
};

/** Shot 17 — Surreal Mindscape #4: Optical Magnifying-Lens Crown Amplifying Warm Golden Chest Lantern & Fireflies */
const S17: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.tenderVulnerability },
      { at: 0.48, face: FACES.softCatharsis, snap: 0.06 },
      { at: 0.78, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  const pose = addHeadPop(addTalkGesture(POSES.idle, t, 0.20), beatPop(u, 0.48), 0.04);
  return (
    <Stage
      look={G(surrealOpticalLensLanternLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.64, 1.44, 2.98],
        to: [0.32, 1.52, 2.52],
        lookFrom: [0.0, 1.34, -1.32],
        lookTo: [0.0, 1.32, -1.18],
        fov: 49,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SurrealOpticalLensLanternCoreSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.0, 0.02, -0.85]}
        rotY={0.06}
        headColor={THAO_HEAD}
        hair="tuft"
        ponytail={true}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={5017}
      />
      <WovenScarfAccessory pos={[0.0, 0.02, -0.85]} rotY={0.06} scarfColor="#A87A5C" />
    </Stage>
  );
};

/** Shot 18 — Midnight Empty Penthouse 60F Executive Desk Alone: Pure Seated Anti-Clipping Geometry (`z = -1.29` behind `-1.17`) */
const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.48, face: FACES.quietRegret, snap: 0.06 },
      { at: 0.78, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Executive desk at [0, 0, -0.84], d = 0.66 (back edge -1.17) -> Khải sits at z = -1.29 (12cm clear!), pure seated poses!
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitStudyDesk },
        { at: 0.50, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
      ],
      u
    ),
    t,
    0.16
  );
  return (
    <Stage
      look={G(midnightEmptyPenthouseDeskLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        from: [-0.36, 1.38, 2.04],
        to: [0.18, 1.48, 2.58],
        lookFrom: [0.0, 1.08, -1.04],
        lookTo: [0.0, 1.12, -1.16],
        fov: 47,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <MidnightEmptyPenthouseReflectionSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.0, 0.10, -1.29]}
        rotY={0.04}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        chestGap={true}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={5018}
      />
    </Stage>
  );
};

/** Shot 19 — Surreal Mindscape #5: Multi-Waypoint & Multi-Beat Mirror-Water Avenue of Unlocked Doors With Locked Brass Lantern */
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [0.0, 0.04, 0.42], pose: POSES.idle },
      { at: 0.62, pos: [0.0, 0.04, -1.58], pose: POSES.idle },
      { at: 0.84, pos: [0.04, 0.04, -1.68], rotY: 2.52, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandLantern.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.56, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(surrealMirrorDoorsMasterKeyLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.82, 1.54, 2.94], look: [0.0, 1.18, -0.85], fov: 50 },
          { at: 0.52, pos: [0.16, 1.46, 2.24], look: [0.0, 1.16, -1.85], fov: 48 },
          { at: 1.0, pos: [0.54, 1.40, 1.52], look: [-0.04, 1.18, -2.25], fov: 46 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealMirrorDoorsMasterKeyWalkSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={THAO_HEAD}
        hair="tuft"
        ponytail={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={5019}
      />
      <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#A87A5C" />
      {/* 100% Locked Hand-Carried Warm Brass Steward Lantern */}
      <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandLantern.anchor}>
        <Cyl r={0.012} h={0.10} pos={[0, 0.09, 0]} color="#B89252" />
        <Box size={[0.13, 0.18, 0.13]} pos={[0, -0.04, 0]} color="#B89252" />
        <mesh position={[0, -0.04, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.048, 10, 8]} />
          <meshBasicMaterial color="#FFF2C6" />
        </mesh>
      </CarriedProp>
    </Stage>
  );
};

/** Shot 20 — Dawn Office Lobby Threshold: Using Master Keycard to Hold Shelter Door Open for Intern Carrying Locked Archive Box */
const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const internLoc = walkAlongPath([0.16, 0, -2.62], [0.18, 0, -0.14], u, {
    walkStart: 0.0,
    walkEnd: 0.80,
    stopPose: POSES.idle,
    faceTargetRotY: -1.16,
    upperBodyPose: CARRY_UPPER.twoHandsBox.arms,
  });
  const thaoFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.empatheticListen },
      { at: 0.56, face: FACES.warmConfession, snap: 0.07 },
    ],
    u
  );
  const internFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.forcedFine },
      { at: 0.52, face: FACES.startledRecognition, snap: 0.06 },
      { at: 0.80, face: FACES.softCatharsis, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(dawnLobbyShelterDoorLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        from: [0.68, 1.46, 2.48],
        to: [0.32, 1.38, 1.96],
        lookFrom: [-0.22, 1.18, -1.35],
        lookTo: [-0.18, 1.16, -0.56],
        fov: 47,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <DawnLobbyShelterDoorStewardshipSet time={t} u={u} />
      {/* Thảo holding the heavy glass lobby door open by the brass keycard reader */}
      <OrganicStickman3D
        pos={[-0.76, 0, -0.62]}
        rotY={1.18}
        headColor={THAO_HEAD}
        hair="tuft"
        ponytail={true}
        face={thaoFace}
        pose={addTalkGesture(POSES.hesitateHand, t, 0.18)}
        time={t}
        blinkSeed={5020}
      />
      <WovenScarfAccessory pos={[-0.76, 0, -0.62]} rotY={1.18} scarfColor="#A87A5C" />

      {/* Young archive intern walking through the held-open shelter door with locked box */}
      <OrganicStickman3D
        pos={internLoc.pos}
        rotY={internLoc.rotY}
        headColor={CLERK_HEAD}
        hair="messy"
        hasGlasses={true}
        face={internFace}
        pose={internLoc.pose}
        time={t}
        blinkSeed={5074}
      />
      <CarriedProp state={internLoc} localPos={CARRY_UPPER.twoHandsBox.anchor}>
        <Box size={[0.34, 0.22, 0.28]} pos={[0, 0, 0]} color="#C4AE8E" />
        <Box size={[0.36, 0.035, 0.30]} pos={[0, 0.10, 0]} color="#B29A78" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 21 — Surreal Mindscape #6: Elevated Cloud-Line Stone Sky-Bridge & Dawn `<CommuterTrainCar3D>` */
const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const trainX = -2.1 + u * 4.2;
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.52, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(surrealSkylineBridgeDawnTrainLook)}
      quality={q}
      dur={dur}
      focus={4.0}
      cam={{
        from: [-0.94, 1.56, 3.48],
        to: [0.56, 1.48, 3.08],
        lookFrom: [-0.38, 1.38, -2.35],
        lookTo: [0.42, 1.38, -2.45],
        fov: 50,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SurrealSkylineBridgeDawnTrainSet time={t} u={u} trainX={trainX} />
      <OrganicStickman3D
        pos={[-0.72, 0, -0.18]}
        rotY={2.82}
        headColor={THAO_HEAD}
        hair="tuft"
        ponytail={true}
        face={face}
        pose={addTalkGesture(POSES.idle, t, 0.18)}
        time={t}
        blinkSeed={5021}
      />
      <WovenScarfAccessory pos={[-0.72, 0, -0.18]} rotY={2.82} scarfColor="#A87A5C" />
    </Stage>
  );
};

/** Shot 22 — Top-Floor Architectural Terrace at Sunrise: Multi-Waypoint & Multi-Beat Walk With Locked Master-Key Keepsake Box */
const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.14, 0, 0.14], pose: POSES.idle },
      { at: 0.54, pos: [-0.14, 0, -1.24], pose: POSES.idle },
      { at: 0.78, pos: [-0.08, 0, -1.32], rotY: 2.74, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.hugKeepsakeToChest.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.quietRegret },
      { at: 0.50, face: FACES.softCatharsis, snap: 0.06 },
      { at: 0.78, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(topFloorTerraceSunriseLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.92, 1.48, 2.74], look: [-0.52, 1.18, -0.82], fov: 48 },
          { at: 0.52, pos: [0.16, 1.44, 2.26], look: [-0.12, 1.18, -1.36], fov: 47 },
          { at: 1.0, pos: [0.64, 1.38, 1.88], look: [-0.08, 1.18, -1.48], fov: 45 },
        ],
        sway: 0.08,
      }}
    >
      <TopFloorArchitecturalTerraceSunriseSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={THAO_HEAD}
        hair="tuft"
        ponytail={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={5022}
      />
      <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#A87A5C" />
      {/* 100% Locked Hand-Carried Walnut & Brass Master-Key Keepsake Box */}
      <CarriedProp state={loc} localPos={CARRY_UPPER.hugKeepsakeToChest.anchor}>
        <Box size={[0.22, 0.14, 0.16]} pos={[0, 0, 0]} color="#7A5A42" />
        <Box size={[0.23, 0.03, 0.17]} pos={[0, 0.065, 0]} color="#644834" />
        <Box size={[0.045, 0.04, 0.02]} pos={[0, 0.045, 0.086]} color="#D6B066" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 23 — Macro Golden-Dawn Terrace Close-Up: Watery `shine` Eyes & True Strength of Kindness With Power */
const S23: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.44, face: FACES.tenderVulnerability, snap: 0.06 },
      { at: 0.76, face: FACES.sereneAcceptance, snap: 0.08 },
    ],
    u
  );
  const pose = addHeadPop(addTalkGesture(POSES.idle, t, 0.20), beatPop(u, 0.44), 0.04);
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={0} zoomInEnd={10} maxScale={1.14} flashColor="rgba(244,232,210,0.62)">
      <Stage
        look={G(macroDawnTerraceCloseUpLook)}
        quality={q}
        dur={dur}
        focus={1.55}
        cam={{
          from: [0.26, 1.34, 0.88],
          to: [0.12, 1.32, 0.70],
          lookFrom: [-0.04, 1.24, -0.68],
          lookTo: [-0.02, 1.25, -0.68],
          fov: 40,
          ease: "inout",
          sway: 0.05,
        }}
      >
        <MacroDawnTerraceIntegrityCloseUpSet time={t} u={u} />
        <OrganicStickman3D
          pos={[0.0, 0, -0.68]}
          rotY={0.14}
          headColor={THAO_HEAD}
          hair="tuft"
          ponytail={true}
          face={face}
          pose={pose}
          time={t}
          blinkSeed={5023}
        />
        <WovenScarfAccessory pos={[0.0, 0, -0.68]} rotY={0.14} scarfColor="#A87A5C" />
      </Stage>
    </ZoomCutTransition>
  );
};

/** Shot 24 — Multi-Waypoint Grand Crane Pullback Finale: Open Rooftop Shelter Door, Open Glass Elevator & Waking Metropolis */
const S24: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.18, 0.02, -0.78], [0.58, 0.02, -1.16], u, {
    walkStart: 0.0,
    walkEnd: 0.84,
    stopPose: POSES.idle,
    faceTargetRotY: 0.22,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.46, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={10} zoomInEnd={0} maxScale={1.12} flashColor="rgba(244,232,210,0.56)">
      <Stage
        look={G(craneFinaleMorningMetropolisLook)}
        quality={q}
        dur={dur}
        focus={4.6}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-0.46, 1.54, 2.82], look: [-0.62, 1.20, -0.92], fov: 48 },
            { at: 0.48, pos: [0.18, 2.34, 4.38], look: [0.06, 1.44, -1.78], fov: 50 },
            { at: 1.0, pos: [0.72, 3.66, 6.18], look: [0.18, 1.78, -2.92], fov: 52 },
          ],
          sway: 0.08,
        }}
      >
        <CraneFinaleMorningMetropolisTerraceSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={THAO_HEAD}
          hair="tuft"
          ponytail={true}
          face={face}
          pose={loc.pose}
          time={t}
          blinkSeed={5024}
        />
        <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#A87A5C" />
      </Stage>
    </ZoomCutTransition>
  );
};

const SHOTS: ShotFC[] = [
  S01, S02, S03, S04, S05, S06,
  S07, S08, S09, S10, S11, S12,
  S13, S14, S15, S16, S17, S18,
  S19, S20, S21, S22, S23, S24,
];

const STILL_U = [
  0.58, 0.56, 0.72, 0.68, 0.58, 0.56,
  0.66, 0.56, 0.72, 0.58, 0.56, 0.72,
  0.54, 0.58, 0.62, 0.58, 0.60, 0.58,
  0.58, 0.58, 0.56, 0.58, 0.62, 0.60,
];

const ShotWithSub: React.FC<{ idx: number; q: RenderQuality; dur: number; captions: boolean }> = ({
  idx,
  q,
  dur,
  captions,
}) => {
  const Comp = SHOTS[idx];
  const { fps } = useVideoConfig();
  const { u } = useShot(dur);
  const sub = getShotSub(idx, u);
  return (
    <AbsoluteFill>
      <OnTwos step={fps > 15 ? 2 : 1}>
        <Comp q={q} dur={dur} />
      </OnTwos>
      {captions && sub ? <LingSubtitle text={sub} bottom={28} /> : null}
    </AbsoluteFill>
  );
};

export const Episode50: React.FC<Episode50Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans50(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep50/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence50: React.FC<Episode50Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans50(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.58))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};

// EP41 (`FAST-VIDEO-129`) — "Nghịch lý của ‘chiếc vỏ gai’: Tại sao người ăn nói sắc lạnh,
// tỏ ra bất cần nhất thường lại là người mềm lòng và sợ bị bỏ rơi nhất khi tắt đèn ở một mình?"
// (Defensive Cynicism & Vulnerability Armor — Engine v3.0 Auteur Flagship)
// - >= 620 total lines & >= 520 substantive code lines per setsAct1..4.tsx (2,692 LOC total!)
// - 11 Multi-Waypoint Continuous Camera (`cam.waypoints`) & 7 Multi-Beat `choreographPath` Shots
// - 100% Physical Hand-Locked Carried Props (`CARRY_UPPER.*` + `<CarriedProp>`) — ZERO floating props!
// - 6 Surreal Psychological Mindscapes & World Phenomena woven with 15 Ultra-Detailed Real-World Sets
// - 3 Living Animated `<PsychologyConceptPlate>` Book-Plates (hedgehog-armor-heart, preemptive-rejection-shield, midnight-unarmoring)
// - 20 v3.0 Hyper-Nuanced Micro-Acting `FACES`, ZERO Headwear Caps/Fedoras, ZERO Furniture Clipping,
// - Balanced v2.13.1 Gouache Palette (`withGloom(l, 0.92)` on 21/21 Stages), Voice-Only (`ep41/voice.wav`).
import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { LAYER_FX, Stage, type Look, type RenderQuality } from "../engine/Stage";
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
  DrinkMugProp,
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
  closedShutterCatAlleyLook,
  dimWatchWorkshopDaisLook,
  duskRooftopDeletedTextLook,
  officePantrySarcasmLook,
  rainyWatchShopAlleyLook,
  OfficeBreakroomSarcasticArmorOTSSet,
  RainyRooftopParapetDeletedDraftPhoneSet,
  RollingShutterAlleyStrayCatMilkSet,
  WatchmakerShopPiercedWindowRainyAlleySet,
  WatchmakerWorkshopRaisedDaisWorkbenchSet,
} from "./setsAct1";
import {
  clockworkMemoryAbyssLook,
  eveningCommuterCabinLook,
  ironPierMirrorWaterLook,
  thornyIronRibcageLook,
  EveningCommuterTrainWindowReflectionArmorSet,
  SurrealAstronomicalClockworkChildhoodDoorSet,
  SurrealIronWallPierPaperBoatRejectionSet,
  SurrealThornyIronRibcageMirrorSanctuarySet,
} from "./setsAct2";
import {
  chiaroscuroKneelingShadowLook,
  lateAlleyNoodleStallWarmLook,
  macroJewelerLoupeGlueLook,
  midnightAtticAmberDeskLook,
  surrealClocktowerLanternLook,
  tenementTripleBoltEntryLook,
  LateNightRainyAlleyNoodleStallQuietWarmthSet,
  MacroJewelerLoupeGluingPorcelainShardsSet,
  MidnightAtticDeskPorcelainMusicBoxArrivalSet,
  SurrealChiaroscuroWallKneelingShadowSet,
  SurrealTwilightClocktowerLanternChestSet,
  TenementHallwayLockingTripleBoltDoorSet,
} from "./setsAct3";
import {
  craneMorningWatchmakerLaneLook,
  dawnAtticMusicBoxSunLook,
  dawnMirrorKintsugiArmorLook,
  macroSunlitShopWindowLook,
  morningWatchShopDoorstepLook,
  sunlitOfficeCourtyardCoffeeLook,
  DawnBedroomWindowsillWindingRepairedMusicBoxSet,
  GrandCraneSunlitWatchmakerLaneViaductFinaleSet,
  MacroSunlitShopWindowKintsugiSmileSet,
  MorningWatchShopDoorstepReturningPocketWatchSet,
  SunlitOfficeTerraceSharingTwoCoffeesSet,
  SurrealDawnMirrorLakeFallenArmorKintsugiSet,
} from "./setsAct4";
import { shotSpans41 } from "./spans";

export interface Episode41Props {
  captions?: boolean;
  quality?: RenderQuality;
}

const G = (l: Look) => withGloom(l, 0.92);
const HERO_HEAD = "#EBE4D7";
const CUSTOMER_HEAD = "#E7E0D2";
const COLLEAGUE_HEAD = "#E5DDD0";
const ELDER_HEAD = "#E1D9CA";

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

/** Hand-crafted 3D Keepsake Cedar Box Prop (origin centered for CARRY_UPPER.twoHandsBox.anchor) */
const KeepsakeCedarBoxProp: React.FC<{ velvetColor?: string }> = ({ velvetColor = "#7A4844" }) => (
  <group>
    <Box size={[0.32, 0.14, 0.24]} pos={[0, -0.02, 0]} color="#6E503C" />
    <Box size={[0.33, 0.035, 0.25]} pos={[0, 0.06, 0]} color="#5A4030" />
    <Box size={[0.29, 0.015, 0.21]} pos={[0, 0.04, 0]} color={velvetColor} />
    <Box size={[0.05, 0.04, 0.018]} pos={[0, 0.03, 0.125]} color="#C8A25C" />
  </group>
);

/** Hand-crafted 3D Cracked Porcelain Bird Music-Box Prop (origin centered for CARRY_UPPER.hugKeepsakeToChest.anchor) */
const PorcelainMusicBoxProp: React.FC<{ repaired?: boolean }> = ({ repaired = false }) => (
  <group>
    <Cyl r={0.082} h={0.065} pos={[0, -0.03, 0]} color="#EFE8DC" />
    <mesh position={[0, 0.005, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.084, 0.006, 6, 20]} />
      <meshStandardMaterial color="#C8A25A" roughness={0.5} />
    </mesh>
    <Cyl r={0.030} r2={0.044} h={0.065} pos={[0, 0.038, 0]} color="#F6F0E4" />
    <mesh position={[0, 0.082, 0.01]}>
      <sphereGeometry args={[0.024, 10, 8]} />
      <meshStandardMaterial color="#F6F0E4" roughness={0.75} />
    </mesh>
    {repaired ? (
      <mesh position={[0, 0.035, 0.038]} rotation={[0, 0, 0.22]} layers={LAYER_FX}>
        <planeGeometry args={[0.008, 0.075]} />
        <meshBasicMaterial color="#FFE288" />
      </mesh>
    ) : null}
  </group>
);

/** Hand-crafted 3D Watchmaker Leather Toolbag Prop (grip top at [0, 0.20, 0] matching CARRY_UPPER.rightHandSuitcase.anchor) */
const LeatherToolbagProp: React.FC = () => (
  <group>
    <Box size={[0.17, 0.30, 0.42]} pos={[0, 0.02, 0]} color="#6A4D3B" />
    <Box size={[0.18, 0.09, 0.43]} pos={[0, 0.13, 0]} color="#593F30" />
    <Box size={[0.19, 0.28, 0.035]} pos={[0, 0.02, -0.12]} color="#463226" />
    <Box size={[0.19, 0.28, 0.035]} pos={[0, 0.02, 0.12]} color="#463226" />
    <Cyl r={0.013} h={0.14} pos={[0, 0.20, 0]} rot={[Math.PI / 2, 0, 0]} color="#3D2C22" />
  </group>
);

/** Hand-crafted 3D Glowing Brass Hearth Lantern Prop (handle at [0, 0.14, 0] matching CARRY_UPPER.rightHandLantern.anchor) */
const BrassHearthLanternProp: React.FC = () => (
  <group>
    <mesh position={[0, 0.11, 0]} rotation={[0, Math.PI / 2, 0]}>
      <torusGeometry args={[0.042, 0.006, 6, 16]} />
      <meshStandardMaterial color="#B89254" roughness={0.5} />
    </mesh>
    <Cyl r={0.068} h={0.024} pos={[0, 0.07, 0]} color="#B89254" />
    <Cyl r={0.072} h={0.024} pos={[0, -0.08, 0]} color="#B89254" />
    {[0, 1.57, 3.14, 4.71].map((a, idx) => (
      <Cyl key={idx} r={0.005} h={0.15} pos={[Math.cos(a) * 0.056, -0.005, Math.sin(a) * 0.056]} color="#9E7C48" />
    ))}
    <mesh position={[0, -0.005, 0]} layers={LAYER_FX}>
      <sphereGeometry args={[0.046, 12, 10]} />
      <meshBasicMaterial color="#FFF4CC" />
    </mesh>
    <mesh position={[0, -0.005, 0]} layers={LAYER_FX}>
      <sphereGeometry args={[0.19, 14, 10]} />
      <meshBasicMaterial color="#FFD688" transparent opacity={0.26} depthWrite={false} />
    </mesh>
    <pointLight position={[0, -0.01, 0.06]} color="#FFC878" intensity={3.2} distance={4.8} decay={1.8} />
  </group>
);

const SHOT_SUBS: Array<Array<{ at: number; text: string }>> = [
  [
    { at: 0, text: "Chiều mưa con hẻm đá cũ, sau ô kính tiệm sửa đồng hồ treo kín chìa khóa đồng," },
    { at: 0.48, text: "người thợ trẻ vẫn giữ gương mặt sắc lạnh và câu nói gọn lỏn khiến khách vừa chạm cửa đã vội lùi bước." },
  ],
  [
    { at: 0, text: "Thế nhưng chín giờ rưỡi tối, khi tấm cửa cuốn sắt vừa kéo sập che khuất mọi ánh nhìn," },
    { at: 0.48, text: "chính đôi bàn tay lạnh lùng ấy lại lén bưng đĩa sữa ấm đặt bên góc hiên cho con mèo ướt mưa." },
  ],
  [
    { at: 0, text: "Tâm lý học gọi đó là nghịch lý của chiếc vỏ gai: sự sắc lạnh hiếm khi sinh ra từ trái tim vô cảm," },
    { at: 0.48, text: "mà là lớp giáp của người quá mềm lòng đang run rẩy tự vệ trước nguy cơ bị tổn thương." },
  ],
  [
    { at: 0, text: "Giữa tiệm vắng chỉ còn tiếng quả lắc gõ nhịp vào bóng tối, anh ôm chiếc hộp gỗ cũ bước lên bục bàn thợ," },
    { at: 0.50, text: "nâng niu những món đồ gãy nát mà thiên hạ từ lâu đã chẳng buồn giữ lại." },
  ],
  [
    { at: 0, text: "Ban ngày nơi góc pha trà công sở, mỗi khi có người ân cần rủ đi ăn tối," },
    { at: 0.46, text: "anh lại buông một câu đùa chua chát đẩy họ ra xa, như thể sự thân mật là thứ gì phiền phức lắm." },
  ],
  [
    { at: 0, text: "Rồi chiều muộn đứng một mình bên lan can sân thượng lộng gió, anh gõ tới mười dòng giải thích thật dài," },
    { at: 0.50, text: "ngần ngừ hồi lâu trước màn hình sáng dịu, rồi lại lặng lẽ xóa sạch từng chữ." },
  ],
  [
    { at: 0, text: "Nếu nhìn sâu vào tâm tưởng, lớp gai sắt xù ra mỗi khi có tiếng chân lại gần" },
    { at: 0.48, text: "thực chất chỉ đang canh giữ một ngọn đèn nhỏ mong manh nằm lọt thỏm giữa lồng ngực đầy vết xước." },
  ],
  [
    { at: 0, text: "Trên chuyến tàu chiều chật kín những bóng người xám nhạt, anh khoanh chặt hai tay nhìn vào khung kính tối," },
    { at: 0.50, text: "giả vờ không thấy cái gật đầu thiện chí của người quen phía đối diện." },
  ],
  [
    { at: 0, text: "Trong lý thuyết gắn bó né tránh lo âu, đó là cơ chế khước từ phòng ngừa:" },
    { at: 0.48, text: "tự tay đóng sập cánh cửa trước, để nỗi cô đơn ít ra vẫn mang dáng dấp của một sự lựa chọn." },
  ],
  [
    { at: 0, text: "Ngược chiều những bánh răng ký ức khổng lồ, mọi chiếc gai đều bắt nguồn từ một buổi chiều rất cũ:" },
    { at: 0.48, text: "đứa trẻ ôm hộp nhạc đứng đợi bên thềm gỗ, nhìn bóng người xách vali khuất hẳn trong sương." },
  ],
  [
    { at: 0, text: "Từ vết sẹo ấy, người trưởng thành xây một bức tường sắt chắn ngang bến nước;" },
    { at: 0.48, text: "dù thấy chiếc thuyền giấy chở hơi ấm trôi về phía mình, họ vẫn quay lưng ngồi bó gối khóc trong câm lặng." },
  ],
  [
    { at: 0, text: "Khoảnh khắc cởi giáp lúc không giờ luôn diễn ra trong bóng tối kín đáo nhất:" },
    { at: 0.48, text: "khi chẳng còn ai có thể làm tổn thương mình nữa, lòng mềm yếu thật sự mới dám bước ra hít thở." },
  ],
  [
    { at: 0, text: "Trở về hành lang khu tập thể vắng ngắt lúc nửa đêm, anh vặn khóa đủ ba vòng chốt đồng lạnh buốt," },
    { at: 0.50, text: "rồi tựa trán vào cánh cửa gỗ như vừa trút xuống một bộ giáp nặng quá sức người." },
  ],
  [
    { at: 0, text: "Dưới quầng đèn bàn vàng ấm nơi căn gác nhỏ mưa rơi ngoài song kính," },
    { at: 0.48, text: "người đàn ông tỏ ra bất cần cả ngày dài lại ôm chiếc hộp nhạc sứ rạn vỡ vào lòng nhẹ như ôm một đứa trẻ." },
  ],
  [
    { at: 0, text: "Qua thấu kính lúp của người thợ sửa đồng hồ, đầu nhíp thép run khẽ khi anh chấm keo gắn lại cánh chim sứ vỡ," },
    { at: 0.50, text: "mặc cho một giọt nước mắt lặng lẽ đọng nơi khóe mắt dưới ánh đèn khuya." },
  ],
  [
    { at: 0, text: "Người ta đâu ghét sự dịu dàng; họ chỉ cất hết phần dịu dàng nhất vào những món đồ câm lặng," },
    { at: 0.50, text: "bởi đồ vật được sửa lành sẽ chẳng bao giờ đột ngột bỏ họ mà đi." },
  ],
  [
    { at: 0, text: "Dưới vệt trăng xiên qua khung cửa, dáng người thật vẫn đứng khoanh tay cứng cỏi giữa phòng," },
    { at: 0.48, text: "nhưng chiếc bóng đổ dài trên vách vôi đã quỳ xuống từ bao giờ để ôm lấy đốm lửa ấm." },
  ],
  [
    { at: 0, text: "Một giờ sáng nơi xe mì bạt đầu hẻm vừa tạnh hạt, khi bác bán hàng thêm vào bát anh muỗng nước dùng nóng hổi," },
    { at: 0.50, text: "lần đầu tiên anh khẽ cúi đầu cảm ơn mà không tìm cớ thoái thác." },
  ],
  [
    { at: 0, text: "Trưởng thành không phải là rèn cho lớp gai ngày một sắc hơn, mà là một sớm bình minh dám để giáp sắt rơi xuống," },
    { at: 0.50, text: "nhận ra vết nứt cũ dưới chân đã hóa thành đường vân vàng nâng đỡ chính mình." },
  ],
  [
    { at: 0, text: "Trong nắng sớm đầu tiên lọt qua bậu cửa gỗ đầy bụi sáng lơ lửng, anh xoay nhẹ chiếc chìa đồng;" },
    { at: 0.50, text: "bản nhạc trong trẻo vang lên từ chiếc hộp sứ đầy vết hàn vàng khiến khóe môi khẽ mỉm cười." },
  ],
  [
    { at: 0, text: "Kéo cao tấm cửa cuốn đón gió ban mai, người thợ đồng hồ bước ra bậc thềm đá," },
    { at: 0.48, text: "hai tay nâng chiếc hộp nhung trao lại chiếc đồng hồ quả quýt đã sửa chạy êm cùng một lời xin lỗi thật khẽ." },
  ],
  [
    { at: 0, text: "Buổi chiều nơi khoảng sân gỗ rợp bóng cây của tòa văn phòng, anh chủ động bưng khay hai ly cà phê nóng," },
    { at: 0.50, text: "bước tới ngồi xuống cạnh người đồng nghiệp từng bị mình lạnh lùng gạt đi." },
  ],
  [
    { at: 0, text: "Nhìn qua khung cửa gỗ tiệm đồng hồ ngập nắng, đôi mắt từng sắc lạnh giờ ánh lên vẻ bình yên trong veo:" },
    { at: 0.50, text: "mềm lòng không phải là yếu đuối, mà là lòng dũng cảm dám để ai đó bước vào đời mình." },
  ],
  [
    { at: 0, text: "Nếu gặp một người hay xù gai giữa phố đông, xin đừng vội trách họ vô tình;" },
    { at: 0.48, text: "biết đâu khi tắt đèn ở một mình, đó lại là trái tim chung thủy và khao khát một cái nắm tay ở lại hơn bất cứ ai." },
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

/**
 * Shot 01 — Multi-Waypoint Pierced-Window-to-Doorway Glide Into the Rainy Watch & Key Repair Shop
 * Camera starts outside on rainy cobblestones peering through pierced window, glides IN through open doorway,
 * and frames the cold-armored watchmaker turning away a customer carrying a hand-locked folded umbrella!
 */
const S01: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.cynicalArmor },
      { at: 0.44, face: FACES.coldDismissive, snap: 0.06 },
      { at: 0.78, face: FACES.guardedSideEye, snap: 0.07 },
    ],
    u,
  );
  const heroPose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.standCrossArmsCold },
          { at: 0.44, pose: POSES.standCrossArmsCold, snap: 0.08 },
        ],
        u,
      ),
      beatPop(u, 0.44),
      -0.05,
    ),
    t,
    0.22,
  );

  const custLoc = choreographPath(
    [
      { at: 0.0, pos: [0.34, 0, -0.34], rotY: -2.35, pose: POSES.idle },
      { at: 0.24, pos: [0.46, 0, -0.24], rotY: 0.25, pose: POSES.slumpTired },
      { at: 0.68, pos: [0.82, 0, 0.78] },
      { at: 1.0, pos: [0.94, 0, 2.15] },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandSuitcase.arms },
  );
  const custFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.bitingLip },
      { at: 0.24, face: FACES.quietRegret, snap: 0.07 },
    ],
    u,
  );

  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyWatchShopAlleyLook)}
        quality={q}
        dur={dur}
        focus={2.9}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-0.42, 1.56, 3.32], look: [-0.36, 1.30, -1.15], fov: 48 },
            { at: 0.48, pos: [1.58, 1.52, 1.42], look: [-0.24, 1.28, -1.18], fov: 50 },
            { at: 1.0, pos: [1.28, 1.44, -0.18], look: [-0.42, 1.26, -1.38], fov: 46 },
          ],
          sway: 0.08,
        }}
      >
        <WatchmakerShopPiercedWindowRainyAlleySet time={t} />
        <OrganicStickman3D
          pos={[-0.42, 0, -1.38]}
          rotY={0.28}
          headColor={HERO_HEAD}
          hair="parted"
          face={heroFace}
          pose={heroPose}
          time={t}
          blinkSeed={4101}
        />
        <OrganicStickman3D
          pos={custLoc.pos}
          rotY={custLoc.rotY}
          headColor={CUSTOMER_HEAD}
          ponytail={true}
          face={custFace}
          pose={custLoc.pose}
          time={t}
          blinkSeed={4102}
        />
        <CarriedProp state={custLoc} localPos={CARRY_UPPER.rightHandSuitcase.anchor}>
          <DomeUmbrellaProp pos={[0, 0.16, 0]} rot={[Math.PI, 0, 0.08]} shaftLen={0.58} color="#4A6480" folded={true} />
        </CarriedProp>
      </Stage>
      <RainOverlay count={54} opacity={0.25} />
    </AbsoluteFill>
  );
};

/**
 * Shot 02 — 21:30 Closed Rolling-Shutter Alley: Secretly Setting a Warm Milk Saucer for a Wet Stray Cat
 * Multi-beat `choreographPath` with hand-locked saucer (`CARRY_UPPER.twoHandsTray` + `<CarriedProp>`) -> squat down!
 */
const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const carrying = u < 0.62;
  const loc = choreographPath(
    [
      { at: 0.0, pos: [0.46, 0.04, -1.56], rotY: 0.25, pose: POSES.idle },
      { at: 0.50, pos: [0.76, 0.04, -1.22], rotY: 0.72, pose: POSES.idle },
      { at: 0.74, pos: [0.78, 0.04, -1.20], rotY: 0.78, pose: POSES.squatDown },
      { at: 1.0, pos: [0.78, 0.04, -1.20], rotY: 0.68, pose: POSES.squatDown },
    ],
    u,
    carrying ? { upperBodyPose: CARRY_UPPER.twoHandsTray.arms } : {},
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.coldDismissive },
      { at: 0.42, face: FACES.tenderVulnerability, snap: 0.07 },
      { at: 0.82, face: FACES.guardedSideEye, snap: 0.06 },
    ],
    u,
  );

  return (
    <AbsoluteFill>
      <Stage
        look={G(closedShutterCatAlleyLook)}
        quality={q}
        dur={dur}
        focus={3.0}
        cam={{
          from: [-0.88, 1.32, 1.96],
          to: [-0.36, 1.18, 1.54],
          lookFrom: [0.68, 0.82, -1.32],
          lookTo: [0.92, 0.66, -1.28],
          fov: 46,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <RollingShutterAlleyStrayCatMilkSet time={t} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={HERO_HEAD}
          hair="parted"
          face={face}
          pose={carrying ? loc.pose : addTalkGesture(loc.pose, t, 0.22)}
          time={t}
          blinkSeed={4103}
        />
        {carrying ? (
          <CarriedProp state={loc} localPos={CARRY_UPPER.twoHandsTray.anchor}>
            <Cyl r={0.11} r2={0.075} h={0.032} pos={[0, -0.01, 0]} color="#F2ECE0" />
            <Cyl r={0.088} h={0.01} pos={[0, 0.008, 0]} color="#FFFDF6" />
          </CarriedProp>
        ) : (
          <group position={[1.04, 0.056, -1.24]}>
            <Cyl r={0.11} r2={0.075} h={0.032} pos={[0, 0, 0]} color="#F2ECE0" />
            <Cyl r={0.088} h={0.01} pos={[0, 0.018, 0]} color="#FFFDF6" />
          </group>
        )}
      </Stage>
      <RainOverlay count={36} opacity={0.18} />
    </AbsoluteFill>
  );
};

/** Shot 03 — Living Animated Terminology Book-Plate #1: Schopenhauer's Porcupine Dilemma & Defensive Cynicism */
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="CƠ CHẾ PHÒNG VỆ TÂM LÝ"
    title="Nghịch Lý Chiếc Vỏ Gai"
    term="Schopenhauer’s Porcupine Dilemma & Defensive Cynicism"
    definition="Sự sắc lạnh và vẻ bất cần hiếm khi sinh ra từ một trái tim vô cảm; đó là lớp gai phòng vệ của người quá mềm lòng, thà dựng tường sắt từ trước còn hơn thêm một lần không chịu nổi cảm giác bị bỏ rơi."
    motif="hedgehog-armor-heart"
    palette="slate"
    layout="art-left"
  />
);

/**
 * Shot 04 — Multi-Waypoint & Multi-Beat `choreographPath` Inside the Dim Watchmaker Workshop
 * Hero carries a cedar keepsake box with BOTH hands (`CARRY_UPPER.twoHandsBox` + `<CarriedProp>`),
 * climbs the 2 wooden steps onto the dais, places the box on the workbench, and sits cleanly at z = -1.54!
 * (Workbench at z = -1.08, d = 0.68 -> back edge -1.42; Hero seated at [-0.08, 0.38, -1.54], 12cm clear!)
 */
const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const carrying = u < 0.72;
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.38, 0, 0.28], pose: POSES.idle },
      { at: 0.32, pos: [-0.46, 0, -0.28] },
      { at: 0.46, pos: [-0.20, 0.14, -0.52] },
      { at: 0.64, pos: [-0.08, 0.28, -1.54], rotY: 0, pose: POSES.idle },
      { at: 0.78, pos: [-0.08, 0.38, -1.54], rotY: 0, pose: POSES.sitRepairPrecision },
      { at: 1.0, pos: [-0.08, 0.38, -1.54], rotY: 0, pose: POSES.sitRepairPrecision },
    ],
    u,
    carrying ? { upperBodyPose: CARRY_UPPER.twoHandsBox.arms } : {},
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.48, face: FACES.hollowExhausted, snap: 0.07 },
      { at: 0.78, face: FACES.wistfulNostalgia, snap: 0.08 },
    ],
    u,
  );

  return (
    <Stage
      look={G(dimWatchWorkshopDaisLook)}
      quality={q}
      dur={dur}
      focus={2.8}
      cam={{
        waypoints: [
          { at: 0.0, pos: [1.54, 1.62, 2.32], look: [-0.82, 1.06, -0.32], fov: 50 },
          { at: 0.50, pos: [1.14, 1.68, 1.38], look: [-0.14, 1.24, -1.04], fov: 48 },
          { at: 1.0, pos: [0.74, 1.62, 0.58], look: [-0.08, 1.34, -1.38], fov: 45 },
        ],
        sway: 0.07,
      }}
    >
      <WatchmakerWorkshopRaisedDaisWorkbenchSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        hair="parted"
        face={face}
        pose={carrying ? loc.pose : addTalkGesture(loc.pose, t, 0.24)}
        time={t}
        blinkSeed={4104}
      />
      {carrying ? (
        <CarriedProp state={loc} localPos={CARRY_UPPER.twoHandsBox.anchor}>
          <KeepsakeCedarBoxProp />
        </CarriedProp>
      ) : (
        <group position={[-0.06, 0.28 + 0.80, -1.04]}>
          <KeepsakeCedarBoxProp />
        </group>
      )}
    </Stage>
  );
};

/**
 * Shot 05 — Multi-Waypoint OTS Office Breakroom: Sharp Sarcastic Deflection While Gripping a Mug
 * Foreground blurred colleague shoulder (`aperture: 0.44`), warm invitation ribbon, Hero stepping back coldly.
 */
const S05: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroLoc = walkAlongPath([0.38, 0, -0.68], [0.86, 0, -0.92], u, {
    walkStart: 0.24,
    walkEnd: 0.62,
    startPose: POSES.idle,
    stopPose: POSES.idle,
    faceTargetRotY: -0.62,
    upperBodyPose: CARRY_UPPER.rightHandMug.arms,
  });
  const heroFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.cynicalArmor },
      { at: 0.34, face: FACES.defensiveSnap, snap: 0.06 },
      { at: 0.72, face: FACES.forcedFine, snap: 0.07 },
    ],
    u,
  );
  const colFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmSmile },
      { at: 0.42, face: FACES.awkwardSweat, snap: 0.07 },
    ],
    u,
  );
  const colPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.wave },
        { at: 0.44, pose: POSES.shrug, snap: 0.10 },
      ],
      u,
    ),
    t,
    0.32,
  );

  return (
    <Stage
      look={G(officePantrySarcasmLook)}
      quality={q}
      dur={dur}
      focus={2.9}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.52, 1.44, 2.25], look: [0.18, 1.24, -0.82], fov: 47 },
          { at: 0.50, pos: [-1.12, 1.42, 1.92], look: [0.32, 1.24, -0.86], fov: 46 },
          { at: 1.0, pos: [-0.76, 1.40, 1.72], look: [0.46, 1.22, -0.90], fov: 45 },
        ],
        sway: 0.07,
      }}
    >
      <OfficeBreakroomSarcasticArmorOTSSet time={t} />
      {/* Blurred Foreground OTS Listener Silhouette cleanly framing the far-left edge */}
      <OrganicStickman3D
        pos={[-1.52, 0, 0.82]}
        rotY={2.52}
        headColor={COLLEAGUE_HEAD}
        hair="tuft"
        isBack={true}
        pose={POSES.idle}
        time={t}
        blinkSeed={4105}
      />
      {/* Friendly Colleague Extending Dinner Invitation */}
      <OrganicStickman3D
        pos={[-0.36, 0, -0.64]}
        rotY={1.18}
        headColor={COLLEAGUE_HEAD}
        hair="tuft"
        hasGlasses={true}
        face={colFace}
        pose={colPose}
        time={t}
        blinkSeed={4106}
      />
      {/* Hero Stepping Back With Locked Right-Hand Mug & Defensive Snap */}
      <OrganicStickman3D
        pos={heroLoc.pos}
        rotY={heroLoc.moving ? heroLoc.rotY : -0.68}
        headColor={HERO_HEAD}
        hair="parted"
        face={heroFace}
        pose={addHeadPop(heroLoc.pose, beatPop(u, 0.34), -0.06)}
        time={t}
        blinkSeed={4107}
      />
      <CarriedProp
        state={{ ...heroLoc, rotY: heroLoc.moving ? heroLoc.rotY : -0.68 }}
        localPos={CARRY_UPPER.rightHandMug.anchor}
      >
        <DrinkMugProp pos={[0, -0.06, 0]} seed={4105} steam={true} time={t} />
      </CarriedProp>
      {u < 0.54 ? (
        <SpeechRibbon3D from={[-0.18, 1.26, -0.64]} to={[0.42, 1.26, -0.76]} time={t} amp={0.055} />
      ) : null}
    </Stage>
  );
};

/**
 * Shot 06 — Dusk Rooftop Parapet Overlooking Sea of Warm Lit Windows: Typing & Deleting a Long Message
 */
const S06: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.bitingLip },
      { at: 0.48, face: FACES.bitterSmile, snap: 0.07 },
      { at: 0.78, face: FACES.lonelyAche, snap: 0.08 },
    ],
    u,
  );
  const holdPhoneStand = {
    ...POSES.idle,
    headTilt: [0.18, 0, 0.03] as [number, number, number],
    lElbow: [-0.18, 0.72, 0.14] as [number, number, number],
    lWrist: [-0.05, 0.80, 0.28] as [number, number, number],
    rElbow: [0.18, 0.72, 0.14] as [number, number, number],
    rWrist: [0.05, 0.80, 0.28] as [number, number, number],
  };
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: holdPhoneStand },
          { at: 0.76, pose: POSES.slumpTired, snap: 0.12 },
        ],
        u,
      ),
      beatPop(u, 0.48),
      0.06,
    ),
    t,
    0.22,
  );

  return (
    <Stage
      look={G(duskRooftopDeletedTextLook)}
      quality={q}
      dur={dur}
      focus={2.8}
      cam={{
        from: [1.18, 1.44, 1.98],
        to: [0.76, 1.38, 1.56],
        lookFrom: [-0.28, 1.22, -1.65],
        lookTo: [-0.22, 1.18, -1.45],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <RainyRooftopParapetDeletedDraftPhoneSet time={t} />
      <OrganicStickman3D
        pos={[-0.18, 0, -0.74]}
        rotY={0.28}
        headColor={HERO_HEAD}
        hair="parted"
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4108}
      />
      {u < 0.76 ? (
        <group position={[-0.18, 0, -0.74]} rotation={[0, 0.28, 0]}>
          <Box size={[0.075, 0.012, 0.13]} pos={[0, 0.82, 0.30]} rot={[0.35, 0, 0]} color="#343B46" />
          <mesh position={[0, 0.83, 0.30]} rotation={[-1.22, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.065, 0.11]} />
            <meshBasicMaterial color="#CFE4FA" transparent opacity={0.28} />
          </mesh>
        </group>
      ) : null}
    </Stage>
  );
};

/**
 * Shot 07 — SURREAL MINDSCAPE #1 (Multi-Waypoint): Thorny Wrought-Iron Ribcage Sanctuary on Mirror Water
 * Bristling iron spikes flare outward as footsteps approach, guarding the pulsing golden lantern & `chestGap`!
 */
const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.guardedSideEye },
      { at: 0.46, face: FACES.holdingBackTears, snap: 0.07 },
      { at: 0.80, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u,
  );
  const heroPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.standCrossArmsCold },
        { at: 0.46, pose: POSES.holdBoulder, snap: 0.12 },
      ],
      u,
    ),
    t,
    0.20,
  );
  const visitorLoc = walkAlongPath([2.96, 0.12, 1.06], [1.72, 0.12, 0.46], u, {
    walkStart: 0.08,
    walkEnd: 0.66,
    stopPose: POSES.hesitateHand,
  });

  return (
    <Stage
      look={G(thornyIronRibcageLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-2.12, 1.42, 2.94], look: [0.08, 1.18, -0.25], fov: 50 },
          { at: 0.52, pos: [-0.78, 1.34, 2.48], look: [0.02, 1.18, -0.25], fov: 47 },
          { at: 1.0, pos: [0.56, 1.28, 2.24], look: [-0.04, 1.20, -0.25], fov: 45 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealThornyIronRibcageMirrorSanctuarySet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.06, 0.18, -0.28]}
        rotY={0.18}
        headColor={HERO_HEAD}
        hair="parted"
        chestGap={true}
        face={heroFace}
        pose={heroPose}
        time={t}
        blinkSeed={4109}
      />
      <OrganicStickman3D
        pos={visitorLoc.pos}
        rotY={visitorLoc.rotY}
        isBlank={true}
        pose={visitorLoc.pose}
        time={t}
        blinkSeed={4110}
      />
    </Stage>
  );
};

/**
 * Shot 08 — Evening Commuter Metro Train Cabin: Crossing Arms Coldly & Avoiding Friendly Eye Contact
 */
const S08: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.forcedFine },
      { at: 0.36, face: FACES.coldDismissive, snap: 0.06 },
      { at: 0.74, face: FACES.numbDisconnect, snap: 0.08 },
    ],
    u,
  );
  const heroPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.idle },
        { at: 0.36, pose: POSES.standCrossArmsCold, snap: 0.10 },
      ],
      u,
    ),
    t,
    0.18,
  );
  const acqFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmSmile },
      { at: 0.44, face: FACES.quietRegret, snap: 0.08 },
    ],
    u,
  );

  return (
    <Stage
      look={G(eveningCommuterCabinLook)}
      quality={q}
      dur={dur}
      focus={2.7}
      cam={{
        from: [1.14, 1.42, 2.12],
        to: [0.68, 1.38, 1.82],
        lookFrom: [-0.08, 1.26, -0.52],
        lookTo: [0.16, 1.24, -0.48],
        fov: 46,
        ease: "inout",
        sway: 0.10,
      }}
    >
      <EveningCommuterTrainWindowReflectionArmorSet time={t} />
      <OrganicStickman3D
        pos={[0.42, 0, -0.36]}
        rotY={-0.36}
        headColor={HERO_HEAD}
        hair="parted"
        face={heroFace}
        pose={heroPose}
        time={t}
        blinkSeed={4111}
      />
      <OrganicStickman3D
        pos={[-0.64, 0, -0.42]}
        rotY={0.92}
        headColor={CUSTOMER_HEAD}
        ponytail={true}
        face={acqFace}
        pose={addTalkGesture(u < 0.40 ? POSES.wave : POSES.idle, t, 0.24)}
        time={t}
        blinkSeed={4112}
      />
    </Stage>
  );
};

/** Shot 09 — Living Animated Terminology Book-Plate #2: Preemptive Rejection & Fearful-Avoidant Attachment */
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="GẮN BÓ NÉ TRÁNH - LO ÂU"
    title="Cơ Chế Khước Từ Phòng Ngừa"
    term="Preemptive Rejection & Fearful-Avoidant Attachment"
    definition="Khi nỗi sợ bị khước từ lớn hơn cả khát khao được gần gũi, tâm trí sẽ chọn cách tự tay đẩy người khác ra xa trước — để ít nhất nỗi cô đơn ấy vẫn nằm trong quyền kiểm soát của chính mình."
    motif="preemptive-rejection-shield"
    palette="ochre"
    layout="art-right"
  />
);

/**
 * Shot 10 — SURREAL MINDSCAPE #2 (Multi-Waypoint): Astronomical Clockwork Abyss & Childhood Rainy Porch
 * Younger Hero hugs the porcelain music-box (`CARRY_UPPER.hugKeepsakeToChest` + `<CarriedProp>`)
 * watching a departing adult shadow carry a `<SuitcaseProp />` (`CARRY_UPPER.rightHandSuitcase` + `<CarriedProp>`).
 */
const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const childLoc = walkAlongPath([-1.28, 0.02, -0.74], [-0.72, 0.02, -0.60], u, {
    walkStart: 0.14,
    walkEnd: 0.62,
    scale: 0.78,
    upperBodyPose: CARRY_UPPER.hugKeepsakeToChest.arms,
    faceTargetRotY: 1.15,
  });
  const childFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.startledRecognition },
      { at: 0.46, face: FACES.holdingBackTears, snap: 0.07 },
    ],
    u,
  );
  const departLoc = walkAlongPath([1.76, -0.13, -0.42], [3.62, -0.20, -1.28], u, {
    walkStart: 0.0,
    walkEnd: 0.92,
    upperBodyPose: CARRY_UPPER.rightHandSuitcase.arms,
  });

  return (
    <Stage
      look={G(clockworkMemoryAbyssLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        waypoints: [
          { at: 0.0, pos: [0.46, 2.38, 3.82], look: [-0.25, 1.58, -2.05], fov: 52 },
          { at: 0.50, pos: [0.16, 1.62, 3.08], look: [-0.45, 1.16, -1.12], fov: 48 },
          { at: 1.0, pos: [-0.20, 1.34, 2.44], look: [-0.68, 1.02, -0.88], fov: 46 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealAstronomicalClockworkChildhoodDoorSet time={t} u={u} />
      <OrganicStickman3D
        pos={childLoc.pos}
        rotY={childLoc.rotY}
        scale={0.78}
        headColor={HERO_HEAD}
        hair="tuft"
        face={childFace}
        pose={childLoc.pose}
        time={t}
        blinkSeed={4113}
      />
      <CarriedProp
        state={childLoc}
        localPos={[
          CARRY_UPPER.hugKeepsakeToChest.anchor[0] * 0.78,
          CARRY_UPPER.hugKeepsakeToChest.anchor[1] * 0.78,
          CARRY_UPPER.hugKeepsakeToChest.anchor[2] * 0.78,
        ]}
      >
        <group scale={[0.78, 0.78, 0.78]}>
          <PorcelainMusicBoxProp />
        </group>
      </CarriedProp>

      <OrganicStickman3D
        pos={departLoc.pos}
        rotY={departLoc.rotY}
        isBlank={true}
        pose={departLoc.pose}
        time={t}
        blinkSeed={4114}
      />
      <CarriedProp state={departLoc} localPos={CARRY_UPPER.rightHandSuitcase.anchor}>
        <SuitcaseProp color="#5E4B3E" />
      </CarriedProp>
    </Stage>
  );
};

/**
 * Shot 11 — SURREAL MINDSCAPE #3 (Multi-Waypoint): Shattered Iron-Wall Harbor Pier & Glowing Paper Boats
 * Camera glides from the warm drifting paper boats across the iron defensive wall to the Hero curled in silent tears.
 */
const S11: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.coldDismissive },
      { at: 0.38, face: FACES.holdingBackTears, snap: 0.07 },
      { at: 0.66, face: FACES.silentSob, snap: 0.08 },
    ],
    u,
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.standCrossArmsCold },
        { at: 0.44, pose: POSES.sitCurlKnees, snap: 0.16 },
      ],
      u,
    ),
    t,
    0.16,
  );

  return (
    <Stage
      look={G(ironPierMirrorWaterLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        waypoints: [
          { at: 0.0, pos: [1.62, 1.34, 2.66], look: [0.62, 0.72, -0.78], fov: 48 },
          { at: 0.48, pos: [0.22, 1.36, 2.48], look: [-0.14, 0.84, -0.78], fov: 47 },
          { at: 1.0, pos: [-0.88, 1.20, 2.14], look: [-0.48, 0.74, -0.82], fov: 45 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealIronWallPierPaperBoatRejectionSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.52, 0.24, -0.82]}
        rotY={-0.32}
        headColor={HERO_HEAD}
        hair="parted"
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4115}
      />
    </Stage>
  );
};

/** Shot 12 — Living Animated Terminology Book-Plate #3: Midnight Unarmoring & Self-Compassion */
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="SỰ CỞI GIÁP TRONG BÓNG TỐI"
    title="Khoảnh Khắc Cởi Giáp Lúc Không Giờ"
    term="Midnight Unarmoring & Vulnerability Compassion"
    definition="Chỉ khi cánh cửa đã khóa chặt và đèn đường ngoài hiên tắt bớt, người mang vỏ gai mới dám tháo lớp sắt nặng nề xuống sàn — ngồi khâu lại những mảnh dịu dàng mà ban ngày họ không dám thừa nhận."
    motif="midnight-unarmoring"
    palette="crimson"
    layout="art-left"
  />
);

/**
 * Shot 13 — Midnight Tenement Entryway: Locking Triple Brass Deadbolts & Slumping Against the Timber Door
 * Multi-beat `choreographPath` with hand-locked watchmaker leather toolbag (`CARRY_UPPER.rightHandSuitcase`).
 */
const S13: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-0.16, 0, 0.56], pose: POSES.idle },
      { at: 0.36, pos: [0.06, -0.06, -1.36], rotY: Math.PI, pose: POSES.hesitateHand },
      { at: 0.66, pos: [0.06, -0.06, -1.42], rotY: 2.75, pose: POSES.slumpTired },
      { at: 1.0, pos: [0.06, -0.06, -1.42], rotY: 2.55, pose: POSES.slumpTired },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandSuitcase.arms },
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.forcedFine },
      { at: 0.42, face: FACES.hollowExhausted, snap: 0.07 },
      { at: 0.74, face: FACES.quietRegret, snap: 0.08 },
    ],
    u,
  );

  return (
    <Stage
      look={G(tenementTripleBoltEntryLook)}
      quality={q}
      dur={dur}
      focus={2.8}
      cam={{
        from: [-0.94, 1.48, 1.88],
        to: [-0.62, 1.38, 1.24],
        lookFrom: [0.04, 1.24, -1.56],
        lookTo: [0.08, 1.18, -1.62],
        fov: 47,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <TenementHallwayLockingTripleBoltDoorSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        hair="parted"
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={4116}
      />
      <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandSuitcase.anchor}>
        <LeatherToolbagProp />
      </CarriedProp>
    </Stage>
  );
};

/**
 * Shot 14 — Multi-Waypoint Dormer Window-to-Desk Glide & Multi-Beat `choreographPath` With Porcelain Music-Box
 * Camera starts outside the pierced attic casement window (z = 1.68) and glides into the warm amber desk pool!
 * Desk at z = -1.06, d = 0.66 -> back edge -1.39; Hero sits cleanly at [-0.06, 0.10, -1.51] (12cm clear!).
 */
const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const carrying = u < 0.66;
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.44, 0, -0.44], pose: POSES.idle },
      { at: 0.48, pos: [-0.14, 0, -1.51] },
      { at: 0.62, pos: [-0.06, 0, -1.51], rotY: 0, pose: POSES.idle },
      { at: 0.78, pos: [-0.06, 0.10, -1.51], rotY: 0, pose: POSES.sitRepairPrecision },
      { at: 1.0, pos: [-0.06, 0.10, -1.51], rotY: 0, pose: POSES.sitRepairPrecision },
    ],
    u,
    carrying ? { upperBodyPose: CARRY_UPPER.hugKeepsakeToChest.arms } : {},
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.46, face: FACES.wistfulNostalgia, snap: 0.07 },
      { at: 0.78, face: FACES.tenderVulnerability, snap: 0.08 },
    ],
    u,
  );

  return (
    <Stage
      look={G(midnightAtticAmberDeskLook)}
      quality={q}
      dur={dur}
      focus={2.7}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.12, 1.62, 3.06], look: [-0.18, 1.22, -0.96], fov: 48 },
          { at: 0.48, pos: [0.20, 1.46, 1.42], look: [-0.10, 1.16, -1.12], fov: 47 },
          { at: 1.0, pos: [0.74, 1.36, 0.72], look: [-0.06, 1.12, -1.36], fov: 45 },
        ],
        sway: 0.07,
      }}
    >
      <MidnightAtticDeskPorcelainMusicBoxArrivalSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        hair="messy"
        face={face}
        pose={carrying ? loc.pose : addTalkGesture(loc.pose, t, 0.22)}
        time={t}
        blinkSeed={4117}
      />
      {carrying ? (
        <CarriedProp state={loc} localPos={CARRY_UPPER.hugKeepsakeToChest.anchor}>
          <PorcelainMusicBoxProp />
        </CarriedProp>
      ) : (
        <group position={[-0.04, 0.82, -1.04]}>
          <PorcelainMusicBoxProp />
        </group>
      )}
    </Stage>
  );
};

/**
 * Shot 15 — Medium-Macro Horology Loupe Close-Up: Gluing the Cracked Porcelain Music-Box With a Glistening Tear
 * Desk at z = -0.92, d = 0.64 -> back edge -1.24; Hero seated at [0, 0.10, -1.38] (14cm clear, pure seated poses!).
 */
const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.tenderVulnerability },
      { at: 0.44, face: FACES.holdingBackTears, snap: 0.07 },
      { at: 0.78, face: FACES.bitterSmile, snap: 0.08 },
    ],
    u,
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.sitRepairPrecision },
          { at: 0.76, pose: POSES.sitHandsCheeks, snap: 0.14 },
        ],
        u,
      ),
      beatPop(u, 0.44),
      0.04,
    ),
    t,
    0.20,
  );

  return (
    <Stage
      look={G(macroJewelerLoupeGlueLook)}
      quality={q}
      dur={dur}
      focus={1.85}
      cam={{
        from: [0.76, 1.28, 0.52],
        to: [0.52, 1.22, 0.28],
        lookFrom: [-0.02, 1.06, -1.14],
        lookTo: [0.0, 1.08, -1.20],
        fov: 42,
        ease: "inout",
        sway: 0.06,
      }}
    >
      <MacroJewelerLoupeGluingPorcelainShardsSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0, 0.10, -1.38]}
        rotY={0}
        headColor={HERO_HEAD}
        hair="messy"
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4118}
      />
    </Stage>
  );
};

/**
 * Shot 16 — SURREAL MINDSCAPE #4: Twilight Clocktower Belfry & Glowing Hearth Lantern Filling `chestGap`
 */
const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.24, 0.18, -0.82], [0.06, 0.18, -0.36], u, {
    walkStart: 0.08,
    walkEnd: 0.58,
    stopPose: POSES.idle,
    faceTargetRotY: 0.12,
    upperBodyPose: CARRY_UPPER.rightHandLantern.arms,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.lonelyAche },
      { at: 0.46, face: FACES.wistfulNostalgia, snap: 0.07 },
      { at: 0.80, face: FACES.softCatharsis, snap: 0.08 },
    ],
    u,
  );

  return (
    <Stage
      look={G(surrealClocktowerLanternLook)}
      quality={q}
      dur={dur}
      focus={2.9}
      cam={{
        from: [-1.18, 1.48, 2.48],
        to: [-0.56, 1.42, 2.12],
        lookFrom: [0.05, 1.32, -1.15],
        lookTo: [0.04, 1.28, -0.85],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SurrealTwilightClocktowerLanternChestSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        hair="messy"
        chestGap={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={4119}
      />
      <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandLantern.anchor}>
        <BrassHearthLanternProp />
      </CarriedProp>
    </Stage>
  );
};

/**
 * Shot 17 — SURREAL MINDSCAPE #5 (Multi-Waypoint): Chiaroscuro Plaster Wall With Autonomous Kneeling Shadow
 * Real Hero stands stiffly with arms crossed on left while his wall shadow kneels & cradles a glowing golden heart!
 */
const S17: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.cynicalArmor },
      { at: 0.44, face: FACES.bitterSmile, snap: 0.07 },
      { at: 0.78, face: FACES.quietRegret, snap: 0.08 },
    ],
    u,
  );
  const pose = addTalkGesture(POSES.standCrossArmsCold, t, 0.18);

  return (
    <Stage
      look={G(chiaroscuroKneelingShadowLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.18, 1.38, 2.46], look: [-0.18, 1.16, -1.36], fov: 47 },
          { at: 0.50, pos: [-0.32, 1.36, 2.56], look: [0.08, 1.14, -1.52], fov: 47 },
          { at: 1.0, pos: [0.36, 1.34, 2.46], look: [0.16, 1.12, -1.60], fov: 46 },
        ],
        sway: 0.07,
      }}
    >
      <SurrealChiaroscuroWallKneelingShadowSet time={t} />
      <OrganicStickman3D
        pos={[-0.64, 0, -0.48]}
        rotY={0.22}
        headColor={HERO_HEAD}
        hair="parted"
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4120}
      />
    </Stage>
  );
};

/**
 * Shot 18 — 01:15 AM Clearing-Drizzle Alley `<StreetNoodleCartProp>`: Accepting Warm Broth Without Armor
 * Table at [0.52, 0, -0.76], d = 0.64 -> back edge -1.08; Hero seated at [0.52, 0.10, -1.22] (14cm clear!).
 */
const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.guardedSideEye },
      { at: 0.42, face: FACES.tenderVulnerability, snap: 0.07 },
      { at: 0.74, face: FACES.warmConfession, snap: 0.08 },
    ],
    u,
  );
  const heroPose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.sitEatNoodles },
          { at: 0.44, pose: POSES.sitTable, snap: 0.12 },
        ],
        u,
      ),
      beatPop(u, 0.44),
      0.05,
    ),
    t,
    0.26,
  );
  const vendorPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.paintStroke },
        { at: 0.48, pose: POSES.idle, snap: 0.12 },
      ],
      u,
    ),
    t,
    0.24,
  );

  return (
    <Stage
      look={G(lateAlleyNoodleStallWarmLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        from: [1.54, 1.38, 2.08],
        to: [1.08, 1.32, 1.72],
        lookFrom: [-0.24, 1.12, -1.32],
        lookTo: [-0.12, 1.10, -1.24],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <LateNightRainyAlleyNoodleStallQuietWarmthSet time={t} />
      <OrganicStickman3D
        pos={[0.52, 0.10, -1.22]}
        rotY={-0.18}
        headColor={HERO_HEAD}
        hair="messy"
        face={heroFace}
        pose={heroPose}
        time={t}
        blinkSeed={4121}
      />
      <OrganicStickman3D
        pos={[-1.08, 0, -2.18]}
        rotY={0.42}
        headColor={ELDER_HEAD}
        hair="stubble"
        face={FACES.empatheticListen}
        pose={vendorPose}
        time={t}
        blinkSeed={4122}
      />
    </Stage>
  );
};

/**
 * Shot 19 — SURREAL MINDSCAPE #6 (Multi-Waypoint): Dawn Mirror-Lake Where Fallen Iron Armor Reveals Gold Kintsugi
 */
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.holdingBackTears },
      { at: 0.46, face: FACES.softCatharsis, snap: 0.07 },
      { at: 0.78, face: FACES.sereneAcceptance, snap: 0.08 },
    ],
    u,
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.squatDown },
        { at: 0.44, pose: POSES.idle, snap: 0.16 },
        { at: 0.76, pose: POSES.standReachOutHesitant, snap: 0.14 },
      ],
      u,
    ),
    t,
    0.22,
  );

  return (
    <Stage
      look={G(dawnMirrorKintsugiArmorLook)}
      quality={q}
      dur={dur}
      focus={2.8}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.46, 0.90, 2.52], look: [0.0, 0.84, -0.35], fov: 48 },
          { at: 0.50, pos: [-0.36, 1.24, 2.36], look: [0.0, 1.10, -0.35], fov: 46 },
          { at: 1.0, pos: [0.62, 1.36, 2.20], look: [0.0, 1.18, -0.35], fov: 45 },
        ],
        sway: 0.07,
      }}
    >
      <SurrealDawnMirrorLakeFallenArmorKintsugiSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0, 0.14, -0.35]}
        rotY={0.14}
        headColor={HERO_HEAD}
        hair="parted"
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4123}
      />
    </Stage>
  );
};

/**
 * Shot 20 — Golden Dawn Attic Desk: Winding the Healed Kintsugi Porcelain Music-Box in Morning Sunbeams
 * Desk at z = -1.04, d = 0.66 -> back edge -1.37; Hero seated at [-0.08, 0.10, -1.50] (13cm clear!).
 */
const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.46, face: FACES.softCatharsis, snap: 0.07 },
      { at: 0.78, face: FACES.warmSmile, snap: 0.08 },
    ],
    u,
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitStudyDesk },
        { at: 0.50, pose: POSES.sitHandsCheeks, snap: 0.14 },
      ],
      u,
    ),
    t,
    0.22,
  );

  return (
    <AbsoluteFill>
      <Stage
        look={G(dawnAtticMusicBoxSunLook)}
        quality={q}
        dur={dur}
        focus={2.3}
        cam={{
          from: [0.88, 1.34, 0.78],
          to: [0.62, 1.28, 0.52],
          lookFrom: [-0.08, 1.10, -1.24],
          lookTo: [-0.06, 1.12, -1.28],
          fov: 44,
          ease: "inout",
          sway: 0.06,
        }}
      >
        <DawnBedroomWindowsillWindingRepairedMusicBoxSet time={t} />
        <OrganicStickman3D
          pos={[-0.08, 0.10, -1.50]}
          rotY={0}
          headColor={HERO_HEAD}
          hair="parted"
          face={face}
          pose={pose}
          time={t}
          blinkSeed={4124}
        />
      </Stage>
      {u > 0.24 ? <SoundRings cx={665} cy={415} count={3} maxR={260} speed={0.42} opacity={0.34} /> : null}
    </AbsoluteFill>
  );
};

/**
 * Shot 21 — Multi-Waypoint & Multi-Beat `choreographPath` at the Sunlit Morning Watch-Shop Doorstep
 * Hero steps out through the open doorway carrying the velvet pocket-watch box (`CARRY_UPPER.twoHandsBox` + `<CarriedProp>`)
 * and offers it gently with a sincere apology to the returning customer (`ponytail={true}`)!
 */
const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroLoc = choreographPath(
    [
      { at: 0.0, pos: [-0.16, 0.08, -1.14], pose: POSES.idle },
      { at: 0.34, pos: [-0.14, 0.04, -0.04] },
      { at: 0.62, pos: [-0.10, 0, 0.44], rotY: 0.62, pose: POSES.idle },
      { at: 1.0, pos: [-0.10, 0, 0.44], rotY: 0.64, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.twoHandsBox.arms },
  );
  const heroFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.bitingLip },
      { at: 0.48, face: FACES.warmConfession, snap: 0.07 },
      { at: 0.80, face: FACES.sereneAcceptance, snap: 0.08 },
    ],
    u,
  );
  const custFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.startledRecognition },
      { at: 0.48, face: FACES.empatheticListen, snap: 0.07 },
      { at: 0.78, face: FACES.warmSmile, snap: 0.08 },
    ],
    u,
  );

  return (
    <Stage
      look={G(morningWatchShopDoorstepLook)}
      quality={q}
      dur={dur}
      focus={2.6}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.18, 1.48, 2.05], look: [-0.04, 1.24, -0.78], fov: 48 },
          { at: 0.48, pos: [-0.88, 1.42, 2.48], look: [0.12, 1.18, 0.28], fov: 47 },
          { at: 1.0, pos: [-0.54, 1.38, 2.66], look: [0.18, 1.16, 0.52], fov: 45 },
        ],
        sway: 0.07,
      }}
    >
      <MorningWatchShopDoorstepReturningPocketWatchSet time={t} />
      <OrganicStickman3D
        pos={heroLoc.pos}
        rotY={heroLoc.rotY}
        headColor={HERO_HEAD}
        hair="parted"
        face={heroFace}
        pose={heroLoc.pose}
        time={t}
        blinkSeed={4125}
      />
      <CarriedProp state={heroLoc} localPos={CARRY_UPPER.twoHandsBox.anchor}>
        <KeepsakeCedarBoxProp velvetColor="#4B6682" />
      </CarriedProp>

      <OrganicStickman3D
        pos={[0.56, 0, 0.86]}
        rotY={-2.42}
        headColor={CUSTOMER_HEAD}
        ponytail={true}
        face={custFace}
        pose={addTalkGesture(u > 0.52 ? POSES.hesitateHand : POSES.idle, t, 0.24)}
        time={t}
        blinkSeed={4126}
      />
      {u > 0.48 ? (
        <SpeechRibbon3D from={[0.04, 1.26, 0.52]} to={[0.44, 1.26, 0.78]} time={t} amp={0.048} />
      ) : null}
    </Stage>
  );
};

/**
 * Shot 22 — Sunlit Office Courtyard Terrace (`choreographPath` + `CARRY_UPPER.twoHandsTray` + `<CarriedProp>`)
 * Hero carries a wooden tray with two steaming coffees over to the colleague seated on `<ParkBenchProp>`!
 */
const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroLoc = choreographPath(
    [
      { at: 0.0, pos: [-1.42, 0, 0.16], pose: POSES.idle },
      { at: 0.56, pos: [0.14, 0, -0.52] },
      { at: 0.76, pos: [0.24, 0, -0.68], rotY: 1.05, pose: POSES.idle },
      { at: 1.0, pos: [0.24, 0, -0.68], rotY: 1.08, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.twoHandsTray.arms },
  );
  const heroFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.awkwardSweat },
      { at: 0.46, face: FACES.warmConfession, snap: 0.07 },
      { at: 0.78, face: FACES.warmSmile, snap: 0.08 },
    ],
    u,
  );
  const colFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.48, face: FACES.startledRecognition, snap: 0.06 },
      { at: 0.74, face: FACES.happyArc, snap: 0.08 },
    ],
    u,
  );

  return (
    <Stage
      look={G(sunlitOfficeCourtyardCoffeeLook)}
      quality={q}
      dur={dur}
      focus={2.9}
      cam={{
        from: [-0.84, 1.44, 2.38],
        to: [-0.32, 1.38, 2.02],
        lookFrom: [0.18, 1.14, -0.82],
        lookTo: [0.54, 1.12, -0.86],
        fov: 47,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <SunlitOfficeTerraceSharingTwoCoffeesSet time={t} />
      <OrganicStickman3D
        pos={heroLoc.pos}
        rotY={heroLoc.rotY}
        headColor={HERO_HEAD}
        hair="parted"
        face={heroFace}
        pose={heroLoc.pose}
        time={t}
        blinkSeed={4127}
      />
      <CarriedProp state={heroLoc} localPos={CARRY_UPPER.twoHandsTray.anchor}>
        <Box size={[0.34, 0.022, 0.22]} pos={[0, -0.02, 0]} color="#7D5E46" />
        <DrinkMugProp pos={[-0.08, -0.01, 0]} seed={4171} steam={true} time={t} />
        <DrinkMugProp pos={[0.08, -0.01, 0]} seed={4172} steam={true} time={t} />
      </CarriedProp>

      <OrganicStickman3D
        pos={[0.96, 0.10, -0.88]}
        rotY={-0.38}
        headColor={COLLEAGUE_HEAD}
        hair="tuft"
        hasGlasses={true}
        face={colFace}
        pose={addTalkGesture(POSES.sitBench, t, 0.24)}
        time={t}
        blinkSeed={4128}
      />
    </Stage>
  );
};

/**
 * Shot 23 — Frame-Within-a-Frame Macro Portrait Through Open Pierced Watch-Shop Timber Window
 * Sunlight & floating golden dust motes catch watery `shine` eyes softening into `sereneAcceptance`.
 */
const S23: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.42, face: FACES.tenderVulnerability, snap: 0.07 },
      { at: 0.74, face: { ...FACES.sereneAcceptance, shine: 1 }, snap: 0.08 },
    ],
    u,
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.idle },
        { at: 0.50, pose: POSES.standReachOutHesitant, snap: 0.14 },
      ],
      u,
    ),
    t,
    0.20,
  );

  return (
    <Stage
      look={G(macroSunlitShopWindowLook)}
      quality={q}
      dur={dur}
      focus={2.05}
      cam={{
        from: [-0.16, 1.38, 1.88],
        to: [0.12, 1.36, 1.62],
        lookFrom: [0.04, 1.30, -0.45],
        lookTo: [0.04, 1.31, -0.45],
        fov: 42,
        ease: "inout",
        sway: 0.06,
      }}
    >
      <MacroSunlitShopWindowKintsugiSmileSet time={t} />
      <OrganicStickman3D
        pos={[0.04, 0, -0.45]}
        rotY={0.08}
        headColor={HERO_HEAD}
        hair="parted"
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4129}
      />
    </Stage>
  );
};

/**
 * Shot 24 — Grand Auteur Multi-Waypoint Crane Pull-Back Finale Over Sunlit Watchmaker Lane & Viaduct Train
 */
const S24: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.28, 0.03, 0.24], [0.54, 0.03, 0.36], u, {
    walkStart: 0.0,
    walkEnd: 0.66,
    stopPose: POSES.idle,
    faceTargetRotY: 0.22,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sereneAcceptance },
      { at: 0.56, face: FACES.warmSmile, snap: 0.08 },
    ],
    u,
  );

  return (
    <ZoomCutTransition dur={dur} zoomOutStart={10} zoomInEnd={0} maxScale={1.12} flashColor="rgba(238,228,210,0.56)">
      <Stage
        look={G(craneMorningWatchmakerLaneLook)}
        quality={q}
        dur={dur}
        focus={4.6}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-0.18, 1.54, 2.94], look: [-0.36, 1.24, -0.65], fov: 48 },
            { at: 0.48, pos: [0.36, 2.48, 4.68], look: [-0.12, 1.42, -2.45], fov: 50 },
            { at: 1.0, pos: [0.88, 3.76, 6.48], look: [0.05, 1.68, -4.20], fov: 52 },
          ],
          sway: 0.08,
        }}
      >
        <GrandCraneSunlitWatchmakerLaneViaductFinaleSet time={t} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={HERO_HEAD}
          hair="parted"
          face={face}
          pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.22)}
          time={t}
          blinkSeed={4130}
        />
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
  0.62, 0.56, 0.72, 0.84, 0.56, 0.56,
  0.58, 0.58, 0.72, 0.58, 0.64, 0.72,
  0.62, 0.84, 0.58, 0.58, 0.58, 0.60,
  0.60, 0.60, 0.68, 0.68, 0.62, 0.64,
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

export const Episode41: React.FC<Episode41Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans41(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep41/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence41: React.FC<Episode41Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans41(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.60))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};

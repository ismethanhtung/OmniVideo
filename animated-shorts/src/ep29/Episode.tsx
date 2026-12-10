// EP29 — "Bình yên thật sự không phải là cuộc đời hết giông bão —
// mà là ngày bạn thôi không còn cần chứng minh mình đang sống tốt với bất kỳ ai"
// Engine v2.10: 21 Pure Full-Screen 3D Visual Cinema Dioramas + 3 Bespoke <PsychologyConceptPlate> Book-Plates!
// 100% Episode Isolation (0 ../ep* imports), 0 indoor potted plants, 0 fillText, 100% distance-locked locomotion,
// Voice-Only (/zerotts-voice-lab 1.zip @ 1.2x, seed=42, 48kHz, ZERO BGM).
import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Stage, type Look, type RenderQuality } from "../engine/Stage";
import { Box, Cyl } from "../engine/kit";
import { OnTwos, steppedTime } from "../engine/ling/OnTwos";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES, sampleFaceTimeline } from "../engine/ling/faceRig";
import { POSES, addHeadPop, addTalkGesture, walkAlongPath } from "../engine/ling/poseRig";
import {
  LingSubtitle,
  PsychologyConceptPlate,
  RainOverlay,
  WhiteFlash,
  ZoomCutTransition,
} from "../engine/ling/fx2d";
import { GOUACHE, withGloom } from "../engine/ling/moods";
import {
  boutiqueCafePhotoLook,
  entrywayArmorRackLook,
  glassShowcaseStreetLook,
  reunionBanquetLook,
  stormyBalconyPostLook,
  BoutiqueCafeColdCoffeePhotoSet,
  EntrywayHeavyArmorCoatsRackSet,
  GlassShowcaseRoomPassersbySet,
  LateNightBalconyRainyStormSet,
  ReunionBanquetRoundTablesSet,
} from "./setsAct1";
import {
  emptyAuditoriumLook,
  rainyBusShelterLook,
  stormyLighthouseLook,
  windyStoneBridgeLook,
  RainyBusShelterOwnUmbrellasSet,
  StormyCoastStoneLighthouseSet,
  WindyBridgeHoldingPaperSignboardsSet,
  WoodenTheaterEmptyAuditoriumSet,
} from "./setsAct2";
import {
  bakeryAlleyWalkLook,
  balconyLaundryCalmLook,
  mirrorCorridorLook,
  mistyPierSketchLook,
  tailorFittingRoomLook,
  watchmakerBenchLook,
  CorridorDrapingTallMirrorsSet,
  DuskAlleyBakeryPaperBagWalkSet,
  MistyPierQuietSketchbookSet,
  RainyVerandaCalmLaundryGatherSet,
  TailorRoomSoftCardiganReleaseSet,
  WatchmakerBenchHeirloomRepairSet,
} from "./setsAct3";
import {
  atticDormerFinaleLook,
  courtyardDinnerLook,
  lanternRainCraneLook,
  macroReliefLook,
  rainyUmbrellaCalmLook,
  rooftopSunsetTeaLook,
  BreezyRooftopSunsetTeaRailSet,
  CourtyardSingleTableWarmDinnerSet,
  CraneUpLanternRoofGardenRainSet,
  LoneWarmAtticWindowGentleRainFinaleSet,
  MacroUnwatchedReliefSmileSet,
  RainyStreetWarmUmbrellaWalkSet,
} from "./setsAct4";
import { shotSpans29 } from "./spans";

export interface Episode29Props {
  captions?: boolean;
  quality?: RenderQuality;
}

const G = (l: Look) => withGloom(l);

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

const SHOT_SUBS: Array<Array<{ at: number; text: string }>> = [
  [
    { at: 0, text: "Trước một tách cà phê thơm chiều cuối tuần, bạn loay hoay chỉnh góc chụp suốt mười lăm phút" },
    { at: 0.50, text: "để rồi lúc đặt điện thoại xuống — cà phê đã nguội ngắt từ bao giờ." },
  ],
  [
    { at: 0, text: "Trong những buổi gặp đông người, ai cũng cố ngồi thật thẳng và kể chuyện sáng sủa nhất" },
    { at: 0.50, text: "như thể thừa nhận mình đang chật vật là sẽ lập tức thua cuộc." },
  ],
  [
    { at: 0, text: "Xã hội học gọi đó là cái tôi trong gương:" },
    { at: 0.46, text: "sống dựa vào hình ảnh phản chiếu trong đôi mắt phán xét của người đối diện." },
  ],
  [
    { at: 0, text: "Ta biến căn phòng đời mình thành tủ kính trưng bày ngoài mặt phố" },
    { at: 0.48, text: "mà quên mất người qua đường chỉ lướt ngang vài giây rồi rẽ về nỗi lo riêng họ." },
  ],
  [
    { at: 0, text: "Mệt mỏi sâu nhất không đến từ tám tiếng lao động, mà từ bộ áo giáp hoàn hảo mỗi sáng" },
    { at: 0.52, text: "chỉ dám trút xuống khi cánh cửa gỗ sau lưng đã khép kín lúc nửa đêm." },
  ],
  [
    { at: 0, text: "Ngay cả trong ngày lòng đầy giông gió, ta vẫn cố chọn một tấm ảnh rực rỡ để đăng lên" },
    { at: 0.50, text: "vì sợ người khác thấy sự chênh vênh hơn cả việc chính mình đang đau." },
  ],
  [
    { at: 0, text: "Nhiều năm tuổi trẻ, ta đứng gồng dưới luồng đèn rọi tưởng tượng giữa sân khấu" },
    { at: 0.50, text: "sợ bước sai một nhịp bị chê cười — nhưng hàng ghế khán giả phía dưới vốn trống không." },
  ],
  [
    { at: 0, text: "Dưới mái hiên xe buýt chiều mưa, ai cũng đang cúi đầu soi vào vầng sáng nhỏ của riêng mình." },
    { at: 0.50, text: "Chẳng ai thức đến hai giờ sáng để nhớ về một lần vấp ngã của bạn đâu." },
  ],
  [
    { at: 0, text: "Đó là hiệu ứng ánh đèn sân khấu: phóng đại quá mức ánh nhìn đám đông" },
    { at: 0.48, text: "tự giam cuộc đời thật của mình vào kịch bản của những người thậm chí chẳng hề xem." },
  ],
  [
    { at: 0, text: "Khi cố ôm hàng chục tấm biển chứng minh giá trị để đi qua cây cầu đầy gió" },
    { at: 0.50, text: "chính sức nặng của sự sĩ diện ấy mới là thứ làm bước chân bạn chao đảo nhất." },
  ],
  [
    { at: 0, text: "Hãy nhìn ngọn hải đăng đá xám ngoài mũi biển chiều giông: sóng vỗ trắng xóa dưới chân" },
    { at: 0.50, text: "nhưng nó chẳng cần giải thích với cơn bão rằng mình vững vàng thế nào." },
  ],
  [
    { at: 0, text: "Bình yên thật sự không phải đợi bầu trời hết mây đen — mà là sự tự chấp nhận thầm lặng" },
    { at: 0.52, text: "khi bạn thu hồi quyền chấm điểm cuộc đời từ tay người ngoài về lại lồng ngực mình." },
  ],
  [
    { at: 0, text: "Tự do bắt đầu vào ngày bạn phủ tấm vải ấm lên những chiếc gương soi xét dọc hành lang" },
    { at: 0.50, text: "và mở toang cánh cửa cuối phòng để gió thật ngoài hiên ùa vào." },
  ],
  [
    { at: 0, text: "Bạn trả lại chiếc áo vai độn quá rộng không thuộc về mình lên giá gỗ" },
    { at: 0.48, text: "cho phép đôi vai rũ xuống mềm mại — bình thường thôi nhưng dễ thở vô cùng." },
  ],
  [
    { at: 0, text: "Hãy thử làm một điều tỉ mẩn và tử tế mà không kể cho bất kỳ ai biết:" },
    { at: 0.48, text: "tự tay sửa lại món đồ cũ dưới đèn vàng, chỉ vì chính bạn thấy vui." },
  ],
  [
    { at: 0, text: "Khi cơn mưa bất chợt đổ xuống ban công chiều, người tự do bên trong không còn than trách" },
    { at: 0.50, text: "họ điềm tĩnh xếp áo vào giỏ, rồi đứng ngắm màn mưa bạc làm dịu cả dãy phố." },
  ],
  [
    { at: 0, text: "Bước chậm qua con hẻm nhỏ lúc lên đèn, ôm túi bánh mì nướng thơm mùi bơ nóng" },
    { at: 0.50, text: "chẳng còn chạnh lòng khi một chiếc xe hào nhoáng vừa vội vã lướt qua." },
  ],
  [
    { at: 0, text: "Ngồi nơi đầu cầu gỗ mặt hồ sương, phác vài nét chì lên trang giấy trắng" },
    { at: 0.48, text: "bạn nhận ra khoảnh khắc đẹp nhất đời người đều diễn ra khi không cần khán giả." },
  ],
  [
    { at: 0, text: "Sẽ đến ngày nghe tin ai đó hiểu lầm hoặc đánh giá thấp mình" },
    { at: 0.48, text: "bạn chỉ khẽ mỉm cười nhẹ nhõm thay vì thức trắng đêm tìm lời thanh minh." },
  ],
  [
    { at: 0, text: "Một bữa cơm chiều giản dị dưới giàn đèn nhỏ ngoài sân, ăn chậm rãi chẳng cần chụp lại" },
    { at: 0.50, text: "hóa ra lại ấm áp hơn trăm bàn tiệc ồn ào." },
  ],
  [
    { at: 0, text: "Bước ra sân thượng lộng gió lúc hoàng hôn, đặt tách trà nóng xuống lan can sắt" },
    { at: 0.50, text: "khi không một ống kính nào hướng về mình — lồng ngực bỗng rộng như bầu trời trước mặt." },
  ],
  [
    { at: 0, text: "Phố đêm vẫn mưa bay và ngày mai vẫn còn những khúc quanh chưa biết trước" },
    { at: 0.50, text: "nhưng người cầm chiếc ô ấm đi trong mưa đã không còn sợ ướt lòng bởi ánh nhìn thế gian." },
  ],
  [
    { at: 0, text: "Bạn không cần phải rực rỡ hơn hôm qua để xứng đáng được bình yên" },
    { at: 0.48, text: "cũng chẳng cần chứng minh mình đang hạnh phúc để hạnh phúc ấy trở thành sự thật." },
  ],
  [
    { at: 0, text: "Giông bão ngoài hiên có thể chưa dừng hẳn, nhưng ngay giây phút bạn mỉm cười khép rèm" },
    { at: 0.50, text: "và thôi đóng vai trước thiên hạ — mùa bình yên thật sự trong đời bạn đã bắt đầu." },
  ],
];

const getShotSub = (idx: number, u: number) => {
  const list = SHOT_SUBS[idx] ?? [];
  let cur = list[0]?.text ?? "";
  for (const it of list) if (u >= it.at) cur = it.text;
  return cur;
};

type ShotFC = React.FC<{ q: RenderQuality; dur: number }>;

// ============================== ACT I ==============================
const S01: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.awkwardSweat, lookY: 0.2 } },
      { at: 0.5, face: { ...FACES.sad, gloom: 0.62, lookY: 0.28 }, snap: 0.08 },
    ],
    u,
  );
  const pose = u < 0.5 ? POSES.sitHoldPhone : addHeadPop(POSES.sitSlumpHandsDown, beatPop(u, 0.5));
  return (
    <Stage
      look={G(boutiqueCafePhotoLook)}
      quality={q}
      dur={dur}
      focus={2.7}
      cam={{ from: [0.45, 1.58, 2.35], to: [0.25, 1.50, 1.98], lookFrom: [0, 1.12, -1.05], fov: 47, sway: 0.1 }}
    >
      <BoutiqueCafeColdCoffeePhotoSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.06, 0.10, -1.38]}
        rotY={0.18}
        face={face}
        pose={pose}
        time={t}
        headColor="#F2ECE2"
        blinkSeed={291}
      />
    </Stage>
  );
};

const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.warmSmile, sweat: 0.5 } },
      { at: 0.5, face: { ...FACES.awkwardSweat, gloom: 0.5 }, snap: 0.08 },
    ],
    u,
  );
  return (
    <Stage
      look={G(reunionBanquetLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{ from: [0.35, 1.65, 2.95], to: [0.15, 1.56, 2.52], lookFrom: [0, 1.15, -1.5], fov: 48, sway: 0.11 }}
    >
      <ReunionBanquetRoundTablesSet time={t} />
      <OrganicStickman3D
        pos={[0, 0.10, -1.64]}
        rotY={0.05}
        face={face}
        pose={addTalkGesture(POSES.raiseGlass, t * 1.1, 0.55)}
        time={t}
        headColor="#F2ECE2"
        blinkSeed={292}
      />
    </Stage>
  );
};

// CONCEPT PLATE 01 — Looking-Glass Self
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="TÂM LÝ HỌC XÃ HỘI"
    title="CÁI TÔI TRONG GƯƠNG"
    term="Looking-Glass Self · Charles Horton Cooley"
    definition="Khuynh hướng định giá bản thân không phải bằng cảm nhận chân thật từ bên trong, mà thông qua hình ảnh ta tưởng tượng mình đang hiện lên trong đôi mắt phán xét của người khác."
    motif="looking-glass"
    layout="art-left"
    palette="slate"
  />
);

const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.anxious, lookX: -0.35 } },
      { at: 0.5, face: { ...FACES.sad, gloom: 0.58, lookX: 0.35 }, snap: 0.08 },
    ],
    u,
  );
  return (
    <Stage
      look={G(glassShowcaseStreetLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{ from: [0.65, 1.78, 3.95], to: [0.38, 1.68, 3.42], lookFrom: [0, 1.35, -1.8], fov: 49, sway: 0.11 }}
    >
      <GlassShowcaseRoomPassersbySet time={t} />
      <OrganicStickman3D
        pos={[-0.18, 0.24, -1.62]}
        rotY={0.22}
        face={face}
        pose={POSES.standElbowsOut}
        time={t}
        headColor="#F2ECE2"
        blinkSeed={294}
      />
    </Stage>
  );
};

const S05: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.35, 0, -1.75], [-0.45, 0, -1.25], u, {
    walkEnd: 0.48,
    stopPose: POSES.slumpTired,
    faceTargetRotY: 0.25,
  });
  return (
    <Stage
      look={G(entrywayArmorRackLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{ from: [0.35, 1.62, 2.75], to: [0.18, 1.52, 2.35], lookFrom: [-0.05, 1.18, -1.75], fov: 48, sway: 0.1 }}
    >
      <EntrywayHeavyArmorCoatsRackSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        face={{ ...FACES.sleepy, gloom: 0.65 }}
        pose={loc.pose}
        time={t}
        headColor="#ECE6DC"
        blinkSeed={295}
      />
    </Stage>
  );
};

const S06: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <AbsoluteFill>
      <Stage
        look={G(stormyBalconyPostLook)}
        quality={q}
        dur={dur}
        focus={2.8}
        cam={{ from: [-0.65, 1.62, 2.65], to: [-0.42, 1.54, 2.25], lookFrom: [0.25, 1.25, -1.25], fov: 48, sway: 0.12 }}
      >
        <LateNightBalconyRainyStormSet time={t} />
        <OrganicStickman3D
          pos={[0.12, 0.10, -0.95]}
          rotY={-0.32}
          face={{ ...FACES.sad, gloom: 0.68, lookY: 0.22 }}
          pose={POSES.sitHoldPhone}
          time={t}
          headColor="#ECE6DC"
          blinkSeed={296}
        />
      </Stage>
      <RainOverlay count={52} opacity={0.22} />
    </AbsoluteFill>
  );
};

// ============================== ACT II ==============================
const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.awkwardSweat, gloom: 0.5 } },
      { at: 0.5, face: { ...FACES.shocked, gloom: 0.35 }, snap: 0.08 },
    ],
    u,
  );
  return (
    <Stage
      look={G(emptyAuditoriumLook)}
      quality={q}
      dur={dur}
      focus={4.2}
      cam={{ from: [0.35, 1.72, 2.55], to: [0.65, 2.05, 3.85], lookFrom: [0, 1.25, -1.55], fov: 50, sway: 0.1 }}
    >
      <WoodenTheaterEmptyAuditoriumSet time={t} />
      <OrganicStickman3D
        pos={[0, 0.42, -1.55]}
        rotY={0.12}
        face={face}
        pose={POSES.standElbowsOut}
        time={t}
        headColor="#F4EFE6"
        blinkSeed={297}
      />
    </Stage>
  );
};

const S08: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyBusShelterLook)}
        quality={q}
        dur={dur}
        focus={3.2}
        cam={{ from: [0.55, 1.62, 3.25], to: [0.35, 1.55, 2.82], lookFrom: [0, 1.18, -1.35], fov: 48, sway: 0.11 }}
      >
        <RainyBusShelterOwnUmbrellasSet time={t} />
        <OrganicStickman3D
          pos={[1.05, 0, -0.78]}
          rotY={-0.32}
          face={{ ...FACES.calm, lookX: -0.35 }}
          pose={POSES.idle}
          time={t}
          headColor="#F2ECE2"
          blinkSeed={298}
        />
      </Stage>
      <RainOverlay count={44} opacity={0.18} />
    </AbsoluteFill>
  );
};

// CONCEPT PLATE 02 — The Spotlight Effect
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="TÂM LÝ HỌC NHẬN THỨC"
    title="HIỆU ỨNG ÁNH ĐÈN SÂN KHẤU"
    term="The Spotlight Effect · Thomas Gilovich"
    definition="Ảo giác khiến con người tin rằng mọi ánh mắt đều đang soi chiếu từng sơ suất của mình — trong khi thực tế ai cũng đang mải lo cho bộ phim dang dở của chính họ."
    motif="spotlight-stage"
    layout="art-right"
    palette="ochre"
  />
);

const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.55, 0, -1.25], [0.25, 0, -0.15], u, {
    walkEnd: 0.52,
    stopPose: POSES.holdBoulder,
    faceTargetRotY: 0.32,
  });
  return (
    <Stage
      look={G(windyStoneBridgeLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{ from: [0.65, 1.68, 3.45], to: [0.35, 1.58, 2.95], lookFrom: [-0.25, 1.22, -1.65], fov: 49, sway: 0.12 }}
    >
      <WindyBridgeHoldingPaperSignboardsSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        face={{ ...FACES.anxious, sweat: 0.65 }}
        pose={loc.pose}
        time={t}
        headColor="#F0EAE0"
        blinkSeed={2910}
      />
      {/* Heavy stack of bulky brass/wood display frames carried awkwardly at waist */}
      <group position={[loc.pos[0] + Math.sin(loc.rotY) * 0.34, 0.78, loc.pos[2] + Math.cos(loc.rotY) * 0.34]} rotation={[0.12, loc.rotY, -0.08]}>
        <Box size={[0.42, 0.32, 0.08]} pos={[0, 0, 0]} color="#8C6E46" />
        <Box size={[0.38, 0.28, 0.08]} pos={[0.04, 0.08, 0.09]} rot={[0, 0, 0.14]} color={GOUACHE.slateBlue} />
      </group>
    </Stage>
  );
};

const S11: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <AbsoluteFill>
      <Stage
        look={G(stormyLighthouseLook)}
        quality={q}
        dur={dur}
        focus={4.5}
        cam={{ from: [-0.65, 1.72, 3.85], to: [-0.35, 1.82, 3.35], lookFrom: [0.25, 1.65, -4.2], fov: 50, sway: 0.12 }}
      >
        <StormyCoastStoneLighthouseSet time={t} />
        <OrganicStickman3D
          pos={[-1.25, 0.08, -0.75]}
          rotY={0.42}
          face={{ ...FACES.peaceful, lookY: -0.22 }}
          pose={POSES.idle}
          time={t}
          headColor="#F4EFE6"
          blinkSeed={2911}
        />
      </Stage>
      <RainOverlay count={46} opacity={0.18} />
    </AbsoluteFill>
  );
};

// CONCEPT PLATE 03 — Quiet Self-Acceptance
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="TRIẾT LÝ TỰ DO NỘI TÂM"
    title="TỰ CHẤP NHẬN THẦM LẶNG"
    term="Quiet Self-Acceptance & Inner Sovereignty"
    definition="Trạng thái bình yên vững chãi khi ta thôi biến đời mình thành bài thi chờ thế gian chấm điểm — cho phép mưa nắng tự nhiên đi qua mà lòng vẫn trọn vẹn an nhiên."
    motif="unwatched-terrace"
    layout="art-left"
    palette="crimson"
  />
);

// ============================== ACT III ==============================
const S13: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([0.15, 0, 0.25], [0.05, 0, -3.25], u, { phaseOffset: 0.12 });
  return (
    <Stage
      look={G(mirrorCorridorLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{ from: [-0.85, 1.65, 2.85], to: [-0.55, 1.58, 1.95], lookFrom: [0, 1.38, -5.5], fov: 49, sway: 0.11 }}
    >
      <CorridorDrapingTallMirrorsSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        face={FACES.warmSmile}
        pose={loc.pose}
        time={t}
        headColor="#F4EFE6"
        blinkSeed={2913}
      />
    </Stage>
  );
};

const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, lookX: -0.3 } },
      { at: 0.48, face: { ...FACES.gentleClosed, mouthSmile: 0.48 }, snap: 0.1 },
    ],
    u,
  );
  return (
    <Stage
      look={G(tailorFittingRoomLook)}
      quality={q}
      dur={dur}
      focus={2.9}
      cam={{ from: [0.35, 1.62, 2.65], to: [0.18, 1.54, 2.25], lookFrom: [-0.25, 1.25, -1.55], fov: 47, sway: 0.1 }}
    >
      <TailorRoomSoftCardiganReleaseSet time={t} />
      <OrganicStickman3D
        pos={[0.32, 0, -1.12]}
        rotY={-0.25}
        face={face}
        pose={addTalkGesture(POSES.idle, t * 0.75, 0.35)}
        time={t}
        headColor="#F4EFE6"
        blinkSeed={2914}
      />
    </Stage>
  );
};

const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, lookY: 0.22 } },
      { at: 0.5, face: { ...FACES.warmSmile, lookY: 0.18, blush: 0.2 }, snap: 0.09 },
    ],
    u,
  );
  return (
    <Stage
      look={G(watchmakerBenchLook)}
      quality={q}
      dur={dur}
      focus={2.5}
      cam={{ from: [0.38, 1.56, 2.22], to: [0.18, 1.48, 1.88], lookFrom: [-0.12, 1.08, -0.95], fov: 46, sway: 0.1 }}
    >
      <WatchmakerBenchHeirloomRepairSet time={t} />
      <OrganicStickman3D
        pos={[-0.22, 0.10, -1.32]}
        rotY={0.18}
        hasGlasses
        face={face}
        pose={addTalkGesture(POSES.sitStudyDesk, t * 0.85, 0.35)}
        time={t}
        headColor="#F4EFE6"
        blinkSeed={2915}
      />
    </Stage>
  );
};

const S16: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <AbsoluteFill>
      <Stage
        look={G(balconyLaundryCalmLook)}
        quality={q}
        dur={dur}
        focus={3.0}
        cam={{ from: [0.55, 1.62, 2.65], to: [0.32, 1.55, 2.25], lookFrom: [-0.15, 1.25, -1.65], fov: 48, sway: 0.1 }}
      >
        <RainyVerandaCalmLaundryGatherSet time={t} />
        <OrganicStickman3D
          pos={[-0.48, 0, -1.05]}
          rotY={0.38}
          face={{ ...FACES.peaceful, mouthSmile: 0.42 }}
          pose={POSES.idle}
          time={t}
          headColor="#F4EFE6"
          blinkSeed={2916}
        />
      </Stage>
      <RainOverlay count={38} opacity={0.16} />
    </AbsoluteFill>
  );
};

const S17: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.45, 0.08, -0.85], [1.15, 0.08, -0.72], u, { phaseOffset: 0.16 });
  return (
    <Stage
      look={G(bakeryAlleyWalkLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{ from: [0.45, 1.65, 3.35], to: [0.75, 1.58, 2.95], lookFrom: [-0.15, 1.28, -2.15], fov: 48, sway: 0.12 }}
    >
      <DuskAlleyBakeryPaperBagWalkSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        face={FACES.warmSmile}
        pose={loc.pose}
        time={t}
        headColor="#F4EFE6"
        blinkSeed={2917}
      />
      {/* Warm kraft-paper bakery bag with golden baguette tip held at hero's side */}
      <group position={[loc.pos[0] + 0.16, 0.76, loc.pos[2] + 0.16]} rotation={[0, loc.rotY, 0]}>
        <Box size={[0.18, 0.26, 0.14]} pos={[0, 0, 0]} color="#C8A272" />
        <Cyl r={0.045} h={0.16} pos={[0, 0.16, 0]} rot={[0, 0, 0.18]} color="#DF9E52" />
      </group>
    </Stage>
  );
};

const S18: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage
      look={G(mistyPierSketchLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{ from: [0.65, 1.56, 2.75], to: [0.42, 1.48, 2.32], lookFrom: [-0.08, 1.05, -2.25], fov: 48, sway: 0.1 }}
    >
      <MistyPierQuietSketchbookSet time={t} />
      <OrganicStickman3D
        pos={[-0.40, 0.18, -1.68]}
        rotY={0.48}
        face={{ ...FACES.peaceful, mouthSmile: 0.4 }}
        pose={addTalkGesture(POSES.sitBench, t * 0.75, 0.35)}
        time={t}
        headColor="#F4EFE6"
        blinkSeed={2918}
      />
      {/* Open cream sketchbook resting on knees */}
      <Box size={[0.30, 0.025, 0.22]} pos={[-0.24, 0.70, -1.42]} rot={[0.32, 0.48, 0]} color="#EFE7D6" />
    </Stage>
  );
};

// ============================== ACT IV ==============================
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, shine: 0.55 } },
      { at: 0.45, face: { ...FACES.warmSmile, shine: 0.84, blush: 0.26 }, snap: 0.1 },
    ],
    u,
  );
  return (
    <Stage
      look={G(macroReliefLook)}
      quality={q}
      dur={dur}
      focus={1.46}
      cam={{ from: [-0.12, 1.38, 1.52], to: [-0.04, 1.36, 1.35], lookFrom: [-0.02, 1.32, 0], fov: 44, sway: 0.09 }}
    >
      <MacroUnwatchedReliefSmileSet time={t} />
      <OrganicStickman3D pos={[-0.04, 0, 0]} rotY={0.12} face={face} pose={POSES.idle} time={t} headColor="#F4EFE6" blinkSeed={2919} />
    </Stage>
  );
};

const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, mouthSmile: 0.35 } },
      { at: 0.5, face: { ...FACES.gentleClosed, mouthSmile: 0.5 }, snap: 0.1 },
    ],
    u,
  );
  return (
    <Stage
      look={G(courtyardDinnerLook)}
      quality={q}
      dur={dur}
      focus={2.8}
      cam={{ from: [0.38, 1.58, 2.55], to: [0.18, 1.50, 2.18], lookFrom: [0, 1.12, -1.25], fov: 47, sway: 0.1 }}
    >
      <CourtyardSingleTableWarmDinnerSet time={t} />
      <OrganicStickman3D
        pos={[0, 0.10, -1.62]}
        rotY={0.08}
        face={face}
        pose={addTalkGesture(POSES.sitTable, t * 0.85, 0.45)}
        time={t}
        headColor="#F4EFE6"
        blinkSeed={2920}
      />
    </Stage>
  );
};

const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.85, 0, -1.25], [0.22, 0, -2.55], u, {
    walkEnd: 0.54,
    stopPose: POSES.leanRailing,
    faceTargetRotY: 0.52,
  });
  return (
    <Stage
      look={G(rooftopSunsetTeaLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{ from: [1.45, 1.68, 2.65], to: [1.15, 1.60, 2.18], lookFrom: [0.15, 1.22, -3.25], fov: 49, sway: 0.11 }}
    >
      <BreezyRooftopSunsetTeaRailSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        face={{ ...FACES.warmSmile, shine: 0.65 }}
        pose={loc.pose}
        time={t}
        headColor="#F4EFE6"
        blinkSeed={2921}
      />
    </Stage>
  );
};

const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.75, 0, -0.75], [1.15, 0, -0.62], u, { phaseOffset: 0.2 });
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyUmbrellaCalmLook)}
        quality={q}
        dur={dur}
        focus={3.6}
        cam={{ from: [0.35, 1.68, 3.55], to: [0.65, 1.62, 3.08], lookFrom: [0, 1.28, -2.2], fov: 49, sway: 0.12 }}
      >
        <RainyStreetWarmUmbrellaWalkSet time={t} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          face={FACES.warmSmile}
          pose={loc.pose}
          time={t}
          headColor="#F4EFE6"
          blinkSeed={2922}
        />
        {/* Warm amber umbrella canopy held high above hero's head (clear of face!) */}
        <group position={[loc.pos[0], 1.98, loc.pos[2]]}>
          <Cyl r={0.014} h={0.88} pos={[0.14, -0.38, 0.08]} color="#3A2E24" />
          <Cyl r={0.68} h={0.18} pos={[0.06, 0.08, 0]} color="#D89A54" />
        </group>
      </Stage>
      <RainOverlay count={44} opacity={0.18} />
      <WhiteFlash at={Math.round(dur * 0.42)} dur={10} peak={0.24} color="#FFF0D2" />
    </AbsoluteFill>
  );
};

const S23: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <AbsoluteFill>
      <Stage
        look={G(lanternRainCraneLook)}
        quality={q}
        dur={dur}
        focus={5.8}
        cam={{
          from: [0.18, 1.58, 1.48],
          to: [0.58, 3.22, 4.78],
          lookFrom: [0.05, 1.22, -2.35],
          lookTo: [0, 1.58, -6.2],
          fov: 48,
          fovTo: 54,
          ease: "inout",
          sway: 0.07,
        }}
      >
        <CraneUpLanternRoofGardenRainSet time={t} />
        <OrganicStickman3D
          pos={[-0.12, 0.32, -2.10]}
          rotY={0.48}
          face={FACES.warmSmile}
          pose={addTalkGesture(POSES.raiseGlass, t * 0.85, 0.5)}
          time={t}
          headColor="#F4EFE6"
          blinkSeed={2923}
        />
      </Stage>
      <RainOverlay count={30} opacity={0.13} />
    </AbsoluteFill>
  );
};

const S24: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={10} zoomInEnd={0} maxScale={1.14} flashColor="rgba(232,224,208,0.62)">
      <AbsoluteFill>
        <Stage
          look={G(atticDormerFinaleLook)}
          quality={q}
          dur={dur}
          focus={6.2}
          cam={{
            from: [0.15, 2.38, 2.85],
            to: [0.35, 2.55, 4.42],
            lookFrom: [0, 2.38, -3.5],
            fov: 48,
            ease: "inout",
            sway: 0.08,
          }}
        >
          <LoneWarmAtticWindowGentleRainFinaleSet time={t} />
        </Stage>
        <RainOverlay count={32} opacity={0.14} />
      </AbsoluteFill>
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
  0.58, 0.56, 0.70, 0.56, 0.58, 0.56,
  0.62, 0.56, 0.70, 0.55, 0.58, 0.70,
  0.56, 0.58, 0.58, 0.58, 0.56, 0.58,
  0.60, 0.58, 0.62, 0.56, 0.70, 0.62,
];

const ShotWithSub: React.FC<{ idx: number; q: RenderQuality; dur: number; captions: boolean }> = ({ idx, q, dur, captions }) => {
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

export const Episode29: React.FC<Episode29Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans29(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep29/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence29: React.FC<Episode29Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans29(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.58))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};

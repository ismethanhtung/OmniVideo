// EP33 — "Học cách phân biệt giữa ‘cô đơn nên cần một người’ và ‘thật lòng thương một người’:
// Đừng đi siêu thị khi bụng đang quá đói." (Emotional Hunger vs. Intentional Love)
// Engine v2.11 Auteur Flagship:
// - >= 600 substantive lines per setsAct1..4.tsx (2,700 total lines of lived-in 3D architecture & props!)
// - Real-world DOP camera blocking (rainy convenience-store threshold, doorframe kitchen, foreground bokeh cafe OTS,
//   rainy bridge chestGap, 85mm shine-eye close-up, side-by-side golden canal walk, sweeping dusk crane finale)
// - 3 Pre-Built <PsychologyConceptPlate> Book-Plates (midnight-cart, scarcity-mirror, full-table-love)
// - 100% Episode Isolation (0 ../ep* imports), 0 indoor potted plants, 0 fillText, 100% distance-locked locomotion,
// - Voice-Only (/zerotts-voice-lab 1.zip @ 1.2x, seed=42, 48kHz, ZERO BGM).
import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Stage, type Look, type RenderQuality } from "../engine/Stage";
import { Box, Cyl } from "../engine/kit";
import { OnTwos, steppedTime } from "../engine/ling/OnTwos";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES, sampleFaceTimeline } from "../engine/ling/faceRig";
import { POSES, addHeadPop, addTalkGesture, samplePoseTimeline, walkAlongPath } from "../engine/ling/poseRig";
import {
  LingSubtitle,
  PsychologyConceptPlate,
  RainOverlay,
  ZoomCutTransition,
} from "../engine/ling/fx2d";
import { GOUACHE, withGloom } from "../engine/ling/moods";
import {
  lonelyPhone130AMLook,
  midnightStoreRainLook,
  noisyLateCafeUnseenLook,
  rainyBusShelterUmbrellaLook,
  staleSnackMorningKitchenLook,
  DarkBedroom130AMPhoneClutchSet,
  MidnightConvenienceStoreRainSet,
  MorningKitchenUnopenedJunkSnacksSet,
  NoisyLateNightCafeUnseenAcrossTableSet,
  RainyBusShelterStrangerUmbrellaSet,
} from "./setsAct1";
import {
  crackedBasinCourtyardLook,
  duskLanternCrowdLook,
  rainyBridgeChestGapLook,
  silentSofaTwoWorldsLook,
  CrackedClayBasinCourtyardFountainSet,
  CrowdedDuskLanternStreetExtinguishedSet,
  RainyBridgeCouplesPassingChestGapSet,
  SilentApartmentSofaTwoWorldsApartSet,
} from "./setsAct2";
import {
  crispExitConvenienceLook,
  fridayReadingLampLook,
  morningRiversideWalkLook,
  sunlitBakeryBreadLook,
  sunlitCrossroadsDeclineLook,
  warmSoupKitchenLook,
  ConvenienceStoreSettingDownBasketExitSet,
  MorningBakeryChoosingFreshBreadSet,
  MorningRiversideJogSteadyBreathSet,
  QuietFridayArmchairReadingLampSet,
  SunlitCrossroadsPoliteDeclineSet,
  WarmKitchenCookingWholesomeSoupSet,
} from "./setsAct3";
import {
  duskBoulevardCraneFinaleLook,
  eveningTerraceCityLightsLook,
  goldenDuskCanalWalkLook,
  macroMorningWholenessLook,
  openWindowSharedTeaLook,
  sunnyBookshopBenchLook,
  CranePullbackDuskBoulevardFinaleSet,
  EveningTerraceOverlookingCityLightsSet,
  GoldenDuskCanalSideBySideWalkSet,
  MacroSelfSufficientWarmthWindowSet,
  OpenWindowWoodenTableSharedTeaSet,
  SunnyBookshopParkBenchSharedSmileSet,
} from "./setsAct4";
import { shotSpans33 } from "./spans";

export interface Episode33Props {
  captions?: boolean;
  quality?: RenderQuality;
}

const G = (l: Look) => withGloom(l);
const HERO_HEAD = GOUACHE.agedCream;
const COMPANION_HEAD = "#EFE8DC";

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
    { at: 0, text: "Bước vào cửa hàng tiện lợi lúc một giờ sáng giữa cơn mưa buốt và chiếc bụng réo cồn cào" },
    { at: 0.50, text: "ánh đèn huỳnh quang ấm sực khiến món nào trên kệ trông cũng giống hệt thứ mình đang thiếu." },
  ],
  [
    { at: 0, text: "Chỉ đến sáng hôm sau, nhìn mặt bàn bếp chất đầy những gói bánh kẹo ngọt gắt chẳng hợp khẩu vị" },
    { at: 0.50, text: "ta mới nhận ra đêm qua mình không hề thích chúng — mình chỉ đang quá đói mà thôi." },
  ],
  [
    { at: 0, text: "Tâm lý học hành vi gọi đó là cơn đói cảm xúc: khi lòng đang rỗng và lạnh" },
    { at: 0.48, text: "ta không chọn người thực sự đồng điệu, mà vơ vội bất kỳ ai vừa kịp phát sáng trong bóng tối." },
  ],
  [
    { at: 0, text: "Giống hệt những đêm một rưỡi sáng nằm co người trong chăn lạnh" },
    { at: 0.48, text: "chỉ một dòng tin nhắn hỏi thăm vu vơ làm màn hình sáng lên cũng đủ khiến bạn ngỡ là định mệnh." },
  ],
  [
    { at: 0, text: "Khi đứng co ro quá lâu dưới mái hiên trạm xe buýt ngập gió lùa" },
    { at: 0.48, text: "người ta rất dễ bước vội vào chiếc ô đầu tiên đi ngang qua — chẳng kịp nhìn xem ô ấy rẽ hướng nào." },
  ],
  [
    { at: 0, text: "Để rồi ngồi đối diện nhau giữa quán khuya ồn ã tiếng ly tách" },
    { at: 0.50, text: "người kia mãi cúi đầu lướt điện thoại, còn mình vẫn lẻ loi y nguyên như lúc chưa có ai ngồi cùng." },
  ],
  [
    { at: 0, text: "Bởi một chiếc chậu đất nung đã nứt ngang thân thì dù có hứng bao nhiêu gáo nước từ bên ngoài" },
    { at: 0.50, text: "chỉ vài phút sau nước cũng rỉ cạn qua kẽ vỡ dưới chân mình." },
  ],
  [
    { at: 0, text: "Giữa con phố chiều đông nghịt người sánh đôi, nỗi sợ bị bỏ lại phía sau khiến ta chộp vội chiếc đèn giấy" },
    { at: 0.52, text: "thứ ánh sáng leo lét vừa gặp một cơn gió thật đã vội tắt ngấm." },
  ],
  [
    { at: 0, text: "Nhà phân tâm học Erich Fromm từng vạch rõ: cô đơn nói “tôi thương bạn vì tôi cần bạn”" },
    { at: 0.50, text: "còn tình yêu trưởng thành nói rằng: “Tôi cần bạn vì tôi thương chính con người bạn.”" },
  ],
  [
    { at: 0, text: "Khi đến với nhau chỉ để thuê một người gác cổng cho nỗi trống trải" },
    { at: 0.48, text: "hai người sẽ sớm ngồi ở hai đầu ghế sofa — cách nhau một gang tay mà xa nhau cả một thế giới." },
  ],
  [
    { at: 0, text: "Nỗi cô đơn khi ở một mình chỉ buốt như cơn gió ngoài hiên;" },
    { at: 0.48, text: "nhưng cô đơn ngay cạnh người chẳng hiểu gì về mình mới là vết rỗng lạnh thấu tận lồng ngực." },
  ],
  [
    { at: 0, text: "Muốn biết mình đang cần chiếc phao cứu sinh hay thật lòng thương một người, hãy tự hỏi:" },
    { at: 0.50, text: "nếu ngày mai đời mình đã hoàn toàn ấm êm, mình có còn muốn nắm tay người ấy nữa không?" },
  ],
  [
    { at: 0, text: "Tỉnh thức bắt đầu từ khoảnh khắc bạn nhẹ nhàng đặt chiếc giỏ nhựa đầy những món mua vội xuống kệ" },
    { at: 0.52, text: "hít một hơi thật sâu, rồi bình thản bước ra bầu không khí đêm trong vắt." },
  ],
  [
    { at: 0, text: "Thay vì ngấu nghiến những gói đồ ăn liền của sự tạm bợ, hãy tự vào bếp bật ngọn lửa nhỏ" },
    { at: 0.50, text: "thái từng lát rau củ tươi và nấu cho riêng mình một nồi súp nóng hổi đàng hoàng." },
  ],
  [
    { at: 0, text: "Học cách ngồi yên trong một tối thứ sáu không tiếng chuông báo, bên đèn vàng và tách trà bốc khói" },
    { at: 0.52, text: "mở một trang sách hay mà không còn thấy hoảng hốt như người bị bỏ rơi." },
  ],
  [
    { at: 0, text: "Khi đôi chân bạn tự đứng vững trên con đường chạy bộ ven sông mỗi sớm" },
    { at: 0.50, text: "lồng ngực tự khắc ấm lên bằng nhịp thở của chính mình chứ không cần vay mượn hơi ấm vội vã." },
  ],
  [
    { at: 0, text: "Lúc cái bụng đã được nuôi dưỡng tử tế, bạn bước vào tiệm bánh đầu ngõ với ánh mắt thong thả:" },
    { at: 0.50, text: "không còn vơ đại cho đầy giỏ, mà biết rõ mình thật sự yêu mùi bánh mì nướng nào." },
  ],
  [
    { at: 0, text: "Và đứng trước một lời rủ rê vội vàng nhưng lệch nhịp ở ngã tư ngập nắng" },
    { at: 0.50, text: "bạn đã đủ bình tâm mỉm cười từ chối — bởi ở một mình giờ đây chẳng còn là điều đáng sợ." },
  ],
  [
    { at: 0, text: "Khoảnh khắc đẹp nhất của trưởng thành là khi nhìn vào nắng sớm, thấy lòng mình trong veo" },
    { at: 0.50, text: "và tự nhủ: dù có ai bước vào hay chưa, đời mình vẫn đang rất đáng sống." },
  ],
  [
    { at: 0, text: "Rồi vào một buổi chiều chẳng hề ráo riết đi tìm, bên băng ghế gỗ dưới tán cây trước hiệu sách cũ" },
    { at: 0.52, text: "bạn tự nhiên bắt gặp một người cũng đang sống trọn vẹn và bình yên trong thế giới của họ." },
  ],
  [
    { at: 0, text: "Hai người sóng bước bên bờ kênh chiều vàng với một khoảng cách thật vừa vặn:" },
    { at: 0.48, text: "không ai níu lấy ai để khỏi ngã, chỉ là hai cái cây độc lập cùng vui khi đứng cạnh nhau." },
  ],
  [
    { at: 0, text: "Tình yêu thật lòng không chói gắt như ánh đèn siêu thị lúc nửa đêm;" },
    { at: 0.48, text: "nó giản dị như ấm trà nóng bên ô cửa mở toang, nơi sự im lặng bên nhau cũng thấy dễ chịu." },
  ],
  [
    { at: 0, text: "Bạn thương cả dáng vẻ đời thường không tô vẽ của người ấy, thương những khoảng lặng riêng tư" },
    { at: 0.52, text: "và không bắt ai phải biến thành mảnh ghép hoàn hảo để vá lại vết xước của mình." },
  ],
  [
    { at: 0, text: "Đừng vội đi siêu thị khi chiếc bụng đang cồn cào — hãy tự nấu ấm lòng mình trước đã," },
    { at: 0.50, text: "để ngày gặp được người thương, bạn đến bên họ bằng đôi tay tự do và trái tim thật sự sẵn sàng." },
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

/** Shot 01 — Glowing 24h Convenience Store in Midnight Rain: Hero Holding Overflowing Basket */
const S01: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
      { at: 0.50, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.holdBoulder },
          { at: 0.50, pose: POSES.slumpTired, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.50),
      0.05
    ),
    t,
    0.42
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(midnightStoreRainLook)}
        quality={q}
        dur={dur}
        focus={3.6}
        cam={{
          from: [-0.78, 1.56, 3.36],
          to: [-0.24, 1.48, 2.74],
          lookFrom: [0.16, 1.24, -1.02],
          fov: 46,
          ease: "inout",
          sway: 0.10,
        }}
      >
        <MidnightConvenienceStoreRainSet time={t} u={u} />
        <OrganicStickman3D
          pos={[0.18, 0.14, -0.88]}
          rotY={-0.18}
          headColor={HERO_HEAD}
          face={face}
          pose={pose}
          time={t}
          blinkSeed={3301}
        />
        <group position={[0.16, 0.88, -0.52]} rotation={[0.08, -0.18, 0]}>
          <Box size={[0.42, 0.18, 0.32]} pos={[0, 0, 0]} color="#C46850" />
          <Box size={[0.15, 0.14, 0.12]} pos={[-0.10, 0.12, -0.04]} rot={[0.14, 0.2, -0.12]} color="#C89E54" />
          <Box size={[0.14, 0.13, 0.12]} pos={[0.10, 0.12, 0.04]} rot={[-0.12, -0.2, 0.14]} color="#5C7994" />
          <Cyl r={0.055} h={0.14} pos={[0.01, 0.13, -0.05]} color="#7A8C68" />
        </group>
      </Stage>
      <RainOverlay count={28} opacity={0.13} />
    </AbsoluteFill>
  );
};

/** Shot 02 — Morning Kitchen Doorframe: Table Piled with Unopened Stale Junk Snacks */
const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.48, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.sitTable },
          { at: 0.48, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.48)
    ),
    t,
    0.38
  );
  return (
    <Stage
      look={G(staleSnackMorningKitchenLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [-0.62, 1.50, 2.86],
        to: [-0.30, 1.44, 2.44],
        lookFrom: [0.46, 1.14, -0.76],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <MorningKitchenUnopenedJunkSnacksSet time={t} />
      <OrganicStickman3D
        pos={[1.14, 0.10, -0.70]}
        rotY={-0.96}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3302}
      />
    </Stage>
  );
};

/** Shot 03 — Psychology Book-Plate #1: Emotional Hunger & Scarcity Impulse */
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="TÂM LÝ HỌC HÀNH VI"
    title="CƠN ĐÓI CẢM XÚC"
    term="Emotional Hunger & Scarcity Impulse · Abraham Maslow"
    definition="Khi nội tâm đang rỗng lạnh và thiếu hụt, cơ chế khan hiếm khiến ta vội vã bám lấy bất kỳ sự chú ý thoáng qua nào trong bóng tối và ngộ nhận đó là tình yêu đích thực."
    motif="midnight-cart"
    layout="art-left"
    palette="slate"
  />
);

/** Shot 04 — 1:30 AM Dark Bedroom: Clutching Any Late-Night Notification Glow */
const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
      { at: 0.48, face: FACES.sad, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(POSES.sitHoldPhone, beatPop(u, 0.48), 0.05),
    t,
    0.34
  );
  return (
    <Stage
      look={G(lonelyPhone130AMLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [0.76, 1.46, 2.68],
        to: [0.36, 1.40, 2.28],
        lookFrom: [-0.36, 1.12, -0.84],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <DarkBedroom130AMPhoneClutchSet time={t} />
      <OrganicStickman3D
        pos={[-0.36, 0.24, -0.62]}
        rotY={0.28}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3304}
      />
      <Box size={[0.11, 0.014, 0.068]} pos={[-0.28, 0.96, -0.34]} rot={[0.45, 0.28, 0]} color="#1D232E" />
    </Stage>
  );
};

/** Shot 05 — Rainy Night Bus Shelter: Eagerly Leaning Toward a Passing Stranger's Umbrella */
const S05: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.58, 0.14, -0.74], [0.06, 0.14, -0.62], u, {
    walkStart: 0.0,
    walkEnd: 0.56,
    stopPose: POSES.hesitateHand,
    faceTargetRotY: 0.92,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
      { at: 0.56, face: FACES.awkwardSweat, snap: 0.07 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyBusShelterUmbrellaLook)}
        quality={q}
        dur={dur}
        focus={3.4}
        cam={{
          from: [-0.96, 1.44, 2.94],
          to: [-0.38, 1.38, 2.48],
          lookFrom: [0.16, 1.22, -0.74],
          fov: 47,
          ease: "inout",
          sway: 0.09,
        }}
      >
        <RainyBusShelterStrangerUmbrellaSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={HERO_HEAD}
          face={face}
          pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.38)}
          time={t}
          blinkSeed={3305}
        />
      </Stage>
      <RainOverlay count={30} opacity={0.14} />
    </AbsoluteFill>
  );
};

/** Shot 06 — Noisy Late-Night Cafe OTS: Sitting Across From Someone Yet Completely Unseen */
const S06: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.48, face: FACES.sad, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitTable },
        { at: 0.48, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
      ],
      u
    ),
    t,
    0.36
  );
  return (
    <Stage
      look={G(noisyLateCafeUnseenLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        from: [0.56, 1.48, 2.62],
        to: [0.26, 1.42, 2.22],
        lookFrom: [0.10, 1.14, -0.74],
        fov: 44,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <NoisyLateNightCafeUnseenAcrossTableSet time={t} />
      <OrganicStickman3D
        pos={[0.72, 0.10, -0.68]}
        rotY={-1.08}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3306}
      />
    </Stage>
  );
};

/** Shot 07 — Stone Courtyard Fountain: Watching Water Drain Out of a Cracked Terracotta Basin */
const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.28, 0, -0.68], [-0.62, 0, -0.82], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.hesitateHand,
    faceTargetRotY: 0.92,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
      { at: 0.50, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(crackedBasinCourtyardLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [-0.88, 1.66, 2.96],
        to: [-0.42, 1.54, 2.52],
        lookFrom: [0.08, 1.04, -0.86],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <CrackedClayBasinCourtyardFountainSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.36)}
        time={t}
        blinkSeed={3307}
      />
    </Stage>
  );
};

/** Shot 08 — Crowded Dusk Lantern Street: Holding a Dim Paper Lantern That Quickly Goes Out */
const S08: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const lanternFade = Math.max(0, 1 - u * 1.6);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
      { at: 0.48, face: FACES.sad, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.holdStringRight },
          { at: 0.52, pose: POSES.slumpTired, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.52)
    ),
    t,
    0.38
  );
  return (
    <Stage
      look={G(duskLanternCrowdLook)}
      quality={q}
      dur={dur}
      focus={3.7}
      cam={{
        from: [-0.74, 1.54, 3.15],
        to: [-0.24, 1.48, 2.68],
        lookFrom: [0.22, 1.24, -1.16],
        fov: 47,
        ease: "inout",
        sway: 0.09,
      }}
    >
      <CrowdedDuskLanternStreetExtinguishedSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.28, 0, -0.96]}
        rotY={-0.22}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3308}
      />
      <group position={[0.56, 0.68, -0.78]} rotation={[0.06, -0.22, -0.14]}>
        <Cyl r={0.010} h={0.44} pos={[0, 0.14, 0]} rot={[0, 0, 0.85]} color="#4E3C2E" />
        <Cyl
          r={0.11}
          r2={0.095}
          h={0.22}
          pos={[0.16, 0.02, 0]}
          color={lanternFade > 0.25 ? "#9E7E62" : "#686E78"}
          emissive="#D69456"
          emissiveIntensity={lanternFade * 0.45}
        />
      </group>
    </Stage>
  );
};

/** Shot 09 — Psychology Book-Plate #2: Deficiency Need vs. Mature Love (Erich Fromm) */
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="PHÂN TÂM HỌC NHÂN VĂN"
    title="LẤP ĐẦY HAY YÊU THƯƠNG"
    term="Deficiency Need vs. Mature Love · Erich Fromm"
    definition="Nỗi cô đơn tìm kiếm một người để xoa dịu cơn hoảng sợ phải ở một mình; tình yêu trưởng thành bắt đầu khi ta đã tự đứng vững và thương lấy bản thể độc lập của người kia."
    motif="scarcity-mirror"
    layout="art-right"
    palette="ochre"
  />
);

/** Shot 10 — Silent Apartment Sofa: Two People on One Couch Yet Two Worlds Apart */
const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sad },
      { at: 0.50, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitBench },
        { at: 0.50, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
      ],
      u
    ),
    t,
    0.34
  );
  return (
    <Stage
      look={G(silentSofaTwoWorldsLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [0.28, 1.46, 2.86],
        to: [0.12, 1.42, 2.48],
        lookFrom: [0.0, 1.12, -1.02],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SilentApartmentSofaTwoWorldsApartSet time={t} />
      <OrganicStickman3D
        pos={[0.86, 0.10, -0.98]}
        rotY={0.34}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3310}
      />
    </Stage>
  );
};

/** Shot 11 — Rainy Night River Bridge: Couples Rushing Past While Hero Feels the Hollow ChestGap */
const S11: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.gloom },
      { at: 0.48, face: FACES.sad, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.idle },
          { at: 0.48, pose: POSES.slumpTired, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.48)
    ),
    t,
    0.35
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyBridgeChestGapLook)}
        quality={q}
        dur={dur}
        focus={3.4}
        cam={{
          from: [-0.82, 1.48, 2.88],
          to: [-0.28, 1.44, 2.42],
          lookFrom: [0.24, 1.16, -0.88],
          fov: 46,
          ease: "inout",
          sway: 0.09,
        }}
      >
        <RainyBridgeCouplesPassingChestGapSet time={t} u={u} />
        <OrganicStickman3D
          pos={[0.32, 0, -0.68]}
          rotY={-0.24}
          headColor={HERO_HEAD}
          face={face}
          pose={pose}
          chestGap
          time={t}
          blinkSeed={3311}
        />
      </Stage>
      <RainOverlay count={30} opacity={0.14} />
    </AbsoluteFill>
  );
};

/** Shot 12 — Psychology Book-Plate #3: Intentional Love from Wholeness */
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="TRIẾT LÝ GẮN BÓ TRƯỞNG THÀNH"
    title="TÌNH YÊU TỪ SỰ ĐỦ ĐẦY"
    term="Intentional Love from Inner Wholeness"
    definition="Khi tự nuôi dưỡng được sự ấm áp và bình an tự thân, ta không còn bước vào tình cảm như người đi siêu thị lúc đói lòng, mà chọn ở bên ai đó bằng trọn vẹn sự tự do."
    motif="full-table-love"
    layout="art-left"
    palette="crimson"
  />
);

/** Shot 13 — Convenience Store Threshold: Setting Down the Overflowing Basket & Walking Out into Crisp Night Air */
const S13: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.34, 0, -0.45], [0.18, 0, -1.78], u, {
    walkStart: 0.06,
    walkEnd: 0.48,
    startPose: POSES.idle,
    stopPose: POSES.idle,
    faceTargetRotY: 0.36,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.52, face: FACES.gentleClosed, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(crispExitConvenienceLook)}
      quality={q}
      dur={dur}
      focus={3.7}
      cam={{
        from: [0.42, 1.52, 2.75],
        to: [0.16, 1.48, 2.25],
        lookFrom: [-0.08, 1.22, -1.65],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <ConvenienceStoreSettingDownBasketExitSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.34)}
        time={t}
        blinkSeed={3313}
      />
    </Stage>
  );
};

/** Shot 14 — Cozy Evening Kitchen: Simmering a Real Pot of Warm Wholesome Vegetable Soup */
const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.48, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.paintStroke },
        { at: 0.50, pose: POSES.hesitateHand, snap: 0.12 },
      ],
      u
    ),
    t,
    0.38
  );
  return (
    <Stage
      look={G(warmSoupKitchenLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [-0.74, 1.54, 2.68],
        to: [-0.32, 1.48, 2.30],
        lookFrom: [-0.15, 1.18, -1.55],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <WarmKitchenCookingWholesomeSoupSet time={t} />
      <OrganicStickman3D
        pos={[0.18, 0, -1.32]}
        rotY={-0.55}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3314}
      />
    </Stage>
  );
};

/** Shot 15 — Quiet Friday Night Armchair: Reading Under Warm Brass Lamp Without Panic */
const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.50, face: FACES.peaceful, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(POSES.sitHoldPhone, t, 0.30);
  return (
    <Stage
      look={G(fridayReadingLampLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [-0.66, 1.46, 2.66],
        to: [-0.30, 1.42, 2.30],
        lookFrom: [0.22, 1.12, -0.88],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <QuietFridayArmchairReadingLampSet time={t} />
      <OrganicStickman3D
        pos={[0.26, 0.10, -0.78]}
        rotY={-0.28}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        hasGlasses
        time={t}
        blinkSeed={3315}
      />
      <Box size={[0.24, 0.026, 0.18]} pos={[0.18, 0.84, -0.48]} rot={[0.38, -0.28, 0]} color="#EAE2D2" />
    </Stage>
  );
};

/** Shot 16 — Morning Riverside Walk: Steady Grounded Stride Along Sunlit Promenade */
const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.65, 0, -0.96], [1.28, 0, -0.34], u, {
    walkStart: 0.0,
    walkEnd: 1.0,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.48, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(morningRiversideWalkLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{
        from: [-1.18, 1.52, 3.08],
        to: [0.68, 1.48, 2.92],
        lookFrom: [-0.65, 1.22, -0.95],
        lookTo: [0.65, 1.22, -0.95],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <MorningRiversideJogSteadyBreathSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={3316}
      />
    </Stage>
  );
};

/** Shot 17 — Neighborhood Morning Bakery: Choosing Simple Fresh Bread with Calm Intention */
const S17: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([0.92, 0, -0.58], [0.18, 0, -0.96], u, {
    walkStart: 0.0,
    walkEnd: 0.50,
    stopPose: POSES.hesitateHand,
    faceTargetRotY: -0.68,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.50, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(sunlitBakeryBreadLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [0.82, 1.52, 2.95],
        to: [0.36, 1.46, 2.52],
        lookFrom: [-0.28, 1.22, -1.18],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <MorningBakeryChoosingFreshBreadSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.36)}
        time={t}
        blinkSeed={3317}
      />
      {!loc.moving ? (
        <Box size={[0.16, 0.22, 0.12]} pos={[-0.02, 0.88, -1.14]} rot={[0.08, -0.68, 0]} color="#C8B28E" />
      ) : null}
    </Stage>
  );
};

/** Shot 18 — Sunlit Crossroads: Politely Declining a Hasty Mismatched Invitation */
const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.48, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.hesitateHand },
          { at: 0.50, pose: POSES.idle, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.50)
    ),
    t,
    0.36
  );
  return (
    <Stage
      look={G(sunlitCrossroadsDeclineLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [0.28, 1.48, 2.86],
        to: [0.06, 1.44, 2.48],
        lookFrom: [-0.04, 1.20, -0.82],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SunlitCrossroadsPoliteDeclineSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.52, 0.14, -0.76]}
        rotY={-0.88}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3318}
      />
    </Stage>
  );
};

/** Shot 19 — Intimate 85mm Close-Up: Watery Shine-Eyes & Self-Sufficient Inner Warmth */
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const sereneShine = { ...FACES.warmSmile, shine: 1, eyeOpen: 0.74, mouthSmile: 0.70, blush: 0.28 };
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.gentleClosed },
      { at: 0.42, face: sereneShine, snap: 0.08 },
    ],
    u
  );
  const pose = addTalkGesture(POSES.sitTable, t, 0.26);
  return (
    <Stage
      look={G(macroMorningWholenessLook)}
      quality={q}
      dur={dur}
      focus={1.56}
      cam={{
        from: [0.16, 1.30, 1.26],
        to: [0.06, 1.28, 1.10],
        lookFrom: [-0.08, 1.18, -0.44],
        fov: 38,
        ease: "inout",
        sway: 0.06,
      }}
    >
      <MacroSelfSufficientWarmthWindowSet time={t} />
      <OrganicStickman3D
        pos={[-0.08, 0.10, -0.44]}
        rotY={0.20}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3319}
      />
    </Stage>
  );
};

/** Shot 20 — Sun-Dappled Bookshop Courtyard Bench: Naturally Meeting Another Calm Whole Person */
const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.48, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const compFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.peaceful },
      { at: 0.50, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(sunnyBookshopBenchLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [-0.52, 1.48, 2.88],
        to: [-0.18, 1.44, 2.46],
        lookFrom: [0.04, 1.14, -0.86],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SunnyBookshopParkBenchSharedSmileSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.44, 0.10, -0.78]}
        rotY={0.34}
        headColor={HERO_HEAD}
        face={heroFace}
        pose={addTalkGesture(POSES.sitBench, t, 0.34)}
        time={t}
        blinkSeed={3320}
      />
      <OrganicStickman3D
        pos={[0.52, 0.10, -0.78]}
        rotY={-0.36}
        headColor={COMPANION_HEAD}
        ponytail
        face={compFace}
        pose={addTalkGesture(POSES.sitBench, t + 0.9, 0.32)}
        time={t}
        blinkSeed={3380}
      />
    </Stage>
  );
};

/** Shot 21 — Tree-Lined Golden Dusk Canal: Walking Side-by-Side with Comfortable Space Between Them */
const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroLoc = walkAlongPath([-1.38, 0, -0.88], [1.42, 0, -0.36], u, {
    walkStart: 0.0,
    walkEnd: 1.0,
    phaseOffset: 0.0,
  });
  const compLoc = walkAlongPath([-2.22, 0, -1.16], [0.58, 0, -0.64], u, {
    walkStart: 0.0,
    walkEnd: 1.0,
    phaseOffset: 0.42,
  });
  return (
    <Stage
      look={G(goldenDuskCanalWalkLook)}
      quality={q}
      dur={dur}
      focus={3.9}
      cam={{
        from: [-1.15, 1.54, 3.24],
        to: [0.64, 1.50, 3.04],
        lookFrom: [-0.55, 1.24, -0.96],
        lookTo: [0.62, 1.24, -0.92],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <GoldenDuskCanalSideBySideWalkSet time={t} u={u} />
      <OrganicStickman3D
        pos={heroLoc.pos}
        rotY={heroLoc.rotY}
        headColor={HERO_HEAD}
        face={FACES.warmSmile}
        pose={heroLoc.pose}
        time={t}
        blinkSeed={3321}
      />
      <OrganicStickman3D
        pos={compLoc.pos}
        rotY={compLoc.rotY}
        headColor={COMPANION_HEAD}
        ponytail
        face={FACES.warmSmile}
        pose={compLoc.pose}
        time={t}
        blinkSeed={3381}
      />
    </Stage>
  );
};

/** Shot 22 — Open-Window Wooden Table: Sharing a Simple Pot of Warm Tea in Easy Silence */
const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.48, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const heroPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitTable },
        { at: 0.48, pose: POSES.raiseGlass, snap: 0.12 },
      ],
      u
    ),
    t,
    0.32
  );
  return (
    <Stage
      look={G(openWindowSharedTeaLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.36, 1.50, 2.78],
        to: [-0.08, 1.46, 2.40],
        lookFrom: [0.0, 1.14, -0.82],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <OpenWindowWoodenTableSharedTeaSet time={t} />
      <OrganicStickman3D
        pos={[-0.74, 0.10, -0.78]}
        rotY={1.12}
        headColor={HERO_HEAD}
        face={heroFace}
        pose={heroPose}
        time={t}
        blinkSeed={3322}
      />
      <OrganicStickman3D
        pos={[0.74, 0.10, -0.78]}
        rotY={-1.12}
        headColor={COMPANION_HEAD}
        ponytail
        face={FACES.warmSmile}
        pose={addTalkGesture(POSES.sitTable, t + 1.1, 0.30)}
        time={t}
        blinkSeed={3382}
      />
    </Stage>
  );
};

/** Shot 23 — Evening Terrace Overlooking Glowing City Lights Together in Unhurried Peace */
const S23: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const compFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.peaceful },
      { at: 0.50, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(eveningTerraceCityLightsLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{
        from: [-0.72, 1.52, 2.58],
        to: [0.34, 1.48, 2.34],
        lookFrom: [0.08, 1.22, -1.75],
        fov: 46,
        ease: "inout",
        sway: 0.09,
      }}
    >
      <EveningTerraceOverlookingCityLightsSet time={t} />
      <OrganicStickman3D
        pos={[-0.34, 0, -1.48]}
        rotY={0.28}
        headColor={HERO_HEAD}
        face={FACES.warmSmile}
        pose={addTalkGesture(POSES.leanRailing, t, 0.32)}
        time={t}
        blinkSeed={3323}
      />
      <OrganicStickman3D
        pos={[0.38, 0, -1.48]}
        rotY={-0.24}
        headColor={COMPANION_HEAD}
        ponytail
        face={compFace}
        pose={addTalkGesture(POSES.leanRailing, t + 0.8, 0.30)}
        time={t}
        blinkSeed={3383}
      />
    </Stage>
  );
};

/** Shot 24 — Sweeping Auteur Crane Pull-Back Finale Over Dusk Neighborhood Boulevard */
const S24: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroLoc = walkAlongPath([-0.74, 0.06, 0.65], [-0.46, 0.06, -1.95], u, {
    walkStart: 0.0,
    walkEnd: 0.84,
    stopPose: POSES.idle,
    faceTargetRotY: 2.82,
  });
  const compLoc = walkAlongPath([0.02, 0.06, 0.68], [0.30, 0.06, -1.92], u, {
    walkStart: 0.0,
    walkEnd: 0.84,
    phaseOffset: 0.38,
    stopPose: POSES.idle,
    faceTargetRotY: -2.82,
  });
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={10} zoomInEnd={0} maxScale={1.12} flashColor="rgba(236,226,208,0.58)">
      <Stage
        look={G(duskBoulevardCraneFinaleLook)}
        quality={q}
        dur={dur}
        focus={4.8}
        cam={{
          from: [0.18, 1.68, 3.35],
          to: [0.72, 3.82, 6.38],
          lookFrom: [-0.18, 1.32, -1.35],
          lookTo: [0.12, 1.62, -2.55],
          fov: 50,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <CranePullbackDuskBoulevardFinaleSet time={t} u={u} />
        <OrganicStickman3D
          pos={heroLoc.pos}
          rotY={heroLoc.rotY}
          headColor={HERO_HEAD}
          face={FACES.warmSmile}
          pose={heroLoc.pose}
          time={t}
          blinkSeed={3324}
        />
        <OrganicStickman3D
          pos={compLoc.pos}
          rotY={compLoc.rotY}
          headColor={COMPANION_HEAD}
          ponytail
          face={FACES.warmSmile}
          pose={compLoc.pose}
          time={t}
          blinkSeed={3384}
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
  0.58, 0.56, 0.70, 0.56, 0.60, 0.56,
  0.58, 0.56, 0.70, 0.56, 0.58, 0.70,
  0.58, 0.56, 0.58, 0.56, 0.60, 0.58,
  0.60, 0.58, 0.56, 0.58, 0.58, 0.60,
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

export const Episode33: React.FC<Episode33Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans33(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep33/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence33: React.FC<Episode33Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans33(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.58))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};

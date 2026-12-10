// EP34 — "Tại sao càng có nhiều lựa chọn trong tay, người hiện đại lại càng ít thấy mãn nguyện với cuộc đời mình đang sống?"
// (The Paradox of Choice · Barry Schwartz & Opportunity Cost Regret -> Satisficing & Wholehearted Presence)
// Engine v2.12 Auteur Flagship:
// - >= 600 substantive lines per setsAct1..4.tsx (2,700 total lines of lived-in 3D architecture & props!)
// - Zero Furniture / Table Body Clipping (v2.12 strict clearance & 100% seated poses behind open-leg desks)
// - Real-world DOP camera blocking (foreground gondola rack, 6-way rainy refuge island, angled 24-tile streaming TV,
//   bookshelf frame-within-a-frame 40-tab desk, rainy overpass chestGap, 85mm shine-eye tea close-up, morning crane finale)
// - 3 Pre-Built <PsychologyConceptPlate> Book-Plates (choice-labyrinth, opportunity-shadow, chosen-garden)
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
import { SpeechRibbon3D } from "../engine/ling/decor3d";
import {
  LingSubtitle,
  PsychologyConceptPlate,
  RainOverlay,
  ZoomCutTransition,
} from "../engine/ling/fx2d";
import { GOUACHE, withGloom } from "../engine/ling/moods";
import {
  livingRoomStreamingGridLook,
  midnightFortyTabsDeskLook,
  overflowingWardrobeMorningLook,
  sixWayNeonRainCrosswalkLook,
  supermarketMidnightAisleLook,
  BrowserFortyTabsComparisonDeskSet,
  LivingRoomStreamingGridColdNoodlesSet,
  MegaSupermarketSauceAisleMidnightSet,
  SixWayNeonCrosswalkRainyNightSet,
  WardrobeOverflowingHangersMorningFloorSet,
} from "./setsAct1";
import {
  rainyOverpassChestGapLook,
  tailorMirrorShopWindowLook,
  tenDoorsCorridorLook,
  twoCafeWindowsRainyStreetLook,
  RainyOverpassChestGapPhoneScrollSet,
  RevolvingDoorsHallwayUnenteredRoomsSet,
  TailorMirrorShopWindowEnvySet,
  TwoCafeWindowsRainyStreetComparisonSet,
} from "./setsAct2";
import {
  duskClosedLaptopCurtainLook,
  midnightSubwaySingleTrackLook,
  morningBalconySingleSaplingLook,
  secondhandBookshopReadingLook,
  warmEveningDinnerForTwoLook,
  warmHomeKitchenSimpleSoupLook,
  BalconyPottingSingleOliveSaplingSet,
  DeskClosingLaptopOpeningCurtainsDuskSet,
  EveningDiningTableTwoPeopleWarmSoupSet,
  MidnightSubwayPlatformSingleTrainSet,
  SecondhandBookshopClosingCatalogsOneBookSet,
  SmallNeighborhoodKitchenCookingOneSimpleMealSet,
} from "./setsAct3";
import {
  hillsideSingleFootpathLook,
  macroMorningTeaWindowLook,
  morningBakeryStreetWalkLook,
  riversideBenchReadingLook,
  sunlitTreeAvenueCraneFinaleLook,
  woodworkingSingleChairLook,
  CranePullbackSunlitTreeLinedAvenueChosenPathFinaleSet,
  HillsideSingleFootpathOverlookingCityMazeSet,
  LocalMorningMarketBakerySingleLoafWalkSet,
  MacroMorningTeaSteamWindowShineCloseUpSet,
  RiversideStonePathSingleWoodenBenchTreeSet,
  WoodworkingBenchCraftingSingleChairSet,
} from "./setsAct4";
import { shotSpans34 } from "./spans";

export interface Episode34Props {
  captions?: boolean;
  quality?: RenderQuality;
}

const G = (l: Look) => withGloom(l);
const HERO_HEAD = GOUACHE.agedCream;
const COMPANION_HEAD = "#EFE7DA";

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
    { at: 0, text: "Mười một giờ kém trong đại siêu thị sắp tắt bớt đèn, trước mặt là gần tám mươi lọ nước sốt xếp kín kệ" },
    { at: 0.50, text: "nhưng bạn đứng lặng suốt mười phút vẫn không dám bỏ lọ nào vào giỏ." },
  ],
  [
    { at: 0, text: "Bước ra ngã sáu đêm mưa rực ánh hộp đèn, hướng nào cũng hứa hẹn một nơi náo nhiệt hơn, sáng sủa hơn" },
    { at: 0.50, text: "làm đôi chân người lớn cứ đứng chôn giữa đảo phân cách mà chẳng biết rẽ lối nào." },
  ],
  [
    { at: 0, text: "Barry Schwartz gọi căn bệnh kỳ lạ ấy là nghịch lý của sự lựa chọn:" },
    { at: 0.46, text: "khi phương án phình to quá mức, tự do không còn giải phóng ta mà biến thành gánh nặng làm tâm trí tê liệt." },
  ],
  [
    { at: 0, text: "Giống những tối cuối tuần bưng tô mì nóng ngồi trước màn hình có hàng nghìn bộ phim" },
    { at: 0.50, text: "bấm lướt suốt bốn mươi phút, để rồi mì trương nguội ngắt mà vẫn tắt tivi đi ngủ." },
  ],
  [
    { at: 0, text: "Hay lúc một giờ sáng trước màn hình mở chằng chịt bốn mươi cửa sổ so sánh công việc, nơi ở và những chuyến đi" },
    { at: 0.52, text: "càng đọc thêm đánh giá, bạn lại càng hoang mang không còn tin vào trực giác của chính mình." },
  ],
  [
    { at: 0, text: "Chúng ta sống giữa chiếc tủ mở toang chật kín áo quần, danh bạ đầy ắp tên người và hàng trăm ngã rẽ mở sẵn" },
    { at: 0.50, text: "nhưng kỳ lạ thay, cảm giác thường trực trong lòng lại là nỗi thiếu thốn mơ hồ." },
  ],
  [
    { at: 0, text: "Ngay cả khi đã chọn được chiếc áo khoác vừa vặn trước gương, chỉ cần bắt gặp người qua đường mặc màu áo khác" },
    { at: 0.52, text: "lòng bạn bỗng chùng xuống tự hỏi: hay là hồi nãy mình chọn sai rồi?" },
  ],
  [
    { at: 0, text: "Ngồi bên tách trà ấm ở quán nhỏ yên tĩnh ngày mưa, ánh mắt ta vẫn bất giác ngóng sang quán bên kia đường" },
    { at: 0.50, text: "sợ rằng niềm vui thật sự đang diễn ra ở nơi mình không có mặt." },
  ],
  [
    { at: 0, text: "Kinh tế học hành vi gọi nỗi nhức nhối ấy là ảo ảnh chi phí cơ hội: khi có mười cánh cửa, chọn một nghĩa là mất chín" },
    { at: 0.50, text: "và trí tưởng tượng luôn gom hết vẻ đẹp của chín cánh cửa kia để làm lu mờ hiện tại." },
  ],
  [
    { at: 0, text: "Thế là nhiều người đi dọc hành lang cuộc đời với bàn tay chỉ đặt hờ lên tay nắm:" },
    { at: 0.48, text: "làm việc cầm chừng, yêu một người giữ đường lui, để lúc nào cũng sẵn sàng đổi sang phương án tốt hơn." },
  ],
  [
    { at: 0, text: "Đứng trên cầu vượt đêm mưa lướt qua hàng trăm cuộc đời lung linh trong lòng bàn tay, ta mang một khoảng rỗng trước ngực" },
    { at: 0.52, text: "vì so với bức tranh ghép từ vạn người khác, đời thật của ai cũng hóa đơn điệu." },
  ],
  [
    { at: 0, text: "Nhưng sự mãn nguyện chưa bao giờ dành cho kẻ đi săn lùng phương án hoàn hảo;" },
    { at: 0.48, text: "nó chỉ bắt đầu khi ta dám khép bớt những cánh cửa thừa để ở lại vun tưới mảnh vườn mình đã chọn." },
  ],
  [
    { at: 0, text: "Ở sân ga khuya có hai đường ray ngược chiều, người cứ chạy qua chạy lại sợ lỡ chuyến nhanh hơn sẽ mắc kẹt dưới hầm lạnh" },
    { at: 0.52, text: "còn người chọn yên một bến đã đi được rất xa." },
  ],
  [
    { at: 0, text: "Một cuốn sách hay không lộ ra điều kỳ diệu ở trang bìa khi bạn đứng lật vội trăm cuốn trên kệ;" },
    { at: 0.50, text: "vẻ đẹp của nó chỉ mở lời với người chịu khép những mục lục khác lại và đọc chậm đến trang hai trăm." },
  ],
  [
    { at: 0, text: "Khoảnh khắc bạn gập chiếc máy tính chằng chịt bảng so sánh xuống và kéo rèm nhìn ánh hoàng hôn thật ngoài hiên" },
    { at: 0.52, text: "tiếng ồn của hàng nghìn khả năng giả định trong đầu bỗng dịu hẳn đi." },
  ],
  [
    { at: 0, text: "Bữa tối ngon nhất nhiều khi không nằm ở trang thứ mười trên ứng dụng giao đồ ăn" },
    { at: 0.48, text: "mà nằm ngay trong gian bếp nhỏ khi bạn thôi lưỡng lự, tự tay thái vài nhánh hành và nghe nồi canh sôi khẽ." },
  ],
  [
    { at: 0, text: "Cây xanh trên ban công không lớn lên nhờ việc mua về hai mươi giống cây lạ rồi bỏ khô dần" },
    { at: 0.50, text: "mà lớn lên từ một chậu đất nung bình dị được tưới đều đặn bằng sự kiên nhẫn mỗi sớm mai." },
  ],
  [
    { at: 0, text: "Một mối quan hệ trở nên duy nhất không phải vì ngoài kia hết người đẹp đẽ hơn" },
    { at: 0.48, text: "mà vì hai người đã úp điện thoại xuống để có mặt trọn vẹn bên nhau qua từng bữa cơm chiều." },
  ],
  [
    { at: 0, text: "Khi thôi bắt giây phút này phải cạnh tranh với một giây phút tưởng tượng nào khác ở nơi xa" },
    { at: 0.50, text: "ngay cả hơi ấm tỏa lên từ cốc trà buổi sớm cũng đủ làm sống mũi ta cay nhẹ vì biết ơn." },
  ],
  [
    { at: 0, text: "Không có lựa chọn nào sinh ra đã là lựa chọn đúng đắn tuyệt đối trên kệ hàng;" },
    { at: 0.48, text: "chính năm tháng bạn dồn tâm huyết gọt giũa mới biến con đường bình thường ấy thành con đường đúng." },
  ],
  [
    { at: 0, text: "Tự do trưởng thành không phải là giữ khư khư quyền được đổi ý mãi mãi" },
    { at: 0.48, text: "mà là đi ngang qua trăm cửa tiệm buổi sáng, mỉm cười biết rõ hôm nay mình chỉ cần một ổ bánh mì nóng." },
  ],
  [
    { at: 0, text: "Giữa những lối rẽ đông đúc cứ giục ta phải chạy theo sợ lỡ mất điều gì" },
    { at: 0.48, text: "ngồi yên dưới bóng cây bờ sông đọc tiếp trang sách dở hôm qua chính là một thứ xa xỉ rất đỗi hiền hòa." },
  ],
  [
    { at: 0, text: "Nhìn xuống thành phố chằng chịt hàng vạn ngả đường từ triền đồi gió sớm, bạn hiểu đời người chẳng cần đi hết mọi con phố" },
    { at: 0.52, text: "chỉ cần có một lối nhỏ mà mỗi bước chân đều thuộc về mình." },
  ],
  [
    { at: 0, text: "Bình yên thật sự đến vào ngày bạn thôi ngoái nhìn chín cánh cửa đã khép sau lưng," },
    { at: 0.50, text: "đặt cả trái tim vào con đường duy nhất dưới chân, và thấy cuộc đời đang sống bỗng vừa vặn đến lạ kỳ." },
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

/** Shot 01 — Late-Night Mega-Supermarket Sauce Aisle: Paralyzed Before 80 Jars With an Empty Cart */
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
          { at: 0, pose: POSES.hesitateHand },
          { at: 0.50, pose: POSES.thinkScratch, snap: 0.12 },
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
    <Stage
      look={G(supermarketMidnightAisleLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.62, 1.54, 3.18],
        to: [-0.22, 1.46, 2.66],
        lookFrom: [0.18, 1.24, -1.35],
        fov: 47,
        ease: "inout",
        sway: 0.09,
      }}
    >
      <MegaSupermarketSauceAisleMidnightSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.26, 0, -0.82]}
        rotY={0.38}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3401}
      />
      <Cyl r={0.062} h={0.18} pos={[0.48, 0.96, -0.58]} rot={[0.15, 0.3, -0.18]} color="#A86346" />
    </Stage>
  );
};

/** Shot 02 — Six-Way Rainy Night Neon Crosswalk: Frozen on the Center Refuge Island */
const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.awkwardSweat },
      { at: 0.48, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.shrug },
          { at: 0.48, pose: POSES.slumpTired, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.48)
    ),
    t,
    0.40
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(sixWayNeonRainCrosswalkLook)}
        quality={q}
        dur={dur}
        focus={3.8}
        cam={{
          from: [0.92, 1.82, 3.65],
          to: [0.38, 1.66, 3.05],
          lookFrom: [-0.04, 1.26, -1.15],
          fov: 50,
          ease: "inout",
          sway: 0.10,
        }}
      >
        <SixWayNeonCrosswalkRainyNightSet time={t} u={u} />
        <OrganicStickman3D
          pos={[0.04, 0.09, -0.66]}
          rotY={0.14}
          headColor={HERO_HEAD}
          face={face}
          pose={pose}
          time={t}
          blinkSeed={3402}
        />
      </Stage>
      <RainOverlay count={30} opacity={0.14} />
    </AbsoluteFill>
  );
};

/** Shot 03 — Psychology Book-Plate #1: The Paradox of Choice (Barry Schwartz) */
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="TÂM LÝ HỌC HÀNH VI"
    title="NGHỊCH LÝ CỦA SỰ LỰA CHỌN"
    term="The Paradox of Choice · Barry Schwartz"
    definition="Khi số lượng phương án vượt quá ngưỡng tiếp nhận của tâm trí, thêm lựa chọn không còn mang lại tự do mà gây ra tê liệt quyết định và nỗi bất an rằng ta chưa chọn được điều tối ưu nhất."
    motif="choice-labyrinth"
    layout="art-left"
    palette="slate"
  />
);

/** Shot 04 — 11:30 PM Living Room: Endless 24-Tile Streaming Grid While Noodles Go Cold */
const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sleepy },
      { at: 0.50, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.sitHoldPhone },
          { at: 0.50, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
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
      look={G(livingRoomStreamingGridLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [0.84, 1.48, 2.86],
        to: [0.46, 1.42, 2.46],
        lookFrom: [-0.22, 1.06, -0.82],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <LivingRoomStreamingGridColdNoodlesSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.42, 0.10, -0.96]}
        rotY={-0.34}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3404}
      />
      <Box size={[0.055, 0.018, 0.16]} pos={[0.32, 0.84, -0.68]} rot={[0.12, -0.34, 0]} color="#232832" />
    </Stage>
  );
};

/** Shot 05 — 1:20 AM Study Desk (v2.12 Anti-Clipping: heroZ = -1.40 <= -0.96 - 0.33 - 0.08): Forty Open Comparison Tabs */
const S05: ShotFC = ({ q, dur }) => {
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
          { at: 0, pose: POSES.sitStudyDesk },
          { at: 0.50, pose: POSES.sitHandsCheeks, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.50)
    ),
    t,
    0.38
  );
  return (
    <Stage
      look={G(midnightFortyTabsDeskLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.74, 1.56, 2.62],
        to: [-0.32, 1.48, 2.22],
        lookFrom: [0.18, 1.18, -1.12],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <BrowserFortyTabsComparisonDeskSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.22, 0.10, -1.40]}
        rotY={0.05}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        hasGlasses
        time={t}
        blinkSeed={3405}
      />
    </Stage>
  );
};

/** Shot 06 — Overstuffed Morning Wardrobe: Seated on Dressing Stool Feeling Empty Amid Abundance */
const S06: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.48, face: FACES.sad, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitBench },
        { at: 0.48, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
      ],
      u
    ),
    t,
    0.36
  );
  return (
    <Stage
      look={G(overflowingWardrobeMorningLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [0.76, 1.50, 2.86],
        to: [0.38, 1.44, 2.46],
        lookFrom: [-0.22, 1.16, -1.55],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <WardrobeOverflowingHangersMorningFloorSet time={t} />
      <OrganicStickman3D
        pos={[0.42, 0.10, -0.80]}
        rotY={-0.22}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3406}
      />
    </Stage>
  );
};

/** Shot 07 — Dusk Tailor Tri-Mirror: Second-Guessing a Chosen Coat When a Passerby Walks Past the Window */
const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.46, face: FACES.awkwardSweat, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.standElbowsOut },
          { at: 0.46, pose: POSES.hesitateHand, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.46)
    ),
    t,
    0.38
  );
  return (
    <Stage
      look={G(tailorMirrorShopWindowLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [-0.62, 1.52, 2.94],
        to: [-0.24, 1.46, 2.54],
        lookFrom: [0.22, 1.22, -1.35],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <TailorMirrorShopWindowEnvySet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.42, 0, -0.96]}
        rotY={0.44}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3407}
      />
    </Stage>
  );
};

/** Shot 08 — Rainy Cafe Window (v2.12 Anti-Clipping: heroZ = -1.26 <= -0.84 - 0.32 - 0.08): Envying the Bistro Across the Street */
const S08: ShotFC = ({ q, dur }) => {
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
        { at: 0.48, pose: POSES.sitHandsCheeks, snap: 0.12 },
      ],
      u
    ),
    t,
    0.36
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(twoCafeWindowsRainyStreetLook)}
        quality={q}
        dur={dur}
        focus={3.4}
        cam={{
          from: [-0.42, 1.48, 2.66],
          to: [-0.12, 1.44, 2.28],
          lookFrom: [0.34, 1.18, -1.42],
          fov: 47,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <TwoCafeWindowsRainyStreetComparisonSet time={t} u={u} />
        <OrganicStickman3D
          pos={[-0.58, 0.10, -1.26]}
          rotY={0.28}
          headColor={HERO_HEAD}
          face={face}
          pose={pose}
          time={t}
          blinkSeed={3408}
        />
      </Stage>
      <RainOverlay count={26} opacity={0.12} />
    </AbsoluteFill>
  );
};

/** Shot 09 — Psychology Book-Plate #2: Opportunity Cost Regret */
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="KINH TẾ HỌC HÀNH VI"
    title="ẢO ẢNH CHI PHÍ CƠ HỘI"
    term="Opportunity Cost Regret · Maximizer Trap"
    definition="Khi mười cánh cửa cùng mở, chọn một nghĩa là đánh mất chín; trí tưởng tượng luôn cộng dồn ưu điểm của cả chín con đường không đi để làm phai nhạt giá trị thật đang nắm trong tay."
    motif="opportunity-shadow"
    layout="art-right"
    palette="ochre"
  />
);

/** Shot 10 — Surreal Corridor of Ten Ajar Doors: Walking Forward Unable to Enter Any Room */
const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.24, 0, -2.18], [0.06, 0, -0.86], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.hesitateHand,
    faceTargetRotY: 0.32,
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
      look={G(tenDoorsCorridorLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [0.16, 1.54, 2.74],
        to: [-0.08, 1.46, 2.32],
        lookFrom: [0, 1.26, -2.25],
        fov: 50,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <RevolvingDoorsHallwayUnenteredRoomsSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.38)}
        time={t}
        blinkSeed={3410}
      />
    </Stage>
  );
};

/** Shot 11 — Rainy Pedestrian Overpass Above Highway Streams: Scrolling Hundreds of Lives With Hollow chestGap */
const S11: ShotFC = ({ q, dur }) => {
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
        { at: 0, pose: POSES.hesitateHand },
        { at: 0.50, pose: POSES.slumpTired, snap: 0.12 },
      ],
      u
    ),
    t,
    0.35
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyOverpassChestGapLook)}
        quality={q}
        dur={dur}
        focus={3.3}
        cam={{
          from: [-0.72, 1.52, 2.84],
          to: [-0.28, 1.46, 2.42],
          lookFrom: [0.18, 1.18, -1.45],
          fov: 47,
          ease: "inout",
          sway: 0.09,
        }}
      >
        <RainyOverpassChestGapPhoneScrollSet time={t} u={u} />
        <OrganicStickman3D
          pos={[0.22, 0, -0.68]}
          rotY={-0.24}
          headColor={HERO_HEAD}
          face={face}
          pose={pose}
          chestGap
          time={t}
          blinkSeed={3411}
        />
        <Box size={[0.085, 0.15, 0.014]} pos={[0.34, 0.96, -0.36]} rot={[-0.38, -0.24, 0]} color="#263244" />
      </Stage>
      <RainOverlay count={30} opacity={0.14} />
    </AbsoluteFill>
  );
};

/** Shot 12 — Psychology Book-Plate #3: Satisficing & Wholehearted Presence */
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="TRIẾT LÝ SỐNG TRỌN VẸN"
    title="CAM KẾT TRỌN VẸN"
    term="Satisficing & Wholehearted Presence · Herbert Simon"
    definition="Sự mãn nguyện không đến từ việc lùng sục một phương án hoàn hảo không tì vết, mà nảy mầm từ khoảnh khắc ta khép bớt những cánh cửa thừa để toàn tâm vun tưới mảnh vườn mình đã chọn."
    motif="chosen-garden"
    layout="art-left"
    palette="crimson"
  />
);

/** Shot 13 — Late-Night Subway Platform: Stopping the Back-and-Forth to Wait Calmly for One Incoming Train */
const S13: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.88, 0, -1.46], [-0.16, 0, -0.78], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.idle,
    faceTargetRotY: -0.26,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.50, face: FACES.calm, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(midnightSubwaySingleTrackLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [0.86, 1.54, 3.04],
        to: [0.42, 1.48, 2.58],
        lookFrom: [-0.28, 1.24, -1.35],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <MidnightSubwayPlatformSingleTrainSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.34)}
        time={t}
        blinkSeed={3413}
      />
    </Stage>
  );
};

/** Shot 14 — Secondhand Bookshop Reading Table (v2.12 Anti-Clipping: heroZ = -1.36 <= -0.92 - 0.33 - 0.08): Reading Deeply Into One Book */
const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.50, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitStudyDesk },
        { at: 0.50, pose: POSES.sitTable, snap: 0.12 },
      ],
      u
    ),
    t,
    0.35
  );
  return (
    <Stage
      look={G(secondhandBookshopReadingLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.66, 1.54, 2.66],
        to: [-0.26, 1.48, 2.26],
        lookFrom: [0.12, 1.18, -1.12],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SecondhandBookshopClosingCatalogsOneBookSet time={t} />
      <OrganicStickman3D
        pos={[0.12, 0.10, -1.36]}
        rotY={0.06}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        hasGlasses
        time={t}
        blinkSeed={3414}
      />
    </Stage>
  );
};

/** Shot 15 — Golden Dusk Study Room: Leaving the Closed Laptop Behind to Breathe by the Open Window */
const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.68, 0, -1.52], [0.36, 0, -1.16], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.wakeStretch,
    faceTargetRotY: -0.32,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.50, face: FACES.gentleClosed, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(duskClosedLaptopCurtainLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.94, 1.54, 2.86],
        to: [-0.46, 1.50, 2.44],
        lookFrom: [0.12, 1.28, -1.62],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <DeskClosingLaptopOpeningCurtainsDuskSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.32)}
        time={t}
        blinkSeed={3415}
      />
    </Stage>
  );
};

/** Shot 16 — Warm Home Kitchen: Cooking One Simple Simmering Soup Pot With Quiet Focus */
const S16: ShotFC = ({ q, dur }) => {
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
        { at: 0.48, pose: POSES.hesitateHand, snap: 0.12 },
      ],
      u
    ),
    t,
    0.36
  );
  return (
    <Stage
      look={G(warmHomeKitchenSimpleSoupLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [0.68, 1.50, 2.74],
        to: [0.32, 1.46, 2.36],
        lookFrom: [-0.42, 1.18, -1.16],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SmallNeighborhoodKitchenCookingOneSimpleMealSet time={t} />
      <OrganicStickman3D
        pos={[-0.78, 0, -1.04]}
        rotY={-0.52}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3416}
      />
    </Stage>
  );
};

/** Shot 17 — Morning Balcony: Patiently Watering One Thriving Clay-Pot Sapling */
const S17: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.50, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.hesitateHand },
        { at: 0.50, pose: POSES.paintStroke, snap: 0.12 },
      ],
      u
    ),
    t,
    0.34
  );
  return (
    <Stage
      look={G(morningBalconySingleSaplingLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [0.54, 1.48, 2.66],
        to: [0.20, 1.44, 2.28],
        lookFrom: [-0.14, 1.16, -1.32],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <BalconyPottingSingleOliveSaplingSet time={t} />
      <OrganicStickman3D
        pos={[0.28, 0, -1.06]}
        rotY={-0.54}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3417}
      />
      <Cyl r={0.085} h={0.18} pos={[-0.02, 0.94, -0.96]} rot={[0.35, 0.2, 0.42]} color="#6E7C88" />
    </Stage>
  );
};

/** Shot 18 — Evening Dinner for Two (v2.12 Anti-Clipping: |±0.72| >= 1.16/2 + 0.10): Phones Face-Down Away, Wholehearted Presence */
const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmSmile },
      { at: 0.50, face: FACES.happyArc, snap: 0.07 },
    ],
    u
  );
  const heroPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitTable },
        { at: 0.50, pose: POSES.raiseGlass, snap: 0.12 },
      ],
      u
    ),
    t,
    0.36
  );
  return (
    <Stage
      look={G(warmEveningDinnerForTwoLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.36, 1.48, 2.74],
        to: [0.12, 1.44, 2.38],
        lookFrom: [0.0, 1.16, -0.96],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <EveningDiningTableTwoPeopleWarmSoupSet time={t} />
      <OrganicStickman3D
        pos={[-0.72, 0.10, -0.92]}
        rotY={1.14}
        headColor={COMPANION_HEAD}
        ponytail
        face={FACES.warmSmile}
        pose={addTalkGesture(POSES.sitTable, t + 0.7, 0.34)}
        time={t}
        blinkSeed={3488}
      />
      <OrganicStickman3D
        pos={[0.72, 0.10, -0.92]}
        rotY={-1.12}
        headColor={HERO_HEAD}
        face={heroFace}
        pose={heroPose}
        time={t}
        blinkSeed={3418}
      />
      <SpeechRibbon3D from={[-0.42, 1.24, -0.88]} to={[0.42, 1.24, -0.88]} time={t} amp={0.055} />
    </Stage>
  );
};

/** Shot 19 — Intimate 85mm Close-Up Beside Sunlit Window: Watery Shine-Eyes Over a Steaming Morning Cup */
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const gratefulShine = { ...FACES.warmSmile, shine: 1, eyeOpen: 0.74, mouthSmile: 0.70, blush: 0.28 };
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.gentleClosed },
      { at: 0.42, face: gratefulShine, snap: 0.08 },
    ],
    u
  );
  const pose = addTalkGesture(POSES.sitHoldPhone, t, 0.26);
  return (
    <Stage
      look={G(macroMorningTeaWindowLook)}
      quality={q}
      dur={dur}
      focus={1.62}
      cam={{
        from: [0.18, 1.30, 1.24],
        to: [0.08, 1.28, 1.08],
        lookFrom: [-0.08, 1.20, -0.52],
        fov: 38,
        ease: "inout",
        sway: 0.06,
      }}
    >
      <MacroMorningTeaSteamWindowShineCloseUpSet time={t} />
      <OrganicStickman3D
        pos={[-0.08, 0.10, -0.54]}
        rotY={0.20}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3419}
      />
    </Stage>
  );
};

/** Shot 20 — Sunlit Joinery Workshop (Standing 14cm Behind Workbench): Crafting One Chair Into the Right Choice */
const S20: ShotFC = ({ q, dur }) => {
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
        { at: 0.48, pose: POSES.hesitateHand, snap: 0.12 },
      ],
      u
    ),
    t,
    0.38
  );
  return (
    <Stage
      look={G(woodworkingSingleChairLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.66, 1.54, 2.74],
        to: [-0.28, 1.48, 2.36],
        lookFrom: [0.05, 1.16, -0.92],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <WoodworkingBenchCraftingSingleChairSet time={t} />
      <OrganicStickman3D
        pos={[-0.06, 0, -1.24]}
        rotY={0.14}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3420}
      />
    </Stage>
  );
};

/** Shot 21 — Post-Rain Morning Bakery Street: Walking Lightly Forward With One Warm Loaf */
const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.36, 0.12, -1.52], [-0.16, 0.12, -0.84], u, {
    walkStart: 0.0,
    walkEnd: 0.50,
    stopPose: POSES.idle,
    faceTargetRotY: 0.34,
  });
  return (
    <Stage
      look={G(morningBakeryStreetWalkLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.84, 1.56, 3.08],
        to: [0.24, 1.50, 2.66],
        lookFrom: [-0.52, 1.26, -1.26],
        lookTo: [-0.08, 1.26, -0.96],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <LocalMorningMarketBakerySingleLoafWalkSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={FACES.warmSmile}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.32)}
        time={t}
        blinkSeed={3421}
      />
      {!loc.moving ? (
        <Box size={[0.15, 0.22, 0.12]} pos={[0.02, 0.88, -0.68]} rot={[0.1, 0.34, -0.08]} color="#C8A87A" />
      ) : null}
    </Stage>
  );
};

/** Shot 22 — Serene Riverside Stone Promenade: Reading Yesterday's Bookmarked Page Under a Painterly Tree */
const S22: ShotFC = ({ q, dur }) => {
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
        { at: 0, pose: POSES.sitHoldPhone },
        { at: 0.48, pose: POSES.sitBench, snap: 0.12 },
      ],
      u
    ),
    t,
    0.32
  );
  return (
    <Stage
      look={G(riversideBenchReadingLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [0.76, 1.50, 2.76],
        to: [0.34, 1.46, 2.38],
        lookFrom: [-0.22, 1.14, -1.16],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <RiversideStonePathSingleWoodenBenchTreeSet time={t} />
      <OrganicStickman3D
        pos={[-0.24, 0.10, -0.84]}
        rotY={0.16}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3422}
      />
      <Box size={[0.20, 0.15, 0.03]} pos={[-0.20, 0.86, -0.52]} rot={[-0.36, 0.16, 0]} color="#5A7060" />
    </Stage>
  );
};

/** Shot 23 — Breezy Hillside Footpath Overlooking the Sprawling City Grid Below */
const S23: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.22, 0, -1.44], [-0.54, 0, -0.92], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.idle,
    faceTargetRotY: 0.44,
  });
  return (
    <Stage
      look={G(hillsideSingleFootpathLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-1.06, 1.62, 2.54],
        to: [-0.64, 1.68, 2.28],
        lookFrom: [0.32, 1.12, -2.95],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <HillsideSingleFootpathOverlookingCityMazeSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={FACES.warmSmile}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.32)}
        time={t}
        blinkSeed={3423}
      />
    </Stage>
  );
};

/** Shot 24 — Grand Auteur Crane Pull-Back Finale Over Sunlit Tree-Lined Avenue */
const S24: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.72, 0, -1.64], [0.16, 0, -0.84], u, {
    walkStart: 0.0,
    walkEnd: 0.50,
    stopPose: POSES.wakeStretch,
    faceTargetRotY: 0.30,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmSmile },
      { at: 0.52, face: FACES.peaceful, snap: 0.08 },
    ],
    u
  );
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={10} zoomInEnd={0} maxScale={1.12} flashColor="rgba(236,226,208,0.58)">
      <Stage
        look={G(sunlitTreeAvenueCraneFinaleLook)}
        quality={q}
        dur={dur}
        focus={4.6}
        cam={{
          from: [0.18, 1.64, 3.18],
          to: [0.72, 3.68, 5.96],
          lookFrom: [-0.14, 1.30, -1.35],
          lookTo: [0.12, 1.58, -2.35],
          fov: 50,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <CranePullbackSunlitTreeLinedAvenueChosenPathFinaleSet time={t} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={HERO_HEAD}
          face={face}
          pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.28)}
          time={t}
          blinkSeed={3424}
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
  0.58, 0.58, 0.70, 0.60, 0.58, 0.70,
  0.60, 0.58, 0.60, 0.58, 0.60, 0.58,
  0.60, 0.58, 0.62, 0.58, 0.60, 0.62,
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

export const Episode34: React.FC<Episode34Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans34(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep34/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence34: React.FC<Episode34Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans34(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.58))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};

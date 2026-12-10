// EP52 — "Thiên kiến ‘Chiếc máy bay trở về’: Tại sao nghe theo lời khuyên thành công của những người giàu nhất
// đôi khi lại là con đường nhanh nhất dẫn bạn tới thất bại?"
// (Survivorship Bias · Abraham Wald 1943 · Silent Evidence — Engine v3.1 Auteur Flagship)
// - >= 650 total lines & >= 530 substantive code lines per setsAct1..4.tsx (3,224 LOC / 2,987 code lines total!)
// - 11 Multi-Waypoint Continuous Camera (`cam.waypoints`) incl. Above-Smoked-Glass-Stage -> Below-Glass-Graveyard Crane Dive
// - 8 Multi-Beat `choreographPath` + 8 100% Hand-Locked `<CarriedProp>` Shots (ALL 7 `CARRY_UPPER` templates!)
// - 7 Surreal Psychological Mindscapes (Phantom Bomber Marsh, Smoked-Glass Graveyard Vault, Giant Dice & Clockwork Chasm,
//   Clear Dark Ocean Sailboat vs Sunken Hulls, Gallery of Unreturned Frames, Luminous Engine-Armor Hangar, Dawn Lantern Harbor)
// - 3 Living Animated <PsychologyConceptPlate> Book-Plates (wald-red-bullet-plane, glass-floor-graveyard, map-of-silent-wrecks)
// - Zero Hats, Zero Furniture/Drafting-Table Body Clipping, 18 v3.0 Micro-Acting FACES, 21/21 withGloom(l, 0.92), Voice-Only.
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
  VintageBomberModel3D,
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
  hangar1943BomberInspectionLook,
  midnightStudioSuccessScreenLook,
  rainyBookstoreVsShutteredRowLook,
  surrealPhantomBomberMarshLook,
  waldDraftingBenchLook,
  BookstoreTrophyWindowVsShutteredRowSet,
  Hangar1943SuspendedBomberInspectionSet,
  MidnightTinyStudioSuccessVideoDeskSet,
  SurrealFoggyPhantomBomberGraveyardSet,
  WaldDraftingBenchEngineArmorSet,
} from "./setsAct1";
import {
  auditoriumGlassStageLook,
  morningClosingCafeCurbLook,
  surrealClockworkDiceChasmLook,
  twoTierGlassGraveyardVaultLook,
  AuditoriumUpperGlassStageSpotlightSet,
  MorningRainClearedClosingCafeCarrySet,
  SurrealClockworkDiceProbabilityHallSet,
  TwoTierSmokedGlassGraveyardVaultSet,
} from "./setsAct2";
import {
  duskWorkshopClearingHypeLook,
  eveningTrainNotebookTurnLook,
  midnightEngineCoreBenchLook,
  rainyMidnightNoodleMentorLook,
  surrealOceanSunkenHullsLook,
  surrealUnreturnedFramesGalleryLook,
  EveningTrainCarDiscardingHypeBookSet,
  RainyMidnightNoodleStallVeteranMentorSet,
  StudioClearingHypeBooksCarrySet,
  SurrealGalleryOfSilentUnreturnedFramesSet,
  SurrealOceanSurfaceVsSunkenHullsSet,
  WaldPrincipleEngineReinforcementDeskSet,
} from "./setsAct3";
import {
  coastalCliffDawnFinaleLook,
  macroCoastalDawnClarityLook,
  morningWorkshopOpenShuttersLook,
  surrealDawnLanternHarborLook,
  surrealLuminousArmorHangarLook,
  windyTerraceStressTestLook,
  CoastalCliffDawnGliderLaunchFinaleSet,
  MacroCoastalDawnClarityCloseUpSet,
  MorningTimberWorkshopOpenShuttersSet,
  SurrealDawnLanternBoatHarborSet,
  SurrealLuminousEngineArmorHangarSet,
  WindyWorkshopTerraceStressTestSet,
} from "./setsAct4";
import { shotSpans52 } from "./spans";

export interface Episode52Props {
  captions?: boolean;
  quality?: RenderQuality;
}

const G = (l: Look) => withGloom(l, 0.92);
const MINH_HEAD = "#EBE4D7";
const WALD_HEAD = "#EFE8DC";
const SPEAKER_HEAD = "#F2ECE0";
const OWNER_HEAD = "#E6DFD3";
const MENTOR_HEAD = "#E5DDD0";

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

/** Soft hand-crafted 3D woven neck scarf parented cleanly to character locomotion state (zero hats needed!) */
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
    { at: 0, text: "Trên cùng một con phố mưa chiều, tủ kính hiệu sách luôn rực sáng những cuốn hồi ký dạy làm giàu thần tốc," },
    { at: 0.50, text: "còn ba mặt bằng quán nhỏ đối diện vừa âm thầm kéo cửa sắt dán giấy trả tiệm." },
  ],
  [
    { at: 0, text: "Mùa thu năm một chín bốn ba, trong xưởng cơ khí nồng mùi dầu máy, các sĩ quan chỉ tay vào chi chít lỗ đạn đỏ" },
    { at: 0.50, text: "trên cánh chiếc oanh tạc cơ vừa lết được về sân bay và đòi bọc thép đúng những chỗ ấy." },
  ],
  [
    { at: 0, text: "Nhà toán học Abraham Wald khẽ lắc đầu gọi đó là thiên kiến chiếc máy bay trở về:" },
    { at: 0.48, text: "ta chỉ đang đo đếm vết thương của kẻ sống sót, mà quên mất những chiếc đã rơi xuống biển sâu." },
  ],
  [
    { at: 0, text: "Ông đặt mũi thước kẹp đồng lên vỏ động cơ và buồng lái trắng trơn không một vết xước:" },
    { at: 0.48, text: "nơi cần bọc giáp nhất chính là vùng lành lặn này, vì bất kỳ chiếc nào trúng đạn ở đó đều đã không thể quay về." },
  ],
  [
    { at: 0, text: "Giữa đầm lầy sương mù của những thống kê bị bỏ quên, hàng chục xác phi cơ gãy cánh nằm im dưới làn nước lạnh" },
    { at: 0.52, text: "đều mang vết vỡ ngay tim động cơ — thứ sự thật câm lặng không bao giờ lên trang bìa." },
  ],
  [
    { at: 0, text: "Hai giờ sáng trong căn phòng trọ chật hẹp, ta ngồi nhìn ánh sáng màn hình nghe một triệu phú khuyên hãy đốt sạch đường lui," },
    { at: 0.52, text: "mà không thấy xấp hóa đơn quá hạn đang run nhẹ dưới gió quạt." },
  ],
  [
    { at: 0, text: "Trên sân khấu hội thảo lót sàn kính khói mờ, người chiến thắng duy nhất đứng dưới luồng đèn vàng" },
    { at: 0.50, text: "kể rằng bí quyết của họ là dám tất tay vào một canh bạc không cần phao cứu sinh." },
  ],
  [
    { at: 0, text: "Nhưng nếu ống kính lặng lẽ chìm xuống dưới lớp sàn kính hào nhoáng kia, ngay dưới gót giày diễn giả" },
    { at: 0.50, text: "là cả một hầm tối ngổn ngang chín mươi chín đôi cánh gãy đã đặt cược y hệt mà chẳng ai viết sách." },
  ],
  [
    { at: 0, text: "Khoa học xác suất gọi đó là bằng chứng câm lặng dưới sàn kính:" },
    { at: 0.46, text: "khi mẫu quan sát bị lọc sạch mọi thất bại, một tấm vé số trúng độc đắc cũng dễ dàng khoác áo một định luật tất yếu." },
  ],
  [
    { at: 0, text: "Giữa sảnh bánh răng của biến số cuộc đời, những khối xúc xắc khổng lồ vẫn lăn lạnh lùng trên bốn nhịp cầu gãy;" },
    { at: 0.52, text: "kẻ qua được bờ bên kia thường gọi may mắn của mình là bản lĩnh thiên tài." },
  ],
  [
    { at: 0, text: "Buổi sáng sau cơn mưa, người chủ quán trẻ lặng lẽ bê thùng cốc sứ cuối cùng ra chiếc xe đẩy ven đường;" },
    { at: 0.50, text: "anh cũng từng thức khuya dậy sớm và tin trọn từng dòng chữ trong cuốn sách thành công ấy." },
  ],
  [
    { at: 0, text: "Trí tuệ hệ thống của Abraham Wald dạy ta vẽ lại tấm bản đồ từ những vết thương chí mạng:" },
    { at: 0.48, text: "muốn đi đường dài, đừng bắt chước cú nhảy liều lĩnh, hãy tìm xem điều gì làm con tàu vỡ đáy." },
  ],
  [
    { at: 0, text: "Nhìn mặt biển chiều hôm, mắt người chỉ say mê một cánh buồm trắng thắp đèn lướt gió bên trên," },
    { at: 0.50, text: "mấy ai cúi xuống làn nước trong sẫm để thấy những thân tàu gỗ đã mục nát vì thiếu dầm chịu lực." },
  ],
  [
    { at: 0, text: "Đi dọc hành lang của những khung hình không tên chưa kịp về đích, ta mới học được sự khiêm nhường trước giông bão:" },
    { at: 0.52, text: "thất bại hiếm khi vì thiếu khát vọng, mà vì đứt gãy ngay chỗ không ai khoe ra." },
  ],
  [
    { at: 0, text: "Trên chuyến tàu điện cuối ngày lắc lư ánh đèn vàng, Minh khẽ gấp cuốn cẩm nang mạ nhũ hào nhoáng cất vào đáy cặp," },
    { at: 0.52, text: "rồi mở trang sổ kẻ ô tính lại từng đồng vốn dự phòng cho mùa đông." },
  ],
  [
    { at: 0, text: "Trở về xưởng nhỏ lúc chạng vạng, anh gom hết những chiếc cúp nhựa và khẩu hiệu sáo rỗng vào thùng giấy," },
    { at: 0.50, text: "trả lại cho mặt bàn gỗ khoảng trống chân thật của thước đo và mồ hôi nghề." },
  ],
  [
    { at: 0, text: "Dưới ngọn đèn bàn hổ phách lúc nửa đêm, từng lá đồng dày được ốp chặt quanh lõi động cơ và khớp nối chịu tải" },
    { at: 0.52, text: "— những phần chìm khuất chẳng ai vỗ tay nhưng giữ cho đôi cánh không gãy giữa trời." },
  ],
  [
    { at: 0, text: "Bên xe mì khuya bốc khói dưới hiên mưa, người thợ mộc già mỉm cười chỉ vào vết sẹo trên tay:" },
    { at: 0.50, text: "người sống lâu với nghề không phải người bay cao nhất, mà là người chừa sẵn lối về khi gió đổi chiều." },
  ],
  [
    { at: 0, text: "Trong xưởng hangar của tâm tưởng, những chấm đỏ ồn ào trên sải cánh dần tắt lặng," },
    { at: 0.48, text: "nhường chỗ cho vòng giáp vàng ấm áp ôm lấy trái tim động cơ dưới ánh nhìn điềm tĩnh của nhà toán học năm xưa." },
  ],
  [
    { at: 0, text: "Bước ra khoảng sân thượng lộng gió thu với chiếc cốc men nóng trong tay," },
    { at: 0.48, text: "anh nhìn khung cánh đã gia cố đứng vững vàng trước từng đợt gió giật thật sự chứ không phải cơn gió vẽ trên giấy." },
  ],
  [
    { at: 0, text: "Như đoàn thuyền gỗ nhỏ thắp đèn vàng rẽ sóng lúc tinh mơ, vẻ đẹp bền bỉ nhất không thuộc về kẻ liều mình lao qua thác dữ," },
    { at: 0.52, text: "mà thuộc về con tàu đóng kỹ từng đường đinh dưới đáy nước." },
  ],
  [
    { at: 0, text: "Sáng hôm sau, cánh cửa chớp gỗ của xưởng nhỏ mở tung đón nắng sớm và tiếng chào bình dị ngoài hiên phố" },
    { at: 0.50, text: "— một cơ ngơi vừa vặn, không hào quang vay mượn nhưng đứng vững bằng đôi chân thật." },
  ],
  [
    { at: 0, text: "Ánh bình minh ven biển chạm lên gọng kính trong veo nhắc ta một sự tỉnh táo dịu dàng:" },
    { at: 0.48, text: "hãy lắng nghe kẻ chiến thắng bằng một nửa đôi tai, và dành nửa kia cho những khoảng lặng chưa kịp lên tiếng." },
  ],
  [
    { at: 0, text: "Trên mỏm đá rạng đông lộng gió biển, chiếc tàu lượn mang lõi động cơ bọc giáp vững chãi rời tay bay lên bầu trời rộng" },
    { at: 0.52, text: "— không cần phép màu ăn may, chỉ cần đủ sức bền để đi trọn hành trình." },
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

/** Shot 01 — Multi-Waypoint Rainy Dusk Avenue + `choreographPath` + Locked `rightHandUmbrella` `<CarriedProp>` */
const S01: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-0.88, 0.02, -0.58], pose: POSES.idle },
      { at: 0.54, pos: [1.08, 0.02, -0.68], pose: POSES.idle },
      { at: 0.82, pos: [1.14, 0.02, -0.72], rotY: -2.42, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandUmbrella.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.52, face: FACES.guardedSideEye, snap: 0.06 },
      { at: 0.80, face: FACES.bitingLip, snap: 0.07 },
    ],
    u
  );

  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyBookstoreVsShutteredRowLook)}
        quality={q}
        dur={dur}
        focus={3.4}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-1.72, 1.34, 2.75], look: [-1.42, 1.18, -1.75], fov: 50 },
            { at: 0.50, pos: [-0.18, 1.44, 2.38], look: [0.68, 1.24, -1.52], fov: 48 },
            { at: 1.0, pos: [0.58, 1.40, 1.98], look: [1.22, 1.24, -1.42], fov: 46 },
          ],
          sway: 0.08,
        }}
      >
        <BookstoreTrophyWindowVsShutteredRowSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={MINH_HEAD}
          hair="parted"
          hasGlasses={true}
          face={face}
          pose={addHeadPop(loc.pose, beatPop(u, 0.80), 0.04)}
          time={t}
          blinkSeed={5201}
        />
        <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#566D84" />
        <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandUmbrella.anchor}>
          <DomeUmbrellaProp pos={[0, 0, 0]} radius={0.72} shaftLen={0.76} color="#465E76" />
        </CarriedProp>
      </Stage>
      <RainOverlay count={54} opacity={0.28} />
    </AbsoluteFill>
  );
};

/** Shot 02 — 1943 Hangar Suspended Bomber (`showRedHits={true}`): Multi-Waypoint + `choreographPath` + Locked `twoHandsTray` */
const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const waldLoc = choreographPath(
    [
      { at: 0.0, pos: [-0.82, 0, 0.14], pose: POSES.idle },
      { at: 0.56, pos: [-0.14, 0, -0.78], pose: POSES.idle },
      { at: 0.82, pos: [-0.10, 0, -0.82], rotY: 0.22, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.twoHandsTray.arms }
  );
  const waldFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.50, face: FACES.cynicalArmor, snap: 0.06 },
      { at: 0.78, face: FACES.startledRecognition, snap: 0.07 },
    ],
    u
  );

  return (
    <Stage
      look={G(hangar1943BomberInspectionLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.42, 1.56, 2.72], look: [0.12, 1.62, -1.56], fov: 50 },
          { at: 0.52, pos: [-0.36, 1.50, 2.24], look: [0.06, 1.52, -1.52], fov: 48 },
          { at: 1.0, pos: [0.16, 1.44, 1.86], look: [0.02, 1.42, -1.42], fov: 46 },
        ],
        sway: 0.08,
      }}
    >
      <Hangar1943SuspendedBomberInspectionSet time={t} u={u} />
      <OrganicStickman3D
        pos={waldLoc.pos}
        rotY={waldLoc.rotY}
        headColor={WALD_HEAD}
        hair="stubble"
        hasGlasses={true}
        bowtie={true}
        face={waldFace}
        pose={addHeadPop(waldLoc.pose, beatPop(u, 0.78), 0.05)}
        time={t}
        blinkSeed={5202}
      />
      {/* 100% Locked Hand-Carried 1943 Wooden Drafting Tray With Brass Calipers & Gauges */}
      <CarriedProp state={waldLoc} localPos={CARRY_UPPER.twoHandsTray.anchor}>
        <Box size={[0.38, 0.024, 0.26]} pos={[0, 0, 0]} color="#785B44" />
        <Box size={[0.38, 0.034, 0.018]} pos={[0, 0.018, 0.12]} color="#5E4634" />
        <Box size={[0.38, 0.034, 0.018]} pos={[0, 0.018, -0.12]} color="#5E4634" />
        <Box size={[0.20, 0.012, 0.15]} pos={[-0.06, 0.016, 0]} color="#EAE3D2" />
        <Cyl r={0.007} h={0.18} pos={[0.09, 0.024, -0.02]} rot={[0, 0.35, Math.PI / 2]} color="#D8B466" />
        <Cyl r={0.007} h={0.18} pos={[0.11, 0.024, 0.03]} rot={[0, -0.15, Math.PI / 2]} color="#D8B466" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 03 — Psychology Book-Plate #1: Survivorship Bias (`wald-red-bullet-plane`) */
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="THỐNG KÊ HỌC & TÂM LÝ HỌC NHẬN THỨC"
    title="THIÊN KIẾN CHIẾC MÁY BAY TRỞ VỀ"
    term="Survivorship Bias · Abraham Wald (1943)"
    definition="Sai lầm hệ thống khi ta chỉ phân tích đặc điểm của những cá thể hiếm hoi sống sót quay về và ngỡ đó là công thức chiến thắng, trong khi toàn bộ những cá thể mang vết thương chí mạng ở vùng động cơ đã nằm lại dưới đáy biển và không bao giờ lên tiếng."
    motif="wald-red-bullet-plane"
    layout="art-left"
    palette="crimson"
  />
);

/** Shot 04 — Abraham Wald Seated Behind 1943 Drafting Bench Pointing Calipers at the UNMARKED Engine Nacelles */
const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const waldFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.46, face: FACES.warmConfession, snap: 0.06 },
      { at: 0.78, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  const officerFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.cynicalArmor },
      { at: 0.52, face: FACES.startledRecognition, snap: 0.06 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Drafting table at [0, 0, -0.92], w=1.76, d=0.68 (back edge -1.26) -> Wald seated at z=-1.38 (12cm clear!), pure seated poses!
  // Officer stands far outside right table end (`x = 1.28 >= 0.88 + 0.40`).
  const waldPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitRepairPrecision },
        { at: 0.48, pose: POSES.sitStudyDesk, snap: 0.12 },
      ],
      u
    ),
    t,
    0.24
  );
  const officerPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.thinkScratch },
        { at: 0.52, pose: POSES.standElbowsOut, snap: 0.12 },
      ],
      u
    ),
    t + 1.2,
    0.18
  );

  return (
    <Stage
      look={G(waldDraftingBenchLook)}
      quality={q}
      dur={dur}
      focus={2.9}
      cam={{
        from: [0.32, 1.48, 2.24],
        to: [-0.08, 1.40, 1.78],
        lookFrom: [0.06, 1.06, -0.96],
        lookTo: [-0.04, 1.04, -1.02],
        fov: 46,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <WaldDraftingBenchEngineArmorSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.24, 0.10, -1.38]}
        rotY={0.08}
        headColor={WALD_HEAD}
        hair="stubble"
        hasGlasses={true}
        bowtie={true}
        face={waldFace}
        pose={addHeadPop(waldPose, beatPop(u, 0.46), 0.04)}
        time={t}
        blinkSeed={5204}
      />
      <OrganicStickman3D
        pos={[1.28, 0, -0.84]}
        rotY={-1.18}
        headColor="#E6DFD2"
        hair="tuft"
        face={officerFace}
        pose={officerPose}
        time={t}
        blinkSeed={5254}
      />
      {u > 0.34 && u < 0.78 ? (
        <SpeechRibbon3D from={[-0.14, 1.12, -1.22]} to={[0.88, 1.18, -0.88]} time={t} amp={0.045} />
      ) : null}
    </Stage>
  );
};

/** Shot 05 — Surreal Mindscape #1: Foggy Phantom Airfield of Fallen Engines (`choreographPath` + Locked `rightHandLantern`) */
const S05: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.58, 0.07, -0.38], pose: POSES.idle },
      { at: 0.58, pos: [0.36, 0.07, -0.38], pose: POSES.idle },
      { at: 0.84, pos: [0.42, 0.07, -0.40], rotY: 2.76, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandLantern.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.startledRecognition },
      { at: 0.50, face: FACES.quietRegret, snap: 0.07 },
      { at: 0.80, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u
  );

  return (
    <Stage
      look={G(surrealPhantomBomberMarshLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.54, 1.54, 2.52], look: [-0.88, 1.06, -2.05], fov: 50 },
          { at: 0.52, pos: [-0.14, 1.48, 2.22], look: [0.18, 0.98, -2.24], fov: 48 },
          { at: 1.0, pos: [0.64, 1.44, 1.96], look: [0.28, 0.94, -2.35], fov: 47 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealFoggyPhantomBomberGraveyardSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={5205}
      />
      <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#566D84" />
      {/* 100% Locked Hand-Carried Warm Brass Storm Lantern */}
      <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandLantern.anchor}>
        <Cyl r={0.055} h={0.025} pos={[0, 0.12, 0]} color="#6E563E" />
        <Cyl r={0.052} r2={0.046} h={0.14} pos={[0, 0.04, 0]} color="#D8AE5C" />
        <Cyl r={0.062} h={0.025} pos={[0, -0.04, 0]} color="#6E563E" />
        <mesh position={[0, 0.04, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.16, 12, 10]} />
          <meshBasicMaterial color="#FFE29A" transparent opacity={0.34} depthWrite={false} />
        </mesh>
        <pointLight position={[0, 0.04, 0.06]} color="#FAD084" intensity={2.2} distance={4.2} decay={1.8} />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 06 — 02:00 AM Cramped Studio Desk: Watching Overnight-Millionaire Screen Beside Overdue Red Invoices */
const S06: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.48, face: FACES.forcedFine, snap: 0.06 },
      { at: 0.78, face: FACES.bitingLip, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Studio desk at [0, 0, -1.04], d=0.66 (back edge -1.37) -> Minh seated at z=-1.49 (12cm clear!), pure seated poses!
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitGamer },
        { at: 0.48, pose: POSES.sitHandsCheeks, snap: 0.12 },
        { at: 0.78, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
      ],
      u
    ),
    t,
    0.20
  );

  return (
    <Stage
      look={G(midnightStudioSuccessScreenLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        from: [-0.68, 1.44, 2.36],
        to: [-0.14, 1.36, 1.82],
        lookFrom: [-0.08, 1.08, -1.16],
        lookTo: [0.04, 1.04, -1.18],
        fov: 46,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <MidnightTinyStudioSuccessVideoDeskSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.0, 0.10, -1.49]}
        rotY={0.02}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={5206}
      />
    </Stage>
  );
};

/** Shot 07 — Grand Smoked-Glass Auditorium Stage: The Spotlighted 1% Speaker & Scribbling Audience */
const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const speakerFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.gleeful },
      { at: 0.54, face: FACES.smirk, snap: 0.07 },
    ],
    u
  );
  const minhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
      { at: 0.50, face: FACES.guardedSideEye, snap: 0.06 },
    ],
    u
  );
  const speakerPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.wave },
        { at: 0.52, pose: POSES.standElbowsOut, snap: 0.12 },
      ],
      u
    ),
    t,
    0.34
  );

  return (
    <Stage
      look={G(auditoriumGlassStageLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.94, 1.52, 2.62], look: [0.08, 1.24, -1.42], fov: 50 },
          { at: 0.52, pos: [-0.34, 1.46, 2.22], look: [0.10, 1.20, -1.38], fov: 48 },
          { at: 1.0, pos: [0.06, 1.42, 1.92], look: [0.08, 1.18, -1.36], fov: 46 },
        ],
        sway: 0.08,
      }}
    >
      <AuditoriumUpperGlassStageSpotlightSet time={t} u={u} />
      {/* Keynote Speaker standing on smoked-glass stage (`y = 0.04`) well left of podium (`x = 0.68`) */}
      <OrganicStickman3D
        pos={[0.06, 0.04, -1.36]}
        rotY={-0.08}
        headColor={SPEAKER_HEAD}
        hair="tuft"
        bowtie={true}
        face={speakerFace}
        pose={speakerPose}
        time={t}
        blinkSeed={5207}
      />
      {/* Minh seated on outer front-row chair (`x = -1.48`, zero table in front, pure seated pose!) */}
      <OrganicStickman3D
        pos={[-1.48, 0.10, 0.48]}
        rotY={0.42}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={minhFace}
        pose={addTalkGesture(POSES.sitBench, t + 1.1, 0.16)}
        time={t}
        blinkSeed={5257}
      />
    </Stage>
  );
};

/**
 * Shot 08 — Surreal Mindscape #2: Signature 4-Waypoint Crane Dive From Above Smoked-Glass Stage
 * Into the Shadowy Under-Vault Graveyard of the 99 Broken Bombers & Shattered Carts!
 */
const S08: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const speakerFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.gleeful },
      { at: 0.50, face: FACES.happyArc, snap: 0.07 },
    ],
    u
  );
  const speakerPose = addTalkGesture(POSES.wave, t, 0.30);

  return (
    <Stage
      look={G(twoTierGlassGraveyardVaultLook)}
      quality={q}
      dur={dur}
      focus={3.9}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.26, 1.38, 2.38], look: [0.0, 1.12, -1.62], fov: 47 },
          { at: 0.36, pos: [0.10, 0.24, 2.58], look: [0.0, -0.38, -1.72], fov: 50 },
          { at: 0.72, pos: [0.22, -1.52, 2.60], look: [-0.06, -2.22, -1.96], fov: 52 },
          { at: 1.0, pos: [-0.16, -2.02, 2.36], look: [0.0, -2.38, -2.05], fov: 50 },
        ],
        sway: 0.08,
      }}
    >
      <TwoTierSmokedGlassGraveyardVaultSet time={t} u={u} />
      {/* Lone spotlighted winner cheering above the translucent glass while 99 broken wings lie silent below */}
      <OrganicStickman3D
        pos={[0.04, 0.02, -1.60]}
        rotY={-0.06}
        headColor={SPEAKER_HEAD}
        hair="tuft"
        bowtie={true}
        face={speakerFace}
        pose={speakerPose}
        time={t}
        blinkSeed={5208}
      />
    </Stage>
  );
};

/** Shot 09 — Psychology Book-Plate #2: Silent Evidence & Base-Rate Neglect (`glass-floor-graveyard`) */
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="XÁC SUẤT THỐNG KÊ & LỆCH LẠC QUY KẾT"
    title="NGHĨA ĐỊA CÂM LẶNG DƯỚI SÀN KÍNH"
    term="Silent Evidence & Base-Rate Neglect · Nassim Taleb"
    definition="Khi ánh đèn sân khấu chỉ chiếu vào một người duy nhất sống sót sau canh bạc tất tay, bộ não con người tự động xóa sổ chín mươi chín người đã vỡ nợ dưới tầng hầm tối vì làm theo đúng lời khuyên liều lĩnh ấy — biến sự ngẫu nhiên sống còn thành ảo giác về công thức tất thắng."
    motif="glass-floor-graveyard"
    layout="art-right"
    palette="slate"
  />
);

/** Shot 10 — Surreal Mindscape #3: Giant Rotating Probability Dice & Clockwork Chasm Over 4 Snapped Bridges */
const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.42, 0, 0.36], [-1.18, 0, -0.68], u, {
    walkStart: 0.0,
    walkEnd: 0.44,
    stopPose: POSES.standReachOutHesitant,
    faceTargetRotY: 2.88,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.startledRecognition },
      { at: 0.46, face: FACES.awkwardSweat, snap: 0.06 },
      { at: 0.78, face: FACES.cynicalArmor, snap: 0.07 },
    ],
    u
  );

  return (
    <AbsoluteFill>
      <Stage
        look={G(surrealClockworkDiceChasmLook)}
        quality={q}
        dur={dur}
        focus={3.8}
        cam={{
          from: [-0.64, 1.38, 2.96],
          to: [0.18, 1.56, 2.58],
          lookFrom: [-0.36, 1.34, -2.35],
          lookTo: [0.0, 1.48, -2.65],
          fov: 52,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <SurrealClockworkDiceProbabilityHallSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={MINH_HEAD}
          hair="parted"
          hasGlasses={true}
          face={face}
          pose={loc.moving ? loc.pose : addHeadPop(addTalkGesture(loc.pose, t, 0.20), beatPop(u, 0.46), 0.05)}
          time={t}
          blinkSeed={5210}
        />
      </Stage>
      {u > 0.42 && u < 0.74 ? <SoundRings cx={42} cy={52} count={3} opacity={0.38} /> : null}
    </AbsoluteFill>
  );
};

/** Shot 11 — Morning After Rain: Vacating Café Owner Carrying Last Ceramic Crate (`choreographPath` + Locked `twoHandsBox`) */
const S11: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const ownerLoc = choreographPath(
    [
      { at: 0.0, pos: [-1.42, 0.02, -1.48], pose: POSES.idle },
      { at: 0.56, pos: [0.34, 0.02, -0.86], pose: POSES.idle },
      { at: 0.82, pos: [0.40, 0.02, -0.84], rotY: -0.58, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.twoHandsBox.arms }
  );
  const ownerFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.52, face: FACES.bitterSmile, snap: 0.06 },
      { at: 0.80, face: FACES.quietRegret, snap: 0.07 },
    ],
    u
  );
  const minhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.empatheticListen },
      { at: 0.56, face: FACES.holdingBackTears, snap: 0.07 },
    ],
    u
  );

  return (
    <Stage
      look={G(morningClosingCafeCurbLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.14, 1.44, 2.56], look: [-0.96, 1.16, -1.52], fov: 49 },
          { at: 0.54, pos: [-0.18, 1.42, 2.18], look: [0.16, 1.12, -1.02], fov: 47 },
          { at: 1.0, pos: [0.34, 1.38, 1.90], look: [0.14, 1.10, -0.88], fov: 45 },
        ],
        sway: 0.07,
      }}
    >
      <MorningRainClearedClosingCafeCarrySet time={t} u={u} />
      <OrganicStickman3D
        pos={ownerLoc.pos}
        rotY={ownerLoc.rotY}
        headColor={OWNER_HEAD}
        hair="messy"
        ponytail={true}
        face={ownerFace}
        pose={ownerLoc.pose}
        time={t}
        blinkSeed={5211}
      />
      {/* 100% Locked Hand-Carried Wooden Crate of Ceramic Espresso Cups & Café Ledgers */}
      <CarriedProp state={ownerLoc} localPos={CARRY_UPPER.twoHandsBox.anchor}>
        <Box size={[0.36, 0.22, 0.28]} pos={[0, 0, 0]} color="#8C6D4E" />
        <Box size={[0.37, 0.03, 0.29]} pos={[0, 0.08, 0]} color="#72573D" />
        <Cyl r={0.042} h={0.08} pos={[-0.08, 0.13, -0.04]} color="#EFE9DC" />
        <Cyl r={0.042} h={0.08} pos={[0.06, 0.13, 0.04]} color="#AFC2D2" />
      </CarriedProp>

      {/* Minh standing beside the sidewalk listening quietly with deep empathy */}
      <OrganicStickman3D
        pos={[-0.36, 0.02, -0.52]}
        rotY={1.18}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={minhFace}
        pose={addTalkGesture(POSES.idle, t, 0.16)}
        time={t}
        blinkSeed={5261}
      />
      <WovenScarfAccessory pos={[-0.36, 0.02, -0.52]} rotY={1.18} scarfColor="#566D84" />
    </Stage>
  );
};

/** Shot 12 — Psychology Book-Plate #3: Via Negativa & Map of Fatal Wrecks (`map-of-silent-wrecks`) */
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="TƯ DUY HỆ THỐNG & QUẢN TRỊ RỦI RO"
    title="TẤM BẢN ĐỒ CỦA NHỮNG VẾT THƯƠNG CHÍ MẠNG"
    term="Via Negativa & Structural Redundancy · Abraham Wald"
    definition="Thay vì sao chép nguyên xi những nước đi mạo hiểm của người giàu nhất, người đi đường dài luôn lập bản đồ những vùng tử huyệt từng đánh chìm bao người đi trước — ưu tiên bảo vệ dòng tiền, biên độ dự phòng và kết cấu chịu lực trước khi căng buồm đón gió."
    motif="map-of-silent-wrecks"
    layout="art-left"
    palette="ochre"
  />
);

/** Shot 13 — Surreal Mindscape #4: Multi-Waypoint Ocean Split — 1 Lit Sailboat Above vs 5 Sunken Ship Hulls Beneath */
const S13: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.46, face: FACES.startledRecognition, snap: 0.06 },
      { at: 0.78, face: FACES.quietRegret, snap: 0.07 },
    ],
    u
  );

  return (
    <Stage
      look={G(surrealOceanSunkenHullsLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        waypoints: [
          { at: 0.0, pos: [0.36, 1.48, 2.76], look: [0.46, 0.92, -2.25], fov: 48 },
          { at: 0.50, pos: [0.14, 0.42, 2.62], look: [0.06, -0.32, -2.02], fov: 50 },
          { at: 1.0, pos: [-0.12, -0.36, 2.46], look: [0.02, -0.96, -1.92], fov: 50 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealOceanSurfaceVsSunkenHullsSet time={t} u={u} />
      {/* Minh leaning on the left timber jetty pier (`y = 0.42`) gazing down through clear water at the sunken hulls */}
      <OrganicStickman3D
        pos={[-1.18, 0.42, -0.78]}
        rotY={1.12}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={addTalkGesture(POSES.leanRailing, t, 0.18)}
        time={t}
        blinkSeed={5213}
      />
      <WovenScarfAccessory pos={[-1.18, 0.42, -0.78]} rotY={1.12} rootY={POSES.leanRailing.rootY} scarfColor="#566D84" />
    </Stage>
  );
};

/** Shot 14 — Surreal Mindscape #5: Gallery of Unreturned Frames (`choreographPath` + Locked `rightHandSuitcase`) */
const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [0.0, 0, 0.68], pose: POSES.standHoldSuitcaseRight },
      { at: 0.58, pos: [-0.18, 0, -1.42], pose: POSES.standHoldSuitcaseRight },
      { at: 0.84, pos: [-0.24, 0, -1.48], rotY: -1.16, pose: POSES.standHoldSuitcaseRight },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandSuitcase.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.numbDisconnect },
      { at: 0.52, face: FACES.tenderVulnerability, snap: 0.07 },
      { at: 0.80, face: FACES.quietRegret, snap: 0.07 },
    ],
    u
  );

  return (
    <Stage
      look={G(surrealUnreturnedFramesGalleryLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [0.36, 1.54, 2.88],
        to: [0.22, 1.42, 1.48],
        lookFrom: [0.0, 1.24, -1.85],
        lookTo: [-0.46, 1.16, -1.96],
        fov: 49,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <SurrealGalleryOfSilentUnreturnedFramesSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={5214}
      />
      <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#566D84" />
      <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandSuitcase.anchor}>
        <SuitcaseProp pos={[0, 0, 0]} color="#6E523C" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 15 — Evening `<CommuterTrainCar3D>`: Putting Away the Gilded Playbook & Opening the Grid Reserve Notebook */
const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.46, face: FACES.calm, snap: 0.06 },
      { at: 0.78, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Longitudinal train bench at z=-1.02 with open center aisle (zero table!), pure seated poses!
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitBench },
        { at: 0.44, pose: POSES.sitHoldPhone, snap: 0.12 },
      ],
      u
    ),
    t,
    0.20
  );

  return (
    <Stage
      look={G(eveningTrainNotebookTurnLook)}
      quality={q}
      dur={dur}
      focus={2.8}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.52, 1.46, 2.64], look: [-0.22, 1.12, -0.96], fov: 49 },
          { at: 0.52, pos: [-0.24, 1.40, 2.04], look: [-0.28, 1.08, -1.02], fov: 46 },
          { at: 1.0, pos: [-0.10, 1.36, 1.62], look: [-0.30, 1.06, -1.02], fov: 44 },
        ],
        sway: 0.08,
      }}
    >
      <EveningTrainCarDiscardingHypeBookSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.32, 0.10, -1.02]}
        rotY={0.06}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={addHeadPop(pose, beatPop(u, 0.46), 0.04)}
        time={t}
        blinkSeed={5215}
      />
      <WovenScarfAccessory pos={[-0.32, 0.10, -1.02]} rotY={0.06} rootY={pose.rootY} scarfColor="#566D84" />
    </Stage>
  );
};

/** Shot 16 — Clearing Out the Hype: Carrying Plastic Trophies & Gilded Manuals Away (`choreographPath` + Locked `twoHandsBox`) */
const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.18, 0, -0.96], pose: POSES.idle },
      { at: 0.56, pos: [1.14, 0, -0.84], pose: POSES.idle },
      { at: 0.82, pos: [1.18, 0, -0.82], rotY: -0.46, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.twoHandsBox.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.coldDismissive },
      { at: 0.50, face: FACES.calm, snap: 0.06 },
      { at: 0.80, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );

  return (
    <Stage
      look={G(duskWorkshopClearingHypeLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [-0.74, 1.46, 2.48],
        to: [0.42, 1.42, 2.16],
        lookFrom: [-0.62, 1.14, -1.16],
        lookTo: [0.68, 1.12, -0.98],
        fov: 47,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <StudioClearingHypeBooksCarrySet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={5216}
      />
      {/* 100% Locked Hand-Carried Cardboard Carton Packed With Gilded Hype Manuals & Replica Trophy */}
      <CarriedProp state={loc} localPos={CARRY_UPPER.twoHandsBox.anchor}>
        <Box size={[0.35, 0.22, 0.28]} pos={[0, 0, 0]} color="#B89E7A" />
        <Box size={[0.24, 0.05, 0.18]} pos={[-0.04, 0.12, 0]} rot={[0, 0.12, 0]} color="#C8A252" />
        <Cyl r={0.048} r2={0.025} h={0.10} pos={[0.09, 0.14, 0.02]} rot={[0, 0, -0.28]} color="#E6BE66" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 17 — Late-Night Drafting Bench: Multi-Waypoint Close Craft Study Reinforcing the Engine Core & Wing Root */
const S17: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.48, face: FACES.wistfulNostalgia, snap: 0.06 },
      { at: 0.78, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Workbench at [0, 0, -0.96], w=1.68, d=0.68 (back edge -1.30) -> Minh seated at z=-1.42 (12cm clear!), pure seated poses!
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitRepairPrecision },
        { at: 0.52, pose: POSES.sitStudyDesk, snap: 0.12 },
      ],
      u
    ),
    t,
    0.22
  );

  return (
    <Stage
      look={G(midnightEngineCoreBenchLook)}
      quality={q}
      dur={dur}
      focus={2.5}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.66, 1.46, 1.88], look: [0.02, 0.96, -0.96], fov: 46 },
          { at: 0.52, pos: [-0.18, 1.38, 1.56], look: [0.0, 1.00, -1.04], fov: 44 },
          { at: 1.0, pos: [0.16, 1.34, 1.36], look: [0.0, 1.04, -1.16], fov: 43 },
        ],
        sway: 0.06,
      }}
    >
      <WaldPrincipleEngineReinforcementDeskSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.0, 0.10, -1.42]}
        rotY={0.04}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={5217}
      />
    </Stage>
  );
};

/** Shot 18 — Rainy Midnight `<StreetNoodleCartProp>`: Listening to the Veteran Carpenter Mentor's Survival Margins */
const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const mentorFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmConfession },
      { at: 0.52, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  const minhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.empatheticListen },
      { at: 0.50, face: FACES.softCatharsis, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Noodle folding table at [-0.42, 0.02, -0.74], d=0.64 (back edge -1.06) -> Both seated at z=-1.18 (12cm clear!), pure seated poses!
  const minhPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitTable },
        { at: 0.52, pose: POSES.sitEatNoodles, snap: 0.12 },
      ],
      u
    ),
    t,
    0.20
  );
  const mentorPose = addTalkGesture(POSES.sitTable, t + 1.3, 0.26);

  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyMidnightNoodleMentorLook)}
        quality={q}
        dur={dur}
        focus={3.0}
        cam={{
          from: [-1.04, 1.44, 2.34],
          to: [-0.48, 1.38, 1.88],
          lookFrom: [0.06, 1.12, -1.14],
          lookTo: [-0.36, 1.08, -1.10],
          fov: 46,
          ease: "inout",
          sway: 0.07,
        }}
      >
        <RainyMidnightNoodleStallVeteranMentorSet time={t} u={u} />
        <OrganicStickman3D
          pos={[-0.72, 0.12, -1.18]}
          rotY={0.22}
          headColor={MINH_HEAD}
          hair="parted"
          hasGlasses={true}
          face={minhFace}
          pose={minhPose}
          time={t}
          blinkSeed={5218}
        />
        <WovenScarfAccessory pos={[-0.72, 0.12, -1.18]} rotY={0.22} rootY={minhPose.rootY} scarfColor="#566D84" />
        <OrganicStickman3D
          pos={[-0.10, 0.12, -1.18]}
          rotY={-0.28}
          headColor={MENTOR_HEAD}
          hair="stubble"
          hasGlasses={true}
          face={mentorFace}
          pose={mentorPose}
          time={t}
          blinkSeed={5268}
        />
        {u > 0.20 && u < 0.68 ? (
          <SpeechRibbon3D from={[-0.16, 1.12, -1.08]} to={[-0.64, 1.10, -1.08]} time={t} amp={0.04} />
        ) : null}
      </Stage>
      <RainOverlay count={48} opacity={0.24} />
    </AbsoluteFill>
  );
};

/** Shot 19 — Surreal Mindscape #6: Luminous Engine-Armor Hangar Over Mirror Water — Wald's Quiet Nod Across Time */
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.startledRecognition },
      { at: 0.48, face: FACES.tenderVulnerability, snap: 0.06 },
      { at: 0.78, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const waldFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.48, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  const minhPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.paintStroke },
        { at: 0.50, pose: POSES.idle, snap: 0.12 },
      ],
      u
    ),
    t,
    0.22
  );

  return (
    <Stage
      look={G(surrealLuminousArmorHangarLook)}
      quality={q}
      dur={dur}
      focus={3.7}
      cam={{
        from: [-0.88, 1.48, 2.94],
        to: [0.46, 1.44, 2.52],
        lookFrom: [-0.14, 1.48, -1.78],
        lookTo: [-0.08, 1.42, -1.68],
        fov: 50,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SurrealLuminousEngineArmorHangarSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-1.48, 0.07, -1.56]}
        rotY={0.78}
        headColor={WALD_HEAD}
        hair="stubble"
        hasGlasses={true}
        bowtie={true}
        face={waldFace}
        pose={addTalkGesture(POSES.idle, t + 1.0, 0.14)}
        time={t}
        blinkSeed={5219}
      />
      <OrganicStickman3D
        pos={[0.92, 0.07, -0.96]}
        rotY={-2.36}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={minhFace}
        pose={minhPose}
        time={t}
        blinkSeed={5269}
      />
    </Stage>
  );
};

/** Shot 20 — Blustery Rooftop Terrace Wind-Stress Test: Multi-Waypoint + `choreographPath` + Locked `rightHandMug` */
const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.36, 0, -1.16], pose: POSES.idle },
      { at: 0.54, pos: [-0.32, 0, -0.78], pose: POSES.idle },
      { at: 0.80, pos: [-0.26, 0, -0.76], rotY: 1.98, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandMug.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
      { at: 0.48, face: FACES.calm, snap: 0.06 },
      { at: 0.78, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );

  return (
    <Stage
      look={G(windyTerraceStressTestLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.06, 1.48, 2.58], look: [-0.36, 1.24, -1.32], fov: 49 },
          { at: 0.52, pos: [-0.22, 1.44, 2.18], look: [0.24, 1.20, -1.28], fov: 47 },
          { at: 1.0, pos: [0.24, 1.40, 1.92], look: [0.32, 1.18, -1.24], fov: 46 },
        ],
        sway: 0.09,
      }}
    >
      <WindyWorkshopTerraceStressTestSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={addHeadPop(loc.pose, beatPop(u, 0.48), 0.04)}
        time={t}
        blinkSeed={5220}
      />
      <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#566D84" />
      <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandMug.anchor}>
        <Cyl r={0.052} r2={0.056} h={0.11} pos={[0, 0, 0]} color="#5C768E" />
        <Cyl r={0.055} h={0.015} pos={[0, 0.055, 0]} color="#384452" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 21 — Surreal Mindscape #7: Dawn Harbor of Sturdy Brass-Keeled Skiffs (`choreographPath` + Locked `hugKeepsakeToChest`) */
const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.52, 0.09, -0.56], pose: POSES.idle },
      { at: 0.56, pos: [0.18, 0.09, -0.56], pose: POSES.idle },
      { at: 0.82, pos: [0.24, 0.09, -0.58], rotY: 2.74, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.hugKeepsakeToChest.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.50, face: FACES.softCatharsis, snap: 0.07 },
      { at: 0.80, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );

  return (
    <Stage
      look={G(surrealDawnLanternHarborLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.96, 1.52, 2.74],
        to: [0.34, 1.46, 2.34],
        lookFrom: [-0.46, 1.18, -1.96],
        lookTo: [0.28, 1.16, -2.14],
        fov: 49,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SurrealDawnLanternBoatHarborSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={5221}
      />
      <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#566D84" />
      {/* 100% Locked Hand-Hugged Reinforced Scale Glider Model */}
      <CarriedProp state={loc} localPos={CARRY_UPPER.hugKeepsakeToChest.anchor}>
        <VintageBomberModel3D
          pos={[0, -0.02, 0.02]}
          rotY={0.28}
          scale={0.26}
          showRedHits={false}
          brokenWing={false}
          time={t}
        />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 22 — Sun-Dappled Morning Timber Workshop Opening Its Double Shutters Onto Real Neighborhood Life */
const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([0.0, 0, -2.02], [-0.72, 0, -0.86], u, {
    walkStart: 0.0,
    walkEnd: 0.54,
    stopPose: POSES.wave,
    faceTargetRotY: 2.86,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.50, face: FACES.warmSmile, snap: 0.06 },
      { at: 0.80, face: FACES.happyArc, snap: 0.07 },
    ],
    u
  );

  return (
    <Stage
      look={G(morningWorkshopOpenShuttersLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [-0.88, 1.44, 2.38],
        to: [-0.28, 1.38, 1.98],
        lookFrom: [-0.14, 1.18, -2.18],
        lookTo: [-0.36, 1.14, -1.65],
        fov: 47,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <MorningTimberWorkshopOpenShuttersSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.22)}
        time={t}
        blinkSeed={5222}
      />
    </Stage>
  );
};

/** Shot 23 — Macro Coastal Dawn Window Close-Up: Clear `shine` Eyes Behind Glasses */
const S23: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.quietRegret },
      { at: 0.44, face: FACES.tenderVulnerability, snap: 0.06 },
      { at: 0.76, face: FACES.sereneAcceptance, snap: 0.08 },
    ],
    u
  );
  const pose = addHeadPop(addTalkGesture(POSES.idle, t, 0.20), beatPop(u, 0.44), 0.04);

  return (
    <ZoomCutTransition dur={dur} zoomOutStart={0} zoomInEnd={10} maxScale={1.14} flashColor="rgba(244,232,210,0.62)">
      <Stage
        look={G(macroCoastalDawnClarityLook)}
        quality={q}
        dur={dur}
        focus={1.55}
        cam={{
          from: [0.24, 1.34, 0.86],
          to: [0.12, 1.32, 0.68],
          lookFrom: [-0.04, 1.24, -0.68],
          lookTo: [-0.02, 1.25, -0.68],
          fov: 40,
          ease: "inout",
          sway: 0.05,
        }}
      >
        <MacroCoastalDawnClarityCloseUpSet time={t} u={u} />
        <OrganicStickman3D
          pos={[0.0, 0, -0.68]}
          rotY={0.14}
          headColor={MINH_HEAD}
          hair="parted"
          hasGlasses={true}
          face={face}
          pose={pose}
          time={t}
          blinkSeed={5223}
        />
      </Stage>
    </ZoomCutTransition>
  );
};

/** Shot 24 — Multi-Waypoint Grand Coastal Cliff Workshop Launch Finale: Reinforced Craft Climbing Steadily Into Real Wind */
const S24: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.74, 0.04, -0.28], [0.06, 0.04, -1.24], u, {
    walkStart: 0.0,
    walkEnd: 0.56,
    stopPose: POSES.idle,
    faceTargetRotY: 2.72,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.46, face: FACES.warmSmile, snap: 0.06 },
      { at: 0.78, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );

  return (
    <ZoomCutTransition dur={dur} zoomOutStart={10} zoomInEnd={0} maxScale={1.12} flashColor="rgba(244,232,210,0.56)">
      <Stage
        look={G(coastalCliffDawnFinaleLook)}
        quality={q}
        dur={dur}
        focus={4.5}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-0.46, 1.54, 2.72], look: [-0.14, 1.32, -1.46], fov: 48 },
            { at: 0.48, pos: [0.24, 2.32, 4.22], look: [0.36, 1.72, -2.35], fov: 50 },
            { at: 1.0, pos: [0.82, 3.58, 5.96], look: [0.68, 2.18, -3.45], fov: 52 },
          ],
          sway: 0.08,
        }}
      >
        <CoastalCliffDawnGliderLaunchFinaleSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={MINH_HEAD}
          hair="parted"
          hasGlasses={true}
          face={face}
          pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.18)}
          time={t}
          blinkSeed={5224}
        />
        <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#566D84" />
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
  0.64, 0.58, 0.72, 0.58, 0.58, 0.56,
  0.58, 0.74, 0.72, 0.58, 0.58, 0.72,
  0.62, 0.58, 0.58, 0.56, 0.58, 0.56,
  0.60, 0.58, 0.58, 0.62, 0.62, 0.62,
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

export const Episode52: React.FC<Episode52Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans52(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep52/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence52: React.FC<Episode52Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans52(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.58))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};

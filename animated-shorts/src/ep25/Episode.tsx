// EP25 — "Làm sao để kiên trì trong những ngày nỗ lực mà chẳng có bất kỳ phản hồi nào?"
// Engine v2.6: every Stage wrapped in withGloom ("u ám hơn một chút"), zero indoor potted plants, 8 natural crowd scenes.
import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Stage, type Look, type RenderQuality } from "../engine/Stage";
import { Box } from "../engine/kit";
import { OnTwos, steppedTime } from "../engine/ling/OnTwos";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES, sampleFaceTimeline } from "../engine/ling/faceRig";
import { POSES, walkPose, addTalkGesture } from "../engine/ling/poseRig";
import {
  LingSubtitle,
  Letterbox,
  RainOverlay,
  SoundRings,
  WhiteFlash,
  WatercolorPaper,
  SplitEditorialCard,
  MinimalSilhouetteCard,
  PiPEditorialFrame,
  GhostWatermarkTitle,
  ZoomCutTransition,
} from "../engine/ling/fx2d";
import { withGloom, melancholyAlleyLook } from "../engine/ling/moods";
import {
  nightMarketLook, zeroViewsLook, concourseLook, theaterLook, marathonLook,
  NightMarketStallSet, ZeroViewsDeskSet, StationConcourseCrowdSet, EmptyTheaterRehearsalSet, MarathonCrowdRoadSet,
} from "./setsAct1";
import {
  quarryLook, rootsLook, ceremonyLook, feedWallLook,
  StonecutterQuarrySet, UndergroundRootsCrossSectionSet, AwardCeremonyAudienceSet, GiantFeedWallSet,
} from "./setsAct2";
import {
  lighthouseLook, bakeryLook, bambooLook, umbrellaLook, mountainLook, jarDeskLook,
  LighthouseLampRoomSet, NightBakerySet, BambooGroveDawnSet, UmbrellaSeaTopDownSet, CloudMountainTrailSet, ProgressJarDeskSet,
} from "./setsAct3";
import {
  workshopLook, openMicLook, dawnTramLook, windowsCraneLook,
  WorkshopBokehMacroSet, OpenMicCafeSmallCrowdSet, DawnCommuterTramStreetSet, ThousandWindowsRooftopSet,
} from "./setsAct4";
import { shotSpans25 } from "./spans";

export interface Episode25Props {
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

const SHOT_SUBS: Array<Array<{ at: number; text: string }>> = [
  [{ at: 0, text: "Có những giai đoạn bạn làm việc chăm chỉ hơn bao giờ hết" }, { at: 0.5, text: "nhưng thế giới vẫn trôi qua như chưa từng nhìn thấy bạn." }],
  [{ at: 0, text: "Bạn đăng một tác phẩm đã thức trắng ba đêm để hoàn thành." }, { at: 0.45, text: "Một giờ sau: không một lượt thích, không một bình luận. Chỉ có con số 0." }],
  [{ at: 0, text: "Điều khiến người ta bỏ cuộc nhiều nhất, đôi khi không phải thất bại." }, { at: 0.62, text: "Mà là sự im lặng." }],
  [{ at: 0, text: "Thất bại ít ra còn cho bạn biết mình sai ở đâu." }, { at: 0.42, text: "Còn im lặng giống như gọi tên mình giữa sân ga đông nghịt — không ai quay lại." }],
  [{ at: 0, text: "Não bộ con người được thiết kế để cần phản hồi." }, { at: 0.42, text: "Mỗi lời khen là một liều dopamine nhỏ: “Tiếp tục đi, con đường này đúng rồi.”" }],
  [{ at: 0, text: "Khi phản hồi biến mất, ta bắt đầu nghi ngờ tất cả." }, { at: 0.45, text: "Người khác cán đích giữa tiếng reo hò — còn mình vẫn chạy cuối đoàn." }],
  [{ at: 0, text: "Người thợ đá gõ búa vào tảng đá một trăm lần" }, { at: 0.55, text: "không có lấy một vết nứt. Và ông vẫn gõ tiếp." }],
  [{ at: 0, text: "Mọi sự phát triển thật sự đều bắt đầu ở nơi không ai nhìn thấy." }, { at: 0.5, text: "Hạt giống đâm rễ hàng tháng trời trước khi kịp nhú một chiếc lá." }],
  [{ at: 0, text: "Những ngày không có phản hồi không phải là những ngày vô ích." }, { at: 0.6, text: "Đó là những ngày rễ đang lớn." }],
  [{ at: 0, text: "Ta luôn thấy khoảnh khắc người khác bước lên sân khấu nhận hoa" }, { at: 0.5, text: "mà không thấy những năm họ tập luyện trong căn phòng trống." }],
  [{ at: 0, text: "Mạng xã hội cho ta xem kết quả, nhưng giấu đi toàn bộ quá trình." }, { at: 0.5, text: "Và ta đem quá trình chật vật của mình so với kết quả hoàn hảo của họ." }],
  [{ at: 0, text: "Bạn không thất bại." }, { at: 0.4, text: "Bạn chỉ đang ở giai đoạn vô hình." }],
  [{ at: 0, text: "Người gác hải đăng thắp đèn mỗi đêm, dù những con tàu chẳng biết tên ông." }, { at: 0.55, text: "Ánh sáng vẫn có giá trị, kể cả khi không ai nói lời cảm ơn." }],
  [{ at: 0, text: "Muốn kiên trì mà không cần ai vỗ tay, hãy chuyển điểm tựa:" }, { at: 0.5, text: "từ kết quả bên ngoài sang chính quá trình bạn làm mỗi ngày." }],
  [{ at: 0, text: "Có loài tre mất nhiều năm chỉ để phát triển bộ rễ dưới lòng đất." }, { at: 0.5, text: "Rồi một ngày, nó vươn cao hàng chục mét chỉ trong vài tuần." }],
  [{ at: 0, text: "Đừng đo bản thân bằng số người đang đi cùng chiều với mình." }, { at: 0.5, text: "Có những con đường lúc đầu chỉ có một chiếc ô đi ngược dòng người." }],
  [{ at: 0, text: "Khi đỉnh núi bị mây che khuất, hãy nhìn xuống bước chân kế tiếp." }, { at: 0.55, text: "Không cần thấy đích — chỉ cần thấy bước tiếp theo." }],
  [{ at: 0, text: "Hãy tự tạo phản hồi cho chính mình: mỗi việc nhỏ xong, thả một viên bi vào lọ." }, { at: 0.55, text: "Bạn sẽ thấy mình tiến bộ, ngay cả khi thế giới chưa thấy." }],
  [{ at: 0, text: "Và hãy nhớ lý do ban đầu khiến bạn bắt đầu." }, { at: 0.45, text: "Không phải vì tiếng vỗ tay, mà vì có điều gì đó trong bạn muốn được làm ra." }],
  [{ at: 0, text: "Rồi một ngày rất bình thường, sẽ có một người dừng lại lắng nghe." }, { at: 0.5, text: "“Cảm ơn bạn đã làm điều này.” Chừng đó đủ ấm lòng cả quãng đường dài." }],
  [{ at: 0, text: "Bạn sẽ nhận ra mình đã khác — kiên nhẫn hơn, vững vàng hơn" }, { at: 0.5, text: "bước giữa đám đông mà không cần ai xác nhận rằng mình đang đúng." }],
  [{ at: 0, text: "Tảng đá ở nhát búa thứ 101 cuối cùng cũng vỡ." }, { at: 0.45, text: "Không phải nhờ nhát cuối, mà nhờ tất cả những nhát búa không ai nhìn thấy." }],
  [{ at: 0, text: "Đêm nay, sau hàng nghìn ô cửa còn sáng đèn, cũng có người lặng lẽ cố gắng như bạn." }, { at: 0.55, text: "Bạn chưa bao giờ thật sự một mình trên con đường này." }],
  [{ at: 0, text: "Nếu hôm nay vẫn chưa ai hồi đáp, hãy cứ tiếp tục gõ búa." }, { at: 0.5, text: "Im lặng không có nghĩa là bạn sai — chỉ là rễ của bạn đang lớn." }],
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
  const face = sampleFaceTimeline([{ at: 0, face: { ...FACES.calm, lookX: -0.45 } }, { at: 0.55, face: { ...FACES.sad, lookY: 0.25 }, snap: 0.09 }], u);
  return (
    <Stage look={G(nightMarketLook)} quality={q} dur={dur} focus={4.2} cam={{ from: [0.2, 1.75, 5.6], to: [0.7, 1.6, 4.9], lookFrom: [1.4, 1.2, -1.5], fov: 47, sway: 0.14 }}>
      <NightMarketStallSet time={t} />
      <OrganicStickman3D pos={[2.35, 0, 0.45]} rotY={-0.2} face={face} pose={POSES.slumpTired} time={t} headColor="#ECE6DC" blinkSeed={1} />
    </Stage>
  );
};

const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline([{ at: 0, face: { ...FACES.calm, lookX: 0.5, lookY: -0.1 } }, { at: 0.5, face: { ...FACES.deadpan, gloom: 0.7 }, snap: 0.08 }], u);
  return (
    <Stage look={G(zeroViewsLook)} quality={q} dur={dur} focus={3.0} cam={{ from: [0.55, 1.55, 3.05], to: [0.35, 1.48, 2.7], lookFrom: [-0.05, 1.2, -0.8], fov: 46, sway: 0.12 }}>
      <ZeroViewsDeskSet time={t} />
      <OrganicStickman3D pos={[-0.48, 0.10, -1.26]} rotY={0.24} face={face} pose={POSES.sitSlumpHandsDown} time={t} headColor="#ECE6DC" blinkSeed={2} />
    </Stage>
  );
};

const S03: ShotFC = () => (
  <MinimalSilhouetteCard variant="left-bold" silhouette="doorway" title="IM LẶNG" whisper="Không phải thất bại — mà là không một ai hồi đáp" bgBase="#6A7684" bgDark="#3E4A58" bgLight="#94A0AC" revealAt={4} />
);

const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline([{ at: 0, face: { ...FACES.anxious, lookX: -0.5 } }, { at: 0.45, face: { ...FACES.anxious, lookX: 0.5 }, snap: 0.07 }, { at: 0.75, face: { ...FACES.sad, lookY: 0.3 }, snap: 0.08 }], u);
  return (
    <Stage look={G(concourseLook)} quality={q} dur={dur} focus={4.6} cam={{ from: [0, 1.8, 4.6], to: [0, 1.7, 4.0], lookFrom: [0, 1.7, -6], fov: 50, sway: 0.14 }}>
      <StationConcourseCrowdSet time={t} />
      <OrganicStickman3D pos={[0, 0, -0.6]} rotY={0} face={face} pose={POSES.idle} time={t} headColor="#F2ECE2" blinkSeed={4} />
    </Stage>
  );
};

const S05: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <PiPEditorialFrame tag="Tâm lý học hành vi" title="Cơn đói phản hồi" sub="Não bộ cần tín hiệu “đúng rồi” để tiếp tục. Khi tín hiệu biến mất, ý chí cạn dần." shrinkAt={Math.round(dur * 0.22)}>
      <Stage look={G(theaterLook)} quality={q} dur={dur} focus={7.6} cam={{ from: [0, 2.6, 6.4], to: [0, 2.3, 5.6], lookFrom: [0, 1.5, -4.4], fov: 48, sway: 0.12 }}>
        <EmptyTheaterRehearsalSet time={t} />
        <OrganicStickman3D pos={[0, 0.7, -4.4]} rotY={0} face={{ ...FACES.calm, lookY: -0.2 }} pose={addTalkGesture(POSES.standElbowsOut, t, 0.8)} time={t} headColor="#F2ECE2" blinkSeed={5} />
      </Stage>
    </PiPEditorialFrame>
  );
};

const S06: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage look={G(marathonLook)} quality={q} dur={dur} focus={3.4} cam={{ from: [1.1, 1.45, 4.6], to: [0.7, 1.4, 4.1], lookFrom: [0, 1.4, -10], fov: 48, sway: 0.2 }}>
      <MarathonCrowdRoadSet time={t} />
      <OrganicStickman3D pos={[0, 0, 1.2]} rotY={0} face={{ ...FACES.awkwardSweat, sweat: 1 }} pose={walkPose(t * 1.9)} time={t} headColor="#F2ECE2" blinkSeed={6} />
    </Stage>
  );
};

// ============================== ACT II ==============================
const S07: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  const strike = Math.floor(t * 2.2) % 2 === 0;
  return (
    <AbsoluteFill>
      <Stage look={G(quarryLook)} quality={q} dur={dur} focus={3.8} cam={{ from: [-0.8, 1.7, 4.4], to: [-0.4, 1.55, 3.8], lookFrom: [-0.2, 1.1, -2.2], fov: 46, sway: 0.12 }}>
        <StonecutterQuarrySet time={t} />
        <OrganicStickman3D pos={[-1.45, 0, -1.6]} rotY={0.95} face={{ ...FACES.deadpan, sweat: 0.6, browAngle: 0.2 }} pose={strike ? POSES.hammerRepairUp : POSES.hammerRepairDown} time={t} headColor="#F0EAE0" blinkSeed={7} />
      </Stage>
      <Letterbox amount={0.15} topText="Nhát thứ 100 — vẫn chưa một vết nứt" />
    </AbsoluteFill>
  );
};

const S08: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage look={G(rootsLook)} quality={q} dur={dur} focus={6} cam={{ from: [0, 1.2, 6.4], to: [0, 0.9, 5.6], lookFrom: [0, 0.6, -0.6], fov: 46, sway: 0.1 }}>
      <UndergroundRootsCrossSectionSet time={t} />
      <OrganicStickman3D pos={[-1.1, 2.12, -0.55]} rotY={0.5} scale={0.5} face={{ ...FACES.sad, lookX: 0.4 }} pose={POSES.squatDown} time={t} headColor="#ECE6DC" blinkSeed={8} />
    </Stage>
  );
};

const S09: ShotFC = () => (
  <MinimalSilhouetteCard variant="vertical-right" silhouette="bench" title="BÉN RỄ" whisper="Những ngày im lặng — là những ngày rễ đang lớn" bgBase="#5E6A64" bgDark="#36423E" bgLight="#8A9690" revealAt={4} />
);

const S10: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage look={G(ceremonyLook)} quality={q} dur={dur} focus={2.6} cam={{ from: [4.9, 2.9, 3.6], to: [4.6, 2.8, 3.3], lookFrom: [0.6, 1.4, -6], fov: 46, sway: 0.1 }}>
      <AwardCeremonyAudienceSet time={t} />
      <OrganicStickman3D pos={[3.5, 0.54, 0.85]} rotY={Math.PI} isBack pose={POSES.sitSlumpHandsDown} time={t} headColor="#D8D2C8" />
    </Stage>
  );
};

const S11: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage look={G(feedWallLook)} quality={q} dur={dur} focus={3.6} cam={{ from: [0, 1.05, 5.2], to: [0, 0.95, 4.6], lookFrom: [0, 2.6, -5], fov: 54, sway: 0.12 }}>
      <GiantFeedWallSet time={t} />
      <OrganicStickman3D pos={[0, 0, 1.3]} rotY={0} face={{ ...FACES.sad, lookY: -0.55, gloom: 0.6 }} pose={POSES.slumpTired} time={t} headColor="#E8E2D8" blinkSeed={11} />
    </Stage>
  );
};

const S12: ShotFC = () => (
  <MinimalSilhouetteCard variant="crimson-stamps" silhouette="fedora" title="VÔ HÌNH" stamps={["VÔ", "HÌNH"]} whisper="Bạn không thất bại — bạn chỉ đang ở giai đoạn chưa ai nhìn thấy" bgBase="#A43A2C" bgDark="#6E2016" bgLight="#C25444" revealAt={4} />
);

// ============================== ACT III ==============================
const S13: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <AbsoluteFill>
      <Stage look={G(lighthouseLook)} quality={q} dur={dur} focus={3.8} cam={{ from: [3.9, 1.9, 3.4], to: [3.4, 1.8, 2.9], lookFrom: [0.3, 1.3, -2.5], fov: 48, sway: 0.14 }}>
        <LighthouseLampRoomSet time={t} />
        <OrganicStickman3D pos={[2.0, 0, 0.6]} rotY={0.9} face={{ ...FACES.calm, lookX: -0.4 }} pose={POSES.leanRailing} time={t} headColor="#ECE6DC" blinkSeed={13} />
      </Stage>
      <RainOverlay count={30} opacity={0.14} />
    </AbsoluteFill>
  );
};

const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline([{ at: 0, face: { ...FACES.deadpan, lookY: 0.4 } }, { at: 0.5, face: { ...FACES.gentleClosed, mouthSmile: 0.3 }, snap: 0.1 }], u);
  return (
    <Stage look={G(bakeryLook)} quality={q} dur={dur} focus={2.4} cam={{ from: [0.55, 1.62, 2.55], to: [0.3, 1.55, 2.15], lookFrom: [0, 1.15, -0.6], fov: 46, sway: 0.12 }}>
      <NightBakerySet time={t} />
      <OrganicStickman3D pos={[0, 0, -0.96]} rotY={0} face={face} pose={addTalkGesture(POSES.standElbowsOut, t, 0.9)} time={t} headColor="#F0EAE0" blinkSeed={14} />
    </Stage>
  );
};

const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const grow = interpolate(u, [0.25, 0.75], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <PiPEditorialFrame vertical title="Tích lũy → Bước nhảy" sub="Thay đổi không đến từng chút một — nó bùng lên khi rễ đã đủ sâu" shrinkAt={Math.round(dur * 0.22)}>
      <Stage look={G(bambooLook)} quality={q} dur={dur} focus={3.6} cam={{ from: [-0.9, 1.4, 4.0], to: [-0.7, 1.6, 3.6], lookFrom: [0.0, 1.3, -1], lookTo: [0.1, 2.1, -1], fov: 52, sway: 0.12 }}>
        <BambooGroveDawnSet time={t} growU={grow} />
        <OrganicStickman3D pos={[-0.7, 0, 0.1]} rotY={0.5} face={{ ...FACES.shocked, eyeOpen: 0.95, mouthOpen: 0.15, lookY: -0.6 }} pose={POSES.idle} time={t} headColor="#F0EAE0" blinkSeed={15} />
      </Stage>
    </PiPEditorialFrame>
  );
};

const S16: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <AbsoluteFill>
      <Stage look={G(umbrellaLook)} quality={q} dur={dur} focus={9.6} cam={{ from: [0, 10.4, 1.2], to: [0, 9.6, 0.9], lookFrom: [0, 0, 0], fov: 50, sway: 0.06 }}>
        <UmbrellaSeaTopDownSet time={t} />
      </Stage>
      <RainOverlay count={70} opacity={0.24} />
    </AbsoluteFill>
  );
};

const S17: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const step = interpolate(u, [0, 1], [1.4, 2.6]);
  return (
    <AbsoluteFill>
      <Stage look={G(mountainLook)} quality={q} dur={dur} focus={3.8} cam={{ from: [0.9, 1.5, 3.4], to: [0.7, 1.9, 2.6], lookFrom: [0.5, 1.6, -5], fov: 48, sway: 0.12 }}>
        <CloudMountainTrailSet time={t} />
        <OrganicStickman3D pos={[Math.sin(step * 0.9) * 0.8, step * 0.32 + 0.17, -step]} rotY={Math.PI} isBack pose={walkPose(t * 0.9)} time={t} headColor="#ECE6DC" />
      </Stage>
      <Letterbox amount={0.15} topText="Không cần thấy đích — chỉ cần thấy bước tiếp theo" />
    </AbsoluteFill>
  );
};

const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const fill = 0.32 + u * 0.4;
  const dropY = 1.9 - ((u * 3) % 1) * 0.9;
  return (
    <Stage look={G(jarDeskLook)} quality={q} dur={dur} focus={2.3} cam={{ from: [0.55, 1.5, 2.2], to: [0.3, 1.42, 1.85], lookFrom: [0, 1.15, -0.8], fov: 46, sway: 0.12 }}>
      <ProgressJarDeskSet time={t} fill={fill} />
      <mesh position={[0.2, dropY, -0.55]}>
        <sphereGeometry args={[0.045, 10, 8]} />
        <meshStandardMaterial color="#B88A4E" roughness={0.35} />
      </mesh>
      <OrganicStickman3D pos={[-0.55, 0.10, -1.12]} rotY={0.2} face={{ ...FACES.calm, lookX: 0.55, lookY: 0.2, mouthSmile: 0.2 }} pose={POSES.sitStudyDesk} time={t} headColor="#E8E2D8" blinkSeed={18} />
    </Stage>
  );
};

// ============================== ACT IV ==============================
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline([{ at: 0, face: { ...FACES.gentleClosed, mouthSmile: 0.1 } }, { at: 0.45, face: { ...FACES.calm, shine: 0.7, mouthSmile: 0.3 }, snap: 0.12 }], u);
  return (
    <Stage look={G(workshopLook)} quality={q} dur={dur} focus={1.42} cam={{ from: [0.06, 1.38, 1.5], to: [0, 1.38, 1.32], lookFrom: [0, 1.34, 0], fov: 44, sway: 0.1 }}>
      <WorkshopBokehMacroSet time={t} />
      <OrganicStickman3D pos={[0, 0, 0]} rotY={0} face={face} pose={POSES.idle} time={t} headColor="#F2ECE2" blinkSeed={19} />
    </Stage>
  );
};

const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline([{ at: 0, face: { ...FACES.gentleClosed } }, { at: 0.5, face: { ...FACES.warmSmile, shine: 0.6, blush: 0.25 }, snap: 0.1 }], u);
  return (
    <Stage look={G(openMicLook)} quality={q} dur={dur} focus={4.6} cam={{ from: [1.0, 2.45, 3.9], to: [0.8, 2.35, 3.5], lookFrom: [0, 1.1, -2.8], fov: 46, sway: 0.12 }}>
      <OpenMicCafeSmallCrowdSet time={t} />
      <OrganicStickman3D pos={[0, 0.35, -3.0]} rotY={0.25} face={face} pose={POSES.sitBench} time={t} headColor="#F2ECE2" blinkSeed={20} />
      <Box size={[0.5, 0.18, 0.08]} pos={[0.1, 1.02, -2.72]} rot={[0, 0.25, 0.5]} color="#8A5E3C" />
    </Stage>
  );
};

const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const z = interpolate(u, [0, 1], [-6.5, -1.4]);
  return (
    <Stage look={G(dawnTramLook)} quality={q} dur={dur} focus={4.4} cam={{ from: [1.9, 1.5, 3.2], to: [2.2, 1.48, 2.8], lookFrom: [3.4, 1.25, -5], fov: 47, sway: 0.14 }}>
      <DawnCommuterTramStreetSet time={t} />
      <OrganicStickman3D pos={[3.5, 0.12, z]} rotY={-0.15} face={FACES.warmSmile} pose={walkPose(t * 1.15)} time={t} headColor="#F4EFE6" blinkSeed={21} />
    </Stage>
  );
};

const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const crackU = interpolate(u, [0.28, 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const face = sampleFaceTimeline([{ at: 0, face: { ...FACES.deadpan, sweat: 0.5 } }, { at: 0.32, face: { ...FACES.shocked }, snap: 0.06 }, { at: 0.62, face: { ...FACES.warmSmile, shine: 0.8, tears: 0.3 }, snap: 0.1 }], u);
  const pose = u < 0.3 ? (Math.floor(t * 2.4) % 2 === 0 ? POSES.hammerRepairUp : POSES.hammerRepairDown) : u < 0.6 ? POSES.idle : POSES.fistsUp;
  return (
    <AbsoluteFill>
      <Stage look={G(quarryLook)} quality={q} dur={dur} focus={3.2} cam={{ from: [-0.3, 1.55, 3.7], to: [-0.1, 1.45, 3.2], lookFrom: [-0.3, 1.1, -2.0], fov: 46, sway: 0.12 }}>
        <StonecutterQuarrySet time={t} cracked crackU={crackU} />
        <OrganicStickman3D pos={[-1.45, 0, -1.6]} rotY={0.95} face={face} pose={pose} time={t} headColor="#F2ECE2" blinkSeed={22} />
      </Stage>
      <WhiteFlash at={Math.round(dur * 0.3)} dur={10} peak={0.55} color="#FFF0D0" />
      {u > 0.3 && u < 0.6 ? <SoundRings cx={700} cy={380} count={3} maxR={300} speed={1.4} opacity={0.45} /> : null}
    </AbsoluteFill>
  );
};

const S23: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <AbsoluteFill>
      <Stage
        look={G(windowsCraneLook)}
        quality={q}
        dur={dur}
        focus={14}
        cam={{ from: [0.4, 1.5, -1.6], to: [0.6, 4.6, 3.8], lookFrom: [0.3, 1.4, -10], lookTo: [0, 1.6, -16], fov: 48, fovTo: 54, ease: "inout", sway: 0.06 }}
      >
        <ThousandWindowsRooftopSet time={t} />
        <OrganicStickman3D pos={[0.3, 0.45, -3.22]} rotY={Math.PI} isBack pose={POSES.sitBench} time={t} headColor="#E8E2D8" />
      </Stage>
      <SplitEditorialCard side="left" tag="Sau mỗi ô cửa sáng đèn" title="BẠN KHÔNG MỘT MÌNH" sub="Có rất nhiều người đang lặng lẽ cố gắng — như bạn." revealAt={Math.round(dur * 0.5)} widthPct={44} />
    </AbsoluteFill>
  );
};

const S24: ShotFC = ({ dur }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [6, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ease = 1 - Math.pow(1 - p, 3);
  const serif = "'Times New Roman','Noto Serif',Georgia,'Songti SC',serif";
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={10} zoomInEnd={0} maxScale={1.16} flashColor="rgba(230,222,206,0.8)">
      <AbsoluteFill>
        <WatercolorPaper base="#4E5A58" dark="#2E3836" light="#6E7C78" seed={251} />
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingBottom: 60, opacity: ease, transform: `translateY(${(1 - ease) * 16}px)`, textAlign: "center" }}>
          <div style={{ fontFamily: serif, fontSize: 19, color: "rgba(236,230,218,0.8)", letterSpacing: 3, marginBottom: 14 }}>Sự im lặng không có nghĩa là bạn đang đi sai</div>
          <div style={{ fontFamily: serif, fontSize: 48, fontWeight: 900, color: "#EEE8DC", letterSpacing: 3, lineHeight: 1.2 }}>CỨ GÕ TIẾP — RỄ ĐANG LỚN</div>
        </div>
      </AbsoluteFill>
    </ZoomCutTransition>
  );
};

const SHOTS: ShotFC[] = [S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24];
const STILL_U = [0.6, 0.6, 0.7, 0.55, 0.72, 0.55, 0.55, 0.55, 0.7, 0.55, 0.55, 0.65, 0.55, 0.62, 0.72, 0.55, 0.6, 0.6, 0.6, 0.62, 0.55, 0.52, 0.8, 0.62];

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
      {captions && sub ? <LingSubtitle text={sub} bottom={idx === 6 ? 12 : 28} /> : null}
    </AbsoluteFill>
  );
};

export const Episode25: React.FC<Episode25Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans25(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep25/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence25: React.FC<Episode25Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans25(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.55))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};

export const _ep25Alley = melancholyAlleyLook;

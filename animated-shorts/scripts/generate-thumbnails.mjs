#!/usr/bin/env node
/**
 * OmniVideo YouTube Thumbnail Style Engine (10 Named Reusable Styles: S01–S10)
 * Renders crisp 1280x720 16:9 YouTube thumbnails from real episode 3D stills
 * using Remotion's bundled Chrome for Testing (zero extra packages, zero API quota).
 *
 * Usage:
 *   node animated-shorts/scripts/generate-thumbnails.mjs ep49
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const shortsRoot = path.resolve(__dirname, "..");

function findChromeBinary() {
  const candidates = [
    path.join(
      shortsRoot,
      "node_modules/.remotion/chrome-for-testing/mac-arm64/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing",
    ),
    path.join(
      shortsRoot,
      "node_modules/.remotion/chrome-for-testing/mac-x64/chrome-mac-x64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing",
    ),
    path.join(
      shortsRoot,
      "node_modules/.remotion/chrome-for-testing/linux64/chrome-linux64/chrome",
    ),
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error("Could not find Chrome for Testing binary in animated-shorts/node_modules/.remotion");
}

function readStillDataUri(epDir, shotNum) {
  const padded = String(shotNum).padStart(2, "0");
  const candidates = [
    path.join(epDir, "stills", `s${padded}.png`),
    path.join(epDir, "stills", `element-${String(shotNum - 1).padStart(2, "0")}.png`),
    path.join(epDir, "stills", "s01.png"),
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) {
      const b64 = fs.readFileSync(p).toString("base64");
      return `data:image/png;base64,${b64}`;
    }
  }
  throw new Error(`No still image found for shot ${shotNum} in ${epDir}/stills`);
}

export const THUMBNAIL_STYLES = [
  {
    styleId: "S01",
    fileName: "S01_bilibili_noir.png",
    styleName: "S01 · Bilibili Noir Cinema",
    vibe: "Tối điện ảnh · Điểm nhấn hổ phách (Chuẩn Ling)",
    styleSpec:
      "Nền cảnh 3D tối lạnh phủ vignette sâu bên trái, tiêu đề tiếng Việt đậm trắng + hổ phách bên trái, nhãn EP nhỏ góc trên, cắt sạch phụ đề đáy.",
    headline: "BẬN RỘN\nGIẢ TẠO",
    subline: "SÂN KHẤU CỦA SỰ KIỆT SỨC",
    badge: "TÂM LÝ HỌC · 21:15",
    shot: 4,
    renderHtml: (img, _img2, meta) => `
      <div class="canvas s01">
        <img class="bg" src="${img}" style="object-position: 62% 10%; transform: scale(1.26);" />
        <div class="grad"></div>
        <div class="content">
          <div class="badge"><span class="dot"></span>${meta.badge}</div>
          <h1 class="title"><span>BẬN RỘN</span><span class="accent">GIẢ TẠO</span></h1>
          <div class="rule"></div>
          <p class="sub">${meta.subline}</p>
        </div>
        <div class="ep-tag">${meta.epUpper}</div>
      </div>`,
    css: `
      .s01 { position: relative; width: 1280px; height: 720px; overflow: hidden; background: #090b10; }
      .s01 .bg { width: 100%; height: 100%; object-fit: cover; filter: contrast(1.14) saturate(1.08) brightness(0.92); }
      .s01 .grad { position: absolute; inset: 0; background: linear-gradient(96deg, rgba(6,8,14,0.95) 0%, rgba(8,11,18,0.84) 38%, rgba(8,11,18,0.18) 68%, rgba(6,8,14,0.45) 100%); }
      .s01 .content { position: absolute; left: 68px; top: 118px; width: 580px; display: flex; flex-direction: column; gap: 22px; }
      .s01 .badge { display: inline-flex; align-items: center; gap: 10px; align-self: flex-start; padding: 8px 18px; border: 1.5px solid rgba(245,158,11,0.55); background: rgba(15,19,28,0.75); color: #fbbf24; font-size: 20px; font-weight: 800; letter-spacing: 2.5px; }
      .s01 .dot { width: 10px; height: 10px; border-radius: 50%; background: #ef4444; box-shadow: 0 0 12px #ef4444; }
      .s01 .title { margin: 0; display: flex; flex-direction: column; font-size: 112px; font-weight: 900; line-height: 1.0; letter-spacing: -2px; color: #f8fafc; text-shadow: 0 10px 32px rgba(0,0,0,0.85); }
      .s01 .title .accent { color: #f59e0b; }
      .s01 .rule { width: 110px; height: 6px; background: #f59e0b; }
      .s01 .sub { margin: 0; font-size: 28px; font-weight: 700; letter-spacing: 2px; color: #cbd5e1; }
      .s01 .ep-tag { position: absolute; right: 42px; top: 34px; padding: 8px 18px; background: rgba(0,0,0,0.68); border: 1px solid rgba(255,255,255,0.22); color: #f8fafc; font-size: 22px; font-weight: 800; letter-spacing: 2px; }
    `,
  },
  {
    styleId: "S02",
    fileName: "S02_viral_yellow_ctr.png",
    styleName: "S02 · Viral Yellow-Black CTR",
    vibe: "Tương phản cực mạnh · Chữ vàng viền đen bắt mắt YouTube",
    styleSpec:
      "Chữ khổng lồ vàng rực + trắng có viền đen dày dễ đọc trên màn hình điện thoại, nền cảnh đêm ánh xanh nổi bật bên phải, tem đỏ gây tò mò.",
    headline: "00:45\nVẪN GỬI MAIL?",
    subline: "BỆNH BẬN RỘN TRÌNH DIỄN",
    badge: "SỰ THẬT TÂM LÝ",
    shot: 14,
    renderHtml: (img, _img2, meta) => `
      <div class="canvas s02">
        <img class="bg" src="${img}" style="object-position: 66% 12%; transform: scale(1.26);" />
        <div class="grad"></div>
        <div class="content">
          <div class="pill">${meta.badge}</div>
          <h1 class="title"><span class="y">00:45</span><span class="w">VẪN GỬI</span><span class="y">MAIL GIẢ?</span></h1>
          <div class="sub">${meta.subline}</div>
        </div>
      </div>`,
    css: `
      .s02 { position: relative; width: 1280px; height: 720px; overflow: hidden; background: #050810; }
      .s02 .bg { width: 100%; height: 100%; object-fit: cover; filter: contrast(1.22) saturate(1.25); }
      .s02 .grad { position: absolute; inset: 0; background: linear-gradient(92deg, rgba(4,7,14,0.96) 0%, rgba(4,7,14,0.88) 42%, rgba(4,7,14,0.12) 72%, rgba(4,7,14,0.3) 100%); }
      .s02 .content { position: absolute; left: 60px; top: 82px; width: 650px; display: flex; flex-direction: column; gap: 18px; }
      .s02 .pill { align-self: flex-start; padding: 9px 22px; background: #dc2626; color: #fff; font-size: 24px; font-weight: 900; letter-spacing: 2px; border-radius: 6px; box-shadow: 0 8px 24px rgba(220,38,38,0.45); }
      .s02 .title { margin: 0; display: flex; flex-direction: column; font-size: 114px; font-weight: 900; line-height: 0.98; letter-spacing: -2px; -webkit-text-stroke: 4px #000; paint-order: stroke fill; text-shadow: 0 12px 28px rgba(0,0,0,0.95); }
      .s02 .y { color: #facc15; }
      .s02 .w { color: #ffffff; }
      .s02 .sub { margin-top: 8px; font-size: 30px; font-weight: 800; color: #e2e8f0; letter-spacing: 1px; }
    `,
  },
  {
    styleId: "S03",
    fileName: "S03_split_contrast.png",
    styleName: "S03 · Split Contrast (Đối Lập 2 Thế Giới)",
    vibe: "Chia đôi 50/50 · Xanh lạnh vs Vàng nắng cực hút click",
    styleSpec:
      "Bố cục chia đôi 2 cảnh đối lập (trái: xanh lạnh áp lực 21:15 · phải: vàng ấm tự do 18:00), đường cắt sắc nét ở giữa, thanh tiêu đề nổi bật ở đáy.",
    headline: "AI DÁM VỀ TRƯỚC?",
    subline: "21:15 DIỄN BẬN  vs  18:00 SỐNG THẬT",
    badge: "21:15 vs 18:00",
    shot: 2,
    shot2: 19,
    renderHtml: (img1, img2) => `
      <div class="canvas s03">
        <div class="half left">
          <img src="${img1}" style="object-position: 35% 10%; transform: scale(1.26);" />
          <div class="tint-cold"></div>
          <div class="time-tag cold">21:15 · DIỄN BẬN</div>
        </div>
        <div class="half right">
          <img src="${img2}" style="object-position: 45% 10%; transform: scale(1.26);" />
          <div class="tint-warm"></div>
          <div class="time-tag warm">18:00 · DÁM VỀ</div>
        </div>
        <div class="divider"></div>
        <div class="vs-circle">VS</div>
        <div class="bottom-bar">
          <h1>AI DÁM ĐỨNG DẬY VỀ TRƯỚC?</h1>
        </div>
      </div>`,
    css: `
      .s03 { position: relative; width: 1280px; height: 720px; overflow: hidden; display: flex; background: #000; }
      .s03 .half { position: relative; width: 50%; height: 100%; overflow: hidden; }
      .s03 .half img { width: 100%; height: 100%; object-fit: cover; }
      .s03 .left img { filter: saturate(0.55) contrast(1.18) brightness(0.84) hue-rotate(8deg); }
      .s03 .right img { filter: saturate(1.25) contrast(1.12) brightness(1.04) sepia(0.18); }
      .s03 .tint-cold { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(15,23,42,0.55) 0%, rgba(14,116,144,0.18) 50%, rgba(2,6,23,0.88) 100%); }
      .s03 .tint-warm { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(120,53,15,0.4) 0%, rgba(245,158,11,0.16) 50%, rgba(28,25,23,0.85) 100%); }
      .s03 .divider { position: absolute; left: 636px; top: 0; bottom: 0; width: 8px; background: #ffffff; box-shadow: 0 0 28px rgba(255,255,255,0.85); }
      .s03 .vs-circle { position: absolute; left: 598px; top: 270px; width: 84px; height: 84px; border-radius: 50%; background: #0f172a; border: 5px solid #fff; color: #facc15; display: flex; align-items: center; justify-content: center; font-size: 32px; font-weight: 900; box-shadow: 0 10px 30px rgba(0,0,0,0.7); }
      .s03 .time-tag { position: absolute; top: 34px; padding: 10px 22px; font-size: 26px; font-weight: 900; letter-spacing: 1.5px; }
      .s03 .time-tag.cold { left: 36px; background: rgba(15,23,42,0.88); border: 2px solid #38bdf8; color: #7dd3fc; }
      .s03 .time-tag.warm { right: 36px; background: rgba(120,53,15,0.88); border: 2px solid #fbbf24; color: #fef08a; }
      .s03 .bottom-bar { position: absolute; left: 0; right: 0; bottom: 44px; display: flex; justify-content: center; }
      .s03 .bottom-bar h1 { margin: 0; padding: 16px 40px; background: rgba(9,11,16,0.92); border: 3px solid #facc15; color: #ffffff; font-size: 62px; font-weight: 900; letter-spacing: -0.5px; text-shadow: 0 4px 16px rgba(0,0,0,0.9); }
    `,
  },
  {
    styleId: "S04",
    fileName: "S04_editorial_magazine.png",
    styleName: "S04 · Editorial Magazine (Tạp Chí Tâm Lý)",
    vibe: "Tri thức · Sang trọng kiểu The New Yorker / The Atlantic",
    styleSpec:
      "Khung giấy kem ấm sang trọng, tiêu đề báo chí đen + đỏ gạch, khung ảnh bảo tàng 3D nằm gọn bên phải tạo cảm giác học thuật & tinh tế.",
    headline: "KIỆT SỨC\n= ĐỊA VỊ?",
    subline: "Khi quầng thâm dưới mắt trở thành món trang sức đắt giá nhất chốn công sở.",
    badge: "HỒ SƠ TÂM LÝ · SỐ 49",
    shot: 8,
    renderHtml: (img, _img2, meta) => `
      <div class="canvas s04">
        <div class="left-col">
          <div class="masthead">${meta.badge}</div>
          <div class="thin-rule"></div>
          <h1 class="title">KIỆT SỨC<br/><span class="red">= ĐỊA VỊ?</span></h1>
          <p class="desc">${meta.subline}</p>
          <div class="author">Silvia Bellezza · Performative Busyness</div>
        </div>
        <div class="right-frame">
          <img src="${img}" style="object-position: 50% 10%; transform: scale(1.26);" />
          <div class="frame-caption">BẢO TÀNG SỰ BẬN RỘN</div>
        </div>
      </div>`,
    css: `
      .s04 { position: relative; width: 1280px; height: 720px; background: #f5efe4; color: #171717; display: flex; padding: 40px; gap: 36px; box-sizing: border-box; border: 14px solid #18181b; }
      .s04 .left-col { width: 510px; display: flex; flex-direction: column; justify-content: center; gap: 20px; }
      .s04 .masthead { font-size: 20px; font-weight: 900; letter-spacing: 3px; color: #b91c1c; }
      .s04 .thin-rule { width: 100%; height: 3px; background: #18181b; }
      .s04 .title { margin: 0; font-family: Georgia, "Times New Roman", serif; font-size: 96px; font-weight: 900; line-height: 1.02; letter-spacing: -2px; color: #111827; }
      .s04 .title .red { color: #b91c1c; }
      .s04 .desc { margin: 0; font-size: 25px; line-height: 1.42; color: #3f3f46; font-weight: 500; }
      .s04 .author { margin-top: 8px; padding-top: 14px; border-top: 1.5px solid #a1a1aa; font-size: 19px; font-weight: 700; color: #52525b; letter-spacing: 0.5px; }
      .s04 .right-frame { position: relative; flex: 1; overflow: hidden; border: 4px solid #18181b; box-shadow: 12px 12px 0 #18181b; background: #111; }
      .s04 .right-frame img { width: 100%; height: 100%; object-fit: cover; filter: contrast(1.1) saturate(0.95); }
      .s04 .frame-caption { position: absolute; right: 16px; bottom: 16px; background: #18181b; color: #f5efe4; padding: 6px 14px; font-size: 16px; font-weight: 800; letter-spacing: 2px; }
    `,
  },
  {
    styleId: "S05",
    fileName: "S05_netflix_doc.png",
    styleName: "S05 · Netflix Documentary Noir",
    vibe: "Phim tài liệu cao cấp · Thanh đỏ dọc + chữ trắng tinh gọn",
    styleSpec:
      "Khung điện ảnh widescreen tối trầm, thanh đỏ crimson dọc bên trái tiêu đề trắng in hoa sắc lẹm, mang cảm giác phim tài liệu xã hội học chuyên sâu.",
    headline: "BẪY BẬN RỘN",
    subline: "TẠI SAO NGƯỜI HIỆN ĐẠI SỢ SỰ YÊN TĨNH?",
    badge: "PHIM TÀI LIỆU TÂM LÝ",
    shot: 13,
    renderHtml: (img, _img2, meta) => `
      <div class="canvas s05">
        <img class="bg" src="${img}" style="object-position: 55% 10%; transform: scale(1.26);" />
        <div class="grad"></div>
        <div class="bar-top"></div>
        <div class="bar-bot"></div>
        <div class="content">
          <div class="kicker">${meta.badge}</div>
          <div class="title-wrap">
            <div class="red-line"></div>
            <h1>BẪY<br/>BẬN RỘN</h1>
          </div>
          <p class="sub">${meta.subline}</p>
        </div>
      </div>`,
    css: `
      .s05 { position: relative; width: 1280px; height: 720px; overflow: hidden; background: #07090e; }
      .s05 .bg { width: 100%; height: 100%; object-fit: cover; filter: contrast(1.18) saturate(0.75) brightness(0.84); }
      .s05 .grad { position: absolute; inset: 0; background: linear-gradient(95deg, rgba(5,7,12,0.94) 0%, rgba(5,7,12,0.74) 44%, rgba(5,7,12,0.12) 78%, rgba(5,7,12,0.45) 100%); }
      .s05 .bar-top, .s05 .bar-bot { position: absolute; left: 0; right: 0; height: 34px; background: #000; z-index: 3; }
      .s05 .bar-top { top: 0; } .s05 .bar-bot { bottom: 0; }
      .s05 .content { position: absolute; left: 76px; top: 146px; width: 620px; display: flex; flex-direction: column; gap: 22px; z-index: 2; }
      .s05 .kicker { font-size: 20px; font-weight: 800; letter-spacing: 5px; color: #ef4444; }
      .s05 .title-wrap { display: flex; align-items: stretch; gap: 26px; }
      .s05 .red-line { width: 12px; background: #e50914; box-shadow: 0 0 24px rgba(229,9,20,0.65); }
      .s05 h1 { margin: 0; font-size: 118px; font-weight: 900; line-height: 0.96; letter-spacing: 1px; color: #ffffff; text-shadow: 0 8px 28px rgba(0,0,0,0.85); }
      .s05 .sub { margin: 4px 0 0 38px; font-size: 26px; font-weight: 600; letter-spacing: 1.5px; color: #cbd5e1; }
    `,
  },
  {
    styleId: "S06",
    fileName: "S06_closeup_emotion.png",
    styleName: "S06 · Emotional Close-Up (Cận Cảnh Cảm Xúc)",
    vibe: "Cận mặt nhân vật + biểu tượng pin 1% đỏ gây đồng cảm tức thì",
    styleSpec:
      "Crop cận gương mặt mệt mỏi bên phải, phủ tối mịn bên trái cho 2 từ khóa cực lớn + huy hiệu pin 1% phát sáng đỏ — tỷ lệ click cao trên mobile.",
    headline: "CÀNG BẬN\nCÀNG RỖNG",
    subline: "VẺ MẶT KIỆT SỨC CHE GIẤU ĐIỀU GÌ?",
    badge: "PIN NỘI TÂM: 1%",
    shot: 23,
    renderHtml: (img, _img2, meta) => `
      <div class="canvas s06">
        <img class="bg" src="${img}" style="object-position: 62% 10%; transform: scale(1.28);" />
        <div class="grad"></div>
        <div class="content">
          <div class="battery">
            <div class="bat-body"><div class="bat-fill"></div></div>
            <div class="bat-cap"></div>
            <span>${meta.badge}</span>
          </div>
          <h1><span class="w">CÀNG BẬN</span><span class="r">CÀNG RỖNG</span></h1>
          <p class="sub">${meta.subline}</p>
        </div>
      </div>`,
    css: `
      .s06 { position: relative; width: 1280px; height: 720px; overflow: hidden; background: #0a0a0c; }
      .s06 .bg { width: 100%; height: 100%; object-fit: cover; filter: contrast(1.16) saturate(0.92); }
      .s06 .grad { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(8,8,12,0.97) 0%, rgba(8,8,12,0.9) 40%, rgba(8,8,12,0.18) 68%, rgba(8,8,12,0.3) 100%); }
      .s06 .content { position: absolute; left: 64px; top: 122px; width: 620px; display: flex; flex-direction: column; gap: 22px; }
      .s06 .battery { display: inline-flex; align-items: center; gap: 12px; color: #f87171; font-size: 22px; font-weight: 900; letter-spacing: 2px; }
      .s06 .bat-body { width: 54px; height: 28px; border: 3px solid #f87171; border-radius: 5px; padding: 3px; box-sizing: border-box; }
      .s06 .bat-fill { width: 18%; height: 100%; background: #ef4444; box-shadow: 0 0 12px #ef4444; }
      .s06 .bat-cap { width: 5px; height: 14px; background: #f87171; border-radius: 0 3px 3px 0; margin-left: -10px; }
      .s06 h1 { margin: 0; display: flex; flex-direction: column; font-size: 112px; font-weight: 900; line-height: 0.98; letter-spacing: -2px; text-shadow: 0 10px 30px rgba(0,0,0,0.9); }
      .s06 .w { color: #ffffff; }
      .s06 .r { color: #fb7185; }
      .s06 .sub { margin: 0; font-size: 26px; font-weight: 700; color: #d4d4d8; }
    `,
  },
  {
    styleId: "S07",
    fileName: "S07_surreal_gold.png",
    styleName: "S07 · Poetic Surreal Gold (Siêu Thực Chữa Lành)",
    vibe: "Thơ mộng · Tối giản vàng kim trên nền tối tĩnh lặng",
    styleSpec:
      "Cảnh siêu thực đom đóm/tàn lửa toàn màn hình, chữ Serif thanh lịch màu trắng + vàng nhạt kèm đường kẻ mảnh tinh tế, hợp kênh triết lý sâu lắng.",
    headline: "CẮT DÂY RỐI",
    subline: "Thoát khỏi kịch bản bận rộn giả tạo",
    badge: "TRIẾT LÝ SỐNG · EP49",
    shot: 18,
    renderHtml: (img, _img2, meta) => `
      <div class="canvas s07">
        <img class="bg" src="${img}" style="object-position: 60% 10%; transform: scale(1.26);" />
        <div class="grad"></div>
        <div class="content">
          <div class="tag">${meta.badge}</div>
          <h1>CẮT<br/><span class="gold">DÂY RỐI</span></h1>
          <div class="line"></div>
          <p class="sub">${meta.subline}</p>
        </div>
      </div>`,
    css: `
      .s07 { position: relative; width: 1280px; height: 720px; overflow: hidden; background: #0c0a09; }
      .s07 .bg { width: 100%; height: 100%; object-fit: cover; filter: contrast(1.12) saturate(1.25) brightness(0.95); }
      .s07 .grad { position: absolute; inset: 0; background: linear-gradient(96deg, rgba(12,10,9,0.92) 0%, rgba(12,10,9,0.68) 42%, rgba(12,10,9,0.08) 75%, rgba(12,10,9,0.35) 100%); }
      .s07 .content { position: absolute; left: 82px; top: 145px; width: 560px; display: flex; flex-direction: column; gap: 20px; }
      .s07 .tag { font-size: 19px; font-weight: 700; letter-spacing: 4.5px; color: #fcd34d; }
      .s07 h1 { margin: 0; font-family: Georgia, "Times New Roman", serif; font-size: 112px; font-weight: 700; line-height: 1.02; color: #fafaf9; text-shadow: 0 8px 32px rgba(0,0,0,0.8); }
      .s07 .gold { color: #fbbf24; }
      .s07 .line { width: 180px; height: 2px; background: linear-gradient(90deg, #fbbf24, transparent); }
      .s07 .sub { margin: 0; font-size: 28px; font-weight: 400; color: #e7e5e4; letter-spacing: 0.5px; }
    `,
  },
  {
    styleId: "S08",
    fileName: "S08_sketchbook_highlight.png",
    styleName: "S08 · Warm Sketchbook & Highlighter (Nhật Ký)",
    vibe: "Sáng ấm · Khung phác thảo mực đen + nét bút dạ quang vàng",
    styleSpec:
      "Nền giấy sáng ấm thân thiện, nét bút highlight vàng nổi bật dưới từ khóa chính, con dấu đỏ EP49, cực nổi bật giữa rừng thumbnail tối trên YouTube.",
    headline: "BẬN THẬT\nHAY CHỈ DIỄN?",
    subline: "Tâm lý học giải mã căn bệnh văn phòng",
    badge: "EP49",
    shot: 7,
    renderHtml: (img, _img2, meta) => `
      <div class="canvas s08">
        <div class="card-left">
          <div class="stamp">${meta.badge}</div>
          <h1>BẬN THẬT<br/>HAY <span class="hl">CHỈ DIỄN?</span></h1>
          <p class="sub">${meta.subline}</p>
        </div>
        <div class="card-right">
          <img src="${img}" style="object-position: 50% 10%; transform: scale(1.28);" />
        </div>
      </div>`,
    css: `
      .s08 { position: relative; width: 1280px; height: 720px; background: #fbf8f1; display: flex; align-items: center; padding: 42px; gap: 36px; box-sizing: border-box; }
      .s08::after { content: ""; position: absolute; inset: 16px; border: 3px solid #1c1917; pointer-events: none; }
      .s08 .card-left { width: 520px; display: flex; flex-direction: column; gap: 22px; padding-left: 16px; }
      .s08 .stamp { align-self: flex-start; padding: 6px 16px; border: 3px solid #dc2626; color: #dc2626; font-size: 22px; font-weight: 900; letter-spacing: 2px; transform: rotate(-3deg); }
      .s08 h1 { margin: 0; font-size: 92px; font-weight: 900; line-height: 1.06; letter-spacing: -2px; color: #1c1917; }
      .s08 .hl { display: inline-block; background: linear-gradient(180deg, transparent 48%, #fde047 48%, #fde047 92%, transparent 92%); padding: 0 8px; }
      .s08 .sub { margin: 0; font-size: 26px; font-weight: 600; color: #57534e; line-height: 1.4; }
      .s08 .card-right { flex: 1; height: 100%; overflow: hidden; border: 4px solid #1c1917; border-radius: 14px; box-shadow: 0 16px 36px rgba(28,25,23,0.18); }
      .s08 .card-right img { width: 100%; height: 100%; object-fit: cover; filter: contrast(1.06) saturate(1.05); }
    `,
  },
  {
    styleId: "S09",
    fileName: "S09_crimson_alert.png",
    styleName: "S09 · Crimson Alert Banner (Đỏ Đen Gây Sốc)",
    vibe: "Mảng chéo đỏ thẫm cực gắt · Dừng ngón tay lướt feed",
    styleSpec:
      "Mảng khối đỏ crimson cắt chéo bên trái kết hợp ảnh văn phòng đêm khử bão hòa bên phải, chữ trắng cực đậm tạo lực hút thị giác tối đa.",
    headline: "HUY CHƯƠNG\nKIỆT SỨC",
    subline: "KHI MỆT MỎI BỊ BIẾN THÀNH ĐẲNG CẤP",
    badge: "CẢNH BÁO TÂM LÝ",
    shot: 1,
    renderHtml: (img, _img2, meta) => `
      <div class="canvas s09">
        <img class="bg" src="${img}" style="object-position: 62% 10%; transform: scale(1.26);" />
        <div class="slash"></div>
        <div class="content">
          <div class="tag">${meta.badge}</div>
          <h1>HUY CHƯƠNG<br/>KIỆT SỨC</h1>
          <div class="sub">${meta.subline}</div>
        </div>
      </div>`,
    css: `
      .s09 { position: relative; width: 1280px; height: 720px; overflow: hidden; background: #0f172a; }
      .s09 .bg { position: absolute; right: 0; top: 0; width: 68%; height: 100%; object-fit: cover; filter: saturate(0.55) contrast(1.2) brightness(0.88); }
      .s09 .slash { position: absolute; left: -100px; top: 0; bottom: 0; width: 780px; background: linear-gradient(135deg, #991b1b 0%, #dc2626 100%); transform: skewX(-10deg); box-shadow: 18px 0 50px rgba(0,0,0,0.75); border-right: 10px solid #fef08a; }
      .s09 .content { position: absolute; left: 56px; top: 128px; width: 580px; display: flex; flex-direction: column; gap: 24px; z-index: 2; }
      .s09 .tag { align-self: flex-start; padding: 8px 18px; background: #09090b; color: #fef08a; font-size: 21px; font-weight: 900; letter-spacing: 2.5px; }
      .s09 h1 { margin: 0; font-size: 98px; font-weight: 900; line-height: 1.02; letter-spacing: -2px; color: #ffffff; text-shadow: 0 8px 22px rgba(0,0,0,0.45); }
      .s09 .sub { font-size: 25px; font-weight: 800; color: #fee2e2; letter-spacing: 0.8px; line-height: 1.35; }
    `,
  },
  {
    styleId: "S10",
    fileName: "S10_warm_healing_poster.png",
    styleName: "S10 · Warm Healing Poster (Chữa Lành Điện Ảnh)",
    vibe: "Ấm áp, gần gũi · Tiêu đề đặt dưới đáy như poster phim ngắn",
    styleSpec:
      "Cảnh đời thường ấm áp phủ màu hổ phách dịu, chuyển tối mượt ở 1/3 đáy làm nổi bật tiêu đề trắng + vàng ấm ở giữa đáy, cực hợp tập phim chữa lành.",
    headline: "BIẾT DỪNG ĐÚNG LÚC",
    subline: "Thoát khỏi chiếc mặt nạ bận rộn giả tạo · EP49",
    badge: "PHIM NGẮN 3D TÂM LÝ",
    shot: 21,
    renderHtml: (img, _img2, meta) => `
      <div class="canvas s10">
        <img class="bg" src="${img}" style="object-position: 50% 8%; transform: scale(1.26);" />
        <div class="grad"></div>
        <div class="top-pill">${meta.badge}</div>
        <div class="bottom">
          <h1>${meta.headline}</h1>
          <p>${meta.subline}</p>
        </div>
      </div>`,
    css: `
      .s10 { position: relative; width: 1280px; height: 720px; overflow: hidden; background: #1c1917; }
      .s10 .bg { width: 100%; height: 100%; object-fit: cover; filter: contrast(1.08) saturate(1.18) sepia(0.14); }
      .s10 .grad { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(12,10,9,0.42) 0%, rgba(12,10,9,0.06) 44%, rgba(12,10,9,0.92) 86%, rgba(12,10,9,0.98) 100%); }
      .s10 .top-pill { position: absolute; left: 44px; top: 34px; padding: 8px 18px; background: rgba(12,10,9,0.68); border: 1px solid rgba(251,191,36,0.5); color: #fde68a; font-size: 19px; font-weight: 800; letter-spacing: 2.5px; }
      .s10 .bottom { position: absolute; left: 56px; right: 56px; bottom: 44px; text-align: center; display: flex; flex-direction: column; gap: 10px; }
      .s10 .bottom h1 { margin: 0; font-size: 88px; font-weight: 900; letter-spacing: 1px; color: #fffbeb; text-shadow: 0 8px 28px rgba(0,0,0,0.95); }
      .s10 .bottom p { margin: 0; font-size: 28px; font-weight: 600; color: #fcd34d; letter-spacing: 0.8px; }
    `,
  },
];

function buildDocument(bodyHtml, styleCss) {
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    width: 1280px;
    height: 720px;
    overflow: hidden;
    background: #090b10;
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", "Noto Sans", Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .canvas img {
    transform-origin: 50% 0% !important;
  }
  ${styleCss}
</style>
</head>
<body>${bodyHtml}</body>
</html>`;
}

function main() {
  const epId = process.argv[2] || "ep49";
  const epDir = path.join(shortsRoot, "episodes", epId);
  if (!fs.existsSync(epDir)) {
    throw new Error(`Episode directory not found: ${epDir}`);
  }

  const outDir = path.join(epDir, "thumbnails");
  fs.mkdirSync(outDir, { recursive: true });

  const chromeBin = findChromeBinary();
  const tmpDir = fs.mkdtempSync("/tmp/omnivideo-thumbs-");
  const chromeProfileDir = path.join(tmpDir, "chrome-profile");
  fs.mkdirSync(chromeProfileDir, { recursive: true });
  const manifestItems = [];

  try {
    for (const style of THUMBNAIL_STYLES) {
      const img1 = readStillDataUri(epDir, style.shot);
      const img2 = style.shot2 ? readStillDataUri(epDir, style.shot2) : "";
      const meta = {
        epId,
        epUpper: epId.toUpperCase(),
        headline: style.headline,
        subline: style.subline,
        badge: style.badge,
      };
      const html = buildDocument(style.renderHtml(img1, img2, meta), style.css);
      const htmlPath = path.join(tmpDir, `${style.styleId}.html`);
      const outPath = path.join(outDir, style.fileName);
      fs.writeFileSync(htmlPath, html, "utf8");

      execFileSync(
        chromeBin,
        [
          "--headless=new",
          "--disable-gpu",
          "--no-sandbox",
          "--hide-scrollbars",
          `--user-data-dir=${chromeProfileDir}`,
          "--window-size=1280,720",
          "--force-device-scale-factor=1",
          `--screenshot=${outPath}`,
          `file://${htmlPath}`,
        ],
        { stdio: "pipe", timeout: 30_000 },
      );

      manifestItems.push({
        fileName: style.fileName,
        styleId: style.styleId,
        styleName: style.styleName,
        vibe: style.vibe,
        styleSpec: style.styleSpec,
        headline: style.headline.replace(/\n/g, " "),
        sourceShots: style.shot2 ? [style.shot, style.shot2] : [style.shot],
      });
      console.log(`[thumbnails] Generated ${style.styleId} -> ${style.fileName}`);
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  const manifestPath = path.join(outDir, "manifest.json");
  fs.writeFileSync(
    manifestPath,
    JSON.stringify({ episodeId: epId, generatedAt: new Date().toISOString(), items: manifestItems }, null, 2),
    "utf8",
  );
  console.log(`[thumbnails] Saved ${manifestItems.length} thumbnails + manifest to ${outDir}`);
}

main();

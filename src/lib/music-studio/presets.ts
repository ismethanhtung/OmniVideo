import fs from "node:fs";
import path from "node:path";

export type MusicPreset = {
  id: string;
  title: string;
  mood: string;
  instruments: string;
  bpm: number;
  recommendedFor: string;
};

export type MusicTrackItem = {
  fileName: string;
  sizeBytes: number;
  updatedAt: string;
  url: string;
};

export const MUSIC_STUDIO_PRESETS: MusicPreset[] = [
  {
    id: "china-youth-violin-pop",
    title: "Thanh Xuân & Khúc Violin",
    mood: "Nhạc trẻ China · Sát vibe 1.mp3 nhất",
    instruments: "Violin Solo dẫn giai điệu + Piano + Guitar + Trống Pop trẻ",
    bpm: 96,
    recommendedFor: "Nhạc nền kể chuyện hiện đại, tình cảm thanh xuân, vlog/video cảm xúc",
  },
  {
    id: "china-campus-romance-violin",
    title: "Giai Điệu Sân Trường",
    mood: "C-Pop Lãng mạn · Ngọt ngào, hoài niệm",
    instruments: "Violin Solo ngọt + Piano rải + Guitar điện sạch + Trống Pop",
    bpm: 92,
    recommendedFor: "Chuyện tình tuổi trẻ, ký ức đẹp, cao trào nhẹ nhàng bắt tai",
  },
  {
    id: "china-guofeng-violin-beat",
    title: "Cổ Phong Trẻ & Violin",
    mood: "Nhạc trẻ Hoa ngữ (Guofeng Pop) · Cuốn hút",
    instruments: "Violin & Nhị hiện đại + Cổ tranh điểm xuyết + Piano + Beat Pop",
    bpm: 94,
    recommendedFor: "Storytelling mang màu sắc Á Đông hiện đại, Bilibili style",
  },
  {
    id: "china-city-breeze-violin",
    title: "Gió Thành Phố Đêm",
    mood: "Urban C-Pop · Tươi trẻ, nhịp rõ",
    instruments: "Violin Solo bắt tai + Piano sáng + Guitar nhịp + Trống Pop-R&B",
    bpm: 100,
    recommendedFor: "Đời sống người trẻ thành thị, nhịp dựng nhanh, mở đầu hút người xem",
  },
  {
    id: "china-starlight-chorus-violin",
    title: "Dưới Ánh Đèn Sân Khấu",
    mood: "Pop-Ballad Cao trào · Bùng nổ cảm xúc",
    instruments: "Violin Solo + Dàn dây đầy + Grand Piano + Trống Pop-Rock",
    bpm: 88,
    recommendedFor: "Đoạn kết vỡ òa, trưởng thành, thông điệp truyền cảm hứng",
  },
];

const SAFE_AUDIO_FILENAME = /^[a-zA-Z0-9._-]+\.(mp3|wav|m4a|ogg)$/i;

export function isValidMusicFileName(name: string): boolean {
  return SAFE_AUDIO_FILENAME.test(name) && !name.includes("..");
}

export function getMusicDirectory(baseDir = process.cwd()): string {
  return path.join(baseDir, "public", "musics");
}

export function listMusicTracks(baseDir = process.cwd()): MusicTrackItem[] {
  const dir = getMusicDirectory(baseDir);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => isValidMusicFileName(name))
    .map((fileName) => {
      const stat = fs.statSync(path.join(dir, fileName));
      return {
        fileName,
        sizeBytes: stat.size,
        updatedAt: stat.mtime.toISOString(),
        url: `/api/music-studio/tracks/${encodeURIComponent(fileName)}`,
      };
    })
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
}

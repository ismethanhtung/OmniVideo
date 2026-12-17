import {
    AudioWaveform,
    Bot,
    Cable,
    DownloadCloud,
    Globe2,
    HardDrive,
    LayoutGrid,
    Layers,
    Network,
    Vault,
    Palette,
    Upload,
    Send,
    BookOpen,
    Clapperboard,
    Scissors,
    Image,
    ImagePlus,
    ListVideo,
    Mic2,
    Music2,
    Film,
    RadioTower,
    Compass,
    ClipboardCheck,
    UserRound,
    VideoIcon,
    Lightbulb,
    PackageOpen,
    Briefcase,
    ToolCase,
    WandSparkles,
    PenTool,
    Shapes,
} from "lucide-react";

import type { AppSectionId, LeftbarNavGroup, LeftbarNavItem } from "./types";

export const DEFAULT_SECTION_ID: AppSectionId = "workspace";

export const LEFTBAR_NAV: LeftbarNavGroup[] = [
    {
        sectionId: "workspace",
        sectionIcon: Layers,
        groupLabel: "Workspace",
        items: [
            {
                id: "workspace",
                icon: Layers,
                label: "Workspace",
                description:
                    "Thiết kế node-flow pipeline linh hoạt bằng node contracts.",
            },
        ],
    },
    {
        sectionId: "general",
        sectionIcon: LayoutGrid,
        groupLabel: "General Settings",
        items: [
            {
                id: "display",
                icon: Palette,
                label: "Display",
                description: "Typography + Appearance: fonts và themes.",
            },
            {
                id: "aiProviders",
                icon: Bot,
                label: "AI Providers",
                description:
                    "Quản lý kết nối AI providers (Groq, OpenRouter, custom) với quota và usage tracking.",
            },
            {
                id: "storageProviders",
                icon: HardDrive,
                label: "Storage Providers",
                description:
                    "Quản lý nhiều Telegram/Drive/S3/local storage accounts.",
            },
            {
                id: "socialAccounts",
                icon: UserRound,
                label: "Social Accounts",
                description:
                    "Quản lý account Facebook, TikTok, Shopee và YouTube với secrets được mask.",
            },
        ],
    },
    {
        sectionId: "pipeline",
        sectionIcon: VideoIcon,
        groupLabel: "Video Pipeline",
        items: [
            {
                id: "videoIntake",
                icon: DownloadCloud,
                label: "Video Intake",
                description:
                    "Nhập video URL, chạy node pipeline và upload sang storage.",
            },
            {
                id: "localUploadIntake",
                icon: Upload,
                label: "Local Upload Intake",
                description:
                    "Upload video từ máy local lên Telegram/Drive và persist metadata đầy đủ vào MongoDB.",
            },
            {
                id: "chineseTranscription",
                icon: Mic2,
                label: "Audio Transcript",
                description:
                    "Extract audio từ video/audio và gọi Groq Whisper Large v3 Turbo để lấy text + timestamp.",
            },
            {
                id: "videoNarrator",
                icon: Film,
                label: "Video Narrator",
                description:
                    "Sử dụng AI Video Understanding (Gemini) để thuyết minh tiếng Việt, sinh giọng nói và render video.",
            },
            {
                id: "animatedShorts",
                icon: Clapperboard,
                label: "Animated Shorts",
                description:
                    "Quản lý các tập phim hoạt hình 3D + 2D (nội dung, thoại, timing, voice và video MP4).",
                badge: "New",
            },
            {
                id: "musicStudio",
                icon: Music2,
                label: "Music Studio",
                description:
                    "Tạo kho nhạc nền điện ảnh & cổ phong không bản quyền (chạy Local hoặc EC2, lưu riêng vào public/musics/).",
                badge: "New",
            },
            {
                id: "vieneuVoiceLab",
                icon: AudioWaveform,
                label: "VieNeu Voice Lab",
                description: "Nhân bản giọng cục bộ với VieNeu Turbo, so sánh cùng ZeroTTS.",
            },
            {
                id: "zerottsVoiceLab",
                icon: AudioWaveform,
                label: "ZeroTTS Voice Lab",
                description:
                    "Vietnamese zero-shot voice cloning, 48kHz CPU TTS, synced BGM, synchronized video & CapCut VIP captions.",
            },
            {
                id: "aiImageStudio",
                icon: ImagePlus,
                label: "AI Image Studio",
                description:
                    "Tạo ảnh AI bằng Hugging Face/free image APIs để chuẩn bị storyboard và video tự tạo.",
            },
            {
                id: "videoToolsLab",
                icon: Clapperboard,
                label: "Video Tools Lab",
                description:
                    "Test upload, preview và mirror video bằng ffmpeg trước khi đưa vào pipeline.",
            },

            {
                id: "thumbnailStudio",
                icon: Image,
                label: "Thumbnail Studio",
                description:
                    "Quản lý thư viện thumbnail, nhân bản biến thể và chuẩn bị ảnh cover cho YouTube publish.",
            },
            {
                id: "storageLibrary",
                icon: Vault,
                label: "Storage Library",
                description:
                    "Quản lý metadata video đã lưu ở Storage Providers.",
            },
        ],
    },

    {
        sectionId: "social",
        sectionIcon: Globe2,
        groupLabel: "Social Platforms",
        items: [
            {
                id: "publishRecords",
                icon: Send,
                label: "Publish Records",
                description:
                    "Lập kế hoạch đăng video từ Storage Library sang social account.",
            },
            {
                id: "publishedContent",
                icon: ListVideo,
                label: "Published Content",
                description:
                    "Xem video/Short đã đăng theo social account và footprint nền tảng của từng asset.",
            },
            {
                id: "tutorialDocs",
                icon: BookOpen,
                label: "Tutor Docs",
                description:
                    "Hướng dẫn tích hợp OAuth, social publish và các cấu hình vận hành quan trọng.",
            },
        ],
    },
    {
        sectionId: "connection",
        sectionIcon: Network,
        groupLabel: "Connection",
        items: [
            {
                id: "connectionTest",
                icon: Cable,
                label: "Connection Test",
                description: "Kiểm tra trạng thái kết nối MongoDB và service.",
            },
        ],
    },
    {
        sectionId: "test",
        sectionIcon: Compass,
        groupLabel: "More",
        items: [
            {
                id: "platformTasks",
                icon: ClipboardCheck,
                label: "Social Readiness",
                description:
                    "Theo dõi mức sẵn sàng publish theo platform: account status, scopes, limits, next actions.",
            },
            {
                id: "piperTtsSandbox",
                icon: PackageOpen,
                label: "Feature Sandbox",
                description:
                    "Test nhanh Replicate models, speech transcription providers, Piper TTS và segment inspection.",
            },
            {
                id: "videoSplitter",
                icon: ToolCase,
                label: "Video Tools",
                description:
                    "Cắt video dài theo block/số phần hoặc ghép nhiều video local thành một file MP4.",
            },
            {
                id: "videoComposer",
                icon: WandSparkles,
                label: "Video Composer",
                description:
                    "Workbench preview-first để sắp clip, nhạc, chữ và hiệu ứng trước khi lưu project.",
            },
            {
                id: "inspirationVault",
                icon: Lightbulb,
                label: "Inspiration Vault",
                description:
                    "Lưu link, keyword, creator và nguồn video để khai thác thành nội dung (lưu trữ trong local storage).",
            },
            {
                id: "doodleStudio",
                icon: PenTool,
                label: "Doodle Studio",
                description:
                    "Sân khấu phim 3D toàn màn hình: lớp học, nhân vật 3D, công viên, xe cộ & cao ốc.",
            },
            {
                id: "doodleAssets",
                icon: Shapes,
                label: "Doodle Assets",
                description:
                    "Kho toàn bộ các bộ nhân vật & widget vẽ tay được đánh số #1 → #6 để gọi nhanh.",
            },
        ],
    },
];

export function getNavItem(
    sectionId: AppSectionId,
): LeftbarNavItem | undefined {
    for (const group of LEFTBAR_NAV) {
        const item = group.items.find((entry) => entry.id === sectionId);

        if (item) {
            return item;
        }
    }

    return undefined;
}

export function isAppSectionId(value: string): value is AppSectionId {
    return LEFTBAR_NAV.some((group) =>
        group.items.some((item) => item.id === value),
    );
}

export function toSectionPath(sectionId: AppSectionId): string {
    const slug = SECTION_SLUG_BY_ID[sectionId];
    return slug ? `/${slug}` : "/";
}

const SECTION_SLUG_BY_ID: Record<AppSectionId, string> = {
    workspace: "workspace",
    profile: "profile",
    ai: "ai",
    aiProviders: "ai-providers",
    display: "display",
    notif: "notif",
    inspirationVault: "inspiration-vault",
    videoIntake: "video-intake",
    localUploadIntake: "local-upload-intake",
    chineseTranscription: "audio-transcript",
    videoNarrator: "video-narrator",
    animatedShorts: "animated-shorts",
    musicStudio: "music-studio",
    zerottsVoiceLab: "zerotts-voice-lab",
    vieneuVoiceLab: "vieneu-voice-lab",
    aiImageStudio: "ai-image-studio",
    piperTtsSandbox: "piper-tts-sandbox",
    videoToolsLab: "video-tools-lab",
    videoSplitter: "video-splitter",
    videoComposer: "video-composer",
    thumbnailStudio: "thumbnail-studio",
    doodleStudio: "doodle-studio",
    doodleAssets: "doodle-assets",
    storageProviders: "storage-providers",
    storageLibrary: "storage-library",
    socialAccounts: "social-accounts",
    platformTasks: "social-readiness",
    publishRecords: "publish-records",
    publishedContent: "published-content",
    tutorialDocs: "tutorial-docs",
    integrations: "integrations",
    security: "security",
    data: "data",
    support: "support",
    connectionTest: "connection-test",
    connectionStreams: "connection-streams",
    connectionProviders: "connection-providers",
};

const LEGACY_SECTION_BY_CAMEL: Record<string, AppSectionId> = {
    aiProviders: "aiProviders",
    inspirationVault: "inspirationVault",
    videoIntake: "videoIntake",
    localUploadIntake: "localUploadIntake",
    chineseTranscription: "chineseTranscription",
    videoNarrator: "videoNarrator",
    animatedShorts: "animatedShorts",
    musicStudio: "musicStudio",
    zerottsVoiceLab: "zerottsVoiceLab",
    vieneuVoiceLab: "vieneuVoiceLab",
    aiImageStudio: "aiImageStudio",
    piperTtsSandbox: "piperTtsSandbox",
    videoToolsLab: "videoToolsLab",
    videoSplitter: "videoSplitter",
    videoComposer: "videoComposer",
    thumbnailStudio: "thumbnailStudio",
    doodleStudio: "doodleStudio",
    doodleAssets: "doodleAssets",
    storageProviders: "storageProviders",
    storageLibrary: "storageLibrary",
    socialAccounts: "socialAccounts",
    platformTasks: "platformTasks",
    publishRecords: "publishRecords",
    publishedContent: "publishedContent",
    tutorialDocs: "tutorialDocs",
    connectionTest: "connectionTest",
};

const SECTION_BY_SLUG = Object.entries(SECTION_SLUG_BY_ID).reduce(
    (accumulator, [id, slug]) => {
        accumulator[slug] = id as AppSectionId;
        return accumulator;
    },
    {
        "zerotts-lab": "zerottsVoiceLab",
        zerotts: "zerottsVoiceLab",
        "zero-tts": "zerottsVoiceLab",
        "zero-tts-lab": "zerottsVoiceLab",
        "oil-test": "doodleStudio",
    } as Record<string, AppSectionId>,
);

export function resolveSectionFromSegment(
    segment: string | null | undefined,
): AppSectionId | null {
    if (!segment) {
        return DEFAULT_SECTION_ID;
    }
    const normalized = segment.trim().replace(/^\/+|\/+$/g, "");
    if (!normalized) {
        return DEFAULT_SECTION_ID;
    }
    return (
        SECTION_BY_SLUG[normalized] ??
        LEGACY_SECTION_BY_CAMEL[normalized] ??
        null
    );
}

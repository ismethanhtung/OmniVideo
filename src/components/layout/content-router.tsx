"use client";

import type { ComponentType } from "react";
import dynamic from "next/dynamic";

import { getNavItem } from "@/components/layout/navigation";
import type { AppSectionId, LeftbarNavItem } from "@/components/layout/types";
import { DoodleStudioPanel } from "@/features/doodle-studio/doodle-studio-panel";
import { DoodleAssetsPanel } from "@/features/doodle-studio/doodle-assets-panel";
import { DisplayPreferencesPanel } from "@/features/workspace/display-preferences-panel";
import { PlaceholderPanel } from "@/features/workspace/placeholder-panel";
import type { AppFontKey, AppThemeKey } from "@/lib/ui/preferences";

type SectionComponentProps = {
    section: LeftbarNavItem;
};

const PanelLoading = () => (
    <div className="border border-main bg-main px-5 py-6 text-[12px] text-muted">
        Đang tải trang...
    </div>
);

const lazyPanel = (
    loader: () => Promise<ComponentType<SectionComponentProps>>,
): ComponentType<SectionComponentProps> =>
    dynamic(() => loader().then((Comp) => ({ default: Comp })), {
        ssr: false,
        loading: PanelLoading,
    });

const AiProvidersPanel = lazyPanel(() =>
    import("@/features/ai-providers/ai-providers-panel").then((m) => m.AiProvidersPanel),
);
const ConnectionTestPanel = lazyPanel(() =>
    import("@/features/connections/connection-test-panel").then((m) => m.ConnectionTestPanel),
);
const InspirationVaultPanel = lazyPanel(() =>
    import("@/features/inspiration-vault/inspiration-vault-panel").then((m) => m.InspirationVaultPanel),
);
const ChineseTranscriptionPanel = lazyPanel(() =>
    import("@/features/audio/chinese-transcription-panel").then((m) => m.ChineseTranscriptionPanel),
);
const AiImageStudioPanel = lazyPanel(() =>
    import("@/features/ai-image/ai-image-studio-panel").then((m) => m.AiImageStudioPanel),
);
const VideoNarratorPanel = lazyPanel(() =>
    import("@/features/video-narrator/video-narrator-panel").then((m) => m.VideoNarratorPanel),
);
const AnimatedShortsPanel = lazyPanel(() =>
    import("@/features/animated-shorts/animated-shorts-panel").then((m) => m.AnimatedShortsPanel),
);
const MusicStudioPanel = lazyPanel(() =>
    import("@/features/music-studio/music-studio-panel").then((m) => m.MusicStudioPanel),
);
const PiperTtsSandboxPanel = lazyPanel(() =>
    import("@/features/audio/piper-tts-sandbox-panel").then((m) => m.PiperTtsSandboxPanel),
);
const VieNeuVoiceLabPanel = lazyPanel(() =>
    import("@/features/audio/vieneu-voice-lab-panel").then((m) => m.VieNeuVoiceLabPanel),
);
const ZeroTtsVoiceLabPanel = lazyPanel(() =>
    import("@/features/audio/zerotts-voice-lab-panel").then((m) => m.ZeroTtsVoiceLabPanel),
);
const StorageLibraryPanel = lazyPanel(() =>
    import("@/features/storage/storage-library-panel").then((m) => m.StorageLibraryPanel),
);
const StorageProvidersPanel = lazyPanel(() =>
    import("@/features/storage/storage-providers-panel").then((m) => m.StorageProvidersPanel),
);
const LocalUploadIntakePanel = lazyPanel(() =>
    import("@/features/video-intake/local-upload-intake-panel").then((m) => m.LocalUploadIntakePanel),
);
const VideoIntakePanel = lazyPanel(() =>
    import("@/features/video-intake/video-intake-panel").then((m) => m.VideoIntakePanel),
);
const VideoToolsLabPanel = lazyPanel(() =>
    import("@/features/video-processing/video-tools-lab-panel").then((m) => m.VideoToolsLabPanel),
);
const VideoSplitterPanel = lazyPanel(() =>
    import("@/features/video-processing/video-splitter-panel").then((m) => m.VideoSplitterPanel),
);
const VideoComposerPanel = lazyPanel(() =>
    import("@/features/video-processing/video-composer-panel").then((m) => m.VideoComposerPanel),
);
const ThumbnailStudioPanel = lazyPanel(() =>
    import("@/features/thumbnails/thumbnail-studio-panel").then((m) => m.ThumbnailStudioPanel),
);
const WorkspaceCanvasPanel = lazyPanel(() =>
    import("@/features/workspace/workspace-canvas-panel").then((m) => m.WorkspaceCanvasPanel),
);
const PlatformTasksPanel = lazyPanel(() =>
    import("@/features/social/platform-tasks-panel").then((m) => m.PlatformTasksPanel),
);
const PublishedContentPanel = lazyPanel(() =>
    import("@/features/social/published-content-panel").then((m) => m.PublishedContentPanel),
);
const PublishRecordsPanel = lazyPanel(() =>
    import("@/features/social/publish-records-panel").then((m) => m.PublishRecordsPanel),
);
const SocialAccountsPanel = lazyPanel(() =>
    import("@/features/social/social-accounts-panel").then((m) => m.SocialAccountsPanel),
);
const TutorialDocsPanel = lazyPanel(() =>
    import("@/features/social/tutorial-docs-panel").then((m) => m.TutorialDocsPanel),
);

const SECTION_COMPONENTS: Partial<
    Record<AppSectionId, ComponentType<SectionComponentProps>>
> = {
    aiProviders: AiProvidersPanel,
    connectionTest: ConnectionTestPanel,
    inspirationVault: InspirationVaultPanel,
    storageLibrary: StorageLibraryPanel,
    chineseTranscription: ChineseTranscriptionPanel,
    aiImageStudio: AiImageStudioPanel,
    videoNarrator: VideoNarratorPanel,
    animatedShorts: AnimatedShortsPanel,
    musicStudio: MusicStudioPanel,
    zerottsVoiceLab: ZeroTtsVoiceLabPanel,
    vieneuVoiceLab: VieNeuVoiceLabPanel,
    piperTtsSandbox: PiperTtsSandboxPanel,
    localUploadIntake: LocalUploadIntakePanel,
    storageProviders: StorageProvidersPanel,
    socialAccounts: SocialAccountsPanel,
    platformTasks: PlatformTasksPanel,
    publishedContent: PublishedContentPanel,
    publishRecords: PublishRecordsPanel,
    tutorialDocs: TutorialDocsPanel,
    videoIntake: VideoIntakePanel,
    videoToolsLab: VideoToolsLabPanel,
    videoSplitter: VideoSplitterPanel,
    videoComposer: VideoComposerPanel,
    thumbnailStudio: ThumbnailStudioPanel,
    doodleStudio: DoodleStudioPanel,
    doodleAssets: DoodleAssetsPanel,
    workspace: WorkspaceCanvasPanel,
};

type ContentRouterProps = {
    activeSection: AppSectionId;
    appTheme: AppThemeKey;
    appFont: AppFontKey;
    onAppThemeChange: (theme: AppThemeKey) => void;
    onAppFontChange: (font: AppFontKey) => void;
};

export function ContentRouter({
    activeSection,
    appTheme,
    appFont,
    onAppThemeChange,
    onAppFontChange,
}: ContentRouterProps) {
    const section = getNavItem(activeSection);

    if (!section) {
        return (
            <main className="min-w-0 flex-1 overflow-auto bg-secondary/35 p-5">
                <div className="border border-main bg-main px-5 py-4">
                    <p className="text-sm font-medium text-main">
                        Unknown section
                    </p>
                    <p className="mt-1 text-xs text-muted">
                        Section này chưa được đăng ký trong navigation registry.
                    </p>
                </div>
            </main>
        );
    }

    const SectionComponent =
        SECTION_COMPONENTS[activeSection] ?? PlaceholderPanel;

    if (activeSection === "display") {
        return (
            <main
                className="min-w-0 flex-1 overflow-auto bg-secondary/35"
                data-hide-section-header="true"
            >
                <div className="w-full px-5 py-5">
                    <DisplayPreferencesPanel
                        section={section}
                        appTheme={appTheme}
                        appFont={appFont}
                        onAppThemeChange={onAppThemeChange}
                        onAppFontChange={onAppFontChange}
                    />
                </div>
            </main>
        );
    }

    if (activeSection === "workspace") {
        return (
            <main
                className="flex min-h-0 min-w-0 flex-1 overflow-hidden bg-secondary/35 p-5"
                data-hide-section-header="true"
            >
                <SectionComponent section={section} />
            </main>
        );
    }

    if (activeSection === "thumbnailStudio") {
        return (
            <main
                className="flex min-h-0 min-w-0 flex-1 overflow-hidden bg-secondary/35 p-5"
                data-hide-section-header="true"
            >
                <SectionComponent section={section} />
            </main>
        );
    }

    if (activeSection === "doodleStudio") {
        return (
            <main
                className="flex min-h-0 min-w-0 flex-1 overflow-hidden bg-secondary/35"
                data-hide-section-header="true"
            >
                <SectionComponent section={section} />
            </main>
        );
    }

    if (activeSection === "videoToolsLab") {
        return (
            <main
                className="min-w-0 flex-1 overflow-auto bg-secondary/35"
                data-hide-section-header="true"
            >
                <div className="w-full px-5 py-5">
                    <SectionComponent section={section} />
                </div>
            </main>
        );
    }

    if (activeSection === "inspirationVault") {
        return (
            <main
                className="flex min-h-0 min-w-0 flex-1 overflow-hidden bg-secondary/35"
                data-hide-section-header="true"
            >
                <div className="h-full w-full px-5 py-5">
                    <SectionComponent section={section} />
                </div>
            </main>
        );
    }

    return (
        <main
            className="min-w-0 flex-1 overflow-auto bg-secondary/35"
            data-hide-section-header="true"
        >
            <div className="w-full px-5 py-5">
                <SectionComponent section={section} />
            </div>
        </main>
    );
}

import type { ElementType } from "react";

export type AppSectionId =
  | "workspace"
  | "profile"
  | "ai"
  | "aiProviders"
  | "display"
  | "notif"
  | "inspirationVault"
  | "videoIntake"
  | "localUploadIntake"
  | "chineseTranscription"
  | "videoNarrator"
  | "animatedShorts"
  | "musicStudio"
  | "zerottsVoiceLab"
  | "vieneuVoiceLab"
  | "aiImageStudio"
  | "piperTtsSandbox"
  | "videoToolsLab"
  | "videoSplitter"
  | "videoComposer"
  | "thumbnailStudio"
  | "doodleStudio"
  | "doodleAssets"
  | "storageProviders"
  | "storageLibrary"
  | "socialAccounts"
  | "platformTasks"
  | "publishRecords"
  | "publishedContent"
  | "tutorialDocs"
  | "integrations"
  | "security"
  | "data"
  | "support"
  | "connectionTest"
  | "connectionStreams"
  | "connectionProviders";

export type LeftbarNavItem = {
  id: AppSectionId;
  icon: ElementType;
  label: string;
  description: string;
  badge?: string;
};

export type LeftbarNavGroup = {
  sectionId: string;
  sectionIcon: ElementType;
  groupLabel: string;
  items: LeftbarNavItem[];
};

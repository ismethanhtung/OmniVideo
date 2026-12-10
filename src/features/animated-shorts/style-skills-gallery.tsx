"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, Layers, Loader2, Sparkles, Trash2 } from "lucide-react";

export type StyleSkillAssetItem = {
  file: string;
  label: string;
  component?: string;
  url: string;
};

export type StyleSkillItem = {
  id: string;
  name: string;
  shortLabel: string;
  engine: string;
  speedRating: string;
  thermalRating: string;
  visualQuality: string;
  sampleEpisodeId: string;
  description: string;
  bestFor: string[];
  assets?: StyleSkillAssetItem[];
  promptTemplate: string;
  skillPath: string;
  hasPreview: boolean;
  previewUrl: string | null;
  skillMarkdown: string;
};

export function StyleSkillsGallery({
  styles,
  loading,
  deletingStyleId,
  onSelectEpisode,
  onDeleteSkill,
}: {
  styles: StyleSkillItem[];
  loading: boolean;
  deletingStyleId?: string | null;
  onSelectEpisode: (epId: string) => void;
  onDeleteSkill?: (styleId: string) => void;
}) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyPrompt = async (skill: StyleSkillItem) => {
    try {
      await navigator.clipboard.writeText(skill.promptTemplate);
      setCopiedId(skill.id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === skill.id ? null : prev));
      }, 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  if (loading) {
    return (
      <div className="border border-main bg-main p-6 text-center text-[11px] text-muted">
        Đang tải danh sách Style Skills từ <code>.agents/skills/</code>...
      </div>
    );
  }

  if (styles.length === 0) {
    return (
      <div className="border border-main bg-main p-6 text-center text-[11px] text-muted">
        Chưa có Style Skill nào trong <code>.agents/skills/video-style-*</code>.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="border border-main bg-secondary/20 px-3.5 py-2.5 text-[11px] text-muted">
        <span className="font-semibold text-main">
          Mỗi phong cách video được đóng gói thành 1 Agent Skill độc lập
        </span>{" "}
        trong thư mục <code className="text-main">.agents/skills/video-style-*/</code>. Bạn có thể
        copy prompt gọi skill và dán ở bất kỳ cuộc trò chuyện nào để tạo tập mới đúng phong cách mong muốn.
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {styles.map((skill) => {
          const isCopied = copiedId === skill.id;
          return (
            <div
              key={skill.id}
              className="flex flex-col gap-3 border border-main bg-main p-3.5 sm:flex-row"
            >
              {/* 9:16 Visual Preview Thumbnail */}
              <div className="w-full shrink-0 sm:w-40">
                <div className="relative aspect-[9/16] w-full overflow-hidden border border-main bg-black">
                  {skill.previewUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={skill.previewUrl}
                      alt={skill.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[10px] text-muted">
                      No preview
                    </div>
                  )}
                  <span className="absolute left-1.5 top-1.5 bg-black/75 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                    {skill.shortLabel}
                  </span>
                </div>
              </div>

              {/* Details & Actions */}
              <div className="flex min-w-0 flex-1 flex-col justify-between space-y-2.5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <h3 className="flex items-center gap-1.5 text-[13px] font-semibold text-main">
                      <Sparkles className="h-3.5 w-3.5 text-accent" />
                      {skill.name}
                    </h3>
                    <code className="border border-main bg-secondary/30 px-1.5 py-0.5 text-[10px] text-main">
                      {skill.id}
                    </code>
                  </div>

                  <p className="text-[11px] leading-relaxed text-muted">
                    {skill.description}
                  </p>

                  {/* Engine / Speed / Thermal Specs */}
                  <div className="grid grid-cols-1 gap-1 border border-main bg-secondary/15 p-2 text-[10px]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-muted">Engine</span>
                      <span className="font-medium text-main">{skill.engine}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-muted">Tốc độ</span>
                      <span className="font-medium text-main">{skill.speedRating}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-muted">Nhiệt độ / M1 8GB</span>
                      <span className="font-medium text-emerald-500">
                        {skill.thermalRating}
                      </span>
                    </div>
                  </div>

                  {skill.bestFor.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {skill.bestFor.map((tag) => (
                        <span
                          key={tag}
                          className="border border-main bg-secondary/20 px-1.5 py-0.5 text-[10px] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {skill.assets && skill.assets.length > 0 && (
                    <div className="space-y-1.5 border border-main bg-secondary/15 p-2">
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                        Tài nguyên mẫu trong Skill ({skill.assets.length})
                      </p>
                      <div className="space-y-2">
                        {skill.assets.map((asset) => (
                          <div key={asset.file} className="space-y-1">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={asset.url}
                              alt={asset.label}
                              className="w-full border border-main bg-white object-contain"
                            />
                            <div className="flex flex-wrap items-center justify-between gap-1 text-[10px]">
                              <span className="font-semibold text-main">{asset.label}</span>
                              {asset.component ? (
                                <code className="text-[9px] text-muted">{asset.component}</code>
                              ) : null}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Action buttons + SKILL.md preview */}
                <div className="space-y-2 pt-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => void handleCopyPrompt(skill)}
                      className="inline-flex items-center gap-1 bg-accent px-2.5 py-1 text-[11px] font-semibold text-white transition hover:opacity-90"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3 w-3" />
                          Đã copy prompt!
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy Prompt gọi Skill
                        </>
                      )}
                    </button>

                    {skill.sampleEpisodeId ? (
                      <button
                        type="button"
                        onClick={() => onSelectEpisode(skill.sampleEpisodeId)}
                        className="inline-flex items-center gap-1 border border-main bg-main px-2.5 py-1 text-[11px] font-semibold text-main transition hover:border-accent"
                      >
                        <ExternalLink className="h-3 w-3" />
                        Xem tập mẫu ({skill.sampleEpisodeId})
                      </button>
                    ) : null}

                    {onDeleteSkill ? (
                      <button
                        type="button"
                        disabled={deletingStyleId === skill.id}
                        onClick={() => onDeleteSkill(skill.id)}
                        className="inline-flex items-center gap-1 border border-[var(--danger-border)] bg-[var(--danger-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--danger-text)] transition hover:bg-[var(--danger-hover-bg)] disabled:opacity-50"
                      >
                        {deletingStyleId === skill.id ? (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                          <Trash2 className="h-3 w-3" />
                        )}
                        Xóa Skill
                      </button>
                    ) : null}
                  </div>

                  <details className="border border-main bg-secondary/10 p-2">
                    <summary className="flex cursor-pointer items-center gap-1 text-[10px] font-semibold text-muted hover:text-main">
                      <Layers className="h-3 w-3" />
                      Xem hướng dẫn Skill ({skill.skillPath})
                    </summary>
                    <pre className="mt-2 max-h-52 overflow-auto whitespace-pre-wrap font-mono text-[10px] leading-relaxed text-muted">
                      {skill.skillMarkdown}
                    </pre>
                  </details>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

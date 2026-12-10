"use client";

import React from "react";
import { Shapes } from "lucide-react";

import type { LeftbarNavItem } from "@/components/layout/types";
import ClassmatesEyesWidget from "@/components/doodle/ClassmatesEyesWidget";
import StickmanRoomWidget from "@/components/doodle/StickmanRoomWidget";
import StickmanClassQnaWidget from "@/components/doodle/StickmanClassQnaWidget";
import DeskDoodlesWidget from "@/components/doodle/DeskDoodlesWidget";
import DoodleCharacterStudio from "@/components/doodle/DoodleCharacterStudio";
import DoodleChildrenGallery from "@/components/doodle/DoodleChildrenAssets";

type DoodleAssetsPanelProps = {
    section: LeftbarNavItem;
};

interface AssetPackMeta {
    num: number;
    anchor: string;
    title: string;
    code: string;
    summary: string;
}

const ASSET_PACKS: AssetPackMeta[] = [
    {
        num: 1,
        anchor: "pack-1",
        title: "Khung Laptop 6 Học Sinh (12 mắt liếc theo chuột)",
        code: "ClassmatesEyesWidget",
        summary: "6 gương mặt học sinh line-art nét mực đậm (tóc bob, 3 chỏm tóc, đuôi ngựa, hai bím, tóc mái xéo, kính tròn) có 12 con ngươi liếc theo con trỏ chuột.",
    },
    {
        num: 2,
        anchor: "pack-2",
        title: "Phòng Học Stickman Parallax 3D (Phát đề parabol)",
        code: "StickmanRoomWidget",
        summary: "Phòng học nghiêng parallax 3D nhẹ, click để thầy/cô tung tờ đề bay đường cong parabol xuống bàn học sinh.",
    },
    {
        num: 3,
        anchor: "pack-3",
        title: "Lớp Học 6 Nhân Vật Hỏi Đáp (Giơ tay phát biểu)",
        code: "StickmanClassQnaWidget",
        summary: "Bộ 6 học sinh đặt câu hỏi, giơ tay phát biểu và tương tác bóng thoại trong lớp học.",
    },
    {
        num: 4,
        anchor: "pack-4",
        title: "8 Bé Ngồi Bàn Tự Chuyển Động Liên Tục",
        code: "DeskDoodlesWidget",
        summary: "8 học sinh ngồi bàn tự lật sách, gõ bàn phím, chớp mắt và thay đổi biểu cảm liên tục.",
    },
    {
        num: 5,
        anchor: "pack-5",
        title: "Xưởng Phối Nhân Vật FK Tùy Biến (DoodleCharacter)",
        code: "DoodleCharacterStudio",
        summary: "Tùy biến tóc, biểu cảm, mũ, trang phục, màu áo, đạo cụ, kính, chuyển động và bật/tắt khung xương FK 2D + Copy JSX.",
    },
    {
        num: 6,
        anchor: "pack-6",
        title: "Thư Viện 16 Nhân Vật Học Sinh Vẽ Tay (#6.1 → #6.16)",
        code: "DoodleChildrenGallery",
        summary: "16 nhân vật học sinh đầu Bezier hữu cơ, khớp tay/chân khóa chặt tọa độ (0,0) không bao giờ rời nét — mỗi bé đều có mã số riêng.",
    },
];

function AssetSectionCard({
    pack,
    children,
}: {
    pack: AssetPackMeta;
    children: React.ReactNode;
}) {
    return (
        <article
            id={pack.anchor}
            className="rounded-2xl border border-main bg-main p-5 shadow-xs space-y-4 scroll-mt-4"
        >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-dashed border-main pb-3">
                <div className="flex items-start gap-3">
                    <span className="inline-flex h-8 min-w-[40px] shrink-0 items-center justify-center rounded-xl bg-slate-900 px-2.5 font-mono text-sm font-black text-white">
                        #{pack.num}
                    </span>
                    <div>
                        <h3 className="text-base font-black text-main">
                            {pack.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-muted">
                            {pack.summary}
                        </p>
                    </div>
                </div>
                <code className="rounded-lg bg-secondary px-2.5 py-1 font-mono text-[11px] font-bold text-main">
                    {pack.code}
                </code>
            </div>

            <div className="flex w-full justify-center">{children}</div>
        </article>
    );
}

export function DoodleAssetsPanel({ section: _section }: DoodleAssetsPanelProps) {
    return (
        <div className="w-full space-y-5">
            {/* Header + Quick Number Jump Bar */}
            <div className="rounded-2xl border border-main bg-main p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                        <Shapes className="h-5 w-5 text-brand-500" />
                        <div>
                            <h2 className="text-lg font-black text-main">
                                Kho Doodle Assets (Đánh Số #1 → #6)
                            </h2>
                            <p className="text-xs text-muted">
                                Toàn bộ các bộ nhân vật &amp; widget vẽ tay tách riêng khỏi sân khấu 3D — gọi nhanh theo số #1, #2, #3... hoặc mã từng bé #6.1 → #6.16.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {ASSET_PACKS.map((pack) => (
                        <a
                            key={pack.num}
                            href={`#${pack.anchor}`}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-main bg-secondary/70 px-2.5 py-1 text-xs font-bold text-main hover:border-accent/50 transition-colors"
                        >
                            <span className="font-mono text-[11px] font-black text-brand-600 dark:text-brand-300">
                                #{pack.num}
                            </span>
                            <span className="truncate max-w-[180px]">
                                {pack.title}
                            </span>
                        </a>
                    ))}
                </div>
            </div>

            {/* #1 - #4 Interactive Widget Packs (2-column grid on wide screens) */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                <AssetSectionCard pack={ASSET_PACKS[0]}>
                    <ClassmatesEyesWidget />
                </AssetSectionCard>

                <AssetSectionCard pack={ASSET_PACKS[1]}>
                    <StickmanRoomWidget />
                </AssetSectionCard>

                <AssetSectionCard pack={ASSET_PACKS[2]}>
                    <StickmanClassQnaWidget />
                </AssetSectionCard>

                <AssetSectionCard pack={ASSET_PACKS[3]}>
                    <DeskDoodlesWidget />
                </AssetSectionCard>
            </div>

            {/* #5 Composable FK Character Studio */}
            <AssetSectionCard pack={ASSET_PACKS[4]}>
                <div className="w-full">
                    <DoodleCharacterStudio />
                </div>
            </AssetSectionCard>

            {/* #6 Full 16 Organic Children Assets (#7.1 - #7.16) */}
            <AssetSectionCard pack={ASSET_PACKS[5]}>
                <div className="w-full">
                    <DoodleChildrenGallery />
                </div>
            </AssetSectionCard>
        </div>
    );
}

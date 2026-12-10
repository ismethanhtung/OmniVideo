"use client";

import type { LeftbarNavItem } from "@/components/layout/types";
import ClassroomFilmStage from "@/components/doodle/ClassroomFilmStage";

type DoodleStudioPanelProps = {
    section: LeftbarNavItem;
};

export function DoodleStudioPanel({ section: _section }: DoodleStudioPanelProps) {
    return <ClassroomFilmStage fullViewport />;
}

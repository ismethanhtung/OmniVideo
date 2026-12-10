export function getNavigableShotIds(
    shots: Array<{ id: number }>,
    stillShotIds: number[],
): number[] {
    if (!Array.isArray(stillShotIds) || stillShotIds.length === 0) {
        return [];
    }
    const available = new Set(stillShotIds);
    const ordered: number[] = [];
    for (const shot of shots) {
        if (available.has(shot.id) && !ordered.includes(shot.id)) {
            ordered.push(shot.id);
        }
    }
    for (const id of [...stillShotIds].sort((a, b) => a - b)) {
        if (!ordered.includes(id)) {
            ordered.push(id);
        }
    }
    return ordered;
}

export function stepLightboxShotId(
    shotIds: number[],
    currentId: number,
    delta: -1 | 1,
): number {
    if (!Array.isArray(shotIds) || shotIds.length === 0) {
        return currentId;
    }
    const idx = shotIds.indexOf(currentId);
    if (idx === -1) {
        return shotIds[0];
    }
    const nextIdx = (idx + delta + shotIds.length) % shotIds.length;
    return shotIds[nextIdx];
}

export function stepLightboxSheet(
    sheetCount: number,
    currentSheet: number,
    delta: -1 | 1,
): number {
    if (!Number.isInteger(sheetCount) || sheetCount <= 1) {
        return currentSheet;
    }
    const clamped = Math.min(Math.max(1, currentSheet), sheetCount);
    return ((clamped - 1 + delta + sheetCount) % sheetCount) + 1;
}

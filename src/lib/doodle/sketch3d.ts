export interface Point2D {
    x: number;
    y: number;
}

/**
 * Ultra-fast deterministic hash returning a pseudo-random float in [-1, 1].
 * Keeps hand-drawn organic wobble 100% stable across frames (zero jitter!).
 */
export function signedNoise(seed: number): number {
    const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
    const frac = x - Math.floor(x);
    return frac * 2 - 1;
}

export function seedFromString(str: string): number {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return (h >>> 0) % 10000;
}

/**
 * Converts a straight 2D line into an organic hand-drawn quadratic Bezier path
 * ("thẳng cũng không hẳn thẳng") with subtle perpendicular ink bow.
 */
export function sketchLinePath(
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    seed: number | string,
    wobblePx = 1.4,
): string {
    const s = typeof seed === "string" ? seedFromString(seed) : seed;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 2) {
        return `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    }

    // Scale wobble smoothly so tiny distant lines stay crisp while large strokes look hand-inked
    const amp = Math.min(wobblePx, len * 0.032) * signedNoise(s);
    const nx = -dy / len;
    const ny = dx / len;
    const tBias = 0.5 + signedNoise(s + 17) * 0.14;
    const cx = x1 + dx * tBias + nx * amp;
    const cy = y1 + dy * tBias + ny * amp;

    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

/**
 * Converts any projected 2D polygon (from 3D quads/faces) into a closed hand-drawn
 * Bezier SVG path with organic slight edge bow & micro-variation at corners.
 */
export function sketchQuadPath(
    pts: Point2D[],
    seed: number | string,
    wobblePx = 1.45,
): string {
    if (pts.length < 3) return "";
    const baseSeed = typeof seed === "string" ? seedFromString(seed) : seed;

    // Micro-jitter each vertex slightly (<= 0.7px) for natural ink feel
    const jPts = pts.map((p, idx) => ({
        x: p.x + signedNoise(baseSeed + idx * 13) * 0.55,
        y: p.y + signedNoise(baseSeed + idx * 13 + 7) * 0.55,
    }));

    let d = `M ${jPts[0].x.toFixed(1)} ${jPts[0].y.toFixed(1)}`;
    for (let i = 0; i < jPts.length; i++) {
        const a = jPts[i];
        const b = jPts[(i + 1) % jPts.length];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy);
        if (len < 3) {
            d += ` L ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
            continue;
        }
        const amp = Math.min(wobblePx, len * 0.028) * signedNoise(baseSeed + i * 31 + 5);
        const nx = -dy / len;
        const ny = dx / len;
        const tMid = 0.5 + signedNoise(baseSeed + i * 31 + 19) * 0.12;
        const cx = a.x + dx * tMid + nx * amp;
        const cy = a.y + dy * tMid + ny * amp;
        d += ` Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
    }
    return `${d} Z`;
}

/**
 * Converts a geometric circle into an organic 8-segment hand-drawn Bezier loop
 * ("tròn cũng không hẳn tròn, nhưng rất nghệ thuật") — zero SVG filter overhead!
 */
export function sketchCirclePath(
    cx: number,
    cy: number,
    r: number,
    seed: number | string,
    wobbleRatio = 0.045,
): string {
    const baseSeed = typeof seed === "string" ? seedFromString(seed) : seed;
    const n = 8;
    const pts: Point2D[] = [];
    for (let i = 0; i < n; i++) {
        const ang = (i / n) * Math.PI * 2;
        const rVar = r * (1 + signedNoise(baseSeed + i * 23) * wobbleRatio);
        pts.push({
            x: cx + Math.cos(ang) * rVar,
            y: cy + Math.sin(ang) * rVar,
        });
    }

    // Smooth closed Catmull-Rom-style quadratic midpoint loop
    const mid0x = (pts[n - 1].x + pts[0].x) * 0.5;
    const mid0y = (pts[n - 1].y + pts[0].y) * 0.5;
    let d = `M ${mid0x.toFixed(1)} ${mid0y.toFixed(1)}`;
    for (let i = 0; i < n; i++) {
        const p = pts[i];
        const next = pts[(i + 1) % n];
        const mx = (p.x + next.x) * 0.5;
        const my = (p.y + next.y) * 0.5;
        d += ` Q ${p.x.toFixed(1)} ${p.y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
    }
    return `${d} Z`;
}

/**
 * Generates authentic manga / architectural fineliner ink strokes with subtle
 * corner overshoots (2-3.5px past vertices) and organic Bezier bow — recreating
 * the hand-inked aesthetic of Blender Freestyle / Grease Pencil with 0ms GPU filter cost!
 */
export function sketchOvershootPath(
    pts: Point2D[],
    seed: number | string,
    overshootPx = 2.6,
    wobblePx = 1.4,
): string {
    if (pts.length < 3) return "";
    const baseSeed = typeof seed === "string" ? seedFromString(seed) : seed;
    let d = "";

    for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % pts.length];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy);
        if (len < 4) continue;

        const ux = dx / len;
        const uy = dy / len;
        const nx = -uy;
        const ny = ux;

        // Scale overshoot gracefully on tiny distant edges
        const ovA = Math.min(overshootPx, len * 0.12) * (0.55 + Math.abs(signedNoise(baseSeed + i * 19)) * 0.65);
        const ovB = Math.min(overshootPx, len * 0.12) * (0.55 + Math.abs(signedNoise(baseSeed + i * 29 + 3)) * 0.65);

        const sx = a.x - ux * ovA;
        const sy = a.y - uy * ovA;
        const ex = b.x + ux * ovB;
        const ey = b.y + uy * ovB;

        const amp = Math.min(wobblePx, len * 0.03) * signedNoise(baseSeed + i * 37 + 11);
        const mx = (a.x + b.x) * 0.5 + nx * amp;
        const my = (a.y + b.y) * 0.5 + ny * amp;

        d += `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)} `;
    }

    return d.trim();
}

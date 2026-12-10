"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
    Play,
    Pause,
    Camera,
    RotateCcw,
    BookOpen,
    ChevronDown,
    ChevronUp,
    Move3d,
    Film,
    ZoomIn,
    ZoomOut,
    Eye,
    EyeOff,
    CloudRain,
    Sun,
    Moon,
    SlidersHorizontal,
} from "lucide-react";
import {
    Vec3,
    Camera3D,
    CameraPresetId,
    CAMERA_PRESETS,
    FILM_DURATION,
    MIN_ORBIT_ZOOM,
    MAX_ORBIT_ZOOM,
    TEN_STUDENTS,
    project3D,
    projectQuad,
    projectAxisBox,
    computePlaneAffineMatrix,
    solveTeacherAtTime,
    solveCamera3D,
    lerp,
    smoothstep,
} from "@/lib/doodle/classroom3d";
import {
    WORLD_GROUND_EXTENT,
    WORLD_BUILDINGS,
    WORLD_TREES,
    WORLD_FLOWERS,
    WORLD_BENCHES,
    WORLD_LAMPS,
    WORLD_VEHICLES,
    WORLD_CLOUDS,
    WorldBuilding,
    WorldVehicleState,
    solveVehicleAtTime,
} from "@/lib/doodle/world3d";
import {
    renderVolumetricStudent3D,
    renderVolumetricTeacher3D,
} from "./character3d";
import { buildSunsetAlleyDistrict } from "./alleyDistrict3d";
import { ALLEY_ORIGIN_X } from "@/lib/doodle/alley3d";
import { getLocomotiveStateAtTime } from "@/lib/doodle/train3d";
import {
    buildTrainTrackGroundLayer,
    buildTrainWorld3D,
} from "./world/TrainWorld3D";
import {
    sketchCirclePath,
    sketchOvershootPath,
    sketchQuadPath,
} from "@/lib/doodle/sketch3d";
import {
    buildCastShadowQuad,
    computeCelestialState,
    type CelestialState,
    type ExpressiveMood,
} from "@/lib/doodle/worldSim";
import { buildVolumetricTree3D } from "./world/Tree3D";
import {
    RainWeatherOverlay,
    SkyCelestialAndBirds,
} from "./world/WeatherSky3D";
import { buildAutonomousNpcs3D } from "./world/NpcCrowd3D";
import { buildMultiLevelStructures3D } from "./world/WorldElevations3D";
import {
    buildCraftedWorldEntities3D,
    buildNatureGroundLayer,
    buildNatureLandmarks3D,
} from "./world/NatureWorld3D";
import { buildExpressiveStickman3D } from "./world/SketchFace3D";
import {
    createInitialFreeAnimals,
    createInitialFreeNpcs,
    createInitialFreeVehicles,
    stepFreeAnimals,
    stepFreeNpcs,
    stepFreeVehicles,
    type FreeAnimalAgent,
    type FreeNpcAgent,
    type FreeVehicleAgent,
} from "@/lib/doodle/freeAgents";

const INK = "var(--text-primary)";

interface RenderItem {
    key: string;
    depth: number;
    node: React.ReactNode;
}

/**
 * Draws a 3D projected wooden desk (top, slim rim apron, 4 legs) + optional landed exam paper.
 */
function renderDesk3D(
    cx: number,
    cz: number,
    w: number,
    d: number,
    h: number,
    cam: Camera3D,
    hasPaper: boolean,
    isTeacherDesk = false,
    papersStackCount = 0,
): React.ReactNode {
    const hw = w / 2;
    const hd = d / 2;
    const topPts: Vec3[] = [
        { x: cx - hw, y: h, z: cz - hd },
        { x: cx + hw, y: h, z: cz - hd },
        { x: cx + hw, y: h, z: cz + hd },
        { x: cx - hw, y: h, z: cz + hd },
    ];
    const railH = isTeacherDesk ? h * 0.42 : h * 0.72;
    const frontPts: Vec3[] = [
        { x: cx - hw, y: h, z: cz + hd },
        { x: cx + hw, y: h, z: cz + hd },
        { x: cx + hw, y: railH, z: cz + hd },
        { x: cx - hw, y: railH, z: cz + hd },
    ];
    const backPts: Vec3[] = [
        { x: cx - hw, y: h, z: cz - hd },
        { x: cx + hw, y: h, z: cz - hd },
        { x: cx + hw, y: railH, z: cz - hd },
        { x: cx - hw, y: railH, z: cz - hd },
    ];

    const topQ = projectQuad(topPts, cam);
    if (!topQ.visible) return null;
    const frontQ = projectQuad(frontPts, cam);
    const backQ = projectQuad(backPts, cam);

    const legs: [Vec3, Vec3][] = [
        [
            { x: cx - hw + 0.06, y: h, z: cz - hd + 0.05 },
            { x: cx - hw + 0.06, y: 0, z: cz - hd + 0.05 },
        ],
        [
            { x: cx + hw - 0.06, y: h, z: cz - hd + 0.05 },
            { x: cx + hw - 0.06, y: 0, z: cz - hd + 0.05 },
        ],
        [
            { x: cx - hw + 0.06, y: h, z: cz + hd - 0.05 },
            { x: cx - hw + 0.06, y: 0, z: cz + hd - 0.05 },
        ],
        [
            { x: cx + hw - 0.06, y: h, z: cz + hd - 0.05 },
            { x: cx + hw - 0.06, y: 0, z: cz + hd - 0.05 },
        ],
    ];

    const paperQ = hasPaper
        ? projectQuad(
              [
                  { x: cx - 0.22, y: h + 0.015, z: cz - 0.14 },
                  { x: cx + 0.22, y: h + 0.015, z: cz - 0.12 },
                  { x: cx + 0.2, y: h + 0.015, z: cz + 0.16 },
                  { x: cx - 0.24, y: h + 0.015, z: cz + 0.14 },
              ],
              cam,
          )
        : null;

    const vaseBase = isTeacherDesk
        ? project3D({ x: cx + hw * 0.55, y: h, z: cz - 0.06 }, cam)
        : null;

    const viewingFromBelow = cam.pos.y < h;

    const legsNode = legs.map(([a, b], idx) => {
        const pa = project3D(a, cam);
        const pb = project3D(b, cam);
        if (!pa.visible || !pb.visible) return null;
        return (
            <line
                key={idx}
                x1={pa.x}
                y1={pa.y}
                x2={pb.x}
                y2={pb.y}
                stroke={INK}
                strokeWidth={Math.max(1.1, Math.min(2.6, pa.scale * 0.025))}
                strokeLinecap="round"
            />
        );
    });

    const topNode = (
        <path
            d={sketchQuadPath(topQ.pts2D, `desk-${cx}-${cz}`, 0.9)}
            fill={isTeacherDesk ? "#D9B48F" : "#EDD7BD"}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
        />
    );

    return (
        <g>
            {!viewingFromBelow && legsNode}
            {backQ.visible && backQ.avgDepth > frontQ.avgDepth && (
                <polygon
                    points={backQ.pointsStr}
                    fill={isTeacherDesk ? "#C49A76" : "#DFC3A5"}
                    stroke={INK}
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                />
            )}
            {frontQ.visible && (
                <polygon
                    points={frontQ.pointsStr}
                    fill={isTeacherDesk ? "#B78C67" : "#D4B391"}
                    stroke={INK}
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                />
            )}
            {topNode}
            {viewingFromBelow && legsNode}

            {!viewingFromBelow && paperQ && paperQ.visible && (
                <polygon
                    points={paperQ.pointsStr}
                    fill="#FFFFFF"
                    stroke={INK}
                    strokeWidth="1.1"
                />
            )}

            {!viewingFromBelow && isTeacherDesk && papersStackCount > 0 && (() => {
                const stQ = projectQuad(
                    [
                        { x: cx - 0.45, y: h + 0.05, z: cz - 0.16 },
                        { x: cx - 0.05, y: h + 0.05, z: cz - 0.14 },
                        { x: cx - 0.08, y: h + 0.05, z: cz + 0.18 },
                        { x: cx - 0.48, y: h + 0.05, z: cz + 0.16 },
                    ],
                    cam,
                );
                return stQ.visible ? (
                    <polygon
                        points={stQ.pointsStr}
                        fill="#FFFFFF"
                        stroke={INK}
                        strokeWidth="1.3"
                    />
                ) : null;
            })()}
            {!viewingFromBelow && isTeacherDesk && vaseBase && vaseBase.visible && (
                <g
                    transform={`translate(${vaseBase.x.toFixed(1)}, ${vaseBase.y.toFixed(1)}) scale(${(vaseBase.scale / 85).toFixed(3)})`}
                >
                    <path
                        d="M -6 0 L -4 -14 L 4 -14 L 6 0 Z"
                        fill="#88BDA4"
                        stroke={INK}
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                    />
                    <line x1="-2" y1="-14" x2="-5" y2="-24" stroke="#395953" strokeWidth="1.5" />
                    <line x1="2" y1="-14" x2="5" y2="-23" stroke="#395953" strokeWidth="1.5" />
                    <circle cx="-5" cy="-25" r="3.5" fill="#F28B82" stroke={INK} strokeWidth="1.1" />
                    <circle cx="5" cy="-24" r="3.5" fill="#FCD22D" stroke={INK} strokeWidth="1.1" />
                </g>
            )}
        </g>
    );
}

/**
 * Renders a 3D City Building / Skyscraper with backface-culled facades, window strips, and rooftop details.
 */
function renderBuilding3D(
    b: WorldBuilding,
    cam: Camera3D,
    celestial: CelestialState,
    strokeScale = 1,
    shadowIntensity = 1,
): RenderItem | null {
    const cx = (b.x0 + b.x1) * 0.5;
    const cz = (b.z0 + b.z1) * 0.5;
    const centerP = project3D({ x: cx, y: b.height * 0.45, z: cz }, cam);
    if (!centerP.visible) return null;

    const faces = projectAxisBox(b.x0, b.x1, 0, b.height, b.z0, b.z1, cam, b.colors);
    if (faces.length === 0) return null;

    // Physically accurate Convex-Hull Sun/Moon Cast Shadow anchored flush to building base!
    const shQuad = projectQuad(
        buildCastShadowQuad(b.x0, b.x1, b.height, b.z0, b.z1, celestial.shadowSkew, 0.015),
        cam,
    );
    const shOpacity = Math.min(0.65, celestial.shadowSkew.opacity * 0.78 * shadowIntensity);

    // Project subtle 3D window bands on visible vertical facades
    const windowBands: React.ReactNode[] = [];
    const floors = Math.max(2, Math.floor(b.height / 2.6));
    const visibleIds = new Set(faces.map((f) => f.id));

    for (let fl = 1; fl <= floors; fl++) {
        const yBot = fl * 2.3 - 1.1;
        const yTop = yBot + 1.05;
        if (yTop >= b.height - 0.4) continue;

        if (visibleIds.has("front")) {
            const wq = projectQuad(
                [
                    { x: b.x0 + 0.65, y: yTop, z: b.z1 + 0.02 },
                    { x: b.x1 - 0.65, y: yTop, z: b.z1 + 0.02 },
                    { x: b.x1 - 0.65, y: yBot, z: b.z1 + 0.02 },
                    { x: b.x0 + 0.65, y: yBot, z: b.z1 + 0.02 },
                ],
                cam,
            );
            if (wq.visible) {
                windowBands.push(
                    <polygon
                        key={`${b.id}-wf-${fl}`}
                        points={wq.pointsStr}
                        fill={b.windowColor}
                        fillOpacity="0.65"
                        stroke={INK}
                        strokeOpacity="0.35"
                        strokeWidth="0.7"
                    />,
                );
            }
        }
        if (visibleIds.has("right")) {
            const wq = projectQuad(
                [
                    { x: b.x1 + 0.02, y: yTop, z: b.z1 - 0.65 },
                    { x: b.x1 + 0.02, y: yTop, z: b.z0 + 0.65 },
                    { x: b.x1 + 0.02, y: yBot, z: b.z0 + 0.65 },
                    { x: b.x1 + 0.02, y: yBot, z: b.z1 - 0.65 },
                ],
                cam,
            );
            if (wq.visible) {
                windowBands.push(
                    <polygon
                        key={`${b.id}-wr-${fl}`}
                        points={wq.pointsStr}
                        fill={b.windowColor}
                        fillOpacity="0.58"
                        stroke={INK}
                        strokeOpacity="0.35"
                        strokeWidth="0.7"
                    />,
                );
            }
        }
        if (visibleIds.has("left")) {
            const wq = projectQuad(
                [
                    { x: b.x0 - 0.02, y: yTop, z: b.z0 + 0.65 },
                    { x: b.x0 - 0.02, y: yTop, z: b.z1 - 0.65 },
                    { x: b.x0 - 0.02, y: yBot, z: b.z1 - 0.65 },
                    { x: b.x0 - 0.02, y: yBot, z: b.z0 + 0.65 },
                ],
                cam,
            );
            if (wq.visible) {
                windowBands.push(
                    <polygon
                        key={`${b.id}-wl-${fl}`}
                        points={wq.pointsStr}
                        fill={b.windowColor}
                        fillOpacity="0.55"
                        stroke={INK}
                        strokeOpacity="0.35"
                        strokeWidth="0.7"
                    />,
                );
            }
        }
        if (visibleIds.has("back")) {
            const wq = projectQuad(
                [
                    { x: b.x1 - 0.65, y: yTop, z: b.z0 - 0.02 },
                    { x: b.x0 + 0.65, y: yTop, z: b.z0 - 0.02 },
                    { x: b.x0 + 0.65, y: yBot, z: b.z0 - 0.02 },
                    { x: b.x1 - 0.65, y: yBot, z: b.z0 - 0.02 },
                ],
                cam,
            );
            if (wq.visible) {
                windowBands.push(
                    <polygon
                        key={`${b.id}-wb-${fl}`}
                        points={wq.pointsStr}
                        fill={b.windowColor}
                        fillOpacity="0.5"
                        stroke={INK}
                        strokeOpacity="0.35"
                        strokeWidth="0.7"
                    />,
                );
            }
        }
    }

    // Optional Rooftop Antenna or Penthouse Box
    const roofExtras: React.ReactNode[] = [];
    if (b.hasAntenna) {
        const a0 = project3D({ x: cx, y: b.height, z: cz }, cam);
        const a1 = project3D({ x: cx, y: b.height + 3.2, z: cz }, cam);
        if (a0.visible && a1.visible) {
            roofExtras.push(
                <g key={`${b.id}-ant`}>
                    <line x1={a0.x} y1={a0.y} x2={a1.x} y2={a1.y} stroke={INK} strokeWidth="1.4" />
                    <circle cx={a1.x} cy={a1.y} r="2.2" fill="#E07A5F" />
                </g>,
            );
        }
    }
    if (b.hasRoofBox) {
        const rFaces = projectAxisBox(
            cx - 1.2,
            cx + 1.2,
            b.height,
            b.height + 1.4,
            cz - 1.2,
            cz + 1.2,
            cam,
            {
                top: b.colors.top,
                front: b.colors.front,
                back: b.colors.back,
                left: b.colors.left,
                right: b.colors.right,
            },
        );
        rFaces.forEach((rf) =>
            roofExtras.push(
                <polygon
                    key={`${b.id}-rb-${rf.id}`}
                    points={rf.pointsStr}
                    fill={rf.fill}
                    stroke={INK}
                    strokeWidth="1"
                    strokeLinejoin="round"
                />,
            ),
        );
    }

    return {
        key: b.id,
        depth: centerP.depth,
        node: (
            <g>
                {shQuad.visible && shOpacity > 0.01 && (
                    <polygon
                        points={shQuad.pointsStr}
                        fill="#181C22"
                        opacity={shOpacity}
                    />
                )}
                {faces.map((f) => (
                    <g key={`${b.id}-${f.id}`}>
                        <path
                            d={sketchQuadPath(f.pts2D, `${b.id}-${f.id}`, 1.35)}
                            fill={f.fill}
                        />
                        <path
                            d={sketchOvershootPath(f.pts2D, `${b.id}-ov-${f.id}`, 2.6, 1.35)}
                            fill="none"
                            stroke={INK}
                            strokeWidth={(1.4 * strokeScale).toFixed(2)}
                            strokeLinecap="round"
                        />
                    </g>
                ))}
                {windowBands}
                {roofExtras}
            </g>
        ),
    };
}

/**
 * Renders an animated 3D Vehicle (car / taxi / bus) with 3D body prism + cabin prism + wheels!
 */
function renderVehicle3D(v: WorldVehicleState, cam: Camera3D): RenderItem | null {
    const pCenter = project3D(v.center, cam);
    if (!pCenter.visible) return null;

    const { config: c, x0, x1, z0, z1 } = v;
    const bodyH = c.isBus ? c.height : c.height * 0.56;
    const bodyFaces = projectAxisBox(x0, x1, 0.22, bodyH, z0, z1, cam, {
        top: c.bodyColor,
        bottom: "#3A332E",
        front: c.bodyColor,
        back: c.bodyColor,
        left: c.bodyColor,
        right: c.bodyColor,
    });

    // Upper cabin prism for cars
    const cabinInsetX = c.axis === "x" ? c.length * 0.22 : 0.14;
    const cabinInsetZ = c.axis === "z" ? c.length * 0.22 : 0.14;
    const cabinFaces = !c.isBus
        ? projectAxisBox(
              x0 + cabinInsetX,
              x1 - cabinInsetX,
              bodyH,
              c.height,
              z0 + cabinInsetZ,
              z1 - cabinInsetZ,
              cam,
              {
                  top: c.bodyColor,
                  front: c.cabinColor,
                  back: c.cabinColor,
                  left: c.cabinColor,
                  right: c.cabinColor,
              },
          )
        : [];

    // 4 wheels
    const wheelPts: Vec3[] = [
        { x: x0 + 0.35, y: 0.24, z: z0 },
        { x: x1 - 0.35, y: 0.24, z: z0 },
        { x: x0 + 0.35, y: 0.24, z: z1 },
        { x: x1 - 0.35, y: 0.24, z: z1 },
    ];

    return {
        key: c.id,
        depth: pCenter.depth,
        node: (
            <g>
                {wheelPts.map((wp, idx) => {
                    const pw = project3D(wp, cam);
                    if (!pw.visible) return null;
                    return (
                        <circle
                            key={idx}
                            cx={pw.x}
                            cy={pw.y}
                            r={Math.max(1.8, pw.scale * 0.22)}
                            fill="#2C302E"
                            stroke={INK}
                            strokeWidth="1"
                        />
                    );
                })}
                {bodyFaces.map((f) => (
                    <polygon
                        key={`b-${f.id}`}
                        points={f.pointsStr}
                        fill={f.fill}
                        stroke={INK}
                        strokeWidth="1.2"
                        strokeLinejoin="round"
                    />
                ))}
                {cabinFaces.map((f) => (
                    <polygon
                        key={`c-${f.id}`}
                        points={f.pointsStr}
                        fill={f.fill}
                        stroke={INK}
                        strokeWidth="1.1"
                        strokeLinejoin="round"
                    />
                ))}
            </g>
        ),
    };
}

interface ClassroomFilmStageProps {
    fullViewport?: boolean;
    headerExtra?: React.ReactNode;
}

export default function ClassroomFilmStage({
    fullViewport = false,
    headerExtra,
}: ClassroomFilmStageProps) {
    const [playing, setPlaying] = useState(true);
    // Endless free-roaming simulation time (NO 24s reset!)
    const [simTime, setSimTime] = useState(0);
    const [speed, setSpeed] = useState<0.5 | 1 | 1.5>(1);
    const [cameraPreset, setCameraPreset] = useState<CameraPresetId>("alley-hero");
    const [alwaysCutaway, setAlwaysCutaway] = useState(true);
    // Live 24-hour Day/Night Sun & Moon Cycle (starts at Golden Sunset 17.4h) + Rain toggle
    const [dayHour, setDayHour] = useState(17.4);
    const [autoDayCycle, setAutoDayCycle] = useState(true);
    const [isRaining, setIsRaining] = useState(false);

    // Live Studio Toolbox Settings (line thickness, shadow intensity, NPC mood preview)
    const [showToolbox, setShowToolbox] = useState(false);
    const [strokeScale, setStrokeScale] = useState(1.0);
    const [shadowIntensity, setShadowIntensity] = useState(1.0);
    const [npcMoodOverride, setNpcMoodOverride] = useState<ExpressiveMood | "auto">("auto");

    // COMPLETELY UNCLAMPED 360°×360° Free Orbit + Smooth Distance Zoom + Free-Roam Target Pan!
    const [dragMode, setDragMode] = useState<"orbit" | "fly">("orbit");
    const [orbitYaw, setOrbitYaw] = useState(0);
    const [orbitPitch, setOrbitPitch] = useState(0);
    const [orbitZoom, setOrbitZoom] = useState(1);
    const [panOffset, setPanOffset] = useState<Vec3>({ x: 0, y: 0, z: 0 });

    const time = simTime % FILM_DURATION;
    const celestial = computeCelestialState(dayHour, isRaining);

    // Stateful Autonomous Free-Roaming AI Agents (NPCs + Animals + Intersection-Turning Vehicles!)
    const freeNpcsRef = useRef<FreeNpcAgent[] | null>(null);
    const freeVehiclesRef = useRef<FreeVehicleAgent[] | null>(null);
    const freeAnimalsRef = useRef<FreeAnimalAgent[] | null>(null);
    if (!freeNpcsRef.current) freeNpcsRef.current = createInitialFreeNpcs();
    if (!freeVehiclesRef.current) freeVehiclesRef.current = createInitialFreeVehicles();
    if (!freeAnimalsRef.current) freeAnimalsRef.current = createInitialFreeAnimals();

    const stageRef = useRef<HTMLDivElement>(null);
    const dragRef = useRef<{
        active: boolean;
        mode: "orbit" | "pan";
        x: number;
        y: number;
    }>({
        active: false,
        mode: "orbit",
        x: 0,
        y: 0,
    });
    const gestureBaseZoomRef = useRef<number>(1);

    const [showSkillDoc, setShowSkillDoc] = useState(false);

    useEffect(() => {
        if (!playing) return;
        let rafId = 0;
        let last = performance.now();
        // Throttled 30fps endless world loop keeps MacBook Air M1 ice-cold!
        const step = (now: number) => {
            const elapsed = now - last;
            if (elapsed >= 33) {
                const dt = Math.min(0.06, elapsed / 1000);
                last = now;
                if (freeNpcsRef.current) {
                    stepFreeNpcs(freeNpcsRef.current, dt * speed, isRaining);
                }
                if (freeVehiclesRef.current) {
                    stepFreeVehicles(freeVehiclesRef.current, dt * speed);
                }
                if (freeAnimalsRef.current) {
                    stepFreeAnimals(freeAnimalsRef.current, dt * speed);
                }
                setSimTime((prev) => prev + dt * speed);
                if (autoDayCycle) {
                    // 1 full 24h day-night cycle every ~120s (smooth, cinematic Sun -> Sunset -> Moon -> Dawn)
                    setDayHour((h) => (h + dt * 0.2 * speed) % 24);
                }
            }
            rafId = requestAnimationFrame(step);
        };
        rafId = requestAnimationFrame(step);
        return () => cancelAnimationFrame(rafId);
    }, [playing, speed, autoDayCycle, isRaining]);

    // Native non-passive listeners for Mac 2-finger pinch-to-zoom (wheel ctrlKey + Safari gesture events)
    useEffect(() => {
        const el = stageRef.current;
        if (!el) return;

        const handleWheel = (e: WheelEvent) => {
            // macOS trackpad 2-finger pinch fires WheelEvent with ctrlKey === true!
            // Also supports Alt/Meta + wheel for desktop mice.
            if (e.ctrlKey || e.metaKey || e.altKey) {
                e.preventDefault();
                const zoomFactor = Math.exp(-e.deltaY * 0.011);
                setOrbitZoom((z) =>
                    Math.max(
                        MIN_ORBIT_ZOOM,
                        Math.min(MAX_ORBIT_ZOOM, z * zoomFactor),
                    ),
                );
            }
        };

        const handleGestureStart = (e: Event) => {
            e.preventDefault();
            gestureBaseZoomRef.current = orbitZoom;
        };

        const handleGestureChange = (e: Event) => {
            e.preventDefault();
            const scale = (e as unknown as { scale?: number }).scale ?? 1;
            setOrbitZoom(
                Math.max(
                    MIN_ORBIT_ZOOM,
                    Math.min(MAX_ORBIT_ZOOM, gestureBaseZoomRef.current * scale),
                ),
            );
        };

        el.addEventListener("wheel", handleWheel, { passive: false });
        el.addEventListener("gesturestart", handleGestureStart, { passive: false });
        el.addEventListener("gesturechange", handleGestureChange, { passive: false });
        return () => {
            el.removeEventListener("wheel", handleWheel);
            el.removeEventListener("gesturestart", handleGestureStart);
            el.removeEventListener("gesturechange", handleGestureChange);
        };
    }, [orbitZoom]);

    // WASD / Arrow Keys Free-Roam Camera Movement anywhere in the 3D World!
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            const tag = (e.target as HTMLElement | null)?.tagName;
            if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
            const step = 1.4 / Math.max(0.35, orbitZoom);
            const yawRad = (orbitYaw * Math.PI) / 180;
            const fwdX = -Math.sin(yawRad);
            const fwdZ = -Math.cos(yawRad);
            const rightX = Math.cos(yawRad);
            const rightZ = -Math.sin(yawRad);

            if (e.key === "w" || e.key === "W" || e.key === "ArrowUp") {
                setPanOffset((p) => ({ ...p, x: p.x + fwdX * step, z: p.z + fwdZ * step }));
            } else if (e.key === "s" || e.key === "S" || e.key === "ArrowDown") {
                setPanOffset((p) => ({ ...p, x: p.x - fwdX * step, z: p.z - fwdZ * step }));
            } else if (e.key === "a" || e.key === "A" || e.key === "ArrowLeft") {
                setPanOffset((p) => ({ ...p, x: p.x - rightX * step, z: p.z - rightZ * step }));
            } else if (e.key === "d" || e.key === "D" || e.key === "ArrowRight") {
                setPanOffset((p) => ({ ...p, x: p.x + rightX * step, z: p.z + rightZ * step }));
            } else if (e.key === "e" || e.key === "E") {
                setPanOffset((p) => ({ ...p, y: p.y + step * 0.7 }));
            } else if (e.key === "q" || e.key === "Q") {
                setPanOffset((p) => ({ ...p, y: Math.max(-2, p.y - step * 0.7) }));
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [orbitYaw, orbitZoom]);

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        const isPan = dragMode === "fly" || e.button === 2 || e.shiftKey;
        dragRef.current = {
            active: true,
            mode: isPan ? "pan" : "orbit",
            x: e.clientX,
            y: e.clientY,
        };
        e.currentTarget.setPointerCapture(e.pointerId);
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!dragRef.current.active) return;
        const dx = e.clientX - dragRef.current.x;
        const dy = e.clientY - dragRef.current.y;
        dragRef.current.x = e.clientX;
        dragRef.current.y = e.clientY;

        if (dragRef.current.mode === "pan") {
            // Free-roam pan camera target anywhere across the world!
            const panSpeed = 0.035 / Math.max(0.25, orbitZoom);
            const yawRad = (orbitYaw * Math.PI) / 180;
            const rightX = Math.cos(yawRad);
            const rightZ = -Math.sin(yawRad);
            const fwdX = -Math.sin(yawRad);
            const fwdZ = -Math.cos(yawRad);
            setPanOffset((p) => ({
                x: p.x - dx * rightX * panSpeed + dy * fwdX * panSpeed,
                y: p.y,
                z: p.z - dx * rightZ * panSpeed + dy * fwdZ * panSpeed,
            }));
            return;
        }

        // UNCLAMPED 360°×360° full-sphere rotation (horizontal, vertical, overhead, underneath!)
        setOrbitYaw((y) => y - dx * 0.38);
        setOrbitPitch((p) => p + dy * 0.34);
    };

    const handlePointerUp = () => {
        dragRef.current.active = false;
    };

    const adjustZoom = (mult: number) => {
        setOrbitZoom((z) =>
            Math.max(MIN_ORBIT_ZOOM, Math.min(MAX_ORBIT_ZOOM, z * mult)),
        );
    };

    const teacher = solveTeacherAtTime(time);
    const liveTrainFocus = getLocomotiveStateAtTime(simTime);
    const { camera, activeShotLabel } = solveCamera3D(
        cameraPreset,
        time,
        teacher,
        orbitYaw,
        orbitPitch,
        orbitZoom,
        panOffset,
        liveTrainFocus,
    );

    const camUnderground = camera.pos.y < 0;
    const distToRoom = Math.hypot(
        camera.pos.x,
        camera.pos.y - 1.5,
        camera.pos.z - 0.5,
    );
    const cutawayMode = alwaysCutaway || distToRoom < 18;

    // ─── 1. WORLD GROUND, ROADS, PARK & CLASSROOM FLOOR ───
    const G = WORLD_GROUND_EXTENT;
    const worldGroundQ = projectQuad(
        [
            { x: -G, y: -0.04, z: -G },
            { x: G, y: -0.04, z: -G },
            { x: G, y: -0.04, z: G },
            { x: -G, y: -0.04, z: G },
        ],
        camera,
    );
    const courtyardPadQ = projectQuad(
        [
            { x: -10.2, y: -0.02, z: -10.2 },
            { x: 8.6, y: -0.02, z: -10.2 },
            { x: 8.6, y: -0.02, z: 10.2 },
            { x: -10.2, y: -0.02, z: 10.2 },
        ],
        camera,
    );
    const yardGardenQ = projectQuad(
        [
            { x: -9.8, y: -0.01, z: -7.5 },
            { x: -5.2, y: -0.01, z: -7.5 },
            { x: -5.2, y: -0.01, z: 8.5 },
            { x: -9.8, y: -0.01, z: 8.5 },
        ],
        camera,
    );
    const parkLawnQ = projectQuad(
        [
            { x: 9.0, y: -0.015, z: -10.0 },
            { x: 23.2, y: -0.015, z: -10.0 },
            { x: 23.2, y: -0.015, z: 9.8 },
            { x: 9.0, y: -0.015, z: 9.8 },
        ],
        camera,
    );
    const parkPondQ = projectQuad(
        [
            { x: 13.4, y: -0.005, z: -2.4 },
            { x: 18.0, y: -0.005, z: -2.4 },
            { x: 18.0, y: -0.005, z: 2.8 },
            { x: 13.4, y: -0.005, z: 2.8 },
        ],
        camera,
    );

    // 3D City Roads
    const westRoadQ = projectQuad(
        [
            { x: -16.5, y: -0.015, z: -38 },
            { x: -10.5, y: -0.015, z: -38 },
            { x: -10.5, y: -0.015, z: 38 },
            { x: -16.5, y: -0.015, z: 38 },
        ],
        camera,
    );
    const southRoadQ = projectQuad(
        [
            { x: -38, y: -0.012, z: 10.5 },
            { x: 38, y: -0.012, z: 10.5 },
            { x: 38, y: -0.012, z: 16.5 },
            { x: -38, y: -0.012, z: 16.5 },
        ],
        camera,
    );
    const northRoadQ = projectQuad(
        [
            { x: -38, y: -0.012, z: -17.5 },
            { x: 38, y: -0.012, z: -17.5 },
            { x: 38, y: -0.012, z: -12.5 },
            { x: -38, y: -0.012, z: -12.5 },
        ],
        camera,
    );

    const alleyRoadPadQ = projectQuad(
        [
            { x: ALLEY_ORIGIN_X - 3.4, y: -0.008, z: -22 },
            { x: ALLEY_ORIGIN_X + 3.4, y: -0.008, z: -22 },
            { x: ALLEY_ORIGIN_X + 3.4, y: -0.008, z: 10.5 },
            { x: ALLEY_ORIGIN_X - 3.4, y: -0.008, z: 10.5 },
        ],
        camera,
    );

    const floorQuad = projectQuad(
        [
            { x: -5.2, y: 0, z: -4.8 },
            { x: 5.2, y: 0, z: -4.8 },
            { x: 5.2, y: 0, z: 6.2 },
            { x: -5.2, y: 0, z: 6.2 },
        ],
        camera,
    );
    const sunPatch1 = projectQuad(
        [
            { x: -4.8, y: 0.01, z: -3.0 },
            { x: -0.4, y: 0.01, z: -2.6 },
            { x: -0.4, y: 0.01, z: 0.6 },
            { x: -4.8, y: 0.01, z: 0.2 },
        ],
        camera,
    );
    const sunPatch2 = projectQuad(
        [
            { x: -4.8, y: 0.01, z: 1.6 },
            { x: -0.4, y: 0.01, z: 2.0 },
            { x: -0.4, y: 0.01, z: 5.0 },
            { x: -4.8, y: 0.01, z: 4.6 },
        ],
        camera,
    );

    // ─── 2. UNIFIED DEPTH-SORTED 3D WORLD & CLASSROOM RENDERABLES ───
    const renderables: RenderItem[] = [];

    // 2A. 3D Drifting Clouds in the Sky (endless simTime — never resets!)
    for (const cl of WORLD_CLOUDS) {
        const cx = ((((cl.baseX + simTime * cl.speed + 40) % 80) + 80) % 80) - 40;
        const cp = project3D({ x: cx, y: cl.y, z: cl.z }, camera);
        if (!cp.visible) continue;
        renderables.push({
            key: cl.id,
            depth: cp.depth + 25,
            node: (
                <g opacity="0.82">
                    <ellipse
                        cx={cp.x}
                        cy={cp.y}
                        rx={Math.max(12, cp.scale * cl.rx)}
                        ry={Math.max(5, cp.scale * cl.ry)}
                        fill="#FFFFFF"
                    />
                    <ellipse
                        cx={cp.x - cp.scale * cl.rx * 0.45}
                        cy={cp.y + cp.scale * cl.ry * 0.15}
                        rx={Math.max(8, cp.scale * cl.rx * 0.55)}
                        ry={Math.max(4, cp.scale * cl.ry * 0.7)}
                        fill="#FFFFFF"
                    />
                </g>
            ),
        });
    }

    // 2B. 3D Skyscrapers & City Buildings (with physically accurate convex-hull Sun/Moon shadows)
    for (const b of WORLD_BUILDINGS) {
        const item = renderBuilding3D(b, camera, celestial, strokeScale, shadowIntensity);
        if (item) renderables.push(item);
    }

    const alleyDistrict = buildSunsetAlleyDistrict(camera, simTime);
    if (alleyDistrict) renderables.push(alleyDistrict);

    // 2B-2. Multi-Level World Elevations (Skybridge Overpass, Park Terrace & Volumetric Night Streetlamps!)
    renderables.push(...buildMultiLevelStructures3D(camera, celestial));

    // 2B-2b. Vast Nature Landmarks + 20 Crafted 3D World Entities + 3D Scenic Railway & Articulated Train!
    renderables.push(...buildNatureLandmarks3D(camera, celestial, simTime, strokeScale));
    renderables.push(...buildCraftedWorldEntities3D(camera, celestial, simTime, strokeScale));
    renderables.push(...buildTrainWorld3D(camera, celestial, simTime, strokeScale, shadowIntensity));

    // 2B-2c. Autonomous Roaming 3D Animals (Dogs with wagging tails, Cats, Swimming Ducks!)
    for (const an of freeAnimalsRef.current) {
        const pAn = project3D({ x: an.x, y: 0.3, z: an.z }, camera);
        if (!pAn.visible) continue;
        const tailWag = Math.sin(simTime * 10 + an.x) * 4;
        const bodyR = Math.max(4, pAn.scale * (an.kind === "dog" ? 0.34 : 0.24));
        const headP = project3D(
            { x: an.x + an.facingX * 0.32, y: 0.42, z: an.z + an.facingZ * 0.32 },
            camera,
        );
        renderables.push({
            key: an.id,
            depth: pAn.depth,
            node: (
                <g>
                    <ellipse cx={pAn.x} cy={pAn.y} rx={bodyR} ry={bodyR * 0.65} fill={an.color} stroke={INK} strokeWidth="1.3" />
                    <line
                        x1={pAn.x - bodyR * 0.8}
                        y1={pAn.y}
                        x2={pAn.x - bodyR * 1.25}
                        y2={pAn.y - 4 + tailWag}
                        stroke={INK}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    />
                    {headP.visible && (
                        <circle
                            cx={headP.x}
                            cy={headP.y}
                            r={bodyR * 0.68}
                            fill={an.color}
                            stroke={INK}
                            strokeWidth="1.3"
                        />
                    )}
                </g>
            ),
        });
    }

    // 2B-3. Stateful Autonomous Free-Roaming NPC Citizens (randomly wander anywhere across the continent!)
    for (const npc of freeNpcsRef.current) {
        const dist = Math.hypot(camera.pos.x - npc.pos.x, camera.pos.z - npc.pos.z);
        if (dist > 62) continue;
        const npcItem = buildExpressiveStickman3D({
            id: npc.id,
            pos: npc.pos,
            facingXZ: npc.facingXZ,
            mood: npcMoodOverride === "auto" ? npc.mood : npcMoodOverride,
            isWalking: npc.state === "walk",
            hasGlasses: npc.hasGlasses,
            emote: npc.emote,
            scaleMul: 0.96,
            strokeScale,
            shadowIntensity,
            cam: camera,
            celestial,
            simTime,
        });
        if (npcItem) renderables.push(npcItem);
    }

    // 2C. Stateful Autonomous Vehicles randomly turning at city intersections!
    for (const fv of freeVehiclesRef.current) {
        const hl = fv.length * 0.5;
        const hw = fv.width * 0.5;
        const vs: WorldVehicleState = {
            config: {
                id: fv.id,
                axis: fv.axis,
                laneCoord: fv.axis === "x" ? fv.z : fv.x,
                dir: fv.dir,
                minTravel: -40,
                maxTravel: 48,
                speed: fv.speed,
                phaseOffset: 0,
                length: fv.length,
                width: fv.width,
                height: fv.height,
                bodyColor: fv.bodyColor,
                cabinColor: fv.cabinColor,
                isBus: fv.isBus,
            },
            x0: fv.axis === "x" ? fv.x - hl : fv.x - hw,
            x1: fv.axis === "x" ? fv.x + hl : fv.x + hw,
            z0: fv.axis === "x" ? fv.z - hw : fv.z - hl,
            z1: fv.axis === "x" ? fv.z + hw : fv.z + hl,
            center: { x: fv.x, y: fv.height * 0.5, z: fv.z },
        };
        const item = renderVehicle3D(vs, camera);
        if (item) renderables.push(item);
    }
    void WORLD_VEHICLES;
    void solveVehicleAtTime;
    void buildAutonomousNpcs3D;

    // 2D. Proper Volumetric 3D Trees (tapered trunk prism + branches + layered foliage + live Sun shadows!)
    for (const tr of WORLD_TREES) {
        const treeItem = buildVolumetricTree3D(tr, camera, celestial, simTime);
        if (treeItem) renderables.push(treeItem);
    }

    // 2E. Real 3D Flowers (Courtyard right outside classroom windows + Park!)
    for (const fl of WORLD_FLOWERS) {
        const sway = Math.sin(time * 2.2 + fl.swayPhase) * 0.06;
        const stemB = project3D({ x: fl.x, y: 0, z: fl.z }, camera);
        const head = project3D({ x: fl.x + sway, y: 0.72, z: fl.z + sway * 0.6 }, camera);
        if (!stemB.visible || !head.visible) continue;
        renderables.push({
            key: fl.id,
            depth: head.depth,
            node: (
                <g>
                    <line
                        x1={stemB.x}
                        y1={stemB.y}
                        x2={head.x}
                        y2={head.y}
                        stroke="#4B726B"
                        strokeWidth={Math.max(1.2, head.scale * 0.03)}
                        strokeLinecap="round"
                    />
                    <circle
                        cx={head.x}
                        cy={head.y}
                        r={Math.max(2.5, head.scale * 0.14)}
                        fill={fl.color}
                        stroke={INK}
                        strokeWidth="1"
                    />
                    <circle
                        cx={head.x}
                        cy={head.y}
                        r={Math.max(1, head.scale * 0.05)}
                        fill="#FFFFFF"
                    />
                </g>
            ),
        });
    }

    // 2F. 3D Park Benches & Streetlamps
    for (const bn of WORLD_BENCHES) {
        const hx = bn.rotY === "x" ? 0.75 : 0.28;
        const hz = bn.rotY === "z" ? 0.75 : 0.28;
        const pB = project3D({ x: bn.x, y: 0.35, z: bn.z }, camera);
        if (!pB.visible) continue;
        const faces = projectAxisBox(
            bn.x - hx,
            bn.x + hx,
            0.22,
            0.46,
            bn.z - hz,
            bn.z + hz,
            camera,
            {
                top: "#D4A373",
                front: "#BC8A5F",
                back: "#BC8A5F",
                left: "#A47148",
                right: "#C9976B",
            },
        );
        if (faces.length > 0) {
            renderables.push({
                key: bn.id,
                depth: pB.depth,
                node: (
                    <g>
                        {faces.map((f) => (
                            <polygon
                                key={f.id}
                                points={f.pointsStr}
                                fill={f.fill}
                                stroke={INK}
                                strokeWidth="1"
                            />
                        ))}
                    </g>
                ),
            });
        }
    }

    // Old flat lamps replaced by volumetric 3D streetlamps with night light cones in WorldElevations3D!
    void WORLD_LAMPS;

    // 2G. CLASSROOM WALLS (Real 3D Depth-Sorted Walls + Pierced Left-Wall Windows!)
    // Smart cutaway: hide whichever wall blocks the camera's view into the classroom interior!
    const showFrontWall = !cutawayMode || camera.pos.z > -4.5;
    const showBackWall = !cutawayMode || camera.pos.z < 5.9;
    const showLeftWall = !cutawayMode || camera.pos.x > -4.9;
    const showRightWall = !cutawayMode || camera.pos.x < 4.9;

    const boardSlateQ = showFrontWall
        ? projectQuad(
              [
                  { x: -2.95, y: 2.74, z: -4.75 },
                  { x: 2.95, y: 2.74, z: -4.75 },
                  { x: 2.95, y: 1.15, z: -4.75 },
                  { x: -2.95, y: 1.15, z: -4.75 },
              ],
              camera,
          )
        : null;

    if (showFrontWall) {
        const fwQ = projectQuad(
            [
                { x: -5.2, y: 3.8, z: -4.8 },
                { x: 5.2, y: 3.8, z: -4.8 },
                { x: 5.2, y: 0, z: -4.8 },
                { x: -5.2, y: 0, z: -4.8 },
            ],
            camera,
        );
        const boardFrameQ = projectQuad(
            [
                { x: -3.1, y: 2.85, z: -4.76 },
                { x: 3.1, y: 2.85, z: -4.76 },
                { x: 3.1, y: 1.05, z: -4.76 },
                { x: -3.1, y: 1.05, z: -4.76 },
            ],
            camera,
        );
        const boardTextMatrix =
            camera.pos.z > -4.7
                ? computePlaneAffineMatrix(
                      { x: -2.9, y: 2.7, z: -4.74 },
                      { x: 2.9, y: 2.7, z: -4.74 },
                      { x: -2.9, y: 1.18, z: -4.74 },
                      360,
                      100,
                      camera,
                  )
                : null;
        const clockPos =
            camera.pos.z > -4.7
                ? project3D({ x: 3.9, y: 2.75, z: -4.75 }, camera)
                : null;

        if (fwQ.visible) {
            renderables.push({
                key: "wall-front",
                depth: fwQ.avgDepth,
                node: (
                    <g>
                        <polygon
                            points={fwQ.pointsStr}
                            fill="#F7F8F5"
                            stroke={INK}
                            strokeWidth="1.6"
                        />
                        {camera.pos.z > -4.7 && boardFrameQ.visible && (
                            <g>
                                <polygon
                                    points={boardFrameQ.pointsStr}
                                    fill="#9B7454"
                                    stroke={INK}
                                    strokeWidth="1.6"
                                    strokeLinejoin="round"
                                />
                                {boardSlateQ && boardSlateQ.visible && (
                                    <polygon points={boardSlateQ.pointsStr} fill="#234238" />
                                )}
                                {boardTextMatrix && (
                                    <g clipPath="url(#boardSlateClip)">
                                        <g transform={boardTextMatrix}>
                                            <text
                                                x="180"
                                                y="24"
                                                textAnchor="middle"
                                                fill="#F6DC9D"
                                                fontSize="14"
                                                fontWeight="700"
                                                fontFamily="var(--font-mono)"
                                            >
                                                KIỂM TRA TOÁN 45 PHÚT
                                            </text>
                                            <line
                                                x1="44"
                                                y1="33"
                                                x2="316"
                                                y2="33"
                                                stroke="#F4F7F5"
                                                strokeOpacity="0.3"
                                                strokeWidth="1.2"
                                                strokeDasharray="4 4"
                                            />
                                            <text
                                                x="98"
                                                y="58"
                                                textAnchor="middle"
                                                fill="#F4F7F5"
                                                fontSize="13"
                                                fontFamily="var(--font-mono)"
                                            >
                                                y = x³ - 3x
                                            </text>
                                            <text
                                                x="98"
                                                y="80"
                                                textAnchor="middle"
                                                fill="#A9DFC4"
                                                fontSize="12"
                                                fontFamily="var(--font-mono)"
                                            >
                                                ∫ sin(x)dx = 2
                                            </text>
                                            <path
                                                d="M 218 82 L 320 82 M 268 92 L 268 40"
                                                stroke="#F4F7F5"
                                                strokeOpacity="0.55"
                                                strokeWidth="1.2"
                                            />
                                            <path
                                                d="M 228 86 C 242 46, 256 46, 268 64 C 280 82, 294 82, 308 44"
                                                fill="none"
                                                stroke="#A9DFC4"
                                                strokeWidth="2.2"
                                                strokeLinecap="round"
                                            />
                                        </g>
                                    </g>
                                )}
                            </g>
                        )}
                        {clockPos && clockPos.visible && (
                            <g
                                transform={`translate(${clockPos.x.toFixed(1)}, ${clockPos.y.toFixed(1)}) scale(${(clockPos.scale / 68).toFixed(3)})`}
                            >
                                <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
                                <line x1="0" y1="0" x2="0" y2="-8" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
                                <line
                                    x1="0"
                                    y1="0"
                                    x2={(Math.sin(time * 0.8) * 9).toFixed(1)}
                                    y2={(-Math.cos(time * 0.8) * 9).toFixed(1)}
                                    stroke="var(--note-coral)"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                />
                            </g>
                        )}
                    </g>
                ),
            });
        }
    }

    if (showBackWall) {
        const bwQ = projectQuad(
            [
                { x: 5.2, y: 3.8, z: 6.2 },
                { x: -5.2, y: 3.8, z: 6.2 },
                { x: -5.2, y: 0, z: 6.2 },
                { x: 5.2, y: 0, z: 6.2 },
            ],
            camera,
        );
        if (bwQ.visible) {
            renderables.push({
                key: "wall-back",
                depth: bwQ.avgDepth,
                node: (
                    <polygon
                        points={bwQ.pointsStr}
                        fill="#F3F5F2"
                        stroke={INK}
                        strokeWidth="1.5"
                    />
                ),
            });
        }
    }

    if (showRightWall) {
        const rwQ = projectQuad(
            [
                { x: 5.2, y: 3.8, z: -4.8 },
                { x: 5.2, y: 3.8, z: 6.2 },
                { x: 5.2, y: 0, z: 6.2 },
                { x: 5.2, y: 0, z: -4.8 },
            ],
            camera,
        );
        if (rwQ.visible) {
            renderables.push({
                key: "wall-right",
                depth: rwQ.avgDepth,
                node: (
                    <polygon
                        points={rwQ.pointsStr}
                        fill="#EFF4F0"
                        stroke={INK}
                        strokeWidth="1.5"
                    />
                ),
            });
        }
    }

    // REAL PIERCED LEFT WALL (5 solid panels around 2 OPEN 3D windows so you see straight out to the real 3D trees, cars & skyscrapers!)
    if (showLeftWall) {
        const leftWallCenter = project3D({ x: -5.2, y: 1.9, z: 0.7 }, camera);
        const panels: Vec3[][] = [
            // Bottom dado wall (y: 0..1.0)
            [
                { x: -5.2, y: 1.0, z: 6.2 },
                { x: -5.2, y: 1.0, z: -4.8 },
                { x: -5.2, y: 0, z: -4.8 },
                { x: -5.2, y: 0, z: 6.2 },
            ],
            // Top lintel (y: 2.9..3.8)
            [
                { x: -5.2, y: 3.8, z: 6.2 },
                { x: -5.2, y: 3.8, z: -4.8 },
                { x: -5.2, y: 2.9, z: -4.8 },
                { x: -5.2, y: 2.9, z: 6.2 },
            ],
            // Front pillar (z: -4.8..-3.4)
            [
                { x: -5.2, y: 2.9, z: -3.4 },
                { x: -5.2, y: 2.9, z: -4.8 },
                { x: -5.2, y: 1.0, z: -4.8 },
                { x: -5.2, y: 1.0, z: -3.4 },
            ],
            // Center pillar between the 2 windows (z: 0.4..1.4)
            [
                { x: -5.2, y: 2.9, z: 1.4 },
                { x: -5.2, y: 2.9, z: 0.4 },
                { x: -5.2, y: 1.0, z: 0.4 },
                { x: -5.2, y: 1.0, z: 1.4 },
            ],
            // Back pillar (z: 5.0..6.2)
            [
                { x: -5.2, y: 2.9, z: 6.2 },
                { x: -5.2, y: 2.9, z: 5.0 },
                { x: -5.2, y: 1.0, z: 5.0 },
                { x: -5.2, y: 1.0, z: 6.2 },
            ],
        ];
        const winFrames: Array<{ pts: Vec3[]; zMid: number }> = [
            {
                pts: [
                    { x: -5.18, y: 2.9, z: -3.4 },
                    { x: -5.18, y: 2.9, z: 0.4 },
                    { x: -5.18, y: 1.0, z: 0.4 },
                    { x: -5.18, y: 1.0, z: -3.4 },
                ],
                zMid: -1.5,
            },
            {
                pts: [
                    { x: -5.18, y: 2.9, z: 1.4 },
                    { x: -5.18, y: 2.9, z: 5.0 },
                    { x: -5.18, y: 1.0, z: 5.0 },
                    { x: -5.18, y: 1.0, z: 1.4 },
                ],
                zMid: 3.2,
            },
        ];

        if (leftWallCenter.visible) {
            renderables.push({
                key: "wall-left-pierced",
                depth: leftWallCenter.depth,
                node: (
                    <g>
                        {panels.map((pts, idx) => {
                            const pq = projectQuad(pts, camera);
                            if (!pq.visible) return null;
                            return (
                                <polygon
                                    key={idx}
                                    points={pq.pointsStr}
                                    fill="#EEF3EF"
                                    stroke={INK}
                                    strokeWidth="1.2"
                                />
                            );
                        })}
                        {winFrames.map((wf, idx) => {
                            const wq = projectQuad(wf.pts, camera);
                            const mTop = project3D({ x: -5.17, y: 2.9, z: wf.zMid }, camera);
                            const mBot = project3D({ x: -5.17, y: 1.0, z: wf.zMid }, camera);
                            if (!wq.visible) return null;
                            return (
                                <g key={idx}>
                                    <polygon
                                        points={wq.pointsStr}
                                        fill="#CBE8F6"
                                        fillOpacity="0.16"
                                        stroke="#8C6B4F"
                                        strokeWidth="3.2"
                                    />
                                    {mTop.visible && mBot.visible && (
                                        <line
                                            x1={mTop.x}
                                            y1={mTop.y}
                                            x2={mBot.x}
                                            y2={mBot.y}
                                            stroke="#8C6B4F"
                                            strokeWidth="2.2"
                                        />
                                    )}
                                </g>
                            );
                        })}
                    </g>
                ),
            });
        }
    }

    // Optional Roof Cap when viewing the school from outside with Cutaway OFF
    if (!cutawayMode && camera.pos.y > 3.8) {
        const roofQ = projectQuad(
            [
                { x: -5.4, y: 3.82, z: -5.0 },
                { x: 5.4, y: 3.82, z: -5.0 },
                { x: 5.4, y: 3.82, z: 6.4 },
                { x: -5.4, y: 3.82, z: 6.4 },
            ],
            camera,
        );
        if (roofQ.visible) {
            renderables.push({
                key: "school-roof",
                depth: roofQ.avgDepth - 0.1,
                node: (
                    <polygon
                        points={roofQ.pointsStr}
                        fill="#E07A5F"
                        fillOpacity="0.92"
                        stroke={INK}
                        strokeWidth="1.8"
                    />
                ),
            });
        }
    }

    // 2H. CLASSROOM DESKS, VOLUMETRIC 3D STUDENTS, TEACHER & FLYING PAPERS
    // Distance LOD: skip interior desks & 10 students when camera is deep in far districts (>26u away)
    const renderClassroomInterior = distToRoom < 26;
    const tdCenter = renderClassroomInterior
        ? project3D({ x: -2.5, y: 0.45, z: -3.5 }, camera)
        : null;
    if (tdCenter && tdCenter.visible) {
        renderables.push({
            key: "teacher-desk",
            depth: tdCenter.depth,
            node: renderDesk3D(
                -2.5,
                -3.5,
                1.5,
                0.78,
                0.78,
                camera,
                false,
                true,
                teacher.papersLeft,
            ),
        });
    }

    if (renderClassroomInterior) {
    for (const st of TEN_STUDENTS) {
        const deskDepthPt = project3D({ x: st.x, y: 0.42, z: st.z }, camera);
        if (deskDepthPt.visible) {
            renderables.push({
                key: `desk-${st.id}`,
                depth: deskDepthPt.depth,
                node: renderDesk3D(
                    st.x,
                    st.z,
                    1.28,
                    0.66,
                    0.68,
                    camera,
                    time >= st.receiveTime,
                ),
            });
        }

        const studentItem = renderVolumetricStudent3D(st, camera, time);
        if (studentItem) renderables.push(studentItem);

        // 3D Parabolic Flying Exam Paper
        if (time >= st.receiveTime - 0.52 && time < st.receiveTime) {
            const u = smoothstep((time - (st.receiveTime - 0.52)) / 0.52);
            const px = lerp(teacher.pos.x, st.x, u);
            const pz = lerp(teacher.pos.z, st.z, u);
            const py = lerp(1.15, 0.72, u) + Math.sin(u * Math.PI) * 0.65;
            const paperFlyQ = projectQuad(
                [
                    { x: px - 0.18, y: py, z: pz - 0.12 },
                    { x: px + 0.18, y: py + 0.04, z: pz - 0.1 },
                    { x: px + 0.16, y: py - 0.02, z: pz + 0.14 },
                    { x: px - 0.2, y: py - 0.04, z: pz + 0.12 },
                ],
                camera,
            );
            if (paperFlyQ.visible) {
                renderables.push({
                    key: `fly-paper-${st.id}`,
                    depth: paperFlyQ.avgDepth - 0.1,
                    node: (
                        <polygon
                            points={paperFlyQ.pointsStr}
                            fill="#FFFFFF"
                            stroke={INK}
                            strokeWidth="1.4"
                        />
                    ),
                });
            }
        }
    }

    const teacherItem = renderClassroomInterior
        ? renderVolumetricTeacher3D(teacher, camera, time)
        : null;
    if (teacherItem) renderables.push(teacherItem);
    }

    renderables.sort((a, b) => b.depth - a.depth);

    const hasOrbitOffset =
        Math.abs(orbitYaw) > 0.5 ||
        Math.abs(orbitPitch) > 0.5 ||
        Math.abs(orbitZoom - 1) > 0.02 ||
        Math.hypot(panOffset.x, panOffset.y, panOffset.z) > 0.1;
    const normalizedYaw = (((Math.round(orbitYaw) % 360) + 360) % 360);
    const normalizedPitch = Math.round(orbitPitch);
    const zoomPercent = Math.round(orbitZoom * 100);

    // Refined Cinematic Architectural-Ink / Ghibli Ground Palette (zero toy/neon colors!)
    const groundLayer = (
        <g opacity={camUnderground ? 0.52 : 1}>
            {worldGroundQ.visible && (
                <polygon
                    points={worldGroundQ.pointsStr}
                    fill={celestial.isNight ? "#3D473B" : "#96A388"}
                />
            )}
            {buildNatureGroundLayer(camera, celestial, simTime, camUnderground)}
            {buildTrainTrackGroundLayer(camera, celestial, camUnderground)}
            {courtyardPadQ.visible && (
                <polygon
                    points={courtyardPadQ.pointsStr}
                    fill={celestial.isNight ? "#5C5852" : "#CFC6B8"}
                    stroke="#A69C8E"
                    strokeWidth="1"
                />
            )}
            {yardGardenQ.visible && (
                <polygon
                    points={yardGardenQ.pointsStr}
                    fill={celestial.isNight ? "#394839" : "#829375"}
                    stroke="#69795E"
                    strokeWidth="1"
                />
            )}
            {parkLawnQ.visible && (
                <polygon
                    points={parkLawnQ.pointsStr}
                    fill={celestial.isNight ? "#3A493A" : "#87977A"}
                    stroke="#6B7B60"
                    strokeWidth="1.2"
                />
            )}
            {parkPondQ.visible && (
                <polygon
                    points={parkPondQ.pointsStr}
                    fill={celestial.isNight ? "#263B47" : "#4E7587"}
                    stroke="#385666"
                    strokeWidth="1.4"
                />
            )}

            {/* Weathered Charcoal-Slate Asphalt Roads */}
            {westRoadQ.visible && (
                <polygon points={westRoadQ.pointsStr} fill="#464B52" stroke="#31353B" strokeWidth="1" />
            )}
            {southRoadQ.visible && (
                <polygon points={southRoadQ.pointsStr} fill="#464B52" stroke="#31353B" strokeWidth="1" />
            )}
            {northRoadQ.visible && (
                <polygon points={northRoadQ.pointsStr} fill="#464B52" stroke="#31353B" strokeWidth="1" />
            )}

            {/* Dashed Center Road Lines */}
            {!camUnderground &&
                [-30, -22, -14, -6, 2, 10, 18, 26].map((zDash) => {
                    const a = project3D({ x: -13.5, y: 0.01, z: zDash }, camera);
                    const b = project3D({ x: -13.5, y: 0.01, z: zDash + 3.8 }, camera);
                    if (!a.visible || !b.visible) return null;
                    return (
                        <line
                            key={`wd-${zDash}`}
                            x1={a.x}
                            y1={a.y}
                            x2={b.x}
                            y2={b.y}
                            stroke="#F8FAFC"
                            strokeWidth="1.5"
                            strokeOpacity="0.85"
                        />
                    );
                })}
            {!camUnderground &&
                [-30, -22, -14, -6, 2, 10, 18, 26].map((xDash) => {
                    const a = project3D({ x: xDash, y: 0.01, z: 13.5 }, camera);
                    const b = project3D({ x: xDash + 3.8, y: 0.01, z: 13.5 }, camera);
                    if (!a.visible || !b.visible) return null;
                    return (
                        <line
                            key={`sd-${xDash}`}
                            x1={a.x}
                            y1={a.y}
                            x2={b.x}
                            y2={b.y}
                            stroke="#F8FAFC"
                            strokeWidth="1.5"
                            strokeOpacity="0.85"
                        />
                    );
                })}

            {/* Sunset Alleyway Warm Ground Pad */}
            {alleyRoadPadQ.visible && (
                <polygon
                    points={alleyRoadPadQ.pointsStr}
                    fill="#E9C797"
                    stroke="#B6936B"
                    strokeWidth="1"
                />
            )}

            {/* Classroom Wooden Floor */}
            {floorQuad.visible && (
                <g>
                    <polygon
                        points={floorQuad.pointsStr}
                        fill={camUnderground ? "#D5C8B8" : "#F4EDE2"}
                        stroke={INK}
                        strokeWidth="1.6"
                    />
                    {!camUnderground &&
                        [-3.5, -1.75, 0, 1.75, 3.5].map((fx) => {
                            const a = project3D({ x: fx, y: 0.005, z: -4.8 }, camera);
                            const b = project3D({ x: fx, y: 0.005, z: 6.2 }, camera);
                            if (!a.visible || !b.visible) return null;
                            return (
                                <line
                                    key={fx}
                                    x1={a.x}
                                    y1={a.y}
                                    x2={b.x}
                                    y2={b.y}
                                    stroke="#D6C6B2"
                                    strokeWidth="1"
                                    opacity="0.7"
                                />
                            );
                        })}
                    {!camUnderground && sunPatch1.visible && (
                        <polygon
                            points={sunPatch1.pointsStr}
                            fill="#FFF7D6"
                            opacity="0.52"
                        />
                    )}
                    {!camUnderground && sunPatch2.visible && (
                        <polygon
                            points={sunPatch2.pointsStr}
                            fill="#FFF7D6"
                            opacity="0.52"
                        />
                    )}
                </g>
            )}
        </g>
    );

    if (fullViewport) {
        return (
            <section className="flex flex-col w-full h-full min-h-0 overflow-hidden bg-bg-base text-left select-none">
                {/* Compact Top Cinema Bar */}
                <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 border-b border-main bg-main px-4 py-2">
                    <div className="flex items-center gap-2 min-w-0">
                        {headerExtra}
                        <Film className="w-4 h-4 text-brand-500 shrink-0" />
                        <h2 className="font-serif font-bold text-base sm:text-lg text-brand-600 dark:text-brand-300 tracking-tight truncate">
                            Thế Giới Phim 3D: Lớp Học &amp; Khu Phố
                        </h2>
                        <span className="hidden md:inline-block px-2 py-0.5 rounded-md bg-brand-50 text-[11px] font-mono font-bold text-brand-700 dark:text-brand-300 truncate">
                            {activeShotLabel}
                        </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => setDragMode((m) => (m === "orbit" ? "fly" : "orbit"))}
                            title="Chuyển chế độ kéo chuột: Xoay 360° hoặc Bay tự do đi khắp bản đồ"
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer ${
                                dragMode === "fly"
                                    ? "bg-emerald-600 text-white border-emerald-600"
                                    : "bg-secondary hover:bg-secondary/80 border-main text-main"
                            }`}
                        >
                            <Move3d className="w-3 h-3" />
                            <span>{dragMode === "fly" ? "Đang: Bay tự do" : "Chế độ: Xoay 360°"}</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsRaining((r) => !r)}
                            title="Bật / tắt hiệu ứng Mưa (NPC tự đổi biểu cảm!)"
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer ${
                                isRaining
                                    ? "bg-sky-600 text-white border-sky-600"
                                    : "bg-secondary hover:bg-secondary/80 border-main text-main"
                            }`}
                        >
                            <CloudRain className="w-3 h-3" />
                            <span>{isRaining ? "Đang mưa" : "Mưa"}</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setAutoDayCycle((v) => !v)}
                            title="Bật / tắt chu kỳ Mặt trời ↔ Mặt trăng tự động 24h"
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer ${
                                autoDayCycle
                                    ? "bg-amber-600 text-white border-amber-600"
                                    : "bg-secondary hover:bg-secondary/80 border-main text-main"
                            }`}
                        >
                            {celestial.isNight ? (
                                <Moon className="w-3 h-3" />
                            ) : (
                                <Sun className="w-3 h-3" />
                            )}
                            <span>
                                {Math.floor(dayHour).toString().padStart(2, "0")}:
                                {Math.floor((dayHour % 1) * 60)
                                    .toString()
                                    .padStart(2, "0")}
                            </span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setAlwaysCutaway((v) => !v)}
                            title="Tự động ẩn tường chắn góc máy để nhìn xuyên vào lớp học"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-secondary hover:bg-secondary/80 border border-main text-[11px] font-bold text-main cursor-pointer"
                        >
                            {alwaysCutaway ? (
                                <Eye className="w-3 h-3 text-brand-500" />
                            ) : (
                                <EyeOff className="w-3 h-3 text-muted" />
                            )}
                            <span>{alwaysCutaway ? "Tường mở" : "Tường kín"}</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setShowToolbox((v) => !v)}
                            title="Mở bộ công cụ chỉnh độ dày nét vẽ, bóng Mặt trời & biểu cảm NPC"
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer ${
                                showToolbox
                                    ? "bg-brand-500 text-white border-brand-500"
                                    : "bg-secondary hover:bg-secondary/80 border-main text-main"
                            }`}
                        >
                            <SlidersHorizontal className="w-3 h-3" />
                            <span>Công cụ</span>
                        </button>
                        {hasOrbitOffset && (
                            <button
                                type="button"
                                onClick={() => {
                                    setOrbitYaw(0);
                                    setOrbitPitch(0);
                                    setOrbitZoom(1);
                                    setPanOffset({ x: 0, y: 0, z: 0 });
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-secondary hover:bg-secondary/80 border border-main text-[11px] font-bold text-main cursor-pointer"
                            >
                                <RotateCcw className="w-3 h-3" />
                                <span>
                                    Đặt lại ({normalizedYaw}° / {normalizedPitch}° · {zoomPercent}%)
                                </span>
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={() => setShowSkillDoc((v) => !v)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-secondary hover:bg-secondary/80 border border-main text-[11px] font-bold text-main cursor-pointer"
                        >
                            <BookOpen className="w-3 h-3 text-brand-500" />
                            <span>Skill</span>
                        </button>
                    </div>
                </div>

                {/* FULL-BLEED 100% W x H 3D Viewport */}
                <div
                    ref={stageRef}
                    onContextMenu={(e) => e.preventDefault()}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    className="relative flex-1 min-h-0 w-full overflow-hidden bg-bg-base cursor-grab active:cursor-grabbing touch-none"
                >
                    <svg
                        viewBox="0 0 960 540"
                        preserveAspectRatio="xMidYMid slice"
                        className="w-full h-full block"
                        role="img"
                        aria-label="Thế giới 3D lớp học, công viên, đường xá, xe cộ và nhà cao tầng xoay tự do 360 độ"
                    >
                        <defs>
                            <linearGradient id="worldSkyLive" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor={celestial.skyTop} />
                                <stop offset="56%" stopColor={celestial.skyMid} />
                                <stop offset="100%" stopColor={celestial.skyHorizon} />
                            </linearGradient>
                            <linearGradient id="worldUnderground" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#D3DFE7" />
                                <stop offset="100%" stopColor="#EBF0F4" />
                            </linearGradient>
                            <clipPath id="boardSlateClip">
                                {boardSlateQ && boardSlateQ.visible && (
                                    <polygon points={boardSlateQ.pointsStr} />
                                )}
                            </clipPath>
                        </defs>

                        <rect
                            x="0"
                            y="0"
                            width="960"
                            height="540"
                            fill={
                                camUnderground
                                    ? "url(#worldUnderground)"
                                    : "url(#worldSkyLive)"
                            }
                        />

                        {/* Live 3D Sun / Moon, Night Stars & 6 Flapping 3D Birds! */}
                        <SkyCelestialAndBirds
                            cam={camera}
                            celestial={celestial}
                            simTime={simTime}
                            camUnderground={camUnderground}
                        />

                        {!camUnderground && groundLayer}

                        {renderables.map((item) => (
                            <React.Fragment key={item.key}>
                                {item.node}
                            </React.Fragment>
                        ))}

                        {camUnderground && groundLayer}

                        {/* Subtle Night Atmospheric Tint */}
                        {celestial.nightOverlayOpacity > 0.01 && !camUnderground && (
                            <rect
                                x="0"
                                y="0"
                                width="960"
                                height="540"
                                fill="#0B132B"
                                opacity={celestial.nightOverlayOpacity}
                                pointerEvents="none"
                            />
                        )}

                        {/* Animated 3-Layer Parallax Rain & 3D Ground Splashes */}
                        <RainWeatherOverlay isRaining={isRaining} simTime={simTime} cam={camera} />
                    </svg>

                    {/* Top-Left Hint */}
                    <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 dark:bg-bg-card/90 backdrop-blur-xs border border-slate-200 text-[10px] font-bold text-slate-600 dark:text-slate-300">
                        <Move3d className="w-3.5 h-3.5 text-brand-500" />
                        <span>Kéo trái: xoay 360° · Kéo phải / Shift+Kéo / WASD: bay tự do · 2 ngón: zoom</span>
                    </div>

                    {/* Top-Right Endless Living World Status Badge (No 24s reset!) */}
                    <div className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-900/80 text-white font-mono text-[10px] font-bold">
                        {Math.floor(dayHour).toString().padStart(2, "0")}:
                        {Math.floor((dayHour % 1) * 60)
                            .toString()
                            .padStart(2, "0")}{" "}
                        · {celestial.isNight ? "Đêm" : dayHour >= 16 ? "Hoàng hôn" : "Ngày"}
                        {isRaining ? " · Mưa" : ""} · NPC Tự do
                    </div>

                    {/* Floating Live World Studio Toolbox */}
                    {showToolbox && (
                        <div
                            onPointerDown={(e) => e.stopPropagation()}
                            className="absolute top-12 left-3 w-[270px] rounded-2xl bg-white/95 dark:bg-bg-card/95 backdrop-blur-md border border-slate-200 p-3.5 shadow-lg text-xs text-slate-700 dark:text-slate-200 space-y-3"
                        >
                            <div className="flex items-center justify-between border-b border-dashed border-slate-200 pb-2">
                                <span className="font-black text-slate-900 dark:text-slate-100">
                                    Bộ Công Cụ Thế Giới 3D
                                </span>
                                <button
                                    type="button"
                                    onClick={() => setShowToolbox(false)}
                                    className="text-[11px] font-bold text-slate-400 hover:text-slate-700 cursor-pointer"
                                >
                                    Đóng
                                </button>
                            </div>

                            <label className="block space-y-1">
                                <div className="flex justify-between text-[11px] font-bold">
                                    <span>Độ dày đường kẻ</span>
                                    <span className="font-mono">{strokeScale.toFixed(1)}x</span>
                                </div>
                                <input
                                    type="range"
                                    min={0.5}
                                    max={2.4}
                                    step={0.1}
                                    value={strokeScale}
                                    onChange={(e) => setStrokeScale(Number(e.target.value))}
                                    className="w-full accent-brand-500 cursor-pointer"
                                />
                            </label>

                            <label className="block space-y-1">
                                <div className="flex justify-between text-[11px] font-bold">
                                    <span>Độ đậm bóng Mặt trời</span>
                                    <span className="font-mono">{Math.round(shadowIntensity * 100)}%</span>
                                </div>
                                <input
                                    type="range"
                                    min={0}
                                    max={1.6}
                                    step={0.1}
                                    value={shadowIntensity}
                                    onChange={(e) => setShadowIntensity(Number(e.target.value))}
                                    className="w-full accent-amber-500 cursor-pointer"
                                />
                            </label>

                            <div className="space-y-1.5">
                                <span className="block text-[11px] font-bold">
                                    Thử biểu cảm NPC
                                </span>
                                <div className="flex flex-wrap gap-1">
                                    {(
                                        [
                                            ["auto", "Tự động"],
                                            ["wow", "Wow"],
                                            ["anxious", "Lo âu"],
                                            ["angry", "Tức giận"],
                                            ["happy", "Vui vẻ"],
                                            ["laugh", "Cười tít"],
                                            ["smirk", "Cười mỉm"],
                                            ["sad", "Buồn"],
                                            ["crying", "Khóc"],
                                            ["calm", "Bình tĩnh"],
                                        ] as const
                                    ).map(([val, lbl]) => (
                                        <button
                                            key={val}
                                            type="button"
                                            onClick={() => setNpcMoodOverride(val)}
                                            className={`px-2 py-0.5 rounded-md text-[10px] font-bold border cursor-pointer ${
                                                npcMoodOverride === val
                                                    ? "bg-brand-500 text-white border-brand-500"
                                                    : "bg-slate-100 text-slate-600 border-slate-200 hover:border-brand-300"
                                            }`}
                                        >
                                            {lbl}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Bottom-Right Quick Zoom Controls */}
                    <div
                        className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-white/90 dark:bg-bg-card/90 backdrop-blur-xs border border-slate-200 p-1 shadow-xs"
                        onPointerDown={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => adjustZoom(0.75)}
                            title="Thu nhỏ ra ngoài khu phố (Zoom Out)"
                            className="p-1 rounded-full hover:bg-slate-100 text-slate-700 cursor-pointer"
                        >
                            <ZoomOut className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-1.5 text-[10px] font-mono font-bold text-slate-700 min-w-[38px] text-center">
                            {zoomPercent}%
                        </span>
                        <button
                            type="button"
                            onClick={() => adjustZoom(1.32)}
                            title="Phóng to vào lớp học (Zoom In)"
                            className="p-1 rounded-full hover:bg-slate-100 text-slate-700 cursor-pointer"
                        >
                            <ZoomIn className="w-3.5 h-3.5" />
                        </button>
                    </div>

                    {/* Optional Floating Skill Drawer */}
                    <AnimatePresence>
                        {showSkillDoc && (
                            <motion.div
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                onPointerDown={(e) => e.stopPropagation()}
                                className="absolute top-12 right-3 w-[340px] max-w-[calc(100%-24px)] rounded-2xl bg-white/95 dark:bg-bg-card/95 backdrop-blur-md border border-slate-200 p-4 shadow-lg text-xs text-slate-700 dark:text-slate-300 space-y-2.5"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="font-black text-slate-900 dark:text-slate-100">
                                        Skill: doodle-3d-film-stage
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => setShowSkillDoc(false)}
                                        className="text-[11px] font-bold text-slate-400 hover:text-slate-700 cursor-pointer"
                                    >
                                        Đóng
                                    </button>
                                </div>
                                <p>
                                    • Xoay cầu 360°×360° không giới hạn (kể cả trên đỉnh &amp; dưới đáy).
                                </p>
                                <p>
                                    • Pinch 2 ngón Mac để zoom bán kính <code>14%–350%</code>.
                                </p>
                                <p>
                                    • Nhân vật khối 3D nét line-art trắng + viền mực đậm, cửa sổ đục lỗ 3D thật nhìn ra cây, công viên, xe cộ &amp; cao ốc.
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Compact Bottom Controls Bar (Camera Presets + Timeline) */}
                <div className="shrink-0 border-t border-main bg-main px-4 py-2 space-y-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-muted mr-1">
                            <Camera className="w-3 h-3" />
                            Góc quay:
                        </span>
                        {CAMERA_PRESETS.map((preset) => {
                            const active = cameraPreset === preset.id;
                            return (
                                <button
                                    key={preset.id}
                                    type="button"
                                    title={preset.shortDesc}
                                    onClick={() => {
                                        setCameraPreset(preset.id);
                                        setOrbitYaw(0);
                                        setOrbitPitch(0);
                                        setOrbitZoom(1);
                                        setPanOffset({ x: 0, y: 0, z: 0 });
                                    }}
                                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                                        active
                                            ? "bg-brand-500 text-white border-brand-500"
                                            : "bg-secondary/60 text-muted hover:text-main border-main"
                                    }`}
                                >
                                    {preset.label}
                                </button>
                            );
                        })}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                        <button
                            type="button"
                            onClick={() => setPlaying((p) => !p)}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-[11px] font-bold transition-all cursor-pointer shrink-0"
                        >
                            {playing ? (
                                <>
                                    <Pause className="w-3 h-3" />
                                    <span>Tạm dừng</span>
                                </>
                            ) : (
                                <>
                                    <Play className="w-3 h-3" />
                                    <span>Phát phim</span>
                                </>
                            )}
                        </button>

                        <span className="text-[11px] font-bold text-muted shrink-0">
                            Giờ 24h:
                        </span>
                        <input
                            type="range"
                            min={0}
                            max={23.95}
                            step={0.1}
                            value={dayHour}
                            onChange={(e) => {
                                setAutoDayCycle(false);
                                setDayHour(Number(e.target.value));
                            }}
                            className="flex-1 min-w-[140px] accent-amber-500 cursor-pointer"
                            aria-label="Thanh chỉnh giờ Mặt trời Mặt trăng 24h"
                        />

                        <div className="flex items-center gap-1">
                            {([0.5, 1, 1.5] as const).map((sp) => (
                                <button
                                    key={sp}
                                    type="button"
                                    onClick={() => setSpeed(sp)}
                                    className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-bold border cursor-pointer ${
                                        speed === sp
                                            ? "bg-brand-500 text-white border-brand-500"
                                            : "bg-secondary/60 text-muted border-main"
                                    }`}
                                >
                                    {sp}x
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="w-full max-w-5xl mx-auto pt-6 space-y-5 text-left select-none">
            <div className="rounded-3xl bg-white border border-slate-200 p-4 sm:p-6 shadow-xs space-y-4">
                {/* Cinema Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-slate-200 pb-3.5">
                    <div>
                        <div className="flex items-center gap-2">
                            <Film className="w-4 h-4 text-brand-500" />
                            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-brand-600 dark:text-brand-300 tracking-tight">
                                Thế Giới Phim 3D: Lớp Học &amp; Khu Phố.
                            </h2>
                        </div>
                        <p className="font-note text-base text-slate-500 dark:text-slate-400">
                            Xoay tự do 360° mọi hướng (cả trên &amp; dưới) · Pinch 2 ngón Mac để zoom · Nhân vật 3D khối · Cây, công viên, xe cộ &amp; cao ốc ✎
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-1 rounded-lg bg-brand-50 text-[11px] font-mono font-bold text-brand-700 dark:text-brand-300">
                            {activeShotLabel}
                        </span>
                        <button
                            type="button"
                            onClick={() => setDragMode((m) => (m === "orbit" ? "fly" : "orbit"))}
                            title="Chuyển chế độ kéo chuột: Xoay 360° hoặc Bay tự do đi khắp bản đồ"
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer ${
                                dragMode === "fly"
                                    ? "bg-emerald-600 text-white border-emerald-600"
                                    : "bg-secondary hover:bg-secondary/80 border-main text-main"
                            }`}
                        >
                            <Move3d className="w-3 h-3" />
                            <span>{dragMode === "fly" ? "Đang: Bay tự do" : "Chế độ: Xoay 360°"}</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsRaining((r) => !r)}
                            title="Bật / tắt hiệu ứng Mưa (NPC tự đổi biểu cảm!)"
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer ${
                                isRaining
                                    ? "bg-sky-600 text-white border-sky-600"
                                    : "bg-secondary hover:bg-secondary/80 border-main text-main"
                            }`}
                        >
                            <CloudRain className="w-3 h-3" />
                            <span>{isRaining ? "Đang mưa" : "Mưa"}</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setAutoDayCycle((v) => !v)}
                            title="Bật / tắt chu kỳ Mặt trời ↔ Mặt trăng tự động 24h"
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer ${
                                autoDayCycle
                                    ? "bg-amber-600 text-white border-amber-600"
                                    : "bg-secondary hover:bg-secondary/80 border-main text-main"
                            }`}
                        >
                            {celestial.isNight ? (
                                <Moon className="w-3 h-3" />
                            ) : (
                                <Sun className="w-3 h-3" />
                            )}
                            <span>
                                {Math.floor(dayHour).toString().padStart(2, "0")}:
                                {Math.floor((dayHour % 1) * 60)
                                    .toString()
                                    .padStart(2, "0")}
                            </span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setAlwaysCutaway((v) => !v)}
                            title="Tự động ẩn tường chắn góc máy để nhìn xuyên vào lớp học"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
                        >
                            {alwaysCutaway ? (
                                <Eye className="w-3 h-3 text-brand-500" />
                            ) : (
                                <EyeOff className="w-3 h-3 text-slate-500" />
                            )}
                            <span>{alwaysCutaway ? "Tường mở" : "Tường kín"}</span>
                        </button>
                        {hasOrbitOffset && (
                            <button
                                type="button"
                                onClick={() => {
                                    setOrbitYaw(0);
                                    setOrbitPitch(0);
                                    setOrbitZoom(1);
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
                            >
                                <RotateCcw className="w-3 h-3" />
                                <span>
                                    Đặt lại ({normalizedYaw}° / {normalizedPitch}° · {zoomPercent}%)
                                </span>
                            </button>
                        )}
                    </div>
                </div>

                {/* 16:9 Interactive 3D Open-World Viewport (Unclamped 360°×360° Drag + Mac 2-Finger Pinch Zoom!) */}
                <div
                    ref={stageRef}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 bg-bg-base cursor-grab active:cursor-grabbing touch-none"
                >
                    <svg
                        viewBox="0 0 960 540"
                        className="w-full h-full block"
                        role="img"
                        aria-label="Thế giới 3D lớp học, công viên, đường xá, xe cộ và nhà cao tầng xoay tự do 360 độ"
                    >
                        <defs>
                            <linearGradient id="worldSkyDay" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#B8E0F4" />
                                <stop offset="62%" stopColor="#E4F4EE" />
                                <stop offset="100%" stopColor="#EDF5E8" />
                            </linearGradient>
                            <linearGradient id="worldUnderground" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#D3DFE7" />
                                <stop offset="100%" stopColor="#EBF0F4" />
                            </linearGradient>
                            <clipPath id="boardSlateClip">
                                {boardSlateQ && boardSlateQ.visible && (
                                    <polygon points={boardSlateQ.pointsStr} />
                                )}
                            </clipPath>
                        </defs>

                        {/* Dynamic Sky vs Underground Backdrop */}
                        <rect
                            x="0"
                            y="0"
                            width="960"
                            height="540"
                            fill={
                                camUnderground
                                    ? "url(#worldUnderground)"
                                    : "url(#worldSkyDay)"
                            }
                        />

                        {/* Ground below objects when above ground */}
                        {!camUnderground && groundLayer}

                        {/* ── UNIFIED DEPTH-SORTED 3D OPEN WORLD + CLASSROOM + VOLUMETRIC CHARACTERS ── */}
                        {renderables.map((item) => (
                            <React.Fragment key={item.key}>
                                {item.node}
                            </React.Fragment>
                        ))}

                        {/* Translucent floor slab on top when orbiting underneath! */}
                        {camUnderground && groundLayer}
                    </svg>

                    {/* Top-Left Orbit & Pinch Hint */}
                    <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 dark:bg-bg-card/90 backdrop-blur-xs border border-slate-200 text-[10px] font-bold text-slate-600 dark:text-slate-300">
                        <Move3d className="w-3.5 h-3.5 text-brand-500" />
                        <span>Kéo xoay mọi hướng · Chụm/mở 2 ngón để zoom</span>
                    </div>

                    {/* Top-Right Timecode Badge */}
                    <div className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-900/80 text-white font-mono text-[10px] font-bold">
                        {time.toFixed(1)}s / {FILM_DURATION.toFixed(0)}s · Đã
                        phát {10 - teacher.papersLeft}/10 đề
                    </div>

                    {/* Bottom-Right Quick Zoom Controls */}
                    <div
                        className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-white/90 dark:bg-bg-card/90 backdrop-blur-xs border border-slate-200 p-1 shadow-xs"
                        onPointerDown={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => adjustZoom(0.75)}
                            title="Thu nhỏ ra ngoài khu phố (Zoom Out)"
                            className="p-1 rounded-full hover:bg-slate-100 text-slate-700 cursor-pointer"
                        >
                            <ZoomOut className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-1.5 text-[10px] font-mono font-bold text-slate-700 min-w-[38px] text-center">
                            {zoomPercent}%
                        </span>
                        <button
                            type="button"
                            onClick={() => adjustZoom(1.32)}
                            title="Phóng to vào lớp học (Zoom In)"
                            className="p-1 rounded-full hover:bg-slate-100 text-slate-700 cursor-pointer"
                        >
                            <ZoomIn className="w-3.5 h-3.5" />
                        </button>
                    </div>
                </div>

                {/* Camera Angle Switcher */}
                <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
                        <Camera className="w-3.5 h-3.5" />
                        Góc quay:
                    </span>
                    {CAMERA_PRESETS.map((preset) => {
                        const active = cameraPreset === preset.id;
                        return (
                            <button
                                key={preset.id}
                                type="button"
                                title={preset.shortDesc}
                                onClick={() => {
                                    setCameraPreset(preset.id);
                                    setOrbitYaw(0);
                                    setOrbitPitch(0);
                                    setOrbitZoom(1);
                                }}
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                                    active
                                        ? "bg-brand-500 text-white border-brand-500"
                                        : "bg-bg-base text-slate-600 dark:text-slate-300 border-slate-200 hover:border-brand-300"
                                }`}
                            >
                                {preset.label}
                            </button>
                        );
                    })}
                </div>

                {/* Film Timeline Scrubber & Speed Controls */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                        type="button"
                        onClick={() => setPlaying((p) => !p)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold transition-all cursor-pointer shrink-0"
                    >
                        {playing ? (
                            <>
                                <Pause className="w-3.5 h-3.5" />
                                <span>Tạm dừng</span>
                            </>
                        ) : (
                            <>
                                <Play className="w-3.5 h-3.5" />
                                <span>Phát phim</span>
                            </>
                        )}
                    </button>

                    <input
                        type="range"
                        min={0}
                        max={FILM_DURATION}
                        step={0.05}
                        value={time}
                        onChange={(e) => setSimTime(Number(e.target.value))}
                        className="flex-1 min-w-[160px] accent-brand-500 cursor-pointer"
                        aria-label="Thanh tua thời gian phim"
                    />

                    <div className="flex items-center gap-1">
                        {([0.5, 1, 1.5] as const).map((sp) => (
                            <button
                                key={sp}
                                type="button"
                                onClick={() => setSpeed(sp)}
                                className={`px-2 py-1 rounded-lg text-[11px] font-mono font-bold border cursor-pointer ${
                                    speed === sp
                                        ? "bg-brand-500 text-white border-brand-500"
                                        : "bg-bg-base text-slate-500 border-slate-200"
                                }`}
                            >
                                {sp}x
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* ═══ COLLAPSIBLE SKILL DOCUMENTATION (HIDDEN BY DEFAULT!) ═══ */}
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
                <button
                    type="button"
                    onClick={() => setShowSkillDoc((v) => !v)}
                    className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                >
                    <div className="flex items-center gap-2.5">
                        <BookOpen className="w-4 h-4 text-brand-500 shrink-0" />
                        <div>
                            <span className="text-xs sm:text-sm font-black text-slate-800 dark:text-slate-100">
                                Tài liệu Skill:{" "}
                                <code className="font-mono text-brand-600 dark:text-brand-300">
                                    doodle-3d-film-stage
                                </code>
                            </span>
                            <span className="block text-[11px] text-slate-400 font-medium">
                                .agents/skills/doodle-3d-film-stage/SKILL.md ·
                                Nhấn để {showSkillDoc ? "ẩn" : "xem chi tiết"}
                            </span>
                        </div>
                    </div>
                    {showSkillDoc ? (
                        <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                    ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                </button>

                <AnimatePresence initial={false}>
                    {showSkillDoc && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden border-t border-dashed border-slate-200"
                        >
                            <div className="p-5 sm:p-6 bg-bg-base text-xs sm:text-sm text-slate-700 dark:text-slate-300 space-y-4 leading-relaxed">
                                <div>
                                    <h3 className="font-black text-slate-900 dark:text-slate-100 mb-1">
                                        1. Xoay Cầu 360°×360° Không Giới Hạn &amp; Pinch-Zoom Mac (<code>src/lib/doodle/classroom3d.ts</code>)
                                    </h3>
                                    <ul className="list-disc pl-5 space-y-1 text-xs">
                                        <li>Góc <code>orbitYaw</code> và <code>orbitPitch</code> hoàn toàn không giới hạn, dùng vector tiếp tuyến <code>up = (-sinP·sinY, cosP, -sinP·cosY)</code> để xoay mượt qua đỉnh đầu (+90°), xuống dưới đáy (-90°) và lộn ngược (180°) không bị gimbal lock.</li>
                                        <li>Hỗ trợ chụm/mở 2 ngón trên trackpad Mac (<code>WheelEvent.ctrlKey</code> + Safari <code>gesturechange</code>) để thu phóng bán kính camera từ <code>14%</code> (bay cao ngắm toàn thành phố) đến <code>350%</code> (cận cảnh bàn học).</li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="font-black text-slate-900 dark:text-slate-100 mb-1">
                                        2. Nhân Vật Khối 3D Thực Thụ (<code>src/components/doodle/character3d.tsx</code>)
                                    </h3>
                                    <ul className="list-disc pl-5 space-y-1 text-xs">
                                        <li>Mỗi học sinh và thầy giáo được dựng từ ghế 3D, chân/tay 3D, khối thân 6 mặt (backface-culled) và đầu cầu 3D có mắt, kính, miệng, tai và tóc chiếu từ tọa độ 3D thực trên bề mặt cầu.</li>
                                        <li>Khi nhìn từ trên cao, đỉnh đầu tóc và vai tự nhiên che khuất chân; khi xoay vòng quanh, các nét mặt trượt mượt quanh khối cầu rồi ẩn khi khuất tầm nhìn.</li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="font-black text-slate-900 dark:text-slate-100 mb-1">
                                        3. Thế Giới Mở 3D Xung Quanh Lớp Học (<code>src/lib/doodle/world3d.ts</code>)
                                    </h3>
                                    <ul className="list-disc pl-5 space-y-1 text-xs">
                                        <li>Tường trái đục 2 ô cửa sổ 3D thật (không dùng clip giả), kết nối trực tiếp với cây hoa sân trường, công viên có hồ nước &amp; ghế đá, 3 tuyến đường nhựa, 6 xe cộ chuyển động và 12 tòa nhà cao tầng xung quanh.</li>
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}

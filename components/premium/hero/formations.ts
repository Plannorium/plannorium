/**
 * Where every card sits in each step of the hero's scroll story, and how the
 * steps follow each other.
 *
 * Units: x and z in "u" (1% of the stage width), y in "h" (1% of the stage
 * height, measured from the middle), angles in degrees. The fan is also written
 * into the server HTML as CSS variables, so the first paint already shows it.
 */
import { CARDS, DEVICE_SLOTS, INDUSTRY_COUNT, type CardId } from './cards';

export type Pose = { x: number; y: number; z: number; rx: number; ry: number; rz: number; s: number; o: number };

/** The fan's order, left to right, with the medication round on the crest. */
export const FAN_ORDER: CardId[] = [
  'stock', 'handover', 'result', 'week', 'receipt', 'station', 'chat', 'who', 'critical', 'appt', 'med',
  'quality', 'rx', 'note', 'sample', 'shift', 'limits', 'expiry', 'dental', 'queue', 'session',
];
const N = FAN_ORDER.length;
const fanIndex = Object.fromEntries(FAN_ORDER.map((id, i) => [id, i])) as Record<CardId, number>;
const round = (n: number) => Math.round(n * 100) / 100;

/** Step 0: a soft wave, highest and most open in the middle. y is measured from the fan's own centre. */
export function fanPose(id: CardId): Pose {
  const t = fanIndex[id] / (N - 1);
  const crest = Math.exp(-(((t - 0.5) / 0.13) ** 2));
  const wave = Math.sin(t * Math.PI * 2 + 0.5);
  return {
    x: round((t - 0.5) * 92),
    y: round(6 * wave - 9 * crest),
    z: round(-8 + 16 * crest),
    rx: round(8 - 4 * crest),
    ry: round(-56 + 12 * Math.sin(t * Math.PI * 2 + 1.2) + 50 * crest),
    rz: round(-5 * Math.cos(t * Math.PI * 2) * (1 - crest)),
    s: round(0.98 + 0.16 * crest),
    o: 1,
  };
}
/** How far below the stage's middle the fan sits while the headline is above it. */
export const FAN_DROP = 22;

/** Step 1: one neat stack in the middle. */
function stackPose(id: CardId): Pose {
  const i = fanIndex[id];
  const r = i - (N - 1) / 2;
  return { x: r * 0.25, y: 2 - r * 0.5, z: -i * 1.2, rx: 12, ry: -24, rz: 3, s: 1.3, o: 1 };
}

const GRID_X = 17;
/** Steps 2 to 6: the chosen industry's cards in a grid beside the index; the rest wait in the depth. */
function industryPose(id: CardId, industry: number): Pose {
  const card = CARDS.find((c) => c.id === id)!;
  if (card.industry !== industry) return { x: GRID_X, y: 0, z: -70, rx: 6, ry: -14, rz: 0, s: 0.7, o: 0 };
  const own = CARDS.filter((c) => c.industry === industry);
  const j = own.findIndex((c) => c.id === id);
  const cols = own.length > 4 ? 3 : 2;
  const row = j < cols ? 0 : 1;
  const inRow = row === 0 ? Math.min(cols, own.length) : own.length - cols;
  const col = row === 0 ? j : j - cols;
  const gap = cols === 3 ? 19 : 20;
  const dx = (col - (inRow - 1) / 2) * gap;
  return { x: GRID_X + dx, y: row === 0 ? -17 : 19, z: 0, rx: 5, ry: -10 + dx * 0.2, rz: 0, s: 1.12, o: 1 };
}

/** Step 7: the device. Angles and screen slots, with slots in u from the screen's centre. */
export const DEVICE = { x: 15, y: 0, rx: 24, ry: -20, rz: 6, w: 54, h: 34 };
/** The screen's app chrome: a rail on the start side and a top bar, in u. Must match .hs-rail and .hs-topbar. */
const RAIL = 5, TOPBAR = 4.6, PAD = 1.3;
const colW = (DEVICE.w - RAIL - PAD * 2) / 3;
const rowH = (DEVICE.h - TOPBAR - PAD * 2) / 2;
const SLOT_POS = [0, 1, 2, 3, 4, 5].map((n) => [
  -DEVICE.w / 2 + RAIL + PAD + colW * ((n % 3) + 0.5),
  -DEVICE.h / 2 + TOPBAR + PAD + rowH * (Math.floor(n / 3) + 0.5),
]);
const SLOT_SCALE = 0.76;

/** Rotates a vector the way CSS does for "rotateX(a) rotateY(b) rotateZ(c)": Z first, then Y, then X. */
function rotate([x, y, z]: number[], rx: number, ry: number, rz: number) {
  const [a, b, c] = [rx, ry, rz].map((d) => (d * Math.PI) / 180);
  [x, y] = [x * Math.cos(c) - y * Math.sin(c), x * Math.sin(c) + y * Math.cos(c)];
  [x, z] = [x * Math.cos(b) + z * Math.sin(b), -x * Math.sin(b) + z * Math.cos(b)];
  [y, z] = [y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
  return [x, y, z];
}

/** A pose in pixels, ready for a transform. */
export type PxPose = Pose;

export function toPx(p: Pose, u: number, h: number): PxPose {
  return { ...p, x: p.x * u, y: p.y * h, z: p.z * u };
}

function devicePx(id: CardId, u: number, h: number): PxPose {
  const slot = DEVICE_SLOTS.indexOf(id);
  const centre = { x: DEVICE.x * u, y: DEVICE.y * h };
  if (slot < 0) return { x: centre.x, y: centre.y, z: -30 * u, rx: DEVICE.rx, ry: DEVICE.ry, rz: DEVICE.rz, s: 0.5, o: 0 };
  const [sx, sy] = SLOT_POS[slot];
  const [vx, vy, vz] = rotate([sx * u, sy * u, 0.4 * u], DEVICE.rx, DEVICE.ry, DEVICE.rz);
  return { x: centre.x + vx, y: centre.y + vy, z: vz, rx: DEVICE.rx, ry: DEVICE.ry, rz: DEVICE.rz, s: SLOT_SCALE, o: 1 };
}

/** The story's keyframes, by scroll progress. Each step holds for a moment before the next begins. */
type Step = 'fan' | 'stack' | 'device' | number;
export const TIMELINE: [number, Step][] = [
  [0, 'fan'], [0.12, 'stack'], [0.16, 'stack'],
  ...Array.from({ length: INDUSTRY_COUNT }, (_, k): [number, Step][] => [[0.235 + k * 0.13, k], [0.295 + k * 0.13, k]]).flat(),
  [0.93, 'device'], [1, 'device'],
];
/** The middle of each industry's hold, for the index buttons. */
export const industryStops = Array.from({ length: INDUSTRY_COUNT }, (_, k) => 0.265 + k * 0.13);

function posePx(id: CardId, step: Step, u: number, h: number): PxPose {
  if (step === 'device') return devicePx(id, u, h);
  if (step === 'fan') {
    const f = fanPose(id);
    return toPx({ ...f, y: f.y + FAN_DROP }, u, h);
  }
  return toPx(step === 'stack' ? stackPose(id) : industryPose(id, step), u, h);
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Every card's pose at scroll progress p, mirrored for right to left. */
export function posesAt(p: number, u: number, h: number, mirror: boolean): Record<CardId, PxPose> {
  let i = 0;
  while (i < TIMELINE.length - 2 && p > TIMELINE[i + 1][0]) i++;
  const [p0, from] = TIMELINE[i];
  const [p1, to] = TIMELINE[i + 1];
  const local = p1 > p0 ? clamp((p - p0) / (p1 - p0)) : 1;
  const out = {} as Record<CardId, PxPose>;
  for (const { id } of CARDS) {
    const a = posePx(id, from, u, h);
    const b = posePx(id, to, u, h);
    // A small stagger, so the cards move as a flock rather than as one block.
    const delay = (fanIndex[id] / N) * 0.22;
    const t = ease(clamp((local - delay) / 0.78));
    const pose = {} as PxPose;
    for (const k of Object.keys(a) as (keyof Pose)[]) pose[k] = mix(a[k], b[k], t);
    if (mirror) { pose.x = -pose.x; pose.ry = -pose.ry; pose.rz = -pose.rz; }
    out[id] = pose;
  }
  return out;
}

/** 0 to 1 over a range of progress. */
export const ramp = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

export const transformOf = (p: PxPose) =>
  `translate3d(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px,${p.z.toFixed(1)}px) rotateX(${p.rx.toFixed(2)}deg) rotateY(${p.ry.toFixed(2)}deg) rotateZ(${p.rz.toFixed(2)}deg) scale(${p.s.toFixed(3)})`;

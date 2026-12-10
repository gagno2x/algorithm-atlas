import { RELIEF_CARGO, type Cargo } from "../../algorithms/knapsack";

export const ITEMS: Cargo[] = RELIEF_CARGO;
export const N = ITEMS.length;
export const CAP_MIN = 12;
export const CAP_MAX = 26;
export const CAP_DEFAULT = 20;

/* ---------- World geometry shared by the 3D scene and the SVG fallback ---------- */
/** World units per 100 kg along the hold: a crate's length is its weight, so the floor is a ruler. */
export const UNIT = 0.5;
export const CRATE_D = 1.2;
export const CRATE_H = 0.9;
/** Visual inset so neighbouring crates read as separate boxes. */
export const INSET = 0.05;
export const FLOOR_D = 2.4;
/** Glass fuselage: an arc of radius FUSE_R centred FUSE_Y above the floor centre line. */
export const FUSE_R = 1.3;
export const FUSE_Y = 0.35;
/** Top of the glass fuselage arc (world y). */
export const FUSE_TOP = FUSE_Y + FUSE_R;
/** Staging pad (z) in front of the hold. */
export const PAD_Z = 3.3;
export const PAD_X0 = -0.4;
export const PAD_GAP = 0.24;

/** Camera direction (towards the viewer) for the dimetric view, normalised. */
const D = norm([4, 8, 12]);
const RIGHT = norm(cross([-D[0], -D[1], -D[2]], [0, 1, 0]));
const UP = cross(RIGHT, [-D[0], -D[1], -D[2]]);
export const CAM_DIR = D;

function norm(v: number[]) {
  const l = Math.hypot(v[0], v[1], v[2]);
  return [v[0] / l, v[1] / l, v[2] / l];
}
function cross(a: number[], b: number[]) {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}

/** World point to screen plane units (x right, y down), as seen by the orthographic camera. */
export function project(x: number, y: number, z: number): [number, number] {
  return [x * RIGHT[0] + y * RIGHT[1] + z * RIGHT[2], -(x * UP[0] + y * UP[1] + z * UP[2])];
}

/** The world point on the floor plane (y = 0) that projects to screen (sx, sy). Used to centre the camera. */
export function unproject(sx: number, sy: number): [number, number] {
  // sx = a x + b z ; sy = c x + d z
  const a = RIGHT[0];
  const b = RIGHT[2];
  const c = -UP[0];
  const d = -UP[2];
  const det = a * d - b * c;
  return [(sx * d - b * sy) / det, (a * sy - c * sx) / det];
}

export interface Slot {
  x: number;
  z: number;
  len: number;
  where: "hold" | "pad";
  row: number;
}

const byId = new Map(ITEMS.map((it) => [it.id, it]));
export const item = (id: string) => byId.get(id)!;

/** Fixed staging-pad slots: one row in front of the hold, so labels can sit below it. */
export const PAD_SLOTS: Map<string, Slot> = (() => {
  const m = new Map<string, Slot>();
  let x = PAD_X0;
  for (const it of ITEMS) {
    const len = it.weight * UNIT;
    m.set(it.id, { x: x + len / 2, z: PAD_Z, len, where: "pad", row: 0 });
    x += len + PAD_GAP;
  }
  return m;
})();
export const PAD_LEN = Math.max(...[...PAD_SLOTS.values()].map((s) => s.x + s.len / 2));

/** Slots for a load: crates loaded in `order` sit end to end along the hold, then the rest on the pad. */
export function layout(order: string[]): Map<string, Slot> {
  const m = new Map<string, Slot>(PAD_SLOTS);
  let x = 0;
  for (const id of order) {
    const len = item(id).weight * UNIT;
    m.set(id, { x: x + len / 2, z: 0, len, where: "hold", row: -1 });
    x += len;
  }
  return m;
}

/** Bounds of the whole scene in screen units. Constant: the pad is longer than the largest hold. */
function sceneBounds() {
  const xs = [Math.min(-0.7, PAD_X0 - 0.2), Math.max(CAP_MAX * UNIT, PAD_LEN) + 0.5];
  const zs = [-FLOOR_D / 2 - 0.1, PAD_Z + CRATE_D / 2 + 0.2];
  const ys = [0, FUSE_TOP];
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const x of xs)
    for (const y of ys)
      for (const z of zs) {
        const [sx, sy] = project(x, y, z);
        minX = Math.min(minX, sx);
        maxX = Math.max(maxX, sx);
        minY = Math.min(minY, sy);
        maxY = Math.max(maxY, sy);
      }
  return { minX, maxX, minY, maxY };
}
const BOUNDS = sceneBounds();

export interface View {
  zoom: number;
  w: number;
  h: number;
  /** world -> pixel in the container */
  px: (x: number, y: number, z: number) => [number, number];
  /** floor point the orthographic camera looks at so its centre matches `px` */
  target: [number, number, number];
}

/** Fit the scene into a w x h box, leaving pixel room for labels above and below. */
export function fitView(w: number, h: number, padTop: number, padBottom: number, padX = 12): View {
  const spanX = BOUNDS.maxX - BOUNDS.minX;
  const spanY = BOUNDS.maxY - BOUNDS.minY;
  const availW = Math.max(40, w - padX * 2);
  const availH = Math.max(40, h - padTop - padBottom);
  const zoom = Math.max(4, Math.min(availW / spanX, availH / spanY));
  const cx = (BOUNDS.minX + BOUNDS.maxX) / 2;
  const cy = (BOUNDS.minY + BOUNDS.maxY) / 2;
  const ox = w / 2;
  const oy = padTop + availH / 2;
  const px = (x: number, y: number, z: number): [number, number] => {
    const [sx, sy] = project(x, y, z);
    return [ox + (sx - cx) * zoom, oy + (sy - cy) * zoom];
  };
  // The canvas centre (w/2, h/2) in screen units, then the floor point under it.
  const [tx, tz] = unproject(cx + (w / 2 - ox) / zoom, cy + (h / 2 - oy) / zoom);
  return { zoom, w, h, px, target: [tx, 0, tz] };
}

/* ---------- DP walk-through ---------- */
export interface TraceCell {
  /** item row 1..n */
  i: number;
  /** capacity column */
  w: number;
  take: boolean;
}

/** The traceback walk from (n, C) up to row 1. */
export function traceback(table: number[][], cap: number): TraceCell[] {
  const out: TraceCell[] = [];
  let w = cap;
  for (let i = N; i >= 1; i--) {
    const take = table[i][w] !== table[i - 1][w];
    out.push({ i, w, take });
    if (take) w -= ITEMS[i - 1].weight;
  }
  return out;
}

/** Smallest capacity where taking item i strictly beats leaving it, or -1. */
export function firstBetter(table: number[][], i: number, cap: number) {
  for (let w = 0; w <= cap; w++) if (table[i][w] > table[i - 1][w]) return w;
  return -1;
}

export const WATCH_TOTAL = 2 * N + 1;

export interface WatchState {
  phase: "intro" | "table" | "trace" | "done";
  /** number of item rows filled */
  rows: number;
  /** highlighted item row (1..n), 0 for none */
  activeRow: number;
  /** traceback cells revealed so far */
  trace: TraceCell[];
  /** loaded crates in the order the traceback found them */
  loaded: string[];
}

export function watchState(index: number, trace: TraceCell[]): WatchState {
  if (index <= 0) return { phase: "intro", rows: 0, activeRow: 0, trace: [], loaded: [] };
  if (index <= N) return { phase: "table", rows: index, activeRow: index, trace: [], loaded: [] };
  const k = Math.min(N, index - N);
  const shown = trace.slice(0, k);
  const loaded = shown.filter((c) => c.take).map((c) => ITEMS[c.i - 1].id);
  if (index > 2 * N) return { phase: "done", rows: N, activeRow: 0, trace: shown, loaded };
  return { phase: "trace", rows: N, activeRow: shown[shown.length - 1].i, trace: shown, loaded };
}

/** WebGL2 available? Checked once; jsdom and old devices fall back to SVG. */
export function hasWebGL2(): boolean {
  if (typeof window === "undefined" || typeof WebGL2RenderingContext === "undefined") return false;
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

/* ---------- Colours ---------- */
export const COLORS = {
  accent: "#4F9DFF",
  staged: "#34405F",
  pom: "#F24E6E",
  glacier: "#EEF3FF",
  mist: "#A7B3D1",
  ink: "#0F1730",
};

export type Tone = "staged" | "loaded" | "over";

/** Face colours for flat shading in SVG: top, front (+z), side (+x). */
export const FACES: Record<Tone, [string, string, string]> = {
  staged: ["#4A5880", "#34405F", "#29334D"],
  loaded: ["#86BDFF", "#4F9DFF", "#3877CC"],
  over: ["#FF8299", "#F24E6E", "#C73A57"],
};
export const TONE_3D: Record<Tone, string> = { staged: "#3B4769", loaded: "#4F9DFF", over: "#F24E6E" };

/** How high a crate floats while the DP table is looking at its row. */
export const LIFT = 0.32;

export interface CrateView {
  id: string;
  slot: Slot;
  tone: Tone;
  /** lifted and outlined: the row the algorithm is looking at */
  focus: boolean;
  /** dashed Glacier outline: the user's own load in Compare */
  dashed: boolean;
}

export interface LabelPos {
  id: string;
  /** label box top-left */
  x: number;
  y: number;
  w: number;
  /** leader line: crate anchor -> label edge */
  ax: number;
  ay: number;
  lx: number;
  ly: number;
}

const ROW_H = 22;
export const LABEL_ROOM = ROW_H * 2 + 14;

/**
 * Places one label per crate: hold labels in two rows above the glass fuselage, pad labels in two rows
 * under the pad. A left-to-right sweep (then a right-to-left one) keeps labels in a row from overlapping.
 */
export function layoutLabels(crates: CrateView[], view: View, width: (id: string) => number): LabelPos[] {
  const out: LabelPos[] = [];
  for (const where of ["hold", "pad"] as const) {
    const group = crates
      .filter((c) => c.slot.where === where)
      .map((c) => {
        const lift = c.focus ? LIFT : 0;
        const [ax, ay] =
          where === "hold" ? view.px(c.slot.x, CRATE_H, 0) : view.px(c.slot.x, lift, c.slot.z + CRATE_D / 2);
        const base = where === "hold" ? view.px(c.slot.x, FUSE_TOP, 0)[1] - 8 : ay + 10;
        return { c, ax, ay, base, w: width(c.id) };
      })
      .sort((a, b) => a.ax - b.ax);
    for (let row = 0; row < 2; row++) {
      const items = group.filter((_, i) => i % 2 === row);
      const xs = items.map((g) => g.ax - g.w / 2);
      for (let i = 0; i < items.length; i++) {
        if (i > 0) xs[i] = Math.max(xs[i], xs[i - 1] + items[i - 1].w + 6);
        xs[i] = Math.max(6, xs[i]);
      }
      for (let i = items.length - 1; i >= 0; i--) {
        const limit = i === items.length - 1 ? view.w - 6 : xs[i + 1] - 6;
        xs[i] = Math.min(xs[i], limit - items[i].w);
      }
      items.forEach((g, i) => {
        const y = where === "hold" ? g.base - ROW_H * (row + 1) : g.base + ROW_H * row;
        const lx = Math.min(Math.max(g.ax, xs[i] + 8), xs[i] + g.w - 8);
        out.push({ id: g.c.id, x: xs[i], y, w: g.w, ax: g.ax, ay: g.ay, lx, ly: where === "hold" ? y + ROW_H - 4 : y });
      });
    }
  }
  return out;
}

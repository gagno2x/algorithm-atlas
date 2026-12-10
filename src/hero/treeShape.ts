/**
 * The Living Algorithm Tree (DESIGN.md §5): the shape, as plain numbers, shared by the 3D scene
 * and its still SVG. It is a recursion tree, not a botanical one: every junction splits in two,
 * each of the six crown nodes is a learning area, and its twigs are the topics growing out of it.
 */
export type V3 = [number, number, number];

export interface Seg {
  a: V3;
  /** Quadratic control point: the filament bends through it. */
  c: V3;
  b: V3;
  r0: number;
  r1: number;
  /** Bit i set: this filament leads to area i (lit when that area is selected). */
  mask: number;
  /** Distance from the root along the tree at a and b (light pulses travel by it). */
  d0: number;
  d1: number;
  /** Roots fade out toward their tips. */
  root?: boolean;
  /** Load-bearing filaments get a few thin fibres wound around them. */
  fibres?: number;
}

export interface TreeShape {
  segs: Seg[];
  areas: { pos: V3; depth: number }[];
  /** Junction beads and twig tips: position, size, the areas they light with (bit mask), depth. */
  beads: { pos: V3; size: number; mask: number; depth: number }[];
  maxDepth: number;
}

/** Same order as the learning areas in src/learn/content/areas.ts. */
export const AREA_IDS = ["fundamentals", "oop", "ds", "algorithms", "engineering", "tech"] as const;
export type AreaKey = (typeof AREA_IDS)[number];
export const AREA_ACCENTS: Record<AreaKey, string> = {
  fundamentals: "#5EE6C1",
  oop: "#C3A6FF",
  ds: "#4F9DFF",
  algorithms: "#F24E6E",
  engineering: "#FFB23F",
  tech: "#7FE3FF",
};

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (v: V3) => Math.hypot(v[0], v[1], v[2]);
const norm = (v: V3): V3 => {
  const l = len(v) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
const along = (p: V3, d: V3, k: number): V3 => [p[0] + d[0] * k, p[1] + d[1] * k, p[2] + d[2] * k];

export function buildTree(compact: boolean): TreeShape {
  const rand = rng(11);
  const segs: Seg[] = [];
  const beads: TreeShape["beads"] = [];

  const add = (a: V3, b: V3, r0: number, r1: number, mask: number, d0: number, bend = 0.28, root = false, fibres = 0) => {
    const l = len(sub(b, a));
    const c: V3 = [
      (a[0] + b[0]) / 2 + (rand() - 0.5) * bend * l,
      (a[1] + b[1]) / 2 + (rand() - 0.25) * bend * l * 0.5,
      (a[2] + b[2]) / 2 + (rand() - 0.5) * bend * l,
    ];
    const d1 = d0 + l;
    segs.push({ a, c, b, r0, r1, mask, d0, d1, root, fibres });
    return d1;
  };

  const ALL = 63;
  const ROOT: V3 = [0, -2.35, 0];
  const J0: V3 = [-0.1, -1.08, 0.1];
  const L: V3 = [-0.92, -0.32, 0.42];
  const R: V3 = [0.86, 0.02, -0.38];
  const L2: V3 = [-1.18, 0.78, -0.18];
  const R2: V3 = [0.92, 1.08, 0.3];
  const AREA_POS: V3[] = [
    [-2.22, 0.18, 0.62],
    [-1.78, 1.62, -0.52],
    [-0.62, 2.1, 0.22],
    [0.42, 2.24, -0.36],
    [1.62, 1.86, 0.62],
    [2.18, 0.62, -0.58],
  ];

  // Stem and the binary splits up to the six areas.
  const F = compact ? 2 : 3;
  const dJ0 = add(ROOT, J0, 0.07, 0.052, ALL, 0, 0.18, false, F + 1);
  const dL = add(J0, L, 0.048, 0.036, 0b000111, dJ0, 0.3, false, F);
  const dR = add(J0, R, 0.048, 0.036, 0b111000, dJ0, 0.3, false, F);
  const dL2 = add(L, L2, 0.034, 0.027, 0b000110, dL, 0.3, false, F - 1);
  const dR2 = add(R, R2, 0.034, 0.027, 0b011000, dR, 0.3, false, F - 1);
  const parents: [V3, number][] = [
    [L, dL],
    [L2, dL2],
    [L2, dL2],
    [R2, dR2],
    [R2, dR2],
    [R, dR],
  ];
  for (const [p, mask] of [
    [J0, ALL],
    [L, 0b000111],
    [R, 0b111000],
    [L2, 0b000110],
    [R2, 0b011000],
  ] as [V3, number][])
    beads.push({ pos: p, size: 0.13, mask, depth: 0 });

  const areas = AREA_POS.map((pos, i) => {
    const [from, d] = parents[i];
    const depth = add(from, pos, 0.026, 0.019, 1 << i, d, 0.3, false, 2);
    // Topics: two twigs out of each area, each splitting once more (once only on small screens).
    const out = norm(sub(pos, [0, -0.5, 0]));
    const perp: V3 = [-out[1], out[0], 0];
    for (const s of [-1, 1]) {
      const dir1 = norm([out[0] + perp[0] * s * 0.62, out[1] + perp[1] * s * 0.62, (rand() - 0.5) * 0.9]);
      const t1 = along(pos, dir1, 0.5 + rand() * 0.14);
      const d1 = add(pos, t1, 0.017, 0.011, 1 << i, depth, 0.35);
      if (compact) {
        beads.push({ pos: t1, size: 0.07, mask: 1 << i, depth: d1 });
        continue;
      }
      beads.push({ pos: t1, size: 0.06, mask: 1 << i, depth: d1 });
      const p1: V3 = [-dir1[1], dir1[0], 0];
      for (const s2 of [-1, 1]) {
        const dir2 = norm([dir1[0] + p1[0] * s2 * 0.5, dir1[1] + p1[1] * s2 * 0.5, dir1[2] + (rand() - 0.5) * 0.7]);
        const t2 = along(t1, dir2, 0.3 + rand() * 0.12);
        const d2 = add(t1, t2, 0.01, 0.004, 1 << i, d1, 0.4);
        beads.push({ pos: t2, size: 0.045, mask: 1 << i, depth: d2 });
      }
    }
    return { pos, depth };
  });

  // Side shoots: short filaments that lead nowhere in particular, so the tree reads as grown, not drawn.
  const load = segs.filter((g) => (g.fibres ?? 0) > 0);
  for (const g of load) {
    const n = compact ? 1 : 2;
    for (let k = 0; k < n; k++) {
      const t = 0.3 + rand() * 0.5;
      const q = (u: number, i: 0 | 1 | 2) => (1 - u) * (1 - u) * g.a[i] + 2 * (1 - u) * u * g.c[i] + u * u * g.b[i];
      const p: V3 = [q(t, 0), q(t, 1), q(t, 2)];
      const side = rand() < 0.5 ? -1 : 1;
      const dir = norm([side * (0.6 + rand() * 0.5), 0.55 + rand() * 0.5, (rand() - 0.5) * 1.2]);
      const end = along(p, dir, 0.2 + rand() * 0.2);
      const d = add(p, end, 0.011, 0.003, g.mask, g.d0 + (g.d1 - g.d0) * t, 0.5);
      beads.push({ pos: end, size: 0.032, mask: g.mask, depth: d });
    }
  }

  // Roots: a few filaments into the ground, fading out.
  const rootCount = compact ? 4 : 6;
  for (let k = 0; k < rootCount; k++) {
    const a = (k / rootCount) * Math.PI * 2 + rand() * 0.6;
    const end: V3 = [ROOT[0] + Math.cos(a) * (0.7 + rand() * 0.5), ROOT[1] - 0.3 - rand() * 0.25, ROOT[2] + Math.sin(a) * 0.5];
    add(ROOT, end, 0.036, 0.003, 0, 0, 0.5, true);
  }

  const maxDepth = Math.max(...segs.map((s) => s.d1));
  beads.forEach((b) => (b.depth /= maxDepth));
  return { segs, areas: areas.map((a) => ({ pos: a.pos, depth: a.depth / maxDepth })), beads, maxDepth };
}

/** The slow sway of the whole tree; the GLSL copy lives in AlgorithmTree.tsx and must match. */
export function sway(p: V3, t: number, k: number): V3 {
  const h = Math.min(1, Math.max(0, (p[1] + 2.35) / 4.5));
  const w = h * h * k;
  return [Math.sin(t * 0.55 + p[1] * 1.1 + p[2]) * 0.06 * w, 0, Math.cos(t * 0.45 + p[1] * 0.9 + p[0]) * 0.05 * w];
}

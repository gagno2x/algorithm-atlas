import { rng } from "../algorithms/random";
import { CHAPTERS } from "../chapters/registry";
import type { ChapterId } from "../i18n/strings";

/**
 * The deterministic "tangle" shared by the WebGL hero and the SVG fallback.
 * Glyph nodes come first in `nodes`, and edges are sorted by their highest node index,
 * so any prefix of the node list (for the performance fallback) has a matching prefix of edges.
 */

export type V3 = [number, number, number];
type P2 = [number, number];

export interface NetNode {
  p: V3;
  /** Radius in world units. */
  r: number;
  /** Index into `glyphs`, or -1 for an ordinary tangle node. */
  glyph: number;
  /** 0 ordinary, 1 bright spark, 2 Pomegranate sprinkle, 3 Nebula sprinkle. */
  kind: 0 | 1 | 2 | 3;
  /** 0..1 brightness variation. */
  tone: number;
}

export interface GlyphDef {
  id: ChapterId;
  color: string;
  /** Glyph centre in network-local space. */
  center: V3;
  /** Global node indices. */
  nodes: number[];
  /** Pairs of global node indices that make up the solution. */
  edges: [number, number][];
}

export interface Network {
  nodes: NetNode[];
  /** Tangle edges (include the glyph edges, drawn in the same grey). Sorted by max index. */
  edges: [number, number][];
  glyphs: GlyphDef[];
  semi: V3;
  /** How many leading edges only touch the first `n` nodes. */
  edgeCountFor: (n: number) => number;
}

interface Shape {
  pts: P2[];
  edges: [number, number][];
  /** Indices of larger nodes (roots, centroids). */
  big?: number[];
}

const polar = (a: number, r: number): P2 => [Math.cos((a * Math.PI) / 180) * r, Math.sin((a * Math.PI) / 180) * r];

/** The six solution shapes, in a unit-ish box. */
const SHAPES: Record<ChapterId, Shape> = {
  // A closed donor cycle: three pairs holding hands.
  kidney: {
    pts: [polar(90, 0.78), polar(210, 0.78), polar(330, 0.78)],
    edges: [
      [0, 1],
      [1, 2],
      [2, 0],
    ],
    big: [0, 1, 2],
  },
  // Shortest-path tree radiating from a station.
  ambulance: {
    pts: [
      [0, 0],
      polar(25, 0.5),
      polar(145, 0.5),
      polar(265, 0.5),
      polar(5, 1.0),
      polar(50, 1.0),
      polar(130, 1.0),
      polar(170, 1.0),
      polar(245, 1.0),
      polar(292, 1.0),
    ],
    edges: [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 4],
      [1, 5],
      [2, 6],
      [2, 7],
      [3, 8],
      [3, 9],
    ],
    big: [0],
  },
  // Packed cluster: a hex-packed truck bed.
  cargo: {
    pts: [[0, 0], ...[30, 90, 150, 210, 270, 330].map((a) => polar(a, 0.48))],
    edges: [
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 1],
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [0, 5],
      [0, 6],
    ],
    big: [0, 1, 2, 3, 4, 5, 6],
  },
  // Branching flow: depot, hubs, clinics.
  vaccine: {
    pts: [
      [-0.95, 0],
      [-0.25, 0.48],
      [-0.25, -0.48],
      [0.5, 0.86],
      [0.55, 0.3],
      [0.55, -0.3],
      [0.5, -0.86],
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 3],
      [1, 4],
      [2, 5],
      [2, 6],
    ],
    big: [0],
  },
  // Three centroid clusters.
  quake: {
    pts: [
      [-0.6, 0.38],
      [0.58, 0.42],
      [0.02, -0.55],
      ...[100, 220, 340].map((a): P2 => {
        const [x, y] = polar(a, 0.33);
        return [-0.6 + x, 0.38 + y];
      }),
      ...[60, 180, 300].map((a): P2 => {
        const [x, y] = polar(a, 0.33);
        return [0.58 + x, 0.42 + y];
      }),
      ...[0, 120, 240].map((a): P2 => {
        const [x, y] = polar(a, 0.33);
        return [0.02 + x, -0.55 + y];
      }),
    ],
    edges: [
      [0, 3],
      [0, 4],
      [0, 5],
      [1, 6],
      [1, 7],
      [1, 8],
      [2, 9],
      [2, 10],
      [2, 11],
    ],
    big: [0, 1, 2],
  },
  // Five stable pairs.
  school: {
    pts: [-0.8, -0.4, 0, 0.4, 0.8].flatMap((y): P2[] => [
      [-0.48, y],
      [0.48, y],
    ]),
    edges: [
      [0, 1],
      [2, 3],
      [4, 5],
      [6, 7],
      [8, 9],
    ],
  },
};

/** Where each glyph sits, in normalised ellipsoid coordinates. */
const ANCHORS: Record<ChapterId, V3> = {
  kidney: [-0.6, 0.4, 0.45],
  ambulance: [0.04, 0.55, 0.3],
  cargo: [0.62, 0.4, 0.4],
  vaccine: [-0.5, -0.44, 0.35],
  quake: [0.1, -0.5, 0.5],
  school: [0.64, -0.36, 0.3],
};

export interface NetworkOptions {
  count: number;
  semi: V3;
  glyphScale: number;
  seed?: number;
  /** Edges per node in the tangle. */
  edgeFactor?: number;
}

export function buildNetwork({ count, semi, glyphScale, seed = 1729, edgeFactor = 2.15 }: NetworkOptions): Network {
  const r = rng(seed);
  const nodes: NetNode[] = [];
  const glyphs: GlyphDef[] = [];

  // 1. Glyphs first.
  CHAPTERS.forEach((ch, gi) => {
    const shape = SHAPES[ch.id];
    const a = ANCHORS[ch.id];
    const center: V3 = [a[0] * semi[0], a[1] * semi[1], a[2] * semi[2]];
    const rot = (r() - 0.5) * 0.5;
    const cs = Math.cos(rot);
    const sn = Math.sin(rot);
    const base = nodes.length;
    const ids: number[] = [];
    shape.pts.forEach(([x, y], k) => {
      const lx = (x * cs - y * sn) * glyphScale;
      const ly = (x * sn + y * cs) * glyphScale;
      nodes.push({
        p: [center[0] + lx, center[1] + ly, center[2] + (r() - 0.5) * 0.14 * glyphScale],
        r: shape.big?.includes(k) ? 0.068 : 0.054 + r() * 0.008,
        glyph: gi,
        kind: 0,
        tone: 0.6 + r() * 0.4,
      });
      ids.push(base + k);
    });
    glyphs.push({
      id: ch.id,
      color: ch.accent,
      center,
      nodes: ids,
      edges: shape.edges.map(([u, v]) => [base + u, base + v] as [number, number]),
    });
  });
  const nGlyph = nodes.length;

  // 2. Tangle nodes: loose clusters plus an even haze, inside the ellipsoid.
  const gauss = () => {
    const u = Math.max(1e-6, r());
    const v = r();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
  const inside = (x: number, y: number, z: number) =>
    (x / semi[0]) ** 2 + (y / semi[1]) ** 2 + (z / semi[2]) ** 2 <= 1;
  const centers: V3[] = [];
  while (centers.length < 12) {
    const c: V3 = [(r() * 2 - 1) * semi[0] * 0.8, (r() * 2 - 1) * semi[1] * 0.8, (r() * 2 - 1) * semi[2] * 0.7];
    if (inside(c[0] / 0.85, c[1] / 0.85, c[2] / 0.85)) centers.push(c);
  }
  const gap = glyphScale * 0.32;
  let guard = 0;
  while (nodes.length < count && guard++ < count * 200) {
    let x: number, y: number, z: number;
    if (r() < 0.55) {
      const c = centers[Math.floor(r() * centers.length)];
      const s = 0.26 * Math.min(semi[0], semi[1]);
      x = c[0] + gauss() * s;
      y = c[1] + gauss() * s;
      z = c[2] + gauss() * s * 0.8;
    } else {
      // Density falls off towards the rim.
      const th = r() * Math.PI * 2;
      const ph = Math.acos(2 * r() - 1);
      const rad = Math.pow(r(), 0.55);
      x = Math.sin(ph) * Math.cos(th) * rad * semi[0];
      y = Math.sin(ph) * Math.sin(th) * rad * semi[1];
      z = Math.cos(ph) * rad * semi[2];
    }
    if (!inside(x, y, z)) continue;
    let ok = true;
    for (let i = 0; i < nGlyph; i++) {
      const p = nodes[i].p;
      if ((p[0] - x) ** 2 + (p[1] - y) ** 2 + (p[2] - z) ** 2 < gap * gap) {
        ok = false;
        break;
      }
    }
    if (!ok) continue;
    const roll = r();
    const t = r();
    nodes.push({
      p: [x, y, z],
      r: 0.034 + t * t * 0.034,
      glyph: -1,
      kind: roll < 0.08 ? 1 : roll < 0.11 ? 2 : roll < 0.14 ? 3 : 0,
      tone: r(),
    });
  }

  // 3. Edges.
  const N = nodes.length;
  const seen = new Set<number>();
  const edges: [number, number][] = [];
  const add = (a: number, b: number) => {
    if (a === b) return false;
    const lo = Math.min(a, b);
    const hi = Math.max(a, b);
    const key = lo * N + hi;
    if (seen.has(key)) return false;
    seen.add(key);
    edges.push([lo, hi]);
    return true;
  };
  for (const g of glyphs) for (const [a, b] of g.edges) add(a, b);

  const d2 = (a: number, b: number) => {
    const p = nodes[a].p;
    const q = nodes[b].p;
    return (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2;
  };
  // Two nearest neighbours each; glyph nodes are also stitched to the nearest stranger so they hide.
  for (let i = 0; i < N; i++) {
    let b1 = -1;
    let b2 = -1;
    let d1 = Infinity;
    let dd2 = Infinity;
    let stranger = -1;
    let ds = Infinity;
    for (let j = 0; j < N; j++) {
      if (j === i) continue;
      const d = d2(i, j);
      if (d < d1) {
        b2 = b1;
        dd2 = d1;
        b1 = j;
        d1 = d;
      } else if (d < dd2) {
        b2 = j;
        dd2 = d;
      }
      if (nodes[i].glyph >= 0 && nodes[j].glyph !== nodes[i].glyph && d < ds) {
        ds = d;
        stranger = j;
      }
    }
    if (b1 >= 0) add(i, b1);
    if (b2 >= 0) add(i, b2);
    if (stranger >= 0) add(i, stranger);
  }
  // Long crossing strands make it a tangle rather than a mesh.
  const target = Math.round(N * edgeFactor);
  const span = Math.min(semi[0], semi[1]);
  const minL = (0.28 * span) ** 2;
  const maxL = (1.15 * span) ** 2;
  guard = 0;
  while (edges.length < target && guard++ < target * 60) {
    const a = Math.floor(r() * N);
    const b = Math.floor(r() * N);
    const d = d2(a, b);
    if (d < minL || d > maxL) continue;
    add(a, b);
  }

  edges.sort((e, f) => e[1] - f[1] || e[0] - f[0]);
  const edgeCountFor = (n: number) => {
    let lo = 0;
    let hi = edges.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (edges[mid][1] < n) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };

  return { nodes, edges, glyphs, semi, edgeCountFor };
}

/** Distance (in BFS-ish terms, by radius) from the network centre, normalised 0..1. Used for the ignite order. */
export function radialOrder(net: Network): Float32Array {
  const out = new Float32Array(net.nodes.length);
  const [sx, sy, sz] = net.semi;
  net.nodes.forEach((n, i) => {
    out[i] = Math.min(1, Math.sqrt((n.p[0] / sx) ** 2 + (n.p[1] / sy) ** 2 + (n.p[2] / sz) ** 2));
  });
  return out;
}

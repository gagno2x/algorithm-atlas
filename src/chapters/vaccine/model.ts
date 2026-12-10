import { VACCINE_NETWORK, maxFlow, proportionalFlow, type FlowEdge } from "../../algorithms/maxflow";

export const SOURCE = "factory";
export const SINK = "people";
export const EDGES: FlowEdge[] = VACCINE_NETWORK.edges;
export const ekey = (a: string, b: string) => `${a}>${b}`;

/** Left-to-right columns. The sink is not drawn as a node: it is the glow the regions pour into. */
export const COLS: string[][] = [
  ["factory"],
  ["airportA", "airportB"],
  ["coldNorth", "coldSouth", "coldEast"],
  ["r1", "r2", "r3", "r4", "r5"],
];
export const KIND: Record<string, string> = Object.fromEntries(VACCINE_NETWORK.nodes.map((n) => [n.id, n.kind]));
export const DEMAND: Record<string, number> = Object.fromEntries(
  VACCINE_NETWORK.nodes.filter((n) => "demand" in n).map((n) => [n.id, (n as { demand: number }).demand]),
);
export const TOTAL_DEMAND = Object.values(DEMAND).reduce((a, b) => a + b, 0);
export const MAX_CAP = Math.max(...EDGES.map((e) => e.cap));
const EDGE_SET = new Set(EDGES.map((e) => ekey(e.from, e.to)));

export const MF = maxFlow(EDGES, SOURCE, SINK);
export const EVEN = proportionalFlow(EDGES, SOURCE, SINK);
export const PATHS = MF.steps.length;
export const WATCH_TOTAL = PATHS * 2 + 1;

export type Flows = Map<string, number>;

/** Edge flows after the first j augmenting paths (reverse hops cancel earlier flow). */
export const FLOWS_AFTER: Flows[] = (() => {
  const out: Flows[] = [];
  let cur: Flows = new Map(EDGES.map((e) => [ekey(e.from, e.to), 0]));
  out.push(cur);
  for (const st of MF.steps) {
    cur = new Map(cur);
    for (let i = 0; i + 1 < st.path.length; i++) {
      const u = st.path[i];
      const v = st.path[i + 1];
      if (EDGE_SET.has(ekey(u, v))) cur.set(ekey(u, v), (cur.get(ekey(u, v)) ?? 0) + st.amount);
      else cur.set(ekey(v, u), (cur.get(ekey(v, u)) ?? 0) - st.amount);
    }
    out.push(cur);
  }
  return out;
})();
export const MAX_FLOWS = FLOWS_AFTER[PATHS];

/** Hops of a path, each marked forward (a real pipe) or backward (undoing earlier flow). */
export function hops(path: string[]) {
  const out: { from: string; to: string; key: string; back: boolean }[] = [];
  for (let i = 0; i + 1 < path.length; i++) {
    const u = path[i];
    const v = path[i + 1];
    const fwd = EDGE_SET.has(ekey(u, v));
    out.push({ from: u, to: v, key: fwd ? ekey(u, v) : ekey(v, u), back: !fwd });
  }
  return out;
}

/** Min cut from the final residual graph: pipes leaving the set still reachable from the factory. */
export const MIN_CUT: FlowEdge[] = (() => {
  const reach = new Set([SOURCE]);
  const queue = [SOURCE];
  while (queue.length) {
    const u = queue.shift()!;
    for (const e of EDGES) {
      const f = MAX_FLOWS.get(ekey(e.from, e.to)) ?? 0;
      if (e.from === u && f < e.cap && !reach.has(e.to)) {
        reach.add(e.to);
        queue.push(e.to);
      }
      if (e.to === u && f > 0 && !reach.has(e.from)) {
        reach.add(e.from);
        queue.push(e.from);
      }
    }
  }
  return EDGES.filter((e) => reach.has(e.from) && !reach.has(e.to));
})();

/* ---------- Try it: the reader's split ---------- */
export interface Split {
  /** % of Airport A's doses sent to Cold store N (the rest go to S) */
  a: number;
  /** % of Airport B's doses sent to Cold store S (the rest go to E) */
  b: number;
}

/**
 * Simple push model: the factory fills both airport pipes; each airport splits by the reader's percentages;
 * cold stores split evenly between their regions; every pipe clips at its capacity (the excess is stuck);
 * a region uses at most its demand.
 */
export function userFlow(split: Split) {
  const flow: Flows = new Map();
  const inflow = new Map<string, number>([[SOURCE, Infinity]]);
  const stuck = new Map<string, number>();
  const share: Record<string, Record<string, number>> = {
    airportA: { coldNorth: split.a / 100, coldSouth: 1 - split.a / 100 },
    airportB: { coldSouth: split.b / 100, coldEast: 1 - split.b / 100 },
  };
  for (const col of COLS) {
    for (const u of col) {
      const out = EDGES.filter((e) => e.from === u);
      const supply = u === SOURCE ? Infinity : inflow.get(u) ?? 0;
      let sent = 0;
      for (const e of out) {
        const want = u === SOURCE ? e.cap : KIND[u] === "region" ? supply : supply * (share[u]?.[e.to] ?? 1 / out.length);
        const f = Math.min(e.cap, want);
        flow.set(ekey(e.from, e.to), f);
        inflow.set(e.to, (inflow.get(e.to) ?? 0) + f);
        sent += f;
      }
      if (u !== SOURCE && supply - sent > 0.05) stuck.set(u, supply - sent);
    }
  }
  return { flow, total: inflow.get(SINK) ?? 0, stuck };
}

/* ---------- Layout ---------- */
export type Orient = "h" | "v";
export interface Pt {
  x: number;
  y: number;
}
export interface NetLayout {
  orient: Orient;
  w: number;
  h: number;
  r: number;
  /** px of pipe width per unit of capacity */
  k: number;
  pos: Record<string, Pt>;
  /** where the regions pour out, one point per region on the far edge */
  out: Record<string, Pt>;
}

export function layoutNet(w: number, h: number, padTop: number): NetLayout {
  const orient: Orient = w >= 600 ? "h" : "v";
  const m = Math.min(w, h);
  const r = Math.round(Math.max(10, Math.min(17, m * 0.03)));
  const k = Math.max(9, Math.min(26, m * 0.045)) / MAX_CAP;
  const pos: Record<string, Pt> = {};
  const out: Record<string, Pt> = {};
  if (orient === "h") {
    const x0 = 44;
    const x1 = w - 120;
    const y0 = padTop + 26;
    const y1 = h - 34;
    COLS.forEach((col, c) => {
      const x = x0 + ((x1 - x0) * c) / (COLS.length - 1);
      col.forEach((id, i) => {
        pos[id] = { x, y: y0 + ((y1 - y0) * (i + 0.5)) / col.length };
        if (c === COLS.length - 1) out[id] = { x: w - 4, y: pos[id].y };
      });
    });
  } else {
    const x0 = 22;
    const x1 = w - 22;
    const y0 = padTop + 36;
    const y1 = h - 92;
    COLS.forEach((col, c) => {
      const y = y0 + ((y1 - y0) * c) / (COLS.length - 1);
      col.forEach((id, i) => {
        pos[id] = { x: x0 + ((x1 - x0) * (i + 0.5)) / col.length, y };
        if (c === COLS.length - 1) out[id] = { x: pos[id].x, y: h - 4 };
      });
    });
  }
  return { orient, w, h, r, k, pos, out };
}

/** Pipe centre line between two points, with tangents along the flow direction. */
export function pipePath(a: Pt, b: Pt, orient: Orient) {
  if (orient === "h") {
    const dx = (b.x - a.x) / 2;
    return `M${a.x} ${a.y} C${a.x + dx} ${a.y} ${b.x - dx} ${b.y} ${b.x} ${b.y}`;
  }
  const dy = (b.y - a.y) / 2;
  return `M${a.x} ${a.y} C${a.x} ${a.y + dy} ${b.x} ${b.y - dy} ${b.x} ${b.y}`;
}

export const ACCENT = "#48E5D9";
export const GLACIER = "#EEF3FF";
export const MIST = "#A7B3D1";
export const INK = "#0F1730";
export const POM = "#F24E6E";

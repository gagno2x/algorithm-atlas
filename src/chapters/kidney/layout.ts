import {
  forceCollide,
  forceLink,
  forceManyBody,
  forceRadial,
  forceSimulation,
  type SimulationLinkDatum,
  type SimulationNodeDatum,
} from "d3";
import { rng } from "../../algorithms/random";
import type { Pair } from "../../algorithms/kidney";

export interface Pt {
  x: number;
  y: number;
}

type SimNode = SimulationNodeDatum & { id: number };

/**
 * Circular layout relaxed by a gentle force simulation, computed once and synchronously.
 * Seeded, so the same scenario always gets the same picture. Returns unit coordinates in [-1, 1].
 */
export function forceLayout(pairs: Pair[], edgeList: [number, number][], seed: number): Pt[] {
  const n = pairs.length;
  const nodes: SimNode[] = pairs.map((p, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return { id: p.id, x: Math.cos(a) * 200, y: Math.sin(a) * 200 };
  });
  const seen = new Set<string>();
  const links: SimulationLinkDatum<SimNode>[] = [];
  for (const [a, b] of edgeList) {
    const k = a < b ? `${a}-${b}` : `${b}-${a}`;
    if (seen.has(k)) continue;
    seen.add(k);
    links.push({ source: a, target: b });
  }
  const sim = forceSimulation(nodes)
    .randomSource(rng(seed * 31 + 7))
    .force("radial", forceRadial<SimNode>(200).strength(0.55))
    .force(
      "link",
      forceLink<SimNode, SimulationLinkDatum<SimNode>>(links)
        .id((d) => d.id)
        .distance(150)
        .strength(0.035),
    )
    .force("charge", forceManyBody<SimNode>().strength(-90))
    .force("collide", forceCollide<SimNode>(58))
    .stop();
  for (let i = 0; i < 320; i++) sim.tick();

  const xs = nodes.map((d) => d.x ?? 0);
  const ys = nodes.map((d) => d.y ?? 0);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const half = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) / 2 || 1;
  return nodes.map((d) => ({ x: ((d.x ?? 0) - cx) / half, y: ((d.y ?? 0) - cy) / half }));
}

/** Maps unit coordinates into a pixel box, allowing a gentle stretch into wide or tall boxes. */
export function fitToBox(unit: Pt[], box: { x0: number; y0: number; x1: number; y1: number }): Pt[] {
  const hw = Math.max(1, (box.x1 - box.x0) / 2);
  const hh = Math.max(1, (box.y1 - box.y0) / 2);
  const sx = Math.min(hw, hh * 1.45);
  const sy = Math.min(hh, hw * 1.25);
  const cx = (box.x0 + box.x1) / 2;
  const cy = (box.y0 + box.y1) / 2;
  return unit.map((p) => ({ x: cx + p.x * sx, y: cy + p.y * sy }));
}

/** Control point for the arc a -> b. Arcs bend to the left of travel, so a -> b and b -> a never overlap. */
export function control(a: Pt, b: Pt, bend = 0.18): Pt {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return { x: (a.x + b.x) / 2 + dy * bend, y: (a.y + b.y) / 2 - dx * bend };
}

const toward = (from: Pt, to: Pt, d: number): Pt => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  return { x: from.x + (dx / len) * d, y: from.y + (dy / len) * d };
};

const f = (n: number) => n.toFixed(1);

/** An arrow from the rim of node a to the rim of node b (the arrowhead tip lands on b's rim). */
export function arrowPath(a: Pt, b: Pt, r: number): string {
  const c = control(a, b);
  const s = toward(a, c, r + 1);
  const e = toward(b, c, r + 2);
  return `M${f(s.x)} ${f(s.y)}Q${f(c.x)} ${f(c.y)} ${f(e.x)} ${f(e.y)}`;
}

/** A closed loop through node centres along the same arcs as the arrows. */
export function loopPath(pts: Pt[]): string {
  if (pts.length < 2) return "";
  let d = `M${f(pts[0].x)} ${f(pts[0].y)}`;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const c = control(a, b);
    d += `Q${f(c.x)} ${f(c.y)} ${f(b.x)} ${f(b.y)}`;
  }
  return d;
}

/** An open path through node centres (the reader's selection while building a loop). */
export function openPath(pts: Pt[]): string[] {
  const out: string[] = [];
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    const c = control(a, b);
    out.push(`M${f(a.x)} ${f(a.y)}Q${f(c.x)} ${f(c.y)} ${f(b.x)} ${f(b.y)}`);
  }
  return out;
}

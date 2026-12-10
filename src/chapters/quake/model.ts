import { contours, geoIdentity, geoPath } from "d3";
import type { Point } from "../../algorithms/kmeans";

export interface XY {
  x: number;
  y: number;
}

/** View: an 800x600 terrain with the unit-square search field centred in it, so reach circles stay round. */
export const VW = 800;
export const VH = 600;
export const S = 560;
export const OX = (VW - S) / 2;
export const OY = (VH - S) / 2;
export const K = 5;
export const RADIUS = 0.12;
export const toX = (u: number) => OX + u * S;
export const toY = (u: number) => OY + u * S;

/** Five analogous warm hues around the Ember accent (#FF7A45). */
export const HUES = ["#FF7A45", "#FFB547", "#FF5468", "#FFDB8F", "#FF9A86"];

/** Rule of thumb: one team in the centre, four on a fixed square around it. */
export const RULE: XY[] = [
  { x: 0.5, y: 0.5 },
  { x: 0.25, y: 0.25 },
  { x: 0.75, y: 0.25 },
  { x: 0.25, y: 0.75 },
  { x: 0.75, y: 0.75 },
];

/** Where the reader's teams wait before they drag them: a staging line along the bottom. */
export const START: XY[] = [0.14, 0.32, 0.5, 0.68, 0.86].map((x) => ({ x, y: 0.92 }));

export function nearest(points: Point[], teams: XY[]): number[] {
  return points.map((p) => {
    let best = 0;
    let bd = Infinity;
    teams.forEach((t, i) => {
      const d = (p.x - t.x) ** 2 + (p.y - t.y) ** 2;
      if (d < bd) {
        bd = d;
        best = i;
      }
    });
    return best;
  });
}

export const inReach = (p: XY, teams: XY[]) => teams.some((t) => Math.hypot(p.x - t.x, p.y - t.y) <= RADIUS);

/**
 * Terrain contours: a deterministic noise heightmap plus the signal density,
 * so the "ground" quietly rises where the collapse sites are.
 */
export function terrain(points: Point[]): { d: string; level: number }[] {
  const GW = 80;
  const GH = 60;
  const cell = VW / GW;
  const sigma = (0.075 * S) / cell;
  const values = new Float64Array(GW * GH);
  for (let gy = 0; gy < GH; gy++) {
    for (let gx = 0; gx < GW; gx++) {
      values[gy * GW + gx] =
        0.42 * Math.sin(gx * 0.105 + 1.3) * Math.cos(gy * 0.13 - 0.7) +
        0.28 * Math.sin((gx + gy) * 0.071 + 2.1) +
        0.16 * Math.cos(gx * 0.23 - gy * 0.17 + 0.4);
    }
  }
  for (const p of points) {
    const px = toX(p.x) / cell;
    const py = toY(p.y) / cell;
    const r = Math.ceil(sigma * 3);
    for (let gy = Math.max(0, Math.floor(py - r)); gy < Math.min(GH, py + r); gy++) {
      for (let gx = Math.max(0, Math.floor(px - r)); gx < Math.min(GW, px + r); gx++) {
        const d2 = (gx - px) ** 2 + (gy - py) ** 2;
        values[gy * GW + gx] += 0.09 * p.w * Math.exp(-d2 / (2 * sigma * sigma));
      }
    }
  }
  const gen = contours().size([GW, GH]).thresholds(16);
  const path = geoPath(geoIdentity().scale(cell));
  const sets = gen(Array.from(values));
  return sets.map((c, k) => ({ d: path(c) ?? "", level: k / Math.max(1, sets.length - 1) })).filter((c) => c.d);
}

import { curveBasis, interpolateRgb, line } from "d3";
import { coverage, makeCity, type City } from "../../algorithms/ambulance";

/** Geometry of the drawn city (SVG user units). */
export const CS = 40;
export const PAD = 24;
export const city: City = makeCity();
export const VW = city.w * CS + PAD * 2;
export const VH = city.h * CS + PAD * 2;
export const N = city.w * city.h;

/** Must mirror makeCity(): the river column per row and the rows that keep a bridge. */
const BRIDGE_ROWS = new Set([3, 8, 14]);
const riverCol = (y: number) => Math.round(city.w * 0.45 + (y - city.h / 2) * 0.35);

export const isRiver = (i: number) => !Number.isFinite(city.cost[i]);
export const isBridge = (i: number) => {
  const x = i % city.w;
  const y = Math.floor(i / city.w);
  return !isRiver(i) && BRIDGE_ROWS.has(y) && x === riverCol(y);
};
export const cellX = (i: number) => PAD + (i % city.w) * CS;
export const cellY = (i: number) => PAD + Math.floor(i / city.w) * CS;
export const center = (i: number): [number, number] => [cellX(i) + CS / 2, cellY(i) + CS / 2];

/** Isochrone bands: 0-4, 4-8, 8-12, 12+ minutes. Brightest = closest. */
export const BANDS = ["0–4", "4–8", "8–12", "12+"];
export const BAND_FILL = ["#FFD98C", "#FFB23F", "#C96A2B", "#7C2E48"];
export const BAND_ALPHA = [0.92, 0.84, 0.74, 0.66];
export const band = (d: number) => (d <= 4 ? 0 : d <= 8 ? 1 : d <= 12 ? 2 : 3);

const maxPop = Math.max(...city.population);
const tint = interpolateRgb("#1C2549", "#46264F");

export interface CellDef {
  i: number;
  x: number;
  y: number;
  bridge: boolean;
  base: string;
  /** population, 0..1 */
  pn: number;
  /** building footprint size */
  bs: number;
}

/** Every drivable cell with its static look: traffic tint and building density. */
export const CELLS: CellDef[] = [];
for (let i = 0; i < N; i++) {
  if (isRiver(i)) continue;
  const pn = city.population[i] / maxPop;
  CELLS.push({
    i,
    x: cellX(i),
    y: cellY(i),
    bridge: isBridge(i),
    base: tint(Math.min(1, Math.max(0, (city.cost[i] - 1) / 3))),
    pn,
    bs: CS * 0.16 + CS * 0.34 * Math.sqrt(pn),
  });
}

/** A smooth river through the river column (B-spline, so it meanders like the Mtkvari instead of stepping). */
export const RIVER_D = (() => {
  const pts: [number, number][] = [];
  for (let y = -1; y <= city.h; y++) pts.push([PAD + riverCol(y) * CS + CS / 2, PAD + y * CS + CS / 2]);
  return line().curve(curveBasis)(pts) ?? "";
})();

/**
 * Swap refinement (Teitz–Bart vertex substitution) on top of the greedy placement:
 * keep trying to move one station to another block while that lowers the mean time.
 * Pure greedy alone loses to the "evenly spaced" rule of thumb on this city, which would undercut the story.
 */
export function refine(stations: number[], step = 1, maxPasses = 6): number[] {
  const cand: number[] = [];
  for (let i = 0; i < N; i++) {
    if (!isRiver(i) && (i % city.w) % step === 0 && Math.floor(i / city.w) % step === 0) cand.push(i);
  }
  let best = [...stations];
  let bestMean = coverage(city, best).mean;
  for (let pass = 0; pass < maxPasses; pass++) {
    let improved = false;
    for (let j = 0; j < best.length; j++) {
      for (const c of cand) {
        if (best.includes(c)) continue;
        const next = best.map((s, k) => (k === j ? c : s));
        const m = coverage(city, next).mean;
        if (m < bestMean - 1e-9) {
          best = next;
          bestMean = m;
          improved = true;
        }
      }
    }
    if (!improved) break;
  }
  return best;
}

/** Rule of thumb: three stations spaced evenly along the middle row. */
export function ruleOfThumb(): number[] {
  const y = Math.floor(city.h / 2);
  return [0, 1, 2].map((k) => {
    let i = y * city.w + Math.round((city.w * (k + 0.5)) / 3);
    while (isRiver(i)) i++;
    return i;
  });
}

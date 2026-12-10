import { rng } from "./random";

export interface Point {
  x: number;
  y: number;
  /** signal strength: phone pings, sensor reports, calls for help */
  w: number;
}

/** Distress signals after an earthquake, scattered around a few collapse sites (unknown to the algorithm). */
export function makeSignals(count = 160, seed = 11): Point[] {
  const r = rng(seed);
  const sites = [
    { x: 0.25, y: 0.3, s: 0.07 },
    { x: 0.7, y: 0.25, s: 0.09 },
    { x: 0.55, y: 0.7, s: 0.06 },
    { x: 0.2, y: 0.75, s: 0.08 },
    { x: 0.85, y: 0.65, s: 0.05 },
  ];
  const gauss = () => Math.sqrt(-2 * Math.log(r() || 1e-9)) * Math.cos(2 * Math.PI * r());
  const pts: Point[] = [];
  for (let i = 0; i < count; i++) {
    if (r() < 0.12) {
      pts.push({ x: r(), y: r(), w: 0.3 + r() * 0.4 }); // noise
      continue;
    }
    const s = sites[Math.floor(r() * sites.length)];
    pts.push({
      x: Math.min(0.99, Math.max(0.01, s.x + gauss() * s.s)),
      y: Math.min(0.99, Math.max(0.01, s.y + gauss() * s.s)),
      w: 0.6 + r() * 0.4,
    });
  }
  return pts;
}

export interface KMeansIteration {
  centers: { x: number; y: number }[];
  assign: number[];
  /** sum of weighted squared distances, lower is tighter */
  inertia: number;
}

/** Weighted k-means with k-means++ seeding. Returns every iteration for the animation. */
export function kmeans(points: Point[], k: number, seed = 5, maxIter = 20): KMeansIteration[] {
  const r = rng(seed);
  const d2 = (a: { x: number; y: number }, b: { x: number; y: number }) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
  const centers = [{ ...points[Math.floor(r() * points.length)] }];
  while (centers.length < k) {
    const dists = points.map((p) => Math.min(...centers.map((c) => d2(p, c))) * p.w);
    const sum = dists.reduce((a, b) => a + b, 0);
    let t = r() * sum;
    let idx = 0;
    while (idx < dists.length - 1 && t > dists[idx]) t -= dists[idx++];
    centers.push({ ...points[idx] });
  }
  let cs = centers.map(({ x, y }) => ({ x, y }));
  const history: KMeansIteration[] = [];
  let prev: number[] = [];
  for (let it = 0; it < maxIter; it++) {
    const assign = points.map((p) => {
      let best = 0;
      for (let c = 1; c < k; c++) if (d2(p, cs[c]) < d2(p, cs[best])) best = c;
      return best;
    });
    const inertia = points.reduce((s, p, i) => s + p.w * d2(p, cs[assign[i]]), 0);
    history.push({ centers: cs, assign, inertia });
    if (assign.every((a, i) => a === prev[i])) break;
    prev = assign;
    cs = cs.map((c, ci) => {
      let sx = 0;
      let sy = 0;
      let sw = 0;
      points.forEach((p, i) => {
        if (assign[i] === ci) {
          sx += p.x * p.w;
          sy += p.y * p.w;
          sw += p.w;
        }
      });
      return sw ? { x: sx / sw, y: sy / sw } : c;
    });
  }
  return history;
}

/** Share of the total signal weight within `radius` of any team. Measures how many survivors teams can reach. */
export function reach(points: Point[], teams: { x: number; y: number }[], radius = 0.12): number {
  const total = points.reduce((s, p) => s + p.w, 0);
  const got = points.reduce(
    (s, p) => s + (teams.some((t) => Math.hypot(p.x - t.x, p.y - t.y) <= radius) ? p.w : 0),
    0,
  );
  return total ? got / total : 0;
}

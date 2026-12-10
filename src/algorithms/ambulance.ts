import { rng } from "./random";

/** A city as a grid of blocks. Each cell has a travel cost in minutes (traffic, hills, river crossings). */
export interface City {
  w: number;
  h: number;
  cost: number[]; // minutes to drive through a cell; Infinity = river / impassable
  population: number[]; // people living in the cell
}

export function makeCity(w = 18, h = 12, seed = 3): City {
  const r = rng(seed);
  const cost: number[] = [];
  const population: number[] = [];
  // A river crosses the city diagonally, with three bridges.
  const bridges = new Set([3, 8, 14]);
  const cx = w * 0.62;
  const cy = h * 0.4;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const riverX = Math.round(w * 0.45 + (y - h / 2) * 0.35);
      const isRiver = x === riverX && !bridges.has(y);
      const dist = Math.hypot(x - cx, y - cy);
      const traffic = 1 + Math.max(0, 2.2 - dist / 3) + r() * 0.8; // denser centre = slower
      cost.push(isRiver ? Infinity : Math.round(traffic * 10) / 10);
      population.push(isRiver ? 0 : Math.round(200 + 1800 * Math.exp(-dist / 5) + r() * 300));
    }
  }
  return { w, h, cost, population };
}

const DIRS = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
] as const;

/** Binary heap keyed by distance. */
class Heap {
  private a: [number, number][] = [];
  get size() {
    return this.a.length;
  }
  push(item: [number, number]) {
    const a = this.a;
    a.push(item);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p][0] <= a[i][0]) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  pop(): [number, number] {
    const a = this.a;
    const top = a[0];
    const last = a.pop()!;
    if (a.length) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < a.length && a[l][0] < a[m][0]) m = l;
        if (r < a.length && a[r][0] < a[m][0]) m = r;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
    return top;
  }
}

/**
 * Multi-source Dijkstra: minutes from the nearest station to every cell.
 * `order` is the settle order, used to animate the "wave" spreading through the city.
 */
export function dijkstra(city: City, sources: number[]) {
  const n = city.w * city.h;
  const dist = new Array<number>(n).fill(Infinity);
  const from = new Array<number>(n).fill(-1); // index of the station that serves the cell
  const prev = new Array<number>(n).fill(-1);
  const order: number[] = [];
  const done = new Uint8Array(n);
  const heap = new Heap();
  for (const s of sources) {
    if (!Number.isFinite(city.cost[s])) continue;
    dist[s] = 0;
    from[s] = s;
    heap.push([0, s]);
  }
  while (heap.size) {
    const [d, u] = heap.pop();
    if (done[u]) continue;
    done[u] = 1;
    order.push(u);
    const ux = u % city.w;
    const uy = Math.floor(u / city.w);
    for (const [dx, dy] of DIRS) {
      const x = ux + dx;
      const y = uy + dy;
      if (x < 0 || y < 0 || x >= city.w || y >= city.h) continue;
      const v = y * city.w + x;
      const nd = d + city.cost[v];
      if (nd < dist[v]) {
        dist[v] = nd;
        from[v] = from[u];
        prev[v] = u;
        heap.push([nd, v]);
      }
    }
  }
  return { dist, from, prev, order };
}

/** Path from the serving station to `target`, as cell indices. */
export function pathTo(prev: number[], target: number): number[] {
  const path: number[] = [];
  for (let v = target; v !== -1; v = prev[v]) path.push(v);
  return path.reverse();
}

export interface Coverage {
  /** population-weighted mean response time, minutes */
  mean: number;
  /** worst-case response time, minutes */
  worst: number;
  /** share of people reached within `limit` minutes */
  within: number;
}

export function coverage(city: City, stations: number[], limit = 8): Coverage {
  if (!stations.length) return { mean: Infinity, worst: Infinity, within: 0 };
  const { dist } = dijkstra(city, stations);
  let people = 0;
  let weighted = 0;
  let worst = 0;
  let ok = 0;
  for (let i = 0; i < dist.length; i++) {
    const p = city.population[i];
    if (!p) continue;
    people += p;
    weighted += p * dist[i];
    worst = Math.max(worst, dist[i]);
    if (dist[i] <= limit) ok += p;
  }
  return { mean: weighted / people, worst, within: ok / people };
}

/**
 * Greedy station placement (a standard heuristic for the p-median problem):
 * add, one at a time, the station that lowers the mean response time the most.
 */
export function placeStations(city: City, k: number, step = 1): number[] {
  const chosen: number[] = [];
  const candidates: number[] = [];
  for (let i = 0; i < city.cost.length; i++) {
    const x = i % city.w;
    const y = Math.floor(i / city.w);
    if (Number.isFinite(city.cost[i]) && x % step === 0 && y % step === 0) candidates.push(i);
  }
  for (let s = 0; s < k; s++) {
    let best = -1;
    let bestMean = Infinity;
    for (const c of candidates) {
      if (chosen.includes(c)) continue;
      const m = coverage(city, [...chosen, c]).mean;
      if (m < bestMean) {
        bestMean = m;
        best = c;
      }
    }
    if (best >= 0) chosen.push(best);
  }
  return chosen;
}

import { pick, rng } from "./random";

export type Blood = "O" | "A" | "B" | "AB";
export interface Pair {
  id: number;
  patient: Blood;
  donor: Blood;
  /** The donor's tissue type (a simplified stand-in for HLA typing), 1..4. */
  tissue?: number;
  /** Tissue types the patient has antibodies against: a positive crossmatch rules that donor out. */
  antibodies?: number[];
}
export type Cycle = number[];

export type KidneyStep =
  | { kind: "edge"; from: number; to: number }
  | { kind: "cycle"; cycle: Cycle }
  | { kind: "select"; cycles: Cycle[]; transplants: number };

/** Can a kidney from a donor with blood `d` go to a patient with blood `p`? */
export function compatible(d: Blood, p: Blood): boolean {
  if (d === "O") return true;
  if (p === "AB") return true;
  return d === p;
}

/** Full check between two pairs: blood type, then the crossmatch (patient antibodies vs donor tissue). */
export function canGive(from: Pair, to: Pair): boolean {
  if (!compatible(from.donor, to.patient)) return false;
  return !(to.antibodies ?? []).includes(from.tissue ?? 0);
}

// Real-world blood type frequencies, roughly: O 45%, A 40%, B 11%, AB 4%.
const BLOOD_POOL: Blood[] = [..."OOOOOOOOO", ..."AAAAAAAA", "B", "B", "AB"] as Blood[];

const TISSUE_TYPES = 4;

/**
 * Generates pairs where the donor cannot give to their own patient (that is why they need the exchange):
 * either the blood types clash, or the patient has antibodies against the donor's tissue.
 * About a third of patients are "sensitised" (they carry antibodies), as in real exchange pools.
 */
export function makePairs(count: number, seed = 7): Pair[] {
  const r = rng(seed);
  const pairs: Pair[] = [];
  while (pairs.length < count) {
    const patient = pick(r, BLOOD_POOL);
    const donor = pick(r, BLOOD_POOL);
    const tissue = 1 + Math.floor(r() * TISSUE_TYPES);
    const roll = r();
    const antibodies: number[] = [];
    if (roll < 0.35) antibodies.push(1 + Math.floor(r() * TISSUE_TYPES));
    if (roll < 0.1) antibodies.push(1 + ((antibodies[0] + Math.floor(r() * (TISSUE_TYPES - 1))) % TISSUE_TYPES));
    const pair: Pair = { id: pairs.length, patient, donor, tissue, antibodies };
    if (!canGive(pair, pair)) pairs.push(pair);
  }
  return pairs;
}

/** Directed edge i -> j means: donor of pair i can give to the patient of pair j. */
export function edges(pairs: Pair[]): [number, number][] {
  const out: [number, number][] = [];
  for (const a of pairs) for (const b of pairs) if (a.id !== b.id && canGive(a, b)) out.push([a.id, b.id]);
  return out;
}

/** All directed cycles of length 2..maxLen, each listed once starting from its smallest id. */
export function findCycles(pairs: Pair[], maxLen = 3): Cycle[] {
  const adj = new Map<number, number[]>();
  for (const p of pairs) adj.set(p.id, []);
  for (const [a, b] of edges(pairs)) adj.get(a)!.push(b);
  const cycles: Cycle[] = [];
  const walk = (start: number, path: number[]) => {
    const last = path[path.length - 1];
    for (const next of adj.get(last)!) {
      if (next === start && path.length >= 2) cycles.push([...path]);
      else if (next > start && !path.includes(next) && path.length < maxLen) walk(start, [...path, next]);
    }
  };
  for (const p of pairs) walk(p.id, [p.id]);
  return cycles;
}

/** Chooses vertex-disjoint cycles that maximise the number of transplants (exact search, fine for <= ~16 pairs). */
export function bestCycles(cycles: Cycle[]): Cycle[] {
  const sorted = [...cycles].sort((a, b) => b.length - a.length);
  let best: Cycle[] = [];
  let bestScore = 0;
  const total = (cs: Cycle[]) => cs.reduce((s, c) => s + c.length, 0);
  const search = (i: number, used: Set<number>, chosen: Cycle[], score: number) => {
    if (score > bestScore) {
      bestScore = score;
      best = [...chosen];
    }
    // Upper bound: even taking every remaining cycle cannot beat the best.
    let bound = score;
    for (let k = i; k < sorted.length; k++) bound += sorted[k].length;
    if (bound <= bestScore) return;
    for (let k = i; k < sorted.length; k++) {
      const c = sorted[k];
      if (c.some((v) => used.has(v))) continue;
      c.forEach((v) => used.add(v));
      chosen.push(c);
      search(k + 1, used, chosen, score + c.length);
      chosen.pop();
      c.forEach((v) => used.delete(v));
    }
  };
  search(0, new Set(), [], 0);
  return best.length ? best : total(best) === 0 ? [] : best;
}

/** Greedy baseline: take cycles in discovery order. This is how a human matching by hand usually does it. */
export function greedyCycles(cycles: Cycle[]): Cycle[] {
  const used = new Set<number>();
  const out: Cycle[] = [];
  for (const c of cycles) {
    if (c.some((v) => used.has(v))) continue;
    c.forEach((v) => used.add(v));
    out.push(c);
  }
  return out;
}

export function transplants(cs: Cycle[]): number {
  return cs.reduce((s, c) => s + c.length, 0);
}

/** Step trace for the animation: edges, then cycles found, then the optimal selection. */
export function kidneyTrace(pairs: Pair[], maxLen = 3): KidneyStep[] {
  const steps: KidneyStep[] = edges(pairs).map(([from, to]) => ({ kind: "edge", from, to }));
  const cycles = findCycles(pairs, maxLen);
  for (const cycle of cycles) steps.push({ kind: "cycle", cycle });
  const best = bestCycles(cycles);
  steps.push({ kind: "select", cycles: best, transplants: transplants(best) });
  return steps;
}

/** Are the given cycles valid (real cycles in the graph, no pair used twice)? */
export function validSelection(pairs: Pair[], cs: Cycle[]): boolean {
  const used = new Set<number>();
  const byId = new Map(pairs.map((p) => [p.id, p]));
  for (const c of cs) {
    for (let i = 0; i < c.length; i++) {
      const a = byId.get(c[i]);
      const b = byId.get(c[(i + 1) % c.length]);
      if (!a || !b || !canGive(a, b) || used.has(a.id)) return false;
      used.add(a.id);
    }
  }
  return true;
}

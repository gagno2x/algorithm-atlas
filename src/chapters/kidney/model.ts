import {
  bestCycles,
  edges,
  findCycles,
  greedyCycles,
  kidneyTrace,
  makePairs,
  transplants,
  type Cycle,
  type Pair,
} from "../../algorithms/kidney";
import { forceLayout, type Pt } from "./layout";

/**
 * Hand-picked seeds. With blood type as the only test, most random pools contain no loop at all,
 * which makes a dull lab. These all hold several possible exchanges and a few pairs left out.
 */
export const SCENARIOS: { n: 10 | 12; seed: number }[] = [
  // Each one has 3-way loops and a pool where taking loops in order leaves transplants on the table.
  { n: 12, seed: 133 },
  { n: 10, seed: 270 },
  { n: 12, seed: 162 },
  { n: 10, seed: 133 },
  { n: 12, seed: 241 },
  { n: 10, seed: 203 },
];

/** Watch frames: one per source node for arrows (keeps the step count readable), one per loop, one for the choice. */
export type Frame =
  | { kind: "edges"; from: number; to: number[] }
  | { kind: "cycle"; cycle: Cycle }
  | { kind: "select"; cycles: Cycle[]; transplants: number };

export function buildFrames(pairs: Pair[]): Frame[] {
  const out: Frame[] = [];
  for (const st of kidneyTrace(pairs)) {
    if (st.kind === "edge") {
      const last = out[out.length - 1];
      if (last && last.kind === "edges" && last.from === st.from) last.to.push(st.to);
      else out.push({ kind: "edges", from: st.from, to: [st.to] });
    } else if (st.kind === "cycle") out.push({ kind: "cycle", cycle: st.cycle });
    else out.push({ kind: "select", cycles: st.cycles, transplants: st.transplants });
  }
  return out;
}

export const edgeKey = (a: number, b: number) => `${a}>${b}`;

/** Every directed arc used by a set of loops. */
export function cycleArcs(cs: Cycle[]): Set<string> {
  const s = new Set<string>();
  for (const c of cs) for (let i = 0; i < c.length; i++) s.add(edgeKey(c[i], c[(i + 1) % c.length]));
  return s;
}

export interface Scenario {
  pairs: Pair[];
  edgeList: [number, number][];
  cycles: Cycle[];
  best: Cycle[];
  greedy: Cycle[];
  bestT: number;
  greedyT: number;
  frames: Frame[];
  edgeFrames: number;
  cycleFrames: number;
  unit: Pt[];
}

export function buildScenario(index: number): Scenario {
  const { n, seed } = SCENARIOS[index % SCENARIOS.length];
  const pairs = makePairs(n, seed);
  const edgeList = edges(pairs);
  const cycles = findCycles(pairs);
  const best = bestCycles(cycles);
  const greedy = greedyCycles(cycles);
  const frames = buildFrames(pairs);
  return {
    pairs,
    edgeList,
    cycles,
    best,
    greedy,
    bestT: transplants(best),
    greedyT: transplants(greedy),
    frames,
    edgeFrames: frames.filter((f) => f.kind === "edges").length,
    cycleFrames: frames.filter((f) => f.kind === "cycle").length,
    unit: forceLayout(pairs, edgeList, seed),
  };
}

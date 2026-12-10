export interface FlowEdge {
  from: string;
  to: string;
  cap: number;
}

export interface FlowStep {
  path: string[];
  amount: number;
  total: number;
}

/**
 * Vaccine distribution network: a factory, two airports, warehouses, and regions.
 * Capacities are thousands of doses per day. Regions connect to the sink with their demand.
 */
export const VACCINE_NETWORK = {
  nodes: [
    { id: "factory", kind: "source" },
    { id: "airportA", kind: "hub" },
    { id: "airportB", kind: "hub" },
    { id: "coldNorth", kind: "store" },
    { id: "coldSouth", kind: "store" },
    { id: "coldEast", kind: "store" },
    { id: "r1", kind: "region", demand: 40 },
    { id: "r2", kind: "region", demand: 35 },
    { id: "r3", kind: "region", demand: 30 },
    { id: "r4", kind: "region", demand: 25 },
    { id: "r5", kind: "region", demand: 20 },
    { id: "people", kind: "sink" },
  ],
  edges: [
    { from: "factory", to: "airportA", cap: 80 },
    { from: "factory", to: "airportB", cap: 60 },
    { from: "airportA", to: "coldNorth", cap: 45 },
    { from: "airportA", to: "coldSouth", cap: 30 },
    { from: "airportB", to: "coldSouth", cap: 25 },
    { from: "airportB", to: "coldEast", cap: 40 },
    { from: "coldNorth", to: "r1", cap: 30 },
    { from: "coldNorth", to: "r2", cap: 20 },
    { from: "coldSouth", to: "r2", cap: 20 },
    { from: "coldSouth", to: "r3", cap: 35 },
    { from: "coldEast", to: "r4", cap: 25 },
    { from: "coldEast", to: "r5", cap: 20 },
    { from: "coldEast", to: "r3", cap: 10 },
    { from: "r1", to: "people", cap: 40 },
    { from: "r2", to: "people", cap: 35 },
    { from: "r3", to: "people", cap: 30 },
    { from: "r4", to: "people", cap: 25 },
    { from: "r5", to: "people", cap: 20 },
  ] as FlowEdge[],
};

/**
 * Edmonds–Karp max flow (BFS for shortest augmenting paths).
 * Returns the final flow per edge and each augmenting step for the animation.
 */
export function maxFlow(edges: FlowEdge[], source: string, sink: string) {
  const res = new Map<string, Map<string, number>>();
  const add = (a: string, b: string, c: number) => {
    if (!res.has(a)) res.set(a, new Map());
    if (!res.has(b)) res.set(b, new Map());
    res.get(a)!.set(b, (res.get(a)!.get(b) ?? 0) + c);
    if (!res.get(b)!.has(a)) res.get(b)!.set(a, 0);
  };
  for (const e of edges) add(e.from, e.to, e.cap);
  const steps: FlowStep[] = [];
  let total = 0;
  for (;;) {
    const parent = new Map<string, string>();
    const queue = [source];
    parent.set(source, source);
    while (queue.length && !parent.has(sink)) {
      const u = queue.shift()!;
      for (const [v, c] of res.get(u) ?? []) {
        if (c > 0 && !parent.has(v)) {
          parent.set(v, u);
          queue.push(v);
        }
      }
    }
    if (!parent.has(sink)) break;
    const path = [sink];
    let amount = Infinity;
    for (let v = sink; v !== source; v = parent.get(v)!) {
      const u = parent.get(v)!;
      amount = Math.min(amount, res.get(u)!.get(v)!);
      path.push(u);
    }
    path.reverse();
    for (let i = 0; i + 1 < path.length; i++) {
      const u = path[i];
      const v = path[i + 1];
      res.get(u)!.set(v, res.get(u)!.get(v)! - amount);
      res.get(v)!.set(u, res.get(v)!.get(u)! + amount);
    }
    total += amount;
    steps.push({ path, amount, total });
  }
  const flow = edges.map((e) => ({ ...e, flow: Math.max(0, e.cap - (res.get(e.from)!.get(e.to) ?? 0)) }));
  return { total, flow, steps };
}

/** Naive allocation: each hub splits its supply evenly regardless of where it can go. Used for comparison. */
export function proportionalFlow(edges: FlowEdge[], source: string, sink: string): number {
  const inflow = new Map<string, number>([[source, Infinity]]);
  const order: string[] = [source];
  const seen = new Set(order);
  for (let i = 0; i < order.length; i++) {
    for (const e of edges) if (e.from === order[i] && !seen.has(e.to)) {
      seen.add(e.to);
      order.push(e.to);
    }
  }
  for (const u of order) {
    if (u === sink) continue;
    const out = edges.filter((e) => e.from === u);
    const supply = Math.min(inflow.get(u) ?? 0, out.reduce((s, e) => s + e.cap, 0));
    const share = supply / Math.max(1, out.length);
    for (const e of out) inflow.set(e.to, (inflow.get(e.to) ?? 0) + Math.min(e.cap, share));
  }
  return Math.round(inflow.get(sink) ?? 0);
}

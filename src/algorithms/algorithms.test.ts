import { describe, expect, it } from "vitest";
import { bestCycles, canGive, compatible, findCycles, greedyCycles, makePairs, transplants, validSelection } from "./kidney";
import { coverage, dijkstra, makeCity, pathTo, placeStations } from "./ambulance";
import { greedyKnapsack, knapsack, RELIEF_CARGO, totals } from "./knapsack";
import { maxFlow, proportionalFlow, VACCINE_NETWORK } from "./maxflow";
import { kmeans, makeSignals, reach } from "./kmeans";
import { blockingPairs, galeShapley, makeMarket, naiveMatch } from "./galeShapley";

describe("kidney exchange", () => {
  it("follows blood compatibility rules", () => {
    expect(compatible("O", "AB")).toBe(true);
    expect(compatible("A", "O")).toBe(false);
    expect(compatible("AB", "AB")).toBe(true);
    expect(compatible("B", "A")).toBe(false);
  });

  it("generates only pairs whose donor cannot give to their own patient", () => {
    for (const p of makePairs(12)) expect(canGive(p, p)).toBe(false);
  });

  it("a positive crossmatch blocks a blood-compatible donor", () => {
    const a = { id: 0, patient: "A" as const, donor: "O" as const, tissue: 2, antibodies: [] };
    const b = { id: 1, patient: "A" as const, donor: "A" as const, tissue: 1, antibodies: [2] };
    expect(compatible(a.donor, b.patient)).toBe(true);
    expect(canGive(a, b)).toBe(false);
    expect(canGive(b, a)).toBe(true);
  });

  it("with tissue checks, the exact search beats taking loops in order", () => {
    const pairs = makePairs(12, 133);
    const cycles = findCycles(pairs);
    expect(cycles.some((c) => c.length === 3)).toBe(true);
    expect(transplants(bestCycles(cycles))).toBeGreaterThan(transplants(greedyCycles(cycles)));
  });

  it("finds a valid selection at least as good as greedy", () => {
    const pairs = makePairs(12, 4);
    const cycles = findCycles(pairs);
    const best = bestCycles(cycles);
    expect(validSelection(pairs, best)).toBe(true);
    expect(transplants(best)).toBeGreaterThanOrEqual(transplants(greedyCycles(cycles)));
  });

  it("finds the 2-cycle in a tiny example", () => {
    const pairs = [
      { id: 0, patient: "A" as const, donor: "B" as const },
      { id: 1, patient: "B" as const, donor: "A" as const },
    ];
    expect(findCycles(pairs)).toEqual([[0, 1]]);
  });
});

describe("ambulance placement", () => {
  const city = makeCity();
  it("dijkstra reaches every land cell and paths start at a station", () => {
    const s = placeStations(city, 1, 3);
    const { dist, prev } = dijkstra(city, s);
    const target = city.cost.findIndex((c, i) => Number.isFinite(c) && i !== s[0]);
    expect(Number.isFinite(dist[target])).toBe(true);
    expect(pathTo(prev, target)[0]).toBe(s[0]);
  });

  it("more stations never make response time worse", () => {
    const one = coverage(city, placeStations(city, 1, 2));
    const three = coverage(city, placeStations(city, 3, 2));
    expect(three.mean).toBeLessThan(one.mean);
    expect(three.within).toBeGreaterThanOrEqual(one.within);
  });
});

describe("knapsack", () => {
  it("is optimal on a known case and beats or ties greedy", () => {
    const items = [
      { id: "a", weight: 5, value: 10 },
      { id: "b", weight: 4, value: 40 },
      { id: "c", weight: 6, value: 30 },
      { id: "d", weight: 3, value: 50 },
    ];
    expect(knapsack(items, 10).best).toBe(90);
    const r = knapsack(RELIEF_CARGO, 20);
    expect(totals(RELIEF_CARGO, r.chosen).weight).toBeLessThanOrEqual(20);
    expect(totals(RELIEF_CARGO, r.chosen).value).toBe(r.best);
    expect(r.best).toBeGreaterThanOrEqual(greedyKnapsack(RELIEF_CARGO, 20).value);
  });
});

describe("max flow", () => {
  it("matches min cut and respects capacities", () => {
    const { total, flow } = maxFlow(VACCINE_NETWORK.edges, "factory", "people");
    // Min cut: airport A can only forward 75 (45 + 30), plus airport B's 60.
    expect(total).toBe(135);
    for (const e of flow) expect(e.flow).toBeLessThanOrEqual(e.cap);
    expect(proportionalFlow(VACCINE_NETWORK.edges, "factory", "people")).toBeLessThan(total);
  });
});

describe("k-means", () => {
  it("inertia never increases", () => {
    const pts = makeSignals();
    const hist = kmeans(pts, 5);
    for (let i = 1; i < hist.length; i++) expect(hist[i].inertia).toBeLessThanOrEqual(hist[i - 1].inertia + 1e-9);
    expect(reach(pts, hist[hist.length - 1].centers)).toBeGreaterThan(reach(pts, [{ x: 0.5, y: 0.5 }]));
  });
});

describe("gale-shapley", () => {
  it("produces a stable matching within capacities", () => {
    for (const seed of [1, 2, 3, 4, 5]) {
      const m = makeMarket(seed);
      const { match } = galeShapley(m);
      expect(blockingPairs(m, match)).toEqual([]);
      for (const sc of m.schools) {
        expect(Object.values(match).filter((x) => x === sc.id).length).toBeLessThanOrEqual(sc.seats);
      }
    }
  });

  it("the naive method usually leaves blocking pairs", () => {
    const counts = [1, 2, 3, 4, 5].map((s) => blockingPairs(makeMarket(s), naiveMatch(makeMarket(s))).length);
    expect(counts.some((c) => c > 0)).toBe(true);
  });
});

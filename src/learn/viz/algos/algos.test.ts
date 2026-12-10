import { describe, expect, it } from "vitest";
import { randomArray } from "../core";
import * as A from "./arrays";
import * as G from "./graphs";
import * as D from "./grids";
import * as Y from "./greedy";

const last = <S,>(f: { state: S }[]) => f[f.length - 1].state;

describe("sorting tracers end with a sorted array", () => {
  const tracers = { bubble: A.traceBubble, selection: A.traceSelection, insertion: A.traceInsertion, merge: A.traceMerge, quick: A.traceQuick, heap: A.traceHeap };
  for (const [name, fn] of Object.entries(tracers)) {
    it(name, () => {
      for (let seed = 1; seed < 40; seed++) {
        const input = randomArray(1 + (seed % 10), -20, 40, seed);
        expect(last(fn(input)).a).toEqual([...input].sort((x, y) => x - y));
      }
      expect(last(fn([5, 5, 5])).a).toEqual([5, 5, 5]);
    });
  }
  it("counting", () => {
    for (let seed = 1; seed < 30; seed++) {
      const input = randomArray(8, 0, 9, seed);
      expect(last(A.traceCounting(input)).a).toEqual([...input].sort((x, y) => x - y));
    }
  });
  it("does not mutate the input", () => {
    const input = [3, 1, 2];
    A.traceQuick(input);
    expect(input).toEqual([3, 1, 2]);
  });
  it("selection sort counts n(n-1)/2 comparisons", () => {
    expect(last(A.traceSelection([5, 4, 3, 2, 1])).stats!.comparisons).toBe(10);
  });
});

describe("searching", () => {
  it("binary search finds present values and rejects absent ones", () => {
    const a = [3, 8, 12, 17, 21, 26, 30];
    for (const t of a) {
      const f = A.traceBinary(a, t);
      const s = last(f);
      const found = Object.entries(s.roles).find(([, r]) => r === "found");
      expect(found && a[Number(found[0])]).toBe(t);
    }
    const miss = last(A.traceBinary(a, 13));
    expect(Object.values(miss.roles)).not.toContain("found");
  });
  it("binary search makes at most floor(log2 n) + 1 comparisons", () => {
    const a = Array.from({ length: 64 }, (_, i) => i * 2);
    for (const t of [-1, 0, 63, 64, 127, 200]) expect(last(A.traceBinary(a, t)).stats!.comparisons).toBeLessThanOrEqual(7);
  });
});

describe("graph tracers", () => {
  const city = G.PRESETS.city;
  it("Dijkstra, Bellman-Ford and Floyd-Warshall agree on non-negative graphs", () => {
    const n = city.names.length;
    const fw = last(G.traceFloyd(city)).matrix!;
    for (let s = 0; s < n; s++) {
      const dj = G.dijkstraDist(city, s);
      const bf = last(G.traceBellman(city, s)).badge!;
      expect(bf).toEqual(dj.map(String));
      expect(fw[s]).toEqual(dj);
    }
  });
  it("Dijkstra's final path length matches its distance", () => {
    const s = last(G.traceDijkstra(city, 0, 6));
    expect(s.total).toBe(G.dijkstraDist(city, 0)[6]);
    const w = Object.entries(s.edgeRoles).filter(([, r]) => r === "path").reduce((acc, [e]) => acc + city.edges[+e].w, 0);
    expect(w).toBe(s.total);
  });
  it("Bellman-Ford handles negative edges and detects negative cycles", () => {
    const neg = G.PRESETS.negative;
    const bf = last(G.traceBellman(neg, 0)).badge!;
    // A→C (5) → B (−3) = 2 beats A→B (4).
    expect(bf[1]).toBe("2");
    const cyc = G.parseEdges("A B 1, B C -2, C A -2", true, true)!;
    const say = G.traceBellman(cyc, 0).at(-1)!.say.en;
    expect(say).toMatch(/negative cycle/);
  });
  it("Kruskal and Prim find spanning trees of equal weight", () => {
    for (let seed = 1; seed < 15; seed++) {
      const g = { ...city, edges: city.edges.map((e, i) => ({ ...e, w: 1 + ((seed * 7 + i * 13) % 11) })) };
      const k = last(G.traceKruskal(g)).total;
      const p = last(G.tracePrim(g, seed % 7)).total;
      expect(k).toBe(p);
      expect(Object.values(last(G.traceKruskal(g)).edgeRoles).filter((r) => r === "path")).toHaveLength(6);
    }
  });
  it("topological order respects every edge; cycles are reported", () => {
    const dag = G.PRESETS.dag;
    const order = last(G.traceTopo(dag)).order!;
    expect(order).toHaveLength(dag.names.length);
    for (const e of dag.edges) expect(order.indexOf(dag.names[e.u])).toBeLessThan(order.indexOf(dag.names[e.v]));
    expect(last(G.traceTopo(G.PRESETS.cycle)).order!.length).toBeLessThan(G.PRESETS.cycle.names.length);
  });
  it("cycle detection", () => {
    expect(G.traceCycle(G.PRESETS.cycle).at(-1)!.say.en).toMatch(/cycle B → C → D → B/);
    expect(G.traceCycle(G.PRESETS.dag).at(-1)!.say.en).toMatch(/no cycle/);
  });
  it("BFS visits every reachable node once, nearest first", () => {
    const order = last(G.traceBFS(G.PRESETS.grid, 0)).order!;
    expect(new Set(order).size).toBe(8);
    expect(order.slice(0, 3)).toEqual(["A", "B", "E"]);
    expect(last(G.traceDFS(G.PRESETS.grid, 0)).order!).toHaveLength(8);
  });
});

describe("dynamic programming", () => {
  it("fibonacci", () => {
    expect(last(D.traceFib(10)).cells[0][10]).toBe("55");
  });
  it("knapsack matches brute force", () => {
    const items: [number, number][] = [[2, 3], [3, 4], [4, 5], [5, 6]];
    for (let cap = 1; cap <= 10; cap++) {
      let best = 0;
      for (let m = 0; m < 16; m++) {
        let w = 0;
        let v = 0;
        items.forEach(([iw, iv], i) => m & (1 << i) && ((w += iw), (v += iv)));
        if (w <= cap) best = Math.max(best, v);
      }
      expect(Number(last(D.traceKnapsack(items, cap)).cells[4][cap])).toBe(best);
    }
  });
  it("LCS of the textbook example is 4", () => {
    const s = last(D.traceLCS("ABCBDAB", "BDCABA"));
    expect(s.cells[7][6]).toBe("4");
    expect(s.side![0].items[0]).toHaveLength(4);
  });
  it("coin change beats greedy on 1, 3, 4 → 6", () => {
    expect(last(D.traceCoins([1, 3, 4], 6)).cells[0][6]).toBe("2");
    expect(last(D.traceCoins([5, 10], 3)).cells[0][3]).toBe("∞");
  });
  it("grid paths without walls is a binomial", () => {
    const g = Array.from({ length: 3 }, () => [false, false, false, false]);
    expect(last(D.traceGridPaths(g)).cells[2][3]).toBe("10");
  });
});

describe("backtracking", () => {
  it("n-queens boards are valid", () => {
    for (const n of [4, 5, 6]) {
      const cells = last(D.traceQueens(n)).cells;
      const qs = cells.map((r) => r.indexOf("♛"));
      expect(qs.every((c) => c >= 0)).toBe(true);
      for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) {
        expect(qs[a]).not.toBe(qs[b]);
        expect(Math.abs(qs[a] - qs[b])).not.toBe(b - a);
      }
    }
  });
  it("sudoku solution is valid", () => {
    const cells = last(D.traceSudoku([[1, 0, 0, 4], [0, 0, 1, 0], [0, 1, 0, 0], [4, 0, 0, 1]])).cells.map((r) => r.map(Number));
    for (let i = 0; i < 4; i++) {
      expect(new Set(cells[i]).size).toBe(4);
      expect(new Set(cells.map((r) => r[i])).size).toBe(4);
    }
  });
  it("permutations of 3 items", () => {
    expect(last(D.tracePermutations(["A", "B", "C"])).side![0].items).toEqual(["ABC", "ACB", "BAC", "BCA", "CAB", "CBA"]);
  });
  it("maze path is connected and ends at the exit", () => {
    const walls = ["..#....", ".##.##.", "....#..", "#.#.#.#", "..#...."].map((r) => r.split("").map((c) => c === "#"));
    const s = last(D.traceMaze(walls));
    expect(s.roles["4,6"]).toBe("path");
    expect(s.roles["0,0"]).toBe("path");
  });
});

describe("greedy", () => {
  it("activity selection picks the classic 4", () => {
    const items = Y.parseIntervals("1-4, 3-5, 0-6, 5-7, 3-9, 5-9, 6-10, 8-11, 8-12, 2-14, 12-16")!;
    const s = last(Y.traceActivity(items));
    expect(Object.values(s.roles).filter((r) => r === "found")).toHaveLength(4);
  });
  it("meeting rooms equals the maximum overlap", () => {
    const items = Y.parseIntervals("9-10, 9-12, 10-11, 11-13, 12-14, 13-15, 10-12")!;
    const s = last(Y.traceRooms(items));
    let maxOverlap = 0;
    for (let t = 0; t < 24; t += 0.5) maxOverlap = Math.max(maxOverlap, items.filter((i) => i.s <= t && t < i.e).length);
    expect(Math.max(...s.rooms!) + 1).toBe(maxOverlap);
  });
  it("huffman codes are prefix-free and frequent letters are not longer", () => {
    const codes = Y.huffmanCodes("abracadabra");
    const list = Object.values(codes);
    for (const a of list) for (const b of list) if (a !== b) expect(b.startsWith(a)).toBe(false);
    expect(codes.a.length).toBeLessThanOrEqual(codes.c.length);
    const bits = [..."abracadabra"].reduce((s, ch) => s + codes[ch].length, 0);
    expect(bits).toBe(23);
  });
});

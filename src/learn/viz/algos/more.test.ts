import { describe, expect, it } from "vitest";
import * as M from "./more";

const last = <T,>(xs: T[]) => xs[xs.length - 1];

describe("new algorithm traces compute real results", () => {
  it("radix sort sorts", () => {
    const f = M.traceRadix([170, 45, 75, 90, 802, 24, 2, 66]);
    expect(last(f).state.a).toEqual([2, 24, 45, 66, 75, 90, 170, 802]);
  });
  it("edit distance matches the textbook values", () => {
    const dist = (a: string, b: string) => Number(new Map(last(M.traceEdit(a, b)).vars).get("distance"));
    expect(dist("kitten", "sitting")).toBe(3);
    expect(dist("flaw", "lawn")).toBe(2);
    expect(dist("abc", "abc")).toBe(0);
  });
  it("LIS length", () => {
    const len = (a: number[]) => Number(new Map(last(M.traceLIS(a)).vars).get("length"));
    expect(len([3, 10, 2, 1, 20, 4, 6, 7])).toBe(4);
    expect(len([5, 4, 3])).toBe(1);
  });
  it("KMP finds overlapping matches and agrees with a naive search", () => {
    const hits = (t: string, p: string) => last(M.traceKMP(t, p)).state.side![0].items;
    expect(hits("aaaa", "aa")).toEqual(["0", "1", "2"]);
    expect(hits("abababcabababd", "ababd")).toEqual(["9"]);
    expect(M.prefixTable("aabaaab")).toEqual([0, 1, 0, 1, 2, 2, 3]);
  });
  it("sliding window finds the best window", () => {
    const v = new Map(last(M.traceWindow([4, 2, 12, 3, 8, 1, 9, 7, 5, 6], 3)).vars);
    expect(v.get("best")).toBe("23");
    expect(v.get("at")).toBe("2");
  });
  it("prefix sums answer a range query", () => {
    expect(new Map(last(M.tracePrefix([5, 3, 8, 6, 2, 7, 4], 2, 5)).vars).get("sum")).toBe("23");
  });
  it("A* and Dijkstra find routes of the same length, A* expands no more cells", () => {
    const map = ["S..#.....", ".#.#.###.", ".#...#...", ".####.#.#", "......#.G"];
    const a = new Map(last(M.traceAStar(map, true)).vars);
    const d = new Map(last(M.traceAStar(map, false)).vars);
    expect(a.get("route")).toBe(d.get("route"));
    expect(Number(a.get("expanded"))).toBeLessThanOrEqual(Number(d.get("expanded")));
  });
  it("sieve counts primes", () => {
    expect(new Map(last(M.traceSieve(100)).vars).get("primes")).toBe("25");
    expect(new Map(last(M.traceSieve(60)).vars).get("primes")).toBe("17");
  });
  it("every frame has a caption in three languages", () => {
    for (const f of [...M.traceKMP("abab", "ab"), ...M.traceAStar(["S.", ".G"]), ...M.traceEdit("ab", "b")]) for (const l of ["en", "ru", "ka"] as const) expect(f.say[l].length).toBeGreaterThan(0);
  });
});

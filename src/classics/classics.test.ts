import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { HARNESS_PY } from "../tracks/python/harness";
import { PROBLEMS } from "../tracks/python/problems";
import { CLASSICS } from "./content";
import {
  bresenham,
  gcd,
  hanoiMoves,
  kmpSearch,
  prefixTable,
  rhoNext,
  traceEuclid,
  traceFloyd,
  traceHanoi,
  traceKadane,
  traceKmp,
  traceLine,
  traceMajority,
  traceNewton,
  traceShuffle,
  traceSieve,
} from "./traces";

const MKHEDRULI = /[ა-ჰ]/;
const CYRILLIC = /[Ѐ-ӿ]/;
const last = <T>(a: T[]) => a[a.length - 1];

describe("famous algorithms: content", () => {
  it("has twenty-plus classics with unique ids, oldest first, written in three languages", () => {
    expect(CLASSICS.length).toBeGreaterThanOrEqual(20);
    expect(new Set(CLASSICS.map((c) => c.id)).size).toBe(CLASSICS.length);
    for (let i = 1; i < CLASSICS.length; i++) expect(CLASSICS[i].year).toBeGreaterThanOrEqual(CLASSICS[i - 1].year);
    for (const c of CLASSICS) {
      const texts = [c.name, c.who, c.when, c.tagline, ...c.history, ...c.how, c.insight, ...c.facts.map((f) => f.label)];
      for (const t of texts) for (const l of ["en", "ru", "ka"] as const) expect(t[l].trim().length, `${c.id} ${l}`).toBeGreaterThan(0);
      for (const t of [c.tagline, ...c.history, ...c.how, c.insight]) {
        expect(t.ru, c.id).toMatch(CYRILLIC);
        expect(t.ka, c.id).toMatch(MKHEDRULI);
      }
      expect(c.source.href).toMatch(/^https:\/\//);
    }
  });

  it("links every classic to a Python problem that links back", () => {
    for (const c of CLASSICS) {
      const p = PROBLEMS.find((x) => x.id === c.problem);
      expect(p, c.id).toBeDefined();
      expect(p!.classic).toBe(c.id);
    }
  });
});

describe("famous algorithms: traces are correct", () => {
  it("Euclid ends at the gcd and the squares tile the rectangle", () => {
    for (const [a, b] of [
      [1071, 462],
      [21, 13],
      [10, 10],
      [7, 1],
    ]) {
      const f = traceEuclid(a, b);
      const end = last(f).state;
      expect(end.g).toBe(gcd(a, b));
      const area = end.squares.reduce((s, q) => s + q.s * q.s, 0);
      expect(area).toBe(a * b);
    }
    expect(gcd(1071, 462)).toBe(21);
  });

  it("the sieve leaves exactly the primes", () => {
    for (const n of [2, 30, 100, 150]) {
      const cells = last(traceSieve(n)).state.cells;
      const primes = cells.map((c, i) => (c === "prime" || c === "open" ? i : -1)).filter((i) => i >= 2);
      const naive = Array.from({ length: n + 1 }, (_, i) => i).filter((i) => i >= 2 && Array.from({ length: i - 2 }, (_, d) => d + 2).every((d) => i % d !== 0));
      expect(primes, `n=${n}`).toEqual(naive);
    }
  });

  it("Newton converges to the root and the error shrinks", () => {
    for (const s of [2, 10, 99999]) {
      const xs = last(traceNewton(s)).state.xs;
      expect(Math.abs(last(xs) - Math.sqrt(s))).toBeLessThan(1e-9 * Math.sqrt(s));
      for (let i = 2; i < xs.length; i++) expect(Math.abs(xs[i] - Math.sqrt(s))).toBeLessThanOrEqual(Math.abs(xs[i - 1] - Math.sqrt(s)));
    }
  });

  it("Hanoi takes 2^n − 1 legal moves and ends on the last peg", () => {
    for (const n of [2, 4, 7]) {
      expect(hanoiMoves(n)).toHaveLength(2 ** n - 1);
      const f = traceHanoi(n);
      const end = last(f).state;
      expect(end.pegs[2]).toEqual(Array.from({ length: n }, (_, i) => n - i));
      for (const fr of f) for (const peg of fr.state.pegs) for (let i = 1; i < peg.length; i++) expect(peg[i]).toBeLessThan(peg[i - 1]);
    }
  });

  it("the shuffle is a permutation", () => {
    for (const seed of [1, 7, 42]) {
      const a = last(traceShuffle(8, seed)).state.a;
      expect([...a].sort((x, y) => x - y)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    }
  });

  it("Floyd finds the loop entrance μ", () => {
    for (const mu of [0, 1, 3, 6]) {
      for (const lam of [3, 5, 10]) {
        expect(rhoNext(mu, lam)).toHaveLength(mu + lam);
        const end = last(traceFloyd(mu, lam)).state;
        expect(end.slow, `μ=${mu} λ=${lam}`).toBe(mu);
        expect(end.fast).toBe(mu);
      }
    }
  });

  it("the majority vote keeps the majority", () => {
    const end = last(traceMajority("A B A C A B B A A C A".split(" "))).state;
    expect(end.candidate).toBe("A");
  });

  it("Kadane matches brute force", () => {
    const cases = [
      [-2, 1, -3, 4, -1, 2, 1, -5, 4],
      [-3, -1, -2],
      [5, -9, 6, -2, 3],
      [1],
    ];
    for (const a of cases) {
      let brute = -Infinity;
      for (let i = 0; i < a.length; i++) {
        let s = 0;
        for (let j = i; j < a.length; j++) brute = Math.max(brute, (s += a[j]));
      }
      const end = last(traceKadane(a)).state;
      expect(end.best).toBe(brute);
      expect(a.slice(end.bestL, end.bestR + 1).reduce((x, y) => x + y, 0)).toBe(brute);
    }
  });

  it("KMP finds the same matches as the naive search", () => {
    const naive = (t: string, p: string) => Array.from({ length: Math.max(0, t.length - p.length + 1) }, (_, i) => i).filter((i) => t.startsWith(p, i));
    expect(prefixTable("ABABCABAB")).toEqual([0, 0, 1, 2, 0, 1, 2, 3, 4]);
    for (const [t, p] of [
      ["ABABDABACDABABCABAB", "ABABCABAB"],
      ["aaaaa", "aa"],
      ["abababa", "aba"],
      ["abc", "d"],
    ]) {
      expect(kmpSearch(t, p)).toEqual(naive(t, p));
      expect(last(traceKmp(t, p)).state.hits).toEqual(naive(t, p));
    }
  });

  it("Bresenham draws a connected line between the endpoints", () => {
    for (const [x0, y0, x1, y1] of [
      [1, 2, 16, 8],
      [0, 0, 0, 5],
      [5, 1, 0, 3],
      [3, 3, 3, 3],
    ]) {
      const pts = bresenham(x0, y0, x1, y1);
      expect(pts[0]).toEqual([x0, y0]);
      expect(last(pts)).toEqual([x1, y1]);
      expect(pts).toHaveLength(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) + 1);
      for (let i = 1; i < pts.length; i++) {
        expect(Math.abs(pts[i][0] - pts[i - 1][0])).toBeLessThanOrEqual(1);
        expect(Math.abs(pts[i][1] - pts[i - 1][1])).toBeLessThanOrEqual(1);
      }
      expect(last(traceLine(x0, y0, x1, y1)).state.pts).toEqual(pts);
    }
  });
});

const PYTHON = ["python", "python3"].find((cmd) => spawnSync(cmd, ["--version"]).status === 0);

describe.skipIf(!PYTHON)("python problems: reference solutions pass (CPython)", () => {
  it("every solution passes and avoids forbidden names, every starter fails", () => {
    const dir = mkdtempSync(join(tmpdir(), "atlas-py-"));
    // Starters are checked only for the new problems: some older starters are slow on purpose (naive recursion).
    const classic = new Set(CLASSICS.map((c) => c.problem));
    const payloads = PROBLEMS.flatMap((p) =>
      (classic.has(p.id) ? (["solution", "starter"] as const) : (["solution"] as const)).map((kind) => ({
        id: p.id,
        kind,
        code: kind === "solution" ? p.solution.code : p.starter,
        fn: p.fn,
        tests: p.tests,
        compare: p.compare,
        forbid: p.forbid,
      })),
    );
    writeFileSync(join(dir, "payloads.json"), JSON.stringify(payloads));
    writeFileSync(
      join(dir, "check.py"),
      `${HARNESS_PY}\nimport json, sys\nout = []\nfor p in json.load(open(sys.argv[1], encoding="utf-8")):\n    r = json.loads(__atlas_run(json.dumps(p)))\n    ok = r["error"] is None and r["forbidden"] is None and r["missing"] is None and all(t["pass"] for t in r["tests"])\n    out.append({"id": p["id"], "kind": p["kind"], "ok": ok, "detail": r})\nprint(json.dumps(out))\n`,
    );
    const raw = execFileSync(PYTHON!, ["-I", join(dir, "check.py"), join(dir, "payloads.json")], { encoding: "utf-8", timeout: 60_000 });
    const results = JSON.parse(raw) as { id: string; kind: string; ok: boolean; detail: unknown }[];
    for (const r of results) {
      if (r.kind === "solution") expect(r.ok, `${r.id} solution: ${JSON.stringify(r.detail)}`).toBe(true);
      else expect(r.ok, `${r.id} starter already passes`).toBe(false);
    }
  }, 90_000);
});

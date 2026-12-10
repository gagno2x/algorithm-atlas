import katex from "katex";
import { describe, expect, it } from "vitest";
import { gridMatches, isValidGrid, parseGrid } from "./answer";
import { BANK, BY_ID, SKILL_NAMES } from "./bank";
import { SAT_TEXT } from "./text";
import { splitMath } from "./mathText";
import { DOMAINS, type L, type Question } from "./types";

const LANGS = ["en", "ru", "ka"] as const;
const GEORGIAN = /[ა-ჿ]/;
const CYRILLIC = /[Ѐ-ӿ]/;

/** Every localized string a question carries. */
function texts(q: Question): L[] {
  const out: L[] = [q.stem, ...q.steps];
  if (q.fast) out.push(q.fast);
  if (q.link) out.push(q.link.text);
  if (q.type === "mc") q.choices.forEach((c) => typeof c !== "string" && out.push(c));
  if (q.figure?.kind === "scatter") out.push(q.figure.xLabel, q.figure.yLabel);
  if (q.figure?.kind === "table")
    out.push(...q.figure.cols, ...q.figure.rows.map((r) => r.head), q.figure.total);
  return out;
}

const mathOf = (s: string) =>
  splitMath(s)
    .filter((p) => p.math)
    .map((p) => p.text.replace(/\{,\}/g, ".").replace(/\s+/g, ""))
    .sort();

/** Evaluates the simple LaTeX numbers used in choices: 14, -6, \frac{3}{7}, 96\%, 4\pi. */
function latexNumber(s: string): number | null {
  let t = s.replace(/\s+/g, "");
  let scale = 1;
  if (t.endsWith("\\%")) {
    t = t.slice(0, -2);
    scale = 0.01;
  }
  if (t.endsWith("\\pi")) {
    t = t.slice(0, -3) || "1";
    scale *= Math.PI;
  }
  const f = /^(-?)\\frac\{(\d+)\}\{(\d+)\}$/.exec(t);
  if (f) return (f[1] ? -1 : 1) * (Number(f[2]) / Number(f[3])) * scale;
  if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t) * scale;
  return null;
}

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const deg = (d: number) => (d * Math.PI) / 180;

/**
 * Independent recomputation of every numeric answer, by brute force or direct formula,
 * not by copying the stored answer.
 */
const RECOMPUTE: Record<string, () => number> = {
  // Algebra
  a1: () => solveLinear((x) => 4 * (x - 3) - (2 * x + 10)),
  a2: () => solveLinear((x) => (2 * x) / 3 - 5 - 7) - 4,
  a3: () => {
    // Brute-force integer search over the system.
    for (let x = -50; x <= 50; x++)
      for (let y = -50; y <= 50; y++) if (2 * x + 3 * y === 19 && x - y === 2) return x;
    return NaN;
  },
  a4: () => {
    // No solution: determinant zero and inconsistent.
    for (let k = -20; k <= 20; k++) if (3 * 4 - -2 * k === 0 && 8 / 3 !== 5 / k) return k;
    return NaN;
  },
  a6: () => [3, 0, -3, -4].find((x) => 5 - 2 * x > 11)!,
  a7: () => {
    const rate = (18 - 9) / (10 - 4);
    return 9 - 4 * rate;
  },
  a9: () => {
    // Infinitely many solutions: both sides agree at two different x.
    for (let a = -50; a <= 50; a++) if ([0, 1].every((x) => 6 * (x + a) === 3 * (2 * x + 8))) return a;
    return NaN;
  },
  a10: () => {
    let b = 0;
    while (85 + 24 * (b + 1) <= 630) b++;
    return b;
  },
  // Advanced math
  m2: () => {
    const d = Math.sqrt(25 + 56);
    return Math.max((5 + d) / 2, (5 - d) / 2);
  },
  m3: () => {
    const d = Math.sqrt(144 - 40);
    return (12 + d) / 4 + (12 - d) / 4;
  },
  m4: () => 36 / 4,
  m6: () => 1 - 0.15,
  m7: () => 3 * 4 - 2 * -2 + 1,
  m8: () => {
    const f = (x: number) => 2 * x + 1;
    const g = (x: number) => x * x - 3;
    return f(g(2));
  },
  m10: () => {
    for (let k = -50; k <= 50; k++) if (27 - 36 + 3 * k + 6 === 0) return k;
    return NaN;
  },
  // Problem-solving and data analysis
  p1: () => (350 / 5) * 2,
  p2: () => 1.2 * 0.8,
  p3: () => (72 * 1000) / 3600,
  p4: () => 6 * 13 - 5 * 12,
  p6: () => 36 / (48 + 36),
  p7: () => 6 * 7 + 52,
  p8: () => 6 / (4 + 6 + 10),
  p9: () => ((46000 * 0.9 - 40000) / 40000) * 100,
  // Geometry and trigonometry
  g1: () => Math.hypot(9, 12),
  g2: () => 15 / Math.hypot(8, 15),
  g3: () => {
    for (let x = 1; x < 90; x++) if (Math.abs(Math.sin(deg(x)) - Math.cos(deg(2 * x - 15))) < 1e-9) return x;
    return NaN;
  },
  g4: () => (80 / 360) * 2 * Math.PI * 9,
  g5: () => Math.sqrt(2 + 9 + 25),
  g6: () => Math.PI * 3 ** 2 * 5,
  g7: () => 3 ** 3,
  g8: () => {
    for (let x = 0; x <= 100; x++) if (3 * x + 10 + 2 * x + 20 === 180) return x;
    return NaN;
  },
  g9: () => 8 * (15 / 6),
  g10: () => (135 / 360) * 64 * Math.PI,
};

function solveLinear(f: (x: number) => number): number {
  // f is linear: root = -f(0) / (f(1) - f(0))
  const b = f(0);
  return -b / (f(1) - b);
}

/** Questions whose choices are expressions or statements: check them with functions instead. */
const CHOICE_CHECK: Record<string, () => number> = {
  // The graph passes through (0, -2) and (3, 4).
  a5: () =>
    uniqueIndex(
      [
        (x: number) => 0.5 * x - 2,
        (x: number) => -2 * x - 2,
        (x: number) => 2 * x - 2,
        (x: number) => 2 * x + 4,
      ].map((f) => f(0) === -2 && f(3) === 4),
    ),
  // 180 - 2.5m drops 2.5 per minute: f(m) - f(m + 1) = 2.5; choice B is the rate.
  a8: () => {
    const T = (m: number) => 180 - 2.5 * m;
    return uniqueIndex([T(0) === 2.5, T(0) - T(1) === 2.5, 180 / 2.5 === 2.5, T(40) === 2.5]);
  },
  // Roots at -1 and 3, vertex (1, -4).
  m1: () =>
    uniqueIndex(
      [
        (x: number) => (x - 1) * (x + 3),
        (x: number) => (x + 1) * (x - 3),
        (x: number) => -(x + 1) * (x - 3),
        (x: number) => (x - 1) ** 2 + 4,
      ].map((f) => f(-1) === 0 && f(3) === 0 && f(1) === -4),
    ),
  // Starts at 500, doubles every 3 hours.
  m5: () =>
    uniqueIndex(
      [
        (t: number) => 500 * 2 ** (3 * t),
        (t: number) => 500 * 2 ** (t / 3),
        (t: number) => 500 + 2 ** (t / 3),
        (t: number) => 500 * 3 ** (t / 2),
      ].map((f) => [0, 3, 6, 9].every((t) => Math.abs(f(t) - 500 * 2 ** (t / 3)) < 1e-9)),
    ),
  // Equivalent to (2x - 3)^2 - (x - 1)(x + 1) at many points.
  m9: () => {
    const g = (x: number) => (2 * x - 3) ** 2 - (x - 1) * (x + 1);
    const cs = [
      (x: number) => 3 * x * x - 12 * x + 8,
      (x: number) => 5 * x * x - 12 * x + 8,
      (x: number) => 3 * x * x - 12 * x + 10,
      (x: number) => 3 * x * x + 10,
    ];
    return uniqueIndex(cs.map((f) => [-3, -1, 0, 1, 2, 5].every((x) => f(x) === g(x))));
  },
  // Removing the outlier: both drop, the mean by more.
  p5: () => {
    const before = [3, 7, 7, 9, 12, 15, 40];
    const after = before.slice(0, -1);
    const dMean = mean(before) - mean(after);
    const dMed = median(before) - median(after);
    return uniqueIndex([
      dMean > 0 && dMed === 0,
      dMean > 0 && dMed > dMean,
      dMean > 0 && dMed > 0 && dMean > dMed,
      dMean === 0 && dMed === 0,
    ]);
  },
  // Inference: the only choice that states 58 ± 5 about the whole city (not the sample).
  p10: () => {
    const q = BY_ID.p10;
    if (q.type !== "mc") return -1;
    return uniqueIndex(
      q.choices.map((c) => {
        const en = typeof c === "string" ? c : c.en;
        return en.includes(`${58 - 5}%`) && en.includes(`${58 + 5}%`) && /all city voters/.test(en);
      }),
    );
  },
};

function uniqueIndex(flags: boolean[]): number {
  const hits = flags.map((f, i) => (f ? i : -1)).filter((i) => i >= 0);
  return hits.length === 1 ? hits[0] : -1;
}

describe("SAT question bank", () => {
  it("has about 40 questions, 10 per domain, with unique ids", () => {
    expect(BANK.length).toBe(40);
    expect(new Set(BANK.map((q) => q.id)).size).toBe(BANK.length);
    for (const d of DOMAINS) expect(BANK.filter((q) => q.domain === d).length).toBe(10);
    expect(BY_ID.practice).toBeUndefined();
  });

  it("mixes multiple choice and grid-in, and all difficulties, in every domain", () => {
    for (const d of DOMAINS) {
      const qs = BANK.filter((q) => q.domain === d);
      expect(qs.some((q) => q.type === "mc")).toBe(true);
      expect(qs.some((q) => q.type === "grid")).toBe(true);
      expect(new Set(qs.map((q) => q.difficulty)).size).toBeGreaterThanOrEqual(2);
    }
    expect(BANK.filter((q) => q.figure).length).toBeGreaterThanOrEqual(6);
  });

  it("is written in all three languages, in the right scripts", () => {
    for (const q of BANK) {
      expect(q.steps.length, q.id).toBeGreaterThanOrEqual(2);
      expect(q.steps.length, q.id).toBeLessThanOrEqual(4);
      for (const t of texts(q)) {
        for (const lang of LANGS) expect(t[lang]?.trim().length, `${q.id} ${lang}`).toBeGreaterThan(0);
      }
      // Stems carry real Georgian and Russian prose.
      expect(GEORGIAN.test(q.stem.ka), q.id).toBe(true);
      expect(CYRILLIC.test(q.stem.ru), q.id).toBe(true);
      expect(GEORGIAN.test(q.stem.en) || CYRILLIC.test(q.stem.en), q.id).toBe(false);
    }
    for (const lang of LANGS) {
      for (const s of Object.values(SKILL_NAMES)) expect(s[lang].length).toBeGreaterThan(0);
      for (const d of DOMAINS) expect(SAT_TEXT[lang].domains[d].length).toBeGreaterThan(0);
    }
  });

  it("shares the same maths across languages", () => {
    for (const q of BANK) {
      for (const t of [q.stem, ...q.steps, ...(q.fast ? [q.fast] : [])]) {
        expect(mathOf(t.ru), `${q.id} ru: ${t.en}`).toEqual(mathOf(t.en));
        expect(mathOf(t.ka), `${q.id} ka: ${t.en}`).toEqual(mathOf(t.en));
      }
    }
  });

  it("renders every formula with KaTeX without errors", () => {
    for (const q of BANK) {
      const srcs: string[] = [];
      for (const t of texts(q))
        for (const lang of LANGS) splitMath(t[lang]).forEach((p) => p.math && srcs.push(p.text));
      if (q.type === "mc") q.choices.forEach((c) => typeof c === "string" && srcs.push(c));
      for (const s of srcs)
        expect(() => katex.renderToString(s, { throwOnError: true }), `${q.id}: ${s}`).not.toThrow();
    }
  });

  it("has well-formed answers", () => {
    for (const q of BANK) {
      if (q.type === "mc") {
        expect(q.choices.length).toBe(4);
        expect([0, 1, 2, 3]).toContain(q.answer);
        const keys = q.choices.map((c) => (typeof c === "string" ? c : c.en));
        expect(new Set(keys).size, q.id).toBe(4);
      } else {
        expect(Number.isFinite(q.answer), q.id).toBe(true);
        expect(parseGrid(String(q.answer)), q.id).toBe(q.answer);
        expect(gridMatches(String(q.answer), q.answer), q.id).toBe(true);
      }
    }
  });

  it("recomputes every answer independently", () => {
    for (const q of BANK) {
      if (CHOICE_CHECK[q.id]) {
        expect(q.type).toBe("mc");
        expect(CHOICE_CHECK[q.id](), q.id).toBe(q.answer);
        continue;
      }
      const f = RECOMPUTE[q.id];
      expect(f, `no recomputation for ${q.id}`).toBeTypeOf("function");
      const v = f();
      if (q.type === "grid") {
        expect(v, q.id).toBeCloseTo(q.answer, 9);
      } else {
        const values = q.choices.map((c) => (typeof c === "string" ? latexNumber(c) : null));
        expect(
          values.every((x) => x !== null),
          `${q.id} choices parse`,
        ).toBe(true);
        const hits = values
          .map((x, i) => (Math.abs((x as number) - v) < 1e-9 ? i : -1))
          .filter((i) => i >= 0);
        expect(hits, q.id).toEqual([q.answer]);
      }
    }
  });
});

describe("grid-in parsing", () => {
  it("accepts equivalent forms", () => {
    expect(gridMatches("0.85", 0.85)).toBe(true);
    expect(gridMatches(".85", 0.85)).toBe(true);
    expect(gridMatches("17/20", 0.85)).toBe(true);
    expect(gridMatches("0,85", 0.85)).toBe(true);
    expect(gridMatches("3/10", 0.3)).toBe(true);
    expect(gridMatches("6/20", 0.3)).toBe(true);
    expect(gridMatches("7/2", 3.5)).toBe(true);
    expect(gridMatches("-6", -6)).toBe(true);
    expect(gridMatches("22", 22)).toBe(true);
  });
  it("accepts filled-grid decimals for repeating values and rejects short ones", () => {
    expect(gridMatches(".666", 2 / 3)).toBe(true);
    expect(gridMatches(".667", 2 / 3)).toBe(true);
    expect(gridMatches("0.6667", 2 / 3)).toBe(true);
    expect(gridMatches(".67", 2 / 3)).toBe(false);
    expect(gridMatches("0.8", 0.85)).toBe(false);
  });
  it("rejects malformed input", () => {
    for (const s of ["", "abc", "1/0", "1..2", "--3", "1/2/3", "3-"]) expect(isValidGrid(s), s).toBe(false);
    expect(parseGrid("x")).toBeNull();
  });
});

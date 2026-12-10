import { describe, expect, it } from "vitest";
import { parseTraceback } from "./harness";
import { PROBLEMS } from "./problems";
import { PY_TEXT, TOPICS } from "./text";

const LANGS = ["en", "ru", "ka"] as const;
const MKHEDRULI = /[ა-ჰ]/;
const CYRILLIC = /[Ѐ-ӿ]/;

describe("python problem set (no Python needed)", () => {
  it("has about sixteen problems with unique ids", () => {
    expect(PROBLEMS.length).toBeGreaterThanOrEqual(15);
    expect(new Set(PROBLEMS.map((p) => p.id)).size).toBe(PROBLEMS.length);
  });

  for (const p of PROBLEMS) {
    describe(p.id, () => {
      it("is written in all three languages", () => {
        const texts = [p.title, p.statement, p.hints[0], p.hints[1], p.solution.explain];
        for (const t of texts) {
          for (const l of LANGS) expect(t[l]?.trim().length, `${p.id} ${l}`).toBeGreaterThan(0);
          expect(t.ka).toMatch(MKHEDRULI);
          expect(t.ru).toMatch(CYRILLIC);
        }
      });

      it("has 4–8 tests, two hints, valid examples and a topic", () => {
        expect(p.tests.length).toBeGreaterThanOrEqual(4);
        expect(p.tests.length).toBeLessThanOrEqual(8);
        expect(p.hints).toHaveLength(2);
        expect(p.examples.length).toBeGreaterThan(0);
        for (const i of p.examples) expect(p.tests[i]).toBeDefined();
        for (const t of p.tests) {
          expect(t.args.trim()).not.toBe("");
          expect(t.expected.trim()).not.toBe("");
        }
        expect(TOPICS).toContain(p.topic);
        expect([1, 2, 3]).toContain(p.difficulty);
      });

      it("defines the tested function in the starter and the solution", () => {
        expect(p.starter).toContain(`def ${p.fn}(`);
        expect(p.solution.code).toContain(`def ${p.fn}(`);
        expect(p.signature.startsWith(`${p.fn}(`)).toBe(true);
        expect(p.solution.bigO).toMatch(/^O\(/);
      });
    });
  }

  it("covers the required topics and links DP and graphs to the labs", () => {
    const topics = new Set(PROBLEMS.map((p) => p.topic));
    for (const t of TOPICS) expect(topics.has(t), t).toBe(true);
    expect(PROBLEMS.some((p) => p.topic === "dp" && p.lab === "cargo")).toBe(true);
    expect(PROBLEMS.some((p) => p.topic === "graphs" && p.lab === "ambulance")).toBe(true);
  });

  it("has UI text for every topic in every language", () => {
    for (const l of LANGS) for (const t of TOPICS) expect(PY_TEXT[l].topics[t].length).toBeGreaterThan(0);
  });
});

describe("parseTraceback", () => {
  it("finds the last line and the last main.py line number", () => {
    const tb = [
      "Traceback (most recent call last):",
      '  File "main.py", line 7, in fib',
      "    return fib(n - 1)",
      '  File "main.py", line 3, in fib',
      "    return undefined_name",
      "NameError: name 'undefined_name' is not defined",
    ].join("\n");
    expect(parseTraceback(tb)).toEqual({
      message: "NameError: name 'undefined_name' is not defined",
      line: 3,
      type: "NameError",
    });
  });

  it("handles syntax errors without a Traceback header", () => {
    const tb = '  File "main.py", line 1\n    def f(x)\n            ^\nSyntaxError: expected \':\'\n';
    const r = parseTraceback(tb);
    expect(r.line).toBe(1);
    expect(r.type).toBe("SyntaxError");
  });
});

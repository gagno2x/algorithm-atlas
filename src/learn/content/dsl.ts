import type { Block, Exercise, L, Level } from "../types";
import { tr } from "../viz/core";

/** Small constructors that keep the lesson files readable. Arguments are always en, ru, ka. */
export { tr };
export const P = (en: string, ru: string, ka: string): Block => ({ kind: "p", text: tr(en, ru, ka) });
export const H = (en: string, ru: string, ka: string): Block => ({ kind: "h", text: tr(en, ru, ka) });
export const UL = (...items: L[]): Block => ({ kind: "list", items });
export const OL = (...items: L[]): Block => ({ kind: "list", items, ordered: true });
export const CODE = (code: string, lang: Extract<Block, { kind: "code" }>["lang"] = "python", caption?: L): Block => ({ kind: "code", code: code.replace(/^\n/, "").replace(/\s+$/, ""), lang, caption });
export const TIP = (en: string, ru: string, ka: string): Block => ({ kind: "note", text: tr(en, ru, ka), tone: "tip" });
export const WARN = (en: string, ru: string, ka: string): Block => ({ kind: "note", text: tr(en, ru, ka), tone: "warn" });
export const VIZ = (id: string, extra: Omit<Extract<Block, { kind: "viz" }>, "kind" | "id"> = {}): Block => ({ kind: "viz", id, ...extra });
/** A traced, steppable Python program. */
export const RUN = (code: string, caption?: L): Block => VIZ("run", { code: code.replace(/^\n/, "").replace(/\s+$/, ""), caption });
/** Complexity table: [label, time, space?] */
export const CX = (...rows: [L, string, string?][]): Block => ({ kind: "complexity", rows: rows.map(([label, time, space]) => ({ label, time, space })) });
/** A table with any number of columns; strings are shown as-is (notation, code), L cells are translated. */
export const TABLE = (head: L[], rows: (L | string)[][], caption?: L): Block => ({ kind: "table", head, rows, caption });
/** End-of-lesson summary. */
export const SUMMARY = (s: { remember: L[]; terms?: [L, L][]; mistakes?: L[]; lookup?: L[] }): Block => ({ kind: "summary", ...s });
export const CMP = (head: [L, L, L], ...rows: [L, L, L][]): Block => ({ kind: "compare", head, rows });

/** Common complexity labels. */
export const BEST = tr("Best case", "Лучший случай", "საუკეთესო შემთხვევა");
export const AVG = tr("Average case", "Средний случай", "საშუალო შემთხვევა");
export const WORST = tr("Worst case", "Худший случай", "უარესი შემთხვევა");


type Opt = [text: L | string, correct?: boolean, why?: L];

/** Multiple choice. Mark the right option with `true`; give `why` for tempting wrong ones. */
export function mcq(id: string, level: Level, prompt: L, options: Opt[], hints: L[], explain: L, code?: string): Exercise {
  return { id, level, type: "choice", prompt, code: code?.replace(/^\n/, "").replace(/\s+$/, ""), options: options.map(([text, correct, why]) => ({ text, correct: correct || undefined, why })), hints, explain };
}
/** Predict the output of `code`. */
export function predict(id: string, level: Level, prompt: L, code: string, options: Opt[], hints: L[], explain: L): Exercise {
  return { ...(mcq(id, level, prompt, options, hints, explain, code) as Extract<Exercise, { type: "choice" | "predict" }>), type: "predict" };
}
export function order(id: string, level: Level, prompt: L, steps: L[], hints: L[], explain: L): Exercise {
  return { id, level, type: "order", prompt, steps, hints, explain };
}
export function bug(id: string, level: Level, prompt: L, code: string, line: number, hints: L[], explain: L, traps?: Record<number, L>): Exercise {
  return { id, level, type: "bug", prompt, code: code.replace(/^\n/, "").replace(/\s+$/, ""), line, hints, explain, traps };
}
export function fill(id: string, level: Level, prompt: L, code: string, answers: string[], hints: L[], explain: L): Exercise {
  return { id, level, type: "fill", prompt, code: code.replace(/^\n/, "").replace(/\s+$/, ""), answers, hints, explain };
}
export function write(
  id: string,
  level: Level,
  prompt: L,
  o: { fn: string; starter: string; tests: [string, string][]; solution: string; forbid?: string[] },
  hints: L[],
  explain: L,
): Exercise {
  return {
    id,
    level,
    type: "code",
    prompt,
    fn: o.fn,
    starter: o.starter.replace(/^\n/, "").replace(/\s+$/, "") + "\n",
    tests: o.tests.map(([args, expected]) => ({ args, expected })),
    solution: o.solution.replace(/^\n/, "").replace(/\s+$/, "") + "\n",
    forbid: o.forbid,
    hints,
    explain,
  };
}

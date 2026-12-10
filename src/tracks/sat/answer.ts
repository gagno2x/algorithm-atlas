import type { Question } from "./types";

export const LETTERS = ["A", "B", "C", "D"] as const;

/** Allowed grid-in shapes: integers, decimals (point or comma), and simple fractions, with an optional minus. */
const GRID_RE = /^-?(\d+([.,]\d*)?|[.,]\d+|\d+\/\d+)$/;

function clean(s: string): string {
  return s.trim().replace(/\s+/g, "").replace(/[−–]/g, "-");
}

/** Is the text a well-formed grid-in entry? (Empty is not.) */
export function isValidGrid(s: string): boolean {
  const t = clean(s);
  if (!GRID_RE.test(t)) return false;
  if (t.includes("/")) return Number(t.replace("-", "").split("/")[1]) !== 0;
  return true;
}

/** Parse a grid-in entry to a number, or null when it is malformed. Accepts 0.5, .5, 0,5 and 1/2. */
export function parseGrid(s: string): number | null {
  if (!isValidGrid(s)) return null;
  const t = clean(s).replace(",", ".");
  const neg = t.startsWith("-");
  const body = neg ? t.slice(1) : t;
  let v: number;
  if (body.includes("/")) {
    const [a, b] = body.split("/").map(Number);
    v = a / b;
  } else v = Number(body);
  return neg ? -v : v;
}

/**
 * SAT rule: an exact value, or a decimal that fills the grid. A decimal with at least 3 places
 * may be rounded or truncated (2/3 accepts .666, .667, 0.6667).
 */
export function gridMatches(input: string, value: number): boolean {
  const x = parseGrid(input);
  if (x === null) return false;
  if (Math.abs(x - value) < 1e-9) return true;
  const m = /[.,](\d+)$/.exec(clean(input));
  if (m && m[1].length >= 3) return Math.abs(x - value) < Math.pow(10, -m[1].length) + 1e-12;
  return false;
}

/** The stored form of an answer: a letter for multiple choice, the raw text for grid-in. */
export function isCorrect(q: Question, given: string): boolean {
  if (q.type === "mc") return given === LETTERS[q.answer];
  return gridMatches(given, q.answer);
}

/** A display form of the correct answer for grid-ins: 0.85 → "0.85", 3.5 → "3.5". */
export function gridAnswerText(v: number): string {
  return String(Math.round(v * 1e6) / 1e6);
}

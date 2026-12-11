import type { L } from "../types";

/** Build an L from the three languages, in site order. */
export const tr = (en: string, ru: string, ka: string): L => ({ en, ru, ka });

/**
 * One recorded moment of a real algorithm run. Tracers execute the algorithm on the learner's input
 * and push a frame at every meaningful step, so the picture is the computation, not a script.
 */
export interface Frame<S> {
  state: S;
  say: L;
  /** 1-based line of the shown code that is executing, for highlighting. */
  line?: number;
  /** Variables at this step, in display order: shown in the state panel, changed ones highlighted. */
  vars?: [string, string][];
}

/** A variable row for the state panel. */
export type VarRow = [name: string, value: string];

/** Roles a cell, bar or node can play in a frame. Each maps to one colour in the legend. */
export type Role = "active" | "compare" | "swap" | "done" | "found" | "muted" | "pivot" | "path" | "frontier";

export const ROLE_COLOR: Record<Role, string> = {
  active: "var(--accent)",
  compare: "#FFB23F",
  swap: "#F24E6E",
  done: "#5EE6C1",
  found: "#5EE6C1",
  muted: "rgb(167 179 209 / .28)",
  pivot: "#C3A6FF",
  path: "#5EE6C1",
  frontier: "#4F9DFF",
};

export const ROLE_LABEL: Record<Role, L> = {
  active: tr("current", "текущий", "მიმდინარე"),
  compare: tr("compared", "сравнивается", "შედარება"),
  swap: tr("swapped / written", "обмен / запись", "გაცვლა / ჩაწერა"),
  done: tr("in final place", "на своём месте", "საბოლოო ადგილზე"),
  found: tr("found", "найдено", "ნაპოვნია"),
  muted: tr("out of range", "вне диапазона", "დიაპაზონს გარეთ"),
  pivot: tr("pivot", "опорный", "საყრდენი"),
  path: tr("on the path", "на пути", "გზაზე"),
  frontier: tr("waiting (frontier)", "в очереди (фронт)", "რიგში (ფრონტი)"),
};

/** Parse "5, 3 8;1" into numbers. Returns null when nothing valid is left. */
export function parseNumbers(text: string, { min = -999, max = 999, limit = 16 } = {}): number[] | null {
  const nums = text
    .split(/[\s,;]+/)
    .filter(Boolean)
    .map(Number)
    .filter((n) => Number.isFinite(n) && Number.isInteger(n) && n >= min && n <= max)
    .slice(0, limit);
  return nums.length ? nums : null;
}

/** Small seeded generator so "random" inputs are reproducible in tests. */
export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 1_000_000) / 1_000_000;
  };
}

export function randomArray(n: number, lo = 1, hi = 40, seed = Date.now()): number[] {
  const r = rng(seed);
  return Array.from({ length: n }, () => lo + Math.floor(r() * (hi - lo + 1)));
}

export const INF = Number.POSITIVE_INFINITY;
export const showNum = (n: number) => (n === INF ? "∞" : n === -INF ? "−∞" : String(n));

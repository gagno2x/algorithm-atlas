import { useSyncExternalStore } from "react";
import { LEVEL_POINTS, type Level } from "./types";

/**
 * Learning progress, kept in localStorage (no accounts). Points are granted once per exercise,
 * on the first correct answer; re-solving, clicking around or replaying visualizations earns nothing.
 */
export interface SolveRecord {
  at: number;
  points: number;
  hints: number;
  /** The solution had been revealed before the solve: base points, no bonus. */
  peeked?: boolean;
}

export interface LearnProgress {
  v: 1;
  solved: Record<string, SolveRecord>;
  /** Exercises whose solution was revealed before solving. */
  peeked: string[];
  /** Hints revealed per exercise (max ever). */
  hints: Record<string, number>;
  /** Last visit per topic (for "continue where you left off"). */
  visits: Record<string, number>;
  /** Projects the learner marked as built. */
  projects: Record<string, number>;
  /** Local dates (YYYY-MM-DD) with at least one first solve. */
  days: string[];
}

const KEY = "atlas-learn-v1";
const EMPTY: LearnProgress = { v: 1, solved: {}, peeked: [], hints: {}, visits: {}, projects: {}, days: [] };
export const PROJECT_POINTS = 40;
export const TOPIC_BONUS = 25;
export const PATH_BONUS = 100;

function read(): LearnProgress {
  try {
    const raw = typeof localStorage !== "undefined" ? localStorage.getItem(KEY) : null;
    if (!raw) return EMPTY;
    const p = JSON.parse(raw) as Partial<LearnProgress>;
    return {
      v: 1,
      solved: p.solved && typeof p.solved === "object" ? p.solved : {},
      peeked: Array.isArray(p.peeked) ? p.peeked : [],
      hints: p.hints && typeof p.hints === "object" ? p.hints : {},
      visits: p.visits && typeof p.visits === "object" ? p.visits : {},
      projects: p.projects && typeof p.projects === "object" ? p.projects : {},
      days: Array.isArray(p.days) ? p.days : [],
    };
  } catch {
    return EMPTY;
  }
}

let state: LearnProgress = read();
const listeners = new Set<() => void>();

function write(next: LearnProgress) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* private mode or full storage: keep it in memory for this visit */
  }
  listeners.forEach((l) => l());
}

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const snapshot = () => state;

export function useLearnProgress(): LearnProgress {
  return useSyncExternalStore(subscribe, snapshot, snapshot);
}
export function getLearnProgress(): LearnProgress {
  return state;
}

export function today(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Points for a first solve. */
export function pointsFor(level: Level, hints: number, peeked: boolean): number {
  const base = LEVEL_POINTS[level];
  return hints === 0 && !peeked ? Math.round(base * 1.5) : base;
}

/** Record a correct answer. Returns the points earned now (0 if it was solved before). */
export function recordSolve(id: string, level: Level): number {
  if (state.solved[id]) return 0;
  const hints = state.hints[id] ?? 0;
  const peeked = state.peeked.includes(id);
  const points = pointsFor(level, hints, peeked);
  const d = today();
  write({
    ...state,
    solved: { ...state.solved, [id]: { at: Date.now(), points, hints, peeked: peeked || undefined } },
    days: state.days.includes(d) ? state.days : [...state.days, d].slice(-400),
  });
  return points;
}

export function recordHint(id: string, shown: number) {
  if ((state.hints[id] ?? 0) >= shown || state.solved[id]) return;
  write({ ...state, hints: { ...state.hints, [id]: shown } });
}

export function recordPeek(id: string) {
  if (state.peeked.includes(id) || state.solved[id]) return;
  write({ ...state, peeked: [...state.peeked, id] });
}

export function recordVisit(topic: string) {
  const now = Date.now();
  // Throttle writes: one per topic per minute is plenty.
  if (now - (state.visits[topic] ?? 0) < 60_000) return;
  write({ ...state, visits: { ...state.visits, [topic]: now } });
}

export function toggleProject(id: string) {
  const projects = { ...state.projects };
  if (projects[id]) delete projects[id];
  else projects[id] = Date.now();
  write({ ...state, projects });
}

export function resetLearnProgress() {
  write(EMPTY);
}

/** Consecutive days with a first solve, ending today or yesterday. */
export function streak(days: string[], now = new Date()): number {
  const set = new Set(days);
  const d = new Date(now);
  if (!set.has(today(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set.has(today(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export function resetForTests() {
  state = EMPTY;
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}

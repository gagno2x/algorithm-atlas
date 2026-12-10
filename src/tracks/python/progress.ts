import { useSyncExternalStore } from "react";

/** Progress lives in localStorage: solved ids, attempted ids and the last code per problem. */
export interface Progress {
  solved: string[];
  attempted: string[];
  code: Record<string, string>;
}

const KEY = "atlas-python-v1";
const EMPTY: Progress = { solved: [], attempted: [], code: {} };

function read(): Progress {
  try {
    const raw = typeof localStorage !== "undefined" ? localStorage.getItem(KEY) : null;
    if (!raw) return EMPTY;
    const p = JSON.parse(raw) as Partial<Progress>;
    return {
      solved: Array.isArray(p.solved) ? p.solved : [],
      attempted: Array.isArray(p.attempted) ? p.attempted : [],
      code: p.code && typeof p.code === "object" ? p.code : {},
    };
  } catch {
    return EMPTY;
  }
}

let state: Progress = read();
const listeners = new Set<() => void>();

function write(next: Progress) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* private mode or full storage: keep it in memory */
  }
  listeners.forEach((l) => l());
}

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const snapshot = () => state;

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, snapshot, snapshot);
}

export function markSolved(id: string) {
  if (state.solved.includes(id)) return;
  write({ ...state, solved: [...state.solved, id] });
}

export function markAttempted(id: string) {
  if (state.attempted.includes(id)) return;
  write({ ...state, attempted: [...state.attempted, id] });
}

export function saveCode(id: string, code: string | null) {
  const next = { ...state.code };
  if (code === null) delete next[id];
  else next[id] = code;
  write({ ...state, code: next });
}

/** For tests: forget everything and reload from storage. */
export function resetProgressForTests() {
  state = read();
  listeners.forEach((l) => l());
}

export type ProblemStatus = "solved" | "attempted" | "new";
export function statusOf(p: Progress, id: string): ProblemStatus {
  if (p.solved.includes(id)) return "solved";
  if (p.attempted.includes(id) || id in p.code) return "attempted";
  return "new";
}

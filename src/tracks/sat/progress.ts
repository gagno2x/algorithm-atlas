import { useSyncExternalStore } from "react";
import { BANK, BY_ID } from "./bank";
import { DOMAINS, type Domain } from "./types";

/** Saved progress, in localStorage. No account needed. */
export interface Attempt {
  id: string;
  ok: boolean;
  /** time spent before checking */
  ms: number;
  /** epoch ms */
  at: number;
  /** letter for multiple choice, raw text for grid-in */
  given: string;
}
export interface Progress {
  attempts: Attempt[];
  flags: string[];
}

const KEY = "atlas-sat-progress-v1";
const EMPTY: Progress = { attempts: [], flags: [] };
let cache: Progress | null = null;
const listeners = new Set<() => void>();

function load(): Progress {
  try {
    const raw = typeof localStorage !== "undefined" ? localStorage.getItem(KEY) : null;
    if (!raw) return EMPTY;
    const p = JSON.parse(raw) as Partial<Progress>;
    return {
      attempts: Array.isArray(p.attempts) ? p.attempts.filter((a) => a && BY_ID[a.id]) : [],
      flags: Array.isArray(p.flags) ? p.flags.filter((f) => BY_ID[f]) : [],
    };
  } catch {
    return EMPTY;
  }
}

function snapshot(): Progress {
  if (!cache) cache = load();
  return cache;
}

function write(next: Progress) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* private mode or full storage: keep it in memory */
  }
  listeners.forEach((f) => f());
}

function subscribe(f: () => void) {
  listeners.add(f);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      f();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(f);
    window.removeEventListener("storage", onStorage);
  };
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, snapshot, () => EMPTY);
}

export function recordAttempt(a: Attempt) {
  const p = snapshot();
  write({ ...p, attempts: [...p.attempts, a].slice(-2000) });
}

export function toggleFlag(id: string) {
  const p = snapshot();
  write({ ...p, flags: p.flags.includes(id) ? p.flags.filter((f) => f !== id) : [...p.flags, id] });
}

export function clearProgress() {
  write({ attempts: [], flags: [] });
}

/** Re-read from storage (tests and other tabs). */
export function resetProgressCache() {
  cache = null;
  listeners.forEach((f) => f());
}

/** Latest attempt per question. */
export function latest(p: Progress): Map<string, Attempt> {
  const m = new Map<string, Attempt>();
  for (const a of p.attempts) m.set(a.id, a);
  return m;
}

export interface DomainStat {
  /** all checked answers in the domain */
  attempts: number;
  correct: number;
  /** distinct questions tried */
  tried: number;
  total: number;
  /** 0..1, or null before any attempt */
  accuracy: number | null;
}

export function domainStats(p: Progress): Record<Domain, DomainStat> {
  const out = {} as Record<Domain, DomainStat>;
  const tried = new Map<Domain, Set<string>>();
  for (const d of DOMAINS) {
    out[d] = {
      attempts: 0,
      correct: 0,
      tried: 0,
      total: BANK.filter((q) => q.domain === d).length,
      accuracy: null,
    };
    tried.set(d, new Set());
  }
  for (const a of p.attempts) {
    const q = BY_ID[a.id];
    const s = out[q.domain];
    s.attempts++;
    if (a.ok) s.correct++;
    tried.get(q.domain)!.add(a.id);
  }
  for (const d of DOMAINS) {
    out[d].tried = tried.get(d)!.size;
    out[d].accuracy = out[d].attempts ? out[d].correct / out[d].attempts : null;
  }
  return out;
}

/** Questions whose most recent answer was wrong, newest first. */
export function mistakes(p: Progress): Attempt[] {
  return [...latest(p).values()].filter((a) => !a.ok).sort((a, b) => b.at - a.at);
}

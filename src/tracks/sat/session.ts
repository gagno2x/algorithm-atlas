import { BANK, BY_ID } from "./bank";
import type { Domain } from "./types";

/** SAT pacing: about 95 seconds per question. */
export const PACE_S = 95;

export interface SessionConfig {
  domain: Domain | "all";
  /** 0 = any */
  difficulty: 0 | 1 | 2 | 3;
  count: 5 | 10 | 20;
  timed: boolean;
}

export interface SessionAnswer {
  given: string;
  ok: boolean;
  ms: number;
}

export interface Session {
  key: string;
  config: SessionConfig;
  ids: string[];
  answers: Record<string, SessionAnswer>;
  /** ms already spent (survives reloads) */
  elapsed: number;
  done: boolean;
}

export const DEFAULT_CONFIG: SessionConfig = { domain: "all", difficulty: 0, count: 10, timed: false };

const KEY = "atlas-sat-session-v1";
const CONFIG_KEY = "atlas-sat-config-v1";

export function matching(c: Pick<SessionConfig, "domain" | "difficulty">): string[] {
  return BANK.filter(
    (q) =>
      (c.domain === "all" || q.domain === c.domain) && (c.difficulty === 0 || q.difficulty === c.difficulty),
  ).map((q) => q.id);
}

function shuffle<T>(xs: T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function newSession(config: SessionConfig, ids?: string[]): Session {
  const pool = ids ?? shuffle(matching(config)).slice(0, config.count);
  return {
    key: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    config,
    ids: pool,
    answers: {},
    elapsed: 0,
    done: false,
  };
}

export function saveSession(s: Session) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* ignore */
  }
}

export function loadSession(): Session | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as Session;
    if (!Array.isArray(s.ids) || !s.ids.length || !s.ids.every((id) => BY_ID[id])) return null;
    return { ...s, answers: s.answers ?? {}, elapsed: s.elapsed ?? 0 };
  } catch {
    return null;
  }
}

export function loadConfig(): SessionConfig {
  try {
    const raw = localStorage.getItem(CONFIG_KEY);
    return raw ? { ...DEFAULT_CONFIG, ...(JSON.parse(raw) as Partial<SessionConfig>) } : DEFAULT_CONFIG;
  } catch {
    return DEFAULT_CONFIG;
  }
}

export function saveConfig(c: SessionConfig) {
  try {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(c));
  } catch {
    /* ignore */
  }
}

/** Seconds as m:ss. */
export function clock(s: number): string {
  const t = Math.max(0, Math.round(s));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
}

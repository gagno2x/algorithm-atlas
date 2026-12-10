import { TOPICS } from "./content";
import { today, type LearnProgress } from "./progress";
import type { Exercise, Topic } from "./types";

/**
 * Daily challenge: one exercise per calendar day, the same for everyone on that date, chosen from the
 * real exercise bank. The kind rotates so consecutive days ask for different skills. Nothing here is
 * stored separately: status, history and streak are read from the learner's own solve records.
 */
export const DAILY_KINDS = ["predict", "bug", "complexity", "fill", "structure", "order", "code", "concept"] as const;
export type DailyKind = (typeof DAILY_KINDS)[number];

/** Rough time to finish, in minutes, by kind (shown as an estimate). */
export const DAILY_MINUTES: Record<DailyKind, number> = { predict: 3, bug: 4, complexity: 3, fill: 4, structure: 3, order: 4, code: 12, concept: 3 };

export interface Daily {
  date: string;
  ex: Exercise;
  topic: Topic;
  kind: DailyKind;
}

export function kindOf(ex: Exercise, topic: Topic): DailyKind {
  if (ex.type !== "choice") return ex.type;
  if (topic.id === "complexity" || /O\(/.test(ex.prompt.en) || /complexity/i.test(ex.prompt.en)) return "complexity";
  if (topic.area === "ds") return "structure";
  return "concept";
}

const BANK: { ex: Exercise; topic: Topic; kind: DailyKind }[] = TOPICS.flatMap((topic) => topic.exercises.map((ex) => ({ ex, topic, kind: kindOf(ex, topic) }))).sort((a, b) =>
  a.ex.id < b.ex.id ? -1 : a.ex.id > b.ex.id ? 1 : 0,
);

/** Whole days since 1 Jan 1970 for a local YYYY-MM-DD date. */
export function dayNumber(date: string): number {
  const [y, m, d] = date.split("-").map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86_400_000);
}

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function dailyFor(date: string): Daily {
  const n = dayNumber(date);
  const kind = DAILY_KINDS[((n % DAILY_KINDS.length) + DAILY_KINDS.length) % DAILY_KINDS.length];
  const pool = BANK.filter((b) => b.kind === kind);
  const from = pool.length ? pool : BANK;
  const pick = from[hash(`atlas-daily-${date}`) % from.length];
  return { date, ex: pick.ex, topic: pick.topic, kind: pick.kind };
}

export function shiftDate(date: string, days: number): string {
  const [y, m, d] = date.split("-").map(Number);
  return today(new Date(y, m - 1, d + days));
}

export type DailyStatus = "onDay" | "later" | "open";

/** Solved on its own day, solved some other time, or not solved yet. */
export function dailyStatus(d: Daily, p: LearnProgress): DailyStatus {
  const rec = p.solved[d.ex.id];
  if (!rec) return "open";
  return today(new Date(rec.at)) === d.date ? "onDay" : "later";
}

/** The previous `n` days (most recent first), with what happened on each. */
export function dailyHistory(p: LearnProgress, n = 7, now = today()): (Daily & { status: DailyStatus })[] {
  return Array.from({ length: n }, (_, i) => {
    const d = dailyFor(shiftDate(now, -(i + 1)));
    return { ...d, status: dailyStatus(d, p) };
  });
}

/** Consecutive days, ending today (or yesterday if today is still open), whose challenge was solved on the day. */
export function dailyStreak(p: LearnProgress, now = today()): number {
  let date = now;
  if (dailyStatus(dailyFor(date), p) !== "onDay") date = shiftDate(date, -1);
  let k = 0;
  while (k < 3650 && dailyStatus(dailyFor(date), p) === "onDay") {
    k++;
    date = shiftDate(date, -1);
  }
  return k;
}

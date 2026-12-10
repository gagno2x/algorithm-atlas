import { today, type LearnProgress } from "./progress";

export interface Records {
  longestStreak: number;
  activeDays: number;
  bestDay: { date: string; points: number } | null;
  firstSolve: string | null;
}

/** Personal records, computed only from the learner's own solve history. */
export function personalRecords(p: LearnProgress): Records {
  const days = [...new Set(p.days)].sort();
  let longest = 0;
  let run = 0;
  let prev: number | null = null;
  for (const d of days) {
    const [y, m, dd] = d.split("-").map(Number);
    const n = Math.floor(Date.UTC(y, m - 1, dd) / 86_400_000);
    run = prev !== null && n === prev + 1 ? run + 1 : 1;
    longest = Math.max(longest, run);
    prev = n;
  }
  const byDay = new Map<string, number>();
  let first: number | null = null;
  for (const r of Object.values(p.solved)) {
    const d = today(new Date(r.at));
    byDay.set(d, (byDay.get(d) ?? 0) + r.points);
    first = first === null ? r.at : Math.min(first, r.at);
  }
  let bestDay: Records["bestDay"] = null;
  for (const [date, points] of byDay) if (!bestDay || points > bestDay.points) bestDay = { date, points };
  return { longestStreak: longest, activeDays: days.length, bestDay, firstSolve: first === null ? null : today(new Date(first)) };
}

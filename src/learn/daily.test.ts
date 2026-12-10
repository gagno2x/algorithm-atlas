import { describe, expect, it } from "vitest";
import { DAILY_KINDS, dailyFor, dailyHistory, dailyStreak, dayNumber, shiftDate } from "./daily";
import type { LearnProgress } from "./progress";
import { personalRecords } from "./records";

const empty = (): LearnProgress => ({ v: 1, solved: {}, peeked: [], hints: {}, visits: {}, projects: {}, days: [], known: {}, checks: {}, saved: [] });
const at = (date: string, h = 12) => {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(y, m - 1, d, h).getTime();
};

describe("daily challenge", () => {
  it("is the same exercise for the same date", () => {
    expect(dailyFor("2026-12-10").ex.id).toBe(dailyFor("2026-12-10").ex.id);
  });

  it("rotates through every kind over consecutive days", () => {
    const start = "2026-12-01";
    const kinds = new Set(Array.from({ length: DAILY_KINDS.length }, (_, i) => dailyFor(shiftDate(start, i)).kind));
    expect(kinds.size).toBe(DAILY_KINDS.length);
  });

  it("shifts dates across month ends", () => {
    expect(shiftDate("2026-12-31", 1)).toBe("2027-01-01");
    expect(dayNumber("2027-01-01") - dayNumber("2026-12-31")).toBe(1);
  });

  it("reads status and streak only from real solves", () => {
    const p = empty();
    expect(dailyStreak(p, "2026-12-10")).toBe(0);
    for (const d of ["2026-12-08", "2026-12-09", "2026-12-10"]) p.solved[dailyFor(d).ex.id] = { at: at(d), points: 10, hints: 0 };
    expect(dailyStreak(p, "2026-12-10")).toBe(3);
    const hist = dailyHistory(p, 3, "2026-12-10");
    expect(hist.map((h) => h.date)).toEqual(["2026-12-09", "2026-12-08", "2026-12-07"]);
    expect(hist[0].status).toBe("onDay");
    expect(hist[2].status === "open" || hist[2].status === "later").toBe(true);
  });

  it("does not count a challenge solved on another day", () => {
    const p = empty();
    const d = dailyFor("2026-12-10");
    p.solved[d.ex.id] = { at: at("2026-11-01"), points: 10, hints: 0 };
    expect(dailyStreak(p, "2026-12-10")).toBe(0);
  });
});

describe("personal records", () => {
  it("is empty without any solves", () => {
    expect(personalRecords(empty())).toEqual({ longestStreak: 0, activeDays: 0, bestDay: null, firstSolve: null });
  });

  it("finds the longest run, the best day and the first solve", () => {
    const p = empty();
    p.days = ["2026-12-01", "2026-12-02", "2026-12-03", "2026-12-07", "2026-12-08"];
    p.solved = { a: { at: at("2026-12-01"), points: 10, hints: 0 }, b: { at: at("2026-12-07"), points: 20, hints: 0 }, c: { at: at("2026-12-07"), points: 15, hints: 1 } };
    const r = personalRecords(p);
    expect(r.longestStreak).toBe(3);
    expect(r.activeDays).toBe(5);
    expect(r.bestDay).toEqual({ date: "2026-12-07", points: 35 });
    expect(r.firstSolve).toBe("2026-12-01");
  });
});

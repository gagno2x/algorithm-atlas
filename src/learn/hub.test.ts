import { describe, expect, it } from "vitest";
import { PATH_BY_ID, TOPIC_BY_ID, TOPICS } from "./content";
import { continueInfo, currentPath, hasHistory, lastLesson, matchesStatus, recommendations, searchAtlas, START_PATH } from "./hub";
import type { LearnProgress } from "./progress";

const empty = (): LearnProgress => ({ v: 1, solved: {}, peeked: [], hints: {}, visits: {}, projects: {}, days: [], known: {}, checks: {}, saved: [] });
const solveAll = (p: LearnProgress, id: string) => {
  for (const e of TOPIC_BY_ID[id].exercises) p.solved[e.id] = { at: 1, points: 10, hints: 0 };
};

describe("learn hub", () => {
  it("starts with the first lesson of the start path, and recommends nothing without history", () => {
    const p = empty();
    expect(hasHistory(p)).toBe(false);
    expect(recommendations(p)).toEqual([]);
    const info = continueInfo(p);
    expect(info.lesson).toBeNull();
    expect(info.path).toBeNull();
    expect(TOPIC_BY_ID[PATH_BY_ID[START_PATH].stages[0].items[0]]).toBeDefined();
  });

  it("continues the last opened lesson while it is unfinished, with real exercise counts", () => {
    const p = empty();
    p.visits = { variables: 1, loops: 5 };
    const first = TOPIC_BY_ID.loops.exercises[0];
    p.solved[first.id] = { at: 5, points: 10, hints: 0 };
    expect(lastLesson(p)?.id).toBe("loops");
    const info = continueInfo(p);
    expect(info.next).toEqual({ kind: "lesson", id: "loops" });
    expect(info.solved).toBe(1);
    expect(info.total).toBe(TOPIC_BY_ID.loops.exercises.length);
    expect(info.path).not.toBeNull();
    expect(info.path!.stages.some((s) => s.items.includes("loops") || s.optional?.includes("loops"))).toBe(true);
  });

  it("moves on to the next path step once the last lesson is done", () => {
    const p = empty();
    p.visits = { variables: 3 };
    solveAll(p, "variables");
    const info = continueInfo(p);
    expect(info.path?.id).toBeDefined();
    expect(info.next?.id).not.toBe("variables");
    expect(info.covered).toBeGreaterThanOrEqual(1);
  });

  it("recommends a missing prerequisite of the last lesson, and practice for unsolved exercises", () => {
    const withPrereq = TOPICS.find((t) => t.prereqs.length > 0 && t.exercises.length > 0)!;
    const p = empty();
    p.visits = { [withPrereq.id]: 10 };
    const recs = recommendations(p, 5);
    const pre = recs.find((r) => r.kind === "prereq");
    expect(pre && pre.kind === "prereq" && withPrereq.prereqs.includes(pre.topic.id)).toBe(true);
    const pr = recs.find((r) => r.kind === "practice");
    expect(pr && pr.kind === "practice" && pr.topic.id).toBe(withPrereq.id);
    // Once every prerequisite is covered, it is no longer suggested.
    for (const id of withPrereq.prereqs) solveAll(p, id);
    expect(recommendations(p, 5).some((r) => r.kind === "prereq")).toBe(false);
  });

  it("never repeats the same destination", () => {
    const p = empty();
    p.visits = { variables: 2, operators: 1 };
    const recs = recommendations(p, 5);
    const keys = recs.map((r) => (r.kind === "path" ? r.item : r.kind === "project" ? r.project.id : `${r.kind}:${r.topic.id}`));
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("picks the path that holds the last lesson", () => {
    const p = empty();
    const cssPath = PATH_BY_ID.frontend;
    const lesson = cssPath.stages[1].items[0];
    p.visits = { [lesson]: 9 };
    expect(currentPath(p)?.stages.some((s) => s.items.includes(lesson) || s.optional?.includes(lesson))).toBe(true);
  });

  it("searches lessons, paths and projects in any language", () => {
    expect(searchAtlas("   ", "en")).toBeNull();
    const ru = searchAtlas("цикл", "ru")!;
    expect(ru.topics.some((t) => t.id === "loops")).toBe(true);
    const en = searchAtlas("loops", "ru")!;
    expect(en.topics.some((t) => t.id === "loops")).toBe(true);
    const path = searchAtlas("python", "en")!;
    expect(path.paths.some((x) => x.id === "python")).toBe(true);
    expect(searchAtlas("zzzzqqq", "en")!.topics).toEqual([]);
  });

  it("filters by status from real progress", () => {
    const p = empty();
    const t = TOPIC_BY_ID.variables;
    expect(matchesStatus(t, p, "new")).toBe(true);
    p.visits.variables = 1;
    expect(matchesStatus(t, p, "started")).toBe(true);
    expect(matchesStatus(t, p, "done")).toBe(false);
    solveAll(p, "variables");
    expect(matchesStatus(t, p, "done")).toBe(true);
    expect(matchesStatus(t, p, "all")).toBe(true);
  });
});

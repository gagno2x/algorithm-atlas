import { describe, expect, it } from "vitest";
import { PATH_BY_ID, PATHS, TOPIC_BY_ID } from "./content";
import { checkQuestions, itemCovered, lastVisitedIn, lessonState, pathNext, placementQuestions, placementStart, placesOf, stageStatus, toRevisit } from "./journey";
import type { LearnProgress } from "./progress";

const empty = (): LearnProgress => ({ v: 1, solved: {}, peeked: [], hints: {}, visits: {}, projects: {}, days: [], known: {}, checks: {}, saved: [] });
const solveAll = (p: LearnProgress, id: string) => {
  for (const e of TOPIC_BY_ID[id].exercises) p.solved[e.id] = { at: 1, points: 10, hints: 0 };
};

describe("learning journey", () => {
  it("never completes a lesson just because it was opened", () => {
    const p = empty();
    const html = TOPIC_BY_ID.html;
    expect(lessonState(html, p)).toBe("new");
    p.visits.html = Date.now();
    expect(lessonState(html, p)).toBe("started");
    expect(itemCovered("html", p)).toBe(false);
    p.solved[html.exercises[0].id] = { at: 1, points: 10, hints: 0 };
    expect(lessonState(html, p)).toBe("started");
    solveAll(p, "html");
    expect(lessonState(html, p)).toBe("done");
  });

  it("counts lessons passed in a checkpoint as covered, without solving exercises", () => {
    const p = empty();
    p.known.css = 1;
    expect(lessonState(TOPIC_BY_ID.css, p)).toBe("known");
    expect(itemCovered("css", p)).toBe(true);
    expect(Object.keys(p.solved)).toHaveLength(0);
  });

  it("finds the next core item in order and ignores optional material", () => {
    const fe = PATH_BY_ID.frontend;
    const p = empty();
    expect(pathNext(fe, p)).toEqual({ item: fe.stages[0].items[0], stage: 0 });
    for (const it of fe.stages[0].items) solveAll(p, it);
    expect(stageStatus(fe.stages[0], p).complete).toBe(true);
    expect(pathNext(fe, p)?.stage).toBe(1);
  });

  it("remembers the last lesson opened in a path, optional ones included", () => {
    const fe = PATH_BY_ID.frontend;
    const p = empty();
    expect(lastVisitedIn(fe, p)).toBeNull();
    p.visits.css = 10;
    p.visits.networking = 20;
    expect(lastVisitedIn(fe, p)).toBe("networking");
  });

  it("builds checkpoints only from questions it can grade, for every stage that has lessons", () => {
    for (const path of PATHS)
      for (const s of path.stages) {
        const lessons = s.items.filter((it) => TOPIC_BY_ID[it]);
        if (!lessons.length) continue;
        const { questions } = checkQuestions(lessons);
        expect(questions.length, `${path.id}/${s.id}`).toBeGreaterThan(0);
        for (const q of questions) expect(["choice", "predict", "fill"]).toContain(q.ex.type);
      }
  });

  it("suggests the first stage with a wrong answer as the start", () => {
    const qs = placementQuestions(PATH_BY_ID.frontend);
    expect(qs.length).toBeGreaterThanOrEqual(5);
    expect(placementStart([{ stage: 0, ok: true }, { stage: 1, ok: false }, { stage: 3, ok: false }], 7)).toBe(1);
    expect(placementStart([{ stage: 0, ok: true }], 7)).toBe(6);
  });

  it("knows where a lesson sits in each path and what comes next", () => {
    const places = placesOf("dom-events", PATHS);
    const fe = places.find((x) => x.path.id === "frontend")!;
    expect(fe.optional).toBe(false);
    expect(fe.next).toBe("async-js");
  });

  it("lists lessons to revisit from hints and revealed solutions only", () => {
    const p = empty();
    expect(toRevisit(p, [TOPIC_BY_ID.html, TOPIC_BY_ID.css])).toEqual([]);
    p.hints[TOPIC_BY_ID.css.exercises[0].id] = 1;
    p.peeked.push(TOPIC_BY_ID.html.exercises[0].id);
    expect(toRevisit(p, [TOPIC_BY_ID.html, TOPIC_BY_ID.css]).map((r) => [r.topic.id, r.reason])).toEqual([
      ["html", "peeked"],
      ["css", "hints"],
    ]);
  });
});

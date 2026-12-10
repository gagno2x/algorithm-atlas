import { PROJECT_BY_ID, TOPIC_BY_ID, topicDone } from "./content";
import type { LearnProgress } from "./progress";
import type { ChoiceExercise, Exercise, FillExercise, LearningPath, PathStage, Topic } from "./types";

/**
 * How a learner stands on lessons, stages and paths, derived only from what they actually did:
 * a lesson is "done" when every exercise is solved, "known" when they passed it in a checkpoint,
 * "started" once opened or partly solved. Opening a lesson never completes it.
 */
export type LessonState = "new" | "started" | "known" | "done";

export function lessonState(t: Topic, p: LearnProgress): LessonState {
  if (topicDone(t, p.solved)) return "done";
  if (p.known[t.id]) return "known";
  if (p.visits[t.id] || t.exercises.some((e) => p.solved[e.id])) return "started";
  return "new";
}

/** A path item counts as covered when its lesson is done or known, or its project is marked built. */
export function itemCovered(item: string, p: LearnProgress): boolean {
  if (item.startsWith("project:")) return !!p.projects[item.slice(8)];
  const t = TOPIC_BY_ID[item];
  if (!t) return false;
  const s = lessonState(t, p);
  return s === "done" || s === "known";
}

export function itemStarted(item: string, p: LearnProgress): boolean {
  if (item.startsWith("project:")) return !!p.projects[item.slice(8)];
  const t = TOPIC_BY_ID[item];
  return !!t && lessonState(t, p) !== "new";
}

export function stageStatus(stage: PathStage, p: LearnProgress) {
  const covered = stage.items.filter((it) => itemCovered(it, p)).length;
  return { covered, total: stage.items.length, complete: covered === stage.items.length, started: stage.items.some((it) => itemStarted(it, p)) };
}

export function pathStatus(path: LearningPath, p: LearnProgress) {
  const items = path.stages.flatMap((s) => s.items);
  const covered = items.filter((it) => itemCovered(it, p)).length;
  return { covered, total: items.length, complete: covered === items.length };
}

/** The first core item not yet covered, in path order, and the stage holding it. */
export function pathNext(path: LearningPath, p: LearnProgress): { item: string; stage: number } | null {
  for (let i = 0; i < path.stages.length; i++) {
    const item = path.stages[i].items.find((it) => !itemCovered(it, p));
    if (item) return { item, stage: i };
  }
  return null;
}

/** The lesson of this path the learner opened most recently, if any. */
export function lastVisitedIn(path: LearningPath, p: LearnProgress): string | null {
  let best: string | null = null;
  let at = 0;
  for (const s of path.stages)
    for (const it of [...s.items, ...(s.optional ?? [])])
      if ((p.visits[it] ?? 0) > at) {
        at = p.visits[it];
        best = it;
      }
  return best;
}

/** Where a topic sits in the paths: stage, whether it is core, and the next item after it. */
export function placesOf(topicId: string, paths: LearningPath[]) {
  const out: { path: LearningPath; stage: number; optional: boolean; next: string | null }[] = [];
  for (const path of paths) {
    const flat = path.stages.flatMap((s) => s.items);
    path.stages.forEach((s, i) => {
      const core = s.items.includes(topicId);
      if (!core && !s.optional?.includes(topicId)) return;
      const after = core ? flat[flat.indexOf(topicId) + 1] ?? null : s.items[0] ?? null;
      out.push({ path, stage: i, optional: !core, next: after });
    });
  }
  return out;
}

export const titleOfItem = (it: string, lang: "en" | "ru" | "ka") =>
  (it.startsWith("project:") ? PROJECT_BY_ID[it.slice(8)]?.title[lang] : TOPIC_BY_ID[it]?.title[lang]) ?? it;

/** Questions a checkpoint can grade on the spot: multiple choice, predict-the-output and fill-in. */
export type CheckExercise = ChoiceExercise | FillExercise;
const gradable = (e: Exercise): e is CheckExercise => e.type === "choice" || e.type === "predict" || e.type === "fill";
const LEVEL_RANK = { beginner: 0, intermediate: 1, advanced: 2, expert: 3 } as const;

/** Up to `per` gradable exercises from each lesson, easiest first; lessons with none are reported apart. */
export function checkQuestions(topicIds: string[], per = 2) {
  const questions: { topic: string; ex: CheckExercise }[] = [];
  const untested: string[] = [];
  for (const id of topicIds) {
    const t = TOPIC_BY_ID[id];
    if (!t) continue;
    const pool = t.exercises.filter(gradable).sort((a, b) => LEVEL_RANK[a.level] - LEVEL_RANK[b.level]);
    if (!pool.length) untested.push(id);
    pool.slice(0, per).forEach((ex) => questions.push({ topic: id, ex }));
  }
  return { questions, untested };
}

/** One question per stage for a rough starting point: from the last lesson of the stage that has a gradable exercise. */
export function placementQuestions(path: LearningPath) {
  const out: { stage: number; topic: string; ex: CheckExercise }[] = [];
  path.stages.forEach((s, i) => {
    const lessons = s.items.filter((it) => TOPIC_BY_ID[it]).reverse();
    for (const id of lessons) {
      const ex = TOPIC_BY_ID[id].exercises.filter(gradable).sort((a, b) => LEVEL_RANK[b.level] - LEVEL_RANK[a.level])[0];
      if (ex) {
        out.push({ stage: i, topic: id, ex });
        break;
      }
    }
  });
  return out;
}

/** The first stage with a wrong answer; if all were right, the last stage. */
export function placementStart(results: { stage: number; ok: boolean }[], stages: number): number {
  const miss = results.filter((r) => !r.ok).map((r) => r.stage);
  return miss.length ? Math.min(...miss) : Math.max(0, stages - 1);
}

/** Lessons whose exercises needed hints or a revealed solution: good candidates to revisit. */
export function toRevisit(p: LearnProgress, topics: Topic[]): { topic: Topic; reason: "peeked" | "hints" }[] {
  const out: { topic: Topic; reason: "peeked" | "hints" }[] = [];
  for (const t of topics) {
    const peeked = t.exercises.some((e) => p.peeked.includes(e.id));
    const hinted = t.exercises.some((e) => (p.hints[e.id] ?? 0) > 0);
    if (peeked) out.push({ topic: t, reason: "peeked" });
    else if (hinted) out.push({ topic: t, reason: "hints" });
  }
  return out;
}

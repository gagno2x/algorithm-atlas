import { PATHS, PROJECTS, TOPIC_BY_ID, TOPICS, topicRatio } from "./content";
import { itemCovered, lessonState, pathNext, pathStatus, toRevisit } from "./journey";
import type { LearnProgress } from "./progress";
import type { LearningPath, Project, Topic } from "./types";

/**
 * Everything the Learn hub derives from the learner's own progress: where they stopped, what to do next,
 * and search over the atlas. Pure functions over LearnProgress (localStorage), nothing invented.
 */

/** First path for someone who has never programmed: its first lesson is the atlas's first lesson. */
export const START_PATH = "python";

export function hasHistory(p: LearnProgress): boolean {
  return Object.keys(p.visits).length > 0 || Object.keys(p.solved).length > 0 || Object.keys(p.known).length > 0 || Object.keys(p.projects).length > 0;
}

/** The lesson opened most recently. */
export function lastLesson(p: LearnProgress): Topic | null {
  let best: Topic | null = null;
  let at = -1;
  for (const [id, t] of Object.entries(p.visits)) {
    const topic = TOPIC_BY_ID[id];
    if (topic && t > at) {
      at = t;
      best = topic;
    }
  }
  return best;
}

/**
 * The path the learner is on: one that holds the last lesson (the one they have covered most of, if several),
 * otherwise the path with the most covered items. Null when nothing counts yet.
 */
export function currentPath(p: LearnProgress): LearningPath | null {
  const last = lastLesson(p);
  const holds = (path: LearningPath, id: string) => path.stages.some((s) => s.items.includes(id) || s.optional?.includes(id));
  const ranked = [...PATHS].sort((a, b) => pathStatus(b, p).covered - pathStatus(a, p).covered);
  if (last) {
    const withLast = ranked.find((path) => holds(path, last.id));
    if (withLast) return withLast;
  }
  const top = ranked[0];
  return top && pathStatus(top, p).covered > 0 ? top : null;
}

export interface ContinueInfo {
  lesson: Topic | null;
  solved: number;
  total: number;
  path: LearningPath | null;
  covered: number;
  pathTotal: number;
  /** Where the Continue button goes: the unfinished last lesson, else the next item of the path, else the last lesson. */
  next: { kind: "lesson" | "project"; id: string } | null;
}

export function continueInfo(p: LearnProgress): ContinueInfo {
  const lesson = lastLesson(p);
  const path = currentPath(p);
  const st = path ? pathStatus(path, p) : { covered: 0, total: 0 };
  const solved = lesson ? lesson.exercises.filter((e) => p.solved[e.id]).length : 0;
  const total = lesson ? lesson.exercises.length : 0;
  let next: ContinueInfo["next"] = null;
  const lessonOpen = lesson && lessonState(lesson, p) !== "done" && lessonState(lesson, p) !== "known";
  if (lesson && lessonOpen) next = { kind: "lesson", id: lesson.id };
  else if (path) {
    const n = pathNext(path, p);
    if (n) next = n.item.startsWith("project:") ? { kind: "project", id: n.item.slice(8) } : { kind: "lesson", id: n.item };
  }
  if (!next && lesson) next = { kind: "lesson", id: lesson.id };
  return { lesson, solved, total, path, covered: st.covered, pathTotal: st.total, next };
}

export type Recommendation =
  | { kind: "path"; path: LearningPath; item: string }
  | { kind: "prereq"; topic: Topic; for: Topic }
  | { kind: "practice"; topic: Topic; solved: number; total: number }
  | { kind: "revisit"; topic: Topic; reason: "peeked" | "hints" }
  | { kind: "project"; project: Project };

const recKey = (r: Recommendation) =>
  r.kind === "path" ? `l:${r.item}` : r.kind === "project" ? `p:${r.project.id}` : r.kind === "practice" ? `x:${r.topic.id}` : `l:${r.topic.id}`;

/**
 * Up to `max` next steps, most useful first: continue the current path, review a missing prerequisite of the last
 * lesson, practise a recently opened lesson, revisit one that needed help, build a project whose lessons are covered.
 * Empty without any history (the hub shows a starting recommendation instead).
 */
export function recommendations(p: LearnProgress, max = 3): Recommendation[] {
  if (!hasHistory(p)) return [];
  const out: Recommendation[] = [];
  const last = lastLesson(p);
  const path = currentPath(p);

  const missing = last ? last.prereqs.map((id) => TOPIC_BY_ID[id]).find((t) => t && !itemCovered(t.id, p)) : undefined;
  if (path) {
    const n = pathNext(path, p);
    // When the next path step is the missing prerequisite, the prerequisite card below says it with its reason.
    if (n && n.item !== last?.id && n.item !== missing?.id) out.push({ kind: "path", path, item: n.item });
  }
  if (last && missing) out.push({ kind: "prereq", topic: missing, for: last });
  const recent = Object.entries(p.visits)
    .sort((a, b) => b[1] - a[1])
    .map(([id]) => TOPIC_BY_ID[id])
    .filter((t): t is Topic => !!t && t.exercises.length > 0 && topicRatio(t, p.solved) < 1 && !p.known[t.id]);
  if (recent[0]) {
    const t = recent[0];
    out.push({ kind: "practice", topic: t, solved: t.exercises.filter((e) => p.solved[e.id]).length, total: t.exercises.length });
  }
  const rv = toRevisit(p, TOPICS)[0];
  if (rv) out.push({ kind: "revisit", topic: rv.topic, reason: rv.reason });
  const project = PROJECTS.find((pr) => !p.projects[pr.id] && pr.topics.length > 0 && pr.topics.every((id) => itemCovered(id, p)));
  if (project) out.push({ kind: "project", project });

  const seen = new Set<string>();
  return out.filter((r) => (seen.has(recKey(r)) ? false : (seen.add(recKey(r)), true))).slice(0, max);
}

/** Search across lessons, paths and projects in every language, so a term typed in English still finds Russian UI content. */
export function searchAtlas(query: string, lang: "en" | "ru" | "ka") {
  const q = query.trim().toLowerCase();
  if (!q) return null;
  const has = (...xs: (string | undefined)[]) => xs.some((s) => s?.toLowerCase().includes(q));
  return {
    topics: TOPICS.filter((t) => has(t.id, t.title.en, t.title.ru, t.title.ka, t.summary[lang], t.summary.en)),
    paths: PATHS.filter((x) => has(x.id, x.title.en, x.title.ru, x.title.ka, x.blurb[lang])),
    projects: PROJECTS.filter((x) => has(x.id, x.title.en, x.title.ru, x.title.ka, x.goal[lang], ...x.tech)),
  };
}

export type StatusFilter = "all" | "new" | "started" | "done";

/** "done" includes lessons the learner showed they know in a checkpoint. */
export function matchesStatus(t: Topic, p: LearnProgress, f: StatusFilter): boolean {
  if (f === "all") return true;
  const s = lessonState(t, p);
  if (f === "done") return s === "done" || s === "known";
  return s === f;
}

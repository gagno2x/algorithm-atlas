import type { AreaId, LearningPath, Project, Topic } from "../types";
import { AREAS } from "./areas";
import { FUNDAMENTALS } from "./fundamentals";
import { FOUNDATIONS } from "./foundations";
import { ALGORITHMS_2 } from "./algorithms2";
import { OOP } from "./oop";
import { DS } from "./ds";
import { SORTING } from "./sorting";
import { GRAPH_ALGOS } from "./graphalgos";
import { TECHNIQUES } from "./techniques";
import { ENGINEERING } from "./engineering";
import { TECH } from "./tech";
import { FRONTEND, FRONTEND_EXTRA } from "./frontend";
import { PYTHON_LESSONS } from "./python";
import { CS_LESSONS } from "./cs";
import { BACKEND_LESSONS } from "./backend";
import { PATHS } from "./paths";
import { PROJECTS as BASE_PROJECTS } from "./projects";
import { LAB_PROJECTS } from "./projectsLab";

const PROJECTS = [...BASE_PROJECTS, ...LAB_PROJECTS];

export { AREAS, PATHS, PROJECTS };

/** Web lessons get their deeper sections appended; the browser-side lessons sit right after them in the tech area. */
const TECH_FULL: Topic[] = TECH.flatMap((t) => {
  const extra = FRONTEND_EXTRA[t.id];
  const merged = extra ? { ...t, body: [...t.body, ...extra.body], exercises: [...t.exercises, ...extra.exercises] } : t;
  if (t.id === "css") return [merged, FRONTEND.find((f) => f.id === "css-layout")!];
  if (t.id === "javascript") return [merged, ...FRONTEND.filter((f) => f.id === "dom-events" || f.id === "async-js")];
  if (t.id === "react") return [FRONTEND.find((f) => f.id === "web-performance")!, merged];
  return [merged];
});

const csNew = (id: string) => CS_LESSONS.find((t) => t.id === id)!;

export const TOPICS: Topic[] = [
  ...FOUNDATIONS,
  ...FUNDAMENTALS,
  ...PYTHON_LESSONS,
  ...OOP,
  ...DS,
  csNew("divide-conquer"),
  csNew("two-pointers"),
  ...SORTING,
  ...GRAPH_ALGOS,
  ...TECHNIQUES,
  ...ALGORITHMS_2,
  ...ENGINEERING,
  csNew("data-representation"),
  ...BACKEND_LESSONS,
  ...TECH_FULL,
];

export const TOPIC_BY_ID: Record<string, Topic> = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
export const PROJECT_BY_ID: Record<string, Project> = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));
export const PATH_BY_ID: Record<string, LearningPath> = Object.fromEntries(PATHS.map((p) => [p.id, p]));

export function topicsIn(area: AreaId): Topic[] {
  return TOPICS.filter((t) => t.area === area);
}

/** Topics that list `id` as a prerequisite. */
export function unlocks(id: string): Topic[] {
  return TOPICS.filter((t) => t.prereqs.includes(id));
}

/** A topic is complete when every one of its exercises has been solved. */
export function topicDone(t: Topic, solved: Record<string, unknown>): boolean {
  return t.exercises.length > 0 && t.exercises.every((e) => solved[e.id]);
}

export function topicRatio(t: Topic, solved: Record<string, unknown>): number {
  if (!t.exercises.length) return 0;
  return t.exercises.filter((e) => solved[e.id]).length / t.exercises.length;
}

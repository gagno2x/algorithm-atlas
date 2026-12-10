import type { AreaId, LearningPath, Project, Topic } from "../types";
import { AREAS } from "./areas";
import { FUNDAMENTALS } from "./fundamentals";
import { OOP } from "./oop";
import { DS } from "./ds";
import { SORTING } from "./sorting";
import { GRAPH_ALGOS } from "./graphalgos";
import { TECHNIQUES } from "./techniques";
import { ENGINEERING } from "./engineering";
import { TECH } from "./tech";
import { PATHS } from "./paths";
import { PROJECTS } from "./projects";

export { AREAS, PATHS, PROJECTS };

export const TOPICS: Topic[] = [...FUNDAMENTALS, ...OOP, ...DS, ...SORTING, ...GRAPH_ALGOS, ...TECHNIQUES, ...ENGINEERING, ...TECH];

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

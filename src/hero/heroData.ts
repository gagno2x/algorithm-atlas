import { PATH_BY_ID, PROJECTS, TOPICS } from "../learn/content";
import { continueInfo, hasHistory, START_PATH } from "../learn/hub";
import type { LearnProgress } from "../learn/progress";
import { href } from "../router";
import { PROBLEMS } from "../tracks/python/problems";
import { BANK } from "../tracks/sat/bank";

/** Real counts for the hero, read from the content itself. */
export const COUNTS = {
  topics: TOPICS.length,
  exercises: TOPICS.reduce((n, t) => n + t.exercises.length, 0),
  projects: PROJECTS.length,
  python: PROBLEMS.length,
  sat: BANK.length,
};

/**
 * Where the hero's main button goes. A new learner starts the first lesson of the start path; someone with
 * saved progress continues where the Learn hub would send them. Only the local progress is read.
 */
export function heroTarget(p: LearnProgress): { returning: boolean; to: string } {
  if (hasHistory(p)) {
    const next = continueInfo(p).next;
    if (next) return { returning: true, to: next.kind === "project" ? href("projects", next.id) : href("learn", next.id) };
  }
  const first = PATH_BY_ID[START_PATH].stages[0].items[0];
  return { returning: false, to: href("learn", first) };
}

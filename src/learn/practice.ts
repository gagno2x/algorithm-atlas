import { PATH_BY_ID, TOPIC_BY_ID, TOPICS } from "./content";
import type { Exercise, Level, Topic } from "./types";

/** What the practice page draws exercises from: everything, one path, or one lesson. */
export type PracticeScope = { kind: "all" } | { kind: "path"; id: string } | { kind: "topic"; id: string };
export type ExType = Exercise["type"];
export interface PracticeItem {
  ex: Exercise;
  topic: Topic;
}

/** `#/practice/path:python` and `#/practice/topic:strings`; anything else means all exercises. */
export function parseScope(item?: string): PracticeScope {
  const [kind, id] = (item ?? "").split(":");
  if (kind === "path" && id && PATH_BY_ID[id]) return { kind: "path", id };
  if (kind === "topic" && id && TOPIC_BY_ID[id]) return { kind: "topic", id };
  return { kind: "all" };
}

export function scopeItem(s: PracticeScope): string | undefined {
  return s.kind === "all" ? undefined : `${s.kind}:${s.id}`;
}

/** Lessons of a scope in learning order: a path's stages (core lessons before optional ones), or the atlas order. */
export function scopeTopics(s: PracticeScope): Topic[] {
  if (s.kind === "topic") return [TOPIC_BY_ID[s.id]];
  if (s.kind === "path") {
    const seen = new Set<string>();
    const out: Topic[] = [];
    for (const stage of PATH_BY_ID[s.id].stages)
      for (const id of [...stage.items, ...(stage.optional ?? [])]) {
        const t = TOPIC_BY_ID[id];
        if (t && !seen.has(id)) {
          seen.add(id);
          out.push(t);
        }
      }
    return out;
  }
  return TOPICS;
}

/** Every exercise of the scope that matches the chosen levels and kinds (an empty filter allows everything). */
export function practicePool(s: PracticeScope, levels: Level[] = [], types: ExType[] = []): PracticeItem[] {
  return scopeTopics(s).flatMap((topic) =>
    topic.exercises.filter((ex) => (!levels.length || levels.includes(ex.level)) && (!types.length || types.includes(ex.type))).map((ex) => ({ ex, topic })),
  );
}

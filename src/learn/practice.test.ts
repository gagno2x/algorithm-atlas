import { describe, expect, it } from "vitest";
import { PATHS, TOPICS } from "./content";
import { parseScope, practicePool, scopeItem, scopeTopics } from "./practice";

describe("practice pool", () => {
  it("parses and prints scopes, falling back to everything for unknown ids", () => {
    expect(parseScope(undefined)).toEqual({ kind: "all" });
    expect(parseScope("path:python")).toEqual({ kind: "path", id: "python" });
    expect(parseScope("topic:strings")).toEqual({ kind: "topic", id: "strings" });
    expect(parseScope("path:nope")).toEqual({ kind: "all" });
    expect(parseScope("garbage")).toEqual({ kind: "all" });
    expect(scopeItem({ kind: "path", id: "cs" })).toBe("path:cs");
    expect(scopeItem({ kind: "all" })).toBeUndefined();
  });

  it("covers every exercise once when nothing is filtered", () => {
    const all = practicePool({ kind: "all" });
    expect(all.length).toBe(TOPICS.reduce((n, t) => n + t.exercises.length, 0));
    expect(new Set(all.map((p) => p.ex.id)).size).toBe(all.length);
  });

  it("follows a path's stage order without repeating lessons", () => {
    for (const p of PATHS) {
      const topics = scopeTopics({ kind: "path", id: p.id });
      expect(new Set(topics.map((t) => t.id)).size).toBe(topics.length);
      const firstCore = p.stages[0].items.find((i) => !i.startsWith("project:"));
      if (firstCore) expect(topics[0].id).toBe(firstCore);
    }
  });

  it("filters by level and kind", () => {
    const pool = practicePool({ kind: "path", id: "python" }, ["beginner"], ["code"]);
    expect(pool.length).toBeGreaterThan(0);
    expect(pool.every((p) => p.ex.level === "beginner" && p.ex.type === "code")).toBe(true);
    expect(practicePool({ kind: "topic", id: "strings" }).map((p) => p.topic.id)).toEqual(Array(4).fill("strings"));
  });
});

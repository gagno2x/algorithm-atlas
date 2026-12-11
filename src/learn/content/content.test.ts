import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { HARNESS_PY } from "../../tracks/python/harness";
import type { CodeExercise, L } from "../types";
import { VIZ_IDS } from "../viz/registry";
import { AREAS, PATHS, PROJECTS, TOPIC_BY_ID, TOPICS } from "./index";

const MKHEDRULI = /[ა-ჰ]/;
const CYRILLIC = /[Ѐ-ӿ]/;

function trilingual(t: L, where: string) {
  expect(t.en?.trim().length, `${where} en`).toBeGreaterThan(0);
  // Names such as "A*" or "Git" may stay the same in every language.
  if (t.ru !== t.en) expect(t.ru, `${where} ru`).toMatch(CYRILLIC);
  if (t.ka !== t.en) expect(t.ka, `${where} ka`).toMatch(MKHEDRULI);
}

describe("learning content", () => {
  it("has unique topic and exercise ids", () => {
    expect(new Set(TOPICS.map((t) => t.id)).size).toBe(TOPICS.length);
    const ex = TOPICS.flatMap((t) => t.exercises.map((e) => e.id));
    expect(new Set(ex).size).toBe(ex.length);
  });

  it("links prerequisites, paths and projects only to topics that exist", () => {
    const areas = new Set(AREAS.map((a) => a.id));
    for (const t of TOPICS) {
      expect(areas.has(t.area), t.id).toBe(true);
      for (const p of [...t.prereqs, ...(t.recommended ?? [])]) expect(TOPIC_BY_ID[p], `${t.id} needs ${p}`).toBeDefined();
    }
    const projects = new Set(PROJECTS.map((p) => p.id));
    for (const path of PATHS)
      for (const s of path.stages)
        for (const item of [...s.items, ...(s.optional ?? [])]) {
          if (item.startsWith("project:")) expect(projects.has(item.slice(8)), `${path.id}: ${item}`).toBe(true);
          else expect(TOPIC_BY_ID[item], `${path.id}: ${item}`).toBeDefined();
        }
    for (const p of PROJECTS) for (const t of p.topics) expect(TOPIC_BY_ID[t], `${p.id}: ${t}`).toBeDefined();
  });

  it("has no prerequisite cycles", () => {
    const state = new Map<string, number>();
    const visit = (id: string, trail: string[]) => {
      if (state.get(id) === 2) return;
      expect(state.get(id), `cycle: ${[...trail, id].join(" → ")}`).not.toBe(1);
      state.set(id, 1);
      for (const p of TOPIC_BY_ID[id]?.prereqs ?? []) visit(p, [...trail, id]);
      state.set(id, 2);
    };
    for (const t of TOPICS) visit(t.id, []);
  });

  for (const t of TOPICS) {
    describe(t.id, () => {
      it("is written in all three languages", () => {
        trilingual(t.title, `${t.id} title`);
        trilingual(t.summary, `${t.id} summary`);
        for (const b of t.body) {
          if (b.kind === "p" || b.kind === "h" || b.kind === "note") trilingual(b.text, `${t.id} ${b.kind}`);
          if (b.kind === "list") b.items.forEach((i) => trilingual(i, `${t.id} list`));
          if (b.kind === "table") {
            b.head.forEach((h) => trilingual(h, `${t.id} table head`));
            for (const r of b.rows) {
              expect(r.length, `${t.id} table row width`).toBe(b.head.length);
              r.forEach((c) => typeof c !== "string" && trilingual(c, `${t.id} table cell`));
            }
          }
          if (b.kind === "summary") {
            expect(b.remember.length, `${t.id} summary`).toBeGreaterThan(0);
            [...b.remember, ...(b.mistakes ?? []), ...(b.lookup ?? []), ...(b.terms ?? []).flat()].forEach((x) => trilingual(x, `${t.id} summary`));
          }
        }
        for (const e of t.exercises) {
          trilingual(e.prompt, e.id);
          trilingual(e.explain, `${e.id} explain`);
          expect(e.hints.length, e.id).toBeGreaterThan(0);
          e.hints.forEach((h) => trilingual(h, `${e.id} hint`));
        }
      });

      it("uses known visualizations with their data", () => {
        for (const b of t.body) {
          if (b.kind !== "viz") continue;
          expect(VIZ_IDS, `${t.id}: ${b.id}`).toContain(b.id);
          if (b.id === "run") expect(b.code?.trim()).toBeTruthy();
          if (b.id === "class") expect(b.classes?.length && b.calls?.length).toBeTruthy();
          if (b.id === "flow") expect(b.flow?.steps.length).toBeTruthy();
        }
      });

      it("has two or more well-formed exercises", () => {
        expect(t.exercises.length).toBeGreaterThanOrEqual(2);
        for (const e of t.exercises) {
          if (e.type === "choice" || e.type === "predict") {
            expect(e.options.filter((o) => o.correct).length, e.id).toBe(1);
            expect(e.options.length, e.id).toBeGreaterThanOrEqual(3);
          }
          if (e.type === "order") expect(e.steps.length, e.id).toBeGreaterThanOrEqual(3);
          if (e.type === "bug") {
            const lines = e.code.split("\n");
            expect(e.line, e.id).toBeGreaterThanOrEqual(1);
            expect(lines[e.line - 1]?.trim(), e.id).toBeTruthy();
          }
          if (e.type === "fill") {
            expect(e.code, e.id).toContain("____");
            expect(e.answers.length, e.id).toBeGreaterThan(0);
          }
          if (e.type === "code") {
            expect(e.starter, e.id).toContain(`def ${e.fn}(`);
            expect(e.solution, e.id).toContain(`def ${e.fn}(`);
            expect(e.tests.length, e.id).toBeGreaterThan(0);
          }
        }
      });
    });
  }

  it("gives every path stage an id, an intro, goals and no duplicate items", () => {
    for (const p of PATHS) {
      expect(new Set(p.stages.map((s) => s.id)).size, p.id).toBe(p.stages.length);
      const all = p.stages.flatMap((s) => [...s.items, ...(s.optional ?? [])]);
      expect(new Set(all).size, `${p.id} repeats an item`).toBe(all.length);
      for (const s of p.stages) {
        expect(s.items.length, `${p.id}/${s.id}`).toBeGreaterThan(0);
        expect(s.goals.length, `${p.id}/${s.id} goals`).toBeGreaterThan(0);
      }
    }
  });

  it("orders each path so a lesson's required prerequisites inside the path come before it", () => {
    for (const p of PATHS) {
      const seen = new Set<string>();
      const inPath = new Set(p.stages.flatMap((s) => s.items));
      for (const s of p.stages)
        for (const it of s.items) {
          for (const pre of TOPIC_BY_ID[it]?.prereqs ?? []) if (inPath.has(pre)) expect(seen.has(pre), `${p.id}: ${it} before ${pre}`).toBe(true);
          seen.add(it);
        }
    }
  });

  it("has trilingual paths and projects", () => {
    for (const p of PATHS) {
      trilingual(p.title, p.id);
      p.stages.forEach((s) => {
        trilingual(s.title, `${p.id} stage`);
        trilingual(s.intro, `${p.id}/${s.id} intro`);
        s.goals.forEach((g) => trilingual(g, `${p.id}/${s.id} goal`));
      });
    }
    for (const p of PROJECTS) {
      trilingual(p.title, p.id);
      trilingual(p.goal, p.id);
      p.steps.forEach((s) => (trilingual(s.title, p.id), trilingual(s.body, p.id)));
    }
  });
});

const PYTHON = ["python", "python3"].find((cmd) => spawnSync(cmd, ["--version"]).status === 0);

describe.skipIf(!PYTHON)("reference solutions pass their own tests (CPython)", () => {
  const code = TOPICS.flatMap((t) => t.exercises).filter((e): e is CodeExercise => e.type === "code");

  it("every solution passes, every starter does not, and solutions avoid forbidden names", () => {
    const dir = mkdtempSync(join(tmpdir(), "atlas-"));
    const payloads = code.flatMap((e) => [
      { id: e.id, kind: "solution", code: e.solution, fn: e.fn, tests: e.tests, forbid: e.forbid },
      { id: e.id, kind: "starter", code: e.starter, fn: e.fn, tests: e.tests, forbid: e.forbid },
    ]);
    writeFileSync(join(dir, "payloads.json"), JSON.stringify(payloads));
    writeFileSync(
      join(dir, "check.py"),
      `${HARNESS_PY}\nimport json, sys\nout = []\nfor p in json.load(open(sys.argv[1], encoding="utf-8")):\n    r = json.loads(__atlas_run(json.dumps(p)))\n    ok = r["error"] is None and r["forbidden"] is None and r["missing"] is None and all(t["pass"] for t in r["tests"])\n    out.append({"id": p["id"], "kind": p["kind"], "ok": ok, "detail": r})\nprint(json.dumps(out))\n`,
    );
    const raw = execFileSync(PYTHON!, ["-I", join(dir, "check.py"), join(dir, "payloads.json")], { encoding: "utf-8", timeout: 60_000 });
    const results = JSON.parse(raw) as { id: string; kind: string; ok: boolean; detail: unknown }[];
    for (const r of results) {
      if (r.kind === "solution") expect(r.ok, `${r.id} solution: ${JSON.stringify(r.detail)}`).toBe(true);
      else expect(r.ok, `${r.id} starter already passes`).toBe(false);
    }
  }, 90_000);
});

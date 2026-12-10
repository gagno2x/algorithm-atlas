import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { TRACER_PY, type Enc, type TraceResult } from "../../tracks/python/tracer";
import { assignKeys, keysForSteps } from "./memoryKeys";

const num = (n: number): Enc => ({ k: "num", r: String(n), n });

describe("memory view: cell identities", () => {
  it("a swap keeps both cells and exchanges their places", () => {
    let c = 0;
    const fresh = () => c++;
    const first = assignKeys(undefined, undefined, [num(3), num(1), num(2)], "a", fresh);
    const after = assignKeys([num(3), num(1), num(2)], first, [num(1), num(3), num(2)], "a", fresh);
    expect(after).toEqual([first[1], first[0], first[2]]);
  });

  it("an appended value gets a new identity, and equal values stay put", () => {
    let c = 0;
    const fresh = () => c++;
    const first = assignKeys(undefined, undefined, [num(5), num(5)], "a", fresh);
    const after = assignKeys([num(5), num(5)], first, [num(5), num(5), num(7)], "a", fresh);
    expect(after.slice(0, 2)).toEqual(first);
    expect(first).not.toContain(after[2]);
    expect(new Set(after).size).toBe(3);
  });
});

const PYTHON = ["python", "python3"].find((cmd) => spawnSync(cmd, ["--version"]).status === 0);

describe.skipIf(!PYTHON)("tracer sends drawable values (CPython)", () => {
  it("encodes lists, grids, dicts, sets and numbers, and the JSON is valid for the browser", () => {
    const dir = mkdtempSync(join(tmpdir(), "atlas-tr-"));
    const code = [
      "a = [3, 1, 2]",
      "a[0], a[1] = a[1], a[0]",
      "grid = [[0, 1], [1, 0]]",
      "seen = {2, 1}",
      "count = {'x': 1}",
      "big = float('inf')",
      "word = 'hi'",
      "i = 1",
    ].join("\n");
    writeFileSync(join(dir, "run.py"), `${TRACER_PY}\nimport sys\nprint(__atlas_trace(open(sys.argv[1], encoding="utf-8").read()))\n`);
    writeFileSync(join(dir, "main.txt"), code);
    const raw = execFileSync(PYTHON!, ["-I", join(dir, "run.py"), join(dir, "main.txt")], { encoding: "utf-8" });
    const r = JSON.parse(raw) as TraceResult; // throws if Infinity leaked into the JSON
    expect(r.error).toBeNull();
    const last = r.steps[r.steps.length - 1];
    const d = last.data!;
    expect(d.a).toMatchObject({ k: "list", items: [{ n: 1 }, { n: 3 }, { n: 2 }] });
    expect(d.grid.k).toBe("list");
    expect(d.seen).toMatchObject({ k: "set", items: ["1", "2"] });
    expect(d.count).toMatchObject({ k: "dict", items: [["'x'", { n: 1 }]] });
    expect(d.big).toMatchObject({ k: "num", n: null, r: "inf" });
    expect(d.word).toMatchObject({ k: "str", s: "hi" });
    expect(last.vars.a).toBe("[1, 3, 2]");
    // The swap step keeps the same cells: identities follow the values.
    const keys = keysForSteps(r.steps);
    const before = r.steps.findIndex((s) => s.data?.a?.r === "[3, 1, 2]");
    const swapped = r.steps.findIndex((s) => s.data?.a?.r === "[1, 3, 2]");
    expect(keys[swapped].a).toEqual([keys[before].a[1], keys[before].a[0], keys[before].a[2]]);
  });
});

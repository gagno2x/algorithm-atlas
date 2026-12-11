import { useMemo, useState } from "react";
import { Shuffle } from "lucide-react";
import { useI18n } from "../../i18n/I18n";
import { Button } from "../../ui/Button";
import { UI } from "../ui";
import { parseNumbers, randomArray } from "./core";
import { Player, VizField, VizSelect } from "./Player";
import { ArrayView } from "./ArrayView";
import { GraphAside, GraphView, MatrixView } from "./GraphView";
import { GridView, HuffmanView, TimelineView } from "./GridView";
import * as A from "./algos/arrays";
import * as G from "./algos/graphs";
import * as D from "./algos/grids";
import * as Y from "./algos/greedy";

/* ───────────── Sorting and searching ───────────── */

const SORTS = {
  bubble: [A.traceBubble, A.BUBBLE_CODE],
  selection: [A.traceSelection, A.SELECTION_CODE],
  insertion: [A.traceInsertion, A.INSERTION_CODE],
  merge: [A.traceMerge, A.MERGE_CODE],
  quick: [A.traceQuick, A.QUICK_CODE],
  heap: [A.traceHeap, A.HEAP_CODE],
  counting: [A.traceCounting, A.COUNTING_CODE],
} as const;
export type SortId = keyof typeof SORTS;

function RandomButton({ onClick }: { onClick: () => void }) {
  const { lang } = useI18n();
  return (
    <Button variant="shuffle" onClick={onClick}>
      <Shuffle size={16} strokeWidth={2} className="shuffle-icon" />
      {UI[lang].randomInput}
    </Button>
  );
}

/** Variables of an array step, read from its pointers, helper rows and counters. */
function arrayVars(s: A.ArrayState, extra: [string, string][] = []): [string, string][] {
  const out: [string, string][] = [...extra];
  for (const p of s.ptr ?? []) {
    out.push([p.label, String(p.i)]);
    if (s.a[p.i] !== undefined) out.push([`a[${p.label}]`, String(s.a[p.i])]);
  }
  for (const row of s.aux ?? []) if (row.values.length === 1) out.push([row.label.en, row.values[0] === null ? "—" : String(row.values[0])]);
  if (s.range) out.push(["range", `${s.range[0]}..${s.range[1]}`]);
  if (s.stats) out.push(["comparisons", String(s.stats.comparisons)], ["writes", String(s.stats.writes)]);
  return out;
}

export function SortViz({ algo }: { algo: SortId }) {
  const { lang } = useI18n();
  const u = UI[lang];
  const counting = algo === "counting";
  const [text, setText] = useState(counting ? "4, 1, 3, 4, 0, 2, 1, 3" : "29, 10, 14, 37, 13, 5, 22, 18");
  const parsed = parseNumbers(text, { min: counting ? 0 : -99, max: counting ? 20 : 99, limit: counting ? 12 : 10 });
  const [trace, code] = SORTS[algo];
  const key = parsed?.join(",") ?? "";
  const frames = useMemo(() => trace(key ? key.split(",").map(Number) : [3, 1, 2]), [trace, key]);
  return (
    <Player
      label={u.vizLabel}
      frames={frames}
      code={code}
      roles={algo === "quick" || algo === "heap" ? ["compare", "swap", "pivot", "done"] : ["active", "compare", "swap", "done"]}
      render={(s) => <ArrayView s={s} />}
      vars={(s) => arrayVars(s, [["n", String(s.a.length)]])}
      input={
        <>
          <VizField label={counting ? u.arrayInputSmall : u.arrayInput} value={text} onChange={setText} width="17rem" />
          <RandomButton onClick={() => setText(randomArray(8, counting ? 0 : 1, counting ? 9 : 40).join(", "))} />
          {!parsed && <span className="t-small text-pom">{u.badInput}</span>}
        </>
      }
    />
  );
}

export function SearchViz({ algo }: { algo: "linear" | "binary" }) {
  const { lang } = useI18n();
  const u = UI[lang];
  const [text, setText] = useState("3, 8, 12, 17, 21, 26, 30, 35, 41, 48");
  const [target, setTarget] = useState("26");
  const key = (parseNumbers(text, { limit: 14 }) ?? [1, 2, 3]).join(",");
  const t = Number(target);
  const frames = useMemo(() => {
    const arr = key.split(",").map(Number);
    const goal = Number.isFinite(t) ? t : 0;
    return algo === "binary" ? A.traceBinary(arr, goal) : A.traceLinear(arr, goal);
  }, [algo, key, t]);
  return (
    <Player
      label={u.vizLabel}
      frames={frames}
      code={algo === "binary" ? A.BINARY_CODE : A.LINEAR_CODE}
      roles={["compare", "found", "muted"]}
      render={(s) => <ArrayView s={s} />}
      vars={(s) => arrayVars({ ...s, stats: undefined }, [["target", String(Number.isFinite(t) ? t : 0)]]).concat(s.stats ? [["checks", String(s.stats.comparisons)]] : [])}
      input={
        <>
          <VizField label={u.arrayInput} value={text} onChange={setText} width="19rem" />
          <VizField label={u.target} value={target} onChange={setTarget} width="5rem" />
          <RandomButton
            onClick={() => {
              const arr = randomArray(10, 1, 60).sort((a, b) => a - b);
              setText(arr.join(", "));
              setTarget(String(arr[Math.floor(Math.random() * arr.length)]));
            }}
          />
        </>
      }
    />
  );
}

/* ───────────── Graphs ───────────── */

export type GraphAlgo = "bfs" | "dfs" | "dijkstra" | "bellman" | "floyd" | "kruskal" | "prim" | "topo" | "cycle";

const GRAPH_DEFAULT: Record<GraphAlgo, G.PresetId> = {
  bfs: "grid",
  dfs: "grid",
  dijkstra: "city",
  bellman: "negative",
  floyd: "negative",
  kruskal: "city",
  prim: "city",
  topo: "dag",
  cycle: "cycle",
};
const GRAPH_CODE: Record<GraphAlgo, string> = {
  bfs: G.BFS_CODE,
  dfs: G.DFS_CODE,
  dijkstra: G.DIJKSTRA_CODE,
  bellman: G.BELLMAN_CODE,
  floyd: G.FLOYD_CODE,
  kruskal: G.KRUSKAL_CODE,
  prim: G.PRIM_CODE,
  topo: G.TOPO_CODE,
  cycle: G.CYCLE_CODE,
};

export function GraphViz({ algo }: { algo: GraphAlgo }) {
  const { lang } = useI18n();
  const u = UI[lang];
  const base = G.PRESETS[GRAPH_DEFAULT[algo]];
  const [text, setText] = useState(G.edgesText(base));
  const g = useMemo(() => G.parseEdges(text, base.directed, base.weighted), [text, base]);
  const graph = g ?? base;
  // Keep preset positions when the node set is unchanged (nicer than a circle).
  const shown = useMemo(() => (g && g.names.join() === base.names.join() ? { ...g, pos: base.pos } : graph), [g, base, graph]);
  const needsSource = !["floyd", "kruskal", "topo", "cycle"].includes(algo);
  const [src, setSrc] = useState(0);
  const [dst, setDst] = useState(shown.names.length - 1);
  const s = Math.min(src, shown.names.length - 1);
  const d = Math.min(dst, shown.names.length - 1);
  const frames = useMemo(() => {
    switch (algo) {
      case "bfs":
        return G.traceBFS(shown, s);
      case "dfs":
        return G.traceDFS(shown, s);
      case "dijkstra":
        return G.traceDijkstra(shown, s, d);
      case "bellman":
        return G.traceBellman(shown, s);
      case "floyd":
        return G.traceFloyd(shown);
      case "kruskal":
        return G.traceKruskal(shown);
      case "prim":
        return G.tracePrim(shown, s);
      case "topo":
        return G.traceTopo(shown);
      case "cycle":
        return G.traceCycle(shown);
    }
  }, [algo, shown, s, d]);
  const negWarn = algo === "dijkstra" && shown.edges.some((e) => e.w < 0);
  const opts = shown.names.map((n, i) => ({ id: String(i), label: n }));
  return (
    <Player
      label={u.vizLabel}
      frames={frames}
      code={GRAPH_CODE[algo]}
      roles={algo === "floyd" ? ["pivot", "compare", "swap"] : ["active", "frontier", "compare", "path", "done"]}
      render={(st) => (algo === "floyd" ? <div className="flex flex-wrap items-start gap-6"><div className="min-w-[300px] flex-1"><G_View g={shown} s={st} /></div><MatrixView g={shown} s={st} /></div> : <G_View g={shown} s={st} />)}
      aside={algo === "floyd" ? undefined : (st) => <GraphAside s={st} />}
      vars={(st) => st.vars ?? []}
      input={
        <>
          <VizField label={base.weighted ? u.edgesWeighted : u.edges} value={text} onChange={setText} width="min(100%, 30rem)" />
          {needsSource && <VizSelect label={u.source} value={String(s)} options={opts} onChange={(v) => setSrc(Number(v))} />}
          {algo === "dijkstra" && <VizSelect label={u.targetNode} value={String(d)} options={opts} onChange={(v) => setDst(Number(v))} />}
          {base.weighted && (
            <RandomButton
              onClick={() => {
                const gg = { ...shown, edges: shown.edges.map((e) => ({ ...e, w: algo === "bellman" || algo === "floyd" ? Math.floor(Math.random() * 12) - 2 : 1 + Math.floor(Math.random() * 12) })) };
                setText(G.edgesText(gg));
              }}
            />
          )}
          <Button variant="ghost" onClick={() => setText(G.edgesText(base))}>
            {u.resetInput}
          </Button>
          {!g && <span className="t-small text-pom">{u.badGraph}</span>}
          {negWarn && <span className="t-small text-[#FFB23F]">{u.dijkstraNegative}</span>}
        </>
      }
    />
  );
}

function G_View({ g, s }: { g: G.Graph; s: G.GraphState }) {
  return <GraphView g={g} s={s} />;
}

/* ───────────── Dynamic programming ───────────── */

export type DpAlgo = "fib" | "knapsack" | "lcs" | "coins" | "gridpaths";

const GRID_DEFAULT = ["....", ".#..", "...#", "#..."];

export function DpViz({ algo }: { algo: DpAlgo }) {
  const { lang } = useI18n();
  const u = UI[lang];
  const [a, setA] = useState(algo === "fib" ? "10" : algo === "knapsack" ? "2:3, 3:4, 4:5, 5:6" : algo === "lcs" ? "ABCBDAB" : algo === "coins" ? "1, 3, 4" : GRID_DEFAULT.join(" "));
  const [b, setB] = useState(algo === "knapsack" ? "5" : algo === "lcs" ? "BDCABA" : algo === "coins" ? "6" : "");
  const frames = useMemo(() => {
    if (algo === "fib") return D.traceFib(Number(a) || 8);
    if (algo === "knapsack") {
      const items = [...a.matchAll(/(\d{1,2})\s*:\s*(\d{1,3})/g)].slice(0, 6).map((m) => [Number(m[1]), Number(m[2])] as [number, number]);
      return D.traceKnapsack(items.length ? items : [[1, 1]], Math.max(1, Math.min(12, Number(b) || 5)));
    }
    if (algo === "lcs") return D.traceLCS((a.toUpperCase().replace(/[^A-Z]/g, "") || "AB").slice(0, 9), (b.toUpperCase().replace(/[^A-Z]/g, "") || "B").slice(0, 9));
    if (algo === "coins") return D.traceCoins((parseNumbers(a, { min: 1, max: 25, limit: 5 }) ?? [1]).sort((x, y) => x - y), Math.max(1, Math.min(18, Number(b) || 6)));
    const rows = a.trim().split(/\s+/).filter((r) => /^[.#]+$/.test(r)).slice(0, 6);
    const ok = rows.length >= 2 && rows.every((r) => r.length === rows[0].length) && rows[0][0] === ".";
    return D.traceGridPaths((ok ? rows : GRID_DEFAULT).map((r) => r.split("").map((ch) => ch === "#")));
  }, [algo, a, b]);
  const code = { fib: D.FIB_CODE, knapsack: D.KNAPSACK_CODE, lcs: D.LCS_CODE, coins: D.COIN_CODE, gridpaths: D.GRIDPATH_CODE }[algo];
  const labels: Record<DpAlgo, [string, string?]> = {
    fib: ["n (1–20)"],
    knapsack: [u.knapsackItems, u.capacity],
    lcs: [u.string1, u.string2],
    coins: [u.coins, u.amount],
    gridpaths: [u.gridRows],
  };
  return (
    <Player
      label={u.vizLabel}
      frames={frames}
      code={code}
      baseMs={algo === "knapsack" || algo === "lcs" ? 520 : 700}
      roles={["compare", "pivot", "swap", "path", "found"]}
      render={(s) => <GridView s={s} />}
      vars={(s) => s.vars ?? []}
      input={
        <>
          <VizField label={labels[algo][0]} value={a} onChange={setA} width={algo === "fib" ? "6rem" : "16rem"} />
          {labels[algo][1] && <VizField label={labels[algo][1]!} value={b} onChange={setB} width={algo === "lcs" ? "10rem" : "6rem"} />}
        </>
      }
    />
  );
}

/* ───────────── Backtracking ───────────── */

export type BtAlgo = "queens" | "sudoku" | "maze" | "perms";

const SUDOKU = ["1 0 0 4", "0 0 1 0", "0 1 0 0", "4 0 0 1"];
const MAZE = ["..#....", ".##.##.", "....#..", "#.#.#.#", "..#...."];

export function BacktrackViz({ algo }: { algo: BtAlgo }) {
  const { lang } = useI18n();
  const u = UI[lang];
  const [a, setA] = useState(algo === "queens" ? "5" : algo === "sudoku" ? SUDOKU.join(" / ") : algo === "maze" ? MAZE.join(" ") : "A B C");
  const frames = useMemo(() => {
    if (algo === "queens") return D.traceQueens(Number(a) || 5);
    if (algo === "sudoku") {
      const nums = (a.match(/[0-4]/g) ?? []).map(Number);
      const grid = nums.length === 16 ? [0, 1, 2, 3].map((r) => nums.slice(r * 4, r * 4 + 4)) : SUDOKU.map((r) => r.split(" ").map(Number));
      return D.traceSudoku(grid);
    }
    if (algo === "maze") {
      const rows = a.trim().split(/\s+/).filter((r) => /^[.#]+$/.test(r)).slice(0, 8);
      const ok = rows.length >= 2 && rows.every((r) => r.length === rows[0].length) && rows[0][0] === "." && rows[rows.length - 1].endsWith(".");
      return D.traceMaze((ok ? rows : MAZE).map((r) => r.split("").map((ch) => ch === "#")));
    }
    const items = a.split(/[\s,]+/).filter(Boolean).slice(0, 4);
    return D.tracePermutations(items.length ? items : ["A", "B"]);
  }, [algo, a]);
  const code = { queens: D.QUEENS_CODE, sudoku: D.SUDOKU_CODE, maze: D.MAZE_CODE, perms: D.PERM_CODE }[algo];
  const label = { queens: u.boardSize, sudoku: u.sudokuInput, maze: u.mazeInput, perms: u.permItems }[algo];
  return (
    <Player
      label={u.vizLabel}
      frames={frames}
      code={code}
      baseMs={algo === "perms" ? 650 : 420}
      roles={algo === "maze" ? ["active", "path", "swap", "muted"] : ["active", "swap", "pivot", "found"]}
      render={(s) => <GridView s={s} />}
      input={<VizField label={label} value={a} onChange={setA} width={algo === "queens" ? "6rem" : "22rem"} />}
    />
  );
}

/* ───────────── Greedy ───────────── */

export type GreedyAlgo = "activity" | "rooms" | "huffman";

export function GreedyViz({ algo }: { algo: GreedyAlgo }) {
  const { lang } = useI18n();
  const u = UI[lang];
  const [a, setA] = useState(algo === "huffman" ? "abracadabra" : algo === "rooms" ? "9-10, 9-12, 10-11, 11-13, 12-14, 13-15, 10-12" : "1-4, 3-5, 0-6, 5-7, 3-9, 5-9, 6-10, 8-11, 8-12, 2-14, 12-16");
  const intervals = useMemo(() => Y.parseIntervals(a), [a]);
  const frames = useMemo(() => {
    if (algo === "huffman") return null;
    const items = intervals ?? [{ s: 1, e: 2, label: "A" }];
    return algo === "rooms" ? Y.traceRooms(items) : Y.traceActivity(items);
  }, [algo, intervals]);
  const hf = useMemo(() => (algo === "huffman" ? Y.traceHuffman((a || "aab").slice(0, 40)) : null), [algo, a]);
  const input = <VizField label={algo === "huffman" ? u.huffmanText : u.intervals} value={a} onChange={setA} width="24rem" />;
  if (hf) return <Player label={u.vizLabel} frames={hf} code={Y.HUFFMAN_CODE} roles={["compare", "active"]} render={(s) => <HuffmanView s={s} />} input={input} />;
  return <Player label={u.vizLabel} frames={frames!} code={algo === "rooms" ? Y.ROOMS_CODE : Y.ACTIVITY_CODE} roles={["compare", "found", "swap", "muted"]} render={(s) => <TimelineView s={s} />} input={input} />;
}

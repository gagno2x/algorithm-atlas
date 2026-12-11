import type { ReactNode } from "react";
import type { Block } from "../types";
import { BacktrackViz, DpViz, GraphViz, GreedyViz, SearchViz, SortViz, type BtAlgo, type DpAlgo, type GraphAlgo, type GreedyAlgo, type SortId } from "./AlgoWidgets";
import { ClassViz, FlowViz } from "./ConceptViz";
import { BstViz, DynArrayViz, GraphRepViz, HashViz, HeapViz, LinkedListViz, StackQueueViz, TrieViz, UnionFindViz } from "./ds/DsWidgets";
import { RunViz } from "../explorer/TraceView";
import { BitsViz } from "./concepts/BitsViz";
import { AStarViz, EditViz, KmpViz, LisViz, PrefixViz, RadixViz, SieveViz, WindowViz } from "./MoreWidgets";

type VizBlock = Extract<Block, { kind: "viz" }>;

/** Every viz id the content may use. Unknown ids render nothing (and a test fails). */
export const VIZ_IDS = [
  ...["bubble", "selection", "insertion", "merge", "quick", "heap", "counting"].map((x) => `sort:${x}`),
  "search:linear",
  "search:binary",
  ...["bfs", "dfs", "dijkstra", "bellman", "floyd", "kruskal", "prim", "topo", "cycle"].map((x) => `graph:${x}`),
  ...["fib", "knapsack", "lcs", "coins", "gridpaths"].map((x) => `dp:${x}`),
  ...["queens", "sudoku", "maze", "perms"].map((x) => `bt:${x}`),
  ...["activity", "rooms", "huffman"].map((x) => `greedy:${x}`),
  ...["array", "dynarray", "linked", "stack", "queue", "hash", "set", "bst", "heap", "pq", "trie", "uf", "graph"].map((x) => `ds:${x}`),
  "run",
  "class",
  "flow",
  "bits",
  "sort:radix",
  "dp:edit",
  "dp:lis",
  "str:kmp",
  "arr:window",
  "arr:prefix",
  "path:astar",
  "num:sieve",
];

export default function Viz({ b }: { b: VizBlock }) {
  const [kind, arg] = b.id.split(":");
  const more: Record<string, () => ReactNode> = {
    "sort:radix": () => <RadixViz />,
    "dp:edit": () => <EditViz />,
    "dp:lis": () => <LisViz />,
    "str:kmp": () => <KmpViz />,
    "arr:window": () => <WindowViz />,
    "arr:prefix": () => <PrefixViz />,
    "path:astar": () => <AStarViz />,
    "num:sieve": () => <SieveViz />,
  };
  if (more[b.id]) return more[b.id]();
  switch (kind) {
    case "sort":
      return <SortViz algo={arg as SortId} />;
    case "search":
      return <SearchViz algo={arg as "linear" | "binary"} />;
    case "graph":
      return <GraphViz algo={arg as GraphAlgo} />;
    case "dp":
      return <DpViz algo={arg as DpAlgo} />;
    case "bt":
      return <BacktrackViz algo={arg as BtAlgo} />;
    case "greedy":
      return <GreedyViz algo={arg as GreedyAlgo} />;
    case "run":
      return b.code ? <RunViz code={b.code} /> : null;
    case "class":
      return b.classes && b.calls ? <ClassViz classes={b.classes} calls={b.calls} /> : null;
    case "bits":
      return <BitsViz />;
    case "flow":
      return b.flow ? <FlowViz flow={b.flow} /> : null;
    case "ds":
      switch (arg) {
        case "array":
          return <DynArrayViz fixed />;
        case "dynarray":
          return <DynArrayViz />;
        case "linked":
          return <LinkedListViz />;
        case "stack":
          return <StackQueueViz kind="stack" />;
        case "queue":
          return <StackQueueViz kind="queue" />;
        case "hash":
          return <HashViz />;
        case "set":
          return <HashViz set />;
        case "bst":
          return <BstViz />;
        case "heap":
          return <HeapViz />;
        case "pq":
          return <HeapViz pq />;
        case "trie":
          return <TrieViz />;
        case "uf":
          return <UnionFindViz />;
        case "graph":
          return <GraphRepViz />;
      }
  }
  return null;
}

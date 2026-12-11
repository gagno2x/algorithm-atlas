import { INF, showNum, tr, type Frame, type Role } from "../core";
import type { L } from "../../types";

export interface Graph {
  names: string[];
  /** Positions in a 100 × 100 box. */
  pos: { x: number; y: number }[];
  edges: { u: number; v: number; w: number }[];
  directed: boolean;
  weighted: boolean;
}

export interface GraphState {
  roles: Record<number, Role>;
  edgeRoles: Record<number, Role>;
  /** Small text under each node: a distance, an in-degree, a colour. */
  badge?: (string | null)[];
  /** Queue, stack, priority queue or call stack, front first. */
  list?: { label: L; items: string[] };
  order?: string[];
  orderLabel?: L;
  /** Floyd–Warshall distance matrix. */
  matrix?: number[][];
  matrixRoles?: Record<string, Role>;
  total?: number;
  /** Variables for the state panel. */
  vars?: [string, string][];
  /** A small live table (Dijkstra: node, dist, previous node, final?). */
  table?: { head: L[]; rows: string[][]; hi?: number[] };
}

/* ───────────── presets ───────────── */

const P = (names: string, pos: [number, number][], edges: [string, string, number][], directed: boolean, weighted: boolean): Graph => {
  const ns = names.split("");
  return {
    names: ns,
    pos: pos.map(([x, y]) => ({ x, y })),
    edges: edges.map(([a, b, w]) => ({ u: ns.indexOf(a), v: ns.indexOf(b), w })),
    directed,
    weighted,
  };
};

export const PRESETS = {
  city: P(
    "ABCDEFG",
    [[8, 50], [30, 14], [30, 86], [52, 50], [74, 14], [74, 86], [94, 50]],
    [["A", "B", 4], ["A", "C", 2], ["B", "C", 1], ["B", "D", 5], ["C", "D", 8], ["C", "F", 10], ["D", "E", 2], ["D", "F", 6], ["E", "G", 3], ["F", "G", 1], ["B", "E", 11]],
    false,
    true,
  ),
  grid: P(
    "ABCDEFGH",
    [[10, 20], [37, 20], [64, 20], [91, 20], [10, 80], [37, 80], [64, 80], [91, 80]],
    [["A", "B", 1], ["B", "C", 1], ["C", "D", 1], ["A", "E", 1], ["B", "F", 1], ["C", "G", 1], ["D", "H", 1], ["E", "F", 1], ["F", "G", 1], ["G", "H", 1]],
    false,
    false,
  ),
  dag: P(
    "ABCDEFG",
    [[8, 50], [30, 18], [30, 82], [54, 30], [54, 82], [76, 50], [95, 50]],
    [["A", "B", 1], ["A", "C", 1], ["B", "D", 1], ["C", "D", 1], ["C", "E", 1], ["D", "F", 1], ["E", "F", 1], ["F", "G", 1]],
    true,
    false,
  ),
  cycle: P(
    "ABCDEF",
    [[8, 50], [32, 18], [56, 50], [32, 82], [78, 18], [94, 62]],
    [["A", "B", 1], ["B", "C", 1], ["C", "D", 1], ["D", "B", 1], ["C", "E", 1], ["E", "F", 1]],
    true,
    false,
  ),
  negative: P(
    "ABCDEF",
    [[8, 50], [34, 16], [34, 84], [62, 16], [62, 84], [92, 50]],
    [["A", "B", 4], ["A", "C", 5], ["C", "B", -3], ["B", "D", 4], ["C", "E", 6], ["D", "E", 2], ["D", "F", 5], ["E", "F", -1]],
    true,
    true,
  ),
} satisfies Record<string, Graph>;
export type PresetId = keyof typeof PRESETS;

/** "A B 4" per line or comma. Unknown names become new nodes laid out on a circle. */
export function parseEdges(text: string, directed: boolean, weighted: boolean): Graph | null {
  const names: string[] = [];
  const edges: Graph["edges"] = [];
  const id = (s: string) => {
    let k = names.indexOf(s);
    if (k < 0) {
      if (names.length >= 10) return -1;
      names.push(s);
      k = names.length - 1;
    }
    return k;
  };
  for (const chunk of text.split(/[\n,;]+/)) {
    const m = chunk.trim().match(/^([A-Za-z0-9]{1,3})\s*(?:-|->|–|\s)\s*([A-Za-z0-9]{1,3})(?:\s+(-?\d{1,3}))?$/);
    if (!m) continue;
    const u = id(m[1].toUpperCase());
    const v = id(m[2].toUpperCase());
    if (u < 0 || v < 0 || u === v) continue;
    edges.push({ u, v, w: weighted ? Number(m[3] ?? 1) : 1 });
  }
  if (names.length < 2 || edges.length === 0) return null;
  const pos = names.map((_, i) => {
    const t = (i / names.length) * Math.PI * 2 - Math.PI / 2;
    return { x: 50 + 42 * Math.cos(t), y: 50 + 40 * Math.sin(t) };
  });
  return { names, pos, edges, directed, weighted };
}

export function edgesText(g: Graph): string {
  return g.edges.map((e) => `${g.names[e.u]} ${g.names[e.v]}${g.weighted ? " " + e.w : ""}`).join(", ");
}

/** Adjacency: neighbours sorted by name so every run is deterministic. Each entry remembers its edge index. */
export function adjacency(g: Graph) {
  const adj: { v: number; w: number; e: number }[][] = g.names.map(() => []);
  g.edges.forEach((ed, e) => {
    adj[ed.u].push({ v: ed.v, w: ed.w, e });
    if (!g.directed) adj[ed.v].push({ v: ed.u, w: ed.w, e });
  });
  adj.forEach((l) => l.sort((a, b) => g.names[a.v].localeCompare(g.names[b.v])));
  return adj;
}

class GRec {
  frames: Frame<GraphState>[] = [];
  push(state: GraphState, say: L, line?: number) {
    this.frames.push({
      state: {
        ...state,
        roles: { ...state.roles },
        edgeRoles: { ...state.edgeRoles },
        badge: state.badge && [...state.badge],
        list: state.list && { ...state.list, items: [...state.list.items] },
        order: state.order && [...state.order],
        matrix: state.matrix?.map((r) => [...r]),
        matrixRoles: state.matrixRoles && { ...state.matrixRoles },
        vars: state.vars?.map((v) => [...v] as [string, string]),
        table: state.table && { ...state.table, rows: state.table.rows.map((r) => [...r]), hi: state.table.hi && [...state.table.hi] },
      },
      say,
      line,
    });
  }
}

/* ───────────── BFS ───────────── */

export const BFS_CODE = `from collections import deque

def bfs(graph, start):
    seen = {start}
    queue = deque([start])
    order = []
    while queue:
        u = queue.popleft()
        order.append(u)
        for v in graph[u]:
            if v not in seen:
                seen.add(v)
                queue.append(v)
    return order`;

export function traceBFS(g: Graph, s: number): Frame<GraphState>[] {
  const R = new GRec();
  const adj = adjacency(g);
  const N = g.names;
  const seen = new Set([s]);
  const queue = [s];
  const order: string[] = [];
  const st: GraphState = { roles: { [s]: "frontier" }, edgeRoles: {}, list: { label: tr("queue", "очередь", "რიგი"), items: [N[s]] }, order, orderLabel: tr("visit order", "порядок обхода", "მონახულების რიგი") };
  const dist = new Map([[s, 0]]);
  const sync = () => {
    st.list!.items = queue.map((q) => N[q]);
    st.badge = N.map((_, i) => (dist.has(i) ? `L${dist.get(i)}` : null));
  };
  const vars = (u: string, v = "—") => (st.vars = [["u", u], ["v", v], ["layer", u === "—" ? "0" : String(dist.get(N.indexOf(u)) ?? "—")], ["queue", String(queue.length)], ["seen", String(seen.size)], ["visited", String(order.length)]]);
  sync();
  vars("—");
  R.push(st, tr(`Start at ${N[s]}: mark it seen and put it in the queue.`, `Начинаем с ${N[s]}: отмечаем и кладём в очередь.`, `ვიწყებთ ${N[s]}-დან: ვნიშნავთ და რიგში ვსვამთ.`), 5);
  while (queue.length) {
    const u = queue.shift()!;
    sync();
    order.push(N[u]);
    vars(N[u]);
    st.roles[u] = "active";
    R.push(st, tr(`Take ${N[u]} from the front of the queue (distance ${dist.get(u)} edges).`, `Берём ${N[u]} из начала очереди (расстояние ${dist.get(u)} рёбер).`, `რიგის თავიდან ვიღებთ ${N[u]}-ს (მანძილი ${dist.get(u)} წიბო).`), 8);
    for (const { v, e } of adj[u]) {
      st.edgeRoles[e] = st.edgeRoles[e] === "path" ? "path" : "compare";
      if (!seen.has(v)) {
        seen.add(v);
        queue.push(v);
        dist.set(v, dist.get(u)! + 1);
        sync();
        vars(N[u], N[v]);
        st.roles[v] = "frontier";
        st.edgeRoles[e] = "path";
        R.push(st, tr(`${N[v]} is new: mark it and add it to the back of the queue.`, `${N[v]} — новая: отмечаем и ставим в конец очереди.`, `${N[v]} ახალია: ვნიშნავთ და რიგის ბოლოში ვსვამთ.`), 13);
      } else {
        vars(N[u], N[v]);
        R.push(st, tr(`${N[v]} was already seen: skip it.`, `${N[v]} уже видели: пропускаем.`, `${N[v]} უკვე ნანახია: ვტოვებთ.`), 11);
        if (st.edgeRoles[e] === "compare") delete st.edgeRoles[e];
      }
    }
    st.roles[u] = "done";
  }
  R.push(st, tr(`Queue empty. BFS visited nodes in rings of growing distance: ${order.join(" → ")}. Green edges form the BFS tree (shortest paths by edge count).`, `Очередь пуста. BFS обходит вершины слоями по расстоянию: ${order.join(" → ")}. Зелёные рёбра — дерево BFS (кратчайшие пути по числу рёбер).`, `რიგი ცარიელია. BFS წვეროებს მანძილის ფენებად შემოივლის: ${order.join(" → ")}. მწვანე წიბოები BFS-ხეა (უმოკლესი გზები წიბოთა რაოდენობით).`), 14);
  return R.frames;
}

/* ───────────── DFS ───────────── */

export const DFS_CODE = `def dfs(graph, u, seen, order):
    seen.add(u)
    order.append(u)
    for v in graph[u]:
        if v not in seen:
            dfs(graph, v, seen, order)`;

export function traceDFS(g: Graph, s: number): Frame<GraphState>[] {
  const R = new GRec();
  const adj = adjacency(g);
  const N = g.names;
  const seen = new Set<number>();
  const stack: number[] = [];
  const order: string[] = [];
  const st: GraphState = { roles: {}, edgeRoles: {}, list: { label: tr("call stack", "стек вызовов", "გამოძახებების სტეკი"), items: [] }, order, orderLabel: tr("visit order", "порядок обхода", "მონახულების რიგი") };
  const sync = () => {
    st.list!.items = [...stack].reverse().map((q) => `dfs(${N[q]})`);
    st.vars = [["u", stack.length ? N[stack[stack.length - 1]] : "—"], ["depth", String(stack.length)], ["seen", String(seen.size)], ["visited", String(order.length)]];
  };
  const visit = (u: number) => {
    seen.add(u);
    stack.push(u);
    sync();
    order.push(N[u]);
    st.roles[u] = "active";
    R.push(st, tr(`Enter dfs(${N[u]}): mark it and go as deep as possible before backtracking.`, `Входим в dfs(${N[u]}): отмечаем и идём как можно глубже.`, `შევდივართ dfs(${N[u]})-ში: ვნიშნავთ და რაც შეიძლება ღრმად მივდივართ.`), 3);
    for (const { v, e } of adj[u]) {
      if (!seen.has(v)) {
        st.edgeRoles[e] = "path";
        st.roles[u] = "frontier";
        R.push(st, tr(`${N[v]} is unvisited: go down the edge ${N[u]}–${N[v]}.`, `${N[v]} не посещена: спускаемся по ребру ${N[u]}–${N[v]}.`, `${N[v]} მოუნახულებელია: ჩავდივართ წიბოთი ${N[u]}–${N[v]}.`), 6);
        visit(v);
        st.roles[u] = "active";
        R.push(st, tr(`Back in dfs(${N[u]}): continue with its next neighbour.`, `Вернулись в dfs(${N[u]}): продолжаем со следующим соседом.`, `დავბრუნდით dfs(${N[u]})-ში: ვაგრძელებთ შემდეგი მეზობლით.`), 4);
      } else if (st.edgeRoles[e] !== "path") {
        st.edgeRoles[e] = "compare";
        R.push(st, tr(`${N[v]} already visited: skip.`, `${N[v]} уже посещена: пропускаем.`, `${N[v]} უკვე მონახულებულია: ვტოვებთ.`), 5);
        delete st.edgeRoles[e];
      }
    }
    st.roles[u] = "done";
    stack.pop();
    sync();
    R.push(st, tr(`dfs(${N[u]}) has no unvisited neighbours left: return (backtrack).`, `У dfs(${N[u]}) не осталось непосещённых соседей: возврат.`, `dfs(${N[u]})-ს მოუნახულებელი მეზობელი აღარ დარჩა: ვბრუნდებით.`), 6);
  };
  visit(s);
  R.push(st, tr(`Done. DFS order: ${order.join(" → ")}. The green edges form the DFS tree.`, `Готово. Порядок DFS: ${order.join(" → ")}. Зелёные рёбра — дерево DFS.`, `მზადაა. DFS რიგი: ${order.join(" → ")}. მწვანე წიბოები DFS-ხეა.`));
  return R.frames;
}

/* ───────────── Dijkstra ───────────── */

export const DIJKSTRA_CODE = `import heapq

def dijkstra(graph, src):
    dist = {u: float("inf") for u in graph}
    dist[src] = 0
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue                    # stale entry
        for v, w in graph[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist`;

/** Edge index on the shortest-path tree into v, used to draw the final path. */
function pathEdges(prev: (number | null)[], prevEdge: (number | null)[], t: number): number[] {
  const out: number[] = [];
  let x: number | null = t;
  while (x !== null && prevEdge[x] !== null) {
    out.push(prevEdge[x]!);
    x = prev[x];
  }
  return out;
}

export function traceDijkstra(g: Graph, s: number, target: number): Frame<GraphState>[] {
  const R = new GRec();
  const adj = adjacency(g);
  const N = g.names;
  const dist = N.map(() => INF);
  const prev: (number | null)[] = N.map(() => null);
  const prevEdge: (number | null)[] = N.map(() => null);
  const done = new Set<number>();
  dist[s] = 0;
  const pq: [number, number][] = [[0, s]];
  const st: GraphState = { roles: { [s]: "frontier" }, edgeRoles: {}, badge: dist.map(showNum), list: { label: tr("priority queue (dist, node)", "очередь с приоритетом (dist, вершина)", "პრიორიტეტული რიგი (dist, წვერო)"), items: [] } };
  const sync = () => {
    pq.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    st.list!.items = pq.map(([d, u]) => `(${d}, ${N[u]})`);
    st.badge = dist.map(showNum);
    st.table = {
      head: [tr("node", "вершина", "წვერო"), tr("dist", "dist", "dist"), tr("from", "откуда", "საიდან"), tr("final", "итог", "საბოლოო")],
      rows: N.map((n, i) => [n, showNum(dist[i]), prev[i] === null ? "—" : N[prev[i]!], done.has(i) ? "✓" : ""]),
    };
  };
  const look = (u: number, d: number, v?: number, w?: number) => {
    st.vars = [["u", N[u]], ["dist[u]", showNum(d)]];
    if (v !== undefined && w !== undefined) st.vars.push(["v", N[v]], ["w(u,v)", String(w)], ["dist[u]+w", showNum(d + w)], ["dist[v]", showNum(dist[v])]);
    st.vars.push(["pq", String(pq.length)], ["final", String(done.size)]);
    st.table!.hi = v === undefined ? [u] : [u, v];
  };
  sync();
  R.push(st, tr(`All distances start at ∞ except the source ${N[s]} = 0.`, `Все расстояния = ∞, кроме источника ${N[s]} = 0.`, `ყველა მანძილი ∞-ია, გარდა წყაროსი ${N[s]} = 0.`), 5);
  while (pq.length) {
    const [d, u] = pq.shift()!;
    sync();
    if (d > dist[u]) {
      R.push(st, tr(`Pop (${d}, ${N[u]}): stale, a shorter distance ${dist[u]} was already found. Skip.`, `Достаём (${d}, ${N[u]}): устаревшая запись, уже найдено ${dist[u]}. Пропускаем.`, `ვიღებთ (${d}, ${N[u]}): მოძველებულია, უკვე ნაპოვნია ${dist[u]}. ვტოვებთ.`), 10);
      continue;
    }
    done.add(u);
    st.roles[u] = "active";
    sync();
    look(u, d);
    R.push(st, tr(`Pop ${N[u]} with the smallest tentative distance ${d}. This distance is now final.`, `Достаём ${N[u]} с наименьшим расстоянием ${d}. Оно окончательное.`, `ვიღებთ ${N[u]}-ს უმცირესი მანძილით ${d}. ის უკვე საბოლოოა.`), 8);
    for (const { v, w, e } of adj[u]) {
      if (done.has(v)) continue;
      const before = st.edgeRoles[e];
      st.edgeRoles[e] = "compare";
      look(u, d, v, w);
      if (d + w < dist[v]) {
        const old = dist[v];
        dist[v] = d + w;
        if (prevEdge[v] !== null) delete st.edgeRoles[prevEdge[v]!];
        prev[v] = u;
        prevEdge[v] = e;
        pq.push([dist[v], v]);
        sync();
        st.roles[v] = "frontier";
        st.edgeRoles[e] = "pivot";
        look(u, d, v, w);
        st.vars!.splice(5, 1, ["dist[v]", `${showNum(old)} → ${dist[v]}`]);
        R.push(st, tr(`Relax ${N[u]}→${N[v]}: ${d} + ${w} = ${d + w} < ${showNum(old)}. Update dist[${N[v]}] = ${d + w}.`, `Релаксация ${N[u]}→${N[v]}: ${d} + ${w} = ${d + w} < ${showNum(old)}. dist[${N[v]}] = ${d + w}.`, `რელაქსაცია ${N[u]}→${N[v]}: ${d} + ${w} = ${d + w} < ${showNum(old)}. dist[${N[v]}] = ${d + w}.`), 13);
      } else {
        R.push(st, tr(`${N[u]}→${N[v]}: ${d} + ${w} = ${d + w} is not better than ${showNum(dist[v])}. No change.`, `${N[u]}→${N[v]}: ${d} + ${w} = ${d + w} не лучше ${showNum(dist[v])}. Без изменений.`, `${N[u]}→${N[v]}: ${d} + ${w} = ${d + w} არ სჯობს ${showNum(dist[v])}-ს. ცვლილება არ არის.`), 12);
        if (before) st.edgeRoles[e] = before;
        else delete st.edgeRoles[e];
      }
    }
    st.roles[u] = "done";
  }
  // Final path to the target.
  Object.keys(st.edgeRoles).forEach((k) => (st.edgeRoles[+k] = st.edgeRoles[+k] === "pivot" ? "muted" : st.edgeRoles[+k]));
  const path = pathEdges(prev, prevEdge, target);
  path.forEach((e) => (st.edgeRoles[e] = "path"));
  const nodes: number[] = [];
  for (let x: number | null = target; x !== null; x = prev[x]) nodes.unshift(x);
  nodes.forEach((x) => (st.roles[x] = "path"));
  st.total = dist[target];
  sync();
  st.table!.hi = nodes;
  st.vars = [["target", N[target]], ["dist", showNum(dist[target])], ["route", nodes.map((x) => N[x]).join("→")], ["final", String(done.size)]];
  R.push(
    st,
    dist[target] === INF
      ? tr(`${N[target]} cannot be reached from ${N[s]}.`, `${N[target]} недостижима из ${N[s]}.`, `${N[target]} მიუწვდომელია ${N[s]}-დან.`)
      : tr(`Shortest path ${N[s]} → ${N[target]}: ${nodes.map((x) => N[x]).join(" → ")}, length ${dist[target]}.`, `Кратчайший путь ${N[s]} → ${N[target]}: ${nodes.map((x) => N[x]).join(" → ")}, длина ${dist[target]}.`, `უმოკლესი გზა ${N[s]} → ${N[target]}: ${nodes.map((x) => N[x]).join(" → ")}, სიგრძე ${dist[target]}.`),
    15,
  );
  return R.frames;
}

/** Plain Dijkstra result, for tests and exercises. */
export function dijkstraDist(g: Graph, s: number): number[] {
  const adj = adjacency(g);
  const dist = g.names.map(() => INF);
  dist[s] = 0;
  const pq: [number, number][] = [[0, s]];
  while (pq.length) {
    pq.sort((a, b) => a[0] - b[0]);
    const [d, u] = pq.shift()!;
    if (d > dist[u]) continue;
    for (const { v, w } of adj[u]) if (d + w < dist[v]) pq.push([(dist[v] = d + w), v]);
  }
  return dist;
}

/* ───────────── Bellman–Ford ───────────── */

export const BELLMAN_CODE = `def bellman_ford(n, edges, src):
    dist = [float("inf")] * n
    dist[src] = 0
    for _ in range(n - 1):
        for u, v, w in edges:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    for u, v, w in edges:               # one more round
        if dist[u] + w < dist[v]:
            raise ValueError("negative cycle")
    return dist`;

export function traceBellman(g: Graph, s: number): Frame<GraphState>[] {
  const R = new GRec();
  const N = g.names;
  const n = N.length;
  const dist = N.map(() => INF);
  dist[s] = 0;
  const st: GraphState = { roles: { [s]: "active" }, edgeRoles: {}, badge: dist.map(showNum) };
  R.push(st, tr(`Bellman–Ford relaxes every edge, n − 1 = ${n - 1} times. It works with negative weights.`, `Беллман–Форд релаксирует все рёбра n − 1 = ${n - 1} раз. Работает с отрицательными весами.`, `ბელმან–ფორდი ყველა წიბოს n − 1 = ${n - 1}-ჯერ არელაქსებს. უარყოფით წონებთანაც მუშაობს.`), 3);
  const edgeList = g.directed ? g.edges.map((e, i) => ({ ...e, i })) : g.edges.flatMap((e, i) => [{ ...e, i }, { u: e.v, v: e.u, w: e.w, i }]);
  for (let round = 1; round <= n - 1; round++) {
    let changed = false;
    for (const { u, v, w, i } of edgeList) {
      if (dist[u] === INF) continue;
      if (dist[u] + w < dist[v]) {
        const old = dist[v];
        dist[v] = dist[u] + w;
        changed = true;
        st.badge = dist.map(showNum);
        st.edgeRoles = { [i]: "pivot" };
        st.roles = { [s]: "active", [v]: "swap" };
        R.push(st, tr(`Round ${round}: ${N[u]}→${N[v]} (${w}): ${dist[u]} + ${w} < ${showNum(old)}, so dist[${N[v]}] = ${dist[v]}.`, `Раунд ${round}: ${N[u]}→${N[v]} (${w}): ${dist[u]} + ${w} < ${showNum(old)}, dist[${N[v]}] = ${dist[v]}.`, `რაუნდი ${round}: ${N[u]}→${N[v]} (${w}): ${dist[u]} + ${w} < ${showNum(old)}, dist[${N[v]}] = ${dist[v]}.`), 7);
      }
    }
    st.edgeRoles = {};
    st.roles = { [s]: "active" };
    R.push(st, changed ? tr(`End of round ${round}.`, `Конец раунда ${round}.`, `რაუნდი ${round} დასრულდა.`) : tr(`Round ${round} changed nothing: the distances are final (real code may stop here early).`, `Раунд ${round} ничего не изменил: расстояния окончательные (можно остановиться раньше).`, `რაუნდმა ${round} არაფერი შეცვალა: მანძილები საბოლოოა (კოდი აქ შეიძლება ადრე გაჩერდეს).`), 4);
    if (!changed) break;
  }
  const bad = edgeList.find(({ u, v, w }) => dist[u] !== INF && dist[u] + w < dist[v]);
  if (bad) {
    st.edgeRoles = { [bad.i]: "swap" };
    R.push(st, tr(`An edge can still be relaxed after n − 1 rounds: there is a negative cycle, shortest paths are undefined.`, `После n − 1 раундов ребро всё ещё улучшает путь: есть отрицательный цикл, кратчайшие пути не определены.`, `n − 1 რაუნდის შემდეგ წიბო ისევ აუმჯობესებს გზას: არის უარყოფითი ციკლი, უმოკლესი გზები განუსაზღვრელია.`), 10);
  } else {
    st.roles = Object.fromEntries(N.map((_, k) => [k, "done" as Role]));
    R.push(st, tr(`Final check passes: no negative cycle. Distances from ${N[s]}: ${N.map((x, k) => `${x}=${showNum(dist[k])}`).join(", ")}.`, `Проверка пройдена: отрицательного цикла нет. Расстояния от ${N[s]}: ${N.map((x, k) => `${x}=${showNum(dist[k])}`).join(", ")}.`, `შემოწმება გავიდა: უარყოფითი ციკლი არ არის. მანძილები ${N[s]}-დან: ${N.map((x, k) => `${x}=${showNum(dist[k])}`).join(", ")}.`), 11);
  }
  return R.frames;
}

/* ───────────── Floyd–Warshall ───────────── */

export const FLOYD_CODE = `def floyd_warshall(n, w):          # w[i][j]: edge weight or inf
    d = [row[:] for row in w]
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if d[i][k] + d[k][j] < d[i][j]:
                    d[i][j] = d[i][k] + d[k][j]
    return d`;

export function traceFloyd(g: Graph): Frame<GraphState>[] {
  const R = new GRec();
  const N = g.names;
  const n = N.length;
  const d = N.map((_, i) => N.map((__, j) => (i === j ? 0 : INF)));
  g.edges.forEach(({ u, v, w }) => {
    d[u][v] = Math.min(d[u][v], w);
    if (!g.directed) d[v][u] = Math.min(d[v][u], w);
  });
  const st: GraphState = { roles: {}, edgeRoles: {}, matrix: d, matrixRoles: {} };
  R.push(st, tr(`Start with direct edge weights (∞ where there is no edge). Then allow each node k in turn as a stop-over.`, `Начинаем с весов прямых рёбер (∞, если ребра нет). Затем по очереди разрешаем каждую вершину k как промежуточную.`, `ვიწყებთ პირდაპირი წიბოების წონებით (∞, თუ წიბო არ არის). შემდეგ რიგრიგობით ყოველ k წვეროს ვუშვებთ შუალედურად.`), 2);
  for (let k = 0; k < n; k++) {
    st.roles = { [k]: "pivot" };
    st.matrixRoles = Object.fromEntries(N.flatMap((_, x) => [[`${k},${x}`, "pivot" as Role], [`${x},${k}`, "pivot" as Role]]));
    R.push(st, tr(`k = ${N[k]}: can a path i → ${N[k]} → j beat the best i → j so far? Row and column ${N[k]} are used.`, `k = ${N[k]}: может ли путь i → ${N[k]} → j быть лучше текущего i → j? Используются строка и столбец ${N[k]}.`, `k = ${N[k]}: შეუძლია გზას i → ${N[k]} → j აჯობოს მიმდინარე i → j-ს? გამოიყენება ${N[k]}-ის სტრიქონი და სვეტი.`), 3);
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        if (d[i][k] + d[k][j] < d[i][j]) {
          const old = d[i][j];
          d[i][j] = d[i][k] + d[k][j];
          st.matrixRoles = { [`${i},${k}`]: "compare", [`${k},${j}`]: "compare", [`${i},${j}`]: "swap" };
          R.push(st, tr(`${N[i]}→${N[k]}→${N[j]} = ${d[i][k]} + ${d[k][j]} = ${d[i][j]} < ${showNum(old)}: update.`, `${N[i]}→${N[k]}→${N[j]} = ${d[i][k]} + ${d[k][j]} = ${d[i][j]} < ${showNum(old)}: обновляем.`, `${N[i]}→${N[k]}→${N[j]} = ${d[i][k]} + ${d[k][j]} = ${d[i][j]} < ${showNum(old)}: ვანახლებთ.`), 7);
        }
      }
  }
  st.roles = {};
  st.matrixRoles = {};
  R.push(st, tr(`Done: the matrix holds the shortest distance between every pair. Three nested loops: O(n³) time, O(n²) memory.`, `Готово: в матрице кратчайшие расстояния между всеми парами. Три вложенных цикла: O(n³) по времени, O(n²) памяти.`, `მზადაა: მატრიცაში ყველა წყვილს შორის უმოკლესი მანძილებია. სამი ჩადგმული ციკლი: O(n³) დრო, O(n²) მეხსიერება.`), 8);
  return R.frames;
}

/* ───────────── Kruskal ───────────── */

export const KRUSKAL_CODE = `def kruskal(n, edges):
    parent = list(range(n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    mst = []
    for w, u, v in sorted(edges):
        ru, rv = find(u), find(v)
        if ru != rv:
            parent[ru] = rv
            mst.append((u, v, w))
    return mst`;

export function traceKruskal(g: Graph): Frame<GraphState>[] {
  const R = new GRec();
  const N = g.names;
  const parent = N.map((_, i) => i);
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  const sorted = g.edges.map((e, i) => ({ ...e, i })).sort((a, b) => a.w - b.w || a.i - b.i);
  let total = 0;
  const st: GraphState = { roles: {}, edgeRoles: {}, list: { label: tr("edges by weight", "рёбра по весу", "წიბოები წონით"), items: sorted.map((e) => `${N[e.u]}${N[e.v]} ${e.w}`) }, badge: N.map((_, k) => N[find(k)]) };
  R.push(st, tr(`Kruskal: sort edges by weight, then take each edge unless it would close a cycle. Badges show each node's component.`, `Краскал: сортируем рёбра по весу и берём каждое, если оно не замыкает цикл. Подписи — компонента каждой вершины.`, `კრასკალი: წიბოებს წონით ვალაგებთ და ვიღებთ თითოეულს, თუ ციკლს არ კრავს. წარწერა — წვეროს კომპონენტი.`), 9);
  let taken = 0;
  for (const e of sorted) {
    st.list!.items = st.list!.items.slice(1);
    const ru = find(e.u);
    const rv = find(e.v);
    st.edgeRoles[e.i] = "compare";
    if (ru !== rv) {
      parent[ru] = rv;
      total += e.w;
      taken++;
      st.edgeRoles[e.i] = "path";
      st.badge = N.map((_, k) => N[find(k)]);
      st.roles = { [e.u]: "active", [e.v]: "active" };
      st.total = total;
      R.push(st, tr(`${N[e.u]}–${N[e.v]} (${e.w}) joins two different components: take it. Total ${total}.`, `${N[e.u]}–${N[e.v]} (${e.w}) соединяет разные компоненты: берём. Сумма ${total}.`, `${N[e.u]}–${N[e.v]} (${e.w}) სხვადასხვა კომპონენტს აერთებს: ვიღებთ. ჯამი ${total}.`), 13);
    } else {
      st.edgeRoles[e.i] = "swap";
      R.push(st, tr(`${N[e.u]}–${N[e.v]} (${e.w}): both ends are already connected, it would form a cycle. Skip.`, `${N[e.u]}–${N[e.v]} (${e.w}): концы уже связаны, получится цикл. Пропускаем.`, `${N[e.u]}–${N[e.v]} (${e.w}): ბოლოები უკვე დაკავშირებულია, ციკლი გამოვა. ვტოვებთ.`), 11);
      st.edgeRoles[e.i] = "muted";
    }
    if (taken === N.length - 1) break;
  }
  st.roles = Object.fromEntries(N.map((_, k) => [k, "done" as Role]));
  R.push(st, tr(`Minimum spanning tree: ${taken} edges, total weight ${total}. Sorting dominates: O(E log E).`, `Минимальное остовное дерево: ${taken} рёбер, общий вес ${total}. Главное — сортировка: O(E log E).`, `მინიმალური დამფარავი ხე: ${taken} წიბო, ჯამური წონა ${total}. მთავარი სორტირებაა: O(E log E).`), 14);
  return R.frames;
}

/* ───────────── Prim ───────────── */

export const PRIM_CODE = `import heapq

def prim(graph, start):
    seen = {start}
    pq = [(w, start, v) for v, w in graph[start]]
    heapq.heapify(pq)
    mst = []
    while pq:
        w, u, v = heapq.heappop(pq)
        if v in seen:
            continue
        seen.add(v)
        mst.append((u, v, w))
        for x, wx in graph[v]:
            if x not in seen:
                heapq.heappush(pq, (wx, v, x))
    return mst`;

export function tracePrim(g: Graph, s: number): Frame<GraphState>[] {
  const R = new GRec();
  const adj = adjacency(g);
  const N = g.names;
  const seen = new Set([s]);
  const pq: { w: number; u: number; v: number; e: number }[] = adj[s].map(({ v, w, e }) => ({ w, u: s, v, e }));
  let total = 0;
  const st: GraphState = { roles: { [s]: "done" }, edgeRoles: {}, list: { label: tr("priority queue (w, edge)", "очередь (вес, ребро)", "რიგი (წონა, წიბო)"), items: [] } };
  const sync = () => {
    pq.sort((a, b) => a.w - b.w || a.e - b.e);
    st.list!.items = pq.map((x) => `(${x.w}, ${N[x.u]}${N[x.v]})`);
  };
  pq.forEach((x) => (st.edgeRoles[x.e] = "frontier"));
  sync();
  R.push(st, tr(`Prim grows one tree from ${N[s]}. The queue holds edges leaving the tree.`, `Прим растит одно дерево от ${N[s]}. В очереди — рёбра, выходящие из дерева.`, `პრიმი ერთ ხეს ზრდის ${N[s]}-დან. რიგში ხიდან გამავალი წიბოებია.`), 5);
  while (pq.length) {
    const x = pq.shift()!;
    sync();
    if (seen.has(x.v)) {
      if (st.edgeRoles[x.e] !== "path") st.edgeRoles[x.e] = "muted";
      R.push(st, tr(`(${x.w}, ${N[x.u]}${N[x.v]}): ${N[x.v]} is already in the tree. Skip.`, `(${x.w}, ${N[x.u]}${N[x.v]}): ${N[x.v]} уже в дереве. Пропускаем.`, `(${x.w}, ${N[x.u]}${N[x.v]}): ${N[x.v]} უკვე ხეშია. ვტოვებთ.`), 11);
      continue;
    }
    seen.add(x.v);
    total += x.w;
    st.edgeRoles[x.e] = "path";
    st.roles[x.v] = "done";
    st.total = total;
    for (const { v, w, e } of adj[x.v])
      if (!seen.has(v)) {
        pq.push({ w, u: x.v, v, e });
        if (st.edgeRoles[e] !== "path") st.edgeRoles[e] = "frontier";
      }
    sync();
    R.push(st, tr(`Cheapest edge out of the tree: ${N[x.u]}–${N[x.v]} (${x.w}). Add ${N[x.v]}; total ${total}.`, `Самое дешёвое ребро из дерева: ${N[x.u]}–${N[x.v]} (${x.w}). Добавляем ${N[x.v]}; сумма ${total}.`, `ხიდან ყველაზე იაფი წიბო: ${N[x.u]}–${N[x.v]} (${x.w}). ვამატებთ ${N[x.v]}-ს; ჯამი ${total}.`), 13);
  }
  Object.keys(st.edgeRoles).forEach((k) => st.edgeRoles[+k] !== "path" && delete st.edgeRoles[+k]);
  R.push(st, tr(`Spanning tree complete, total weight ${total} — the same total Kruskal finds.`, `Остовное дерево готово, общий вес ${total} — тот же, что у Краскала.`, `დამფარავი ხე მზადაა, ჯამური წონა ${total} — იგივე, რასაც კრასკალი პოულობს.`), 17);
  return R.frames;
}

/* ───────────── Topological sort (Kahn) ───────────── */

export const TOPO_CODE = `from collections import deque

def topo_sort(graph):
    indeg = {u: 0 for u in graph}
    for u in graph:
        for v in graph[u]:
            indeg[v] += 1
    queue = deque(u for u in graph if indeg[u] == 0)
    order = []
    while queue:
        u = queue.popleft()
        order.append(u)
        for v in graph[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                queue.append(v)
    return order if len(order) == len(graph) else None`;

export function traceTopo(g: Graph): Frame<GraphState>[] {
  const R = new GRec();
  const adj = adjacency(g);
  const N = g.names;
  const indeg = N.map(() => 0);
  g.edges.forEach(({ v }) => indeg[v]++);
  const queue = N.map((_, i) => i).filter((i) => indeg[i] === 0);
  const order: string[] = [];
  const st: GraphState = { roles: Object.fromEntries(queue.map((q) => [q, "frontier" as Role])), edgeRoles: {}, badge: indeg.map((d) => `in ${d}`), list: { label: tr("queue (in-degree 0)", "очередь (входящих 0)", "რიგი (შემავალი 0)"), items: queue.map((q) => N[q]) }, order, orderLabel: tr("topological order", "топологический порядок", "ტოპოლოგიური რიგი") };
  R.push(st, tr(`Count incoming edges (in-degree) for each node. Nodes with none can go first.`, `Считаем входящие рёбра (полустепень захода). Вершины без них могут идти первыми.`, `ვითვლით შემავალ წიბოებს. ვისაც არ აქვს, შეიძლება პირველი იყოს.`), 8);
  while (queue.length) {
    const u = queue.shift()!;
    order.push(N[u]);
    st.roles[u] = "done";
    st.list!.items = queue.map((q) => N[q]);
    R.push(st, tr(`Output ${N[u]}: nothing it depends on is left.`, `Выводим ${N[u]}: всё, от чего она зависит, уже выведено.`, `გამოგვაქვს ${N[u]}: ყველაფერი, რაზეც დამოკიდებულია, უკვე გამოტანილია.`), 12);
    for (const { v, e } of adj[u]) {
      indeg[v]--;
      st.badge = indeg.map((d) => `in ${d}`);
      st.edgeRoles[e] = "muted";
      if (indeg[v] === 0) {
        queue.push(v);
        st.roles[v] = "frontier";
        st.list!.items = queue.map((q) => N[q]);
        R.push(st, tr(`Remove ${N[u]}→${N[v]}: ${N[v]} now has in-degree 0, it joins the queue.`, `Убираем ${N[u]}→${N[v]}: у ${N[v]} больше нет входящих, в очередь.`, `ვშლით ${N[u]}→${N[v]}-ს: ${N[v]}-ს შემავალი აღარ აქვს, რიგში დგება.`), 16);
      } else {
        R.push(st, tr(`Remove ${N[u]}→${N[v]}: ${N[v]} still waits for ${indeg[v]} more.`, `Убираем ${N[u]}→${N[v]}: ${N[v]} ждёт ещё ${indeg[v]}.`, `ვშლით ${N[u]}→${N[v]}-ს: ${N[v]} კიდევ ${indeg[v]}-ს ელოდება.`), 14);
      }
    }
  }
  if (order.length < N.length) {
    N.forEach((_, k) => indeg[k] > 0 && (st.roles[k] = "swap"));
    R.push(st, tr(`Only ${order.length} of ${N.length} nodes came out: the rest wait on each other in a cycle, so no topological order exists.`, `Вышло только ${order.length} из ${N.length} вершин: остальные ждут друг друга по циклу, топологического порядка нет.`, `გამოვიდა მხოლოდ ${order.length} ${N.length}-დან: დანარჩენები ციკლში ერთმანეთს ელოდებიან, ტოპოლოგიური რიგი არ არსებობს.`), 17);
  } else {
    R.push(st, tr(`Order: ${order.join(" → ")}. Every edge points forward in this order. O(V + E).`, `Порядок: ${order.join(" → ")}. Каждое ребро направлено вперёд. O(V + E).`, `რიგი: ${order.join(" → ")}. ყოველი წიბო წინ არის მიმართული. O(V + E).`), 17);
  }
  return R.frames;
}

/* ───────────── Cycle detection (directed, three colours) ───────────── */

export const CYCLE_CODE = `def has_cycle(graph):
    color = {u: "white" for u in graph}
    def visit(u):
        color[u] = "grey"               # on the current path
        for v in graph[u]:
            if color[v] == "grey":
                return True             # back edge: cycle
            if color[v] == "white" and visit(v):
                return True
        color[u] = "black"              # finished
        return False
    return any(color[u] == "white" and visit(u) for u in graph)`;

export function traceCycle(g: Graph): Frame<GraphState>[] {
  const R = new GRec();
  const adj = adjacency(g);
  const N = g.names;
  const color = N.map(() => "white");
  const stack: number[] = [];
  const st: GraphState = { roles: {}, edgeRoles: {}, badge: [...color], list: { label: tr("current path", "текущий путь", "მიმდინარე გზა"), items: [] } };
  const sync = () => {
    st.badge = [...color];
    st.list!.items = stack.map((x) => N[x]);
  };
  R.push(st, tr(`White = not visited, grey = on the current DFS path, black = finished. An edge into a grey node closes a cycle.`, `Белый — не посещена, серый — на текущем пути DFS, чёрный — завершена. Ребро в серую вершину замыкает цикл.`, `თეთრი — მოუნახულებელი, ნაცრისფერი — მიმდინარე DFS გზაზე, შავი — დასრულებული. წიბო ნაცრისფერ წვეროში ციკლს კრავს.`), 2);
  const visit = (u: number): boolean => {
    color[u] = "grey";
    stack.push(u);
    st.roles[u] = "frontier";
    sync();
    R.push(st, tr(`Visit ${N[u]}: colour it grey.`, `Заходим в ${N[u]}: красим в серый.`, `შევდივართ ${N[u]}-ში: ნაცრისფრად ვღებავთ.`), 4);
    for (const { v, e } of adj[u]) {
      if (color[v] === "grey") {
        st.edgeRoles[e] = "swap";
        const from = stack.indexOf(v);
        stack.slice(from).forEach((x) => (st.roles[x] = "swap"));
        R.push(st, tr(`${N[u]}→${N[v]} points to grey ${N[v]}, which is still on the path: cycle ${stack.slice(from).map((x) => N[x]).join(" → ")} → ${N[v]}.`, `${N[u]}→${N[v]} ведёт в серую ${N[v]}, она ещё на пути: цикл ${stack.slice(from).map((x) => N[x]).join(" → ")} → ${N[v]}.`, `${N[u]}→${N[v]} ნაცრისფერ ${N[v]}-ში შედის, რომელიც ჯერ გზაზეა: ციკლი ${stack.slice(from).map((x) => N[x]).join(" → ")} → ${N[v]}.`), 7);
        return true;
      }
      if (color[v] === "white") {
        st.edgeRoles[e] = "path";
        if (visit(v)) return true;
      }
    }
    color[u] = "black";
    stack.pop();
    st.roles[u] = "done";
    sync();
    R.push(st, tr(`${N[u]} is finished: black.`, `${N[u]} завершена: чёрная.`, `${N[u]} დასრულდა: შავი.`), 10);
    return false;
  };
  for (let u = 0; u < N.length; u++) {
    if (color[u] === "white" && visit(u)) return R.frames;
  }
  R.push(st, tr(`Every node is black and no back edge was found: the graph has no cycle.`, `Все вершины чёрные, обратных рёбер нет: цикла нет.`, `ყველა წვერო შავია, უკუწიბო არ მოიძებნა: ციკლი არ არის.`), 12);
  return R.frames;
}

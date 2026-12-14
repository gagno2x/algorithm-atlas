import type { SimulationLinkDatum, SimulationNodeDatum } from "d3";
import { AREAS, TOPICS } from "../learn/content";
import type { AreaId, L, Level, Topic } from "../learn/types";

/**
 * The knowledge graph on the home page: every lesson is a note, every prerequisite is a link.
 * Areas (and the algorithm sub-groups) are hubs, so the lessons gather around them the way
 * notes gather around a tag in a vault. The force layout runs in the plane; depth comes from
 * the cluster each note belongs to, so every field of study floats at its own distance.
 */
export type NodeKind = "area" | "group" | "topic";

export interface GNode extends SimulationNodeDatum {
  i: number;
  id: string;
  kind: NodeKind;
  area: AreaId;
  label: L;
  /** The sub-group a lesson sits in (algorithms only), for the breadcrumb and tags. */
  group?: L;
  accent: string;
  topic?: Topic;
  /** Radius in world units; grows with the number of links. */
  r: number;
  deg: number;
  /** Lessons this one relies on, and lessons that rely on it. */
  incoming: number;
  outgoing: number;
  levels: Level[];
  /** Indices of directly linked nodes. */
  nb: Set<number>;
  /** Depth of the note in 3D: its cluster's plane plus a little scatter. */
  z: number;
  /** Order of appearance in the opening animation (hubs first, then by prerequisite depth). */
  order: number;
  /** Eased emphasis, visibility and hover growth, updated every frame. */
  hl: number;
  vis: number;
  grow: number;
  /** Share of the lesson's exercises solved (topics only). */
  ratio: number;
}

export interface GLink extends SimulationLinkDatum<GNode> {
  /** For a prerequisite link the source is the prerequisite: particles flow toward what it unlocks. */
  source: GNode;
  target: GNode;
  kind: "hub" | "prereq";
}

export interface GraphData {
  nodes: GNode[];
  links: GLink[];
  byId: Map<string, GNode>;
}

/** A stable pseudo-random number in [0, 1) for a string. */
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 10007) / 10007;
}

export function buildGraph(): GraphData {
  const nodes: GNode[] = [];
  const byId = new Map<string, GNode>();
  const areaZ = new Map(AREAS.map((a, i) => [a.id, Math.sin((i / AREAS.length) * Math.PI * 2 + 0.6) * 150]));
  const add = (n: Pick<GNode, "id" | "kind" | "area" | "label" | "accent" | "group" | "topic">) => {
    const jitter = n.kind === "area" ? 0 : n.kind === "group" ? 50 : 110;
    const node: GNode = {
      ...n,
      i: nodes.length,
      r: 2,
      deg: 0,
      incoming: 0,
      outgoing: 0,
      levels: n.topic ? [...new Set(n.topic.exercises.map((e) => e.level))] : [],
      nb: new Set(),
      z: areaZ.get(n.area)! + (hash(n.id) - 0.5) * jitter,
      order: 0,
      hl: 1,
      vis: 1,
      grow: 0,
      ratio: 0,
    };
    byId.set(n.id, node);
    nodes.push(node);
  };

  const groupTitle = new Map<string, L>();
  for (const a of AREAS) {
    add({ id: `area:${a.id}`, kind: "area", area: a.id, label: a.title, accent: a.accent });
    for (const g of a.groups ?? []) {
      groupTitle.set(`${a.id}:${g.id}`, g.title);
      add({ id: `group:${a.id}:${g.id}`, kind: "group", area: a.id, label: g.title, accent: a.accent, group: g.title });
    }
  }
  const accentOf = Object.fromEntries(AREAS.map((a) => [a.id, a.accent]));
  for (const t of TOPICS) {
    add({
      id: t.id,
      kind: "topic",
      area: t.area,
      label: t.title,
      accent: accentOf[t.area],
      topic: t,
      group: t.group ? groupTitle.get(`${t.area}:${t.group}`) : undefined,
    });
  }

  const links: GLink[] = [];
  const seen = new Set<string>();
  const link = (a: string, b: string, kind: GLink["kind"]) => {
    const s = byId.get(a);
    const t = byId.get(b);
    if (!s || !t || s === t) return;
    const key = s.i < t.i ? `${s.i}-${t.i}` : `${t.i}-${s.i}`;
    if (seen.has(key)) return;
    seen.add(key);
    links.push({ source: s, target: t, kind });
    s.nb.add(t.i);
    t.nb.add(s.i);
    s.deg++;
    t.deg++;
    if (kind === "prereq") {
      s.outgoing++;
      t.incoming++;
    }
  };

  for (const a of AREAS) for (const g of a.groups ?? []) link(`area:${a.id}`, `group:${a.id}:${g.id}`, "hub");
  for (const t of TOPICS) {
    link(t.group ? `group:${t.area}:${t.group}` : `area:${t.area}`, t.id, "hub");
    for (const p of t.prereqs) link(p, t.id, "prereq");
  }
  // The areas follow the order they are learned in: a faint spine through the graph.
  for (let i = 1; i < AREAS.length; i++) link(`area:${AREAS[i - 1].id}`, `area:${AREAS[i].id}`, "hub");

  // Prerequisite depth: a lesson appears after everything it builds on.
  const depth = new Map<string, number>();
  const depthOf = (t: Topic, guard = 0): number => {
    if (depth.has(t.id)) return depth.get(t.id)!;
    let d = 0;
    if (guard < 40) for (const p of t.prereqs) {
      const pt = byId.get(p)?.topic;
      if (pt) d = Math.max(d, depthOf(pt, guard + 1) + 1);
    }
    depth.set(t.id, d);
    return d;
  };
  for (const n of nodes) {
    if (n.kind === "topic") {
      n.r = 2.8 + Math.sqrt(n.deg) * 0.95;
      n.order = 2 + depthOf(n.topic!) + hash(n.id) * 0.8;
    } else if (n.kind === "group") {
      n.r = 4.4 + Math.sqrt(n.deg) * 0.6;
      n.order = 1;
    } else {
      n.r = 8 + Math.sqrt(n.deg) * 0.7;
      n.order = 0;
    }
  }
  return { nodes, links, byId };
}

/** Shortest chain of links between two notes (breadth-first, links in either direction). */
export function shortestPath(nodes: GNode[], from: GNode, to: GNode): GNode[] | null {
  const prev = new Map<number, number>([[from.i, -1]]);
  const queue = [from.i];
  while (queue.length) {
    const i = queue.shift()!;
    if (i === to.i) break;
    for (const j of nodes[i].nb) {
      if (!prev.has(j)) {
        prev.set(j, i);
        queue.push(j);
      }
    }
  }
  if (!prev.has(to.i)) return null;
  const path: GNode[] = [];
  for (let i = to.i; i !== -1; i = prev.get(i)!) path.unshift(nodes[i]);
  return path;
}

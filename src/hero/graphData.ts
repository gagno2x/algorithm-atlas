import type { SimulationLinkDatum, SimulationNodeDatum } from "d3";
import { AREAS, TOPICS } from "../learn/content";
import type { AreaId, L, Topic } from "../learn/types";

/**
 * The knowledge graph on the home page: every lesson is a note, every prerequisite is a link.
 * Areas (and the algorithm sub-groups) are hubs, so the lessons gather around them the way
 * notes gather around a tag in a vault.
 */
export type NodeKind = "area" | "group" | "topic";

export interface GNode extends SimulationNodeDatum {
  id: string;
  kind: NodeKind;
  area: AreaId;
  label: L;
  accent: string;
  topic?: Topic;
  /** Radius in world units; grows with the number of links, as in a vault graph. */
  r: number;
  deg: number;
  /** Indices of directly linked nodes. */
  nb: Set<number>;
  /** Animated emphasis 0..1 and visibility 0..1, eased toward their targets every frame. */
  hl: number;
  vis: number;
  /** Share of the lesson's exercises solved (topics only). */
  ratio: number;
}

export interface GLink extends SimulationLinkDatum<GNode> {
  source: GNode;
  target: GNode;
  kind: "hub" | "prereq";
}

export interface GraphData {
  nodes: GNode[];
  links: GLink[];
}

export function buildGraph(): GraphData {
  const nodes: GNode[] = [];
  const index = new Map<string, number>();
  const add = (n: Omit<GNode, "deg" | "nb" | "hl" | "vis" | "ratio">) => {
    index.set(n.id, nodes.length);
    nodes.push({ ...n, deg: 0, nb: new Set(), hl: 1, vis: 1, ratio: 0 });
  };

  for (const a of AREAS) {
    add({ id: `area:${a.id}`, kind: "area", area: a.id, label: a.title, accent: a.accent, r: 7 });
    for (const g of a.groups ?? []) {
      add({ id: `group:${a.id}:${g.id}`, kind: "group", area: a.id, label: g.title, accent: a.accent, r: 4 });
    }
  }
  const accentOf = Object.fromEntries(AREAS.map((a) => [a.id, a.accent]));
  for (const t of TOPICS) {
    add({ id: t.id, kind: "topic", area: t.area, label: t.title, accent: accentOf[t.area], topic: t, r: 2.2 });
  }

  const links: GLink[] = [];
  const seen = new Set<string>();
  const link = (a: string, b: string, kind: GLink["kind"]) => {
    const i = index.get(a);
    const j = index.get(b);
    if (i === undefined || j === undefined || i === j) return;
    const key = i < j ? `${i}-${j}` : `${j}-${i}`;
    if (seen.has(key)) return;
    seen.add(key);
    links.push({ source: nodes[i], target: nodes[j], kind });
    nodes[i].nb.add(j);
    nodes[j].nb.add(i);
    nodes[i].deg++;
    nodes[j].deg++;
  };

  for (const a of AREAS) for (const g of a.groups ?? []) link(`area:${a.id}`, `group:${a.id}:${g.id}`, "hub");
  for (const t of TOPICS) {
    link(t.group ? `group:${t.area}:${t.group}` : `area:${t.area}`, t.id, "hub");
    for (const p of t.prereqs) link(p, t.id, "prereq");
  }
  // The areas themselves follow the order they are learned in: a faint spine through the vault.
  for (let i = 1; i < AREAS.length; i++) link(`area:${AREAS[i - 1].id}`, `area:${AREAS[i].id}`, "hub");

  for (const n of nodes) {
    if (n.kind === "topic") n.r = 2.2 + Math.sqrt(n.deg) * 0.75;
    else if (n.kind === "group") n.r = 3.6 + Math.sqrt(n.deg) * 0.5;
    else n.r = 6 + Math.sqrt(n.deg) * 0.6;
  }
  return { nodes, links };
}

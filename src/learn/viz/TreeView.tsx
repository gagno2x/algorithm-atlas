import { motion } from "motion/react";
import { SPRING } from "../../motion/tokens";
import { ROLE_COLOR, type Role } from "./core";

/** A tree node for drawing. `children` may contain null to keep left/right positions in binary trees. */
export interface TNode {
  id: string;
  label: string;
  sub?: string;
  children?: (TNode | null)[];
  /** Edge label from the parent (Huffman 0/1, trie letters). */
  edge?: string;
}

const GAP_X = 52;
const GAP_Y = 64;

interface Placed {
  n: TNode;
  x: number;
  y: number;
  parent?: Placed;
  edge?: string;
}

/** Width in slots: a missing child in a binary tree still takes half a slot so left stays left. */
function width(n: TNode | null): number {
  if (!n) return 0.5;
  const kids = n.children ?? [];
  if (kids.length === 0 || kids.every((k) => !k)) return 1;
  return Math.max(1, kids.reduce((s, k) => s + width(k), 0));
}

function place(n: TNode, left: number, depth: number, out: Placed[], parent?: Placed, edgeLabel?: string) {
  const w = width(n);
  const me: Placed = { n, x: (left + w / 2) * GAP_X, y: 28 + depth * GAP_Y, parent, edge: edgeLabel ?? n.edge };
  out.push(me);
  let l = left;
  const kids = n.children ?? [];
  const binary = kids.length === 2;
  kids.forEach((k, i) => {
    const kw = width(k);
    if (k) place(k, l, depth + 1, out, me, k.edge ?? (binary && n.children!.every(Boolean) ? String(i) : undefined));
    l += kw;
  });
}

/** Draws one or more trees side by side (a Huffman forest, a BST, a trie). */
export function TreeView({ roots, roles = {}, edgeLabels = false, label }: { roots: (TNode | null)[]; roles?: Record<string, Role>; edgeLabels?: boolean; label: string }) {
  const placed: Placed[] = [];
  let left = 0;
  roots.forEach((r) => {
    if (!r) return;
    place(r, left, 0, placed);
    left += width(r) + 0.4;
  });
  if (placed.length === 0) return <p className="t-small p-6 text-mist">∅</p>;
  const W = Math.max(...placed.map((p) => p.x)) + GAP_X;
  const H = Math.max(...placed.map((p) => p.y)) + 46;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="mx-auto block">
      {placed.map(
        (p) =>
          p.parent && (
            <g key={`e-${p.n.id}`}>
              <motion.line initial={false} animate={{ x1: p.parent.x, y1: p.parent.y, x2: p.x, y2: p.y }} transition={SPRING} stroke="rgb(238 243 255 / .22)" strokeWidth={1.6} />
              {edgeLabels && p.edge && (
                <text x={(p.parent.x + p.x) / 2 + (p.x < p.parent.x ? -9 : 9)} y={(p.parent.y + p.y) / 2} textAnchor="middle" fontSize={11} className="t-data" fill="#C3A6FF">
                  {p.edge}
                </text>
              )}
            </g>
          ),
      )}
      {placed.map((p) => {
        const role = roles[p.n.id];
        const color = role ? ROLE_COLOR[role] : "rgb(238 243 255 / .5)";
        const leaf = !p.n.children || p.n.children.every((k) => !k);
        return (
          <motion.g key={p.n.id} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1, x: p.x, y: p.y }} transition={SPRING}>
            <circle r={18} fill={leaf ? "#1a2347" : "#121a36"} stroke={color} strokeWidth={role ? 3 : 1.6} />
            <text y={5} textAnchor="middle" fontSize={13} fontWeight={700} fill="#EEF3FF">
              {p.n.label}
            </text>
            {p.n.sub && (
              <text y={33} textAnchor="middle" fontSize={10.5} className="t-data" fill="#A7B3D1">
                {p.n.sub}
              </text>
            )}
          </motion.g>
        );
      })}
    </svg>
  );
}

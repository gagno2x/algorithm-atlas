import type { Market } from "../../algorithms/galeShapley";

export interface Pt {
  x: number;
  y: number;
}
export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface SchoolLayout {
  students: Record<string, Rect>;
  schools: Record<string, Rect>;
  slots: Record<string, Pt[]>;
  slotR: number;
  /** Left edge of the school name inside a block. */
  nameX: number;
  narrow: boolean;
}

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/**
 * Two columns in real pixels: student pills on the left, school blocks on the right.
 * School heights follow their seat count; seat slots run down each block's left edge,
 * so every ribbon lands on its own point and the picture stays legible.
 */
export function schoolLayout(m: Market, w: number, h: number, insetRight: number): SchoolLayout {
  const narrow = w < 560;
  const n = m.students.length;
  // Wide enough for the longest Georgian name next to its seat dot on a 360px phone.
  const sw = clamp(w * 0.33, 112, 172);
  const avail = Math.max(260, w - insetRight);
  const cw = clamp(avail * 0.38, 136, 240);

  const gap = narrow ? 4 : 7;
  const ph = clamp((h - gap * (n - 1)) / n, 30, 42);
  const sTotal = n * ph + (n - 1) * gap;
  const sy0 = Math.max(0, (h - sTotal) / 2);
  const students: Record<string, Rect> = {};
  m.students.forEach((s, i) => (students[s] = { x: 0, y: sy0 + i * (ph + gap), w: sw, h: ph }));

  const k = m.schools.length;
  const bg = narrow ? 8 : 12;
  const pad = 10;
  const seats = m.schools.reduce((a, s) => a + s.seats, 0);
  const slotGap = clamp((h - bg * (k - 1) - 2 * pad * k) / seats, 22, 36);
  const heights = m.schools.map((s) => s.seats * slotGap + 2 * pad);
  const total = heights.reduce((a, b) => a + b, 0) + bg * (k - 1);
  let y = Math.max(0, (h - total) / 2);
  const schools: Record<string, Rect> = {};
  const slots: Record<string, Pt[]> = {};
  const slotR = clamp(slotGap * 0.24, 5.5, 8);
  m.schools.forEach((sc, i) => {
    const r = { x: avail - cw, y, w: cw, h: heights[i] };
    schools[sc.id] = r;
    slots[sc.id] = Array.from({ length: sc.seats }, (_, j) => ({ x: r.x + pad + 8, y: r.y + pad + (j + 0.5) * slotGap }));
    y += heights[i] + bg;
  });
  return { students, schools, slots, slotR, nameX: pad + 8 + slotR + 10, narrow };
}

const f = (n: number) => n.toFixed(1);

/** A horizontal-tangent bezier ribbon. */
export function ribbon(a: Pt, b: Pt): string {
  const dx = (b.x - a.x) * 0.5;
  return `M${f(a.x)} ${f(a.y)}C${f(a.x + dx)} ${f(a.y)} ${f(b.x - dx)} ${f(b.y)} ${f(b.x)} ${f(b.y)}`;
}

export const pillEnd = (r: Rect): Pt => ({ x: r.x + r.w + 3, y: r.y + r.h / 2 });
export const blockEdge = (r: Rect): Pt => ({ x: r.x - 3, y: r.y + r.h / 2 });

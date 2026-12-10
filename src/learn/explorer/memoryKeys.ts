import type { Enc, TraceStep } from "../../tracks/python/tracer";

/** Stable identities for the cells of each list across steps, so a swap animates as two cells changing places. */
export type CellKeys = Record<string, string[]>;

const sig = (e: Enc) => e.r;

export function assignKeys(prev: Enc[] | undefined, prevKeys: string[] | undefined, items: Enc[], name: string, fresh: () => number): string[] {
  const out: (string | null)[] = items.map(() => null);
  const used = new Set<number>();
  if (prev && prevKeys) {
    // Same value at the same place keeps its identity.
    items.forEach((it, i) => {
      if (prev[i] && sig(prev[i]) === sig(it)) {
        out[i] = prevKeys[i];
        used.add(i);
      }
    });
    // A value that moved takes the identity of the nearest unused equal value.
    items.forEach((it, i) => {
      if (out[i]) return;
      let best = -1;
      prev.forEach((p, j) => {
        if (!used.has(j) && sig(p) === sig(it) && (best < 0 || Math.abs(j - i) < Math.abs(best - i))) best = j;
      });
      if (best >= 0) {
        out[i] = prevKeys[best];
        used.add(best);
      }
    });
  }
  return out.map((k) => k ?? `${name}#${fresh()}`);
}

/** Computes cell identities for every step of a trace. */
export function keysForSteps(steps: TraceStep[]): CellKeys[] {
  let n = 0;
  const fresh = () => n++;
  const all: CellKeys[] = [];
  steps.forEach((st, i) => {
    const prev = steps[i - 1];
    const prevKeys = all[i - 1];
    const same = prev && prev.func === st.func && prev.depth === st.depth;
    const keys: CellKeys = {};
    for (const [name, e] of Object.entries(st.data ?? {})) {
      const seq = seqOf(e);
      if (!seq) continue;
      const before = same ? prev.data?.[name] : undefined;
      keys[name] = assignKeys(before ? (seqOf(before) ?? undefined) : undefined, same ? prevKeys?.[name] : undefined, seq, name, fresh);
    }
    all.push(keys);
  });
  return all;
}

/** The cells of a list-like value or a short string, or null. */
export function seqOf(e: Enc): Enc[] | null {
  if (e.k === "list" || e.k === "tuple" || e.k === "deque") return e.items;
  if (e.k === "str" && e.s !== null && e.s.length > 0) return [...e.s].map((ch) => ({ k: "atom", r: ch }) as Enc);
  return null;
}


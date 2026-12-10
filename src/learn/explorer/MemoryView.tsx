import { AnimatePresence, motion } from "motion/react";
import type { Enc, TraceStep } from "../../tracks/python/tracer";
import { useReducedMotion } from "../../motion/hooks";
import { seqOf, type CellKeys } from "./memoryKeys";

/**
 * Draws the variables of one traced step as pictures instead of text: lists become rows of cells (or bars, for
 * numbers) whose cells slide when values move, index variables become markers under the cells, lists of lists become
 * grids, dicts and sets become cards. Anything else falls back to its repr.
 */

const SPRING = { type: "spring", stiffness: 420, damping: 34 } as const;
const HOT = "#F2C14E";
const POINTER = "#5EE6C1";
const NAME = "#C3A6FF";

/** Integer variables with these names are drawn as markers under lists and strings. */
const POINTER_NAMES = new Set([
  "i", "j", "k", "l", "r", "lo", "hi", "mid", "left", "right", "low", "high", "start", "end", "idx", "index", "pos",
  "p", "q", "slow", "fast", "top", "head", "tail", "cur", "ptr", "pivot_index", "big", "smallest", "largest", "m",
]);

const isGrid = (e: Enc) => (e.k === "list" || e.k === "tuple") && e.items.length > 0 && e.items.every((x) => (x.k === "list" || x.k === "tuple") && x.items.length <= 16) && e.items.length <= 16;

export function MemoryView({ step, prev, keys }: { step: TraceStep; prev?: TraceStep; keys: CellKeys }) {
  const reduced = useReducedMotion();
  const data = step.data;
  const same = prev && prev.func === step.func && prev.depth === step.depth;
  const pointers = Object.entries(data ?? {})
    .filter(([k, e]) => POINTER_NAMES.has(k) && e.k === "num" && e.n !== null && Number.isInteger(e.n))
    .map(([k, e]) => [k, (e as { n: number }).n] as [string, number]);
  const pointerNames = new Set(pointers.map(([k]) => k));

  // Old traces (no structure) and empty frames: plain list of name = value.
  if (!data) return <PlainVars step={step} prev={prev} />;
  const entries = Object.entries(data);
  if (entries.length === 0) return <span className="t-small text-mist/60">—</span>;

  // Big pictures first, then the small scalars as a compact row.
  const pictures = entries.filter(([, e]) => e.k === "list" || e.k === "tuple" || e.k === "deque" || e.k === "dict" || e.k === "set" || (e.k === "str" && e.s !== null && e.s.length > 1));
  const scalars = entries.filter(([k]) => !pictures.some(([p]) => p === k) && !(pointerNames.has(k) && pictures.some(([, pe]) => seqOf(pe))));
  const shownPointers = pictures.some(([, pe]) => seqOf(pe)) ? pointers : [];

  return (
    <div className="flex flex-col gap-4">
      {pictures.map(([name, e]) => {
        const changed = same && prev?.data?.[name]?.r !== e.r;
        return (
          <div key={name} className="flex flex-col gap-1.5">
            <VarName name={name} kind={e.k} changed={!!changed} />
            {isGrid(e) ? (
              <Grid e={e as Extract<Enc, { items: Enc[] }>} before={same ? prev?.data?.[name] : undefined} reduced={reduced} />
            ) : seqOf(e) ? (
              <Cells name={name} items={seqOf(e)!} keys={keys[name] ?? []} before={same ? prev?.data?.[name] : undefined} pointers={shownPointers} reduced={reduced} isStr={e.k === "str"} />
            ) : e.k === "dict" ? (
              <DictView e={e} before={same ? prev?.data?.[name] : undefined} reduced={reduced} />
            ) : e.k === "set" ? (
              <SetView e={e} before={same ? prev?.data?.[name] : undefined} reduced={reduced} />
            ) : (
              <Repr r={e.r} />
            )}
          </div>
        );
      })}
      {scalars.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {scalars.map(([name, e]) => {
            const changed = !!same && prev?.data?.[name]?.r !== e.r;
            return (
              <div
                key={name}
                className="code-font flex items-baseline gap-1.5 rounded-[10px] border px-2.5 py-1.5 text-[0.82rem] transition-colors duration-200"
                style={{ borderColor: changed ? HOT : "rgb(238 243 255 / .1)", background: changed ? "rgb(242 193 78 / .12)" : "rgb(238 243 255 / .03)" }}
              >
                <span style={{ color: NAME }}>{name}</span>
                <span className="text-mist">=</span>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={e.r}
                    className="break-all text-glacier"
                    initial={reduced ? false : { y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={reduced ? undefined : { y: 10, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    {e.r}
                  </motion.span>
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function VarName({ name, kind, changed }: { name: string; kind: string; changed: boolean }) {
  return (
    <p className="code-font flex items-center gap-2 text-[0.8rem]">
      <span style={{ color: NAME }}>{name}</span>
      <span className="text-mist/70">{kind}</span>
      {changed && <span className="size-1.5 rounded-full" style={{ background: HOT }} aria-hidden />}
    </p>
  );
}

function Repr({ r }: { r: string }) {
  return <code className="code-font block rounded-[9px] bg-glacier/5 px-2.5 py-1.5 text-[0.8rem] break-all text-glacier">{r}</code>;
}

/** A row of cells; numbers also get bars. Index variables are drawn as markers under their cell. */
function Cells({
  name,
  items,
  keys,
  before,
  pointers,
  reduced,
  isStr,
}: {
  name: string;
  items: Enc[];
  keys: string[];
  before?: Enc;
  pointers: [string, number][];
  reduced: boolean;
  isStr: boolean;
}) {
  const nums = items.map((x) => (x.k === "num" ? x.n : null));
  const bars = !isStr && items.length >= 2 && nums.every((x) => x !== null);
  const max = bars ? Math.max(1, ...nums.map((x) => Math.abs(x as number))) : 1;
  const hasNeg = bars && nums.some((x) => (x as number) < 0);
  const W = isStr ? 30 : bars ? 38 : 46;
  const prevItems = before ? seqOf(before) : null;
  const marks = pointers.filter(([, v]) => v >= 0 && v <= items.length);
  const BAR_H = 64;
  const t = reduced ? { duration: 0 } : SPRING;

  if (items.length === 0)
    return (
      <div className="code-font flex h-10 w-fit items-center rounded-[10px] border border-dashed border-glacier/20 px-3 text-[0.8rem] text-mist" aria-label={`${name} is empty`}>
        {isStr ? "''" : "[ ]"}
      </div>
    );

  return (
    <div className="max-w-full overflow-x-auto pb-1">
      <div className="relative" style={{ width: items.length * W }}>
        <div className="flex">
          {items.map((it, i) => {
            const key = keys[i] ?? `${name}-${i}`;
            const changed = prevItems && prevItems[i]?.r !== it.r;
            const n = nums[i];
            return (
              <motion.div key={key} layout={!reduced} transition={t} className="flex shrink-0 flex-col items-center gap-1" style={{ width: W }}>
                {bars && (
                  <div className="relative w-full" style={{ height: hasNeg ? BAR_H * 2 : BAR_H }}>
                    <motion.div
                      className="absolute left-[18%] w-[64%] rounded-[5px]"
                      initial={false}
                      animate={{
                        height: Math.max(3, (Math.abs(n as number) / max) * BAR_H),
                        bottom: hasNeg ? ((n as number) < 0 ? BAR_H - Math.max(3, (Math.abs(n as number) / max) * BAR_H) : BAR_H) : 0,
                        backgroundColor: changed ? HOT : (n as number) < 0 ? "#F24E6E" : "#7C6CFF",
                      }}
                      transition={t}
                    />
                  </div>
                )}
                <div
                  className="code-font flex h-9 w-[calc(100%-6px)] items-center justify-center rounded-[8px] border text-[0.8rem] transition-colors duration-200"
                  style={{
                    borderColor: changed ? HOT : "rgb(238 243 255 / .14)",
                    background: changed ? "rgb(242 193 78 / .14)" : "rgb(238 243 255 / .04)",
                    color: "#EEF3FF",
                  }}
                  title={it.r}
                >
                  <span className="truncate px-0.5">{isStr ? it.r : it.k === "str" ? it.r : it.r.length > 6 ? `${it.r.slice(0, 5)}…` : it.r}</span>
                </div>
                <span className="code-font text-[0.64rem] text-mist/70">{i}</span>
              </motion.div>
            );
          })}
        </div>
        {marks.length > 0 && (
          <div className="relative mt-0.5" style={{ height: 22 * groupDepth(marks) }}>
            {marks.map(([p, v], idx) => {
              const row = marks.slice(0, idx).filter(([, w]) => w === v).length;
              return (
                <motion.span
                  key={p}
                  className="code-font absolute flex -translate-x-1/2 items-center gap-0.5 rounded-full px-1.5 text-[0.7rem] font-semibold"
                  style={{ top: row * 22, color: "#0F1730", background: POINTER }}
                  initial={false}
                  animate={{ left: v * W + W / 2 }}
                  transition={t}
                >
                  ↑{p}
                </motion.span>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function groupDepth(marks: [string, number][]) {
  const c = new Map<number, number>();
  for (const [, v] of marks) c.set(v, (c.get(v) ?? 0) + 1);
  return Math.max(1, ...c.values());
}

/** A list of lists: a table with changed cells lit. */
function Grid({ e, before, reduced }: { e: Extract<Enc, { items: Enc[] }>; before?: Enc; reduced: boolean }) {
  const rows = e.items as Extract<Enc, { items: Enc[] }>[];
  const prevRows = before && "items" in before ? (before.items as Enc[]) : null;
  const cols = Math.max(...rows.map((r) => r.items.length));
  return (
    <div className="max-w-full overflow-x-auto">
      <div className="inline-grid gap-1" style={{ gridTemplateColumns: `auto repeat(${cols}, minmax(2.1rem, auto))` }}>
        <span />
        {Array.from({ length: cols }, (_, c) => (
          <span key={c} className="code-font text-center text-[0.64rem] text-mist/70">
            {c}
          </span>
        ))}
        {rows.map((row, r) => (
          <GridRow key={r} r={r} row={row} cols={cols} prev={prevRows?.[r]} reduced={reduced} />
        ))}
      </div>
    </div>
  );
}

function GridRow({ r, row, cols, prev, reduced }: { r: number; row: Extract<Enc, { items: Enc[] }>; cols: number; prev?: Enc; reduced: boolean }) {
  const prevItems = prev && "items" in prev ? (prev.items as Enc[]) : null;
  return (
    <>
      <span className="code-font self-center pr-1 text-right text-[0.64rem] text-mist/70">{r}</span>
      {Array.from({ length: cols }, (_, c) => {
        const it = row.items[c];
        const changed = prevItems && it && prevItems[c]?.r !== it.r;
        return (
          <motion.span
            key={c}
            className="code-font flex h-8 items-center justify-center rounded-[6px] border px-1 text-[0.76rem] text-glacier"
            initial={false}
            animate={{ backgroundColor: changed ? "rgba(242,193,78,.2)" : "rgba(238,243,255,.04)", borderColor: changed ? HOT : "rgba(238,243,255,.12)", scale: changed && !reduced ? [1, 1.12, 1] : 1 }}
            transition={{ duration: reduced ? 0 : 0.3 }}
          >
            {it ? it.r : ""}
          </motion.span>
        );
      })}
    </>
  );
}

function DictView({ e, before, reduced }: { e: Extract<Enc, { k: "dict" }>; before?: Enc; reduced: boolean }) {
  const prev = before && before.k === "dict" ? new Map(before.items.map(([k, v]) => [k, v.r])) : null;
  if (e.items.length === 0) return <Repr r="{}" />;
  return (
    <div className="flex flex-wrap gap-1.5">
      <AnimatePresence initial={false}>
        {e.items.map(([k, v]) => {
          const isNew = prev && !prev.has(k);
          const changed = prev && prev.get(k) !== v.r;
          return (
            <motion.div
              key={k}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, scale: 0.8 }}
              className="code-font flex overflow-hidden rounded-[9px] border text-[0.78rem]"
              style={{ borderColor: changed ? HOT : "rgb(238 243 255 / .14)" }}
            >
              <span className="bg-glacier/8 px-2 py-1 text-[#C3A6FF]">{k}</span>
              <span className="px-2 py-1 text-glacier" style={{ background: changed ? "rgb(242 193 78 / .14)" : undefined }}>
                {isNew ? "✚ " : ""}
                {v.r}
              </span>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

function SetView({ e, before, reduced }: { e: Extract<Enc, { k: "set" }>; before?: Enc; reduced: boolean }) {
  const prev = before && before.k === "set" ? new Set(before.items) : null;
  if (e.items.length === 0) return <Repr r="set()" />;
  return (
    <div className="flex flex-wrap gap-1.5">
      <AnimatePresence initial={false}>
        {e.items.map((x) => (
          <motion.span
            key={x}
            layout={!reduced}
            initial={reduced ? false : { opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, scale: 0.6 }}
            className="code-font rounded-full border px-2.5 py-1 text-[0.78rem] text-glacier"
            style={{ borderColor: prev && !prev.has(x) ? HOT : "rgb(238 243 255 / .16)", background: prev && !prev.has(x) ? "rgb(242 193 78 / .14)" : "rgb(238 243 255 / .04)" }}
          >
            {x}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}

function PlainVars({ step, prev }: { step: TraceStep; prev?: TraceStep }) {
  const entries = Object.entries(step.vars);
  if (entries.length === 0) return <span className="t-small text-mist/60">—</span>;
  return (
    <div className="flex flex-col gap-1">
      {entries.map(([k, v]) => {
        const changed = prev && prev.func === step.func && prev.vars[k] !== v;
        return (
          <div key={k} className="code-font flex gap-2 rounded-[9px] border px-2.5 py-1.5 text-[0.82rem]" style={{ borderColor: changed ? HOT : "rgb(238 243 255 / .1)", background: changed ? "rgb(242 193 78 / .1)" : "rgb(238 243 255 / .03)" }}>
            <span style={{ color: NAME }}>{k}</span>
            <span className="text-mist">=</span>
            <span className="break-all text-glacier">{v}</span>
          </div>
        );
      })}
    </div>
  );
}

/** The call stack as cards that slide in on a call and out on a return. */
export function StackView({ stack }: { stack: string[] }) {
  const reduced = useReducedMotion();
  return (
    <div className="flex flex-col-reverse gap-1">
      <AnimatePresence initial={false}>
        {stack.map((f, i) => {
          const [fn, line] = f.split(":");
          return (
            <motion.div
              key={`${i}-${fn}`}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduced ? undefined : { opacity: 0, x: 16 }}
              transition={{ duration: 0.2 }}
              className="code-font flex items-center justify-between gap-2 rounded-[8px] border px-2 py-1 text-[0.78rem] text-glacier"
              style={{
                marginLeft: Math.min(i, 8) * 8,
                borderColor: i === stack.length - 1 ? "#4F9DFF" : "rgb(79 157 255 / .3)",
                background: i === stack.length - 1 ? "rgb(79 157 255 / .2)" : "rgb(79 157 255 / .07)",
              }}
            >
              <span>{fn}</span>
              <span className="text-mist">:{line}</span>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

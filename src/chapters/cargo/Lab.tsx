import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { greedyKnapsack, knapsack, totals } from "../../algorithms/knapsack";
import { fmt, useI18n } from "../../i18n/I18n";
import { CARGO_NAMES } from "../../i18n/strings";
import { useMediaQuery, useReducedMotion } from "../../motion/hooks";
import { DUR, EASE } from "../../motion/tokens";
import { Eraser } from "lucide-react";
import { Button } from "../../ui/Button";
import { cn } from "../../ui/cn";
import { Note, ResultStack } from "../../ui/Result";
import { Slider } from "../../ui/Slider";
import { StepBar } from "../../ui/StepBar";
import { Tabs } from "../../ui/Tabs";
import { useStepper } from "../../ui/useStepper";
import type { LabProps } from "../registry";
import { CrateLabels } from "./CrateLabels";
import { DpGrid } from "./DpGrid";
import { HoldSvg } from "./HoldSvg";
import {
  CAP_DEFAULT,
  CAP_MAX,
  CAP_MIN,
  ITEMS,
  LABEL_ROOM,
  N,
  UNIT,
  WATCH_TOTAL,
  firstBetter,
  fitView,
  hasWebGL2,
  item,
  layout,
  traceback,
  watchState,
  type CrateView,
} from "./model";
import { CARGO_TEXT } from "./text";
import { useSize } from "./useSize";

const HoldScene = lazy(() => import("./HoldScene"));

type Mode = "watch" | "try" | "compare";

/**
 * Chapter 3 lab: one relief flight, a 0/1 knapsack. Watch fills the DP table and walks the traceback while
 * crates load; Try lets the reader load the plane; Compare sets them against the rule of thumb and the optimum.
 */
export default function Lab({ storyStep, active }: LabProps) {
  const { lang, t } = useI18n();
  const T = CARGO_TEXT[lang];
  const names = CARGO_NAMES[lang];
  const reduced = useReducedMotion();
  const phone = useMediaQuery("(max-width: 767px)");
  const fixed = useMediaQuery("(min-width: 1024px)");
  const [webgl] = useState(hasWebGL2);
  const use3D = webgl && !phone;

  const [mode, setModeState] = useState<Mode>("watch");
  const touched = useRef(false);
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const [cap, setCap] = useState(CAP_DEFAULT);
  const [mine, setMine] = useState<string[]>([]);
  const [flash, setFlash] = useState(false);
  const flashTimer = useRef<number | undefined>(undefined);
  const s = useStepper(WATCH_TOTAL, 650);
  const { pause, goTo, play } = s;

  const ks = useMemo(() => knapsack(ITEMS, cap), [cap]);
  const greedy = useMemo(() => greedyKnapsack(ITEMS, cap), [cap]);
  const trace = useMemo(() => traceback(ks.table, cap), [ks, cap]);
  const ws = useMemo(() => watchState(s.index, trace), [s.index, trace]);
  const mineTot = totals(ITEMS, mine);
  const optTot = totals(ITEMS, ks.chosen);
  const over = mineTot.weight > cap;
  const matched = mine.length > 0 && !over && mineTot.value === ks.best;

  const kg = useCallback((units: number) => T.kg(fmt(lang, units)), [T, lang]);
  const ppl = useCallback((n: number) => T.people(fmt(lang, n)), [T, lang]);

  const setMode = (m: Mode) => {
    touched.current = true;
    if (m !== "watch") pause();
    setModeState(m);
  };

  // Pause timers off-screen.
  useEffect(() => {
    if (!active) pause();
  }, [active, pause]);

  // Story steps: 1 table start, 2 mid-table, 3 traceback; 4 hands over to Try it (until the reader picks a tab).
  useEffect(() => {
    if (storyStep === 4) {
      if (!touched.current) setModeState("try");
      return;
    }
    if (modeRef.current !== "watch") return;
    if (storyStep === 1) goTo(1);
    else if (storyStep === 2) goTo(Math.ceil(N / 2));
    else if (storyStep === 3) {
      goTo(N + 1);
      if (!reduced) play();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- react only to the story moving, not to motion prefs
  }, [storyStep, goTo, play]);

  useEffect(() => () => window.clearTimeout(flashTimer.current), []);

  const toggle = useCallback(
    (id: string) => {
      if (mine.includes(id)) {
        setMine(mine.filter((x) => x !== id));
        return;
      }
      if (mineTot.weight + item(id).weight > cap) {
        setFlash(true);
        window.clearTimeout(flashTimer.current);
        flashTimer.current = window.setTimeout(() => setFlash(false), 1800);
        return;
      }
      setMine([...mine, id]);
    },
    [mine, mineTot.weight, cap],
  );

  /* ---------- What the hold shows ---------- */
  const optOrder = useMemo(() => trace.filter((c) => c.take).map((c) => ITEMS[c.i - 1].id), [trace]);
  const crates: CrateView[] = useMemo(() => {
    const focusId = mode === "watch" && ws.phase === "table" ? ITEMS[ws.activeRow - 1].id : undefined;
    const order = mode === "watch" ? ws.loaded : mode === "try" ? mine : optOrder;
    const slots = layout(order);
    const dashed = mode === "compare" ? new Set(mine) : new Set<string>();
    return ITEMS.map((it) => {
      const slot = slots.get(it.id)!;
      const overflow = mode === "try" && slot.where === "hold" && slot.x + slot.len / 2 > cap * UNIT + 1e-6;
      return {
        id: it.id,
        slot,
        tone: slot.where === "hold" ? (overflow ? "over" : "loaded") : "staged",
        focus: it.id === focusId,
        dashed: dashed.has(it.id),
      } satisfies CrateView;
    });
  }, [mode, ws, mine, optOrder, cap]);

  /* ---------- Sizing ---------- */
  const [visRef, vsize] = useSize<HTMLDivElement>();
  const [gridRef, gsize] = useSize<HTMLDivElement>();
  const W = vsize.w || 720;
  const autoH = Math.round(Math.min(440, Math.max(230, W * 0.56)));
  const H = fixed ? vsize.h || 380 : autoH;
  const view = useMemo(() => fitView(W, H, LABEL_ROOM, LABEL_ROOM - 10), [W, H]);
  const compactLabels = W < 560;
  const inHold = crates.filter((c) => c.slot.where === "hold").length;
  const shownWeight = mode === "try" ? mineTot.weight : mode === "compare" ? optTot.weight : totals(ITEMS, ws.loaded).weight;

  /* ---------- Captions ---------- */
  const caption = useMemo(() => {
    if (ws.phase === "intro") return T.intro(fmt(lang, cap));
    if (ws.phase === "table") {
      const it = ITEMS[ws.activeRow - 1];
      const from = firstBetter(ks.table, ws.activeRow, cap);
      return from >= 0
        ? T.rowTake(names[it.id], kg(it.weight), ppl(it.value), fmt(lang, from))
        : T.rowNever(names[it.id], kg(it.weight), ppl(it.value));
    }
    if (ws.phase === "trace") {
      const c = ws.trace[ws.trace.length - 1];
      const it = ITEMS[c.i - 1];
      return c.take ? T.traceTake(names[it.id], fmt(lang, c.w - it.weight)) : T.traceSkip(names[it.id]);
    }
    return T.done(fmt(lang, ks.best), fmt(lang, optTot.weight), fmt(lang, cap));
  }, [ws, ks, cap, T, names, kg, ppl, optTot.weight]);

  const captionNode = (
    <div aria-live="polite">
      <Note>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={caption}
            className="t-small text-glacier"
            initial={{ opacity: 0, y: reduced ? 0 : 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DUR.quick, ease: EASE.out }}
          >
            {caption}
          </motion.p>
        </AnimatePresence>
      </Note>
    </div>
  );

  const tabs = [
    { id: "watch" as const, label: t.controls.watch },
    { id: "try" as const, label: t.controls.tryIt },
    { id: "compare" as const, label: t.controls.compare },
  ];

  return (
    <div className="flex h-full flex-col gap-3 p-4 md:gap-4 md:p-6 lg:min-h-[560px]">
      {/* Top row: modes left, capacity right */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <Tabs tabs={tabs} value={mode} onChange={setMode} label={t.controls.modes} />
        <div className="w-full sm:w-60">
          <Slider
            label={t.labels.capacity}
            value={cap}
            min={CAP_MIN}
            max={CAP_MAX}
            onChange={setCap}
            format={(v) => fmt(lang, v)}
          />
        </div>
      </div>

      {/* The hold */}
      <div
        ref={visRef}
        className={cn("relative w-full shrink-0 overflow-hidden rounded-[20px]", fixed && "min-h-0 flex-1 shrink")}
        style={fixed ? undefined : { height: autoH }}
        role="img"
        aria-label={T.holdAria(inHold, fmt(lang, shownWeight), fmt(lang, cap))}
      >
        {use3D ? (
          <Suspense
            fallback={<HoldSvg crates={crates} cap={cap} view={view} reduced={reduced} />}
          >
            <HoldScene
              crates={crates}
              cap={cap}
              view={view}
              active={active}
              reduced={reduced}
              onPick={mode === "try" ? toggle : undefined}
            />
          </Suspense>
        ) : (
          <HoldSvg crates={crates} cap={cap} view={view} reduced={reduced} onPick={mode === "try" ? toggle : undefined} />
        )}
        <CrateLabels crates={crates} view={view} lang={lang} compact={compactLabels} reduced={reduced} />
        <WeightLineTag view={view} cap={cap} text={T.maxLine(fmt(lang, cap))} reduced={reduced} />

        {mode === "watch" && fixed && (
          <div className="absolute top-3 right-3 w-[min(24rem,42%)]">{captionNode}</div>
        )}
      </div>

      {/* Mode-specific panel */}
      {mode === "watch" && (
        <>
          {!fixed && captionNode}
          <div ref={gridRef} className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
              <span className="t-small text-glacier">{T.tableTitle}</span>
              <span className="t-small text-mist">{T.axis}</span>
            </div>
            <DpGrid
              table={ks.table}
              cap={cap}
              state={ws}
              width={gsize.w || 640}
              lang={lang}
              reduced={reduced}
            />
          </div>
          <StepBar s={s} keyEvents={[1, N, N + 1, WATCH_TOTAL]} />
        </>
      )}

      {mode === "try" && (
        <TryPanel
          mine={mine}
          cap={cap}
          over={over}
          flash={flash}
          onToggle={toggle}
          onClear={() => setMine([])}
        />
      )}

      {mode === "compare" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="relative">
            <ResultStack
              title={t.labels.people}
              matched={matched}
              rows={[
                { label: t.controls.yours, value: fmt(lang, mineTot.value), bar: mineTot.value / ks.best, kind: "yours" },
                { label: t.controls.greedy, value: fmt(lang, greedy.value), bar: greedy.value / ks.best, kind: "baseline" },
                { label: t.controls.optimal, value: fmt(lang, ks.best), bar: 1, kind: "optimal" },
              ]}
            />
            <AnimatePresence>
              {matched && !reduced && (
                <motion.div
                  key="pulse"
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[14px] border-2 border-[var(--accent)]"
                  initial={{ opacity: 0.9, scale: 1 }}
                  animate={{ opacity: 0, scale: 1.04 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: DUR.slow * 2, ease: EASE.out }}
                />
              )}
            </AnimatePresence>
          </div>
          <div className="flex flex-col items-start gap-3">
            <Note>
              <p className="t-small text-glacier">
                {matched ? T.matched : mine.length === 0 ? T.emptyCompare : greedy.value < ks.best ? T.greedyNote : T.greedySame}
              </p>
            </Note>
            <ul className="t-small flex flex-col gap-1.5 text-mist">
              <li className="flex items-center gap-2.5">
                <span aria-hidden className="inline-block h-3 w-5 rounded-[3px] bg-[var(--accent)]" />
                {T.legendHold}
              </li>
              <li className="flex items-center gap-2.5">
                <span aria-hidden className="inline-block h-3 w-5 rounded-[3px] border border-dashed border-glacier" />
                {T.legendYours}
              </li>
            </ul>
            <Button variant="ghost" onClick={() => setMode("try")}>
              {T.editLoad}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

/** A small tag riding on top of the weight line. */
function WeightLineTag({ view, cap, text, reduced }: { view: ReturnType<typeof fitView>; cap: number; text: string; reduced: boolean }) {
  const [x, y] = view.px(cap * UNIT, 1.6, -1.2);
  return (
    <motion.div
      aria-hidden
      className="t-data pointer-events-none absolute top-0 left-0 rounded-full border border-[var(--accent)]/50 bg-ink/80 px-2 py-0.5 text-[11px] whitespace-nowrap text-[var(--accent)]"
      initial={false}
      animate={{ x: x + 6, y: y - 10 }}
      transition={{ duration: reduced ? 0 : DUR.slow, ease: EASE.out }}
    >
      {text}
    </motion.div>
  );
}

function TryPanel({
  mine,
  cap,
  over,
  flash,
  onToggle,
  onClear,
}: {
  mine: string[];
  cap: number;
  over: boolean;
  flash: boolean;
  onToggle: (id: string) => void;
  onClear: () => void;
}) {
  const { lang, t } = useI18n();
  const T = CARGO_TEXT[lang];
  const names = CARGO_NAMES[lang];
  const tot = totals(ITEMS, mine);
  const scale = Math.max(cap, tot.weight, 1);
  const warn = over || flash;
  let acc = 0;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="flex min-w-[12rem] flex-1 flex-col gap-2">
          <div className="flex items-baseline justify-between gap-4">
            <span className="t-small text-mist">{t.labels.weight}</span>
            <span className={cn("t-data", warn ? "text-pom" : "text-glacier")}>
              {fmt(lang, tot.weight)} / {fmt(lang, cap)}
            </span>
          </div>
          {/* Weight bar: one segment per crate, the capacity as a bright line */}
          <div className="relative h-3 w-full rounded-full bg-glacier/8">
            <div className="absolute inset-0 flex overflow-hidden rounded-full">
              {mine.map((id, k) => {
                const w = item(id).weight;
                acc += w;
                const bad = acc > cap;
                return (
                  <div
                    key={id}
                    className="h-full border-r border-ink/80 transition-[width] duration-[var(--slow)] ease-[var(--ease-out)]"
                    style={{
                      width: `${(w / scale) * 100}%`,
                      background: bad ? "var(--color-pom)" : `color-mix(in oklab, var(--accent) ${k % 2 ? 78 : 100}%, white)`,
                    }}
                  />
                );
              })}
            </div>
            <div
              aria-hidden
              className="absolute -top-1.5 -bottom-1.5 w-0.5 -translate-x-1/2 rounded-full bg-glacier shadow-[0_0_10px_var(--accent)] transition-[left] duration-[var(--slow)]"
              style={{ left: `${(cap / scale) * 100}%` }}
            />
          </div>
          <div aria-live="polite" className="min-h-[1.45em]">
            {warn && (
              <p className="t-small text-pom">
                <span className="font-bold">{t.labels.over}.</span> {T.overHint}
              </p>
            )}
          </div>
        </div>
        <div className="flex items-baseline gap-2.5" aria-live="polite">
          <span className="font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--accent)] tabular-nums">
            {fmt(lang, tot.value)}
          </span>
          <span className="t-small max-w-[14ch] text-mist">{t.labels.people}</span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-4">
          <span className="t-small text-mist">{t.labels.cargoHint}</span>
          {mine.length > 0 && (
            <Button variant="erase" onClick={onClear}>
              <Eraser size={17} strokeWidth={1.75} aria-hidden />
              {t.controls.clear}
            </Button>
          )}
        </div>
        <ul className="flex flex-wrap gap-2" aria-label={T.supplies}>
          {ITEMS.map((it) => {
            const on = mine.includes(it.id);
            const fits = on || tot.weight + it.weight <= cap;
            return (
              <li key={it.id}>
                <button
                  type="button"
                  aria-pressed={on}
                  aria-label={`${on ? T.unload(names[it.id]) : T.load(names[it.id])}, ${T.kg(fmt(lang, it.weight))}, ${T.people(fmt(lang, it.value))}`}
                  onClick={() => onToggle(it.id)}
                  className={cn(
                    "flex min-h-11 items-center gap-2 rounded-xl border px-3 py-1.5 text-left transition-[background-color,border-color,opacity] duration-[var(--base)]",
                    on
                      ? "border-[var(--accent)] bg-[color-mix(in_oklab,var(--accent)_18%,transparent)] text-glacier"
                      : "border-glacier/15 bg-glacier/5 text-glacier hover:border-glacier/35",
                    !fits && "opacity-50",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn("h-3 shrink-0 rounded-[3px]", on ? "bg-[var(--accent)]" : "bg-mist/40")}
                    style={{ width: 6 + it.weight * 4 }}
                  />
                  <span className="t-small">{names[it.id]}</span>
                  <span className="t-data text-[0.8rem] text-mist">{fmt(lang, it.weight)}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

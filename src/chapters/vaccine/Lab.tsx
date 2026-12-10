import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { fmt, useI18n } from "../../i18n/I18n";
import { NODE_NAMES } from "../../i18n/strings";
import { useMediaQuery, useReducedMotion } from "../../motion/hooks";
import { DUR, EASE } from "../../motion/tokens";
import { cn } from "../../ui/cn";
import { Note, ResultStack } from "../../ui/Result";
import { Slider } from "../../ui/Slider";
import { StepBar } from "../../ui/StepBar";
import { Tabs } from "../../ui/Tabs";
import { useStepper } from "../../ui/useStepper";
import type { LabProps } from "../registry";
import {
  EVEN,
  FLOWS_AFTER,
  MAX_FLOWS,
  MF,
  PATHS,
  SINK,
  WATCH_TOTAL,
  hops,
  layoutNet,
  userFlow,
  type Split,
} from "./model";
import { Network, type Highlight } from "./Network";
import { VACCINE_TEXT } from "./text";
import { useSize } from "./useSize";

type Mode = "watch" | "try" | "compare";
const TOP_BAND = 96;

/**
 * Chapter 4 lab: vaccines through a network of pipes. Watch runs Edmonds–Karp path by path and ends on the
 * min cut; Try lets the reader split each airport's doses; Compare sets that against an even split and max flow.
 */
export default function Lab({ storyStep, active }: LabProps) {
  const { lang, t } = useI18n();
  const T = VACCINE_TEXT[lang];
  const names = NODE_NAMES[lang];
  const reduced = useReducedMotion();
  const fixed = useMediaQuery("(min-width: 1024px)");

  const [mode, setModeState] = useState<Mode>("watch");
  const touched = useRef(false);
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const [split, setSplit] = useState<Split>({ a: 50, b: 50 });
  const s = useStepper(WATCH_TOTAL, 900);
  const { pause, goTo } = s;

  const k = (n: number) => T.k(fmt(lang, Math.round(n)));
  const mine = useMemo(() => userFlow(split), [split]);
  const mineTotal = Math.round(mine.total);
  const matched = mineTotal >= MF.total;

  const setMode = (m: Mode) => {
    touched.current = true;
    if (m !== "watch") pause();
    setModeState(m);
  };

  useEffect(() => {
    if (!active) pause();
  }, [active, pause]);

  // Story steps: 1 first path, 2 halfway, 3 the final flow with the min cut; 4 hands over to Try it.
  useEffect(() => {
    if (storyStep === 4) {
      if (!touched.current) setModeState("try");
      return;
    }
    if (modeRef.current !== "watch") return;
    if (storyStep === 1) goTo(1);
    else if (storyStep === 2) goTo(2 * Math.ceil(PATHS / 2));
    else if (storyStep === 3) goTo(WATCH_TOTAL);
  }, [storyStep, goTo]);

  /* ---------- Watch state ---------- */
  const i = s.index;
  const pathIdx = i === 0 || i > 2 * PATHS ? -1 : Math.ceil(i / 2) - 1;
  const applied = i === 0 ? 0 : i > 2 * PATHS ? PATHS : i % 2 === 0 ? i / 2 : (i - 1) / 2;
  const step = pathIdx >= 0 ? MF.steps[pathIdx] : null;
  const stepHops = useMemo(() => (step ? hops(step.path) : []), [step]);
  const highlight: Highlight[] = stepHops.map((x) => ({ key: x.key, back: x.back }));

  const caption = (() => {
    if (i === 0) return T.intro;
    if (!step) return T.final(k(MF.total));
    const route = step.path
      .filter((n) => n !== SINK)
      .map((n) => names[n])
      .join(" → ");
    const back = stepHops.find((x) => x.back);
    const undo = back ? T.undo(names[back.to], names[back.from]) : "";
    return i % 2 === 1 ? T.found(route, k(step.amount)) + undo : T.added(route, k(step.amount), k(step.total)) + undo;
  })();

  /* ---------- What the network shows ---------- */
  const flows = mode === "watch" ? FLOWS_AFTER[applied] : mode === "try" ? mine.flow : MAX_FLOWS;
  const total =
    mode === "watch" ? (applied ? MF.steps[applied - 1].total : 0) : mode === "try" ? mine.total : MF.total;

  const [visRef, vsize] = useSize<HTMLDivElement>();
  const W = vsize.w || 760;
  const autoH = Math.round(W >= 600 ? Math.min(520, Math.max(340, W * 0.6)) : Math.min(660, Math.max(440, W * 1.25)));
  const H = fixed ? vsize.h || 480 : autoH;
  const L = useMemo(() => layoutNet(W, H, fixed ? TOP_BAND : 0), [W, H, fixed]);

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

  const liveTotal = (
    <div className="flex items-baseline gap-2.5" aria-live="polite">
      <span className="font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--accent)] tabular-nums">
        {k(mine.total)}
      </span>
      <span className="t-small max-w-[16ch] text-mist">{t.labels.delivered}</span>
    </div>
  );

  const legend = (
    <ul className="t-small flex flex-wrap gap-x-5 gap-y-1.5 text-mist">
      <li className="flex items-center gap-2.5">
        <span aria-hidden className="inline-block h-1.5 w-6 rounded-full bg-[var(--accent)]" />
        {T.legendMax}
      </li>
      <li className="flex items-center gap-2.5">
        <span aria-hidden className="inline-block w-6 border-t-[1.5px] border-dashed border-glacier" />
        {T.legendYours}
      </li>
    </ul>
  );

  const tabs = [
    { id: "watch" as const, label: t.controls.watch },
    { id: "try" as const, label: t.controls.tryIt },
    { id: "compare" as const, label: t.controls.compare },
  ];

  const pct = (v: number) => `${v}% / ${100 - v}%`;

  return (
    <div className="flex h-full flex-col gap-3 p-4 md:gap-4 md:p-6 lg:min-h-[560px]">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <Tabs tabs={tabs} value={mode} onChange={setMode} label={t.controls.modes} />
        <span className="t-small text-[var(--accent)]">{t.ch.vaccine.algorithm}</span>
      </div>

      <div
        ref={visRef}
        className={cn("relative w-full shrink-0 overflow-hidden rounded-[20px]", fixed && "min-h-0 flex-1 shrink")}
        style={fixed ? undefined : { height: autoH }}
      >
        <Network
          L={L}
          flows={flows}
          mine={mode === "compare" ? mine.flow : undefined}
          highlight={mode === "watch" ? highlight : undefined}
          showCut={mode === "watch" && i === WATCH_TOTAL}
          stuck={mode === "try" ? mine.stuck : undefined}
          active={active}
          reduced={reduced}
          lang={lang}
          total={total}
        />
        {fixed && (
          <div className="absolute top-3 left-3 w-[min(34rem,72%)]">
            {mode === "watch" && captionNode}
            {mode === "try" && liveTotal}
            {mode === "compare" && legend}
          </div>
        )}
      </div>

      {mode === "watch" && (
        <>
          {!fixed && captionNode}
          <StepBar s={s} keyEvents={[...Array.from({ length: PATHS }, (_, j) => 2 * (j + 1)), WATCH_TOTAL]} />
        </>
      )}

      {mode === "try" && (
        <div className="flex flex-col gap-4">
          {!fixed && liveTotal}
          <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            <Slider
              label={T.split(names.airportA, names.coldNorth, names.coldSouth)}
              value={split.a}
              min={0}
              max={100}
              step={5}
              onChange={(a) => setSplit((p) => ({ ...p, a }))}
              format={pct}
            />
            <Slider
              label={T.split(names.airportB, names.coldSouth, names.coldEast)}
              value={split.b}
              min={0}
              max={100}
              step={5}
              onChange={(b) => setSplit((p) => ({ ...p, b }))}
              format={pct}
            />
          </div>
          <Note>
            <p className="t-small text-mist">{T.tryNote}</p>
          </Note>
        </div>
      )}

      {mode === "compare" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="relative">
            <ResultStack
              title={t.labels.delivered}
              matched={matched}
              rows={[
                { label: T.even, value: k(EVEN), bar: EVEN / MF.total, kind: "baseline" },
                { label: t.controls.yours, value: k(mineTotal), bar: mineTotal / MF.total, kind: "yours" },
                { label: t.controls.optimal, value: k(MF.total), bar: 1, kind: "optimal" },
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
            {!fixed && legend}
            <Note>
              <p className="t-small text-glacier">{matched ? T.matched : T.compareNote}</p>
            </Note>
          </div>
        </div>
      )}
    </div>
  );
}

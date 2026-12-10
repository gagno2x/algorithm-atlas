import { useCallback, useEffect, useId, useMemo, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { LabProps } from "../registry";
import { fmt, useI18n } from "../../i18n/I18n";
import { useMediaQuery } from "../../motion/hooks";
import { DUR, EASE, STAGGER } from "../../motion/tokens";
import { Tabs } from "../../ui/Tabs";
import { Eraser, Shuffle } from "lucide-react";
import { Button } from "../../ui/Button";
import { StepBar } from "../../ui/StepBar";
import { useStepper } from "../../ui/useStepper";
import { Note, ResultStack } from "../../ui/Result";
import { cn } from "../../ui/cn";
import { canGive, transplants, validSelection, type Cycle, type Pair } from "../../algorithms/kidney";
import { KIDNEY_TEXT } from "./text";
import { arrowPath, fitToBox, loopPath, openPath, type Pt } from "./layout";
import { SCENARIOS, buildScenario, cycleArcs, edgeKey } from "./model";
import { svgId, useBoxSize, useLabMode, usePauseWhenHidden, useStoryPlayback, type Mode } from "./kit";

const ACCENT = "#FF8FB1";
const GLACIER = "#EEF3FF";
const MIST = "#A7B3D1";
const POM = "#F24E6E";
/** Donor half: the accent mixed a quarter into Ink, so the letter on it stays legible. */
const DONOR_FILL = "#49344F";
const PATIENT_FILL = "#121B36";

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

type Ring = "none" | "glacier" | "accent" | "dashed";
interface NodeLook {
  ring: Ring;
  dim: boolean;
  glow: boolean;
  badge: number;
  hot: boolean;
  shake: boolean;
}
interface EdgeLook {
  color: string;
  opacity: number;
  width: number;
  marker: "mist" | "glacier" | "accent";
  delay: number;
}

export default function Lab({ storyStep, active }: LabProps) {
  const { lang, t } = useI18n();
  const tx = KIDNEY_TEXT[lang];
  const uid = svgId(useId());
  const [mode, setMode, watching] = useLabMode(storyStep);
  const [scenario, setScenario] = useState(0);
  const sc = useMemo(() => buildScenario(scenario), [scenario]);
  const n = sc.pairs.length;

  // ---------- Watch: stepper over frames, driven by the story ----------
  const raw = useStepper(sc.frames.length, 750);
  const reduced = raw.reduced;
  const phase = useCallback(
    (step: number): [number, number] | null => {
      const E = sc.edgeFrames;
      const C = sc.cycleFrames;
      if (step === 1) return [0, E];
      if (step === 2) return [E, E + C];
      if (step === 3) return [sc.frames.length - 1, sc.frames.length];
      return null;
    },
    [sc],
  );
  const s = useStoryPlayback(raw, storyStep, watching && active, phase);
  usePauseWhenHidden(raw, active);
  const k = s.index;

  const view = useMemo(() => {
    const shown = new Set<string>();
    const found: Cycle[] = [];
    let selected: Cycle[] | null = null;
    for (let i = 0; i < k; i++) {
      const f = sc.frames[i];
      if (f.kind === "edges") f.to.forEach((b) => shown.add(edgeKey(f.from, b)));
      else if (f.kind === "cycle") found.push(f.cycle);
      else selected = f.cycles;
    }
    const current = k > 0 ? sc.frames[k - 1] : null;
    return { shown, found, selected: selected as Cycle[] | null, current, foundArcs: cycleArcs(found) };
  }, [sc, k]);

  // ---------- Try it ----------
  const [sel, setSel] = useState<number[]>([]);
  const [userCycles, setUserCycles] = useState<Cycle[]>([]);
  const [invalidKey, setInvalidKey] = useState(0);
  const [showInvalid, setShowInvalid] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const userT = transplants(userCycles);

  useEffect(() => {
    if (!showInvalid) return;
    const id = window.setTimeout(() => setShowInvalid(false), 2600);
    return () => window.clearTimeout(id);
  }, [showInvalid, invalidKey]);

  const loopOf = (id: number) => userCycles.findIndex((c) => c.includes(id));

  const clickNode = (id: number) => {
    setShowInvalid(false);
    const li = loopOf(id);
    if (li >= 0) {
      setUserCycles((cs) => cs.filter((_, i) => i !== li));
      return;
    }
    setSel((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : cur.length >= 3 ? cur : [...cur, id]));
  };

  const confirm = () => {
    if (sel.length < 2) return;
    const next = [...userCycles, sel];
    if (validSelection(sc.pairs, next)) {
      setUserCycles(next);
      setSel([]);
      setShowInvalid(false);
    } else {
      setInvalidKey((x) => x + 1);
      setShowInvalid(true);
    }
  };

  const clearAll = () => {
    setSel([]);
    setUserCycles([]);
    setShowInvalid(false);
  };

  const newScenario = () => {
    setScenario((i) => (i + 1) % SCENARIOS.length);
    clearAll();
    setHover(null);
    raw.reset();
  };

  const onVisualKey = (e: KeyboardEvent) => {
    if (e.key === "Escape" && sel.length) {
      e.preventDefault();
      setSel([]);
    }
  };

  // ---------- Geometry ----------
  const isLg = useMediaQuery("(min-width: 1024px)");
  const [boxRef, size] = useBoxSize<HTMLDivElement>({ w: 640, h: 440 });
  const R = clamp(Math.min(size.w, size.h) / 17, 15, 23);
  const panel = mode === "compare" && isLg ? 300 : 0;
  const pos: Pt[] = useMemo(
    () =>
      fitToBox(sc.unit, {
        x0: R + 12,
        y0: R + 46,
        x1: size.w - R - 12 - panel,
        y1: size.h - R - 22,
      }),
    [sc, size.w, size.h, R, panel],
  );

  // ---------- Looks per mode ----------
  const bestArcs = useMemo(() => cycleArcs(sc.best), [sc]);
  const userArcs = useMemo(() => cycleArcs(userCycles), [userCycles]);
  const bestNodes = useMemo(() => new Set(sc.best.flat()), [sc]);
  const userNodes = useMemo(() => new Set(userCycles.flat()), [userCycles]);

  const edgeLook = (a: number, b: number, order: number): EdgeLook => {
    const key = edgeKey(a, b);
    const base: EdgeLook = { color: MIST, opacity: 0.34, width: 1.1, marker: "mist", delay: 0 };
    if (mode === "watch") {
      if (view.selected) {
        return cycleArcs(view.selected).has(key)
          ? { color: ACCENT, opacity: 0.95, width: 1.5, marker: "accent", delay: 0 }
          : { ...base, opacity: 0.09 };
      }
      const cur = view.current;
      if (cur?.kind === "edges" && cur.from === a)
        return { color: GLACIER, opacity: 0.95, width: 1.5, marker: "glacier", delay: reduced ? 0 : order * STAGGER.list };
      if (view.foundArcs.has(key)) return { color: ACCENT, opacity: 0.6, width: 1.2, marker: "accent", delay: 0 };
      return base;
    }
    if (mode === "try") {
      if (userArcs.has(key)) return { color: GLACIER, opacity: 0.5, width: 1.2, marker: "glacier", delay: 0 };
      if (hover === a) return { color: GLACIER, opacity: 0.9, width: 1.4, marker: "glacier", delay: 0 };
      return { ...base, opacity: hover !== null ? 0.18 : 0.34 };
    }
    return bestArcs.has(key)
      ? { color: ACCENT, opacity: 0.9, width: 1.4, marker: "accent", delay: 0 }
      : { ...base, opacity: 0.12 };
  };

  const nodeLook = (id: number): NodeLook => {
    const look: NodeLook = { ring: "none", dim: false, glow: false, badge: 0, hot: false, shake: false };
    if (mode === "watch") {
      if (view.selected) {
        const on = view.selected.some((c) => c.includes(id));
        return { ...look, ring: on ? "accent" : "none", glow: on, dim: !on };
      }
      const cur = view.current;
      if (cur?.kind === "cycle" && cur.cycle.includes(id)) return { ...look, ring: "accent", glow: true };
      if (view.found.some((c) => c.includes(id))) look.ring = "accent";
      if (cur?.kind === "edges" && (cur.from === id || cur.to.includes(id))) look.ring = "glacier";
      return look;
    }
    if (mode === "try") {
      const si = sel.indexOf(id);
      if (si >= 0) return { ...look, ring: "glacier", badge: si + 1, shake: showInvalid };
      if (userNodes.has(id)) look.ring = "dashed";
      look.hot = hover === id;
      return look;
    }
    const on = bestNodes.has(id);
    return { ...look, ring: userNodes.has(id) ? "dashed" : on ? "accent" : "none", glow: on, dim: !on && !userNodes.has(id) };
  };

  const visibleEdges = mode === "watch" ? sc.edgeList.filter(([a, b]) => view.shown.has(edgeKey(a, b))) : sc.edgeList;
  const batchOrder = (b: number) => (view.current?.kind === "edges" ? view.current.to.indexOf(b) : 0);

  // ---------- Captions ----------
  const caption = (() => {
    if (k === 0) return tx.intro(n);
    const f = sc.frames[k - 1];
    if (f.kind === "edges") return tx.edges(f.from + 1, f.to.map((x) => x + 1));
    if (f.kind === "cycle") return tx.cycle(f.cycle.map((x) => x + 1));
    return f.cycles.length ? tx.select(f.cycles.length, f.transplants) : tx.selectNone;
  })();
  const keyEvents = sc.frames.flatMap((f, i) => (f.kind === "edges" ? [] : [i + 1]));

  const tryLine = showInvalid
    ? t.labels.invalid
    : sel.length
      ? tx.pick(sel.length)
      : userCycles.length
        ? tx.undo
        : t.labels.kidneyHint;

  const matched = userT > 0 && userT === sc.bestT;
  const maxT = Math.max(1, sc.bestT, userT, sc.greedyT);
  const tabs: { id: Mode; label: string }[] = [
    { id: "watch", label: t.controls.watch },
    { id: "try", label: t.controls.tryIt },
    { id: "compare", label: t.controls.compare },
  ];

  const result = (
    <div className="relative">
      {matched && !reduced && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -inset-1.5 rounded-[18px] border-2 border-kidney"
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: [0, 0.9, 0], scale: [1, 1.04, 1] }}
          transition={{ duration: DUR.slow * 2, ease: EASE.out }}
        />
      )}
      <ResultStack
        title={tx.compareTitle}
        matched={matched}
        rows={[
          { label: t.controls.yours, value: fmt(lang, userT), bar: userT / maxT, kind: "yours" },
          { label: t.controls.greedy, value: fmt(lang, sc.greedyT), bar: sc.greedyT / maxT, kind: "baseline" },
          { label: t.controls.optimal, value: fmt(lang, sc.bestT), bar: sc.bestT / maxT, kind: "optimal" },
        ]}
      />
    </div>
  );

  const posOf = (id: number) => pos[id];
  const tr = (d: number) => (reduced ? { duration: Math.min(d, DUR.quick) } : { duration: d, ease: EASE.out });

  return (
    <div className="flex flex-col gap-4 p-4 sm:p-5 lg:h-full lg:gap-5 lg:p-6">
      {/* Top row: modes left, scenario right */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs tabs={tabs} value={mode} onChange={setMode} label={t.controls.modes} />
        <div className="flex items-center gap-4">
          <span className="t-small hidden max-w-[15rem] text-mist xl:inline">{t.ch.kidney.algorithm}</span>
          <Button variant="shuffle" onClick={newScenario}>
            <Shuffle size={17} strokeWidth={1.75} aria-hidden />
            {t.controls.random}
          </Button>
        </div>
      </div>

      {/* Visual */}
      <div
        ref={boxRef}
        onKeyDown={onVisualKey}
        className="relative aspect-square w-full sm:aspect-[4/3] lg:aspect-auto lg:min-h-0 lg:flex-1"
      >
        <svg
          className="absolute inset-0 h-full w-full overflow-visible"
          viewBox={`0 0 ${size.w} ${size.h}`}
          role="img"
          aria-label={tx.graph(n, sc.edgeList.length)}
        >
          <defs>
            {(
              [
                ["mist", MIST],
                ["glacier", GLACIER],
                ["accent", ACCENT],
              ] as const
            ).map(([name, color]) => (
              <marker
                key={name}
                id={`${uid}-${name}`}
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                markerUnits="userSpaceOnUse"
                orient="auto-start-reverse"
              >
                <path d="M0 1.2L10 5L0 8.8Z" fill={color} />
              </marker>
            ))}
            <filter id={`${uid}-glow`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3.5" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id={`${uid}-soft`} x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </defs>

          {/* Compatibility arrows */}
          <g fill="none" strokeLinecap="round">
            {visibleEdges.map(([a, b]) => {
              const look = edgeLook(a, b, batchOrder(b));
              const d = arrowPath(posOf(a), posOf(b), R);
              return (
                <motion.path
                  key={`${scenario}-${a}-${b}`}
                  initial={{ pathLength: 0, opacity: 0, d }}
                  animate={{ pathLength: 1, opacity: look.opacity, d, stroke: look.color, strokeWidth: look.width }}
                  transition={{
                    pathLength: { ...tr(DUR.slow), delay: look.delay },
                    opacity: { ...tr(DUR.base), delay: look.delay },
                    stroke: tr(DUR.base),
                    strokeWidth: tr(DUR.base),
                    d: reduced ? { duration: 0 } : { duration: DUR.slow, ease: EASE.inOut },
                  }}
                  markerEnd={`url(#${uid}-${look.marker})`}
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </g>

          {/* Loops */}
          <g strokeLinejoin="round" strokeLinecap="round">
            {mode === "watch" &&
              view.found.map((c, i) => {
                const d = loopPath(c.map(posOf));
                const isCurrent = view.current?.kind === "cycle" && i === view.found.length - 1;
                const chosen = view.selected ? view.selected.some((x) => x.join() === c.join()) : false;
                const dropped = view.selected !== null && !chosen;
                return (
                  <g key={`${scenario}-loop-${c.join()}`}>
                    <motion.path
                      initial={{ pathLength: 0, opacity: 0, d }}
                      animate={{
                        pathLength: 1,
                        opacity: dropped ? 0.12 : chosen || isCurrent ? 1 : 0.55,
                        d,
                        fillOpacity: chosen ? 0.1 : 0.04,
                      }}
                      transition={{
                        pathLength: tr(DUR.cinematic),
                        opacity: tr(DUR.slow),
                        fillOpacity: tr(DUR.slow),
                        d: reduced ? { duration: 0 } : { duration: DUR.slow, ease: EASE.inOut },
                      }}
                      fill={ACCENT}
                      stroke={ACCENT}
                      strokeWidth={chosen ? 3 : 2.25}
                      filter={chosen ? `url(#${uid}-glow)` : undefined}
                    />
                    {isCurrent && !reduced && (
                      <motion.path
                        key={`light-${k}`}
                        d={d}
                        fill="none"
                        stroke={GLACIER}
                        strokeWidth={4}
                        filter={`url(#${uid}-glow)`}
                        initial={{ pathLength: 0.1, pathOffset: 0, opacity: 0 }}
                        animate={{ pathOffset: 0.9, opacity: [0, 1, 1, 0] }}
                        transition={{
                          pathOffset: { duration: 1.3, ease: EASE.inOut, delay: 0.25 },
                          opacity: { duration: 1.3, times: [0, 0.12, 0.82, 1], delay: 0.25 },
                        }}
                      />
                    )}
                  </g>
                );
              })}

            {mode === "compare" &&
              sc.best.map((c) => {
                const d = loopPath(c.map(posOf));
                return (
                  <motion.path
                    key={`${scenario}-best-${c.join()}`}
                    initial={{ pathLength: 0, opacity: 0, d }}
                    animate={{ pathLength: 1, opacity: 1, d }}
                    transition={{ pathLength: tr(DUR.cinematic), opacity: tr(DUR.base), d: tr(DUR.slow) }}
                    fill={ACCENT}
                    fillOpacity={0.1}
                    stroke={ACCENT}
                    strokeWidth={3}
                    filter={`url(#${uid}-glow)`}
                  />
                );
              })}

            {mode !== "watch" &&
              userCycles.map((c) => {
                const d = loopPath(c.map(posOf));
                return (
                  <motion.path
                    key={`${scenario}-user-${c.join()}`}
                    initial={{ opacity: 0, d }}
                    animate={{ opacity: 1, d }}
                    transition={{ opacity: tr(DUR.slow), d: tr(DUR.slow) }}
                    fill={GLACIER}
                    fillOpacity={mode === "try" ? 0.05 : 0}
                    stroke={GLACIER}
                    strokeWidth={1.75}
                    strokeDasharray="4 4"
                  />
                );
              })}

            {/* The loop being built */}
            {mode === "try" && sel.length >= 1 && (
              <g fill="none">
                {openPath(sel.map(posOf)).map((d, i) => {
                  const ok = canGive(sc.pairs[sel[i]], sc.pairs[sel[i + 1]]);
                  return (
                    <motion.path
                      key={`sel-${sel[i]}-${sel[i + 1]}`}
                      d={d}
                      stroke={ok ? GLACIER : POM}
                      strokeWidth={2}
                      strokeDasharray="4 4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.95 }}
                      transition={tr(DUR.base)}
                    />
                  );
                })}
                {sel.length >= 2 && (
                  <path
                    d={openPath([posOf(sel[sel.length - 1]), posOf(sel[0])])[0]}
                    stroke={
                      canGive(sc.pairs[sel[sel.length - 1]], sc.pairs[sel[0]]) ? GLACIER : POM
                    }
                    strokeOpacity={0.45}
                    strokeWidth={1.5}
                    strokeDasharray="2 5"
                  />
                )}
              </g>
            )}
          </g>

          {/* Pairs */}
          <g>
            {sc.pairs.map((p) => (
              <PairNode
                key={`${scenario}-${p.id}`}
                p={p}
                at={posOf(p.id)}
                r={R}
                look={nodeLook(p.id)}
                delay={Math.min(p.id * STAGGER.node, STAGGER.nodeMax)}
                reduced={reduced}
                shakeKey={invalidKey}
                glowId={`${uid}-soft`}
              />
            ))}
          </g>
        </svg>

        {/* Legend: which half is which */}
        <div className="t-small pointer-events-none absolute top-0 left-0 flex items-center gap-2 text-mist">
          <span>{t.labels.patient}</span>
          <svg width="24" height="24" viewBox="-12 -12 24 24" aria-hidden>
            <path d="M0 -10A10 10 0 0 0 0 10Z" fill={PATIENT_FILL} stroke={GLACIER} strokeOpacity={0.4} />
            <path d="M0 -10A10 10 0 0 1 0 10Z" fill={DONOR_FILL} stroke={GLACIER} strokeOpacity={0.4} />
          </svg>
          <span className="text-kidney">{t.labels.donor}</span>
          <svg width="14" height="14" viewBox="-7 -7 14 14" aria-hidden className="ml-2">
            <path d="M0 -5L5 0L0 5L-5 0Z" fill="#F24E6E" />
          </svg>
          <span>{tx.antibodies}</span>
        </div>

        {/* Keyboard and touch targets for Try it */}
        {mode === "try" &&
          sc.pairs.map((p) => {
            const at = posOf(p.id);
            const hit = Math.max(44, R * 2 + 6);
            const si = sel.indexOf(p.id);
            const label = [
              tx.node(p.id + 1, p.patient, p.donor) + (p.antibodies?.length ? `, ${tx.antibodies}` : ""),
              si >= 0 ? tx.selected(si + 1) : "",
              userNodes.has(p.id) ? tx.inLoop : "",
            ]
              .filter(Boolean)
              .join(", ");
            return (
              <button
                key={`${scenario}-btn-${p.id}`}
                type="button"
                aria-label={label}
                aria-pressed={si >= 0}
                onClick={() => clickNode(p.id)}
                onPointerEnter={() => setHover(p.id)}
                onPointerLeave={() => setHover((h) => (h === p.id ? null : h))}
                onFocus={() => setHover(p.id)}
                onBlur={() => setHover((h) => (h === p.id ? null : h))}
                className="absolute cursor-pointer rounded-full transition-[left,top] duration-[420ms] ease-[cubic-bezier(.65,0,.35,1)]"
                style={{ left: at.x - hit / 2, top: at.y - hit / 2, width: hit, height: hit }}
              />
            );
          })}

        {/* Compare: result sheets dock right on large screens */}
        {mode === "compare" && isLg && (
          <motion.div
            className="absolute top-0 right-0 w-[280px]"
            initial={{ opacity: 0, x: reduced ? 0 : 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={tr(DUR.slow)}
          >
            {result}
          </motion.div>
        )}
      </div>

      {/* Bottom controls per mode */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: reduced ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: DUR.base, ease: EASE.out }}
          className="flex flex-col gap-3"
        >
          {mode === "watch" && (
            <>
              <Note className="min-h-[4.5rem]">
                <div aria-live="polite">
                  <motion.p
                    key={`${scenario}-${k}-${lang}`}
                    className="t-small text-glacier"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: DUR.quick }}
                  >
                    {caption}
                  </motion.p>
                </div>
              </Note>
              <StepBar s={s} keyEvents={keyEvents} />
            </>
          )}

          {mode === "try" && (
            <>
              <motion.p
                key={showInvalid ? `bad-${invalidKey}` : "hint"}
                aria-live="polite"
                className={cn("t-small min-h-[2.6rem]", showInvalid ? "text-pom" : "text-mist")}
                initial={{ opacity: 0 }}
                animate={showInvalid && !reduced ? { opacity: 1, x: [0, -4, 4, -2, 2, 0] } : { opacity: 1 }}
                transition={{ duration: DUR.slow, ease: EASE.out }}
              >
                {tryLine}
              </motion.p>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="seed" disabled={sel.length < 2} onClick={confirm}>
                  {t.labels.confirm}
                </Button>
                <Button variant="erase" disabled={!sel.length && !userCycles.length} onClick={clearAll}>
                  <Eraser size={17} strokeWidth={1.75} aria-hidden />
                  {t.controls.clear}
                </Button>
                <div className="ml-auto flex items-baseline gap-2" aria-live="polite">
                  <motion.span
                    key={userT}
                    className="t-data text-3xl text-glacier"
                    initial={{ opacity: 0.3 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: DUR.base }}
                  >
                    {fmt(lang, userT)}
                  </motion.span>
                  <span className="t-small text-mist">{tx.score}</span>
                </div>
              </div>
            </>
          )}

          {mode === "compare" && (
            <>
              {!isLg && result}
              <div className="t-small flex flex-wrap items-center gap-x-5 gap-y-1 text-mist" aria-hidden>
                <span className="flex items-center gap-2">
                  <svg width="28" height="6" aria-hidden>
                    <line x1="1" y1="3" x2="27" y2="3" stroke={ACCENT} strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  {t.controls.optimal}
                </span>
                <span className="flex items-center gap-2">
                  <svg width="28" height="6" aria-hidden>
                    <line x1="1" y1="3" x2="27" y2="3" stroke={GLACIER} strokeWidth="1.75" strokeDasharray="4 4" />
                  </svg>
                  {t.controls.yours}
                </span>
              </div>
              {matched && <p className="t-small text-kidney">{tx.matched}</p>}
              <p className="t-small measure text-mist">{tx.honest}</p>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/** A pair drawn as a split disc: patient half (left, Ink) and donor half (right, rose tint). */
function PairNode({
  p,
  at,
  r,
  look,
  delay,
  reduced,
  shakeKey,
  glowId,
}: {
  p: Pair;
  at: Pt;
  r: number;
  look: NodeLook;
  delay: number;
  reduced: boolean;
  shakeKey: number;
  glowId: string;
}) {
  const ringColor = look.ring === "accent" ? ACCENT : look.ring === "none" ? GLACIER : GLACIER;
  const ringOpacity = look.ring === "none" ? (look.hot ? 0.7 : 0.28) : 1;
  const ringWidth = look.ring === "none" ? 1 : look.ring === "dashed" ? 1.75 : 2;
  const fs = (txt: string) => (txt.length > 1 ? r * 0.5 : r * 0.66);
  return (
    <motion.g
      initial={{ opacity: 0, scale: reduced ? 1 : 0.3, x: at.x, y: at.y }}
      animate={{ opacity: look.dim ? 0.38 : 1, scale: 1, x: at.x, y: at.y }}
      transition={{
        opacity: { duration: reduced ? DUR.quick : DUR.base, delay },
        scale: { duration: reduced ? 0 : DUR.slow, ease: EASE.out, delay },
        x: reduced ? { duration: 0 } : { duration: DUR.slow, ease: EASE.inOut },
        y: reduced ? { duration: 0 } : { duration: DUR.slow, ease: EASE.inOut },
      }}
    >
      <motion.g
        key={look.shake ? `shake-${shakeKey}` : "still"}
        animate={look.shake && !reduced ? { x: [0, -3, 3, -2, 2, 0] } : { x: 0 }}
        transition={{ duration: DUR.slow, ease: EASE.out }}
      >
        <motion.circle
          r={r + 6}
          fill={ACCENT}
          filter={`url(#${glowId})`}
          initial={false}
          animate={{ opacity: look.glow ? 0.45 : 0 }}
          transition={{ duration: DUR.slow }}
        />
        <path d={`M0 ${-r}A${r} ${r} 0 0 0 0 ${r}Z`} fill={PATIENT_FILL} />
        <path d={`M0 ${-r}A${r} ${r} 0 0 1 0 ${r}Z`} fill={DONOR_FILL} />
        <line x1={0} y1={-r + 3} x2={0} y2={r - 3} stroke={GLACIER} strokeOpacity={0.16} />
        <circle
          r={r}
          fill="none"
          stroke={ringColor}
          strokeOpacity={ringOpacity}
          strokeWidth={ringWidth}
          strokeDasharray={look.ring === "dashed" ? "4 4" : undefined}
          style={{ transition: "stroke var(--base) var(--ease-out), stroke-opacity var(--base) var(--ease-out)" }}
        />
        <text
          x={-r * 0.45}
          dy="0.36em"
          textAnchor="middle"
          fontSize={fs(p.patient)}
          fontWeight={700}
          fill={GLACIER}
          aria-hidden
        >
          {p.patient}
        </text>
        <text
          x={r * 0.45}
          dy="0.36em"
          textAnchor="middle"
          fontSize={fs(p.donor)}
          fontWeight={700}
          fill={ACCENT}
          aria-hidden
        >
          {p.donor}
        </text>
        <text
          y={r + 14}
          textAnchor="middle"
          fontSize={11}
          fontWeight={650}
          fill={MIST}
          style={{ fontVariantNumeric: "tabular-nums" }}
          aria-hidden
        >
          {p.id + 1}
        </text>
        {/* Sensitised patient: antibodies can reject some donors even when blood types fit. */}
        {p.antibodies && p.antibodies.length > 0 && (
          <path
            transform={`translate(${-r * 0.78} ${r * 0.78})`}
            d="M0 -5.5L5.5 0L0 5.5L-5.5 0Z"
            fill="#F24E6E"
            stroke="#0F1730"
            strokeWidth={1.5}
          />
        )}
        {look.badge > 0 && (
          <g transform={`translate(${r * 0.78} ${-r * 0.78})`}>
            <circle r={8.5} fill={GLACIER} />
            <text dy="0.36em" textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#0F1730" aria-hidden>
              {look.badge}
            </text>
          </g>
        )}
      </motion.g>
    </motion.g>
  );
}

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { LabProps } from "../registry";
import { kmeans, makeSignals, reach } from "../../algorithms/kmeans";
import { fmt, useI18n } from "../../i18n/I18n";
import { useReducedMotion } from "../../motion/hooks";
import { DUR, EASE } from "../../motion/tokens";
import { MousePointerClick, RotateCcw } from "lucide-react";
import { Button, VersusMark } from "../../ui/Button";
import { Note, ResultStack } from "../../ui/Result";
import { StepBar } from "../../ui/StepBar";
import { Tabs } from "../../ui/Tabs";
import { useStepper } from "../../ui/useStepper";
import { K, RADIUS, RULE, START, nearest, type XY } from "./model";
import { QuakeMap } from "./QuakeMap";
import { Seismo } from "./Seismo";
import { TEXT } from "./text";
import { useLabMode, type Mode } from "./useLabMode";
import "./lab.css";

interface Frame {
  /** index of the iteration whose centres are shown */
  c: number;
  /** index of the iteration whose assignment colours the signals, -1 = none yet */
  a: number;
  kind: "init" | "assign" | "move";
}

export default function Lab({ storyStep, active }: LabProps) {
  const { t, lang } = useI18n();
  const tx = TEXT[lang];
  const reduced = useReducedMotion();
  const { mode, setMode } = useLabMode(storyStep);

  // ---------- Algorithm ----------
  const points = useMemo(() => makeSignals(160, 11), []);
  const hist = useMemo(() => kmeans(points, K, 5), [points]);
  const H = hist.length;
  /** Each iteration has two sub-steps: assign (signals recolour) and move (pins glide). */
  const frames = useMemo(() => {
    const f: Frame[] = [{ c: 0, a: -1, kind: "init" }];
    for (let i = 0; i < H; i++) {
      f.push({ c: i, a: i, kind: "assign" });
      if (i < H - 1) f.push({ c: i + 1, a: i, kind: "move" });
    }
    return f;
  }, [H]);
  const total = frames.length - 1;
  const final = hist[H - 1];

  // ---------- Watch ----------
  const s = useStepper(total, 900);
  const { goTo, pause } = s;
  useEffect(() => {
    if (!active) pause();
  }, [active, pause]);
  // Story steps jump to the phase they describe: start, first assignment, convergence.
  useEffect(() => {
    if (mode !== "watch" || storyStep < 1 || storyStep > 3) return;
    goTo(storyStep === 1 ? 0 : storyStep === 2 ? 1 : total);
  }, [storyStep, mode, goTo, total]);

  const frame = frames[Math.min(s.index, total)];
  const watchCenters = hist[frame.c].centers;
  const trails = useMemo(
    () => Array.from({ length: K }, (_, team) => hist.slice(0, frame.c + 1).map((h) => h.centers[team])),
    [hist, frame.c],
  );
  const caption =
    frame.kind === "init"
      ? tx.capInit
      : frame.kind === "move"
        ? tx.capMove(frame.a + 1)
        : s.index === total
          ? tx.capDone(H)
          : tx.capAssign(frame.a + 1);

  // ---------- Try it ----------
  const [teams, setTeams] = useState<XY[]>(START);
  const moveTeam = useCallback((i: number, p: XY) => setTeams((ts) => ts.map((x, k) => (k === i ? p : x))), []);
  const mineAssign = useMemo(() => nearest(points, teams), [points, teams]);
  const mineReach = useMemo(() => reach(points, teams, RADIUS), [points, teams]);

  // ---------- Compare ----------
  const ruleReach = useMemo(() => reach(points, RULE, RADIUS), [points]);
  const kmReach = useMemo(() => reach(points, final.centers, RADIUS), [points, final]);
  const matched = mineReach >= kmReach - 1e-6;
  const beat = mineReach > kmReach + 0.005;

  const tabs: { id: Mode; label: string }[] = [
    { id: "watch", label: t.controls.watch },
    { id: "try", label: t.controls.tryIt },
    { id: "compare", label: t.controls.compare },
  ];
  const pct = (v: number) => `${fmt(lang, v * 100, 0)}%`;
  const mapCommon = { points, reduced, label: tx.mapLabel, team: tx.team, pinAria: tx.pinAria, className: "absolute inset-0" };

  return (
    <div className="flex h-full min-h-[520px] flex-col gap-3 p-4 md:gap-4 md:p-6">
      {/* Top row */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <Tabs tabs={tabs} value={mode} onChange={setMode} label={t.controls.modes} />
        <span className="t-small text-right text-mist max-sm:hidden">{t.ch.quake.algorithm}</span>
      </div>

      {/* Chapter motif: seismograph trace */}
      <Seismo active={active} reduced={reduced} />

      {/* Visual + floating panel */}
      <div className="relative flex flex-col gap-3 lg:min-h-0 lg:flex-1">
        <div className="relative aspect-[4/3] w-full lg:aspect-auto lg:min-h-0 lg:flex-1">
          {mode === "watch" && (
            <QuakeMap {...mapCommon} centers={watchCenters} assign={frame.a >= 0 ? hist[frame.a].assign : null} trails={trails} />
          )}
          {mode === "try" && (
            <QuakeMap
              {...mapCommon}
              label={`${tx.mapLabel} ${t.labels.quakeHint}`}
              centers={teams}
              assign={mineAssign}
              dimOutside
              draggable
              onMove={moveTeam}
            />
          )}
          {mode === "compare" && (
            <QuakeMap {...mapCommon} centers={final.centers} assign={final.assign} ghosts={teams} dimOutside />
          )}
          <AnimatePresence>
            {mode === "compare" && matched && (
              <motion.div
                key="pulse"
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[20px] border-2 border-[var(--accent)]"
                initial={{ opacity: 0.9, scale: 1 }}
                animate={{ opacity: 0, scale: reduced ? 1 : 1.04 }}
                transition={{ duration: DUR.slow * 2, ease: EASE.out }}
              />
            )}
          </AnimatePresence>
        </div>

        {mode === "watch" && (
          <Note className="flex flex-col gap-3 lg:absolute lg:right-0 lg:bottom-0 lg:max-w-[20rem]">
            <p className="t-small text-glacier" aria-live="polite">
              {caption}
            </p>
            <Sparkline values={hist.map((h) => h.inertia)} current={frame.a} label={tx.spread} />
          </Note>
        )}
        {mode === "try" && (
          <Note className="flex items-center gap-4 lg:absolute lg:right-0 lg:bottom-0 lg:max-w-[20rem]">
            <span className="font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--accent)] tabular-nums" aria-live="polite">
              {pct(mineReach)}
            </span>
            <span className="t-small text-glacier">{t.labels.reach}</span>
          </Note>
        )}
        {mode === "compare" && (
          <ResultStack
            className="lg:absolute lg:right-0 lg:bottom-0 lg:w-[18rem]"
            title={t.labels.reach}
            matched={matched}
            rows={[
              { label: t.controls.yours, value: pct(mineReach), bar: mineReach, kind: "yours" },
              { label: t.controls.greedy, value: pct(ruleReach), bar: ruleReach, kind: "baseline" },
              { label: t.controls.optimal, value: pct(kmReach), bar: kmReach, kind: "optimal" },
            ]}
          />
        )}
      </div>

      {/* Bottom controls */}
      {mode === "watch" && <StepBar s={s} keyEvents={[1, total]} />}
      {mode === "try" && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <p className="t-small min-w-0 flex-1 basis-56 text-mist">
            {t.labels.quakeHint} {tx.reachNote}
          </p>
          <div className="flex items-center gap-4">
            <Button variant="erase" onClick={() => setTeams(START)}>
              <RotateCcw size={17} strokeWidth={1.75} aria-hidden />
              {tx.restart}
            </Button>
            <Button variant="versus" onClick={() => setMode("compare")}>
              <VersusMark />
              {tx.compareCta}
            </Button>
          </div>
        </div>
      )}
      {mode === "compare" && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <div className="flex min-w-0 flex-1 basis-56 flex-col gap-1">
            <p className="t-small text-glacier" aria-live="polite">
              {beat ? tx.beat : matched ? tx.matched : tx.ruleNote}
            </p>
            {(beat || matched) && <p className="t-small text-mist">{tx.ruleNote}</p>}
          </div>
          <Button variant="bead" onClick={() => setMode("try")}>
            <MousePointerClick size={18} strokeWidth={1.75} aria-hidden />
            {t.controls.tryIt}
          </Button>
        </div>
      )}
    </div>
  );
}

/** Tiny inertia sparkline: how tight the zones are, iteration by iteration. */
function Sparkline({ values, current, label }: { values: number[]; current: number; label: string }) {
  const w = 132;
  const h = 34;
  const max = Math.max(...values);
  const min = Math.min(...values);
  const x = (i: number) => 4 + (i / Math.max(1, values.length - 1)) * (w - 8);
  const y = (v: number) => 4 + (1 - (v - min) / Math.max(1e-9, max - min)) * (h - 8);
  const all = values.map((v, i) => `${x(i)},${y(v)}`).join(" ");
  const done = values
    .slice(0, current + 1)
    .map((v, i) => `${x(i)},${y(v)}`)
    .join(" ");
  return (
    <div className="flex items-center gap-3">
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden className="shrink-0">
        <polyline points={all} fill="none" stroke="#EEF3FF" strokeOpacity={0.18} strokeWidth={1.5} strokeLinejoin="round" />
        {current >= 0 && (
          <>
            <polyline points={done} fill="none" stroke="var(--accent)" strokeWidth={1.75} strokeLinejoin="round" />
            <circle cx={x(current)} cy={y(values[current])} r={3.2} fill="var(--accent)" />
          </>
        )}
      </svg>
      <span className="t-small text-[0.78rem] leading-snug text-mist">{label}</span>
    </div>
  );
}

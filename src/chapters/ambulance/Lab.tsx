import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { LabProps } from "../registry";
import { coverage, dijkstra, pathTo, placeStations, type Coverage } from "../../algorithms/ambulance";
import { fmt, useI18n } from "../../i18n/I18n";
import { useMediaQuery, useReducedMotion } from "../../motion/hooks";
import { DUR, EASE } from "../../motion/tokens";
import { Eraser, MousePointerClick } from "lucide-react";
import { Button, VersusMark } from "../../ui/Button";
import { Note, ResultStack } from "../../ui/Result";
import { StepBar } from "../../ui/StepBar";
import { Tabs } from "../../ui/Tabs";
import { useStepper } from "../../ui/useStepper";
import { CityMap } from "./CityMap";
import { BAND_ALPHA, BAND_FILL, BANDS, N, city, refine, ruleOfThumb } from "./model";
import { TEXT } from "./text";
import { useLabMode, type Mode } from "./useLabMode";
import "./lab.css";

const WAVE_STEPS = 36;

export default function Lab({ storyStep, active }: LabProps) {
  const { t, lang } = useI18n();
  const tx = TEXT[lang];
  const reduced = useReducedMotion();
  const tilt = useMediaQuery("(min-width: 768px)") && !reduced;
  const { mode, setMode } = useLabMode(storyStep);

  // ---------- Algorithm (computed once: greedy + swap refinement, about 50-150 ms on 18x12) ----------
  const algo = useMemo(() => refine(placeStations(city, 3, 1)), []);
  const algoRun = useMemo(() => dijkstra(city, algo), [algo]);
  const rank = useMemo(() => {
    const r = new Int32Array(N).fill(N + 1);
    algoRun.order.forEach((cell, k) => (r[cell] = k));
    return r;
  }, [algoRun]);
  const settled = algoRun.order.length;
  const batch = Math.ceil(settled / WAVE_STEPS);
  const waveSteps = Math.ceil(settled / batch);
  const total = waveSteps + 1;
  const mid = Math.round(waveSteps / 2);
  const slowest = useMemo(() => {
    let best = -1;
    for (let i = 0; i < N; i++) {
      if (!Number.isFinite(algoRun.dist[i]) || !city.population[i]) continue;
      if (best < 0 || algoRun.dist[i] > algoRun.dist[best]) best = i;
    }
    return best;
  }, [algoRun]);
  const route = useMemo(() => pathTo(algoRun.prev, slowest), [algoRun, slowest]);

  // ---------- Watch ----------
  const s = useStepper(total, 420);
  const { goTo, play, pause } = s;
  const activeRef = useRef(active);
  activeRef.current = active;
  useEffect(() => {
    if (!active) pause();
  }, [active, pause]);
  useEffect(() => {
    if (mode !== "watch" || storyStep < 1 || storyStep > 3) return;
    goTo(storyStep === 1 ? 1 : storyStep === 2 ? mid : total);
    if (storyStep === 1 && !reduced && activeRef.current) play();
  }, [storyStep, mode, goTo, play, mid, total, reduced]);

  const litCount = s.index === 0 ? 0 : Math.min(settled, s.index * batch);
  const frontFrom = s.index === 0 ? 0 : Math.min(settled, (s.index - 1) * batch);
  const showRoute = s.index >= total;
  const farthest = litCount > 0 ? algoRun.dist[algoRun.order[litCount - 1]] : 0;
  const caption =
    s.index === 0
      ? tx.capStart
      : showRoute
        ? tx.capRoute(fmt(lang, algoRun.dist[slowest], 1))
        : tx.capWave(litCount, settled, fmt(lang, farthest, 1));

  // ---------- Try it ----------
  const [mine, setMine] = useState<number[]>([]);
  const toggle = useCallback((cell: number) => {
    setMine((m) => (m.includes(cell) ? m.filter((c) => c !== cell) : m.length >= 3 ? m : [...m, cell]));
  }, []);
  const mineRun = useMemo(() => (mine.length ? dijkstra(city, mine) : null), [mine]);
  const mineCov = useMemo(() => coverage(city, mine), [mine]);

  // ---------- Compare ----------
  const rule = useMemo(() => ruleOfThumb(), []);
  const ruleCov = useMemo(() => coverage(city, rule), [rule]);
  const algoCov = useMemo(() => coverage(city, algo), [algo]);
  const matched = mine.length > 0 && mineCov.mean <= algoCov.mean + 1e-6;
  const beat = mine.length > 0 && mineCov.mean < algoCov.mean - 0.05;

  const tabs: { id: Mode; label: string }[] = [
    { id: "watch", label: t.controls.watch },
    { id: "try", label: t.controls.tryIt },
    { id: "compare", label: t.controls.compare },
  ];
  const min = t.labels.minutes;
  const fmtMin = (v: number) => (Number.isFinite(v) ? `${fmt(lang, v, 1)} ${min}` : "—");
  const fmtPct = (v: number) => `${fmt(lang, v * 100, 0)}%`;
  const row = (label: string, c: Coverage, kind: "yours" | "optimal" | "baseline", empty = false) => ({
    label,
    kind,
    bar: empty ? 0 : c.within,
    value: empty ? (
      "—"
    ) : (
      <span className="inline-flex items-baseline gap-3">
        <span>{fmtMin(c.mean)}</span>
        <span className="text-[0.85rem] text-mist">{fmtPct(c.within)}</span>
      </span>
    ),
  });

  const mapProps = { active, reduced, tilt, label: tx.mapLabel, stationLabel: tx.station };

  return (
    <div className="flex h-full min-h-[520px] flex-col gap-3 p-4 md:gap-4 md:p-6">
      {/* Top row */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <Tabs tabs={tabs} value={mode} onChange={setMode} label={t.controls.modes} />
        <span className="t-small max-w-[22ch] text-right text-mist max-sm:hidden">{t.ch.ambulance.algorithm}</span>
      </div>

      {/* Isochrone legend */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <span className="t-small text-mist">{tx.legend}</span>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {BANDS.map((b, k) => (
            <span key={b} className="t-data inline-flex items-center gap-1.5 text-[0.8rem] text-glacier">
              <span
                className="inline-block size-3 rounded-[4px]"
                style={{ background: BAND_FILL[k], opacity: BAND_ALPHA[k] }}
              />
              {b}
            </span>
          ))}
          <span className="t-small text-mist">{min}</span>
        </div>
      </div>

      {/* Visual + floating panel */}
      <div className="relative flex flex-col gap-3 lg:min-h-0 lg:flex-1">
        <div className="relative aspect-[768/528] w-full lg:aspect-auto lg:min-h-0 lg:flex-1">
          {mode === "watch" && (
            <CityMap
              {...mapProps}
              dist={algoRun.dist}
              rank={rank}
              litCount={litCount}
              frontFrom={frontFrom}
              stations={algo}
              route={showRoute ? route : null}
              routeLabel={tx.route}
              className="absolute inset-0"
            />
          )}
          {mode === "try" && (
            <CityMap
              {...mapProps}
              dist={mineRun?.dist ?? null}
              stations={mine}
              interactive
              onToggle={toggle}
              label={`${tx.mapLabel} ${t.labels.placeHint} ${tx.mapKeys}`}
              className="absolute inset-0"
            />
          )}
          {mode === "compare" && (
            <CityMap
              {...mapProps}
              dist={algoRun.dist}
              stations={algo}
              ghosts={mine}
              ghostLabel={tx.yourStation}
              className="absolute inset-0"
            />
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
          <Note className="lg:absolute lg:bottom-0 lg:left-0 lg:max-w-[21rem]">
            <p className="t-small text-glacier" aria-live="polite">
              {caption}
            </p>
          </Note>
        )}
        {mode === "try" && (
          <Note className="lg:absolute lg:bottom-0 lg:left-0 lg:w-[21rem]">
            <div aria-live="polite" className="grid grid-cols-3 gap-3">
              <Stat label={t.labels.meanTime} value={mine.length ? fmtMin(mineCov.mean) : "—"} accent />
              <Stat label={t.labels.worstTime} value={mine.length ? fmtMin(mineCov.worst) : "—"} />
              <Stat label={t.labels.within8} value={mine.length ? fmtPct(mineCov.within) : "—"} />
            </div>
          </Note>
        )}
        {mode === "compare" && (
          <ResultStack
            className="lg:absolute lg:bottom-0 lg:left-0 lg:w-[20rem]"
            title={`${t.labels.meanTime}, ${t.labels.within8}`}
            matched={matched}
            rows={[
              row(t.controls.yours, mineCov, "yours", !mine.length),
              row(t.controls.greedy, ruleCov, "baseline"),
              row(t.controls.optimal, algoCov, "optimal"),
            ]}
          />
        )}
      </div>

      {/* Bottom controls */}
      {mode === "watch" && <StepBar s={s} keyEvents={[1, mid, total]} />}
      {mode === "try" && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <p className="t-small min-w-0 flex-1 basis-56 text-mist" aria-live="polite">
            {mine.length === 0 ? `${tx.tryEmpty} ${t.labels.placeHint}` : mine.length >= 3 ? tx.tryFull : t.labels.placeHint}
          </p>
          <div className="flex items-center gap-4">
            <Button variant="erase" onClick={() => setMine([])} disabled={!mine.length}>
              <Eraser size={17} strokeWidth={1.75} aria-hidden />
              {t.controls.clear}
            </Button>
            <Button variant="versus" onClick={() => setMode("compare")} disabled={!mine.length}>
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
              {!mine.length ? tx.noYours : beat ? tx.beat : matched ? tx.matched : tx.ruleNote}
            </p>
            <p className="t-small text-mist">
              {mine.length && (beat || matched) ? `${tx.ruleNote} ` : ""}
              {tx.barNote}
            </p>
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

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <span className={accent ? "t-data text-lg text-[var(--accent)]" : "t-data text-lg text-glacier"}>{value}</span>
      <span className="t-small text-[0.78rem] leading-snug text-mist">{label}</span>
    </div>
  );
}

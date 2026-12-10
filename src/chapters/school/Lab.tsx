import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import type { LabProps } from "../registry";
import { fmt, useI18n } from "../../i18n/I18n";
import { SCHOOL_NAMES } from "../../i18n/strings";
import { useMediaQuery } from "../../motion/hooks";
import { DUR, EASE, STAGGER } from "../../motion/tokens";
import { Tabs } from "../../ui/Tabs";
import { Eraser, Shuffle } from "lucide-react";
import { Button } from "../../ui/Button";
import { StepBar } from "../../ui/StepBar";
import { useStepper } from "../../ui/useStepper";
import { Note, ResultStack } from "../../ui/Result";
import { cn } from "../../ui/cn";
import { blockingPairs } from "../../algorithms/galeShapley";
import { svgId, useBoxSize, useLabMode, usePauseWhenHidden, useStoryPlayback, type Mode } from "../kidney/kit";
import { SCHOOL_TEXT, STUDENT_NAMES } from "./text";
import { SEEDS, buildSchoolScenario, toMatch } from "./model";
import { blockEdge, pillEnd, ribbon, schoolLayout } from "./layout";

const ACCENT = "#C3A6FF";
const GLACIER = "#EEF3FF";
const POM = "#F24E6E";

interface RibbonSpec {
  key: string;
  d: string;
  color: string;
  opacity: number;
  width: number;
  glow?: boolean;
  dash?: string;
}

type Pill = "idle" | "seated" | "pending" | "actor" | "bumped" | "selected" | "free";

export default function Lab({ storyStep, active }: LabProps) {
  const { lang, t } = useI18n();
  const tx = SCHOOL_TEXT[lang];
  const uid = svgId(useId());
  const [mode, setMode, watching] = useLabMode(storyStep);
  const [scenario, setScenario] = useState(0);
  const sc = useMemo(() => buildSchoolScenario(scenario), [scenario]);
  const m = sc.market;
  const total = sc.steps.length;
  const nameOf = (s: string) => STUDENT_NAMES[lang][s] ?? s;
  const schoolName = (id: string) => SCHOOL_NAMES[lang][id] ?? id;

  // ---------- Watch ----------
  const raw = useStepper(total, 700);
  const reduced = raw.reduced;
  const phase = useCallback(
    (step: number): [number, number] | null => {
      if (step === 1) return [0, sc.firstBump];
      if (step === 2) return [sc.firstBump, sc.firstBump + 1];
      if (step === 3) return [total - 1, total];
      return null;
    },
    [sc, total],
  );
  const s = useStoryPlayback(raw, storyStep, watching && active, phase);
  usePauseWhenHidden(raw, active);
  const k = s.index;
  const snap = sc.snaps[Math.min(k, total)];
  const finished = k >= total;

  // ---------- Try it ----------
  const [mine, setMine] = useState<Record<string, { school: string; slot: number }>>({});
  const [picked, setPicked] = useState<string | null>(null);
  const [fullMsg, setFullMsg] = useState<{ school: string; key: number } | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const prefsOf = hover ?? pinned;

  useEffect(() => {
    if (!fullMsg) return;
    const id = window.setTimeout(() => setFullMsg(null), 2400);
    return () => window.clearTimeout(id);
  }, [fullMsg]);

  const userMatch = useMemo(() => toMatch(m, mine), [m, mine]);
  const userBlocking = useMemo(() => blockingPairs(m, userMatch), [m, userMatch]);
  const placed = Object.keys(mine).length;
  // Fairness only means something once everyone has a seat; until then empty seats "block" almost every pair.
  const complete = placed === m.students.length;

  const clickStudent = (st: string) => {
    if (mode !== "try") {
      setPinned((p) => (p === st ? null : st));
      return;
    }
    setFullMsg(null);
    if (mine[st]) {
      setMine((cur) => {
        const next = { ...cur };
        delete next[st];
        return next;
      });
      setPicked(null);
      return;
    }
    setPicked((p) => (p === st ? null : st));
  };

  const freeSlot = (school: string) => {
    const seats = m.schools.find((x) => x.id === school)?.seats ?? 0;
    const taken = new Set(Object.values(mine).filter((v) => v.school === school).map((v) => v.slot));
    for (let i = 0; i < seats; i++) if (!taken.has(i)) return i;
    return -1;
  };

  const clickSchool = (school: string) => {
    if (!picked) return;
    const slot = freeSlot(school);
    if (slot < 0) {
      setFullMsg({ school, key: Date.now() });
      return;
    }
    setMine((cur) => ({ ...cur, [picked]: { school, slot } }));
    setPicked(null);
  };

  const clearAll = () => {
    setMine({});
    setPicked(null);
    setFullMsg(null);
  };

  const newScenario = () => {
    setScenario((i) => (i + 1) % SEEDS.length);
    clearAll();
    setPinned(null);
    raw.reset();
  };

  // ---------- Geometry ----------
  const isLg = useMediaQuery("(min-width: 1024px)");
  const [boxRef, size] = useBoxSize<HTMLDivElement>({ w: 680, h: 440 });
  const panel = mode === "compare" && isLg ? 300 : 0;
  const L = useMemo(() => schoolLayout(m, size.w, size.h, panel), [m, size.w, size.h, panel]);
  const toSlot = (st: string, school: string, slot: number) =>
    ribbon(pillEnd(L.students[st]), { x: L.slots[school][slot].x - L.slotR - 1, y: L.slots[school][slot].y });
  const toBlock = (st: string, school: string) => ribbon(pillEnd(L.students[st]), blockEdge(L.schools[school]));

  // ---------- What to draw ----------
  const finalSeats = sc.snaps[total].seat;

  const ribbons: RibbonSpec[] = [];
  const dashed: RibbonSpec[] = [];
  const filled: Record<string, string> = {}; // "school:slot" -> colour
  let unfairToShow: [string, string][] = [];

  if (mode === "watch") {
    for (const st of m.students) {
      const seat = snap.seat[st];
      if (!seat) continue;
      ribbons.push({
        key: `${scenario}-${st}-${seat.attempt}`,
        d: toSlot(st, seat.school, seat.slot),
        color: ACCENT,
        opacity: finished ? 1 : 0.8,
        width: finished ? 2.25 : 1.75,
        glow: finished,
      });
      filled[`${seat.school}:${seat.slot}`] = ACCENT;
    }
    if (snap.pending) {
      const p = snap.pending;
      ribbons.push({
        key: `${scenario}-${p.student}-${p.attempt}`,
        d: toBlock(p.student, p.school),
        color: GLACIER,
        opacity: 0.95,
        width: 1.75,
      });
    }
  } else if (mode === "try") {
    for (const st of m.students) {
      const seat = mine[st];
      if (!seat) continue;
      dashed.push({
        key: `u-${scenario}-${st}-${seat.school}-${seat.slot}`,
        d: toSlot(st, seat.school, seat.slot),
        color: GLACIER,
        opacity: 0.95,
        width: 1.75,
        dash: "4 4",
      });
      filled[`${seat.school}:${seat.slot}`] = GLACIER;
    }
    // Unfair pairs are drawn only for a full match; then show each student's most wanted one if there are many.
    if (!complete) unfairToShow = [];
    else if (userBlocking.length <= 12) unfairToShow = userBlocking;
    else {
      const seen = new Set<string>();
      unfairToShow = userBlocking.filter(([st]) => (seen.has(st) ? false : (seen.add(st), true)));
    }
  } else {
    for (const st of m.students) {
      const seat = finalSeats[st];
      if (!seat) continue;
      ribbons.push({
        key: `${scenario}-${st}-${seat.attempt}`,
        d: toSlot(st, seat.school, seat.slot),
        color: ACCENT,
        opacity: 1,
        width: 2.25,
        glow: true,
      });
      filled[`${seat.school}:${seat.slot}`] = ACCENT;
    }
    unfairToShow = sc.naiveBlocking;
  }
  for (const [st, school] of unfairToShow)
    dashed.push({
      key: `b-${scenario}-${st}-${school}`,
      d: toBlock(st, school),
      color: POM,
      opacity: 0.85,
      width: 1.5,
      dash: "3 5",
    });

  const step = snap.step;
  const pillState = (st: string): Pill => {
    if (mode === "watch") {
      if (step && k > 0) {
        if (step.kind === "bump" && step.student === st) return "bumped";
        if (step.kind === "bump" ? step.by === st : step.student === st) return "actor";
      }
      if (snap.pending?.student === st) return "pending";
      return snap.seat[st] ? "seated" : "idle";
    }
    if (mode === "try") {
      if (picked === st) return "selected";
      return mine[st] ? "seated" : "free";
    }
    return finalSeats[st] ? "seated" : "idle";
  };

  // ---------- Captions ----------
  const caption = (() => {
    if (!step || k === 0) return tx.intro;
    const n = (x: string) => nameOf(x);
    const scn = schoolName(step.school);
    if (step.kind === "propose") return tx.propose(n(step.student), scn, m.studentPrefs[step.student].indexOf(step.school) + 1);
    if (step.kind === "accept") return tx.accept(n(step.student), scn);
    if (step.kind === "reject") return tx.reject(n(step.student), scn);
    return tx.bump(n(step.student), scn, n(step.by));
  })();
  const keyEvents = sc.steps.flatMap((x, i) => (x.kind === "bump" ? [i + 1] : []));

  const tryLine = fullMsg
    ? tx.full(schoolName(fullMsg.school))
    : picked
      ? tx.picked(nameOf(picked))
      : tx.hint;

  const naiveB = sc.naiveBlocking.length;
  const userB = userBlocking.length;
  const matched = complete && userB === 0;
  const maxB = Math.max(1, naiveB, complete ? userB : 0);
  const tabs: { id: Mode; label: string }[] = [
    { id: "watch", label: t.controls.watch },
    { id: "try", label: t.controls.tryIt },
    { id: "compare", label: t.controls.compare },
  ];
  const tr = (d: number) => (reduced ? { duration: Math.min(d, DUR.quick) } : { duration: d, ease: EASE.out });

  const result = (
    <div className="relative">
      {matched && !reduced && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -inset-1.5 rounded-[18px] border-2 border-school"
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: [0, 0.9, 0], scale: [1, 1.04, 1] }}
          transition={{ duration: DUR.slow * 2, ease: EASE.out }}
        />
      )}
      <ResultStack
        title={tx.compareTitle}
        matched={matched}
        rows={[
          { label: tx.naive, value: fmt(lang, naiveB), bar: naiveB / maxB, kind: "baseline" },
          {
            label: t.controls.yours,
            value: complete ? fmt(lang, userB) : tx.none,
            bar: complete ? userB / maxB : 0,
            kind: "yours",
          },
          { label: t.controls.optimal, value: tx.gsValue, bar: 0, kind: "optimal" },
        ]}
      />
    </div>
  );

  // A rejection or bump falls away in red, but only when the reader moved one step forward.
  // Scrubs, resets and back-steps just fade, so they never read as "everyone was rejected".
  const prevK = useRef(k);
  const fall = !reduced && k === prevK.current + 1;
  useEffect(() => {
    prevK.current = k;
  }, [k]);
  const ribbonVariants: Variants = {
    gone: (falling: boolean) =>
      falling
        ? { opacity: [1, 0.9, 0], y: [0, 6, 30], stroke: POM, transition: { duration: DUR.cinematic, ease: EASE.in } }
        : { opacity: 0, transition: { duration: DUR.quick } },
  };

  const ribbonTransition = {
    pathLength: tr(DUR.slow),
    opacity: tr(DUR.base),
    stroke: tr(DUR.base),
    strokeWidth: tr(DUR.base),
    d: reduced ? { duration: 0 } : { duration: DUR.slow, ease: EASE.inOut },
  };

  return (
    <div className="flex flex-col gap-4 p-4 sm:p-5 lg:h-full lg:gap-5 lg:p-6">
      {/* Top row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs tabs={tabs} value={mode} onChange={setMode} label={t.controls.modes} />
        <div className="flex items-center gap-4">
          <span className="t-small hidden max-w-[15rem] text-mist xl:inline">{t.ch.school.algorithm}</span>
          <Button variant="shuffle" onClick={newScenario}>
            <Shuffle size={17} strokeWidth={1.75} aria-hidden />
            {t.controls.random}
          </Button>
        </div>
      </div>

      {/* Visual */}
      <div
        ref={boxRef}
        className="relative aspect-[3/4] w-full sm:aspect-[4/3] lg:aspect-auto lg:min-h-0 lg:flex-1"
        onPointerLeave={() => setHover(null)}
      >
        {/* School blocks (under the ribbons) */}
        {m.schools.map((school) => {
          const r = L.schools[school.id];
          const free = school.seats - Object.values(mine).filter((v) => v.school === school.id).length;
          const open = mode === "try" && picked !== null && free > 0;
          const rank = prefsOf ? m.studentPrefs[prefsOf].indexOf(school.id) + 1 : 0;
          const shake = fullMsg?.school === school.id && !reduced;
          const body = (
            <>
              <span
                className="t-small absolute top-2.5 right-2.5 block leading-tight [overflow-wrap:break-word] text-glacier max-sm:text-[0.78rem]"
                style={{ left: L.nameX }}
              >
                {schoolName(school.id)}
              </span>
              <AnimatePresence>
                {rank > 0 && (
                  <motion.span
                    key={`${prefsOf}-${school.id}`}
                    aria-hidden
                    title={rank === 1 ? t.labels.first : undefined}
                    className={cn(
                      "t-data absolute right-2 bottom-2 grid size-[22px] place-items-center rounded-full text-[0.75rem]",
                      rank === 1 ? "bg-school text-ink" : "border border-glacier/25 bg-ink/70 text-glacier",
                    )}
                    initial={{ opacity: 0, scale: reduced ? 1 : 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: DUR.quick, delay: reduced ? 0 : (rank - 1) * STAGGER.list }}
                  >
                    {rank}
                  </motion.span>
                )}
              </AnimatePresence>
            </>
          );
          const cls = cn(
            "absolute overflow-hidden rounded-[14px] border text-left transition-[left,top,width,height,border-color,background-color] duration-[420ms] ease-[cubic-bezier(.65,0,.35,1)]",
            "bg-[linear-gradient(160deg,rgb(43_30_79/.55),rgb(15_23_48/.7))] shadow-[inset_0_1px_0_rgb(255_255_255/.08)]",
            open ? "cursor-pointer border-school/60" : "border-glacier/12",
            rank === 1 && "border-school/50",
          );
          const style = { left: r.x, top: r.y, width: r.w, height: r.h };
          return mode === "try" ? (
            <motion.button
              key={school.id}
              type="button"
              className={cls}
              style={style}
              aria-label={tx.school(schoolName(school.id), free, school.seats)}
              onClick={() => clickSchool(school.id)}
              animate={shake ? { x: [0, -4, 4, -2, 2, 0] } : { x: 0 }}
              transition={{ duration: DUR.slow, ease: EASE.out }}
            >
              {body}
            </motion.button>
          ) : (
            <div key={school.id} className={cls} style={style}>
              {body}
            </div>
          );
        })}

        {/* Ribbons and seats */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          viewBox={`0 0 ${size.w} ${size.h}`}
          role="img"
          aria-label={tx.diagram(m.students.length, m.schools.length)}
        >
          <defs>
            <filter id={`${uid}-glow`} x="-20%" y="-50%" width="140%" height="200%">
              <feGaussianBlur stdDeviation="3" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g fill="none" strokeLinecap="round" key={`${mode}-${scenario}`}>
            <AnimatePresence initial={false} custom={fall}>
              {ribbons.map((r) => (
                <motion.path
                  key={r.key}
                  custom={fall}
                  variants={ribbonVariants}
                  initial={{ pathLength: 0, opacity: 0, d: r.d }}
                  animate={{ pathLength: 1, opacity: r.opacity, d: r.d, stroke: r.color, strokeWidth: r.width, y: 0 }}
                  exit="gone"
                  transition={ribbonTransition}
                  filter={r.glow ? `url(#${uid}-glow)` : undefined}
                />
              ))}
            </AnimatePresence>
            {dashed.map((r) => (
              <motion.path
                key={r.key}
                d={r.d}
                stroke={r.color}
                strokeWidth={r.width}
                strokeDasharray={r.dash}
                initial={{ opacity: 0 }}
                animate={{ opacity: r.opacity, d: r.d }}
                transition={{ opacity: tr(DUR.base), d: tr(DUR.slow) }}
              />
            ))}
          </g>

          {/* Seat slots */}
          <g>
            {m.schools.flatMap((school) =>
              L.slots[school.id].map((p, i) => {
                const color = filled[`${school.id}:${i}`];
                return (
                  <motion.circle
                    key={`${school.id}-${i}`}
                    r={L.slotR}
                    initial={false}
                    animate={{
                      cx: p.x,
                      cy: p.y,
                      fill: color ?? "rgba(15,23,48,0.6)",
                      stroke: color ?? GLACIER,
                      strokeOpacity: color ? 1 : 0.35,
                    }}
                    transition={{ cx: tr(DUR.slow), cy: tr(DUR.slow), fill: tr(DUR.base), stroke: tr(DUR.base) }}
                    strokeWidth={1.25}
                  />
                );
              }),
            )}
          </g>
        </svg>

        {/* Students */}
        {m.students.map((st, i) => {
          const r = L.students[st];
          const state = pillState(st);
          const seatAt = mode === "try" ? mine[st]?.school : mode === "watch" ? snap.seat[st]?.school : finalSeats[st]?.school;
          const label = tx.student(
            nameOf(st),
            m.studentPrefs[st].map(schoolName),
            seatAt ? schoolName(seatAt) : null,
          );
          return (
            <motion.button
              key={`${scenario}-${st}`}
              type="button"
              aria-label={label}
              aria-pressed={mode === "try" ? picked === st : pinned === st}
              onClick={() => clickStudent(st)}
              onPointerEnter={() => setHover(st)}
              onFocus={() => setHover(st)}
              onBlur={() => setHover((h) => (h === st ? null : h))}
              className={cn(
                "absolute flex cursor-pointer items-center justify-between gap-2 rounded-full border pr-2.5 pl-3.5 text-left",
                "transition-[left,top,width,height,border-color,background-color,color] duration-[420ms] ease-[cubic-bezier(.65,0,.35,1)]",
                "bg-glacier/[0.05] border-glacier/14",
                state === "seated" && "text-glacier",
                (state === "idle" || state === "free") && "text-mist",
                state === "pending" && "border-glacier/45 text-glacier",
                state === "actor" && "border-school bg-school/15 text-glacier",
                state === "bumped" && "border-pom/80 bg-pom/10 text-glacier",
                state === "selected" && "border-school bg-school/20 text-glacier",
                prefsOf === st && state !== "selected" && "border-glacier/40",
              )}
              style={{ left: r.x, top: r.y, width: r.w, height: r.h }}
              initial={{ opacity: 0, x: reduced ? 0 : -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: DUR.base, ease: EASE.out, delay: reduced ? 0 : Math.min(i * STAGGER.list, 0.4) }}
            >
              <span className="t-small min-w-0 leading-tight font-semibold max-sm:text-[0.8rem]">{nameOf(st)}</span>
              <span
                aria-hidden
                className={cn(
                  "size-2 shrink-0 rounded-full border transition-colors duration-300",
                  state === "seated" || state === "actor"
                    ? mode === "try"
                      ? "border-glacier bg-glacier"
                      : "border-school bg-school"
                    : state === "bumped"
                      ? "border-pom bg-pom"
                      : "border-mist/60 bg-transparent",
                )}
              />
            </motion.button>
          );
        })}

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

      {/* Bottom controls */}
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
                <div aria-live="polite" className="flex flex-col gap-1">
                  <motion.p
                    key={`${scenario}-${k}-${lang}`}
                    className="t-small text-glacier"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: DUR.quick }}
                  >
                    {caption}
                  </motion.p>
                  {finished && (
                    <p className="t-small text-school">
                      {tx.done} {t.labels.stable}
                    </p>
                  )}
                </div>
              </Note>
              <StepBar s={s} keyEvents={keyEvents} />
            </>
          )}

          {mode === "try" && (
            <>
              <motion.p
                key={fullMsg ? `full-${fullMsg.key}` : picked ? `p-${picked}` : "hint"}
                aria-live="polite"
                className={cn("t-small min-h-[2.6rem]", fullMsg ? "text-pom" : picked ? "text-glacier" : "text-mist")}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: DUR.quick }}
              >
                {tryLine}
              </motion.p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button variant="erase" disabled={!placed && !picked} onClick={clearAll}>
                  <Eraser size={17} strokeWidth={1.75} aria-hidden />
                  {t.controls.clear}
                </Button>
                <div className="flex items-baseline gap-2" aria-live="polite">
                  <span className="t-data text-2xl text-glacier">
                    {fmt(lang, placed)}
                    <span className="text-mist"> / {fmt(lang, m.students.length)}</span>
                  </span>
                  <span className="t-small text-mist">{t.labels.matched}</span>
                </div>
                {complete && (
                  <div className="flex items-baseline gap-2" aria-live="polite">
                    <span className={cn("t-data text-2xl", userB ? "text-pom" : "text-school")}>{fmt(lang, userB)}</span>
                    <span className="t-small text-mist">{t.labels.blocking}</span>
                  </div>
                )}
              </div>
              {placed > 0 && (
                <p className={cn("t-small", complete && !userB ? "text-school" : "text-mist")} aria-live="polite">
                  {!complete ? tx.finishFirst(m.students.length - placed) : userB ? t.labels.unstable : t.labels.stable}
                </p>
              )}
            </>
          )}

          {mode === "compare" && (
            <>
              {!isLg && result}
              <div className="t-small flex flex-wrap items-center gap-x-5 gap-y-1 text-mist" aria-hidden>
                <span className="flex items-center gap-2">
                  <svg width="28" height="6">
                    <line x1="1" y1="3" x2="27" y2="3" stroke={ACCENT} strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                  {tx.legendGs}
                </span>
                <span className="flex items-center gap-2">
                  <svg width="28" height="6">
                    <line x1="1" y1="3" x2="27" y2="3" stroke={POM} strokeWidth="1.5" strokeDasharray="3 5" />
                  </svg>
                  {tx.legendUnfair}
                </span>
              </div>
              {matched && <p className="t-small text-school">{tx.matched}</p>}
              <Note>
                <p className="t-small measure text-mist">{tx.nobel}</p>
              </Note>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

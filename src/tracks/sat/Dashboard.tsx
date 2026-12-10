import { motion } from "motion/react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { fmt } from "../../i18n/I18n";
import { SITE } from "../../i18n/site";
import type { Lang } from "../../i18n/strings";
import { useReducedMotion } from "../../motion/hooks";
import { DUR, EASE, SPRING } from "../../motion/tokens";
import { href, navigate } from "../../router";
import { Button } from "../../ui/Button";
import { cn } from "../../ui/cn";
import { BY_ID, SKILL_NAMES, questionsIn } from "./bank";
import { clearProgress, domainStats, latest, mistakes, useProgress, type Progress } from "./progress";
import {
  PACE_S,
  loadConfig,
  matching,
  newSession,
  saveConfig,
  saveSession,
  type SessionConfig,
} from "./session";
import type { SatText } from "./text";
import { DOMAINS, type Domain } from "./types";

/** Ring opacity per domain: one accent, four tints. */
const TINT: Record<Domain, number> = { algebra: 1, advanced: 0.78, psda: 0.58, geometry: 0.42 };

const pct = (lang: Lang, v: number | null) => (v === null ? "–" : `${fmt(lang, Math.round(v * 100))}%`);

export function Dashboard({ lang, T }: { lang: Lang; T: SatText }) {
  const progress = useProgress();
  const [config, setConfig] = useState<SessionConfig>(loadConfig);
  const setupRef = useRef<HTMLElement>(null);
  const site = SITE[lang].tracks.sat;

  const total = progress.attempts.length;
  const correct = progress.attempts.filter((a) => a.ok).length;

  const practiseDomain = (d: Domain) => {
    setConfig((c) => ({ ...c, domain: d }));
    setupRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    setupRef.current?.focus({ preventScroll: true });
  };

  return (
    <div className="flex flex-col gap-16 md:gap-24">
      <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="t-small m-0 mb-4 text-[var(--accent)]">{T.eyebrow}</p>
          <h1 className="t-h1 text-glacier m-0">{site.title}</h1>
          <p className="t-body-l measure text-glacier m-0 mt-5">{site.body}</p>
          <p className="measure text-mist m-0 mt-3">{T.intro}</p>
        </div>
        <dl className="m-0 grid grid-cols-3 gap-4 lg:col-span-5 lg:justify-self-end">
          {[
            { k: T.stats.answered, v: fmt(lang, total) },
            { k: T.stats.accuracy, v: pct(lang, total ? correct / total : null) },
            { k: T.stats.flagged, v: fmt(lang, progress.flags.length) },
          ].map((s) => (
            <div key={s.k} className="border-glacier/12 flex flex-col-reverse gap-1 border-l pl-4">
              <dt className="t-small text-mist">{s.k}</dt>
              <dd className="t-data text-glacier m-0 text-[1.75rem] leading-none">{s.v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <MasteryMap lang={lang} T={T} progress={progress} onPractise={practiseDomain} />

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <section
          ref={setupRef}
          tabIndex={-1}
          aria-labelledby="sat-setup"
          className="lab-top scroll-mt-28 p-5 outline-none sm:p-8 lg:col-span-7"
        >
          <Setup lang={lang} T={T} config={config} setConfig={setConfig} />
        </section>
        <section aria-labelledby="sat-review" className="lg:col-span-5">
          <Review lang={lang} T={T} progress={progress} />
        </section>
      </div>
    </div>
  );
}

/* ── Mastery map: concentric rings plus a legend that doubles as the question index ── */
function MasteryMap({
  lang,
  T,
  progress,
  onPractise,
}: {
  lang: Lang;
  T: SatText;
  progress: Progress;
  onPractise: (d: Domain) => void;
}) {
  const reduced = useReducedMotion();
  const stats = useMemo(() => domainStats(progress), [progress]);
  const last = useMemo(() => latest(progress), [progress]);
  const [hover, setHover] = useState<Domain | null>(null);
  const all = DOMAINS.reduce((s, d) => ({ a: s.a + stats[d].attempts, c: s.c + stats[d].correct }), {
    a: 0,
    c: 0,
  });
  const R = [132, 106, 80, 54];
  const SW = 15;

  return (
    <section aria-labelledby="sat-mastery" className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
      <div className="lg:col-span-5">
        <h2 id="sat-mastery" className="t-h2 text-glacier m-0">
          {T.mastery.title}
        </h2>
        <p className="measure text-mist m-0 mt-3">{T.mastery.sub}</p>
        <div className="relative mx-auto mt-8 w-full max-w-[340px] lg:mx-0">
          <svg
            viewBox="0 0 300 300"
            className="block h-auto w-full"
            role="img"
            aria-label={`${T.mastery.mapLabel}: ${DOMAINS.map((d) => `${T.domains[d]} ${pct(lang, stats[d].accuracy)}`).join(", ")}`}
          >
            <defs>
              <filter id="sat-ring-glow" x="-10%" y="-10%" width="120%" height="120%">
                <feGaussianBlur stdDeviation="4" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            {DOMAINS.map((d, i) => {
              const acc = stats[d].accuracy ?? 0;
              const dim = hover !== null && hover !== d;
              return (
                <g key={d} className="sat-ring" style={{ opacity: dim ? 0.25 : 1 }}>
                  <circle
                    cx={150}
                    cy={150}
                    r={R[i]}
                    fill="none"
                    stroke="#EEF3FF"
                    strokeOpacity={0.07}
                    strokeWidth={SW}
                  />
                  {acc > 0 && (
                    <motion.circle
                      cx={150}
                      cy={150}
                      r={R[i]}
                      fill="none"
                      stroke="var(--accent)"
                      strokeOpacity={TINT[d]}
                      strokeWidth={SW}
                      strokeLinecap="round"
                      transform="rotate(-90 150 150)"
                      filter={i === 0 ? "url(#sat-ring-glow)" : undefined}
                      initial={reduced ? { pathLength: acc, opacity: 0 } : { pathLength: 0, opacity: 1 }}
                      animate={{ pathLength: acc, opacity: 1 }}
                      transition={{
                        duration: reduced ? DUR.quick : DUR.cinematic,
                        ease: EASE.out,
                        delay: reduced ? 0 : 0.15 + i * 0.08,
                      }}
                    />
                  )}
                </g>
              );
            })}
          </svg>
          <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
            <div>
              <div className="t-data text-glacier text-[2rem] leading-none">
                {pct(lang, all.a ? all.c / all.a : null)}
              </div>
              <div className="t-small text-mist mt-1">{all.a ? T.mastery.overall : T.mastery.none}</div>
            </div>
          </div>
        </div>
      </div>

      <ol className="m-0 list-none p-0 lg:col-span-7" onMouseLeave={() => setHover(null)}>
        {DOMAINS.map((d) => {
          const s = stats[d];
          return (
            <li
              key={d}
              className="border-glacier/10 grid grid-cols-[18px_1fr] gap-x-4 border-t py-5 first:border-t-0 sm:grid-cols-[18px_1fr_auto]"
              onMouseEnter={() => setHover(d)}
              onFocus={() => setHover(d)}
              onBlur={() => setHover(null)}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden className="mt-1.5">
                <circle
                  cx="9"
                  cy="9"
                  r="6"
                  fill="none"
                  stroke="var(--accent)"
                  strokeOpacity={TINT[d]}
                  strokeWidth="4"
                />
              </svg>
              <div className="min-w-0">
                <h3 className="t-h3 text-glacier m-0 text-[1.1rem]">{T.domains[d]}</h3>
                <p className="t-small text-mist m-0 mt-1">{T.domainBlurb[d]}</p>
                <div className="mt-2 -ml-3 flex flex-wrap">
                  {questionsIn(d).map((q, i) => {
                    const a = last.get(q.id);
                    return (
                      <a
                        key={q.id}
                        href={href("sat", q.id)}
                        className="sat-dot"
                        aria-label={`${T.mastery.open(String(i + 1))}: ${SKILL_NAMES[q.skill][lang]}`}
                        title={SKILL_NAMES[q.skill][lang]}
                      >
                        <span
                          className={cn(
                            a === undefined && "border-mist/50 border",
                            a?.ok && "bg-[var(--accent)]",
                            a && !a.ok && "bg-pom",
                          )}
                        />
                      </a>
                    );
                  })}
                </div>
              </div>
              <div className="col-start-2 mt-2 flex items-end justify-between gap-6 sm:col-start-3 sm:mt-0 sm:flex-col sm:items-end sm:justify-start">
                <div className="sm:text-right">
                  <div className="t-data text-glacier text-[1.6rem] leading-none">
                    {pct(lang, s.accuracy)}
                  </div>
                  <div className="t-small text-mist mt-1">{T.mastery.tried(s.tried, s.total)}</div>
                </div>
                <Button
                  variant="ghost"
                  className="h-auto min-h-[44px] text-left whitespace-normal"
                  onClick={() => onPractise(d)}
                >
                  {T.mastery.practise}
                </Button>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ── Segmented chips with a springing lozenge ── */
function Chips<V extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { v: V; label: string }[];
  value: V;
  onChange: (v: V) => void;
}) {
  const id = useId();
  return (
    <fieldset className="m-0 min-w-0 border-0 p-0">
      <legend className="t-small text-mist mb-3 p-0">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={String(o.v)}
            type="button"
            className="sat-chip"
            aria-pressed={value === o.v}
            onClick={() => onChange(o.v)}
          >
            {value === o.v && (
              <motion.span layoutId={`chip-${id}`} transition={SPRING} className="sat-chip-lozenge" />
            )}
            <span className="relative">{o.label}</span>
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function Setup({
  lang,
  T,
  config,
  setConfig,
}: {
  lang: Lang;
  T: SatText;
  config: SessionConfig;
  setConfig: (f: (c: SessionConfig) => SessionConfig) => void;
}) {
  const available = matching(config).length;
  const n = Math.min(config.count, available);
  const set = <K extends keyof SessionConfig>(k: K, v: SessionConfig[K]) =>
    setConfig((c) => ({ ...c, [k]: v }));
  const start = () => {
    saveConfig(config);
    saveSession(newSession(config));
    navigate("sat", "practice");
  };
  return (
    <div className="flex flex-col gap-7">
      <div>
        <h2 id="sat-setup" className="t-h2 text-glacier m-0">
          {T.setup.title}
        </h2>
        <p className="text-mist m-0 mt-2">{T.setup.sub}</p>
      </div>
      <Chips
        label={T.setup.domain}
        value={config.domain}
        onChange={(v) => set("domain", v)}
        options={[
          { v: "all" as const, label: T.setup.all },
          ...DOMAINS.map((d) => ({ v: d, label: T.domains[d] })),
        ]}
      />
      <div className="grid gap-7 sm:grid-cols-2">
        <Chips
          label={T.setup.difficulty}
          value={config.difficulty}
          onChange={(v) => set("difficulty", v)}
          options={([0, 1, 2, 3] as const).map((d) => ({ v: d, label: T.setup.diff[d] }))}
        />
        <Chips
          label={T.setup.count}
          value={config.count}
          onChange={(v) => set("count", v)}
          options={([5, 10, 20] as const).map((c) => ({ v: c, label: fmt(lang, c) }))}
        />
      </div>
      <div className="flex items-start gap-4">
        <button
          type="button"
          role="switch"
          aria-checked={config.timed}
          aria-labelledby="sat-timed-label"
          aria-describedby="sat-timed-hint"
          className="sat-switch mt-0.5 before:absolute before:-inset-[8px] before:content-['']"
          onClick={() => set("timed", !config.timed)}
        >
          <motion.span
            className="sat-switch-knob"
            animate={{ x: config.timed ? 22 : 0 }}
            transition={SPRING}
          />
        </button>
        <div>
          <div id="sat-timed-label" className="text-glacier font-semibold">
            {T.setup.timed}
          </div>
          <div id="sat-timed-hint" className="t-small text-mist">
            {config.timed
              ? T.setup.timedHint(Math.round((PACE_S * Math.max(n, 1)) / 60))
              : T.setup.untimedHint}
          </div>
        </div>
      </div>
      <div className="border-glacier/10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t pt-6">
        <Button variant="seed" onClick={start} disabled={available === 0}>
          {T.setup.start}
        </Button>
        <span className="t-small text-mist" aria-live="polite">
          {available ? T.setup.available(available) : T.setup.none}
        </span>
      </div>
    </div>
  );
}

/* ── Review: mistakes and flags ── */
function Review({ lang, T, progress }: { lang: Lang; T: SatText; progress: Progress }) {
  const wrong = useMemo(() => mistakes(progress), [progress]);
  const [confirm, setConfirm] = useState(false);
  // An armed two-tap button disarms itself when its fuse runs out.
  useEffect(() => {
    if (!confirm) return;
    const t = window.setTimeout(() => setConfirm(false), 4000);
    return () => window.clearTimeout(t);
  }, [confirm]);
  const practise = () => {
    const ids = wrong.map((a) => a.id).slice(0, 20);
    saveSession(newSession({ domain: "all", difficulty: 0, count: 20, timed: false }, ids));
    navigate("sat", "practice");
  };
  return (
    <div className="flex flex-col gap-10">
      <div>
        <h2 id="sat-review" className="t-h2 text-glacier m-0">
          {T.review.title}
        </h2>
        <p className="text-mist m-0 mt-2">{T.review.sub}</p>
        {wrong.length === 0 ? (
          <p className="glass-note text-mist m-0 mt-5 px-4 py-3">{T.review.empty}</p>
        ) : (
          <>
            <QList lang={lang} T={T} ids={wrong.map((a) => a.id)} tone="pom" />
            <Button variant="bead" className="mt-5" onClick={practise}>
              {T.review.practise}
            </Button>
          </>
        )}
      </div>
      <div>
        <h3 className="t-h3 text-glacier m-0">{T.review.flaggedTitle}</h3>
        {progress.flags.length === 0 ? (
          <p className="t-small text-mist m-0 mt-2">{T.review.flaggedEmpty}</p>
        ) : (
          <QList lang={lang} T={T} ids={progress.flags} tone="accent" />
        )}
      </div>
      {progress.attempts.length + progress.flags.length > 0 && (
        <div>
          <Button
            variant="danger"
            armed={confirm}
            onClick={() => {
              if (confirm) {
                clearProgress();
                setConfirm(false);
              } else setConfirm(true);
            }}
            onBlur={() => setConfirm(false)}
          >
            {confirm ? T.review.clearConfirm : T.review.clear}
          </Button>
        </div>
      )}
    </div>
  );
}

function QList({ lang, T, ids, tone }: { lang: Lang; T: SatText; ids: string[]; tone: "pom" | "accent" }) {
  const reduced = useReducedMotion();
  return (
    <ul className="border-glacier/10 m-0 mt-5 list-none border-t p-0">
      {ids.map((id, i) => {
        const q = BY_ID[id];
        return (
          <motion.li
            key={id}
            className="border-glacier/10 border-b"
            initial={{ opacity: 0, x: reduced ? 0 : -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: DUR.base, ease: EASE.out, delay: reduced ? 0 : Math.min(i * 0.04, 0.4) }}
          >
            <a
              href={href("sat", id)}
              className="sat-row flex min-h-[60px] items-center gap-4 rounded-xl px-2 py-2 no-underline"
            >
              <span
                aria-hidden
                className={cn(
                  "h-2 w-2 flex-none rounded-full",
                  tone === "pom" ? "bg-pom" : "bg-[var(--accent)]",
                )}
              />
              <span className="min-w-0 flex-1">
                <span className="text-glacier block font-semibold">{SKILL_NAMES[q.skill][lang]}</span>
                <span className="t-small text-mist flex flex-wrap items-center gap-x-3">
                  {T.domains[q.domain]}
                  <span className="inline-flex gap-1" role="img" aria-label={T.q.difficulty(q.difficulty)}>
                    {[1, 2, 3].map((d) => (
                      <span
                        key={d}
                        className={cn(
                          "h-1 w-3 rounded-full",
                          d <= q.difficulty ? "bg-mist" : "bg-glacier/15",
                        )}
                      />
                    ))}
                  </span>
                </span>
              </span>
              <span className="t-small text-glacier decoration-mist flex-none underline underline-offset-[6px]">
                {T.review.open}
              </span>
            </a>
          </motion.li>
        );
      })}
    </ul>
  );
}

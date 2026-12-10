import { scaleBand, scaleLinear } from "d3";
import { Check, Minus, X } from "lucide-react";
import { motion } from "motion/react";
import { fmt } from "../../i18n/I18n";
import type { Lang } from "../../i18n/strings";
import { useReducedMotion } from "../../motion/hooks";
import { DUR, EASE } from "../../motion/tokens";
import { href } from "../../router";
import { Button } from "../../ui/Button";
import { cn } from "../../ui/cn";
import { ResultStack } from "../../ui/Result";
import { BY_ID, SKILL_NAMES } from "./bank";
import { PACE_S, clock, type Session } from "./session";
import type { SatText } from "./text";
import { DOMAINS } from "./types";

/** End of a round: score, time per question against SAT pace, accuracy by domain, and links to review. */
export function Summary({
  session,
  lang,
  T,
  timeUp,
  onAgain,
}: {
  session: Session;
  lang: Lang;
  T: SatText;
  timeUp: boolean;
  onAgain: () => void;
}) {
  const reduced = useReducedMotion();
  const n = session.ids.length;
  const answers = session.ids.map((id) => session.answers[id]);
  const correct = answers.filter((a) => a?.ok).length;
  const done = answers.filter(Boolean);
  const totalMs = done.reduce((s, a) => s + a!.ms, 0);
  const avg = done.length ? totalMs / done.length / 1000 : 0;

  const domains = DOMAINS.filter((d) => session.ids.some((id) => BY_ID[id].domain === d));
  const rows = domains.map((d) => {
    const ids = session.ids.filter((id) => BY_ID[id].domain === d);
    const c = ids.filter((id) => session.answers[id]?.ok).length;
    return {
      label: T.domains[d],
      value: `${c} / ${ids.length}`,
      bar: c / ids.length,
      kind: "optimal" as const,
    };
  });

  return (
    <div className="flex flex-col gap-14">
      <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h1 className="t-h1 text-glacier m-0">{T.summary.title}</h1>
          {timeUp && (
            <p role="status" className="t-body-l m-0 mt-4 text-[var(--accent)]">
              {T.session.timeUp}
            </p>
          )}
        </div>
        <dl className="m-0 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4 lg:col-span-5 lg:grid-cols-2">
          <Stat k={T.summary.score} v={`${correct} / ${n}`} accent />
          <Stat k={T.summary.accuracy} v={`${fmt(lang, n ? Math.round((correct / n) * 100) : 0)}%`} />
          <Stat k={T.summary.totalTime} v={clock(totalMs / 1000)} />
          <Stat k={T.summary.avg} v={clock(avg)} />
        </dl>
      </header>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <section aria-labelledby="sat-time" className="lab-top p-5 sm:p-7 lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="sat-time" className="t-h3 text-glacier m-0">
              {T.summary.timePer}
            </h2>
            <span className="t-small text-mist flex items-center gap-2">
              <svg width="22" height="4" aria-hidden>
                <line x1="0" x2="22" y1="2" y2="2" stroke="#EEF3FF" strokeWidth="1.5" strokeDasharray="4 4" />
              </svg>
              {T.summary.pace}
            </span>
          </div>
          <TimeChart session={session} label={T.summary.chartLabel} reduced={reduced} />
        </section>
        <div className="lg:col-span-5">
          <ResultStack title={T.summary.byDomain} rows={rows} matched={correct === n} />
        </div>
      </div>

      <section aria-labelledby="sat-each">
        <h2 id="sat-each" className="t-h2 text-glacier m-0">
          {T.summary.each}
        </h2>
        <ol className="border-glacier/10 m-0 mt-5 grid list-none gap-x-8 border-t p-0 md:grid-cols-2 md:border-t-0">
          {session.ids.map((id, i) => {
            const q = BY_ID[id];
            const a = session.answers[id];
            return (
              <motion.li
                key={id}
                className="border-glacier/10 border-b md:first:border-t md:[&:nth-child(2)]:border-t"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: DUR.base,
                  ease: EASE.out,
                  delay: reduced ? 0 : Math.min(i * 0.04, 0.6),
                }}
              >
                <a
                  href={href("sat", id)}
                  className="sat-row flex min-h-[60px] items-center gap-4 rounded-xl px-2 py-2 no-underline"
                >
                  <span className="t-data text-mist w-6 flex-none">{i + 1}</span>
                  <span
                    className={cn(
                      "grid h-7 w-7 flex-none place-items-center rounded-full",
                      !a
                        ? "border-mist/50 text-mist border"
                        : a.ok
                          ? "text-ink bg-[var(--accent)]"
                          : "bg-pom text-ink",
                    )}
                  >
                    {!a ? (
                      <Minus size={16} aria-label={T.summary.skipped} />
                    ) : a.ok ? (
                      <Check size={16} strokeWidth={2.5} aria-label={T.q.correct} />
                    ) : (
                      <X size={16} strokeWidth={2.5} aria-label={T.q.incorrect} />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="text-glacier block font-semibold">{SKILL_NAMES[q.skill][lang]}</span>
                    <span className="t-small text-mist block">{T.domains[q.domain]}</span>
                  </span>
                  <span className="t-data text-mist flex-none">{a ? clock(a.ms / 1000) : "–"}</span>
                </a>
              </motion.li>
            );
          })}
        </ol>
      </section>

      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <Button variant="seed" onClick={onAgain}>
          {T.summary.again}
        </Button>
        <a href={href("sat")} className="btn btn-ghost min-h-[44px]">
          {T.summary.dashboard}
        </a>
      </div>
    </div>
  );
}

function Stat({ k, v, accent }: { k: string; v: string; accent?: boolean }) {
  return (
    <div className="border-glacier/12 flex flex-col-reverse gap-1 border-l pl-4">
      <dt className="t-small text-mist">{k}</dt>
      <dd
        className={cn(
          "t-data m-0 text-[1.9rem] leading-none",
          accent ? "text-[var(--accent)]" : "text-glacier",
        )}
      >
        {v}
      </dd>
    </div>
  );
}

function TimeChart({ session, label, reduced }: { session: Session; label: string; reduced: boolean }) {
  const W = 560;
  const H = 220;
  const P = { l: 34, r: 8, t: 12, b: 26 };
  const secs = session.ids.map((id) => (session.answers[id]?.ms ?? 0) / 1000);
  const max = Math.max(PACE_S * 1.3, ...secs);
  const x = scaleBand<number>()
    .domain(session.ids.map((_, i) => i))
    .range([P.l, W - P.r])
    .padding(0.28);
  const y = scaleLinear()
    .domain([0, max])
    .range([H - P.b, P.t])
    .nice();
  const ticks = y.ticks(4);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="block h-auto w-full">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={P.l} x2={W - P.r} y1={y(t)} y2={y(t)} stroke="#EEF3FF" strokeOpacity={0.06} />
          <text x={P.l - 8} y={y(t) + 3.5} textAnchor="end" className="sat-axis">
            {t}
          </text>
        </g>
      ))}
      {session.ids.map((id, i) => {
        const a = session.answers[id];
        const h = H - P.b - y(secs[i]);
        return (
          <g key={id}>
            <motion.rect
              x={x(i)}
              width={x.bandwidth()}
              rx={Math.min(4, x.bandwidth() / 2)}
              fill={!a ? "#A7B3D1" : a.ok ? "var(--accent)" : "var(--color-pom)"}
              fillOpacity={!a ? 0.3 : 0.9}
              initial={
                reduced ? { y: y(secs[i]), height: h, opacity: 0 } : { y: H - P.b, height: 0, opacity: 1 }
              }
              animate={{ y: y(secs[i]), height: h, opacity: 1 }}
              transition={{
                duration: reduced ? DUR.quick : DUR.slow,
                ease: EASE.out,
                delay: reduced ? 0 : Math.min(i * 0.04, 0.6),
              }}
            />
            {session.ids.length <= 12 || i % 2 === 0 ? (
              <text x={(x(i) ?? 0) + x.bandwidth() / 2} y={H - 8} textAnchor="middle" className="sat-axis">
                {i + 1}
              </text>
            ) : null}
          </g>
        );
      })}
      <line
        x1={P.l}
        x2={W - P.r}
        y1={y(PACE_S)}
        y2={y(PACE_S)}
        stroke="#EEF3FF"
        strokeWidth={1.5}
        strokeDasharray="4 4"
      />
    </svg>
  );
}

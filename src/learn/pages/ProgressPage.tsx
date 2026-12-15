import { useEffect, useState, type CSSProperties } from "react";
import { motion } from "motion/react";
import { ArrowRight, Award, CalendarDays, Check, Flame, Info, Lock, Medal, Target, Trophy } from "lucide-react";
import { useI18n } from "../../i18n/I18n";
import { RevealHeading } from "../../layout/Reveal";
import { href, openLearnAt } from "../../router";
import { Button } from "../../ui/Button";
import { cn } from "../../ui/cn";
import { AREAS, TOPIC_BY_ID, TOPICS } from "../content";
import { lessonState, toRevisit } from "../journey";
import { UIJ } from "../uiJourney";
import { DAILY_MINUTES, dailyFor, dailyStatus, dailyStreak } from "../daily";
import { resetLearnProgress, today, useLearnProgress } from "../progress";
import { personalRecords } from "../records";
import { MILESTONES } from "../stats";
import { setPageContext } from "../tutor/bus";
import { UI } from "../ui";
import { UIX } from "../uiMore";
import { usePoints } from "./usePoints";
import { heroTarget } from "../../hero/heroData";

export function ProgressPage() {
  const { lang } = useI18n();
  const u = UI[lang];
  const x = UIX[lang];
  const s = usePoints();
  const prog = useLearnProgress();
  const j = UIJ[lang];
  const revisit = toRevisit(prog, TOPICS);
  const [armed, setArmed] = useState(false);
  useEffect(() => setPageContext({ topic: u.progressTitle }), [u]);
  useEffect(() => {
    if (!armed) return;
    const t = window.setTimeout(() => setArmed(false), 12000);
    return () => window.clearTimeout(t);
  }, [armed]);

  const exTitle = Object.fromEntries(TOPICS.flatMap((t) => t.exercises.map((e, i) => [e.id, { topic: t, n: i + 1 }])));
  const recent = Object.entries(prog.solved)
    .sort((a, b) => b[1].at - a[1].at)
    .slice(0, 8);
  const daily = dailyFor(today());
  const dStatus = dailyStatus(daily, prog);
  const rec = personalRecords(prog);
  const next = s.milestone.next;
  const prevPts = s.milestone.current?.points ?? 0;
  const toNext = next ? (s.points - prevPts) / (next.points - prevPts) : 1;
  const breakdown: [string, number][] = [
    [lang === "ru" ? "Упражнения" : lang === "ka" ? "სავარჯიშოები" : "Exercises", s.exercisePoints],
    [lang === "ru" ? "Пройденные темы" : lang === "ka" ? "დასრულებული თემები" : "Completed topics", s.topicPoints],
    [lang === "ru" ? "Проекты" : lang === "ka" ? "პროექტები" : "Projects", s.projectPoints],
    [lang === "ru" ? "Пути" : lang === "ka" ? "გზები" : "Paths", s.pathPoints],
    ["Python", s.pythonPoints],
    ["SAT Math", s.satPoints],
  ];

  return (
    <div className="mx-auto flex max-w-[1240px] flex-col gap-12 px-[var(--page-x)] pt-[120px] pb-28 md:pt-[140px]">
      <header className="flex max-w-[64ch] flex-col gap-4">
        <RevealHeading as="h1" className="t-h1">
          {u.progressTitle}
        </RevealHeading>
        <p className="t-body-l text-mist">{u.progressSub}</p>
      </header>

      {s.points === 0 && (
        <section className="glass-stack flex flex-col items-start gap-4 rounded-[24px] p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="t-body measure text-mist">{u.progressEmpty}</p>
          <a href={heroTarget(prog).to} className="btn btn-launch shrink-0">
            {u.progressEmptyCta}
            <ArrowRight size={16} aria-hidden />
          </a>
        </section>
      )}

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat icon={<Trophy size={20} />} tone="#FFB23F" value={s.points} label={u.totalPoints} />
        <Stat icon={<Flame size={20} />} tone="#ff5a4e" value={u.streak(s.streak)} label={lang === "ru" ? "Серия" : lang === "ka" ? "სერია" : "Streak"} />
        <Stat icon={<Target size={20} />} tone="#4F9DFF" value={s.solved} label={u.solvedExercises} />
        <Stat icon={<Award size={20} />} tone="#5EE6C1" value={`${s.topicsDone}/${TOPICS.length}`} label={u.topicsDone} />
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        <a
          href={href("learn")}
          onClick={(e) => {
            e.preventDefault();
            openLearnAt("daily");
          }}
          className="glass-stack group flex flex-col gap-3 rounded-[24px] p-6"
        >
          <span className="t-small inline-flex items-center gap-2 font-semibold text-mist">
            <CalendarDays size={16} /> {x.dailyTitle}
          </span>
          <span className="t-h3">{x.dailyKinds[daily.kind]}</span>
          <span className="t-small text-mist">
            {x.fromLesson} {daily.topic.title[lang]} · {x.about(DAILY_MINUTES[daily.kind])}
          </span>
          <span className="mt-auto flex items-center gap-3 pt-2">
            <span className={cn("t-small inline-flex items-center gap-1.5", dStatus === "open" ? "text-mist" : "text-[#5EE6C1]")}>
              {dStatus !== "open" && <Check size={14} strokeWidth={3} />}
              {dStatus === "onDay" ? x.status.today : dStatus === "later" ? u.alreadySolved : x.status.open}
            </span>
            <span className="t-small text-mist">· {x.dailyStreak(dailyStreak(prog))}</span>
            <span className="ml-auto inline-flex items-center gap-1.5 text-[0.9rem] font-semibold text-glacier">
              {x.openDaily}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </span>
          </span>
        </a>

        <section className="glass-stack flex flex-col gap-4 rounded-[24px] p-6" aria-labelledby="rec-h">
          <h2 id="rec-h" className="t-h3 inline-flex items-center gap-2.5">
            <Medal size={20} className="text-[#FFB23F]" /> {x.recordsTitle}
          </h2>
          <p className="t-small text-mist">{x.recordsSub}</p>
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <RecordCell label={x.bestStreak} value={rec.longestStreak ? x.days(rec.longestStreak) : x.never} />
            <RecordCell label={x.activeDays} value={rec.activeDays ? String(rec.activeDays) : x.never} />
            <RecordCell label={x.bestDay} value={rec.bestDay ? `${rec.bestDay.points} pts` : x.never} sub={rec.bestDay ? x.weekday(rec.bestDay.date) : undefined} />
            <RecordCell label={x.firstSolve} value={rec.firstSolve ? x.weekday(rec.firstSolve) : x.never} />
          </dl>
        </section>
      </div>

      <section className="glass-stack flex flex-col gap-4 rounded-[24px] p-6" aria-labelledby="ms-h">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="ms-h" className="t-h3">
            {u.milestonesTitle}
          </h2>
          <span className="t-small text-mist">{s.milestone.current ? s.milestone.current.title[lang] : "—"}</span>
        </div>
        <div className="flex flex-col gap-2">
          <div className="relative h-2.5 overflow-hidden rounded-full bg-glacier/10">
            <motion.span className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#FFB23F] to-[#ff5a4e]" initial={{ width: 0 }} animate={{ width: `${Math.min(1, toNext) * 100}%` }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} />
          </div>
          {next && (
            <span className="t-small text-mist">
              {next.points - s.points} → {next.title[lang]} ({next.points})
            </span>
          )}
        </div>
        <ol className="flex flex-wrap gap-2">
          {MILESTONES.map((m) => (
            <li key={m.points} className={cn("t-small rounded-full border px-3 py-1", s.points >= m.points ? "border-[#FFB23F]/50 text-glacier" : "border-glacier/10 text-mist/70")}>
              {m.points} · {m.title[lang]}
            </li>
          ))}
        </ol>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="glass-stack flex flex-col gap-4 rounded-[24px] p-6" aria-labelledby="area-h">
          <h2 id="area-h" className="t-h3">
            {u.byArea}
          </h2>
          {s.areas.map((a) => {
            const area = AREAS.find((x) => x.id === a.id)!;
            return (
              <div key={a.id} className="flex flex-col gap-1.5" style={{ "--accent": area.accent } as CSSProperties}>
                <span className="t-small flex justify-between text-glacier">
                  <span>{area.title[lang]}</span>
                  <span className="text-mist">
                    {a.done}/{a.total} · {Math.round(a.ratio * 100)}%
                  </span>
                </span>
                <span className="h-2 overflow-hidden rounded-full bg-glacier/10">
                  <motion.span className="block h-full rounded-full bg-[var(--accent)]" initial={{ width: 0 }} animate={{ width: `${a.ratio * 100}%` }} transition={{ duration: 0.8 }} />
                </span>
              </div>
            );
          })}
          <dl className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1.5 border-t border-glacier/10 pt-4">
            {breakdown.map(([k, v]) => (
              <div key={k} className="t-small flex justify-between">
                <dt className="text-mist">{k}</dt>
                <dd className="t-data text-glacier">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="glass-stack flex flex-col gap-4 rounded-[24px] p-6" aria-labelledby="recent-h">
          <h2 id="recent-h" className="t-h3">
            {u.recent}
          </h2>
          {recent.length ? (
            <ul className="flex flex-col gap-2">
              {recent.map(([id, r]) => {
                const info = exTitle[id];
                return (
                  <li key={id} className="flex items-center justify-between gap-3">
                    {info ? (
                      <a href={href("learn", info.topic.id)} className="t-body text-glacier hover:underline">
                        {info.topic.title[lang]} · #{info.n}
                      </a>
                    ) : (
                      <span className="t-body text-mist">{id}</span>
                    )}
                    <span className="t-data text-[#FFB23F]">+{r.points}</span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="t-body text-mist">{u.nothingYet}</p>
          )}
          <p className="t-small mt-auto text-mist">{u.pointsRule}</p>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="glass-stack flex flex-col gap-4 rounded-[24px] p-6" aria-labelledby="saved-h">
          <h2 id="saved-h" className="t-h3">
            {j.savedTitle}
          </h2>
          {prog.saved.filter((id) => TOPIC_BY_ID[id]).length ? (
            <ul className="flex flex-col gap-2">
              {prog.saved
                .filter((id) => TOPIC_BY_ID[id])
                .map((id) => (
                  <li key={id} className="flex items-center justify-between gap-3">
                    <a href={href("learn", id)} className="t-body text-glacier hover:underline">
                      {TOPIC_BY_ID[id].title[lang]}
                    </a>
                    <span className="t-small text-mist">{j.states[lessonState(TOPIC_BY_ID[id], prog)]}</span>
                  </li>
                ))}
            </ul>
          ) : (
            <p className="t-body text-mist">{j.savedEmpty}</p>
          )}
        </section>
        <section className="glass-stack flex flex-col gap-4 rounded-[24px] p-6" aria-labelledby="revisit-h">
          <div className="flex flex-col gap-1">
            <h2 id="revisit-h" className="t-h3">
              {j.revisitTitle}
            </h2>
            <p className="t-small text-mist">{j.revisitSub}</p>
          </div>
          {revisit.length ? (
            <ul className="flex flex-col gap-2">
              {revisit.slice(0, 8).map(({ topic, reason }) => (
                <li key={topic.id} className="flex items-center justify-between gap-3">
                  <a href={href("learn", topic.id)} className="t-body text-glacier hover:underline">
                    {topic.title[lang]}
                  </a>
                  <span className="t-small text-mist">{j.revisitReason[reason]}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="t-body text-mist">{j.revisitEmpty}</p>
          )}
        </section>
      </div>

      <section className="flex flex-col gap-4" aria-labelledby="badges-h">
        <h2 id="badges-h" className="t-h2">
          {u.badgesTitle}
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {s.badges.map((b) => (
            <li key={b.id} className={cn("glass-stack flex flex-col gap-2 rounded-[18px] p-4", !b.earned && "opacity-70")}>
              <span className="flex items-center gap-2.5">
                <span className={cn("grid size-9 shrink-0 place-items-center rounded-full", b.earned ? "bg-[#FFB23F]/15 text-[#FFB23F]" : "bg-glacier/[0.06] text-mist")}>{b.earned ? <Award size={18} /> : <Lock size={16} />}</span>
                <span className="t-body font-semibold">{b.title[lang]}</span>
              </span>
              <span className="t-small text-mist">{b.body[lang]}</span>
              {!b.earned && (
                <span className="h-1 overflow-hidden rounded-full bg-glacier/10">
                  <span className="block h-full rounded-full bg-[#FFB23F]/70" style={{ width: `${b.ratio * 100}%` }} />
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4 rounded-[20px] border border-glacier/10 p-5 sm:flex-row sm:items-center">
        <Info size={20} className="shrink-0 text-mist" />
        <div className="flex flex-1 flex-col gap-2">
          <p className="t-small text-mist">{u.localNote}</p>
          {armed && (
            <p className="t-small font-semibold text-glacier" role="alert">
              {u.resetWarn}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {armed && (
            <Button variant="bead" onClick={() => setArmed(false)}>
              {u.resetCancel}
            </Button>
          )}
          <Button variant="danger" armed={armed} onClick={() => (armed ? (resetLearnProgress(), setArmed(false)) : setArmed(true))}>
            {armed ? u.resetConfirm : u.resetProgress}
          </Button>
        </div>
      </section>
    </div>
  );
}

function RecordCell({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-[14px] bg-glacier/[0.04] p-3">
      <dt className="t-small text-mist">{label}</dt>
      <dd className="t-body font-semibold text-glacier">{value}</dd>
      {sub && <dd className="t-small text-mist">{sub}</dd>}
    </div>
  );
}

function Stat({ icon, tone, value, label }: { icon: React.ReactNode; tone: string; value: React.ReactNode; label: string }) {
  return (
    <div className="glass-stack flex items-center gap-4 rounded-[22px] p-5">
      <span className="grid size-11 shrink-0 place-items-center rounded-full" style={{ color: tone, background: `color-mix(in srgb, ${tone} 13%, transparent)` }}>
        {icon}
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="t-h3 leading-tight">{value}</span>
        <span className="t-small text-mist">{label}</span>
      </span>
    </div>
  );
}

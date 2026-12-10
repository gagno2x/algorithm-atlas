import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check, Clock, Code2, Dumbbell, Search, Trophy } from "lucide-react";
import { useI18n } from "../../i18n/I18n";
import { RevealHeading } from "../../layout/Reveal";
import { jumpToId } from "../../motion/SmoothScroll";
import { clearLearnArea, href, peekLearnArea } from "../../router";
import { cn } from "../../ui/cn";
import { AREAS, PATHS, TOPIC_BY_ID, TOPICS, topicRatio } from "../content";
import { useLearnProgress } from "../progress";
import { UI } from "../ui";
import type { Topic } from "../types";
import { lessonState, pathStatus } from "../journey";
import { UIJ } from "../uiJourney";
import { UIP } from "../uiPractice";
import { DailyChallenge } from "./DailyChallenge";
import { KnowledgeMap } from "./KnowledgeMap";
import { usePoints } from "./usePoints";

export function Hub() {
  const { lang } = useI18n();
  const u = UI[lang];
  const prog = useLearnProgress();
  const stats = usePoints();
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  const hits = useMemo(
    () => (query ? TOPICS.filter((t) => [t.title.en, t.title.ru, t.title.ka, t.summary[lang], t.id].some((s) => s.toLowerCase().includes(query))) : null),
    [query, lang],
  );
  const last = Object.entries(prog.visits).sort((a, b) => b[1] - a[1])[0];
  const lastTopic = last ? TOPIC_BY_ID[last[0]] : undefined;
  const totalEx = TOPICS.reduce((s, t) => s + t.exercises.length, 0);

  // Arriving from a node of the hero tree: start at that area (after the router's scroll-to-top).
  useEffect(() => {
    const area = peekLearnArea();
    if (!area) return;
    // Jump once the hub has rendered, and once more after late layout (fonts, lazy panels) has settled.
    const first = window.setTimeout(() => {
      clearLearnArea();
      jumpToId(area, -96);
    }, 60);
    const settle = window.setTimeout(() => {
      const el = document.getElementById(area);
      if (el && Math.abs(el.getBoundingClientRect().top - 96) > 40) jumpToId(area, -96);
    }, 600);
    return () => {
      window.clearTimeout(first);
      window.clearTimeout(settle);
    };
  }, []);

  return (
    <div className="mx-auto flex max-w-[1360px] flex-col gap-20 px-[var(--page-x)] pt-[120px] pb-28 md:pt-[140px]">
      <header className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="flex flex-col gap-5 lg:col-span-7">
          <p className="t-small font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">{u.hubKicker}</p>
          <RevealHeading as="h1" className="t-display max-w-[16ch]">
            {u.hubTitle}
          </RevealHeading>
          <p className="t-body-l measure text-mist">{u.hubSub}</p>
          <p className="t-small text-mist">
            {u.topicsCount(TOPICS.length)} · {u.exercisesCount(totalEx)}
          </p>
        </div>
        <div className="flex flex-col gap-3 lg:col-span-5">
          <a href={href("progress")} className="glass-stack group flex items-center gap-4 rounded-[22px] p-5 transition-transform duration-200 hover:-translate-y-0.5">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#FFB23F]/12 text-[#FFB23F]">
              <Trophy size={22} />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="t-h3 leading-none">{stats.points}</span>
              <span className="t-small text-mist">
                {u.totalPoints} · {u.streak(stats.streak)} · {stats.solved} {u.solvedExercises.toLowerCase()}
              </span>
            </span>
            <ArrowRight size={18} className="ml-auto text-mist transition-transform group-hover:translate-x-1" />
          </a>
          {lastTopic ? (
            <a href={href("learn", lastTopic.id)} className="glass-stack group flex items-center gap-4 rounded-[22px] p-5 transition-transform duration-200 hover:-translate-y-0.5">
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="t-small text-mist">{u.continueTitle}</span>
                <span className="t-body font-semibold text-glacier">{lastTopic.title[lang]}</span>
              </span>
              <ArrowRight size={18} className="ml-auto shrink-0 text-mist transition-transform group-hover:translate-x-1" />
            </a>
          ) : (
            <a href={href("learn", "variables")} className="btn btn-seed self-start">
              {u.startHere}
              <ArrowRight size={18} />
            </a>
          )}
          <a href={href("practice")} className="glass-stack group flex items-center gap-4 rounded-[22px] p-5 transition-transform duration-200 hover:-translate-y-0.5">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#4F9DFF]/12 text-[#4F9DFF]">
              <Dumbbell size={22} />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="t-body font-semibold text-glacier">{UIP[lang].hubTitle}</span>
              <span className="t-small line-clamp-2 text-mist">{UIP[lang].hubSub(totalEx)}</span>
            </span>
            <ArrowRight size={18} className="ml-auto shrink-0 text-mist transition-transform group-hover:translate-x-1" />
          </a>
          <a href={href("explore")} className="glass-stack group flex items-center gap-4 rounded-[22px] p-5 transition-transform duration-200 hover:-translate-y-0.5">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#5EE6C1]/12 text-[#5EE6C1]">
              <Code2 size={22} />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="t-body font-semibold text-glacier">{u.explorerTitle}</span>
              <span className="t-small line-clamp-2 text-mist">{u.explorerSub}</span>
            </span>
            <ArrowRight size={18} className="ml-auto shrink-0 text-mist transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </header>

      <DailyChallenge />

      <section aria-labelledby="paths-h" className="flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 id="paths-h" className="t-h2">
              {u.pathsTitle}
            </h2>
            <p className="t-body text-mist">{u.pathsSub}</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {PATHS.map((p) => {
            const { covered: done, total } = pathStatus(p, prog);
            return (
              <a key={p.id} href={href("paths", p.id)} className="glass-stack group flex flex-col gap-3 rounded-[22px] p-5 transition-transform duration-200 hover:-translate-y-0.5" style={{ "--accent": p.accent } as CSSProperties}>
                <span className="h-1 w-10 rounded-full bg-[var(--accent)]" />
                <span className="t-h3">{p.title[lang]}</span>
                <span className="t-small line-clamp-3 text-mist">{p.blurb[lang]}</span>
                <span className="mt-auto flex items-center gap-2 pt-2">
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-glacier/10">
                    <span className="block h-full rounded-full bg-[var(--accent)]" style={{ width: `${(done / Math.max(1, total)) * 100}%` }} />
                  </span>
                  <span className="t-small text-mist">{u.pathProgress(done, total)}</span>
                </span>
              </a>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="topics-h" className="flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="topics-h" className="t-h2">
            {u.allAreas}
          </h2>
          <label className="relative w-full max-w-sm">
            <span className="sr-only">{u.searchTopics}</span>
            <Search size={17} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-mist" />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={u.searchTopics} className="viz-input w-full pl-10" />
          </label>
        </div>
        {hits ? (
          hits.length ? (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {hits.map((t) => (
                <TopicCard key={t.id} t={t} />
              ))}
            </div>
          ) : (
            <p className="t-body text-mist">{u.noResults}</p>
          )
        ) : (
          AREAS.map((a) => {
            const ts = TOPICS.filter((t) => t.area === a.id);
            if (!ts.length) return null;
            const groups = a.groups ?? [{ id: "", title: a.title }];
            return (
              <div key={a.id} id={`area-${a.id}`} className="flex scroll-mt-28 flex-col gap-5" style={{ "--accent": a.accent } as CSSProperties}>
                <div className="flex flex-col gap-1.5 border-l-2 border-[var(--accent)] pl-4">
                  <h3 className="t-h3">{a.title[lang]}</h3>
                  <p className="t-body measure text-mist">{a.blurb[lang]}</p>
                </div>
                {groups.map((g) => {
                  const gts = a.groups ? ts.filter((t) => t.group === g.id) : ts;
                  if (!gts.length) return null;
                  return (
                    <div key={g.id} className="flex flex-col gap-3">
                      {a.groups && <p className="t-small font-semibold text-mist">{g.title[lang]}</p>}
                      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                        {gts.map((t) => (
                          <TopicCard key={t.id} t={t} />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })
        )}
      </section>

      <section aria-labelledby="map-h" className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h2 id="map-h" className="t-h2">
            {u.mapTitle}
          </h2>
          <p className="t-body measure text-mist">{u.mapSub}</p>
        </div>
        <KnowledgeMap />
      </section>
    </div>
  );
}

export function TopicCard({ t }: { t: Topic }) {
  const { lang } = useI18n();
  const u = UI[lang];
  const prog = useLearnProgress();
  const r = topicRatio(t, prog.solved);
  const done = r === 1;
  const state = lessonState(t, prog);
  const accent = AREAS.find((a) => a.id === t.area)!.accent;
  return (
    <motion.a
      href={href("learn", t.id)}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.18 }}
      className={cn("glass-stack group relative flex flex-col gap-2 rounded-[18px] p-4 pr-14", done && "ring-1 ring-[#5EE6C1]/30")}
      style={{ "--accent": accent } as CSSProperties}
    >
      <span className="t-body font-semibold text-glacier">{t.title[lang]}</span>
      <span className="t-small line-clamp-2 text-mist">{t.summary[lang]}</span>
      <span className="t-small mt-1 flex items-center gap-3 text-mist/80">
        <span className="inline-flex items-center gap-1">
          <Clock size={13} /> {u.minutes(t.minutes)}
        </span>
        <span>{u.exercisesCount(t.exercises.length)}</span>
        {state !== "new" && <span className={state === "known" ? "text-[#8fc0ff]" : done ? "text-[#5EE6C1]" : ""}>{UIJ[lang].states[state]}</span>}
      </span>
      <Ring ratio={state === "known" && !done ? 1 : r} done={done || state === "known"} />
    </motion.a>
  );
}

function Ring({ ratio, done }: { ratio: number; done: boolean }) {
  const C = 2 * Math.PI * 13;
  return (
    <span className="absolute top-4 right-4 grid size-8 place-items-center" aria-hidden>
      <svg viewBox="0 0 32 32" className="absolute inset-0 -rotate-90">
        <circle cx={16} cy={16} r={13} fill="none" stroke="rgb(238 243 255 / .1)" strokeWidth={3} />
        <circle cx={16} cy={16} r={13} fill="none" stroke={done ? "#5EE6C1" : "var(--accent)"} strokeWidth={3} strokeLinecap="round" strokeDasharray={`${C * ratio} ${C}`} />
      </svg>
      {done && <Check size={14} strokeWidth={3} className="text-[#5EE6C1]" />}
    </span>
  );
}

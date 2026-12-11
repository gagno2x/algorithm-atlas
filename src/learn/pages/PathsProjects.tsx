import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Dumbbell, Hammer } from "lucide-react";
import { useI18n } from "../../i18n/I18n";
import { RevealHeading } from "../../layout/Reveal";
import { href } from "../../router";
import { Button } from "../../ui/Button";
import { CodeBlock } from "../../ui/CodeBlock";
import { cn } from "../../ui/cn";
import { PATHS, PROJECTS, TOPIC_BY_ID, topicDone } from "../content";
import { PROJECT_POINTS, recordCheck, toggleProject, useLearnProgress } from "../progress";
import { Checkpoint, type CheckOutcome } from "../Checkpoint";
import { checkQuestions, lastVisitedIn, lessonState, pathNext, pathStatus, placementQuestions, placementStart, stageStatus, titleOfItem } from "../journey";
import { UIJ } from "../uiJourney";
import { UIP } from "../uiPractice";
import { Rich } from "../Rich";
import { setPageContext } from "../tutor/bus";
import { UI } from "../ui";
import { UIX } from "../uiMore";
import type { L, LearningPath, PathStage, Project } from "../types";
import { ProjectCover } from "./ProjectCover";

const LEVEL_TONE = { beginner: "#5EE6C1", intermediate: "#4F9DFF", advanced: "#C3A6FF", expert: "#F24E6E" } as const;

export function PathsList() {
  const { lang } = useI18n();
  const u = UI[lang];
  return (
    <div className="mx-auto flex max-w-[1240px] flex-col gap-12 px-[var(--page-x)] pt-[120px] pb-28 md:pt-[140px]">
      <header className="flex max-w-[60ch] flex-col gap-4">
        <RevealHeading as="h1" className="t-h1">
          {u.pathsTitle}
        </RevealHeading>
        <p className="t-body-l text-mist">{u.pathsSub}</p>
      </header>
      <div className="grid gap-5 md:grid-cols-2">
        {PATHS.map((p) => (
          <PathCard key={p.id} p={p} />
        ))}
      </div>
    </div>
  );
}

const LEVEL_ORDER = ["beginner", "intermediate", "advanced", "expert"] as const;

/** Lessons, total minutes and the span of exercise levels in a path: all read from its real topics. */
function pathMeta(p: LearningPath) {
  const topics = p.stages.flatMap((s) => s.items).filter((x) => TOPIC_BY_ID[x]).map((x) => TOPIC_BY_ID[x]);
  const minutes = topics.reduce((m, t) => m + t.minutes, 0);
  const levels = topics.flatMap((t) => t.exercises.map((e) => LEVEL_ORDER.indexOf(e.level)));
  const lo = levels.length ? LEVEL_ORDER[Math.min(...levels)] : null;
  const hi = levels.length ? LEVEL_ORDER[Math.max(...levels)] : null;
  return { lessons: topics.length, minutes, lo, hi };
}

function PathCard({ p }: { p: LearningPath }) {
  const { lang } = useI18n();
  const u = UI[lang];
  const x = UIX[lang];
  const prog = useLearnProgress();
  const { covered: done, total } = pathStatus(p, prog);
  const m = pathMeta(p);
  return (
    <a href={href("paths", p.id)} className="glass-stack card-3d group flex flex-col gap-4 rounded-[26px] p-6 sm:p-8" style={{ "--accent": p.accent } as CSSProperties}>
      <span className="path-mini" aria-hidden>
        {p.stages.map((s, i) => {
          const ss = stageStatus(s, prog);
          return <span key={i} data-state={ss.complete ? "done" : ss.covered || ss.started ? "part" : undefined} />;
        })}
      </span>
      <span className="t-h2">{p.title[lang]}</span>
      <span className="t-body text-mist">{p.blurb[lang]}</span>
      <span className="t-small flex flex-wrap gap-x-4 gap-y-1 text-mist">
        <span>{x.lessons(m.lessons)}</span>
        <span>{x.stages(p.stages.length)}</span>
        <span>≈ {x.duration(m.minutes)}</span>
        {m.lo && m.hi && <span>{m.lo === m.hi ? u.levels[m.lo] : `${u.levels[m.lo]} → ${u.levels[m.hi]}`}</span>}
      </span>
      <span className="mt-auto flex items-center gap-3 pt-2">
        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-glacier/10">
          <span className="block h-full rounded-full bg-[var(--accent)]" style={{ width: `${(done / total) * 100}%` }} />
        </span>
        <span className="t-small text-mist">{u.pathProgress(done, total)}</span>
        <ArrowRight size={18} className="text-mist transition-transform group-hover:translate-x-1" />
      </span>
    </a>
  );
}

export function PathView({ path }: { path: LearningPath }) {
  const { lang } = useI18n();
  const u = UI[lang];
  const x = UIX[lang];
  const j = UIJ[lang];
  const prog = useLearnProgress();
  const st = pathStatus(path, prog);
  const next = pathNext(path, prog);
  const last = lastVisitedIn(path, prog);
  const m = pathMeta(path);
  useEffect(() => setPageContext({ topic: path.title[lang], summary: path.blurb[lang] }), [path, lang]);
  // How far down the filament the light has travelled: up to the stage that holds the next item.
  const reached = next ? next.stage : path.stages.length - 1;
  return (
    <div className="mx-auto flex max-w-[1040px] flex-col gap-10 px-[var(--page-x)] pt-[120px] pb-28 md:pt-[140px]" style={{ "--accent": path.accent } as CSSProperties}>
      <a href={href("paths")} className="t-small inline-flex items-center gap-1.5 self-start text-mist hover:text-glacier">
        <ArrowLeft size={14} /> {u.pathsTitle}
      </a>
      <header className="flex flex-col gap-4">
        <h1 className="t-h1">{path.title[lang]}</h1>
        <p className="t-body-l measure text-mist">{path.blurb[lang]}</p>
        <dl className="path-facts">
          <div>
            <dt>{x.facts.lessons}</dt>
            <dd>{m.lessons}</dd>
          </div>
          <div>
            <dt>{x.facts.stages}</dt>
            <dd>{path.stages.length}</dd>
          </div>
          <div>
            <dt>{x.facts.time}</dt>
            <dd>≈ {x.duration(m.minutes)}</dd>
          </div>
          {m.lo && m.hi && (
            <div>
              <dt>{x.levelSpan}</dt>
              <dd>{m.lo === m.hi ? u.levels[m.lo] : `${u.levels[m.lo]} → ${u.levels[m.hi]}`}</dd>
            </div>
          )}
          <div>
            <dt>{x.facts.done}</dt>
            <dd>
              {st.covered}/{st.total}
            </dd>
          </div>
        </dl>
        <div className="flex flex-wrap items-center gap-3">
          {next ? (
            <a href={linkOf(next.item)} className="btn btn-seed">
              {st.covered || last ? `${x.continuePath}: ${titleOfItem(next.item, lang)}` : `${x.startPath}: ${titleOfItem(next.item, lang)}`}
              <ArrowRight size={18} />
            </a>
          ) : (
            <p className="t-body inline-flex items-center gap-2 font-semibold text-[#5EE6C1]">
              <Check size={18} strokeWidth={3} /> {x.pathDone}
            </p>
          )}
          {last && last !== next?.item && (
            <a href={linkOf(last)} className="btn btn-ghost">
              {j.continueLast}: {titleOfItem(last, lang)}
            </a>
          )}
          <a href={href("practice", `path:${path.id}`)} className="btn btn-ghost">
            <Dumbbell size={18} /> {UIP[lang].thisPath}
          </a>
        </div>
        <p className="t-small measure text-mist">{j.orderNote}</p>
      </header>

      <Placement path={path} />

      <ol className="path-branch" style={{ "--reach": `${((reached + 0.5) / path.stages.length) * 100}%` } as CSSProperties}>
        {path.stages.map((s, i) => (
          <Stage key={s.id} path={path} stage={s} index={i} now={i === reached} nextItem={next?.item} />
        ))}
      </ol>
    </div>
  );
}

const linkOf = (it: string) => (it.startsWith("project:") ? href("projects", it.slice(8)) : href("learn", it));

function PathItem({ it, nextItem, optional }: { it: string; nextItem?: string; optional?: boolean }) {
  const { lang } = useI18n();
  const u = UI[lang];
  const j = UIJ[lang];
  const prog = useLearnProgress();
  const t = TOPIC_BY_ID[it];
  const state = t ? lessonState(t, prog) : prog.projects[it.slice(8)] ? "done" : "new";
  const isNext = it === nextItem;
  return (
    <a
      href={linkOf(it)}
      className={cn("path-item group", state === "done" && "path-item-done", state === "known" && "path-item-known", state === "started" && "path-item-started", isNext && "path-item-next", optional && "path-item-optional")}
    >
      <span className="path-item-mark" aria-hidden>
        {state === "done" || state === "known" ? <Check size={13} strokeWidth={3} /> : it.startsWith("project:") ? <Hammer size={13} /> : null}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="t-small truncate font-semibold text-glacier">{titleOfItem(it, lang)}</span>
        <span className="t-small text-mist">
          {t ? `${u.minutes(t.minutes)} · ${j.states[state]}` : j.states[state === "done" ? "done" : "new"]}
        </span>
      </span>
      {isNext && <span className="path-next-tag">{u.nextStep}</span>}
    </a>
  );
}

function Stage({ path, stage: s, index: i, now, nextItem }: { path: LearningPath; stage: PathStage; index: number; now: boolean; nextItem?: string }) {
  const { lang } = useI18n();
  const u = UI[lang];
  const x = UIX[lang];
  const j = UIJ[lang];
  const prog = useLearnProgress();
  const ss = stageStatus(s, prog);
  return (
    <motion.li id={`stage-${s.id}`} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} className="path-stage scroll-mt-28">
      <span className={cn("path-node", ss.complete && "path-node-done", now && !ss.complete && "path-node-now")} aria-hidden>
        {ss.complete ? <Check size={14} strokeWidth={3} /> : i + 1}
      </span>
      <div className="flex flex-wrap items-baseline gap-x-3">
        <span className="t-small font-semibold text-[var(--accent)]">{j.stageOf(i + 1, path.stages.length)}</span>
        <h2 className="t-h3">{s.title[lang]}</h2>
        <span className="t-small text-mist">{ss.complete ? x.stageDone : `${ss.covered}/${ss.total}`}</span>
      </div>
      <div className="stage-brief">
        <p className="t-body text-glacier/85">{s.intro[lang]}</p>
        <div className="flex flex-col gap-1.5">
          <span className="stage-label">{j.goalsTitle}</span>
          <ul className="stage-goals t-small text-glacier/85">
            {s.goals.map((g, k) => (
              <li key={k}>{g[lang]}</li>
            ))}
          </ul>
        </div>
      </div>
      <span className="stage-label">{j.core}</span>
      <div className="grid gap-2 sm:grid-cols-2">
        {s.items.map((it) => (
          <PathItem key={it} it={it} nextItem={nextItem} />
        ))}
      </div>
      {s.optional?.length ? (
        <>
          <span className="stage-label">
            {j.optional} <span className="font-normal normal-case tracking-normal">· {j.optionalNote}</span>
          </span>
          <div className="grid gap-2 sm:grid-cols-2">
            {s.optional.map((it) => (
              <PathItem key={it} it={it} optional />
            ))}
          </div>
        </>
      ) : null}
      <StageCheck path={path} stage={s} />
      <span className="sr-only">{u.stage(i + 1)}</span>
    </motion.li>
  );
}

function StageCheck({ path, stage }: { path: LearningPath; stage: PathStage }) {
  const { lang } = useI18n();
  const j = UIJ[lang];
  const prog = useLearnProgress();
  const [open, setOpen] = useState(false);
  const [run, setRun] = useState(0);
  const lessons = stage.items.filter((it) => TOPIC_BY_ID[it]);
  const { questions, untested } = useMemo(() => checkQuestions(lessons), [stage]); // eslint-disable-line react-hooks/exhaustive-deps
  const key = `${path.id}/${stage.id}`;
  const prev = prog.checks[key];
  if (!questions.length) return null;
  const onSubmit = (r: CheckOutcome[]) => {
    const byTopic = new Map<string, boolean>();
    for (const q of r) byTopic.set(q.topic, (byTopic.get(q.topic) ?? true) && q.ok);
    const known = [...byTopic].filter(([, ok]) => ok).map(([t]) => t);
    recordCheck(key, r.filter((q) => q.ok).length, r.length, known);
  };
  const summary = (r: CheckOutcome[]) => {
    const score = r.filter((q) => q.ok).length;
    const byTopic = new Map<string, boolean>();
    for (const q of r) byTopic.set(q.topic, (byTopic.get(q.topic) ?? true) && q.ok);
    const good = [...byTopic].filter(([, ok]) => ok).map(([t]) => t);
    const bad = [...byTopic].filter(([, ok]) => !ok).map(([t]) => t);
    return (
      <div className="flex flex-col gap-2" role="status">
        <p className="t-h3">{j.score(score, r.length)}</p>
        <p className="t-body text-mist">{bad.length ? j.notPassed : j.passed}</p>
        <TopicLinks label={j.markedKnown} ids={good} />
        <TopicLinks label={j.toReview} ids={bad} />
        {untested.length > 0 && <TopicLinks label={j.untested} ids={untested} />}
      </div>
    );
  };
  return (
    <div className="check-panel">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="t-body font-semibold">{j.checkTitle}</span>
          {!open && <span className="t-small measure text-mist">{j.checkBody(questions.length)}</span>}
          {prev && !open && <span className="t-small text-glacier/80">{j.checkBest(prev.best, prev.total)}</span>}
        </div>
        {!open && (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setRun((n) => n + 1);
              setOpen(true);
            }}
          >
            {prev ? j.checkRetake : j.checkStart}
          </button>
        )}
      </div>
      {open && <Checkpoint key={run} id={key} items={questions} onSubmit={onSubmit} onClose={() => setOpen(false)} summary={summary} />}
    </div>
  );
}

function TopicLinks({ label, ids }: { label: string; ids: string[] }) {
  const { lang } = useI18n();
  if (!ids.length) return null;
  return (
    <p className="t-small flex flex-wrap items-center gap-x-2 gap-y-1 text-mist">
      <span>{label}:</span>
      {ids.map((id) => (
        <a key={id} href={href("learn", id)} className="font-semibold text-glacier underline decoration-glacier/30 underline-offset-4 hover:decoration-glacier">
          {titleOfItem(id, lang)}
        </a>
      ))}
    </p>
  );
}

function Placement({ path }: { path: LearningPath }) {
  const { lang } = useI18n();
  const j = UIJ[lang];
  const prog = useLearnProgress();
  const [open, setOpen] = useState(false);
  const [run, setRun] = useState(0);
  const qs = useMemo(() => placementQuestions(path), [path]);
  const key = `${path.id}/placement`;
  const prev = prog.checks[key];
  if (qs.length < 2) return null;
  const items = qs.map((q) => ({ topic: q.topic, ex: q.ex, stage: q.stage }));
  const goTo = (stage: number) => {
    const el = document.getElementById(`stage-${path.stages[stage].id}`);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const resultLine = (start: number, allRight: boolean) => (allRight ? j.placeAllRight : j.placeResult(start + 1, path.stages[start].title[lang]));
  return (
    <section className="check-panel" aria-labelledby={`${path.id}-place`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex max-w-[64ch] flex-col gap-1">
          <h2 id={`${path.id}-place`} className="t-body font-semibold">
            {j.placeTitle}
          </h2>
          {!open && <p className="t-small text-mist">{j.placeBody(qs.length)}</p>}
          {prev && !open && prev.start !== undefined && <p className="t-small text-glacier/85">{resultLine(prev.start, prev.score === prev.total)}</p>}
        </div>
        {!open && (
          <div className="flex flex-wrap gap-2">
            {prev && prev.start !== undefined && prev.score !== prev.total && (
              <button type="button" className="btn btn-ghost" onClick={() => goTo(prev.start!)}>
                {j.placeGo}
              </button>
            )}
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                setRun((n) => n + 1);
                setOpen(true);
              }}
            >
              {prev ? j.placeRetake : j.placeStart}
            </button>
          </div>
        )}
      </div>
      {open && (
        <Checkpoint
          key={run}
          id={key}
          items={items}
          onSubmit={(r) => {
            const start = placementStart(r.map((q) => ({ stage: q.stage ?? 0, ok: q.ok })), path.stages.length);
            recordCheck(key, r.filter((q) => q.ok).length, r.length, [], start);
          }}
          onClose={() => setOpen(false)}
          summary={(r) => {
            const score = r.filter((q) => q.ok).length;
            const start = placementStart(r.map((q) => ({ stage: q.stage ?? 0, ok: q.ok })), path.stages.length);
            return (
              <div className="flex flex-col items-start gap-2" role="status">
                <p className="t-h3">{j.score(score, r.length)}</p>
                <p className="t-body text-glacier/90">{resultLine(start, score === r.length)}</p>
                {score !== r.length && (
                  <button
                    type="button"
                    className="btn btn-seed"
                    onClick={() => {
                      setOpen(false);
                      setTimeout(() => goTo(start), 50);
                    }}
                  >
                    {j.placeGo} <ArrowRight size={18} />
                  </button>
                )}
              </div>
            );
          }}
        />
      )}
    </section>
  );
}

export function ProjectsList() {
  const { lang } = useI18n();
  const u = UI[lang];
  const x = UIX[lang];
  const prog = useLearnProgress();
  const [level, setLevel] = useState<Project["level"] | "all">("all");
  const levels = LEVEL_ORDER.filter((l) => PROJECTS.some((p) => p.level === l));
  const shown = PROJECTS.filter((p) => level === "all" || p.level === level).sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level));
  return (
    <div className="mx-auto flex max-w-[1240px] flex-col gap-10 px-[var(--page-x)] pt-[120px] pb-28 md:pt-[140px]">
      <header className="flex max-w-[60ch] flex-col gap-4">
        <RevealHeading as="h1" className="t-h1">
          {u.projectsTitle}
        </RevealHeading>
        <p className="t-body-l text-mist">{u.projectsSub}</p>
      </header>
      <div role="group" aria-label={x.allLevels} className="flex flex-wrap gap-2">
        {(["all", ...levels] as const).map((l) => (
          <button
            key={l}
            type="button"
            aria-pressed={level === l}
            onClick={() => setLevel(l)}
            className="level-chip"
            style={{ "--accent": l === "all" ? "#EEF3FF" : LEVEL_TONE[l] } as CSSProperties}
          >
            {l === "all" ? x.allLevels : u.levels[l]}
            <span className="text-mist">{l === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.level === l).length}</span>
          </button>
        ))}
      </div>
      {shown.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((p) => (
            <a key={p.id} href={href("projects", p.id)} className="glass-stack card-3d group flex flex-col gap-3 rounded-[22px] p-5" style={{ "--accent": LEVEL_TONE[p.level] } as CSSProperties}>
              <ProjectCover id={p.id} className="c3-mid -mx-1 -mt-1" />
              <span className="c3-near flex items-center justify-between gap-3">
                <span className="t-small rounded-full px-2.5 py-0.5 font-semibold" style={{ color: LEVEL_TONE[p.level], background: `color-mix(in srgb, ${LEVEL_TONE[p.level]} 14%, transparent)` }}>
                  {u.levels[p.level]}
                </span>
                <span className={cn("t-small inline-flex items-center gap-1", prog.projects[p.id] ? "text-[#5EE6C1]" : "text-mist")}>
                  {prog.projects[p.id] ? <Check size={13} strokeWidth={3} /> : <Hammer size={13} />}
                  {prog.projects[p.id] ? x.status2.built : x.status2.notBuilt}
                </span>
              </span>
              <span className="t-h3 c3-near">{p.title[lang]}</span>
              <span className="t-small text-mist">{p.goal[lang]}</span>
              <span className="t-small text-mist/90">
                {x.stepsCount(p.steps.length)}
                {p.hours ? ` · ${x.hours(p.hours)}` : ""} · {x.basedOn(p.topics.filter((t) => TOPIC_BY_ID[t]).length)}
              </span>
              <span className="mt-auto flex flex-wrap gap-1.5 pt-2">
                {p.tech.slice(0, 4).map((t) => (
                  <span key={t} className="code-font rounded-[7px] bg-glacier/[0.06] px-2 py-0.5 text-[0.75rem] text-glacier/80">
                    {t}
                  </span>
                ))}
              </span>
            </a>
          ))}
        </div>
      ) : (
        <p className="t-body text-mist">{x.nothingAtLevel}</p>
      )}
    </div>
  );
}

function ProjectSection({ title, items }: { title: string; items: L[] }) {
  const { lang } = useI18n();
  return (
    <section className="flex flex-col gap-3">
      <h2 className="t-h3">{title}</h2>
      <ul className="t-body measure flex list-disc flex-col gap-2 pl-6 text-glacier/90 marker:text-[var(--accent)]">
        {items.map((it, i) => (
          <li key={i}>
            <Rich text={it[lang]} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectView({ project: p }: { project: Project }) {
  const { lang } = useI18n();
  const u = UI[lang];
  const x = UIX[lang];
  const prog = useLearnProgress();
  const built = !!prog.projects[p.id];
  useEffect(() => setPageContext({ topic: p.title[lang], summary: p.goal[lang] }), [p, lang]);
  return (
    <article className="mx-auto flex max-w-[1040px] flex-col gap-10 px-[var(--page-x)] pt-[120px] pb-28 md:pt-[140px]" style={{ "--accent": LEVEL_TONE[p.level] } as CSSProperties}>
      <a href={href("projects")} className="t-small inline-flex items-center gap-1.5 self-start text-mist hover:text-glacier">
        <ArrowLeft size={14} /> {u.projectsTitle}
      </a>
      <header className="flex flex-col gap-4">
        <span className="t-small self-start rounded-full px-2.5 py-0.5 font-semibold" style={{ color: LEVEL_TONE[p.level], background: `color-mix(in srgb, ${LEVEL_TONE[p.level]} 14%, transparent)` }}>
          {u.levels[p.level]}
        </span>
        <h1 className="t-h1">{p.title[lang]}</h1>
        <p className="t-small text-mist">
          {x.stepsCount(p.steps.length)}
          {p.hours ? ` · ${x.hours(p.hours)}` : ""} · {built ? x.status2.built : x.status2.notBuilt}
        </p>
        <p className="t-body-l measure text-mist">
          <span className="font-semibold text-glacier">{u.goal}: </span>
          {p.goal[lang]}
        </p>
        {(p.problem || p.result) && (
          <div className="grid gap-3 md:grid-cols-2">
            {p.problem && (
              <div className="glass-stack rounded-[18px] p-4">
                <p className="t-small mb-1.5 font-semibold text-[var(--accent)]">{x.problem}</p>
                <p className="t-body text-glacier/90">
                  <Rich text={p.problem[lang]} />
                </p>
              </div>
            )}
            {p.result && (
              <div className="glass-stack rounded-[18px] p-4">
                <p className="t-small mb-1.5 font-semibold text-[#5EE6C1]">{x.result}</p>
                <p className="t-body text-glacier/90">
                  <Rich text={p.result[lang]} />
                </p>
              </div>
            )}
          </div>
        )}
        <div className="flex flex-wrap gap-1.5" aria-label={u.technologies}>
          {p.tech.map((t) => (
            <span key={t} className="code-font rounded-[8px] border border-glacier/12 px-2.5 py-1 text-[0.8rem] text-glacier/85">
              {t}
            </span>
          ))}
        </div>
      </header>
      <section className="flex flex-col gap-3">
        <h2 className="t-h3">{x.beforeYouStart}</h2>
        <p className="t-small text-mist">{x.basedOn(p.topics.filter((t) => TOPIC_BY_ID[t]).length)}</p>
        <div className="flex flex-wrap gap-2">
          {p.topics
            .filter((t) => TOPIC_BY_ID[t])
            .map((t) => {
              const ok = topicDone(TOPIC_BY_ID[t], prog.solved);
              return (
                <a key={t} href={href("learn", t)} className={cn("t-small inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-glacier/90 hover:bg-glacier/5", ok ? "border-[#5EE6C1]/40" : "border-glacier/14")}>
                  {ok && <Check size={13} strokeWidth={3} className="text-[#5EE6C1]" />}
                  {TOPIC_BY_ID[t].title[lang]}
                </a>
              );
            })}
        </div>
      </section>
      <ProjectSection title={u.requirements} items={p.requirements} />
      <section className="flex flex-col gap-4">
        <h2 className="t-h3">{u.steps}</h2>
        <ol className="flex flex-col gap-4">
          {p.steps.map((s, i) => (
            <li key={i} className="glass-stack flex flex-col gap-3 rounded-[20px] p-5">
              <span className="flex items-baseline gap-3">
                <span className="t-data text-[var(--accent)]">{String(i + 1).padStart(2, "0")}</span>
                <span className="t-body font-semibold">{s.title[lang]}</span>
              </span>
              <p className="t-body text-glacier/85">
                <Rich text={s.body[lang]} />
              </p>
              {s.code && <CodeBlock code={s.code} label={/^(CREATE|SELECT)/.test(s.code) ? "SQL" : "Python"} copyLabel={u.copy} copiedLabel={u.copied} plain={/^(CREATE|SELECT)/.test(s.code)} />}
              {s.result && (
                <p className="t-small flex items-start gap-2 rounded-[12px] border border-[#5EE6C1]/20 bg-[#5EE6C1]/[0.05] px-3 py-2 text-glacier/90">
                  <Check size={14} strokeWidth={3} className="mt-[3px] shrink-0 text-[#5EE6C1]" aria-hidden />
                  <span>
                    <span className="font-semibold text-[#5EE6C1]">{x.stageResult}: </span>
                    <Rich text={s.result[lang]} />
                  </span>
                </p>
              )}
            </li>
          ))}
        </ol>
      </section>
      {p.testing && p.testing.length > 0 && <ProjectSection title={x.testing} items={p.testing} />}
      <ProjectSection title={u.challenges} items={p.challenges} />
      <ProjectSection title={u.extensions} items={p.extensions} />
      <ProjectSection title={x.whatYouLearn} items={p.skills} />
      <section className="flex flex-col gap-2">
        <h2 className="t-h3">{p.criteria?.length ? x.criteria : x.completion}</h2>
        {p.criteria && p.criteria.length > 0 && (
          <ul className="flex flex-col gap-2">
            {p.criteria.map((c, i) => (
              <li key={i} className="t-body flex items-start gap-2.5 text-glacier/90">
                <span aria-hidden className="mt-[0.35em] grid size-4 shrink-0 place-items-center rounded-[5px] border border-[var(--accent)]/60" />
                <Rich text={c[lang]} />
              </li>
            ))}
          </ul>
        )}
        <p className="t-body measure text-glacier/85">{x.completionBody}</p>
      </section>
      <div className="flex flex-wrap items-center gap-3 border-t border-glacier/10 pt-8">
        <Button variant={built ? "toggle" : "stamp"} active={built} onClick={() => toggleProject(p.id)}>
          {built ? <Check size={16} strokeWidth={3} /> : <Hammer size={16} />}
          {built ? u.projectDone : u.markProjectDone}
        </Button>
        <span className="t-small text-mist">+{PROJECT_POINTS} pts</span>
      </div>
    </article>
  );
}

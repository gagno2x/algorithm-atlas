import { useEffect, type CSSProperties } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Hammer } from "lucide-react";
import { useI18n } from "../../i18n/I18n";
import { RevealHeading } from "../../layout/Reveal";
import { href } from "../../router";
import { Button } from "../../ui/Button";
import { CodeBlock } from "../../ui/CodeBlock";
import { cn } from "../../ui/cn";
import { PATHS, PROJECT_BY_ID, PROJECTS, TOPIC_BY_ID, TOPICS, topicDone } from "../content";
import { PROJECT_POINTS, toggleProject, useLearnProgress } from "../progress";
import { Rich } from "../Rich";
import { pathItemDone } from "../stats";
import { setPageContext } from "../tutor/bus";
import { UI } from "../ui";
import type { L, LearningPath, Project } from "../types";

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

function PathCard({ p }: { p: LearningPath }) {
  const { lang } = useI18n();
  const u = UI[lang];
  const prog = useLearnProgress();
  const doneSet = new Set(TOPICS.filter((t) => topicDone(t, prog.solved)).map((t) => t.id));
  const items = p.stages.flatMap((s) => s.items);
  const done = items.filter((x) => pathItemDone(x, prog, doneSet)).length;
  return (
    <a href={href("paths", p.id)} className="glass-stack group flex flex-col gap-4 rounded-[26px] p-6 transition-transform duration-200 hover:-translate-y-1 sm:p-8" style={{ "--accent": p.accent } as CSSProperties}>
      <span className="h-1 w-12 rounded-full bg-[var(--accent)]" />
      <span className="t-h2">{p.title[lang]}</span>
      <span className="t-body text-mist">{p.blurb[lang]}</span>
      <ol className="flex flex-wrap gap-1.5">
        {p.stages.map((s, i) => (
          <li key={i} className="t-small rounded-full border border-glacier/12 px-2.5 py-1 text-glacier/85">
            {s.title[lang]}
          </li>
        ))}
      </ol>
      <span className="mt-auto flex items-center gap-3 pt-2">
        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-glacier/10">
          <span className="block h-full rounded-full bg-[var(--accent)]" style={{ width: `${(done / items.length) * 100}%` }} />
        </span>
        <span className="t-small text-mist">{u.pathProgress(done, items.length)}</span>
        <ArrowRight size={18} className="text-mist transition-transform group-hover:translate-x-1" />
      </span>
    </a>
  );
}

export function PathView({ path }: { path: LearningPath }) {
  const { lang } = useI18n();
  const u = UI[lang];
  const prog = useLearnProgress();
  const doneSet = new Set(TOPICS.filter((t) => topicDone(t, prog.solved)).map((t) => t.id));
  const all = path.stages.flatMap((s) => s.items);
  const nextItem = all.find((x) => !pathItemDone(x, prog, doneSet));
  useEffect(() => setPageContext({ topic: path.title[lang], summary: path.blurb[lang] }), [path, lang]);
  const linkOf = (it: string) => (it.startsWith("project:") ? href("projects", it.slice(8)) : href("learn", it));
  const titleOf = (it: string) => (it.startsWith("project:") ? PROJECT_BY_ID[it.slice(8)]?.title[lang] : TOPIC_BY_ID[it]?.title[lang]) ?? it;
  return (
    <div className="mx-auto flex max-w-[1040px] flex-col gap-10 px-[var(--page-x)] pt-[120px] pb-28 md:pt-[140px]" style={{ "--accent": path.accent } as CSSProperties}>
      <a href={href("paths")} className="t-small inline-flex items-center gap-1.5 self-start text-mist hover:text-glacier">
        <ArrowLeft size={14} /> {u.pathsTitle}
      </a>
      <header className="flex flex-col gap-4">
        <h1 className="t-h1">{path.title[lang]}</h1>
        <p className="t-body-l measure text-mist">{path.blurb[lang]}</p>
        <p className="t-small text-mist">{u.pathProgress(all.filter((x) => pathItemDone(x, prog, doneSet)).length, all.length)}</p>
        {nextItem && (
          <a href={linkOf(nextItem)} className="btn btn-seed self-start">
            {u.nextStep}: {titleOf(nextItem)}
            <ArrowRight size={18} />
          </a>
        )}
      </header>
      <ol className="relative flex flex-col gap-8 border-l border-glacier/10 pl-6 sm:pl-9">
        {path.stages.map((s, i) => {
          const sd = s.items.filter((x) => pathItemDone(x, prog, doneSet)).length;
          return (
            <motion.li key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} className="relative flex flex-col gap-3">
              <span className={cn("absolute top-1 -left-[33px] grid size-4 place-items-center rounded-full border-2 sm:-left-[45px]", sd === s.items.length ? "border-[#5EE6C1] bg-[#5EE6C1]" : "border-[var(--accent)] bg-ink")} aria-hidden />
              <div className="flex flex-wrap items-baseline gap-x-3">
                <span className="t-small font-semibold text-[var(--accent)]">{u.stage(i + 1)}</span>
                <h2 className="t-h3">{s.title[lang]}</h2>
                <span className="t-small text-mist">
                  {sd}/{s.items.length}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {s.items.map((it) => {
                  const ok = pathItemDone(it, prog, doneSet);
                  const isNext = it === nextItem;
                  return (
                    <a
                      key={it}
                      href={linkOf(it)}
                      className={cn(
                        "t-small inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 transition-colors hover:bg-glacier/5",
                        ok ? "border-[#5EE6C1]/40 text-glacier" : isNext ? "border-[var(--accent)] text-glacier" : "border-glacier/14 text-glacier/85",
                      )}
                    >
                      {ok ? <Check size={13} strokeWidth={3} className="text-[#5EE6C1]" /> : it.startsWith("project:") ? <Hammer size={13} className="text-mist" /> : null}
                      {titleOf(it)}
                    </a>
                  );
                })}
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

export function ProjectsList() {
  const { lang } = useI18n();
  const u = UI[lang];
  const prog = useLearnProgress();
  return (
    <div className="mx-auto flex max-w-[1240px] flex-col gap-12 px-[var(--page-x)] pt-[120px] pb-28 md:pt-[140px]">
      <header className="flex max-w-[60ch] flex-col gap-4">
        <RevealHeading as="h1" className="t-h1">
          {u.projectsTitle}
        </RevealHeading>
        <p className="t-body-l text-mist">{u.projectsSub}</p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {PROJECTS.map((p) => (
          <a key={p.id} href={href("projects", p.id)} className="glass-stack group flex flex-col gap-3 rounded-[22px] p-5 transition-transform duration-200 hover:-translate-y-1" style={{ "--accent": LEVEL_TONE[p.level] } as CSSProperties}>
            <span className="flex items-center justify-between gap-3">
              <span className="t-small rounded-full px-2.5 py-0.5 font-semibold" style={{ color: LEVEL_TONE[p.level], background: `color-mix(in srgb, ${LEVEL_TONE[p.level]} 14%, transparent)` }}>
                {u.levels[p.level]}
              </span>
              {prog.projects[p.id] && (
                <span className="t-small inline-flex items-center gap-1 text-[#5EE6C1]">
                  <Check size={13} strokeWidth={3} /> {u.projectDone}
                </span>
              )}
            </span>
            <span className="t-h3">{p.title[lang]}</span>
            <span className="t-small text-mist">{p.goal[lang]}</span>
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
        <p className="t-body-l measure text-mist">
          <span className="font-semibold text-glacier">{u.goal}: </span>
          {p.goal[lang]}
        </p>
        <div className="flex flex-wrap gap-1.5" aria-label={u.technologies}>
          {p.tech.map((t) => (
            <span key={t} className="code-font rounded-[8px] border border-glacier/12 px-2.5 py-1 text-[0.8rem] text-glacier/85">
              {t}
            </span>
          ))}
        </div>
      </header>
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
            </li>
          ))}
        </ol>
      </section>
      <ProjectSection title={u.challenges} items={p.challenges} />
      <ProjectSection title={u.extensions} items={p.extensions} />
      <ProjectSection title={u.skills} items={p.skills} />
      <section className="flex flex-col gap-3">
        <h2 className="t-h3">{u.builtOn}</h2>
        <div className="flex flex-wrap gap-2">
          {p.topics
            .filter((t) => TOPIC_BY_ID[t])
            .map((t) => (
              <a key={t} href={href("learn", t)} className="t-small rounded-full border border-glacier/14 px-3 py-1.5 text-glacier/90 hover:bg-glacier/5">
                {TOPIC_BY_ID[t].title[lang]}
              </a>
            ))}
        </div>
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

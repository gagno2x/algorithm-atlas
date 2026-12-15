import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowRight, BookOpen, Check, Clock, Dumbbell, Hammer, PlayCircle, Search, X } from "lucide-react";
import { useI18n } from "../../i18n/I18n";
import { RevealHeading } from "../../layout/Reveal";
import { jumpToId } from "../../motion/SmoothScroll";
import { clearLearnArea, href, peekLearnArea } from "../../router";
import { cn } from "../../ui/cn";
import { AREAS, PATH_BY_ID, PATHS, PROJECT_BY_ID, PROJECTS, TOPIC_BY_ID, TOPICS, topicRatio } from "../content";
import { continueInfo, matchesStatus, recommendations, searchAtlas, START_PATH, type Recommendation, type StatusFilter } from "../hub";
import { lessonState, pathStatus, titleOfItem } from "../journey";
import { useLearnProgress } from "../progress";
import { UI } from "../ui";
import { UIH } from "../uiHub";
import type { AreaId, Topic } from "../types";
import { UIJ } from "../uiJourney";
import { DailyChallenge } from "./DailyChallenge";
import { KnowledgeMap } from "./KnowledgeMap";

/** Cards shown per area before "Show all" (the full catalogue is 100+ lessons). */
const PREVIEW = 6;

const itemHref = (item: string) => (item.startsWith("project:") ? href("projects", item.slice(8)) : href("learn", item));

export function Hub() {
  const { lang } = useI18n();
  const u = UI[lang];
  const h = UIH[lang];
  const totalEx = TOPICS.reduce((s, t) => s + t.exercises.length, 0);

  // Arriving from a node of the hero tree: start at that area (after the router's scroll-to-top).
  useEffect(() => {
    const area = peekLearnArea();
    if (!area) return;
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
      <header className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="flex flex-col gap-5 lg:col-span-6 lg:pt-4">
          <p className="t-small font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">{u.hubKicker}</p>
          <RevealHeading as="h1" className="t-display max-w-[16ch]">
            {u.hubTitle}
          </RevealHeading>
          <p className="t-body-l measure text-mist">{u.hubSub}</p>
          <p className="t-small text-mist">
            {u.topicsCount(TOPICS.length)} · {u.exercisesCount(totalEx)} · {h.projectsCount(PROJECTS.length)}
          </p>
        </div>
        <div className="lg:col-span-6">
          <ContinuePanel />
        </div>
      </header>

      <Flow totalEx={totalEx} />

      <Levels />

      <Recommendations />

      <section aria-labelledby="paths-h" className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h2 id="paths-h" className="t-h2">
            {u.pathsTitle}
          </h2>
          <p className="t-body measure text-mist">{u.pathsSub}</p>
        </div>
        <PathCards />
      </section>

      <Catalog />

      <DailyChallenge />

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

/* ───────────────────────── Curriculum levels ───────────────────────── */

const LEVELS: { areas: AreaId[]; color: string }[] = [
  { areas: ["foundations"], color: "#a1a1aa" },
  { areas: ["fundamentals", "oop"], color: "#5EE6C1" },
  { areas: ["ds"], color: "#4F9DFF" },
  { areas: ["algorithms"], color: "#ff5a4e" },
  { areas: ["engineering", "tech"], color: "#FFB23F" },
];

/**
 * The curriculum as five levels, from no programming at all to engineering. Progress counts only
 * lessons the learner finished or marked as known; nothing is assumed.
 */
function Levels() {
  const { lang } = useI18n();
  const h = UIH[lang];
  const prog = useLearnProgress();
  return (
    <section aria-labelledby="levels-h" className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <h2 id="levels-h" className="t-h2">
          {h.levelsTitle}
        </h2>
        <p className="t-body measure text-mist">{h.levelsSub}</p>
      </div>
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {LEVELS.map((lv, i) => {
          const topics = TOPICS.filter((t) => lv.areas.includes(t.area));
          const done = topics.filter((t) => ["done", "known"].includes(lessonState(t, prog))).length;
          const pct = topics.length ? Math.round((done / topics.length) * 100) : 0;
          const first = lv.areas[0];
          return (
            <li key={first} className="glass-stack card-3d relative flex flex-col gap-3 rounded-[22px] p-5" style={{ "--accent": lv.color } as CSSProperties}>
              <span className="c3-near flex items-baseline justify-between gap-2">
                <span className="code-font text-[0.78rem] font-semibold text-[var(--accent)]">L{i + 1}</span>
                <span className="t-small text-mist">{UI[lang].topicsCount(topics.length)}</span>
              </span>
              <a
                href={`#area-${first}`}
                onClick={(e) => {
                  e.preventDefault();
                  jumpToId(`area-${first}`, -96);
                }}
                className="t-body c3-near font-semibold text-glacier after:absolute after:inset-0 after:rounded-[22px] focus-visible:outline-none"
              >
                {h.levelNames[i]}
              </a>
              <span className="t-small text-mist">{h.levelBlurbs[i]}</span>
              <span className="mt-auto flex flex-col gap-1.5 pt-1">
                <span className="h-1.5 overflow-hidden rounded-full bg-glacier/10" aria-hidden>
                  <span className="block h-full rounded-full bg-[var(--accent)] transition-[width] duration-500" style={{ width: `${pct}%` }} />
                </span>
                <span className="t-small text-mist">{h.levelDone(done, topics.length)}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ───────────────────────── Continue / where to start ───────────────────────── */

function ContinuePanel() {
  const { lang } = useI18n();
  const h = UIH[lang];
  const prog = useLearnProgress();
  const info = useMemo(() => continueInfo(prog), [prog]);

  if (!info.lesson && !info.path) {
    const start = PATH_BY_ID[START_PATH];
    const first = start.stages[0].items[0];
    return (
      <div className="glass-stack flex flex-col gap-1 rounded-[26px] p-2">
        <p className="t-small px-4 pt-3 pb-1 font-semibold tracking-[0.12em] text-mist uppercase">{h.startKicker}</p>
        <StartOption
          accent={start.accent}
          title={h.startNewTitle}
          body={h.startNewBody}
          cta={h.startNewCta}
          to={href("learn", first)}
          primary
          note={`${start.title[lang]} · ${titleOfItem(first, lang)}`}
        />
        <StartOption accent="#4F9DFF" title={h.startKnownTitle} body={h.startKnownBody} cta={h.startKnownCta} to="#paths-h" onJump />
      </div>
    );
  }

  const nextTitle = info.next ? (info.next.kind === "project" ? PROJECT_BY_ID[info.next.id]?.title[lang] : TOPIC_BY_ID[info.next.id]?.title[lang]) : null;
  const nextHref = info.next ? (info.next.kind === "project" ? href("projects", info.next.id) : href("learn", info.next.id)) : href("learn");
  const sameAsLast = info.next?.kind === "lesson" && info.next.id === info.lesson?.id;
  const accent = info.path?.accent ?? "#5b9dff";
  return (
    <div className="glass-stack flex flex-col gap-5 rounded-[26px] p-6 sm:p-7" style={{ "--accent": accent } as CSSProperties}>
      <p className="t-small font-semibold tracking-[0.12em] text-[var(--accent)] uppercase">{h.continueKicker}</p>
      {info.lesson && (
        <div className="flex flex-col gap-2">
          <span className="t-small text-mist">{h.lastLesson}</span>
          <a href={href("learn", info.lesson.id)} className="t-h3 w-fit text-glacier decoration-[var(--accent)] underline-offset-4 hover:underline">
            {info.lesson.title[lang]}
          </a>
          <Meter value={info.solved} total={info.total} label={info.total ? h.exercisesSolved(info.solved, info.total) : h.noExercises} />
        </div>
      )}
      {info.path && (
        <div className="flex flex-col gap-2 border-t border-glacier/8 pt-4">
          <span className="t-small text-mist">{h.yourPath}</span>
          <a href={href("paths", info.path.id)} className="t-body w-fit font-semibold text-glacier decoration-[var(--accent)] underline-offset-4 hover:underline">
            {info.path.title[lang]}
          </a>
          <Meter value={info.covered} total={info.pathTotal} label={h.pathCovered(info.covered, info.pathTotal)} />
        </div>
      )}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <a href={nextHref} className="btn btn-seed">
          {sameAsLast ? h.continueLesson : h.continueNext}
          <ArrowRight size={18} />
        </a>
        {!sameAsLast && nextTitle && (
          <span className="t-small text-mist">
            {h.nextUp}: <span className="text-glacier">{nextTitle}</span>
          </span>
        )}
        <a href={href("progress")} className="t-small ml-auto text-mist underline-offset-4 hover:text-glacier hover:underline">
          {h.viewProgress} →
        </a>
      </div>
    </div>
  );
}

function StartOption({ accent, title, body, cta, to, primary, note, onJump }: { accent: string; title: string; body: string; cta: string; to: string; primary?: boolean; note?: string; onJump?: boolean }) {
  return (
    <div className={cn("flex flex-col gap-3 rounded-[20px] p-5", primary && "bg-glacier/[0.04]")} style={{ "--accent": accent } as CSSProperties}>
      <div className="flex items-center gap-3">
        <span className="h-5 w-1 rounded-full bg-[var(--accent)]" aria-hidden />
        <h2 className="t-h3">{title}</h2>
      </div>
      <p className="t-body text-mist">{body}</p>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <a
          href={to}
          className={primary ? "btn btn-seed" : "btn btn-ghost"}
          onClick={
            onJump
              ? (e) => {
                  e.preventDefault();
                  jumpToId(to.slice(1), -110);
                }
              : undefined
          }
        >
          {cta}
          <ArrowRight size={18} />
        </a>
        {note && <span className="t-small text-mist">{note}</span>}
      </div>
    </div>
  );
}

function Meter({ value, total, label }: { value: number; total: number; label: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="t-small text-mist">{label}</span>
      <span className="block h-1.5 overflow-hidden rounded-full bg-glacier/10" aria-hidden>
        <span className="block h-full rounded-full bg-[var(--accent)] transition-[width] duration-500" style={{ width: `${total ? (value / total) * 100 : 0}%` }} />
      </span>
    </div>
  );
}

/* ───────────────────────── Learn → see → practise → build ───────────────────────── */

function Flow({ totalEx }: { totalEx: number }) {
  const { lang } = useI18n();
  const u = UI[lang];
  const h = UIH[lang];
  const steps: { key: keyof typeof h.flow; icon: ReactNode; color: string; to: string; meta: string; extra?: { label: string; to: string } }[] = [
    { key: "learn", icon: <BookOpen size={20} />, color: "#5b9dff", to: "#catalog-h", meta: u.topicsCount(TOPICS.length) },
    { key: "see", icon: <PlayCircle size={20} />, color: "#5EE6C1", to: href("explore"), meta: u.explorerTitle, extra: { label: h.flowExtra.classics, to: href("algorithms", "classics") } },
    { key: "practise", icon: <Dumbbell size={20} />, color: "#4F9DFF", to: href("practice"), meta: u.exercisesCount(totalEx), extra: { label: h.flowExtra.python, to: href("python") } },
    { key: "build", icon: <Hammer size={20} />, color: "#FFB23F", to: href("projects"), meta: h.projectsCount(PROJECTS.length) },
  ];
  return (
    <nav aria-labelledby="flow-h" className="flex flex-col gap-5">
      <h2 id="flow-h" className="t-h3 text-mist">
        {h.flowTitle}
      </h2>
      <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.key} className="glass-stack group relative flex flex-col gap-3 rounded-[22px] p-5 transition-[transform,border-color] duration-200 focus-within:-translate-y-0.5 hover:-translate-y-0.5" style={{ "--accent": s.color } as CSSProperties}>
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--accent)]/12 text-[var(--accent)]" aria-hidden>
                {s.icon}
              </span>
              <span className="code-font text-[0.72rem] text-mist/70" aria-hidden>
                0{i + 1}
              </span>
            </div>
            <a
              href={s.to}
              className="t-h3 text-glacier after:absolute after:inset-0 after:rounded-[22px] focus-visible:outline-none"
              onClick={
                s.to.startsWith("#") && !s.to.startsWith("#/")
                  ? (e) => {
                      e.preventDefault();
                      jumpToId(s.to.slice(1), -110);
                    }
                  : undefined
              }
            >
              {h.flow[s.key][0]}
            </a>
            <p className="t-small text-mist">{h.flow[s.key][1]}</p>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1">
              <span className="t-small text-mist/80">{s.meta}</span>
              {s.extra && (
                <a href={s.extra.to} className="t-small relative z-10 font-semibold text-[var(--accent)] underline-offset-4 hover:underline">
                  {s.extra.label} →
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ───────────────────────── Recommendations ───────────────────────── */

function Recommendations() {
  const { lang } = useI18n();
  const h = UIH[lang];
  const prog = useLearnProgress();
  const recs = useMemo(() => recommendations(prog), [prog]);
  if (!recs.length) return null;
  return (
    <section aria-labelledby="rec-h" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 id="rec-h" className="t-h2">
          {h.recTitle}
        </h2>
        <p className="t-body measure text-mist">{h.recSub}</p>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {recs.map((r, i) => (
          <RecCard key={i} r={r} />
        ))}
      </div>
    </section>
  );
}

function RecCard({ r }: { r: Recommendation }) {
  const { lang } = useI18n();
  const h = UIH[lang];
  const { kicker, body, to, color } = describeRec(r, lang, h);
  return (
    <a href={to} className="glass-stack card-3d group flex flex-col gap-3 rounded-[22px] p-5" style={{ "--accent": color } as CSSProperties}>
      <span className="t-small font-semibold text-[var(--accent)]">{kicker}</span>
      <span className="t-body text-glacier">{body}</span>
      <ArrowRight size={18} className="mt-auto text-mist transition-transform group-hover:translate-x-1" aria-hidden />
    </a>
  );
}

function describeRec(r: Recommendation, lang: "en" | "ru" | "ka", h: (typeof UIH)["en"]) {
  switch (r.kind) {
    case "path":
      return { kicker: h.rec.path(r.path.title[lang]), body: h.rec.pathBody(titleOfItem(r.item, lang)), to: itemHref(r.item), color: r.path.accent };
    case "prereq":
      return { kicker: h.rec.prereq, body: h.rec.prereqBody(r.for.title[lang], r.topic.title[lang]), to: href("learn", r.topic.id), color: "#ff9f6e" };
    case "practice":
      return { kicker: h.rec.practice, body: h.rec.practiceBody(r.topic.title[lang], r.solved, r.total), to: href("practice", `topic:${r.topic.id}`), color: "#4F9DFF" };
    case "revisit":
      return { kicker: h.rec.revisit, body: h.rec.revisitBody(r.topic.title[lang], r.reason === "peeked"), to: href("learn", r.topic.id), color: "#a3e635" };
    default:
      return { kicker: h.rec.project, body: h.rec.projectBody(r.project.title[lang]), to: href("projects", r.project.id), color: "#FFB23F" };
  }
}

/* ───────────────────────── Paths ───────────────────────── */

function PathCards() {
  const { lang } = useI18n();
  const u = UI[lang];
  const h = UIH[lang];
  const prog = useLearnProgress();
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {PATHS.map((p) => {
        const { covered, total, complete } = pathStatus(p, prog);
        const items = p.stages.flatMap((s) => s.items);
        const projects = items.filter((it) => it.startsWith("project:")).length;
        const label = complete ? h.pathDone : covered > 0 || p.stages.some((s) => s.items.some((it) => prog.visits[it])) ? h.pathContinue : h.pathStart;
        return (
          <a key={p.id} href={href("paths", p.id)} className="glass-stack card-3d group flex flex-col gap-3 rounded-[22px] p-5" style={{ "--accent": p.accent } as CSSProperties}>
            <span className="h-1 w-10 rounded-full bg-[var(--accent)]" aria-hidden />
            <span className="t-h3">{p.title[lang]}</span>
            <span className="t-small line-clamp-3 text-mist">{p.blurb[lang]}</span>
            <span className="t-small text-mist/80">{h.pathMeta(p.stages.length, items.length - projects, projects)}</span>
            <span className="mt-auto flex items-center gap-2 pt-2">
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-glacier/10">
                <span className="block h-full rounded-full bg-[var(--accent)]" style={{ width: `${(covered / Math.max(1, total)) * 100}%` }} />
              </span>
              <span className="t-small text-mist">{u.pathProgress(covered, total)}</span>
            </span>
            <span className="t-small inline-flex items-center gap-1.5 font-semibold text-[var(--accent)]">
              {label}
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
          </a>
        );
      })}
    </div>
  );
}

/* ───────────────────────── Catalogue: search, filters, areas ───────────────────────── */

function Catalog() {
  const { lang } = useI18n();
  const u = UI[lang];
  const h = UIH[lang];
  const prog = useLearnProgress();
  const [q, setQ] = useState("");
  const [area, setArea] = useState<AreaId | "all">("all");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const found = useMemo(() => searchAtlas(q, lang), [q, lang]);
  const pool = (found ? found.topics : TOPICS).filter((t) => (area === "all" || t.area === area) && matchesStatus(t, prog, status));
  const filtered = !!found || area !== "all" || status !== "all";
  const clear = () => {
    setQ("");
    setArea("all");
    setStatus("all");
  };
  const paths = found ? found.paths : [];
  const projects = found ? found.projects : [];

  return (
    <section aria-labelledby="catalog-h" className="flex scroll-mt-28 flex-col gap-8" id="catalog">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <h2 id="catalog-h" className="t-h2 scroll-mt-28">
            {h.catalogTitle}
          </h2>
          <p className="t-body measure text-mist">{h.catalogSub}</p>
        </div>
        <label className="relative w-full max-w-xl">
          <span className="sr-only">{h.search}</span>
          <Search size={17} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-mist" aria-hidden />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={h.search} className="viz-input w-full pl-10" />
        </label>
        <div role="group" aria-label={h.areaFilter} className="-mx-[var(--page-x)] flex gap-2 overflow-x-auto px-[var(--page-x)] pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          <button type="button" className="py-chip t-small shrink-0 whitespace-nowrap" aria-pressed={area === "all"} onClick={() => setArea("all")}>
            {h.allAreas}
          </button>
          {AREAS.map((a) => (
            <button key={a.id} type="button" className="py-chip t-small shrink-0 whitespace-nowrap" style={{ "--chip": a.accent } as CSSProperties} aria-pressed={area === a.id} onClick={() => setArea(area === a.id ? "all" : a.id)}>
              <span className="py-chip-dot" aria-hidden />
              {a.title[lang]}
            </button>
          ))}
        </div>
        <div role="group" aria-label={h.statusFilter} className="flex flex-wrap items-center gap-2">
          <span className="t-small mr-2 text-mist" aria-hidden>
            {h.statusFilter}
          </span>
          {(["all", "new", "started", "done"] as const).map((s) => (
            <button key={s} type="button" className="py-chip t-small" aria-pressed={status === s} onClick={() => setStatus(s)}>
              {h.status[s]}
            </button>
          ))}
        </div>
      </div>

      {filtered ? (
        <div className="flex flex-col gap-8" aria-live="polite">
          <div className="flex flex-wrap items-center gap-4">
            <p className="t-small text-mist">{h.lessonsCount(pool.length)}</p>
            <button type="button" onClick={clear} className="t-small inline-flex items-center gap-1 text-mist underline-offset-4 hover:text-glacier hover:underline">
              <X size={14} aria-hidden />
              {h.clear}
            </button>
          </div>
          {(paths.length > 0 || projects.length > 0) && (
            <div className="flex flex-col gap-3">
              <p className="t-small font-semibold text-mist">{[paths.length ? h.foundPaths : "", projects.length ? h.foundProjects : ""].filter(Boolean).join(" · ")}</p>
              <div className="flex flex-wrap gap-2">
                {paths.map((p) => (
                  <a key={p.id} href={href("paths", p.id)} className="py-chip t-small" style={{ "--chip": p.accent } as CSSProperties}>
                    <span className="py-chip-dot" aria-hidden />
                    {p.title[lang]}
                  </a>
                ))}
                {projects.map((p) => (
                  <a key={p.id} href={href("projects", p.id)} className="py-chip t-small" style={{ "--chip": "#FFB23F" } as CSSProperties}>
                    <Hammer size={14} aria-hidden />
                    {p.title[lang]}
                  </a>
                ))}
              </div>
            </div>
          )}
          {pool.length ? (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {pool.map((t) => (
                <TopicCard key={t.id} t={t} />
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <p className="t-body text-mist">{u.noResults}</p>
              <button type="button" onClick={clear} className="btn btn-ghost t-small">
                <X size={14} aria-hidden />
                {h.clear}
              </button>
            </div>
          )}
        </div>
      ) : (
        AREAS.map((a) => {
          const ts = TOPICS.filter((t) => t.area === a.id);
          if (!ts.length) return null;
          const expanded = !!open[a.id];
          const shown = expanded ? ts : ts.slice(0, PREVIEW);
          const groups = a.groups ?? [{ id: "", title: a.title }];
          return (
            <div key={a.id} id={`area-${a.id}`} className="flex scroll-mt-28 flex-col gap-5" style={{ "--accent": a.accent } as CSSProperties}>
              <div className="flex flex-wrap items-end justify-between gap-3 border-l-2 border-[var(--accent)] pl-4">
                <div className="flex flex-col gap-1.5">
                  <h3 className="t-h3">{a.title[lang]}</h3>
                  <p className="t-body measure text-mist">{a.blurb[lang]}</p>
                </div>
                <span className="t-small text-mist">{h.lessonsCount(ts.length)}</span>
              </div>
              {groups.map((g) => {
                const gts = a.groups ? shown.filter((t) => t.group === g.id) : shown;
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
              {ts.length > PREVIEW && (
                <button
                  type="button"
                  className="btn btn-ghost self-start"
                  aria-expanded={expanded}
                  onClick={() => {
                    setOpen((o) => ({ ...o, [a.id]: !expanded }));
                    if (expanded) jumpToId(`area-${a.id}`, -96);
                  }}
                >
                  {expanded ? h.showFewer : h.showAll(ts.length)}
                </button>
              )}
            </div>
          );
        })
      )}
    </section>
  );
}

export function TopicCard({ t }: { t: Topic }) {
  const { lang } = useI18n();
  const u = UI[lang];
  const h = UIH[lang];
  const prog = useLearnProgress();
  const r = topicRatio(t, prog.solved);
  const done = r === 1;
  const state = lessonState(t, prog);
  const accent = AREAS.find((a) => a.id === t.area)!.accent;
  const needs = t.prereqs.map((id) => TOPIC_BY_ID[id]).filter(Boolean);
  return (
    <motion.a
      href={href("learn", t.id)}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.18 }}
      className={cn("glass-stack card-3d group relative flex flex-col gap-2 rounded-[18px] p-4 pr-14", done && "ring-1 ring-[#5EE6C1]/30")}
      style={{ "--accent": accent } as CSSProperties}
    >
      <span className="t-body font-semibold text-glacier">{t.title[lang]}</span>
      <span className="t-small line-clamp-2 text-mist">{t.summary[lang]}</span>
      {needs.length > 0 && (
        <span className="t-small line-clamp-1 text-mist/80">
          {h.needs}: {needs.slice(0, 2).map((n) => n.title[lang]).join(", ")}
          {needs.length > 2 ? ` +${needs.length - 2}` : ""}
        </span>
      )}
      <span className="t-small mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-mist/80">
        <span className="inline-flex items-center gap-1">
          <Clock size={13} aria-hidden /> {u.minutes(t.minutes)}
        </span>
        <span>{u.exercisesCount(t.exercises.length)}</span>
        {state !== "new" && <span className={state === "known" ? "text-[#8fc0ff]" : done ? "text-[#5EE6C1]" : "text-glacier"}>{UIJ[lang].states[state]}</span>}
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
        <circle cx={16} cy={16} r={13} fill="none" stroke="rgb(237 237 239 / .1)" strokeWidth={3} />
        <circle cx={16} cy={16} r={13} fill="none" stroke={done ? "#5EE6C1" : "var(--accent)"} strokeWidth={3} strokeLinecap="round" strokeDasharray={`${C * ratio} ${C}`} />
      </svg>
      {done && <Check size={14} strokeWidth={3} className="text-[#5EE6C1]" />}
    </span>
  );
}

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, Check, Clock } from "lucide-react";
import { useI18n } from "../../i18n/I18n";
import { href } from "../../router";
import { cn } from "../../ui/cn";
import { AREAS, PATHS, TOPIC_BY_ID, TOPICS, topicDone, unlocks } from "../content";
import { ExerciseCard } from "../Exercise";
import { Lesson } from "../Lesson";
import { forgetKnown, recordVisit, TOPIC_BONUS, toggleSaved, useLearnProgress } from "../progress";
import { lessonState, placesOf, titleOfItem } from "../journey";
import { UIJ } from "../uiJourney";
import { UIP } from "../uiPractice";
import { jumpToId } from "../../motion/SmoothScroll";
import { setPageContext } from "../tutor/bus";
import { UI } from "../ui";
import type { Topic } from "../types";
import { TopicCard } from "./Hub";

export function TopicPage({ topic }: { topic: Topic }) {
  const { lang } = useI18n();
  const u = UI[lang];
  const prog = useLearnProgress();
  const area = AREAS.find((a) => a.id === topic.area)!;
  const group = area.groups?.find((g) => g.id === topic.group);
  const done = topicDone(topic, prog.solved);
  const solvedHere = topic.exercises.filter((e) => prog.solved[e.id]).length;
  const inArea = TOPICS.filter((t) => t.area === topic.area);
  const idx = inArea.findIndex((t) => t.id === topic.id);
  const prev = inArea[idx - 1];
  const next = inArea[idx + 1];
  const opens = unlocks(topic.id);
  const j = UIJ[lang];
  const state = lessonState(topic, prog);
  const isSaved = prog.saved.includes(topic.id);
  const places = placesOf(topic.id, PATHS);
  const outline = useMemo(() => topic.body.flatMap((b, i) => (b.kind === "h" ? [{ id: `lesson-h-${i}`, text: b.text[lang] }] : [])), [topic, lang]);
  const firstUnsolved = topic.exercises.find((e) => !prog.solved[e.id]);
  const resume = solvedHere > 0 && firstUnsolved;
  const hasMistakes = topic.body.some((b) => b.kind === "note" && b.tone === "warn");
  const missing = topic.prereqs.some((p) => TOPIC_BY_ID[p] && !["done", "known"].includes(lessonState(TOPIC_BY_ID[p], prog)));
  const recommended = (topic.recommended ?? []).filter((p) => TOPIC_BY_ID[p]);

  useEffect(() => {
    recordVisit(topic.id);
    setPageContext({ topic: topic.title[lang], summary: topic.summary[lang] });
  }, [topic, lang]);

  return (
    <article className="mx-auto flex max-w-[1120px] flex-col gap-12 px-[var(--page-x)] pt-[120px] pb-28 md:pt-[136px]" style={{ "--accent": area.accent } as CSSProperties}>
      <header className="flex flex-col gap-5">
        <nav aria-label="breadcrumb" className="t-small flex flex-wrap items-center gap-2 text-mist">
          <a href={href("learn")} className="inline-flex items-center gap-1.5 hover:text-glacier">
            <ArrowLeft size={14} /> {u.backToAtlas}
          </a>
          <span aria-hidden>/</span>
          <span className="font-semibold" style={{ color: area.accent }}>
            {area.title[lang]}
          </span>
          {group && (
            <>
              <span aria-hidden>/</span>
              <span>{group.title[lang]}</span>
            </>
          )}
        </nav>
        <h1 className="t-h1 max-w-[22ch]">{topic.title[lang]}</h1>
        <p className="t-body-l measure text-mist">{topic.summary[lang]}</p>
        <div className="t-small flex flex-wrap items-center gap-x-5 gap-y-2 text-mist">
          <span className="inline-flex items-center gap-1.5">
            <Clock size={14} /> {u.minutes(topic.minutes)}
          </span>
          <span>
            {solvedHere}/{topic.exercises.length} {u.exercisesCount(topic.exercises.length).replace(/^\d+\s*/, "")}
          </span>
          <span className="state-chip" data-state={state} title={j.stateHelp[state]}>
            {(state === "done" || state === "known") && <Check size={13} strokeWidth={3} />}
            {done ? `${u.topicDone} · +${TOPIC_BONUS}` : j.states[state]}
          </span>
          <button type="button" className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-2 text-mist transition-colors hover:text-glacier" aria-pressed={isSaved} onClick={() => toggleSaved(topic.id)}>
            {isSaved ? <BookmarkCheck size={15} className="text-[var(--accent)]" /> : <Bookmark size={15} />} {isSaved ? j.saved : j.save}
          </button>
          {topic.exercises.length > 0 && (
            <button type="button" className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-2 text-mist transition-colors hover:text-glacier" onClick={() => jumpToId(resume ? `ex-${firstUnsolved.id}` : "practice-h", -110)}>
              <ArrowDown size={15} /> {resume ? UIP[lang].toUnsolved : UIP[lang].toExercises}
            </button>
          )}
        </div>
        {state !== "new" && state !== "done" && (
          <p className="t-small measure text-mist">
            {j.stateHelp[state]}{" "}
            {state === "known" && (
              <button type="button" className="underline decoration-glacier/30 underline-offset-4 hover:text-glacier" onClick={() => forgetKnown(topic.id)}>
                {j.undoKnown}
              </button>
            )}
          </p>
        )}
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="t-small text-mist">{topic.prereqs.length ? `${j.required}:` : `${u.prereqs}:`}</span>
            {topic.prereqs.length ? (
              topic.prereqs.filter((p) => TOPIC_BY_ID[p]).map((p) => <PrereqChip key={p} id={p} />)
            ) : (
              <span className="t-small text-glacier/80">{u.noPrereqs}</span>
            )}
          </div>
          {recommended.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="t-small text-mist">{j.helpful}:</span>
              {recommended.map((p) => (
                <PrereqChip key={p} id={p} soft />
              ))}
            </div>
          )}
          {missing && <p className="t-small measure text-mist/80">{j.prereqNote}</p>}
        </div>
        <div className="flex flex-col gap-2">
          <span className="stage-label">{j.inThisLesson}</span>
          <ul className="lesson-outline">
            {outline.map((h) => (
              <li key={h.id}>
                <a href={`#${h.id}`} className="hover:text-glacier" onClick={(e) => (e.preventDefault(), jumpToId(h.id, -110))}>
                  {h.text}
                </a>
              </li>
            ))}
            {hasMistakes && <li>{j.mistakesLine}</li>}
            {topic.exercises.length > 0 && <li>{j.exercisesLine(topic.exercises.length)}</li>}
          </ul>
        </div>
      </header>

      <div className="flex flex-col gap-12 xl:grid xl:grid-cols-[minmax(0,1fr)_200px] xl:gap-14">
      <div className="flex min-w-0 flex-col gap-12">
      <Lesson blocks={topic.body} />

      {topic.exercises.length > 0 && (
        <section aria-labelledby="practice-h" className="flex scroll-mt-28 flex-col gap-5">
          <div className="flex flex-col gap-2">
            <h2 id="practice-h" className="t-h2">
              {u.practice}
            </h2>
            <p className="t-body measure text-mist">{u.practiceSub}</p>
          </div>
          {topic.exercises.map((ex, i) => (
            <ExerciseCard key={ex.id} ex={ex} index={i} topicTitle={topic.title[lang]} />
          ))}
        </section>
      )}
      </div>
      {(outline.length > 0 || topic.exercises.length > 0) && <LessonToc items={outline} exercises={topic.exercises.map((e) => ({ id: `ex-${e.id}`, done: !!prog.solved[e.id] }))} />}
      </div>

      {places.length > 0 && (
        <section aria-labelledby="paths-in-h" className="flex flex-col gap-4">
          <h2 id="paths-in-h" className="t-h3">
            {j.inPathsTitle}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {places.map((pl) => (
              <div key={pl.path.id} className="check-panel" style={{ "--accent": pl.path.accent } as CSSProperties}>
                <a href={href("paths", pl.path.id)} className="t-body font-semibold text-glacier hover:underline">
                  {pl.path.title[lang]}
                </a>
                <span className="t-small text-mist">
                  {j.stageLabel(pl.stage + 1, pl.path.stages[pl.stage].title[lang])}
                  {pl.optional && ` · ${j.optionalTag}`}
                </span>
                {pl.next && (
                  <a href={pl.next.startsWith("project:") ? href("projects", pl.next.slice(8)) : href("learn", pl.next)} className="t-small group inline-flex items-center gap-1.5 self-start font-semibold text-[var(--accent)]">
                    {j.nextInPath}: {titleOfItem(pl.next, lang)} <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {opens.length > 0 && (
        <section aria-labelledby="next-h" className="flex flex-col gap-4">
          <h2 id="next-h" className="t-h3">
            {u.nextUp}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {opens.slice(0, 6).map((t) => (
              <TopicCard key={t.id} t={t} />
            ))}
          </div>
        </section>
      )}

      <nav className="grid gap-3 border-t border-glacier/10 pt-8 sm:grid-cols-2" aria-label="topic navigation">
        {prev ? (
          <a href={href("learn", prev.id)} className="glass-stack group flex items-center gap-3 rounded-[18px] p-4">
            <ArrowLeft size={18} className="shrink-0 text-mist transition-transform group-hover:-translate-x-1" />
            <span className="t-body font-semibold">{prev.title[lang]}</span>
          </a>
        ) : (
          <span />
        )}
        {next && (
          <a href={href("learn", next.id)} className="glass-stack group flex items-center justify-end gap-3 rounded-[18px] p-4 text-right">
            <span className="t-body font-semibold">{next.title[lang]}</span>
            <ArrowRight size={18} className="shrink-0 text-mist transition-transform group-hover:translate-x-1" />
          </a>
        )}
      </nav>
    </article>
  );
}

function PrereqChip({ id, soft }: { id: string; soft?: boolean }) {
  const { lang } = useI18n();
  const prog = useLearnProgress();
  const t = TOPIC_BY_ID[id];
  const st = lessonState(t, prog);
  const ok = st === "done" || st === "known";
  return (
    <a
      href={href("learn", id)}
      className={cn(
        "t-small inline-flex items-center gap-1.5 rounded-full border px-3 py-1 transition-colors hover:bg-glacier/5",
        ok ? "border-[#5EE6C1]/40 text-glacier" : soft ? "border-dashed border-glacier/15 text-glacier/80" : "border-glacier/15 text-glacier/90",
      )}
    >
      {ok && <Check size={12} strokeWidth={3} className="text-[#5EE6C1]" />}
      {t.title[lang]}
    </a>
  );
}

/** Sticky contents for wide screens: lesson sections plus one dot per exercise, the current section lit. */
function LessonToc({ items, exercises }: { items: { id: string; text: string }[]; exercises: { id: string; done: boolean }[] }) {
  const { lang } = useI18n();
  const p = UIP[lang];
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    // The current section is the last heading that has passed just under the top bar.
    let raf = 0;
    const update = () => {
      raf = 0;
      let cur = items[0]?.id;
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top < 160) cur = it.id;
      }
      setActive(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [items]);
  return (
    <nav aria-label={p.contents} className="lesson-toc hidden xl:block">
      <div className="sticky top-28 flex flex-col gap-3">
        <span className="stage-label">{p.contents}</span>
        <ol className="flex flex-col">
          {items.map((it) => (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                aria-current={active === it.id ? "location" : undefined}
                className="lesson-toc-link"
                onClick={(e) => {
                  e.preventDefault();
                  jumpToId(it.id, -110);
                }}
              >
                {it.text}
              </a>
            </li>
          ))}
        </ol>
        {exercises.length > 0 && (
          <a
            href="#practice-h"
            className="lesson-toc-link"
            onClick={(e) => {
              e.preventDefault();
              const next = exercises.find((x) => !x.done);
              jumpToId(next ? next.id : "practice-h", -110);
            }}
          >
            <span className="flex flex-col gap-2">
              <span>
                {UI[lang].practice}{" "}
                <span className="t-data text-mist">
                  {exercises.filter((x) => x.done).length}/{exercises.length}
                </span>
              </span>
              <span className="flex flex-wrap gap-1.5" aria-hidden>
                {exercises.map((x) => (
                  <span key={x.id} className={cn("size-2 rounded-full", x.done ? "bg-[var(--ok)]" : "bg-glacier/15")} />
                ))}
              </span>
            </span>
          </a>
        )}
      </div>
    </nav>
  );
}

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Shuffle } from "lucide-react";
import { useI18n } from "../../i18n/I18n";
import { href, navigate } from "../../router";
import { cn } from "../../ui/cn";
import { AREAS, PATH_BY_ID, PATHS, TOPICS } from "../content";
import { ExerciseCard, shuffled } from "../Exercise";
import { parseScope, practicePool, scopeItem, type ExType } from "../practice";
import { useLearnProgress } from "../progress";
import { setPageContext } from "../tutor/bus";
import type { Level } from "../types";
import { UI } from "../ui";
import { UIP } from "../uiPractice";

const LEVELS: Level[] = ["beginner", "intermediate", "advanced", "expert"];
const TYPES: ExType[] = ["choice", "predict", "fill", "order", "bug", "code"];
const LEVEL_TONE = { beginner: "#5EE6C1", intermediate: "#4F9DFF", advanced: "#C3A6FF", expert: "#F24E6E" } as const;

const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

/** Exercises from the lessons one after another, without the lesson text: pick a source, levels and kinds, and solve. */
export function PracticePage({ item }: { item?: string }) {
  const { lang } = useI18n();
  const u = UI[lang];
  const p = UIP[lang];
  const prog = useLearnProgress();
  const scope = parseScope(item);
  const scopeKey = scopeItem(scope) ?? "all";
  const [levels, setLevels] = useState<Level[]>([]);
  const [types, setTypes] = useState<ExType[]>([]);
  const [onlyNew, setOnlyNew] = useState(false);
  const [seed, setSeed] = useState<string | null>(null);
  // The exercise on screen, remembered per source and filter set so a change of either starts from the top.
  const filterKey = `${scopeKey}|${levels.join()}|${types.join()}|${onlyNew}|${seed}`;
  const [pick, setPick] = useState<{ key: string; id: string } | null>(null);

  useEffect(() => setPageContext({ topic: p.title }), [p.title]);

  const base = useMemo(() => {
    const pool = practicePool(scope, levels, types);
    return seed ? shuffled(pool, seed).map((i) => pool[i]) : pool;
    // scope is rebuilt from scopeKey on every render; the key is what identifies it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scopeKey, levels, types, seed]);

  const current = pick?.key === filterKey ? pick.id : null;
  // Solving an exercise keeps it on screen even when only unsolved ones are listed.
  const list = onlyNew ? base.filter((x) => !prog.solved[x.ex.id] || x.ex.id === current) : base;
  const pos = Math.max(0, current ? list.findIndex((x) => x.ex.id === current) : 0);
  const shown = list[pos];
  const solvedCount = base.filter((x) => prog.solved[x.ex.id]).length;
  const go = (i: number) => {
    const next = list[i];
    if (!next) return;
    setPick({ key: filterKey, id: next.ex.id });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const reset = () => {
    setLevels([]);
    setTypes([]);
    setOnlyNew(false);
    setSeed(null);
  };
  const accent = scope.kind === "path" ? PATH_BY_ID[scope.id].accent : "#6A5CFF";
  const isSolved = shown ? !!prog.solved[shown.ex.id] : false;

  return (
    <div className="mx-auto flex max-w-[1040px] flex-col gap-8 px-[var(--page-x)] pt-[120px] pb-28 md:pt-[140px]" style={{ "--accent": accent } as CSSProperties}>
      <header className="flex flex-col gap-3">
        <p className="t-small font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">{p.kicker}</p>
        <h1 className="t-h1">{p.title}</h1>
        <p className="t-body-l measure text-mist">{p.sub}</p>
      </header>

      <section aria-label={p.kicker} className="glass-stack flex flex-col gap-4 rounded-[22px] p-4 sm:p-5">
        <div className="practice-row">
          <span className="stage-label">{p.from}</span>
          <div className="flex flex-wrap gap-2">
            <a href={href("practice")} aria-current={scope.kind === "all" ? "true" : undefined} className="level-chip" style={{ "--accent": "#EEF3FF" } as CSSProperties}>
              {p.everything}
            </a>
            {PATHS.map((path) => (
              <a
                key={path.id}
                href={href("practice", `path:${path.id}`)}
                aria-current={scope.kind === "path" && scope.id === path.id ? "true" : undefined}
                className="level-chip"
                style={{ "--accent": path.accent } as CSSProperties}
              >
                {path.title[lang]}
              </a>
            ))}
            <select
              className="practice-select"
              aria-label={p.pickLesson}
              value={scope.kind === "topic" ? scope.id : ""}
              onChange={(e) => navigate("practice", e.target.value ? `topic:${e.target.value}` : undefined)}
            >
              <option value="">{p.pickLesson}</option>
              {AREAS.map((a) => (
                <optgroup key={a.id} label={a.title[lang]}>
                  {TOPICS.filter((t) => t.area === a.id && t.exercises.length).map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title[lang]} ({t.exercises.length})
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
        </div>

        <div className="practice-row">
          <span className="stage-label">{p.level}</span>
          <div role="group" aria-label={p.level} className="flex flex-wrap gap-2">
            <button type="button" className="level-chip" aria-pressed={!levels.length} onClick={() => setLevels([])} style={{ "--accent": "#EEF3FF" } as CSSProperties}>
              {p.anyLevel}
            </button>
            {LEVELS.map((l) => (
              <button key={l} type="button" className="level-chip" aria-pressed={levels.includes(l)} onClick={() => setLevels(toggle(levels, l))} style={{ "--accent": LEVEL_TONE[l] } as CSSProperties}>
                {u.levels[l]}
              </button>
            ))}
          </div>
        </div>

        <div className="practice-row">
          <span className="stage-label">{p.kind}</span>
          <div role="group" aria-label={p.kind} className="flex flex-wrap gap-2">
            <button type="button" className="level-chip" aria-pressed={!types.length} onClick={() => setTypes([])} style={{ "--accent": "#EEF3FF" } as CSSProperties}>
              {p.anyKind}
            </button>
            {TYPES.map((t) => (
              <button key={t} type="button" className="level-chip" aria-pressed={types.includes(t)} onClick={() => setTypes(toggle(types, t))} style={{ "--accent": "#EEF3FF" } as CSSProperties}>
                {u.exTypes[t]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-glacier/8 pt-4">
          <button type="button" className="level-chip" aria-pressed={onlyNew} onClick={() => setOnlyNew(!onlyNew)} style={{ "--accent": "#5EE6C1" } as CSSProperties}>
            {p.onlyNew}
          </button>
          <button type="button" className="level-chip" aria-pressed={!!seed} onClick={() => setSeed(String(Date.now()))} style={{ "--accent": "#FFB23F" } as CSSProperties}>
            <Shuffle size={14} aria-hidden /> {seed ? p.reshuffle : p.shuffle}
          </button>
          {seed && (
            <button type="button" className="level-chip" onClick={() => setSeed(null)}>
              ✕ {p.shuffle}
            </button>
          )}
        </div>
      </section>

      {shown ? (
        <section aria-label={p.position(pos + 1, list.length)} className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="t-body font-semibold text-glacier" aria-live="polite">
              {p.position(pos + 1, list.length)}
            </p>
            <p className="t-small text-mist">{p.solvedOf(solvedCount, base.length)}</p>
          </div>
          <div className="practice-bar" aria-hidden>
            <span style={{ width: `${base.length ? (solvedCount / base.length) * 100 : 0}%` }} />
          </div>

          <ExerciseCard key={shown.ex.id} ex={shown.ex} topicTitle={shown.topic.title[lang]} />

          <div className="flex flex-wrap items-center gap-3">
            <button type="button" className="btn btn-ghost" onClick={() => go(pos - 1)} disabled={pos === 0}>
              <ArrowLeft size={18} /> {p.prev}
            </button>
            <button type="button" className={cn("btn", isSolved ? "btn-seed" : "btn-ghost")} onClick={() => go(pos + 1)} disabled={pos >= list.length - 1}>
              {p.next} <ArrowRight size={18} />
            </button>
            <a href={href("learn", shown.topic.id)} className="t-small ml-auto inline-flex items-center gap-1.5 text-mist hover:text-glacier">
              <BookOpen size={15} aria-hidden /> {p.fromLesson}: <span className="text-glacier underline decoration-glacier/30 underline-offset-4">{shown.topic.title[lang]}</span>
            </a>
          </div>
        </section>
      ) : (
        <div className="flex flex-col items-start gap-4">
          <p className="t-body-l text-mist">{base.length && onlyNew ? p.allSolved : p.empty}</p>
          <button type="button" className="btn btn-ghost" onClick={reset}>
            {p.reset}
          </button>
        </div>
      )}
    </div>
  );
}

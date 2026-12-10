import { useMemo, useState, type CSSProperties } from "react";
import { motion } from "motion/react";
import { useI18n } from "../../i18n/I18n";
import { SITE } from "../../i18n/site";
import { href } from "../../router";
import { useReducedMotion } from "../../motion/hooks";
import { DUR, EASE, STAGGER } from "../../motion/tokens";
import { Button } from "../../ui/Button";
import { cn } from "../../ui/cn";
import { DifficultyDots, ProgressRing, StatusMark } from "./bits";
import { PROBLEMS } from "./problems";
import { statusOf, useProgress } from "./progress";
import { PY_TEXT, TOPICS, TOPIC_COLOR } from "./text";
import type { Difficulty, Topic } from "./types";

export default function ProblemList() {
  const { lang } = useI18n();
  const tx = PY_TEXT[lang];
  const site = SITE[lang].tracks.python;
  const progress = useProgress();
  const reduced = useReducedMotion();
  const [topic, setTopic] = useState<Topic | null>(null);
  const [level, setLevel] = useState<Difficulty | 0>(0);

  const presentTopics = useMemo(() => TOPICS.filter((t) => PROBLEMS.some((p) => p.topic === t)), []);
  const shown = PROBLEMS.filter((p) => (!topic || p.topic === topic) && (!level || p.difficulty === level));
  const solved = PROBLEMS.filter((p) => progress.solved.includes(p.id)).length;

  return (
    <div className="mx-auto flex max-w-[1240px] flex-col gap-12">
      <header className="grid items-end gap-8 md:grid-cols-[1fr_auto]">
        <div className="flex flex-col gap-4">
          <p className="t-small text-[var(--accent)]">{tx.eyebrow}</p>
          <h1 className="t-h1 text-balance text-glacier">{site.title}</h1>
          <p className="t-body-l measure text-mist">{site.body}</p>
        </div>
        <div className="flex items-center gap-5">
          <ProgressRing solved={solved} total={PROBLEMS.length} label={tx.solvedOf(solved, PROBLEMS.length)} reduced={reduced} />
          <p className="t-small max-w-[10rem] text-mist md:hidden">{tx.solvedOf(solved, PROBLEMS.length)}</p>
        </div>
      </header>

      <div className="flex flex-col gap-5">
        <div role="group" aria-label={tx.topicFilter} className="flex flex-wrap gap-2">
          <button type="button" className="py-chip t-small" aria-pressed={topic === null} onClick={() => setTopic(null)}>
            {tx.allTopics}
          </button>
          {presentTopics.map((t) => (
            <button
              key={t}
              type="button"
              className="py-chip t-small"
              style={{ "--chip": TOPIC_COLOR[t] } as CSSProperties}
              aria-pressed={topic === t}
              onClick={() => setTopic(topic === t ? null : t)}
            >
              <span className="py-chip-dot" aria-hidden />
              {tx.topics[t]}
            </button>
          ))}
        </div>
        <div role="group" aria-label={tx.difficulty} className="flex flex-wrap items-center gap-2">
          <span className="t-small mr-2 text-mist" aria-hidden>
            {tx.difficulty}
          </span>
          {([0, 1, 2, 3] as const).map((d) => (
            <button key={d} type="button" className="py-chip t-small" aria-pressed={level === d} onClick={() => setLevel(d)}>
              {d !== 0 && <DifficultyDots level={d} />}
              {tx.levels[d]}
            </button>
          ))}
        </div>
      </div>

      <section
        aria-label={tx.listLabel}
        className="overflow-hidden rounded-[28px] border border-glacier/8 bg-[linear-gradient(180deg,rgba(43,30,79,.30),rgba(15,23,48,.10))]"
      >
        {shown.length === 0 ? (
          <div className="flex flex-col items-start gap-4 p-8">
            <p className="t-body-l text-mist">{tx.noMatch}</p>
            <Button
              variant="ghost"
              onClick={() => {
                setTopic(null);
                setLevel(0);
              }}
            >
              {tx.clearFilters}
            </Button>
          </div>
        ) : (
          <ol className="flex flex-col">
            {shown.map((p, i) => {
              const n = PROBLEMS.indexOf(p) + 1;
              const st = statusOf(progress, p.id);
              return (
                <motion.li
                  key={p.id}
                  className="border-t border-glacier/6 first:border-t-0"
                  initial={{ opacity: 0, y: reduced ? 0 : 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduced ? DUR.quick : DUR.base, ease: EASE.out, delay: reduced ? 0 : Math.min(i * STAGGER.list, 0.6) }}
                >
                  <a
                    href={href("python", p.id)}
                    className="py-row grid grid-cols-[2.25rem_1fr_auto] items-center gap-x-4 gap-y-1 px-5 py-4 sm:grid-cols-[2.75rem_1fr_6rem_7.5rem] sm:px-7 sm:py-5"
                    style={{ "--topic": TOPIC_COLOR[p.topic] } as CSSProperties}
                  >
                    <span className="t-data text-[0.95rem] text-mist/80" aria-hidden>
                      {String(n).padStart(2, "0")}
                    </span>
                    <span className="flex min-w-0 flex-col gap-1">
                      <span className="t-h3 text-[1.08rem] text-glacier">{p.title[lang]}</span>
                      <span className="t-small flex flex-wrap items-center gap-x-3 gap-y-1 text-mist">
                        <span className="inline-flex items-center gap-2">
                          <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: TOPIC_COLOR[p.topic] }} />
                          {tx.topics[p.topic]}
                        </span>
                        <span className="sm:hidden">
                          <DifficultyDots level={p.difficulty} label={tx.difficultyAria(p.difficulty)} />
                        </span>
                      </span>
                    </span>
                    <span className="hidden sm:block">
                      <DifficultyDots level={p.difficulty} label={tx.difficultyAria(p.difficulty)} />
                    </span>
                    <span className="flex items-center justify-end gap-2.5">
                      <span aria-hidden className={cn("t-small hidden lg:inline", st === "solved" ? "text-glacier" : "text-mist")}>
                        {tx.status[st]}
                      </span>
                      <StatusMark status={st} label={tx.status[st]} />
                    </span>
                  </a>
                </motion.li>
              );
            })}
          </ol>
        )}
      </section>
    </div>
  );
}

import { useMemo, useState, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { useI18n } from "../../i18n/I18n";
import { SITE } from "../../i18n/site";
import { href } from "../../router";
import { useReducedMotion } from "../../motion/hooks";
import { DUR, EASE, STAGGER } from "../../motion/tokens";
import { Button } from "../../ui/Button";
import { DifficultyDots, ProgressRing, StatusMark } from "./bits";
import { PROBLEMS } from "./problems";
import { statusOf, useProgress, type Progress } from "./progress";
import type { Lang } from "../../i18n/strings";
import { PY_TEXT, TOPICS, TOPIC_COLOR } from "./text";
import type { Difficulty, Problem, Topic } from "./types";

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
  const ct = CARD_TEXT[lang];
  const byTopic = useMemo(
    () =>
      presentTopics.map((t) => {
        const all = PROBLEMS.filter((p) => p.topic === t);
        return { topic: t, total: all.length, solved: all.filter((p) => progress.solved.includes(p.id)).length };
      }),
    [presentTopics, progress],
  );
  const next = recommend(progress);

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

      {next && (
        <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
          <a href={href("python", next.id)} className="task-next" style={{ "--topic": TOPIC_COLOR[next.topic] } as CSSProperties}>
            <span className="task-next-label">{ct.nextUp}</span>
            <span className="task-next-title">{next.title[lang]}</span>
            <span className="task-next-why">{ct.why(tx.topics[next.topic])}</span>
            <span className="task-next-go">
              {ct.start}
              <ArrowRight size={15} strokeWidth={2.2} />
            </span>
          </a>
          <div className="task-topics" aria-label={ct.byTopic}>
            <p className="task-topics-head">{ct.byTopic}</p>
            {byTopic.map((r) => (
              <div key={r.topic} className="task-topic-row" style={{ "--topic": TOPIC_COLOR[r.topic] } as CSSProperties}>
                <span className="task-topic-name">{tx.topics[r.topic]}</span>
                <span className="task-topic-bar" aria-hidden>
                  <span style={{ width: `${(r.solved / r.total) * 100}%` }} />
                </span>
                <span className="task-topic-n">
                  {r.solved}/{r.total}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <section aria-label={tx.listLabel}>
        {shown.length === 0 ? (
          <div className="flex flex-col items-start gap-4 rounded-2xl border border-glacier/8 p-8">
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
          <ol className="task-grid">
            {shown.map((p, i) => {
              const n = PROBLEMS.indexOf(p) + 1;
              const st = statusOf(progress, p.id);
              return (
                <motion.li
                  key={p.id}
                  initial={{ opacity: 0, y: reduced ? 0 : 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduced ? DUR.quick : DUR.base, ease: EASE.out, delay: reduced ? 0 : Math.min(i * STAGGER.list, 0.5) }}
                >
                  <a href={href("python", p.id)} className="task-card" data-status={st} style={{ "--topic": TOPIC_COLOR[p.topic] } as CSSProperties}>
                    <span className="task-card-top">
                      <span className="task-card-n">{String(n).padStart(2, "0")}</span>
                      <span className="task-card-topic">
                        <span aria-hidden />
                        {tx.topics[p.topic]}
                      </span>
                      <StatusMark status={st} label={tx.status[st]} />
                    </span>
                    <span className="task-card-title">{p.title[lang]}</span>
                    <span className="task-card-sum">{firstSentence(p.statement[lang])}</span>
                    <span className="task-card-foot">
                      <DifficultyDots level={p.difficulty} label={tx.difficultyAria(p.difficulty)} />
                      <code className="task-card-sig">{p.fn}()</code>
                      {(p.lab || p.classic) && <span className="task-card-badge">{ct.animated}</span>}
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

/** The first sentence of a statement, without the inline-code backticks: the card's one-line summary. */
function firstSentence(text: string): string {
  const plain = text.split(/\n\s*\n/)[0].replace(/`([^`]*)`/g, "$1").replace(/\*\*/g, "");
  const m = plain.match(/^(.+?[.!?:])(\s|$)/);
  return (m ? m[1] : plain).trim();
}

/**
 * What to solve next: finish a started problem first; otherwise the easiest unsolved problem in
 * the topic with the lowest share solved, so practice goes where it is weakest.
 */
function recommend(progress: Progress): Problem | null {
  const open = PROBLEMS.filter((p) => !progress.solved.includes(p.id));
  if (!open.length) return null;
  const started = open.find((p) => statusOf(progress, p.id) === "attempted");
  if (started) return started;
  const share = (t: Topic) => {
    const all = PROBLEMS.filter((p) => p.topic === t);
    return all.filter((p) => progress.solved.includes(p.id)).length / all.length;
  };
  return [...open].sort((a, b) => a.difficulty - b.difficulty || share(a.topic) - share(b.topic) || PROBLEMS.indexOf(a) - PROBLEMS.indexOf(b))[0];
}

const CARD_TEXT: Record<Lang, { nextUp: string; why: (t: string) => string; start: string; byTopic: string; animated: string }> = {
  en: { nextUp: "Next up", why: (t) => `Picked from ${t}: your least practised topic among open problems.`, start: "Start", byTopic: "Solved by topic", animated: "Animated" },
  ru: { nextUp: "Следующая задача", why: (t) => `Тема «${t}»: среди нерешённых она у вас проработана меньше всего.`, start: "Начать", byTopic: "Решено по темам", animated: "С анимацией" },
  ka: { nextUp: "შემდეგი ამოცანა", why: (t) => `თემა „${t}“: გადაუჭრელ ამოცანებს შორის ის ყველაზე ნაკლებად გაქვთ ნავარჯიშები.`, start: "დაწყება", byTopic: "ამოხსნილი თემების მიხედვით", animated: "ანიმაციით" },
};

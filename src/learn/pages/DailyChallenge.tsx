import { useMemo, type CSSProperties } from "react";
import { ArrowRight, Check, Circle, Clock, Flame, History } from "lucide-react";
import { useI18n } from "../../i18n/I18n";
import { href } from "../../router";
import { cn } from "../../ui/cn";
import { AREAS } from "../content";
import { DAILY_MINUTES, dailyFor, dailyHistory, dailyStatus, dailyStreak, type DailyStatus } from "../daily";
import { ExerciseCard } from "../Exercise";
import { today, useLearnProgress } from "../progress";
import { UI } from "../ui";
import { UIX } from "../uiMore";

const STATUS_TONE: Record<DailyStatus | "today", string> = { onDay: "#5EE6C1", today: "#5EE6C1", later: "#4F9DFF", open: "#A7B3D1" };

/** Today's challenge with its kind, lesson, estimate and status; the last seven days beside it. */
export function DailyChallenge() {
  const { lang } = useI18n();
  const x = UIX[lang];
  const u = UI[lang];
  const prog = useLearnProgress();
  const date = today();
  const d = useMemo(() => dailyFor(date), [date]);
  const status = dailyStatus(d, prog);
  const history = dailyHistory(prog, 7, date);
  const streak = dailyStreak(prog, date);
  const accent = AREAS.find((a) => a.id === d.topic.area)?.accent ?? "#6A5CFF";
  const statusText = status === "onDay" ? x.status.today : status === "later" ? u.alreadySolved : x.status.open;

  return (
    <section id="daily" aria-labelledby="daily-h" className="flex scroll-mt-28 flex-col gap-6" style={{ "--accent": accent } as CSSProperties}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex max-w-[60ch] flex-col gap-2">
          <h2 id="daily-h" className="t-h2">
            {x.dailyTitle}
          </h2>
          <p className="t-body text-mist">{x.dailySub}</p>
        </div>
        <span className="t-small inline-flex items-center gap-2 rounded-full border border-glacier/12 px-3 py-1.5 text-glacier">
          <Flame size={15} className={streak ? "text-[#F24E6E]" : "text-mist"} />
          {x.dailyStreak(streak)}
        </span>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="flex min-w-0 flex-col gap-3">
          <ul className="daily-meta">
            <li className="daily-kind">{x.dailyKinds[d.kind]}</li>
            <li>
              <span className="text-mist">{x.fromLesson} </span>
              <a href={href("learn", d.topic.id)} className="text-glacier underline decoration-glacier/30 underline-offset-4 hover:decoration-[var(--accent)]">
                {d.topic.title[lang]}
              </a>
            </li>
            <li className="inline-flex items-center gap-1.5 text-mist">
              <Clock size={14} aria-hidden /> {x.about(DAILY_MINUTES[d.kind])}
            </li>
            <li className="inline-flex items-center gap-1.5" style={{ color: STATUS_TONE[status === "onDay" ? "today" : status] }}>
              {status === "open" ? <Circle size={13} aria-hidden /> : <Check size={14} strokeWidth={3} aria-hidden />} {statusText}
            </li>
          </ul>
          <ExerciseCard key={d.ex.id} ex={d.ex} topicTitle={d.topic.title[lang]} />
        </div>

        <aside className="glass-stack flex flex-col gap-4 self-start rounded-[22px] p-5" aria-labelledby="daily-hist-h">
          <h3 id="daily-hist-h" className="t-body inline-flex items-center gap-2 font-semibold">
            <History size={16} className="text-mist" /> {x.historyTitle}
          </h3>
          <ol className="flex flex-col">
            {history.map((h) => (
              <li key={h.date}>
                <a href={href("learn", h.topic.id)} className="daily-row group">
                  <span className="daily-dot" style={{ background: h.status === "open" ? "transparent" : STATUS_TONE[h.status], borderColor: STATUS_TONE[h.status] }} aria-hidden />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="t-small text-mist">
                      {x.weekday(h.date)} · <span className={cn(h.status !== "open" && "text-glacier/85")}>{x.status[h.status]}</span>
                    </span>
                    <span className="t-small font-semibold text-glacier">{x.dailyKinds[h.kind]}</span>
                  </span>
                  <ArrowRight size={14} className="shrink-0 text-mist opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                </a>
              </li>
            ))}
          </ol>
          <p className="t-small text-mist">{x.historyNote}</p>
        </aside>
      </div>
    </section>
  );
}

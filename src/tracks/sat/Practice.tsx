import { Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Lang } from "../../i18n/strings";
import { navigate } from "../../router";
import { Button } from "../../ui/Button";
import { cn } from "../../ui/cn";
import { BY_ID } from "./bank";
import { recordAttempt, toggleFlag, useProgress } from "./progress";
import { QuestionView } from "./QuestionView";
import { PACE_S, clock, loadConfig, loadSession, newSession, saveSession, type Session } from "./session";
import { Summary } from "./Summary";
import type { SatText } from "./text";

/** `#/sat/practice`: resumes the saved session, or starts one with the last settings. */
export function Practice({ lang, T }: { lang: Lang; T: SatText }) {
  const [session, setSession] = useState<Session>(() => {
    const s = loadSession() ?? newSession(loadConfig());
    saveSession(s);
    return s;
  });
  const again = () => {
    const s = newSession(session.config);
    saveSession(s);
    setSession(s);
    window.scrollTo({ top: 0 });
  };
  return <Runner key={session.key} initial={session} lang={lang} T={T} onAgain={again} />;
}

function firstOpen(s: Session) {
  const i = s.ids.findIndex((id) => !s.answers[id]);
  return i < 0 ? s.ids.length : i;
}

function Runner({
  initial,
  lang,
  T,
  onAgain,
}: {
  initial: Session;
  lang: Lang;
  T: SatText;
  onAgain: () => void;
}) {
  const progress = useProgress();
  const [session, setSession] = useState(initial);
  const [idx, setIdx] = useState(() => firstOpen(initial));
  const [done, setDone] = useState(initial.done || firstOpen(initial) >= initial.ids.length);
  const [timeUp, setTimeUp] = useState(false);
  const [paused, setPaused] = useState(false);
  const [, setTick] = useState(0);

  // Clock: banked time plus the running stretch. No per-frame state; a light 4 Hz tick redraws the ring.
  const banked = useRef(initial.elapsed);
  const since = useRef<number | null>(done ? null : performance.now());
  const elapsed = useCallback(
    () => banked.current + (since.current !== null ? performance.now() - since.current : 0),
    [],
  );
  const qStart = useRef(initial.elapsed);
  const sessionRef = useRef(session);
  sessionRef.current = session;

  const n = session.ids.length;
  const limit = PACE_S * 1000 * n;

  const persist = useCallback(
    (s: Session) => {
      const next = { ...s, elapsed: elapsed() };
      sessionRef.current = next;
      saveSession(next);
      setSession(next);
    },
    [elapsed],
  );

  const stopClock = () => {
    if (since.current !== null) {
      banked.current += performance.now() - since.current;
      since.current = null;
    }
  };

  const finish = useCallback(
    (byTimer = false) => {
      if (since.current !== null) {
        banked.current += performance.now() - since.current;
        since.current = null;
      }
      setTimeUp(byTimer);
      setDone(true);
      persist({ ...sessionRef.current, done: true });
      window.scrollTo({ top: 0 });
    },
    [persist],
  );

  useEffect(() => {
    if (paused || done) return;
    const t = window.setInterval(() => {
      setTick((x) => x + 1);
      if (sessionRef.current.config.timed && elapsed() >= limit) finish(true);
    }, 250);
    return () => window.clearInterval(t);
  }, [paused, done, elapsed, limit, finish]);

  // Keep the elapsed time if the student leaves mid-round.
  useEffect(
    () => () => {
      saveSession({
        ...sessionRef.current,
        elapsed: banked.current + (since.current !== null ? performance.now() - since.current : 0),
      });
    },
    [],
  );

  if (done) return <Summary session={session} lang={lang} T={T} timeUp={timeUp} onAgain={onAgain} />;

  const id = session.ids[idx];
  const q = BY_ID[id];
  const answered = !!session.answers[id];

  const onCheck = (given: string, ok: boolean) => {
    const ms = Math.max(0, Math.round(elapsed() - qStart.current));
    recordAttempt({ id, ok, ms, at: Date.now(), given });
    persist({ ...sessionRef.current, answers: { ...sessionRef.current.answers, [id]: { given, ok, ms } } });
  };

  const onContinue = () => {
    if (idx + 1 >= n) finish();
    else {
      setIdx(idx + 1);
      qStart.current = elapsed();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const togglePause = () => {
    if (paused) {
      since.current = performance.now();
      setPaused(false);
    } else {
      stopClock();
      setPaused(true);
      persist(sessionRef.current);
    }
  };

  const now = elapsed();
  const timed = session.config.timed;
  const ringFrac = timed
    ? Math.max(0, 1 - now / limit)
    : Math.min(1, (now - qStart.current) / (PACE_S * 1000));
  const ringText = timed ? clock((limit - now) / 1000) : clock((now - qStart.current) / 1000);
  const low = timed ? ringFrac < 0.1 : ringFrac >= 1;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button
          variant="ghost"
          className="min-h-[44px]"
          onClick={() => (Object.keys(session.answers).length ? finish() : navigate("sat"))}
        >
          {T.session.exit}
        </Button>
        <ol
          aria-label={T.session.progress}
          className="order-last m-0 flex w-full list-none gap-1 p-0 sm:order-none sm:w-auto sm:flex-1"
        >
          {session.ids.map((qid, i) => {
            const a = session.answers[qid];
            return (
              <li
                key={qid}
                aria-current={i === idx ? "step" : undefined}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-colors duration-300",
                  a ? (a.ok ? "bg-[var(--accent)]" : "bg-pom") : i === idx ? "bg-glacier" : "bg-glacier/15",
                )}
              />
            );
          })}
        </ol>
        <div className="ml-auto flex items-center gap-3 sm:ml-0">
          <div
            role="timer"
            aria-live="off"
            aria-label={`${timed ? T.session.timeLeft : T.session.elapsed}: ${ringText}`}
            className="flex items-center gap-2.5"
          >
            <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden>
              <circle
                cx="20"
                cy="20"
                r="16"
                fill="none"
                stroke="#EEF3FF"
                strokeOpacity={0.1}
                strokeWidth="4"
              />
              <circle
                cx="20"
                cy="20"
                r="16"
                fill="none"
                stroke={low ? "var(--color-pom)" : "var(--accent)"}
                strokeWidth="4"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={`${ringFrac} 1`}
                transform="rotate(-90 20 20)"
                style={{ transition: "stroke-dasharray 250ms linear" }}
              />
            </svg>
            <div className="flex flex-col leading-tight">
              <span className="t-data text-glacier text-[1.05rem]">{ringText}</span>
              <span className="t-small text-mist text-[0.75rem]">
                {timed ? T.session.timeLeft : T.session.elapsed}
              </span>
            </div>
          </div>
          <button
            type="button"
            className="sat-icon-btn"
            onClick={togglePause}
            aria-label={paused ? T.session.resume : T.session.pause}
            aria-pressed={paused}
          >
            {paused ? (
              <Play size={20} strokeWidth={1.75} aria-hidden />
            ) : (
              <Pause size={20} strokeWidth={1.75} aria-hidden />
            )}
          </button>
        </div>
      </div>

      {paused ? (
        <div className="flex max-w-[640px] flex-col items-start gap-6">
          <h1 className="t-small text-mist m-0">{T.q.of(idx + 1, n)}</h1>
          <p className="glass-note t-body-l text-glacier m-0 px-6 py-5" role="status">
            {T.session.paused}
          </p>
          <Button variant="seed" onClick={togglePause}>
            {T.session.resume}
          </Button>
        </div>
      ) : (
        <QuestionView
          key={id}
          q={q}
          lang={lang}
          T={T}
          revealed={answered ? { given: session.answers[id].given } : undefined}
          onCheck={onCheck}
          onContinue={onContinue}
          continueLabel={idx + 1 >= n ? T.q.finish : T.q.next}
          flagged={progress.flags.includes(id)}
          onFlag={() => toggleFlag(id)}
          header={<h1 className="t-small text-mist m-0">{T.q.of(idx + 1, n)}</h1>}
        />
      )}
    </div>
  );
}

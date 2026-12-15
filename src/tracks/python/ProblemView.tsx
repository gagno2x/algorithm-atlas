import { lazy, Suspense, useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Code2, ChevronDown, Lightbulb, Play, RotateCcw } from "lucide-react";
import { useI18n } from "../../i18n/I18n";
import { href, navigate } from "../../router";
import { useReducedMotion } from "../../motion/hooks";
import { DUR, EASE } from "../../motion/tokens";
import { Button, Kbd, PairNav, RunWell } from "../../ui/Button";
import { cn } from "../../ui/cn";
import { DifficultyDots, Inline, Rich, StatusMark } from "./bits";
import CodeBlock from "./CodeBlock";
import { CopyButton } from "../../ui/CopyButton";
import { callText, parseTraceback } from "./harness";
import { PROBLEMS } from "./problems";
import { markAttempted, markSolved, saveCode, statusOf, useProgress } from "./progress";
import { Console, ErrorNote, RuntimeStatus, TestStack } from "./Results";
import { DEFAULT_TIMEOUT_MS, useRunner, useRunnerPhase, type RunOutcome } from "./runner";
import { PY_TEXT, TOPIC_COLOR, type PyText } from "./text";
import { useWatchRun } from "./useWatchRun";
import type { Problem } from "./types";

const CodeEditor = lazy(() => import("./CodeEditor"));

const isMac = () => typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

export default function ProblemView({ problem }: { problem: Problem }) {
  const { lang } = useI18n();
  const tx = PY_TEXT[lang];
  const reduced = useReducedMotion();
  const progress = useProgress();
  // Below lg the statement and the editor share one column: a switch shows one at a time.
  const [pane, setPane] = useState<"task" | "code">("task");
  useEffect(() => setPane("task"), [problem.id]);
  const runner = useRunner();
  const phase = useRunnerPhase(runner);
  const index = PROBLEMS.indexOf(problem);
  const prev = PROBLEMS[index - 1];
  const next = PROBLEMS[index + 1];
  const status = statusOf(progress, problem.id);

  const [code, setCode] = useState(() => progress.code[problem.id] ?? problem.starter);
  const [outcome, setOutcome] = useState<RunOutcome | null>(null);
  const [busy, setBusy] = useState(false);
  const [justSolved, setJustSolved] = useState(false);
  const alive = useRef(true);
  const codeRef = useRef(code);
  codeRef.current = code;
  const escId = useId();
  const watch = useWatchRun({ runner, code, fn: problem.fn, args: problem.tests[problem.examples?.[0] ?? 0]?.args, lang });

  // Load Python as soon as a problem is open.
  useEffect(() => {
    runner.warm();
  }, [runner]);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  // Persist the code, lightly debounced.
  useEffect(() => {
    const t = window.setTimeout(() => {
      if (code === problem.starter) saveCode(problem.id, null);
      else if (code !== progress.code[problem.id]) saveCode(problem.id, code);
    }, 400);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code, problem.id, problem.starter]);

  const run = useCallback(async () => {
    if (busy) return;
    setBusy(true);
    setJustSolved(false);
    markAttempted(problem.id);
    const res = await runner.run(
      { code: codeRef.current, fn: problem.fn, tests: problem.tests, compare: problem.compare, forbid: problem.forbid },
      DEFAULT_TIMEOUT_MS,
    );
    if (!alive.current) return;
    setOutcome(res);
    setBusy(false);
    if (res.kind === "done" && !res.error && !res.forbidden && !res.missing && res.tests.length > 0 && res.tests.every((t) => t.pass)) {
      markSolved(problem.id);
      saveCode(problem.id, codeRef.current);
      setJustSolved(true);
    }
  }, [busy, problem, runner]);

  const reset = () => {
    setCode(problem.starter);
    setOutcome(null);
    setJustSolved(false);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && !e.defaultPrevented) {
      e.preventDefault();
      void run();
    }
  };

  // Which line to highlight: the module error first, else the first failing test that raised.
  let errorLine: number | null = null;
  if (outcome?.kind === "done") {
    if (outcome.error) errorLine = parseTraceback(outcome.error).line;
    else if (outcome.forbidden) errorLine = outcome.forbidden.line;
    else {
      const raised = outcome.tests.find((t) => t.error);
      if (raised?.error) errorLine = parseTraceback(raised.error).line;
    }
  }

  const allPass = outcome?.kind === "done" && !outcome.error && !outcome.forbidden && !outcome.missing && outcome.tests.length > 0 && outcome.tests.every((t) => t.pass);

  return (
    <div className="mx-auto flex max-w-[1240px] flex-col gap-8" onKeyDown={onKeyDown}>
      {/* Top line: back to the list, position, previous / next */}
      <nav className="flex flex-wrap items-center justify-between gap-4" aria-label={tx.listLabel}>
        <a href={href("python")} className="btn btn-ghost t-small">
          {tx.backToList}
        </a>
        <div className="flex items-center gap-2">
          <span className="t-small t-data mr-2 hidden text-mist sm:inline">{tx.problemOf(index + 1, PROBLEMS.length)}</span>
          <PairNav
            label={tx.problemOf(index + 1, PROBLEMS.length)}
            prevLabel={tx.prev}
            nextLabel={tx.next}
            onPrev={prev ? () => navigate("python", prev.id) : undefined}
            onNext={next ? () => navigate("python", next.id) : undefined}
          />
        </div>
      </nav>

      <header className="flex flex-col gap-3">
        <div className="t-small flex flex-wrap items-center gap-x-4 gap-y-2 text-mist">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden className="h-2 w-2 rounded-full" style={{ background: TOPIC_COLOR[problem.topic] }} />
            {tx.topics[problem.topic]}
          </span>
          <DifficultyDots level={problem.difficulty} label={tx.difficultyAria(problem.difficulty)} />
          <span className="inline-flex items-center gap-2">
            <StatusMark status={status} label={tx.status[status]} />
            <span aria-hidden className={status === "solved" ? "text-glacier" : undefined}>
              {tx.status[status]}
            </span>
          </span>
        </div>
        <h1 className="t-h2 text-balance text-glacier">{problem.title[lang]}</h1>
      </header>

      <div role="group" aria-label={tx.paneSwitch} className="py-pane-switch lg:hidden">
        {(["task", "code"] as const).map((p) => (
          <button key={p} type="button" aria-pressed={pane === p} onClick={() => setPane(p)}>
            {p === "task" ? tx.paneTask : tx.paneCode}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: statement, hints, solution */}
        <div className={cn("flex min-w-0 flex-col gap-5 lg:col-span-5", pane === "code" && "max-lg:hidden")}>
          <section className="glass-note glass-sheen flex flex-col gap-4 p-6 sm:p-7" aria-labelledby={`${escId}-st`}>
            <h2 id={`${escId}-st`} className="sr-only">
              {problem.title[lang]}
            </h2>
            <Rich text={problem.statement[lang]} className="measure text-[1.0625rem] leading-relaxed text-glacier/95" />
            <p>
              <code>{problem.signature}</code>
            </p>
            <div className="flex flex-col gap-2">
              <h3 className="t-small text-mist">{tx.examples}</h3>
              <ul className="flex flex-col gap-1.5">
                {problem.examples.map((ei) => {
                  const t = problem.tests[ei];
                  return (
                    <li key={ei} className="py-code rounded-xl bg-ink/70 px-3.5 py-2.5 text-[0.82rem] leading-6 break-words">
                      <span className="text-glacier">{callText(problem.fn, t.args)}</span>
                      <span className="text-mist"> {"→"} </span>
                      <span className="text-[var(--accent)]">{t.expected}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
            {(problem.lab || problem.classic) && (
              <div>
                <Button variant="ghost" className="t-small" onClick={() => navigate("algorithms", problem.classic ?? problem.lab)}>
                  {tx.seeAnimated}
                </Button>
              </div>
            )}
          </section>

          <section className="glass-note glass-sheen flex flex-col gap-6 p-6 sm:p-7">
            <Hints key={problem.id} problem={problem} tx={tx} lang={lang} reduced={reduced} />
            <div className="h-px bg-glacier/8" aria-hidden />
            <SolutionDisclosure key={`s-${problem.id}`} problem={problem} tx={tx} lang={lang} reduced={reduced} />
          </section>
        </div>

        {/* Right: editor, actions, results */}
        <div className={cn("flex min-w-0 flex-col gap-4 lg:sticky lg:top-[88px] lg:col-span-7", pane === "task" && "max-lg:hidden")}>
          <div className="relative rounded-[28px] border border-glacier/8 bg-[linear-gradient(180deg,rgba(22,23,26,.30),rgba(11,12,14,.10))] p-2 sm:p-3">
            <div className="flex items-center justify-between gap-3 px-3 pb-2.5 pt-1.5">
              <span className="py-code t-small text-mist">main.py</span>
              <RuntimePill phase={phase} tx={tx} />
            </div>
            <div className="py-editor h-[340px] sm:h-[400px] lg:h-[min(46vh,460px)]">
              <Suspense fallback={<pre className="py-code h-full p-4 text-[0.85rem] text-mist" aria-label={tx.loadingEditor}>{code}</pre>}>
                <CodeEditor value={code} onChange={setCode} onRun={() => void run()} errorLine={errorLine} label={tx.editorLabel} describedBy={escId} />
              </Suspense>
            </div>
            <div className="flex flex-wrap items-center gap-3 px-1 pb-1 pt-3 sm:px-2">
              <Button variant="run" loading={busy} onClick={() => void run()} aria-keyshortcuts="Control+Enter Meta+Enter">
                <RunWell>
                  <Play size={16} strokeWidth={2} fill="currentColor" />
                </RunWell>
                {tx.run}
                <Kbd>{isMac() ? "⌘ ↵" : "Ctrl ↵"}</Kbd>
              </Button>
              <Button variant="erase" onClick={reset}>
                <RotateCcw size={18} strokeWidth={1.75} aria-hidden />
                {tx.reset}
              </Button>
              {watch.button}
              <div className="flex min-w-0 flex-col">
                <span id={escId} className="t-small text-mist/80">
                  {tx.escHint}
                </span>
              </div>
            </div>
          </div>

          {watch.panel}
          <div aria-live="polite" aria-atomic="false" className="flex flex-col gap-4">
            <ResultArea outcome={outcome} phase={phase} busy={busy} problem={problem} tx={tx} allPass={allPass} onRetry={() => runner.warm()} />
            <AnimatePresence>
              {justSolved && allPass && (
                <motion.p
                  className="t-h3 flex items-center gap-3 text-[1.1rem] text-glacier"
                  initial={{ opacity: 0, y: reduced ? 0 : 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? DUR.quick : DUR.slow, ease: EASE.out }}
                >
                  <StatusMark status="solved" label="" />
                  {tx.solvedMoment}
                </motion.p>
              )}
            </AnimatePresence>
            {outcome?.kind === "done" && <Console stdout={outcome.stdout} stderr={outcome.stderr} tx={tx} />}
          </div>
        </div>
      </div>
    </div>
  );
}

function RuntimePill({ phase, tx }: { phase: ReturnType<typeof useRunnerPhase>; tx: PyText }) {
  const live = phase === "ready" || phase === "running";
  return (
    <span className="t-small inline-flex items-center gap-2 text-mist" role="status" aria-label={tx.stage[phase]}>
      <span
        aria-hidden
        className={cn("h-1.5 w-1.5 rounded-full", live ? "bg-[var(--accent)]" : phase === "error" ? "bg-pom" : "bg-mist/50")}
      />
      <span className="hidden sm:inline">Python</span>
    </span>
  );
}

function ResultArea({
  outcome,
  phase,
  busy,
  problem,
  tx,
  allPass,
  onRetry,
}: {
  outcome: RunOutcome | null;
  phase: ReturnType<typeof useRunnerPhase>;
  busy: boolean;
  problem: Problem;
  tx: PyText;
  allPass: boolean;
  onRetry: () => void;
}) {
  const loading = phase === "download" || phase === "boot" || phase === "error";
  if (busy || loading || !outcome) {
    return (
      <div className="flex flex-col gap-3">
        {(loading || busy) && <RuntimeStatus phase={phase} tx={tx} onRetry={onRetry} />}
        {!outcome && !loading && !busy && <p className="t-small px-1 text-mist">{tx.notRun(problem.tests.length)}</p>}
      </div>
    );
  }
  if (outcome.kind === "timeout") return <ErrorNote title={tx.timeout} tx={tx} />;
  if (outcome.kind === "load-error") return <ErrorNote title={tx.loadError} message={outcome.message} tx={tx} />;
  if (outcome.forbidden) return <ErrorNote title={tx.forbidden(outcome.forbidden.name, outcome.forbidden.line)} tx={tx} />;
  if (outcome.error) {
    const e = parseTraceback(outcome.error);
    return <ErrorNote title={e.line ? tx.errorAt(e.line) : tx.errorTitle} message={e.message} detail={outcome.error} tx={tx} />;
  }
  if (outcome.missing) return <ErrorNote title={tx.missing(outcome.missing)} tx={tx} />;
  return <TestStack key={outcome.ms} outcome={outcome} fn={problem.fn} tx={tx} allPass={allPass} />;
}

function Hints({ problem, tx, lang, reduced }: { problem: Problem; tx: PyText; lang: keyof Problem["title"]; reduced: boolean }) {
  const [shown, setShown] = useState(0);
  return (
    <div className="flex flex-col gap-4">
      <h2 className="t-h3 text-[1.1rem] text-glacier">{tx.hints}</h2>
      {shown > 0 && (
        <ol className="flex flex-col gap-3">
          {problem.hints.slice(0, shown).map((h, i) => (
            <motion.li
              key={i}
              className="flex flex-col gap-1 rounded-[14px_14px_14px_4px] border border-[#FFB23F]/25 bg-[#FFB23F]/[0.06] px-4 py-3"
              initial={{ opacity: 0, x: reduced ? 0 : -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: reduced ? DUR.quick : DUR.base, ease: EASE.out }}
            >
              <span className="t-small text-mist">{tx.hintN(i + 1)}</span>
              <p className="text-[1rem] leading-relaxed text-glacier/95"><Inline text={h[lang]} /></p>
            </motion.li>
          ))}
        </ol>
      )}
      {shown < problem.hints.length ? (
        <div>
          <Button variant="hint" onClick={() => setShown((s) => s + 1)}>
            <Lightbulb size={18} strokeWidth={1.75} aria-hidden />
            {shown === 0 ? tx.showHint : tx.showNextHint}
            <span className="hint-count" aria-hidden>
              {shown + 1}/{problem.hints.length}
            </span>
          </Button>
        </div>
      ) : (
        <p className="t-small text-mist">{tx.noMoreHints}</p>
      )}
    </div>
  );
}

/** Disclosure in three states: closed, a warning that asks once, and open. */
function SolutionDisclosure({ problem, tx, lang, reduced }: { problem: Problem; tx: PyText; lang: keyof Problem["title"]; reduced: boolean }) {
  const [state, setState] = useState<"closed" | "warn" | "open">("closed");
  const panelId = useId();
  const confirmRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (state === "warn") confirmRef.current?.focus();
  }, [state]);
  return (
    <div className="flex flex-col gap-4">
      <h2 className="t-h3 text-[1.1rem] text-glacier">{tx.solution}</h2>
      <div>
        <Button
          variant="code"
          aria-expanded={state === "open"}
          aria-controls={panelId}
          onClick={() => setState(state === "open" ? "closed" : state === "warn" ? "closed" : "warn")}
        >
          <Code2 size={18} strokeWidth={1.75} aria-hidden className="code-glyph" />
          {state === "open" ? tx.hideSolution : tx.showSolution}
          <ChevronDown size={16} aria-hidden className="code-chev" />
        </Button>
      </div>
      <AnimatePresence initial={false} mode="wait">
        {state === "warn" && (
          <motion.div
            key="warn"
            role="alertdialog"
            aria-label={tx.solution}
            aria-describedby={`${panelId}-w`}
            className="flex flex-col gap-3 rounded-2xl border border-pom/40 bg-pom/[.06] p-4"
            initial={{ opacity: 0, y: reduced ? 0 : -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DUR.quick, ease: EASE.out }}
          >
            <p id={`${panelId}-w`} className="text-[1rem] leading-relaxed text-glacier">
              {tx.solutionWarn}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button ref={confirmRef} variant="warn" onClick={() => setState("open")}>
                {tx.revealAnyway}
              </Button>
              <Button variant="ghost" className="t-small" onClick={() => setState("closed")}>
                {tx.notYet}
              </Button>
            </div>
          </motion.div>
        )}
        {state === "open" && (
          <motion.div
            key="open"
            id={panelId}
            className="flex flex-col gap-4"
            initial={{ opacity: 0, y: reduced ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? DUR.quick : DUR.base, ease: EASE.out }}
          >
            <div className="flex flex-col gap-2">
              <CopyButton text={problem.solution.code} className="self-end" />
              <CodeBlock code={problem.solution.code} />
            </div>
            <p className="text-[1rem] leading-relaxed text-glacier/95">{problem.solution.explain[lang]}</p>
            <p className="t-small flex items-baseline gap-3 text-mist">
              {tx.runningTime}
              <span className="t-data text-[1rem] text-[var(--accent)]">
                {problem.solution.bigO}
              </span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

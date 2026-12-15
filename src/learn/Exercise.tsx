import { lazy, Suspense, useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowUp, Check, Code2, Lightbulb, Play, RotateCcw, Sparkles, X } from "lucide-react";
import { useI18n } from "../i18n/I18n";
import { DUR, EASE } from "../motion/tokens";
import { Button, RunWell, StampTick } from "../ui/Button";
import { cn } from "../ui/cn";
import { CopyButton } from "../ui/CopyButton";
import { parseTraceback } from "../tracks/python/harness";
import { useRunner, useRunnerPhase, type RunOutcome } from "../tracks/python/runner";
import { useWatchRun } from "../tracks/python/useWatchRun";
import { pointsFor, recordHint, recordPeek, recordSolve, useLearnProgress } from "./progress";
import { Rich } from "./Rich";
import { UI } from "./ui";
import type { BugExercise, ChoiceExercise, CodeExercise, Exercise, FillExercise, L, OrderExercise } from "./types";
import { rng } from "./viz/core";
import { openTutor } from "./tutor/bus";

const CodeEditor = lazy(() => import("../tracks/python/CodeEditor"));

const LEVEL_TONE = { beginner: "#5EE6C1", intermediate: "#4F9DFF", advanced: "#a3e635", expert: "#ff5a4e" } as const;

/** One exercise card: task, interaction, hints, solution, points. */
/** `index` numbers the card inside a lesson; the daily challenge shows it without a number. */
export function ExerciseCard({ ex, index, topicTitle }: { ex: Exercise; index?: number; topicTitle: string }) {
  const { lang } = useI18n();
  const u = UI[lang];
  const prog = useLearnProgress();
  const solved = prog.solved[ex.id];
  const [hints, setHints] = useState(prog.hints[ex.id] ?? 0);
  const [reveal, setReveal] = useState<"no" | "ask" | "yes">("no");
  const [earned, setEarned] = useState<number | null>(null);
  const [wrong, setWrong] = useState<ReactNode>(null);
  const peeked = prog.peeked.includes(ex.id);
  const worth = pointsFor(ex.level, hints, peeked);

  const onCorrect = () => {
    setWrong(null);
    const p = recordSolve(ex.id, ex.level);
    setEarned(p);
  };
  const showHint = () => {
    const n = Math.min(ex.hints.length, hints + 1);
    setHints(n);
    recordHint(ex.id, n);
  };
  const done = !!solved || earned !== null;

  return (
    <article id={`ex-${ex.id}`} className={cn("exercise glass-stack scroll-mt-28 flex flex-col gap-5 rounded-[24px] p-5 sm:p-7", done && "exercise-done")} aria-labelledby={`${ex.id}-t`}>
      <header className="flex flex-wrap items-center gap-x-3 gap-y-2">
        {index !== undefined && <span className="t-data grid size-8 place-items-center rounded-full border border-glacier/15 text-[0.85rem] text-mist">{index + 1}</span>}
        <span id={`${ex.id}-t`} className="t-small font-semibold text-glacier">
          {u.exTypes[ex.type]}
        </span>
        <span className="t-small rounded-full px-2.5 py-0.5 font-semibold" style={{ color: LEVEL_TONE[ex.level], background: `color-mix(in srgb, ${LEVEL_TONE[ex.level]} 14%, transparent)` }}>
          {u.levels[ex.level]}
        </span>
        <span className="t-small ml-auto text-mist">
          {done ? (
            <span className="inline-flex items-center gap-1.5 text-[#5EE6C1]">
              <Check size={15} strokeWidth={2.6} /> {earned === null ? `${u.alreadySolved} · ` : ""}
              {earned ?? solved?.points} pts
            </span>
          ) : (
            <>{worth} pts</>
          )}
        </span>
      </header>

      <div className="t-body text-glacier">
        <Rich text={ex.prompt[lang]} />
      </div>

      {ex.type === "choice" || ex.type === "predict" ? (
        <ChoiceBody ex={ex} done={done} onCorrect={onCorrect} onWrong={setWrong} />
      ) : ex.type === "order" ? (
        <OrderBody ex={ex} done={done} onCorrect={onCorrect} onWrong={setWrong} />
      ) : ex.type === "bug" ? (
        <BugBody ex={ex} done={done} onCorrect={onCorrect} onWrong={setWrong} />
      ) : ex.type === "fill" ? (
        <FillBody ex={ex} done={done} onCorrect={onCorrect} onWrong={setWrong} />
      ) : (
        <CodeBody ex={ex as CodeExercise} onCorrect={onCorrect} onWrong={setWrong} />
      )}

      <AnimatePresence>
        {wrong && !done && (
          <motion.div key="wrong" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: DUR.base, ease: EASE.out }} className="feedback feedback-wrong" role="status">
            <X size={18} strokeWidth={2.4} className="mt-0.5 shrink-0 text-pom" />
            <div className="t-body">
              <span className="font-semibold text-pom">{u.notQuite} </span>
              {wrong}
              {ex.hints.length > hints && <span className="text-mist"> {lang === "ru" ? "Можно взять подсказку ниже." : lang === "ka" ? "ქვემოთ შეგიძლიათ მინიშნება აიღოთ." : "A hint below can help."}</span>}
            </div>
          </motion.div>
        )}
        {done && (reveal === "yes" || earned !== null || solved) && (
          <motion.div key="ok" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: DUR.base, ease: EASE.out }} className="feedback feedback-ok" role="status">
            <Sparkles size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-[#5EE6C1]" />
            <div className="t-body flex flex-col gap-1">
              <span className="font-semibold text-[#5EE6C1]">
                {u.correct}
                {earned ? ` ${u.pointsEarned(earned)}${earned > pointsFor(ex.level, 1, false) ? ` (${u.pointsNoHint})` : ""}` : ""}
              </span>
              <span className="text-glacier/90">
                <Rich text={ex.explain[lang]} />
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {hints > 0 && (
        <ol className="flex flex-col gap-2">
          {ex.hints.slice(0, hints).map((h, i) => (
            <motion.li key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="rounded-[14px_14px_14px_4px] border border-[#FFB23F]/25 bg-[#FFB23F]/[0.06] px-4 py-2.5">
              <span className="t-small block text-mist">{u.hintOf(i + 1, ex.hints.length)}</span>
              <span className="t-body text-glacier">
                <Rich text={h[lang]} />
              </span>
            </motion.li>
          ))}
        </ol>
      )}

      {reveal === "yes" && !done && <Solution ex={ex} />}
      {reveal === "yes" && done && ex.type === "code" && <Solution ex={ex} />}

      <footer className="flex flex-wrap items-center gap-2.5">
        {!done && hints < ex.hints.length && (
          <Button variant="hint" onClick={showHint}>
            <Lightbulb size={16} strokeWidth={2} />
            {u.hint}
            <span className="hint-count" aria-hidden>
              {hints + 1}/{ex.hints.length}
            </span>
          </Button>
        )}
        {reveal === "no" && (
          <Button variant="code" onClick={() => (done ? setReveal("yes") : setReveal("ask"))}>
            <Code2 size={16} strokeWidth={2} className="code-glyph" />
            {u.showSolution}
          </Button>
        )}
        {reveal === "ask" && (
          <span className="flex flex-wrap items-center gap-2.5">
            <span className="t-small max-w-[42ch] text-mist">{u.solutionWarn}</span>
            <Button
              variant="warn"
              onClick={() => {
                recordPeek(ex.id);
                setReveal("yes");
              }}
            >
              {u.solutionConfirm}
            </Button>
          </span>
        )}
        <Button variant="ghost" className="ml-auto" onClick={() => openTutor({ topic: topicTitle, exercise: ex.prompt[lang], code: ex.code ?? (ex.type === "code" ? ex.starter : undefined) })}>
          {u.askTutor}
        </Button>
      </footer>
    </article>
  );
}

function Solution({ ex }: { ex: Exercise }) {
  const { lang } = useI18n();
  const u = UI[lang];
  let answer: ReactNode;
  let copyText = "";
  if (ex.type === "choice" || ex.type === "predict") {
    const o = ex.options.find((x) => x.correct);
    answer = o && <OptionText text={o.text} />;
    if (o) copyText = typeof o.text === "string" ? o.text : o.text[lang];
  } else if (ex.type === "order") {
    answer = (
      <ol className="list-decimal pl-5">
        {ex.steps.map((s, i) => (
          <li key={i}>
            <Rich text={s[lang]} />
          </li>
        ))}
      </ol>
    );
    copyText = ex.steps.map((s, i) => `${i + 1}. ${s[lang]}`).join("\n");
  } else if (ex.type === "bug") {
    const line = ex.code.split("\n")[ex.line - 1].trim();
    answer = <span>{lang === "ru" ? `Строка ${ex.line}` : lang === "ka" ? `სტრიქონი ${ex.line}` : `Line ${ex.line}`}: <code className="inline-code">{line}</code></span>;
    copyText = line;
  } else if (ex.type === "fill") {
    answer = <code className="inline-code">{ex.answers[0]}</code>;
    copyText = ex.answers[0];
  } else {
    copyText = (ex as CodeExercise).solution;
    answer = <pre className="code-font viz-code overflow-x-auto rounded-[12px] px-4 py-3 text-[0.82rem]">{copyText}</pre>;
  }
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-2 rounded-[16px] border border-glacier/12 bg-ink/40 p-4">
      <span className="flex items-center justify-between gap-3">
        <span className="t-small text-mist">{u.solution}</span>
        {copyText && <CopyButton text={copyText} />}
      </span>
      <div className="t-body text-glacier">{answer}</div>
      <span className="t-small mt-1 text-mist">{u.explanation}</span>
      <p className="t-body text-glacier/90">
        <Rich text={ex.explain[lang]} />
      </p>
    </motion.div>
  );
}

export function OptionText({ text }: { text: L | string }) {
  const { lang } = useI18n();
  if (typeof text === "string") return <code className="code-font whitespace-pre-wrap text-[0.9rem]">{text}</code>;
  return <Rich text={text[lang]} />;
}

type BodyProps<E> = { ex: E; done: boolean; onCorrect: () => void; onWrong: (n: ReactNode) => void };

export function CodeShow({ code, onLine, selected, marks }: { code: string; onLine?: (n: number) => void; selected?: number | null; marks?: Record<number, "ok" | "bad"> }) {
  return (
    <pre className="code-font viz-code overflow-x-auto rounded-[14px] py-3 text-[0.84rem] leading-[1.7]" role={onLine ? "listbox" : undefined}>
      {code.split("\n").map((ln, i) =>
        onLine ? (
          <button
            key={i}
            type="button"
            role="option"
            aria-selected={selected === i + 1}
            onClick={() => onLine(i + 1)}
            className={cn("code-line-btn flex w-full px-4 text-left whitespace-pre", selected === i + 1 && "is-selected", marks?.[i + 1] === "ok" && "is-ok", marks?.[i + 1] === "bad" && "is-bad")}
          >
            <span aria-hidden className="mr-3 inline-block w-5 shrink-0 text-right text-mist/50 select-none">
              {i + 1}
            </span>
            {ln || " "}
          </button>
        ) : (
          <div key={i} className="flex px-4 whitespace-pre">
            <span aria-hidden className="mr-3 inline-block w-5 shrink-0 text-right text-mist/50 select-none">
              {i + 1}
            </span>
            {ln || " "}
          </div>
        ),
      )}
    </pre>
  );
}

function ChoiceBody({ ex, done, onCorrect, onWrong }: BodyProps<ChoiceExercise>) {
  const { lang } = useI18n();
  const u = UI[lang];
  const [pick, setPick] = useState<number | null>(done ? ex.options.findIndex((o) => o.correct) : null);
  const [checked, setChecked] = useState<number | null>(done ? pick : null);
  // Authors tend to put the right answer first; show options in a stable shuffled order instead.
  const order = useMemo(() => shuffled(ex.options, `${ex.id}:options`), [ex]);
  const check = () => {
    if (pick === null) return;
    setChecked(pick);
    const o = ex.options[pick];
    if (o.correct) onCorrect();
    else onWrong(o.why ? <Rich text={o.why[lang]} /> : u.tryAgain);
  };
  return (
    <div className="flex flex-col gap-4">
      {ex.code && <CodeShow code={ex.code} />}
      <div role="radiogroup" className="grid gap-2 sm:grid-cols-2">
        {order.map((i) => {
          const o = ex.options[i];
          const state = checked === i ? (o.correct ? "ok" : "bad") : done && o.correct ? "ok" : null;
          return (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={pick === i}
              disabled={done}
              onClick={() => {
                setPick(i);
                if (checked !== null && checked !== i) setChecked(null);
              }}
              className={cn("option", pick === i && "is-picked", state === "ok" && "is-ok", state === "bad" && "is-bad")}
            >
              <span className="option-dot" aria-hidden />
              <span className="min-w-0 text-left">
                <OptionText text={o.text} />
              </span>
            </button>
          );
        })}
      </div>
      {!done && (
        <div>
          <Button variant="stamp" disabled={pick === null} onClick={check}>
            <StampTick />
            {u.check}
          </Button>
        </div>
      )}
    </div>
  );
}

/** A stable permutation of indexes, seeded by a string, never the identity (for arrays longer than one). */
export function shuffled<T>(arr: T[], seed: string): number[] {
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const r = rng(h || 7);
  const idx = arr.map((_, i) => i);
  for (let attempt = 0; attempt < 6; attempt++) {
    for (let i = idx.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    if (idx.some((v, i) => v !== i)) break;
  }
  return idx;
}

function OrderBody({ ex, done, onCorrect, onWrong }: BodyProps<OrderExercise>) {
  const { lang } = useI18n();
  const u = UI[lang];
  const initial = useMemo(() => (done ? ex.steps.map((_, i) => i) : shuffled(ex.steps, ex.id)), [done, ex]);
  const [order, setOrder] = useState(initial);
  const [marks, setMarks] = useState<boolean[] | null>(null);
  const [drag, setDrag] = useState<number | null>(null);
  const move = (from: number, to: number) => {
    if (to < 0 || to >= order.length) return;
    const next = [...order];
    const [x] = next.splice(from, 1);
    next.splice(to, 0, x);
    setOrder(next);
    setMarks(null);
  };
  const check = () => {
    const m = order.map((v, i) => v === i);
    setMarks(m);
    if (m.every(Boolean)) onCorrect();
    else onWrong(lang === "ru" ? `На своих местах ${m.filter(Boolean).length} из ${m.length} шагов (отмечены зелёным).` : lang === "ka" ? `თავის ადგილზეა ${m.filter(Boolean).length} / ${m.length} ნაბიჯი (მწვანით მონიშნული).` : `${m.filter(Boolean).length} of ${m.length} steps are in the right place (marked green).`);
  };
  return (
    <div className="flex flex-col gap-3">
      {!done && <p className="t-small text-mist">{u.orderHelp}</p>}
      <ol className="flex flex-col gap-2">
        {order.map((v, i) => (
          <motion.li
            key={v}
            layout
            transition={{ type: "spring", stiffness: 500, damping: 38 }}
            draggable={!done}
            onDragStart={() => setDrag(i)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => {
              if (drag !== null) move(drag, i);
              setDrag(null);
            }}
            className={cn("order-item", marks && (marks[i] ? "is-ok" : "is-bad"), done && "is-ok")}
          >
            <span className="t-data w-6 shrink-0 text-mist">{i + 1}</span>
            <span className="t-body min-w-0 flex-1 text-glacier">
              <Rich text={ex.steps[v][lang]} />
            </span>
            {!done && (
              <span className="flex shrink-0 gap-1">
                <button type="button" className="btn btn-icon size-9" aria-label={`${u.moveUp}: ${i + 1}`} disabled={i === 0} onClick={() => move(i, i - 1)}>
                  <ArrowUp size={16} />
                </button>
                <button type="button" className="btn btn-icon size-9" aria-label={`${u.moveDown}: ${i + 1}`} disabled={i === order.length - 1} onClick={() => move(i, i + 1)}>
                  <ArrowDown size={16} />
                </button>
              </span>
            )}
          </motion.li>
        ))}
      </ol>
      {!done && (
        <div>
          <Button variant="stamp" onClick={check}>
            <StampTick />
            {u.check}
          </Button>
        </div>
      )}
    </div>
  );
}

function BugBody({ ex, done, onCorrect, onWrong }: BodyProps<BugExercise>) {
  const { lang } = useI18n();
  const u = UI[lang];
  const [sel, setSel] = useState<number | null>(done ? ex.line : null);
  const [marks, setMarks] = useState<Record<number, "ok" | "bad">>(done ? { [ex.line]: "ok" } : {});
  const check = () => {
    if (sel === null) return;
    if (sel === ex.line) {
      setMarks({ [sel]: "ok" });
      onCorrect();
    } else {
      setMarks({ [sel]: "bad" });
      onWrong(ex.traps?.[sel] ? <Rich text={ex.traps[sel][lang]} /> : u.wrongLine);
    }
  };
  return (
    <div className="flex flex-col gap-3">
      {!done && <p className="t-small text-mist">{u.bugHelp}</p>}
      <CodeShow code={ex.code} onLine={done ? undefined : (n) => (setSel(n), setMarks({}))} selected={sel} marks={marks} />
      {!done && (
        <div>
          <Button variant="stamp" disabled={sel === null} onClick={check}>
            <StampTick />
            {u.check}
          </Button>
        </div>
      )}
    </div>
  );
}

export const normalize = (s: string) => s.replace(/\s+/g, "").replace(/"/g, "'").toLowerCase();

function FillBody({ ex, done, onCorrect, onWrong }: BodyProps<FillExercise>) {
  const { lang } = useI18n();
  const u = UI[lang];
  const [val, setVal] = useState(done ? ex.answers[0] : "");
  const [bad, setBad] = useState(false);
  const [before, after] = ex.code.split("____");
  const check = () => {
    if (!val.trim()) return;
    if (ex.answers.some((a) => normalize(a) === normalize(val))) {
      setBad(false);
      onCorrect();
    } else {
      setBad(true);
      onWrong(lang === "ru" ? "С таким выражением код работает не так, как нужно. Подставьте его мысленно и проследите выполнение." : lang === "ka" ? "ამ გამოსახულებით კოდი ისე არ მუშაობს, როგორც საჭიროა. გონებაში ჩასვით და შესრულებას გაჰყევით." : "With that expression the code does not do what the task asks. Substitute it in your head and trace the run.");
    }
  };
  return (
    <div className="flex flex-col gap-3">
      {!done && <p className="t-small text-mist">{u.fillHelp}</p>}
      <pre className="code-font viz-code overflow-x-auto rounded-[14px] px-4 py-3 text-[0.84rem] leading-[1.9] whitespace-pre">
        {before}
        <input
          className={cn("fill-input code-font", bad && "is-bad", done && "is-ok")}
          value={val}
          disabled={done}
          placeholder={u.fillPlaceholder}
          aria-label={u.fillPlaceholder}
          size={Math.max(8, val.length + 2)}
          onChange={(e) => {
            setVal(e.target.value);
            setBad(false);
          }}
          onKeyDown={(e) => e.key === "Enter" && check()}
          spellCheck={false}
        />
        {after}
      </pre>
      {!done && (
        <div>
          <Button variant="stamp" disabled={!val.trim()} onClick={check}>
            <StampTick />
            {u.check}
          </Button>
        </div>
      )}
    </div>
  );
}

function CodeBody({ ex, onCorrect, onWrong }: Omit<BodyProps<CodeExercise>, "done">) {
  const { lang } = useI18n();
  const u = UI[lang];
  const runner = useRunner();
  const phase = useRunnerPhase(runner);
  const [code, setCode] = useState(ex.starter);
  const [res, setRes] = useState<RunOutcome | null>(null);
  const busy = phase === "download" || phase === "boot" || phase === "running";
  const watch = useWatchRun({ runner, code, fn: ex.fn, args: ex.tests[0]?.args, lang });
  const run = async () => {
    const r = await runner.run({ code, fn: ex.fn, tests: ex.tests, forbid: ex.forbid });
    setRes(r);
    if (r.kind !== "done") return onWrong(r.kind === "timeout" ? (lang === "ru" ? "Код работал дольше 5 секунд — возможно, бесконечный цикл." : lang === "ka" ? "კოდი 5 წამზე მეტხანს მუშაობდა — შესაძლოა, უსასრულო ციკლია." : "The code ran for more than 5 seconds — possibly an infinite loop.") : r.message);
    if (r.error) return onWrong(parseTraceback(r.error).message);
    if (r.missing) return onWrong(lang === "ru" ? `Функция ${r.missing} не определена.` : lang === "ka" ? `ფუნქცია ${r.missing} განსაზღვრული არ არის.` : `The function ${r.missing} is not defined.`);
    if (r.forbidden) return onWrong(lang === "ru" ? `В этой задаче нельзя использовать ${r.forbidden.name} (строка ${r.forbidden.line}).` : lang === "ka" ? `ამ ამოცანაში ${r.forbidden.name}-ის გამოყენება არ შეიძლება (სტრიქონი ${r.forbidden.line}).` : `This task does not allow ${r.forbidden.name} (line ${r.forbidden.line}).`);
    const passed = r.tests.filter((t) => t.pass).length;
    if (passed === r.tests.length) onCorrect();
    else {
      const f = r.tests.find((t) => !t.pass)!;
      onWrong(
        <span>
          {u.testsPassed(passed, r.tests.length)}. <code className="inline-code">{`${ex.fn}(${f.args})`}</code> {u.expected} <code className="inline-code">{f.expected}</code>, {f.error ? u.error : u.got} <code className="inline-code">{f.error ? parseTraceback(f.error).message : f.actual}</code>
        </span>,
      );
    }
  };
  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-hidden rounded-[16px] border border-glacier/10">
        <Suspense fallback={<pre className="code-font viz-code min-h-40 px-4 py-3 text-[0.84rem]">{code}</pre>}>
          <CodeEditor value={code} onChange={setCode} onRun={run} label={u.exTypes.code} errorLine={null} />
        </Suspense>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="run" onClick={run} loading={busy} disabled={busy} onPointerEnter={() => runner.warm()} onFocus={() => runner.warm()}>
          <RunWell>
            <Play size={16} strokeWidth={2.4} />
          </RunWell>
          {u.runTests}
        </Button>
        <Button variant="erase" onClick={() => setCode(ex.starter)}>
          <RotateCcw size={16} strokeWidth={2} className="erase-icon" />
          {u.resetCode}
        </Button>
        {watch.button}
        {busy && <span className="t-small text-mist">{phase === "running" ? u.running : u.loadingPython}</span>}
        {res?.kind === "done" && !res.error && (
          <span className="t-small flex gap-1" aria-label={u.testsPassed(res.tests.filter((t) => t.pass).length, res.tests.length)}>
            {res.tests.map((t, i) => (
              <span key={i} className="h-2 w-5 rounded-full" style={{ background: t.pass ? "#5EE6C1" : "#ff5a4e" }} />
            ))}
          </span>
        )}
      </div>
      {watch.panel}
    </div>
  );
}

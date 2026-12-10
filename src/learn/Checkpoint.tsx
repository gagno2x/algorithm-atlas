import { useMemo, useState, type ReactNode } from "react";
import { Check, X } from "lucide-react";
import { useI18n } from "../i18n/I18n";
import { cn } from "../ui/cn";
import { CodeShow, normalize, OptionText, shuffled } from "./Exercise";
import type { CheckExercise } from "./journey";
import { Rich } from "./Rich";
import { TOPIC_BY_ID } from "./content";
import { UIJ } from "./uiJourney";

export interface CheckItem {
  topic: string;
  ex: CheckExercise;
  stage?: number;
}
export interface CheckOutcome extends CheckItem {
  ok: boolean;
}

/**
 * A short set of questions answered in one go, then graded with the lesson's own explanations.
 * Answers here are not exercise solves: they never touch points or solved exercises.
 */
export function Checkpoint({ id, items, onSubmit, onClose, summary }: { id: string; items: CheckItem[]; onSubmit: (r: CheckOutcome[]) => void; onClose: () => void; summary?: (r: CheckOutcome[]) => ReactNode }) {
  const { lang } = useI18n();
  const j = UIJ[lang];
  const [answers, setAnswers] = useState<Record<number, number | string>>({});
  const [results, setResults] = useState<CheckOutcome[] | null>(null);
  const isRight = (it: CheckItem, a: number | string | undefined) =>
    it.ex.type === "fill" ? typeof a === "string" && it.ex.answers.some((x) => normalize(x) === normalize(a)) : typeof a === "number" && !!it.ex.options[a]?.correct;

  const submit = () => {
    const r = items.map((it, i) => ({ ...it, ok: isRight(it, answers[i]) }));
    setResults(r);
    onSubmit(r);
  };
  const answered = items.filter((_, i) => answers[i] !== undefined && answers[i] !== "").length;

  return (
    <section className="check flex flex-col gap-5" aria-label={j.checkTitle}>
      {results && summary?.(results)}
      <ol className="flex flex-col gap-4">
        {items.map((it, i) => (
          <li key={`${id}-${it.ex.id}`} className={cn("check-q", results && (results[i].ok ? "check-q-ok" : "check-q-bad"))}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="t-small font-semibold text-mist">{j.question(i + 1, items.length)}</span>
              <span className="t-small text-mist">{TOPIC_BY_ID[it.topic]?.title[lang]}</span>
            </div>
            <Rich text={it.ex.prompt[lang]} />
            <Question item={it} value={answers[i]} locked={!!results} onChange={(v) => setAnswers((a) => ({ ...a, [i]: v }))} />
            {results && <Review item={it} value={answers[i]} ok={results[i].ok} />}
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap items-center gap-3">
        {!results ? (
          <>
            <button type="button" className="btn btn-run" onClick={submit} disabled={answered === 0}>
              {j.submit}
            </button>
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              {j.cancel}
            </button>
            <span className="t-small text-mist">
              {answered}/{items.length}
            </span>
          </>
        ) : (
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            {j.close}
          </button>
        )}
      </div>
      <p className="t-small text-mist">{j.noPoints}</p>
    </section>
  );
}

function Question({ item, value, locked, onChange }: { item: CheckItem; value: number | string | undefined; locked: boolean; onChange: (v: number | string) => void }) {
  const { lang } = useI18n();
  const j = UIJ[lang];
  const ex = item.ex;
  const order = useMemo(() => (ex.type === "fill" ? [] : shuffled(ex.options, `${ex.id}:options`)), [ex]);
  if (ex.type === "fill")
    return (
      <div className="flex flex-col gap-3">
        <CodeShow code={ex.code} />
        <input
          type="text"
          className="check-input t-data"
          value={typeof value === "string" ? value : ""}
          placeholder={j.answerPlaceholder}
          aria-label={j.answerPlaceholder}
          disabled={locked}
          spellCheck={false}
          autoCapitalize="off"
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    );
  return (
    <div className="flex flex-col gap-3">
      {ex.code && <CodeShow code={ex.code} />}
      <div role="radiogroup" className="grid gap-2 sm:grid-cols-2">
        {order.map((i) => {
          const o = ex.options[i];
          const state = locked ? (o.correct ? "ok" : value === i ? "bad" : null) : null;
          return (
            <button key={i} type="button" role="radio" aria-checked={value === i} disabled={locked} onClick={() => onChange(i)} className={cn("option", value === i && "is-picked", state === "ok" && "is-ok", state === "bad" && "is-bad")}>
              <span className="option-dot" aria-hidden />
              <span className="min-w-0 text-left">
                <OptionText text={o.text} />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Review({ item, value, ok }: { item: CheckItem; value: number | string | undefined; ok: boolean }) {
  const { lang } = useI18n();
  const j = UIJ[lang];
  const ex = item.ex;
  const why = ex.type !== "fill" && typeof value === "number" && !ok ? ex.options[value]?.why?.[lang] : undefined;
  return (
    <div className="check-review t-body flex flex-col gap-2" role="status">
      <span className={cn("inline-flex items-center gap-1.5 font-semibold", ok ? "text-[#5EE6C1]" : "text-[#FFB23F]")}>
        {ok ? <Check size={15} strokeWidth={3} /> : <X size={15} strokeWidth={3} />} {ok ? j.correct : j.wrong}
      </span>
      {!ok && ex.type === "fill" && (
        <span className="t-small text-mist">
          {j.yourAnswer}: <code className="inline-code">{typeof value === "string" && value ? value : j.noAnswer}</code> · {j.correctAnswer}: <code className="inline-code">{ex.answers[0]}</code>
        </span>
      )}
      {why && <Rich text={why} />}
      <Rich text={ex.explain[lang]} />
    </div>
  );
}

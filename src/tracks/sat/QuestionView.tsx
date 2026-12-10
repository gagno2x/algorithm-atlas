import { Check, Flag, X, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import type { Lang } from "../../i18n/strings";
import { useMediaQuery, useReducedMotion } from "../../motion/hooks";
import { DUR, EASE } from "../../motion/tokens";
import { navigate } from "../../router";
import { Button, StampTick } from "../../ui/Button";
import { cn } from "../../ui/cn";
import { LETTERS, gridAnswerText, isCorrect, isValidGrid, parseGrid } from "./answer";
import { SKILL_NAMES } from "./bank";
import { Figure } from "./Figure";
import type { SatText } from "./text";
import { ChoiceText, MathOnly, Tex } from "./Tex";
import type { Question } from "./types";

export interface QuestionViewProps {
  q: Question;
  lang: Lang;
  T: SatText;
  /** Start in the checked state (review mode). `given` is the answer to show as the student's, if any. */
  revealed?: { given?: string };
  onCheck?: (given: string, ok: boolean) => void;
  onContinue?: () => void;
  continueLabel?: string;
  /** Extra buttons placed next to the primary action once the question is checked */
  extra?: ReactNode;
  flagged: boolean;
  onFlag: () => void;
  /** Listen for A–D / 1–4 / Enter */
  keys?: boolean;
  header?: ReactNode;
}

/** One question on a focused layout: the stem in a Note, the figure on the right on desktop. */
export function QuestionView({
  q,
  lang,
  T,
  revealed,
  onCheck,
  onContinue,
  continueLabel,
  extra,
  flagged,
  onFlag,
  keys = true,
  header,
}: QuestionViewProps) {
  const reduced = useReducedMotion();
  const wide = useMediaQuery("(min-width: 1024px)");
  const initialGiven = revealed?.given ?? "";
  const [selected, setSelected] = useState<number | null>(() => {
    if (q.type !== "mc" || !revealed) return null;
    const i = LETTERS.indexOf(initialGiven as (typeof LETTERS)[number]);
    return i >= 0 ? i : null;
  });
  const [grid, setGrid] = useState(q.type === "grid" ? initialGiven : "");
  const [touched, setTouched] = useState(false);
  const [checked, setChecked] = useState(!!revealed);
  const primary = useRef<HTMLButtonElement>(null);
  const ids = useId();

  const given = q.type === "mc" ? (selected === null ? "" : LETTERS[selected]) : grid.trim();
  const ready = q.type === "mc" ? selected !== null : isValidGrid(grid);
  const hasGiven = given !== "";
  const ok = hasGiven && isCorrect(q, given);
  const correctText = q.type === "mc" ? LETTERS[q.answer] : gridAnswerText(q.answer);

  const check = () => {
    if (checked || !ready) return;
    setChecked(true);
    onCheck?.(given, isCorrect(q, given));
    // Keep focus on the primary button, which now reads "Next".
    requestAnimationFrame(() => primary.current?.focus());
  };

  // Latest handlers for the key listener without re-subscribing every render.
  const live = useRef({ check, onContinue, checked, setSelected, q });
  live.current = { check, onContinue, checked, setSelected, q };

  useEffect(() => {
    if (!keys) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      const s = live.current;
      if (e.key === "Enter") {
        // A focused button handles Enter itself.
        if (t && t.tagName === "BUTTON") return;
        e.preventDefault();
        if (s.checked) s.onContinue?.();
        else s.check();
        return;
      }
      if (s.checked || s.q.type !== "mc") return;
      const k = e.key.toLowerCase();
      const i = "abcd".indexOf(k) >= 0 ? "abcd".indexOf(k) : "1234".indexOf(k);
      if (i >= 0 && k.length === 1) {
        e.preventDefault();
        s.setSelected(i);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [keys]);

  const figure = q.figure ? (
    <div className="glass-stack glass-sheen p-4 sm:p-5">
      <div className="t-small text-mist mb-2">{T.q.figure}</div>
      <Figure fig={q.figure} lang={lang} label={T.q.figureKinds[q.figure.kind]} />
    </div>
  ) : null;

  const gridInvalid = q.type === "grid" && touched && grid.trim() !== "" && !isValidGrid(grid);
  const parsed = q.type === "grid" ? parseGrid(grid) : null;
  const fraction = /^\s*-?\d+\/\d+\s*$/.test(grid) && parsed !== null;

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
      <div className={cn("flex min-w-0 flex-col gap-5", figure && wide ? "lg:col-span-7" : "lg:col-span-8")}>
        {header}
        <div className="t-small text-mist flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-[var(--accent)]">{T.domains[q.domain]}</span>
          <span aria-hidden className="bg-mist/50 h-1 w-1 rounded-full" />
          <span>{SKILL_NAMES[q.skill][lang]}</span>
          <span aria-hidden className="bg-mist/50 h-1 w-1 rounded-full" />
          <span
            className="inline-flex items-center gap-1.5"
            aria-label={T.q.difficulty(q.difficulty)}
            role="img"
          >
            {[1, 2, 3].map((d) => (
              <span
                key={d}
                className={cn(
                  "h-1.5 w-4 rounded-full",
                  d <= q.difficulty ? "bg-[var(--accent)]" : "bg-glacier/15",
                )}
              />
            ))}
          </span>
        </div>

        <div className="glass-note glass-sheen px-5 py-5 sm:px-7 sm:py-6">
          <p className="t-body-l measure text-glacier m-0">
            <Tex src={q.stem[lang]} />
          </p>
        </div>

        {figure && !wide && figure}

        {q.type === "mc" ? (
          <div role="group" aria-label={T.q.choices} className="flex flex-col gap-2.5">
            {q.choices.map((c, i) => {
              const state = !checked
                ? selected === i
                  ? "selected"
                  : "idle"
                : i === q.answer
                  ? "correct"
                  : selected === i
                    ? "incorrect"
                    : "dim";
              return (
                <button
                  key={i}
                  type="button"
                  className="sat-choice"
                  data-state={state}
                  data-choice={LETTERS[i]}
                  aria-pressed={selected === i}
                  disabled={checked}
                  onClick={() => setSelected(i)}
                >
                  <span className="sat-letter" aria-hidden>
                    {state === "correct" ? (
                      <Check size={20} strokeWidth={2.25} />
                    ) : state === "incorrect" ? (
                      <X size={20} strokeWidth={2.25} />
                    ) : (
                      LETTERS[i]
                    )}
                  </span>
                  <span className="sr-only">{LETTERS[i]}.</span>
                  <span className="min-w-0 flex-1 py-1 text-[1.02rem] leading-snug">
                    <ChoiceText choice={c} lang={lang} />
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <label htmlFor={`${ids}-grid`} className="t-small text-mist">
              {T.q.gridLabel}
            </label>
            <div className="flex flex-wrap items-center gap-4">
              <input
                id={`${ids}-grid`}
                className="sat-grid"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                spellCheck={false}
                maxLength={8}
                value={grid}
                disabled={checked}
                data-state={checked ? (ok ? "correct" : "incorrect") : undefined}
                aria-invalid={gridInvalid || undefined}
                aria-describedby={`${ids}-hint`}
                onChange={(e) => {
                  setGrid(e.target.value.replace(/[^0-9.,/\-− ]/g, ""));
                  setTouched(true);
                }}
                onBlur={() => setTouched(true)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    setTouched(true);
                    if (checked) onContinue?.();
                    else check();
                  }
                }}
              />
              {fraction && !checked && parsed !== null && (
                <span className="t-body-l text-mist" aria-hidden>
                  <MathOnly
                    src={`${grid.trim().startsWith("-") ? "-" : ""}\\frac{${grid.replace(/[^0-9/]/g, "").split("/")[0]}}{${grid.replace(/[^0-9/]/g, "").split("/")[1]}} = ${gridAnswerText(parsed)}`}
                  />
                </span>
              )}
            </div>
            <p id={`${ids}-hint`} className={cn("t-small m-0", gridInvalid ? "text-pom" : "text-mist")}>
              {gridInvalid ? T.q.gridInvalid : T.q.gridHint}
            </p>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          {!checked ? (
            <Button ref={primary} variant="stamp" onClick={check} disabled={!ready}>
              <StampTick />
              {T.q.check}
            </Button>
          ) : onContinue ? (
            <Button ref={primary} variant="stamp" onClick={onContinue}>
              {continueLabel ?? T.q.next}
            </Button>
          ) : null}
          {checked && extra}
          <Button variant="toggle" aria-pressed={flagged} onClick={onFlag}>
            <Flag size={18} strokeWidth={1.75} aria-hidden fill={flagged ? "currentColor" : "none"} />
            {flagged ? T.q.unflag : T.q.flag}
          </Button>
        </div>

        <div aria-live="polite" role="status" className="min-h-[1.5rem]">
          {checked && hasGiven && (
            <motion.p
              key="verdict"
              initial={{ opacity: 0, y: reduced ? 0 : 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DUR.base, ease: EASE.out }}
              className="t-body-l m-0 flex flex-wrap items-baseline gap-x-2 font-semibold"
            >
              <span className={ok ? "text-[var(--accent)]" : "text-pom"}>
                {ok ? T.q.correct : T.q.incorrect}
              </span>
              {!ok && <span className="text-glacier"> {T.q.answerIs(correctText)}</span>}
            </motion.p>
          )}
          {checked && !hasGiven && (
            <p className="t-body-l text-glacier m-0 font-semibold">{T.q.answerIs(correctText)}</p>
          )}
        </div>

        {checked && <Solution q={q} lang={lang} T={T} reduced={reduced} />}
        {!checked && q.type === "mc" && (
          <p className="t-small text-mist/80 m-0 hidden md:block">{T.q.keys}</p>
        )}
      </div>

      {figure && wide && (
        <div className="lg:col-span-5">
          <div className="sticky top-[96px]">{figure}</div>
        </div>
      )}
    </div>
  );
}

/** The worked solution, revealed step by step. */
function Solution({ q, lang, T, reduced }: { q: Question; lang: Lang; T: SatText; reduced: boolean }) {
  const stagger = reduced ? 0 : 0.16;
  return (
    <motion.section
      aria-label={T.q.solution}
      className="glass-stack glass-sheen p-5 sm:p-7"
      initial={{ opacity: 0, y: reduced ? 0 : 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? DUR.quick : DUR.slow, ease: EASE.out }}
    >
      <h2 className="t-small m-0 mb-4 text-[var(--accent)]">{T.q.solution}</h2>
      <motion.ol
        className="m-0 flex list-none flex-col gap-4 p-0"
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: stagger, delayChildren: reduced ? 0 : 0.15 } },
        }}
      >
        {q.steps.map((s, i) => (
          <motion.li
            key={i}
            className="flex gap-4"
            variants={{
              hidden: { opacity: 0, x: reduced ? 0 : -10 },
              show: {
                opacity: 1,
                x: 0,
                transition: { duration: reduced ? DUR.quick : DUR.base, ease: EASE.out },
              },
            }}
          >
            <span className="t-data mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-full border border-[color-mix(in_oklab,var(--accent)_60%,transparent)] text-[0.85rem] text-[var(--accent)]">
              {i + 1}
            </span>
            <span className="measure text-glacier min-w-0 flex-1">
              <Tex src={s[lang]} />
            </span>
          </motion.li>
        ))}
      </motion.ol>
      {q.fast && (
        <motion.div
          className="mt-6 rounded-[16px_16px_16px_6px] border border-[var(--accent)]/30 bg-[var(--accent)]/[0.06] px-4 py-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: DUR.base, delay: reduced ? 0 : 0.15 + q.steps.length * stagger }}
        >
          <div className="t-small mb-1 flex items-center gap-2 text-[var(--accent)]">
            <Zap size={16} strokeWidth={1.75} aria-hidden />
            {T.q.fast}
          </div>
          <div className="measure text-glacier">
            <Tex src={q.fast[lang]} />
          </div>
        </motion.div>
      )}
      {q.link && (
        <div className="mt-4">
          <Button
            variant="ghost"
            className="h-auto min-h-[44px] text-left whitespace-normal"
            onClick={() => navigate("algorithms", q.link!.chapter)}
          >
            {q.link.text[lang]}
          </Button>
        </div>
      )}
    </motion.section>
  );
}

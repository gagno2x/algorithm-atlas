import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useI18n } from "../../i18n/I18n";
import { DUR, EASE } from "../../motion/tokens";
import { StepBar } from "../../ui/StepBar";
import { useStepper } from "../../ui/useStepper";
import { cn } from "../../ui/cn";
import { Rich } from "../Rich";
import { ROLE_COLOR, ROLE_LABEL, type Frame, type Role, type VarRow } from "./core";

/**
 * Generic step player: the frame picture, the caption for this step, the code with the running line lit,
 * and the shared step bar (play, pause, previous, next, restart, speed, counter).
 */
export function Player<S>({
  frames,
  render,
  code,
  roles,
  input,
  aside,
  baseMs = 750,
  label,
  autoPlay = false,
  vars,
}: {
  frames: Frame<S>[];
  render: (state: S, index: number) => ReactNode;
  code?: string;
  roles?: Role[];
  input?: ReactNode;
  aside?: (state: S) => ReactNode;
  baseMs?: number;
  label: string;
  /** Data-structure operations play their steps straight away. */
  autoPlay?: boolean;
  /** Variables for the state panel when frames do not carry their own `vars`. */
  vars?: (state: S) => VarRow[];
}) {
  const { lang } = useI18n();
  const s = useStepper(Math.max(0, frames.length - 1), baseMs);
  const { reset, play } = s;
  // New input means a new run: start from the first frame (and play it, for operations).
  useEffect(() => {
    reset();
    if (autoPlay && frames.length > 1) play();
  }, [frames]); // eslint-disable-line react-hooks/exhaustive-deps
  void reset;
  void play;
  const i = Math.min(s.index, frames.length - 1);
  const frame = frames[i];
  const lines = code?.split("\n");
  const rowsOf = (f?: Frame<S>) => (f ? (f.vars ?? vars?.(f.state) ?? []) : []);
  const rows = rowsOf(frame);
  const prevRows = i > 0 ? rowsOf(frames[i - 1]) : [];
  // Only visualizations that expose variables get the panel; plain demos stay as they were.
  const panel = rows.length > 0 || frames.some((f) => rowsOf(f).length > 0);

  return (
    <figure className="viz glass-stack flex flex-col gap-5 rounded-[26px] p-4 sm:p-6" aria-label={label}>
      {input && <div className="flex flex-wrap items-end gap-3">{input}</div>}

      <div className={cn("grid gap-5", (lines || aside || panel) && "xl:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]")}>
        <div className="viz-stage relative min-h-[220px] overflow-x-auto rounded-[18px] p-3 sm:p-4">{frame && render(frame.state, i)}</div>
        {(lines || aside || panel) && (
          <div className="flex min-w-0 flex-col gap-4">
            {panel && <StatePanel rows={rows} prev={prevRows} next={frames[i + 1]?.say[lang]} step={i + 1} total={frames.length} />}
            {aside && frame && aside(frame.state)}
            {lines && (
              <pre className="code-font viz-code overflow-x-auto rounded-[14px] py-3 text-[0.8rem] leading-[1.65]" aria-label="code">
                {lines.map((ln, k) => (
                  <div key={k} className={cn("relative px-4 whitespace-pre", frame?.line === k + 1 && "viz-line-on")}>
                    <span aria-hidden className="mr-3 inline-block w-5 text-right text-mist/50 select-none">
                      {k + 1}
                    </span>
                    {ln || " "}
                  </div>
                ))}
              </pre>
            )}
          </div>
        )}
      </div>

      <figcaption className="min-h-[3.2rem] rounded-[14px] border border-glacier/10 bg-ink/40 px-4 py-3" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={i}
            className="t-body text-glacier"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: DUR.quick, ease: EASE.out }}
          >
            {frame ? <Rich text={frame.say[lang]} /> : null}
          </motion.p>
        </AnimatePresence>
      </figcaption>

      <StepBar s={s} />

      {roles && roles.length > 0 && (
        <ul className="flex flex-wrap gap-x-4 gap-y-1.5" aria-label="legend">
          {roles.map((r) => (
            <li key={r} className="t-small flex items-center gap-2 text-mist">
              <span aria-hidden className="size-2.5 rounded-full" style={{ background: ROLE_COLOR[r] }} />
              {ROLE_LABEL[r][lang]}
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
}

const PANEL = {
  en: { title: "Internal state", step: "Step", of: "of", next: "Next", end: "Finished: this was the last step.", none: "No variables yet." },
  ru: { title: "Внутреннее состояние", step: "Шаг", of: "из", next: "Дальше", end: "Готово: это был последний шаг.", none: "Переменных пока нет." },
  ka: { title: "შიდა მდგომარეობა", step: "ნაბიჯი", of: "/", next: "შემდეგ", end: "დასრულდა: ეს ბოლო ნაბიჯი იყო.", none: "ცვლადები ჯერ არ არის." },
};

/**
 * What the algorithm holds right now: its variables (a changed value is lit), the step number,
 * and the next action, read from the next frame so it is never invented.
 */
function StatePanel({ rows, prev, next, step, total }: { rows: VarRow[]; prev: VarRow[]; next?: string; step: number; total: number }) {
  const { lang } = useI18n();
  const t = PANEL[lang];
  const before = new Map(prev);
  return (
    <section className="viz-state rounded-[16px] border border-glacier/10 bg-ink/45 p-3.5 shadow-[inset_0_1px_0_rgb(238_243_255/0.05)]" aria-label={t.title}>
      <div className="mb-2.5 flex items-baseline justify-between gap-3">
        <p className="t-small font-semibold text-glacier/90">{t.title}</p>
        <p className="t-small code-font text-mist">
          {t.step} {step} {t.of} {total}
        </p>
      </div>
      {rows.length > 0 ? (
        <dl className="grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-1.5">
          {rows.map(([k, v]) => {
            const changed = before.has(k) ? before.get(k) !== v : prev.length > 0;
            return (
              <div
                key={k}
                className={cn("min-w-0 rounded-[10px] border px-2.5 py-1.5 transition-colors duration-300", changed ? "border-[#FFD27A]/55 bg-[#FFD27A]/[0.09]" : "border-glacier/[0.08] bg-glacier/[0.025]")}
              >
                <dt className="code-font truncate text-[0.72rem] text-mist">{k}</dt>
                <dd className={cn("code-font truncate text-[0.95rem]", changed ? "text-[#FFE3A8]" : "text-glacier")} title={v}>
                  {v}
                </dd>
              </div>
            );
          })}
        </dl>
      ) : (
        <p className="t-small text-mist/70">{t.none}</p>
      )}
      <p className="t-small mt-2.5 border-t border-glacier/[0.08] pt-2.5 text-mist">
        {next ? (
          <>
            <span className="font-semibold text-glacier/80">{t.next}: </span>
            <Rich text={next} />
          </>
        ) : (
          t.end
        )}
      </p>
    </section>
  );
}

/** A labelled text field for a viz input (array, target, source node...). */
export function VizField({
  label,
  value,
  onChange,
  width = "14rem",
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  width?: string;
  hint?: string;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="t-small text-mist">{label}</span>
      <input
        className="viz-input code-font"
        style={{ width }}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        spellCheck={false}
        aria-describedby={undefined}
        title={hint}
      />
    </label>
  );
}

/** A compact select for presets (graph shapes, source nodes). */
export function VizSelect<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="t-small text-mist">{label}</span>
      <select className="viz-input" value={value} onChange={(e) => onChange(e.target.value as T)}>
        {options.map((o) => (
          <option key={o.id} value={o.id}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

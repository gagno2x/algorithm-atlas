import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useI18n } from "../../i18n/I18n";
import { DUR, EASE } from "../../motion/tokens";
import { StepBar } from "../../ui/StepBar";
import { useStepper } from "../../ui/useStepper";
import { cn } from "../../ui/cn";
import { Rich } from "../Rich";
import { ROLE_COLOR, ROLE_LABEL, type Frame, type Role } from "./core";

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

  return (
    <figure className="viz glass-stack flex flex-col gap-5 rounded-[26px] p-4 sm:p-6" aria-label={label}>
      {input && <div className="flex flex-wrap items-end gap-3">{input}</div>}

      <div className={cn("grid gap-5", (lines || aside) && "xl:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]")}>
        <div className="viz-stage relative min-h-[220px] overflow-x-auto rounded-[18px] p-3 sm:p-4">{frame && render(frame.state, i)}</div>
        {(lines || aside) && (
          <div className="flex min-w-0 flex-col gap-4">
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

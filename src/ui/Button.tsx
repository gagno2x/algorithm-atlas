import { forwardRef, type ButtonHTMLAttributes, type PointerEvent, type ReactNode } from "react";
import { cn } from "./cn";

/**
 * One family, a different shape for each job (DESIGN.md §9, "Buttons by role").
 *
 * seed    primary action of a view; takes the view's accent (chapter, Python mint, SAT gold)
 * lens    the single hero call to action: a glass ring with a focusing lens
 * run     Python "Run tests": seed body with a play well and the keyboard shortcut
 * stamp   SAT "Check answer": squared gold stamp; a tick draws in; hollow until an answer is chosen
 * versus  "Compare with the algorithm": two marks (yours, the algorithm's) that meet on hover
 * bead    glass secondary
 * shuffle "New scenario": compact glass pill whose icon turns
 * erase   "Clear", "Reset", "Restart": quiet text with an icon that winds back
 * toggle  on/off (flag): fills with the accent when pressed
 * hint    "Show a hint": the bulb lights up
 * warn    a deliberate step past a warning ("Show it anyway")
 * danger  two-tap destructive action; data-armed marks the second tap
 * code    reveals code or a solution: a tab that joins the panel it opens
 * ghost   underlined text link
 * icon    round icon button (step bar, copy)
 */
type Variant =
  | "seed"
  | "lens"
  | "run"
  | "stamp"
  | "versus"
  | "bead"
  | "shuffle"
  | "erase"
  | "toggle"
  | "hint"
  | "warn"
  | "danger"
  | "code"
  | "ghost"
  | "icon";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
  active?: boolean;
  /** For "danger": the first tap arms it, the second one acts. */
  armed?: boolean;
}

const LIT_BY_POINTER: Variant[] = ["seed", "run", "stamp", "lens"];

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "bead", loading, active, armed, className, onPointerMove, disabled, children, ...rest },
  ref,
) {
  const move = (e: PointerEvent<HTMLButtonElement>) => {
    if (LIT_BY_POINTER.includes(variant)) {
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    }
    onPointerMove?.(e);
  };
  return (
    <button
      ref={ref}
      type="button"
      className={cn("btn", `btn-${variant}`, className)}
      aria-busy={loading || undefined}
      data-active={active || undefined}
      data-armed={armed || undefined}
      disabled={disabled || loading}
      onPointerMove={move}
      {...rest}
    >
      {children}
    </button>
  );
});

/** The lens the hero button focuses on hover. */
export function LensEye() {
  return (
    <span className="lens-eye" aria-hidden>
      <span className="lens-core" />
    </span>
  );
}

/** Play well for the run button; becomes a spinning ring while the code runs. */
export function RunWell({ children }: { children: ReactNode }) {
  return (
    <span className="run-well" aria-hidden>
      {children}
    </span>
  );
}

/** Keyboard hint chip inside a button. */
export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="btn-kbd" aria-hidden>
      {children}
    </kbd>
  );
}

/** Tick that draws itself in on the stamp button. */
export function StampTick() {
  return (
    <svg className="stamp-tick" width="20" height="20" viewBox="0 0 20 20" aria-hidden>
      <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** "You" (dashed ring) and "the algorithm" (solid dot) slide together on hover. */
export function VersusMark() {
  return (
    <svg className="vs-mark" width="30" height="18" viewBox="0 0 30 18" aria-hidden>
      <circle className="vs-you" cx="9" cy="9" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 2.4" />
      <circle className="vs-algo" cx="21" cy="9" r="6.5" fill="var(--accent)" />
    </svg>
  );
}

/** Previous / next as one glass pill split in two. */
export function PairNav({
  prevLabel,
  nextLabel,
  onPrev,
  onNext,
  label,
}: {
  prevLabel: string;
  nextLabel: string;
  onPrev?: () => void;
  onNext?: () => void;
  label: string;
}) {
  return (
    <div className="pair-nav" role="group" aria-label={label}>
      <button type="button" className="pair-btn" disabled={!onPrev} onClick={onPrev}>
        {prevLabel}
      </button>
      <span className="pair-sep" aria-hidden />
      <button type="button" className="pair-btn" disabled={!onNext} onClick={onNext}>
        {nextLabel}
      </button>
    </div>
  );
}

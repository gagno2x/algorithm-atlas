import { Fragment } from "react";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { DUR, EASE } from "../../motion/tokens";
import { cn } from "../../ui/cn";
import type { ProblemStatus } from "./progress";
import type { Difficulty } from "./types";

/** Three dots, filled up to the level. */
export function DifficultyDots({ level, label }: { level: Difficulty; label?: string }) {
  return (
    <span role={label ? "img" : undefined} aria-label={label || undefined} aria-hidden={!label || undefined} className="inline-flex items-center gap-1.5">
      {[1, 2, 3].map((i) => (
        <span
          key={i}
          aria-hidden
          className={cn("h-1.5 w-1.5 rounded-full", i <= level ? "bg-[var(--accent)]" : "bg-glacier/15")}
        />
      ))}
    </span>
  );
}

/** Solved: filled accent disc with a check. Attempted: half ring. New: hollow ring. */
export function StatusMark({ status, label }: { status: ProblemStatus; label: string }) {
  return (
    <span role="img" aria-label={label} title={label} className="relative inline-grid h-6 w-6 place-items-center">
      {status === "solved" ? (
        <span className="grid h-6 w-6 place-items-center rounded-full bg-[var(--accent)] text-ink">
          <Check size={14} strokeWidth={2.5} aria-hidden />
        </span>
      ) : (
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
          <circle cx="12" cy="12" r="9" fill="none" stroke="rgb(238 243 255 / .22)" strokeWidth="1.5" />
          {status === "attempted" && (
            <path d="M12 3 a9 9 0 0 1 0 18" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
          )}
        </svg>
      )}
    </span>
  );
}

/** Renders statement text: paragraphs split on blank lines, `code` in backticks. */
export function Rich({ text, className }: { text: string; className?: string }) {
  return (
    <>
      {text.split(/\n\n+/).map((para, i) => (
        <p key={i} className={className}>
          <Inline text={para} />
        </p>
      ))}
    </>
  );
}

export function Inline({ text }: { text: string }) {
  return text.split(/(`[^`]+`)/g).map((part, i) =>
    part.startsWith("`") && part.endsWith("`") && part.length > 1 ? (
      <code key={i}>{part.slice(1, -1)}</code>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/** Solved / total as a ring. The arc draws in with pathLength. */
export function ProgressRing({ solved, total, label, reduced }: { solved: number; total: number; label: string; reduced: boolean }) {
  const frac = total ? solved / total : 0;
  return (
    <div className="relative grid h-[132px] w-[132px] shrink-0 place-items-center" role="img" aria-label={label}>
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
        <circle cx="60" cy="60" r="52" fill="none" stroke="rgb(238 243 255 / .1)" strokeWidth="5" />
        <motion.circle
          cx="60"
          cy="60"
          r="52"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="5"
          strokeLinecap="round"
          initial={reduced ? false : { pathLength: 0 }}
          animate={{ pathLength: Math.max(frac, 0.0001), opacity: frac > 0 ? 1 : 0 }}
          transition={{ duration: reduced ? 0 : DUR.cinematic, ease: EASE.out }}
        />
      </svg>
      <div className="flex flex-col items-center" aria-hidden>
        <span className="t-data text-[1.65rem] leading-none text-glacier">
          {solved}
          <span className="text-mist">/{total}</span>
        </span>
      </div>
    </div>
  );
}

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { DUR, EASE } from "../motion/tokens";
import { cn } from "./cn";

export interface ResultRow {
  label: string;
  value: ReactNode;
  /** 0..1 bar fill, optional */
  bar?: number;
  kind: "yours" | "optimal" | "baseline";
}

/**
 * T5 Stack: layered result sheets. "Optimal" sits on the front sheet; yours / baseline on the back.
 * When `matched` is true the sheets slide together.
 */
export function ResultStack({ rows, title, matched, className }: { rows: ResultRow[]; title?: ReactNode; matched?: boolean; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <motion.div
        aria-hidden
        className="glass-stack absolute inset-0"
        initial={false}
        animate={{ x: matched ? 0 : 10, y: matched ? 0 : 10, opacity: matched ? 0 : 0.5 }}
        transition={{ duration: DUR.slow, ease: EASE.out }}
      />
      <div className="glass-stack glass-sheen relative flex flex-col gap-3.5 p-5">
        {title && <div className="t-small text-mist">{title}</div>}
        {rows.map((r) => (
          <div key={r.label} className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-4">
              <span className={cn("t-small", r.kind === "optimal" ? "text-glacier" : "text-mist")}>{r.label}</span>
              <span className={cn("t-data text-lg", r.kind === "optimal" ? "text-[var(--accent)]" : "text-glacier")}>
                {r.value}
              </span>
            </div>
            {r.bar !== undefined && (
              <div className="h-1.5 overflow-hidden rounded-full bg-glacier/10">
                <motion.div
                  className={cn(
                    "h-full rounded-full",
                    r.kind === "optimal" ? "bg-[var(--accent)]" : r.kind === "yours" ? "bg-glacier/80" : "bg-mist/50",
                  )}
                  initial={false}
                  animate={{ width: `${Math.max(0, Math.min(1, r.bar)) * 100}%` }}
                  transition={{ duration: DUR.slow, ease: EASE.out }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/** T3 Note: a floating callout. */
export function Note({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("glass-note glass-sheen px-4 py-3", className)}>{children}</div>;
}

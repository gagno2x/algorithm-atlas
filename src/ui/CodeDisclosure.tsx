import type { ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Code2 } from "lucide-react";
import { DUR, EASE } from "../motion/tokens";

/** Disclosure wrapper: "Show the Python code". */
export function CodeDisclosure({ open, onToggle, showLabel, hideLabel, children }: { open: boolean; onToggle: () => void; showLabel: string; hideLabel: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <button type="button" className="btn btn-code self-start" aria-expanded={open} onClick={onToggle}>
        <Code2 size={18} strokeWidth={1.75} aria-hidden className="code-glyph" />
        {open ? hideLabel : showLabel}
        <ChevronDown size={16} aria-hidden className="code-chev" />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: DUR.slow, ease: EASE.out }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

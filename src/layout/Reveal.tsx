import { motion } from "motion/react";
import type { ElementType, ReactNode } from "react";
import { DUR, EASE } from "../motion/tokens";

/** Heading entrance: text rises through a mask (DESIGN.md §8). One per heading, triggered once in view. */
export function RevealHeading({
  as: Tag = "h2",
  className,
  children,
  delay = 0,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  delay?: number;
}) {
  return (
    <Tag className={className}>
      {/* The observer watches the mask, not the text: the text starts clipped, and a clipped element never "intersects". */}
      <motion.span className="line-mask" initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -8% 0px" }}>
        <motion.span
          variants={{ hidden: { y: "105%" }, show: { y: "0%" } }}
          transition={{ duration: DUR.slow * 1.6, ease: EASE.out, delay }}
        >
          {children}
        </motion.span>
      </motion.span>
    </Tag>
  );
}

/** Note entrance: slides 12px from its anchored (bottom-left) corner. */
export function RevealNote({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x: -12, y: 12 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: DUR.slow, ease: EASE.out }}
    >
      {children}
    </motion.div>
  );
}

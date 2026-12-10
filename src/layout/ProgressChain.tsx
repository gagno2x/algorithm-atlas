import { motion } from "motion/react";
import { useI18n } from "../i18n/I18n";
import { CHAPTERS, chapterDomId } from "../chapters/registry";
import { scrollToId } from "../motion/SmoothScroll";
import { DUR, EASE } from "../motion/tokens";
import { Tooltip } from "../ui/Tooltip";

/** The "chain" on the right edge: six nodes on a line that fills with each chapter's accent. */
export function ProgressChain({ current, visited }: { current: number; visited: Set<number> }) {
  const { t } = useI18n();
  const fill = current < 0 ? 0 : current / (CHAPTERS.length - 1);
  return (
    <nav
      aria-label={t.chapters}
      className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-center lg:flex"
    >
      <div className="absolute top-2 bottom-2 left-1/2 w-px -translate-x-1/2 bg-mist/25" aria-hidden />
      <motion.div
        aria-hidden
        className="absolute top-2 left-1/2 w-px origin-top -translate-x-1/2"
        style={{
          height: "calc(100% - 16px)",
          background: `linear-gradient(${CHAPTERS.map((c) => c.accent).join(",")})`,
        }}
        initial={false}
        animate={{ scaleY: fill }}
        transition={{ duration: DUR.slow, ease: EASE.out }}
      />
      <ol className="relative flex flex-col gap-7">
        {CHAPTERS.map((c, i) => {
          const isCurrent = current === i;
          const seen = visited.has(i);
          return (
            <li key={c.id}>
              <Tooltip side="left" content={t.ch[c.id].title}>
                <a
                  href={`#${chapterDomId(c.id)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(chapterDomId(c.id));
                  }}
                  aria-label={t.ch[c.id].title}
                  aria-current={isCurrent ? "true" : undefined}
                  className="grid size-6 place-items-center rounded-full"
                >
                  <motion.span
                    className="block rounded-full border"
                    initial={false}
                    animate={{
                      width: isCurrent ? 14 : 10,
                      height: isCurrent ? 14 : 10,
                      backgroundColor: seen ? c.accent : "rgba(15,23,48,1)",
                      borderColor: seen || isCurrent ? c.accent : "rgba(167,179,209,.5)",
                      boxShadow: isCurrent ? `0 0 16px ${c.accent}` : "0 0 0 transparent",
                    }}
                    transition={{ duration: DUR.base, ease: EASE.out }}
                  />
                </a>
              </Tooltip>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

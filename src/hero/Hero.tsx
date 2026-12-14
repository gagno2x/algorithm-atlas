import { lazy, Suspense, useState, type CSSProperties } from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useI18n } from "../i18n/I18n";
import { useReducedMotion } from "../motion/hooks";
import { DUR, EASE } from "../motion/tokens";
import { scrollToId } from "../motion/SmoothScroll";
import { SITE } from "../i18n/site";
import { href, openLearnAt } from "../router";
import { Button } from "../ui/Button";
import { AREAS } from "../learn/content/areas";
import type { AreaId } from "../learn/types";
import { HERO_TEXT } from "./text";
import { TrackCards } from "./TrackCards";

// The graph pulls in every lesson's metadata, so it loads after the first paint.
const KnowledgeGraph = lazy(() => import("./KnowledgeGraph"));

/**
 * Hero: the copy on the left, the knowledge graph on the right (every lesson as a note, every
 * prerequisite as a link), and the three tracks as cards underneath.
 */
export function Hero() {
  const { lang } = useI18n();
  const s = SITE[lang];
  const h = HERO_TEXT[lang];
  const reduced = useReducedMotion();
  const [focus, setFocus] = useState<AreaId | null>(null);

  return (
    <section id="top" className="atlas-hero relative isolate overflow-hidden">
      <div className="atlas-bg" aria-hidden />

      <div className="relative mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-x-10 gap-y-8 px-[var(--page-x)] pt-[112px] md:pt-[104px] lg:grid-cols-12">
        <div className="relative z-10 flex flex-col gap-6 lg:col-span-5">
          <h1 className="t-display atlas-title">
            <span className="line-mask">
              <motion.span
                initial={reduced ? false : { y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: DUR.slow * 2, ease: EASE.out, delay: 0.2 }}
              >
                {s.heroTitle}
              </motion.span>
            </span>
          </h1>
          <motion.p
            className="t-body-l measure max-w-[46ch] text-mist"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: DUR.base, delay: 0.5 }}
          >
            {s.heroSub}
          </motion.p>
          <motion.div
            className="flex flex-wrap items-center gap-x-3 gap-y-3"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DUR.base, ease: EASE.out, delay: 0.65 }}
          >
            <Button variant="launch" onClick={() => scrollToId("tracks")}>
              {s.heroCta}
              <span className="launch-well" aria-hidden>
                <ArrowDown size={18} strokeWidth={2.4} />
              </span>
            </Button>
            <a href={href("paths")} className="btn btn-orbit">
              {h.pathsCta}
              <ArrowRight size={16} strokeWidth={2.2} />
            </a>
          </motion.div>

          {/* The fields as real links: keyboard and screen-reader users get the same ways in, and pointing at one lights it in the graph. */}
          <nav aria-label={h.branchesLabel} className="sr-only">
            <ul className="area-links">
              {AREAS.map((a) => (
                <li key={a.id}>
                  <a
                    href={href("learn")}
                    onClick={(e) => {
                      e.preventDefault();
                      openLearnAt(`area-${a.id}`);
                    }}
                    onFocus={() => setFocus(a.id)}
                    onBlur={() => setFocus(null)}
                    onPointerEnter={() => setFocus(a.id)}
                    onPointerLeave={() => setFocus(null)}
                    data-on={focus === a.id || undefined}
                    style={{ "--accent": a.accent } as CSSProperties}
                  >
                    <span aria-hidden />
                    {a.title[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          
        </div>

        <motion.div
          className="relative min-w-0 lg:col-span-7"
          role="img"
          aria-label={h.sceneLabel}
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DUR.slow, ease: EASE.out, delay: 0.3 }}
        >
          <Suspense fallback={<div className="kg kg-loading" />}>
            <KnowledgeGraph lang={lang} reduced={reduced} t={h.graph} focusArea={focus} />
          </Suspense>
        </motion.div>
      </div>

      <TrackCards />
    </section>
  );
}

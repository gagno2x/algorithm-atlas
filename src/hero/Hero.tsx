import { lazy, Suspense, useState } from "react";
import { motion } from "motion/react";
import { useI18n } from "../i18n/I18n";
import { canUseRichWebGL } from "../motion/hooks";
import { DUR, EASE } from "../motion/tokens";
import { scrollToId } from "../motion/SmoothScroll";
import { SITE } from "../i18n/site";
import { Button, LensEye } from "../ui/Button";

const HeroScene = lazy(() => import("./HeroScene"));
const HeroFallback = lazy(() => import("./HeroFallback"));

/**
 * Hero: T2 Lens panel with the copy on the left; the Solving Lens scene fills the right.
 * The page-load sequence (DESIGN.md §8) is the one orchestrated moment: headline at 1.5s, buttons at 1.9s.
 */
export function Hero() {
  const { lang } = useI18n();
  const s = SITE[lang];
  const [rich] = useState(canUseRichWebGL);

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0" aria-hidden={false}>
        <Suspense fallback={null}>{rich ? <HeroScene /> : <HeroFallback />}</Suspense>
      </div>

      <div className="pointer-events-none relative mx-auto flex min-h-[100svh] max-w-[1360px] items-end px-[var(--page-x)] pt-28 pb-16 md:items-center md:pb-24">
        <motion.div
          className="glass-lens glass-sheen pointer-events-auto flex max-w-[580px] flex-col gap-5 p-6 md:gap-7 md:p-10"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DUR.cinematic, ease: EASE.out, delay: 0.9 }}
        >
          <h1 className="t-display">
            <span className="line-mask">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: DUR.slow * 2, ease: EASE.out, delay: 1.5 }}
              >
                {s.heroTitle}
              </motion.span>
            </span>
          </h1>
          <motion.p
            className="t-body-l measure text-glacier/90 [text-shadow:0_1px_14px_rgb(15_23_48/.7)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: DUR.base, delay: 1.9 }}
          >
            {s.heroSub}
          </motion.p>
          <motion.div
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DUR.base, ease: EASE.out, delay: 2.0 }}
          >
            <Button variant="lens" onClick={() => scrollToId("tracks")}>
              <LensEye />
              {s.heroCta}
            </Button>
            <span className="t-small text-mist">{s.by}</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

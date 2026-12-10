import { lazy, Suspense, useState } from "react";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { useI18n } from "../i18n/I18n";
import { useReducedMotion } from "../motion/hooks";
import { DUR, EASE } from "../motion/tokens";
import { scrollToId } from "../motion/SmoothScroll";
import { SITE } from "../i18n/site";
import { Button } from "../ui/Button";
import { HERO_TEXT } from "./text";
import { TrackCards } from "./TrackCards";

const AtlasGlobe = lazy(() => import("./AtlasGlobe"));

function webgl2(): boolean {
  if (typeof window === "undefined") return false;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  if (mem !== undefined && mem < 2) return false;
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

/**
 * Hero: the copy on the left, the Atlas globe on the right, and the three tracks as
 * 3D cards directly underneath, so every way in is visible in the first screen.
 */
export function Hero() {
  const { lang } = useI18n();
  const s = SITE[lang];
  const reduced = useReducedMotion();
  const [gl] = useState(webgl2);
  const [compact] = useState(() => typeof window !== "undefined" && window.innerWidth < 1024);

  return (
    <section id="top" className="atlas-hero relative isolate overflow-hidden">
      <div className="atlas-bg" aria-hidden />

      <div className="relative mx-auto grid max-w-[1360px] items-center gap-x-8 px-[var(--page-x)] pt-[124px] md:pt-[104px] lg:grid-cols-12">
        <div className="relative z-10 order-2 flex flex-col gap-6 pb-4 lg:order-1 lg:col-span-6 lg:pb-0">
          <h1 className="t-display atlas-title">
            <span className="line-mask">
              <motion.span
                initial={reduced ? false : { y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: DUR.slow * 2, ease: EASE.out, delay: 0.25 }}
              >
                {s.heroTitle}
              </motion.span>
            </span>
          </h1>
          <motion.p
            className="t-body-l measure max-w-[52ch] text-glacier/85"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: DUR.base, delay: 0.6 }}
          >
            {s.heroSub}
          </motion.p>
          <motion.div
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DUR.base, ease: EASE.out, delay: 0.75 }}
          >
            <Button variant="launch" onClick={() => scrollToId("tracks")}>
              {s.heroCta}
              <span className="launch-well" aria-hidden>
                <ArrowDown size={20} strokeWidth={2.4} />
              </span>
            </Button>
            <span className="t-small text-mist">{s.by}</span>
          </motion.div>
        </div>

        <div className="relative order-1 -mx-[var(--page-x)] h-[min(78vw,360px)] lg:order-2 lg:col-span-6 lg:mx-0 lg:h-[clamp(440px,52vh,560px)]" role="img" aria-label={HERO_TEXT[lang].sceneLabel}>
          {gl ? (
            <Suspense fallback={<GlobeStill />}>
              <AtlasGlobe compact={compact} reduced={reduced} />
            </Suspense>
          ) : (
            <GlobeStill />
          )}
        </div>
      </div>

      <TrackCards />
    </section>
  );
}

/** Static globe for devices without WebGL 2, and while the 3D scene loads. */
function GlobeStill() {
  const merid = [0.2, 0.45, 0.7, 0.92];
  return (
    <svg viewBox="-200 -200 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="gs-body" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#3A2A72" />
          <stop offset="1" stopColor="#0B1128" />
        </radialGradient>
        <radialGradient id="gs-glow" r="50%">
          <stop offset="0.7" stopColor="#6A5CFF" stopOpacity="0.35" />
          <stop offset="1" stopColor="#6A5CFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle r="190" fill="url(#gs-glow)" />
      <circle r="132" fill="url(#gs-body)" stroke="#8F86FF" strokeOpacity="0.5" />
      {merid.map((k) => (
        <ellipse key={k} rx={132 * k} ry="132" fill="none" stroke="#A7B3D1" strokeOpacity="0.22" />
      ))}
      {[-88, -44, 0, 44, 88].map((y) => (
        <ellipse key={y} cy={y} rx={Math.sqrt(132 * 132 - y * y)} ry={Math.sqrt(132 * 132 - y * y) * 0.22} fill="none" stroke="#A7B3D1" strokeOpacity="0.22" />
      ))}
      <path d="M-80 40 Q -10 -150 90 -30" fill="none" stroke="#F24E6E" strokeWidth="3" strokeLinecap="round" />
      <path d="M-30 90 Q 60 -10 110 60" fill="none" stroke="#5EE6C1" strokeWidth="3" strokeLinecap="round" />
      <circle cx="-80" cy="40" r="6" fill="#EEF3FF" />
      <circle cx="90" cy="-30" r="6" fill="#EEF3FF" />
      <circle cx="110" cy="60" r="6" fill="#EEF3FF" />
      <ellipse rx="185" ry="46" transform="rotate(-18)" fill="none" stroke="#F2C14E" strokeOpacity="0.45" />
      <circle cx="160" cy="-74" r="7" fill="#F2C14E" />
    </svg>
  );
}

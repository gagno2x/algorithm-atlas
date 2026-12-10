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
import { HERO_TEXT } from "./text";
import { TrackCards } from "./TrackCards";
import { AREA_ACCENTS, AREA_IDS, buildTree } from "./treeShape";

const AlgorithmTree = lazy(() => import("./AlgorithmTree"));

function webgl2(): boolean {
  if (typeof window === "undefined") return false;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  if (mem !== undefined && mem < 2) return false;
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    if (!gl) return false;
    // A software rasteriser (no GPU, or a GPU-less VM) would spend the whole main thread on the tree: show the still instead.
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return !/swiftshader|llvmpipe|software|basic render/i.test(renderer);
  } catch {
    return false;
  }
}

/**
 * Hero: the copy on the left, the Living Algorithm Tree on the right, and the three tracks as
 * 3D cards directly underneath, so every way in is visible in the first screen.
 */
export function Hero() {
  const { lang } = useI18n();
  const s = SITE[lang];
  const h = HERO_TEXT[lang];
  const reduced = useReducedMotion();
  const [gl] = useState(webgl2);
  const [compact] = useState(() => typeof window !== "undefined" && window.innerWidth < 1024);
  const [hover, setHover] = useState(-1);
  const pick = (i: number) => openLearnAt(`area-${AREA_IDS[i]}`);

  return (
    <section id="top" className="atlas-hero relative isolate overflow-hidden">
      <div className="atlas-bg" aria-hidden />

      <div className="relative mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-x-8 px-[var(--page-x)] pt-[124px] md:pt-[104px] lg:grid-cols-12">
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
            className="flex flex-wrap items-center gap-x-4 gap-y-3"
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
            <a href={href("paths")} className="btn btn-orbit">
              {h.pathsCta}
              <ArrowRight size={17} strokeWidth={2.2} />
            </a>
          </motion.div>
          <motion.p className="t-small text-mist" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: DUR.base, delay: 0.9 }}>
            {s.by}
          </motion.p>
        </div>

        <div className="relative order-1 -mx-[var(--page-x)] flex min-w-0 flex-col lg:order-2 lg:col-span-6 lg:mx-0">
          <div className="relative h-[min(92vw,400px)] lg:h-[clamp(460px,58vh,600px)]" role="img" aria-label={h.sceneLabel}>
            {gl ? (
              <Suspense fallback={<TreeStill compact={compact} />}>
                <AlgorithmTree compact={compact} reduced={reduced} hover={hover} onHover={setHover} onPick={pick} labels={h.areas} openLabel={h.open} />
              </Suspense>
            ) : (
              <TreeStill compact={compact} />
            )}
          </div>
          {/* The nodes as real links: keyboard and screen-reader users get the same six ways in, and focusing one lights its branch. */}
          <nav aria-label={h.branchesLabel} className="relative z-10 flex justify-center px-[var(--page-x)] lg:-mt-2 lg:px-0">
            <ul className="tree-branches">
              {AREA_IDS.map((id, i) => (
                <li key={id}>
                  <a
                    href={href("learn")}
                    onClick={(e) => {
                      e.preventDefault();
                      pick(i);
                    }}
                    onFocus={() => setHover(i)}
                    onBlur={() => setHover(-1)}
                    onPointerEnter={() => setHover(i)}
                    onPointerLeave={() => setHover(-1)}
                    data-on={hover === i || undefined}
                    style={{ "--accent": AREA_ACCENTS[id] } as CSSProperties}
                  >
                    <span className="tree-branch-dot" aria-hidden />
                    {h.areas[i]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <TrackCards />
    </section>
  );
}

/** The same tree, flattened to SVG: for devices without WebGL 2 and while the 3D scene loads. */
function TreeStill({ compact }: { compact: boolean }) {
  const shape = buildTree(compact);
  const S = 64;
  const P = (p: [number, number, number]) => `${(p[0] * S).toFixed(1)} ${(-p[1] * S).toFixed(1)}`;
  return (
    <svg viewBox="-230 -175 460 350" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="ts-glow" r="50%">
          <stop offset="0" stopColor="#7FE3FF" stopOpacity="0.16" />
          <stop offset="1" stopColor="#7FE3FF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="0" cy="-20" rx="200" ry="150" fill="url(#ts-glow)" />
      {shape.segs.map((g, i) => (
        <path
          key={i}
          d={`M${P(g.a)} Q${P(g.c)} ${P(g.b)}`}
          fill="none"
          stroke={g.root ? "#A7B3D1" : "#B9D6FF"}
          strokeOpacity={g.root ? 0.25 : 0.55}
          strokeWidth={Math.max(0.8, (g.r0 + g.r1) * S * 0.9)}
          strokeLinecap="round"
        />
      ))}
      {shape.beads.map((b, i) => (
        <circle key={i} cx={b.pos[0] * S} cy={-b.pos[1] * S} r={b.size * S * 0.32} fill="#DDEBFF" fillOpacity="0.8" />
      ))}
      {shape.areas.map((a, i) => (
        <g key={i} transform={`translate(${a.pos[0] * S} ${-a.pos[1] * S})`}>
          <circle r="12" fill="#0F1730" fillOpacity="0.6" stroke={AREA_ACCENTS[AREA_IDS[i]]} strokeOpacity="0.8" strokeWidth="1.5" />
          <circle r="4" fill={AREA_ACCENTS[AREA_IDS[i]]} />
        </g>
      ))}
    </svg>
  );
}

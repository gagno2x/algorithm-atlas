import type { CSSProperties, ReactNode } from "react";
import { motion } from "motion/react";
import { useI18n } from "../i18n/I18n";
import { SITE } from "../i18n/site";
import { Hero } from "../hero/Hero";
import { RevealHeading } from "../layout/Reveal";
import { DUR, EASE } from "../motion/tokens";
import { href } from "../router";
import { CHAPTERS } from "../chapters/registry";

/** Track accents: Algorithms uses the brand Pomegranate, Python a cool cyan, SAT a warm gold. */
export const TRACK_ACCENT = { algorithms: "#F24E6E", python: "#5EE6C1", sat: "#F2C14E" } as const;

/**
 * Home: the Solving Lens hero, then three deliberately different "doors" into the tracks.
 * Algorithms is a wide panel with a live-looking graph, Python a code window, SAT a worked formula.
 */
export function Home() {
  const { lang } = useI18n();
  const s = SITE[lang];
  return (
    <>
      <Hero />
      <section id="tracks" className="relative mx-auto max-w-[1360px] px-[var(--page-x)] pt-24 pb-28 md:pt-36">
        <div className="mb-12 flex max-w-[62ch] flex-col gap-4 md:mb-16">
          <RevealHeading as="h2" className="t-h1">
            {s.tracksTitle}
          </RevealHeading>
          <p className="t-body-l text-mist">{s.tracksSub}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <Door id="algorithms" className="lg:col-span-12" art={<GraphArt />} wide />
          <Door id="python" className="lg:col-span-7" art={<CodeArt />} />
          <Door id="sat" className="lg:col-span-5" art={<MathArt />} />
        </div>
      </section>

      <section className="relative mx-auto max-w-[1360px] px-[var(--page-x)] pb-28">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <RevealHeading as="h2" className="t-h2">
              {s.why.title}
            </RevealHeading>
          </div>
          <p className="t-body-l measure text-mist lg:col-span-6 lg:col-start-7">{s.why.body}</p>
        </div>
      </section>
    </>
  );
}

function Door({ id, art, className, wide }: { id: keyof typeof TRACK_ACCENT; art: ReactNode; className?: string; wide?: boolean }) {
  const { lang } = useI18n();
  const tr = SITE[lang].tracks[id];
  return (
    <motion.a
      href={href(id)}
      className={`door group relative isolate flex overflow-hidden rounded-[28px] ${wide ? "flex-col md:flex-row" : "flex-col"} ${className ?? ""}`}
      style={{ "--accent": TRACK_ACCENT[id] } as CSSProperties}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: DUR.slow * 1.4, ease: EASE.out }}
    >
      <div className={`relative flex flex-col gap-4 p-7 md:p-9 ${wide ? "md:w-[44%] md:justify-center" : ""}`}>
        <span className="t-small flex items-center gap-2.5 text-mist">
          <span className="inline-block size-2.5 rounded-full bg-[var(--accent)] shadow-[0_0_14px_var(--accent)]" />
          {tr.meta}
        </span>
        <h3 className="t-h2">{tr.title}</h3>
        <p className="measure text-mist">{tr.body}</p>
        <span className="mt-2 inline-flex items-center gap-2 self-start font-semibold text-glacier underline decoration-mist/60 decoration-1 underline-offset-[6px] transition-[text-decoration-color] duration-200 group-hover:decoration-[var(--accent)] group-hover:decoration-2">
          {tr.cta}
        </span>
      </div>
      <div className={`relative min-h-[220px] flex-1 ${wide ? "md:min-h-[340px]" : ""}`} aria-hidden>
        {art}
      </div>
    </motion.a>
  );
}

/** A small solved network: the chapters' accents as a loop, a tree and a flow. */
function GraphArt() {
  const nodes: [number, number][] = [
    [80, 160], [170, 80], [260, 150], [190, 240], [330, 70], [400, 170], [480, 100], [560, 190], [470, 260], [360, 270], [620, 90], [660, 230],
  ];
  const edges: [number, number, string][] = [
    [0, 1, CHAPTERS[0].accent], [1, 2, CHAPTERS[0].accent], [2, 0, CHAPTERS[0].accent],
    [2, 4, CHAPTERS[1].accent], [4, 5, CHAPTERS[1].accent], [5, 6, CHAPTERS[1].accent], [5, 9, CHAPTERS[1].accent],
    [6, 10, CHAPTERS[3].accent], [6, 7, CHAPTERS[3].accent], [7, 11, CHAPTERS[3].accent], [7, 8, CHAPTERS[3].accent],
    [2, 3, "rgba(167,179,209,.35)"], [3, 9, "rgba(167,179,209,.35)"], [8, 9, "rgba(167,179,209,.35)"],
  ];
  return (
    <svg viewBox="0 0 720 320" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet">
      <defs>
        <filter id="door-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      {edges.map(([a, b, c], i) => (
        <g key={i}>
          <line x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={c} strokeWidth={6} opacity={0.25} filter="url(#door-glow)" />
          <line
            className="door-edge"
            style={{ animationDelay: `${i * 60}ms` }}
            x1={nodes[a][0]}
            y1={nodes[a][1]}
            x2={nodes[b][0]}
            y2={nodes[b][1]}
            stroke={c}
            strokeWidth={2}
            strokeLinecap="round"
          />
        </g>
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 7 : 5} fill="#EEF3FF" />
      ))}
    </svg>
  );
}

/** A glass code window with a real Python snippet. */
function CodeArt() {
  const kw = "text-[#C3A6FF]";
  const fn = "text-[var(--accent)]";
  const num = "text-[#FFB23F]";
  const com = "text-mist/70";
  return (
    <div className="absolute inset-x-6 top-0 bottom-6 md:inset-x-9 md:bottom-9">
      <div className="glass-stack h-full overflow-hidden">
        <div className="flex gap-1.5 border-b border-glacier/10 px-4 py-3">
          <span className="size-2.5 rounded-full bg-glacier/20" />
          <span className="size-2.5 rounded-full bg-glacier/20" />
          <span className="size-2.5 rounded-full bg-glacier/20" />
        </div>
        <pre className="overflow-hidden px-5 py-4 text-[0.88rem] leading-7 text-glacier/90" style={{ fontFamily: "ui-monospace, SFMono-Regular, Consolas, monospace" }}>
          <code>
            <span className={kw}>def</span> <span className={fn}>binary_search</span>(xs, target):{"\n"}
            {"    "}lo, hi = <span className={num}>0</span>, <span className={fn}>len</span>(xs) - <span className={num}>1</span>{"\n"}
            {"    "}<span className={kw}>while</span> lo &lt;= hi:{"\n"}
            {"        "}mid = (lo + hi) // <span className={num}>2</span>{"\n"}
            {"        "}<span className={kw}>if</span> xs[mid] == target: <span className={kw}>return</span> mid{"\n"}
            {"        "}<span className={com}># halve the search space</span>{"\n"}
            {"        "}lo, hi = (mid + <span className={num}>1</span>, hi) <span className={kw}>if</span> xs[mid] &lt; target <span className={kw}>else</span> (lo, mid - <span className={num}>1</span>){"\n"}
            {"    "}<span className={kw}>return</span> -<span className={num}>1</span>
          </code>
        </pre>
      </div>
    </div>
  );
}

/** A parabola with its vertex and roots, the shape of half the SAT's advanced math. */
function MathArt() {
  const pts = Array.from({ length: 61 }, (_, i) => {
    const x = -3 + i * 0.1;
    const y = (x - 0.5) ** 2 - 2.25; // roots at -1 and 2, vertex (0.5, -2.25)
    return [160 + x * 52, 150 - y * 40] as const;
  });
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
  return (
    <svg viewBox="0 0 320 300" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet">
      {Array.from({ length: 13 }, (_, i) => (
        <line key={`v${i}`} x1={4 + i * 26} y1={10} x2={4 + i * 26} y2={290} stroke="rgba(238,243,255,.06)" />
      ))}
      {Array.from({ length: 11 }, (_, i) => (
        <line key={`h${i}`} x1={4} y1={20 + i * 26} x2={316} y2={20 + i * 26} stroke="rgba(238,243,255,.06)" />
      ))}
      <line x1={4} y1={150} x2={316} y2={150} stroke="rgba(167,179,209,.45)" />
      <line x1={160} y1={10} x2={160} y2={290} stroke="rgba(167,179,209,.45)" />
      <path d={d} fill="none" stroke="var(--accent)" strokeWidth={2.5} className="door-curve" />
      <circle cx={160 - 52} cy={150} r={5} fill="#EEF3FF" />
      <circle cx={160 + 104} cy={150} r={5} fill="#EEF3FF" />
      <circle cx={160 + 26} cy={150 + 90} r={5} fill="var(--accent)" />
      <text x={196} y={262} fill="#EEF3FF" fontSize={14} fontWeight={600} fontStyle="italic">
        y = (x − ½)² − 9⁄4
      </text>
    </svg>
  );
}

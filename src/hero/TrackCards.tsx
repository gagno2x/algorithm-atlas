import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "../i18n/I18n";
import { SITE } from "../i18n/site";
import { useReducedMotion } from "../motion/hooks";
import { href } from "../router";
import { CHAPTERS } from "../chapters/registry";
import { TRACK_COLORS, type TrackId } from "./colors";

const ORDER: { id: TrackId; art: ReactNode; fan: number }[] = [
  { id: "sat", art: <MathArt />, fan: 1 },
  { id: "python", art: <CodeArt />, fan: 0 },
  { id: "algorithms", art: <GraphArt />, fan: -1 },
];

/**
 * The three tracks as physical cards: a slab with real thickness (stacked layers in 3D),
 * art that floats above the face, and a tilt that follows the pointer.
 * At rest they fan slightly, like cards laid on a table under the globe.
 */
export function TrackCards() {
  const { lang } = useI18n();
  const s = SITE[lang];
  return (
    <div id="tracks" className="relative mx-auto max-w-[1360px] scroll-mt-24 px-[var(--page-x)] pt-6 pb-20 md:pb-24">
      <h2 className="sr-only">{s.tracksTitle}</h2>
      <div className="card3d-stage grid gap-5 md:grid-cols-3 md:gap-6">
        {ORDER.map((o, i) => (
          <Card key={o.id} id={o.id} art={o.art} fan={o.fan} index={i} />
        ))}
      </div>
      <p className="t-small mt-6 text-mist">{s.tracksSub}</p>
    </div>
  );
}

function Card({ id, art, fan, index }: { id: TrackId; art: ReactNode; fan: number; index: number }) {
  const { lang } = useI18n();
  const tr = SITE[lang].tracks[id];
  const reduced = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);

  const move = (e: PointerEvent<HTMLAnchorElement>) => {
    if (reduced || e.pointerType === "touch") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(x - 0.5) * 18}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 14}deg`);
    el.style.setProperty("--gx", `${x * 100}%`);
    el.style.setProperty("--gy", `${y * 100}%`);
  };
  const leave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  };

  return (
    <div className="card3d-float" style={{ "--delay": `${index * -1.6}s` } as CSSProperties}>
      <a
        ref={ref}
        href={href(id)}
        className="door card3d group"
        style={{ "--accent": TRACK_COLORS[id], "--fan": fan } as CSSProperties}
        onPointerMove={move}
        onPointerLeave={leave}
      >
        {/* The slab: layers behind the face give the card a visible edge when it turns. */}
        {[1, 2, 3, 4, 5].map((k) => (
          <span key={k} className="card3d-layer" style={{ "--z": k } as CSSProperties} aria-hidden />
        ))}
        <span className="card3d-face" aria-hidden />
        <span className="card3d-art" aria-hidden>
          {art}
        </span>
        <span className="card3d-body">
          <span className="t-small flex items-center gap-2 text-glacier/80">
            <span className="inline-block size-2 rounded-full bg-[var(--accent)]" />
            {tr.meta}
          </span>
          <span className="card3d-title">{tr.title}</span>
          <span className="t-small text-mist">{tr.body}</span>
          <span className="card3d-cta">
            {tr.cta}
            <ArrowUpRight size={18} strokeWidth={2.4} aria-hidden />
          </span>
        </span>
        <span className="card3d-shine" aria-hidden />
      </a>
    </div>
  );
}

/** A parabola with its vertex and roots. */
function MathArt() {
  const pts = Array.from({ length: 49 }, (_, i) => {
    const x = -2.4 + i * 0.1;
    const y = (x - 0.5) ** 2 - 2.25;
    return [150 + x * 46, 84 - y * 26] as const;
  });
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
  return (
    <svg viewBox="0 0 300 160" className="h-full w-full">
      {Array.from({ length: 12 }, (_, i) => (
        <line key={`v${i}`} x1={12 + i * 25} y1={6} x2={12 + i * 25} y2={154} stroke="rgba(238,243,255,.07)" />
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <line key={`h${i}`} x1={6} y1={18 + i * 26} x2={294} y2={18 + i * 26} stroke="rgba(238,243,255,.07)" />
      ))}
      <line x1={6} y1={84} x2={294} y2={84} stroke="rgba(167,179,209,.5)" />
      <line x1={150} y1={6} x2={150} y2={154} stroke="rgba(167,179,209,.5)" />
      <path d={d} fill="none" stroke="var(--accent)" strokeWidth={3} strokeLinecap="round" />
      <circle cx={150 - 46} cy={84} r={5} fill="#EEF3FF" />
      <circle cx={150 + 92} cy={84} r={5} fill="#EEF3FF" />
      <circle cx={150 + 23} cy={84 + 58.5} r={5.5} fill="var(--accent)" />
      <text x={186} y={34} fill="#EEF3FF" fontSize={15} fontWeight={600} fontStyle="italic">
        y = (x − ½)² − 9⁄4
      </text>
    </svg>
  );
}

/** A small code window with a real Python snippet. */
function CodeArt() {
  const kw = "text-[#C3A6FF]";
  const fn = "text-[var(--accent)]";
  const num = "text-[#FFB23F]";
  return (
    <span className="card3d-code">
      <span className="flex gap-1.5 border-b border-glacier/10 px-3 py-2">
        <span className="size-2 rounded-full bg-[#F24E6E]/70" />
        <span className="size-2 rounded-full bg-[#F2C14E]/70" />
        <span className="size-2 rounded-full bg-[#5EE6C1]/70" />
      </span>
      <code className="code-font block px-4 py-3 text-[0.8rem] leading-6 whitespace-pre text-glacier/90">
        <span className={kw}>def</span> <span className={fn}>search</span>(xs, t):{"\n"}
        {"    "}lo, hi = <span className={num}>0</span>, <span className={fn}>len</span>(xs) - <span className={num}>1</span>{"\n"}
        {"    "}<span className={kw}>while</span> lo &lt;= hi:{"\n"}
        {"        "}mid = (lo + hi) // <span className={num}>2</span>
      </code>
    </span>
  );
}

/** A solved network in the chapter accents. */
function GraphArt() {
  const nodes: [number, number][] = [
    [30, 90], [80, 40], [130, 86], [95, 135], [175, 34], [215, 96], [262, 52], [278, 128], [180, 140],
  ];
  const edges: [number, number, string][] = [
    [0, 1, CHAPTERS[0].accent], [1, 2, CHAPTERS[0].accent], [2, 0, CHAPTERS[0].accent],
    [2, 4, CHAPTERS[1].accent], [4, 5, CHAPTERS[1].accent], [5, 6, CHAPTERS[1].accent],
    [5, 7, CHAPTERS[3].accent], [5, 8, CHAPTERS[3].accent],
    [2, 3, "rgba(167,179,209,.4)"], [3, 8, "rgba(167,179,209,.4)"],
  ];
  return (
    <svg viewBox="0 0 300 170" className="h-full w-full">
      {edges.map(([a, b, c], i) => (
        <line key={i} className="door-edge" x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={c} strokeWidth={2.4} strokeLinecap="round" />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 7 : 5.5} fill="#EEF3FF" />
      ))}
    </svg>
  );
}

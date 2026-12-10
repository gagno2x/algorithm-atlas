import { line as d3line, range, scaleLinear } from "d3";
import { motion } from "motion/react";
import { useId, useMemo } from "react";
import type { Lang } from "../../i18n/strings";
import { useReducedMotion } from "../../motion/hooks";
import { DUR, EASE } from "../../motion/tokens";
import type { Figure as FigureData } from "./types";

type Of<K extends FigureData["kind"]> = Extract<FigureData, { kind: K }>;

const GLACIER = "#EEF3FF";
const MIST = "#A7B3D1";

/** A data-built figure: graph, scatterplot, triangle, circle, dot plot or two-way table. */
export function Figure({ fig, lang, label }: { fig: FigureData; lang: Lang; label: string }) {
  const reduced = useReducedMotion();
  const raw = useId();
  const uid = raw.replace(/[^a-zA-Z0-9]/g, "");
  if (fig.kind === "table") return <TwoWay fig={fig} lang={lang} label={label} />;
  return (
    <figure className="m-0">
      {fig.kind === "plot" && <Plot fig={fig} uid={uid} reduced={reduced} label={label} />}
      {fig.kind === "scatter" && <Scatter fig={fig} uid={uid} reduced={reduced} label={label} lang={lang} />}
      {fig.kind === "triangle" && <Triangle fig={fig} uid={uid} reduced={reduced} label={label} />}
      {fig.kind === "circle" && <Circle fig={fig} uid={uid} reduced={reduced} label={label} />}
      {fig.kind === "dots" && <Dots fig={fig} reduced={reduced} label={label} />}
    </figure>
  );
}

function Glow({ id }: { id: string }) {
  return (
    <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="3" result="b" />
      <feMerge>
        <feMergeNode in="b" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  );
}

const draw = (reduced: boolean, delay = 0) =>
  reduced
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: DUR.quick } }
    : {
        initial: { pathLength: 0, opacity: 0 },
        animate: { pathLength: 1, opacity: 1 },
        transition: { duration: DUR.cinematic, ease: EASE.inOut, delay },
      };

const pop = (reduced: boolean, i: number, base = 0.3) =>
  reduced
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: DUR.quick } }
    : {
        initial: { opacity: 0, scale: 0.4 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: DUR.base, ease: EASE.out, delay: base + Math.min(i * 0.024, 0.6) },
      };

/* ── Function graph on a grid ── */
function Plot({
  fig,
  uid,
  reduced,
  label,
}: {
  fig: Of<"plot">;
  uid: string;
  reduced: boolean;
  label: string;
}) {
  const W = 360;
  const H = 340;
  const P = { l: 26, r: 14, t: 14, b: 24 };
  const x = scaleLinear()
    .domain(fig.x)
    .range([P.l, W - P.r]);
  const y = scaleLinear()
    .domain(fig.y)
    .range([H - P.b, P.t]);
  const path = useMemo(() => {
    const f = fig.line
      ? (t: number) => fig.line!.m * t + fig.line!.b
      : fig.quad
        ? (t: number) => fig.quad!.a * t * t + fig.quad!.b * t + fig.quad!.c
        : null;
    if (!f) return "";
    const xs = range(fig.x[0], fig.x[1] + 1e-9, (fig.x[1] - fig.x[0]) / 240);
    return (
      d3line<number>()
        .x((t) => x(t))
        .y((t) => y(f(t)))(xs) ?? ""
    );
  }, [fig, x, y]);
  const xt = range(Math.ceil(fig.x[0]), Math.floor(fig.x[1]) + 1);
  const yt = range(Math.ceil(fig.y[0]), Math.floor(fig.y[1]) + 1);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="block h-auto w-full">
      <defs>
        <clipPath id={`clip${uid}`}>
          <rect x={P.l} y={P.t} width={W - P.l - P.r} height={H - P.t - P.b} />
        </clipPath>
        <Glow id={`glow${uid}`} />
      </defs>
      {xt.map((t) => (
        <line
          key={`x${t}`}
          x1={x(t)}
          x2={x(t)}
          y1={P.t}
          y2={H - P.b}
          stroke={GLACIER}
          strokeOpacity={t === 0 ? 0 : 0.07}
        />
      ))}
      {yt.map((t) => (
        <line
          key={`y${t}`}
          y1={y(t)}
          y2={y(t)}
          x1={P.l}
          x2={W - P.r}
          stroke={GLACIER}
          strokeOpacity={t === 0 ? 0 : 0.07}
        />
      ))}
      <line x1={x(0)} x2={x(0)} y1={P.t} y2={H - P.b} stroke={MIST} strokeOpacity={0.7} />
      <line y1={y(0)} y2={y(0)} x1={P.l} x2={W - P.r} stroke={MIST} strokeOpacity={0.7} />
      {xt
        .filter((t) => t !== 0)
        .map((t) => (
          <text key={`xl${t}`} x={x(t)} y={y(0) + 14} textAnchor="middle" className="sat-axis">
            {t}
          </text>
        ))}
      {yt
        .filter((t) => t !== 0)
        .map((t) => (
          <text key={`yl${t}`} x={x(0) - 6} y={y(t) + 3.5} textAnchor="end" className="sat-axis">
            {t}
          </text>
        ))}
      <text x={W - P.r - 2} y={y(0) - 6} textAnchor="end" className="sat-axis sat-var">
        x
      </text>
      <text x={x(0) + 6} y={P.t + 10} className="sat-axis sat-var">
        y
      </text>
      <g clipPath={`url(#clip${uid})`}>
        <motion.path
          d={path}
          fill="none"
          stroke="var(--accent)"
          strokeWidth={2.75}
          strokeLinecap="round"
          filter={`url(#glow${uid})`}
          {...draw(reduced)}
        />
      </g>
      {fig.points.map(([px, py], i) => {
        const below = py < 0 || (fig.quad && py === 0 && px > 0);
        return (
          <motion.g
            key={`${px},${py}`}
            style={{ transformOrigin: `${x(px)}px ${y(py)}px` }}
            {...pop(reduced, i, 0.7)}
          >
            <circle cx={x(px)} cy={y(py)} r={5} fill="#0F1730" stroke={GLACIER} strokeWidth={2} />
            <text x={x(px) + 9} y={y(py) + (below ? 17 : -9)} className="sat-label">
              ({px}, {py})
            </text>
          </motion.g>
        );
      })}
    </svg>
  );
}

/* ── Scatterplot with a line of best fit ── */
function Scatter({
  fig,
  uid,
  reduced,
  label,
  lang,
}: {
  fig: Of<"scatter">;
  uid: string;
  reduced: boolean;
  label: string;
  lang: Lang;
}) {
  const W = 380;
  const H = 320;
  const P = { l: 46, r: 14, t: 14, b: 46 };
  const x = scaleLinear()
    .domain(fig.x)
    .range([P.l, W - P.r]);
  const y = scaleLinear()
    .domain(fig.y)
    .range([H - P.b, P.t]);
  const xt = range(fig.x[0], fig.x[1] + 1e-9, fig.xStep);
  const yt = range(fig.y[0], fig.y[1] + 1e-9, fig.yStep);
  // Fit line clipped to the plot box.
  const x0 = Math.max(fig.x[0], (fig.y[0] - fig.fit.b) / fig.fit.m);
  const x1 = Math.min(fig.x[1], (fig.y[1] - fig.fit.b) / fig.fit.m);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="block h-auto w-full">
      <defs>
        <Glow id={`glow${uid}`} />
      </defs>
      {yt.map((t) => (
        <g key={`y${t}`}>
          <line x1={P.l} x2={W - P.r} y1={y(t)} y2={y(t)} stroke={GLACIER} strokeOpacity={0.07} />
          <text x={P.l - 8} y={y(t) + 3.5} textAnchor="end" className="sat-axis">
            {t}
          </text>
        </g>
      ))}
      {xt.map((t) => (
        <g key={`x${t}`}>
          <line y1={P.t} y2={H - P.b} x1={x(t)} x2={x(t)} stroke={GLACIER} strokeOpacity={0.05} />
          <text x={x(t)} y={H - P.b + 16} textAnchor="middle" className="sat-axis">
            {t}
          </text>
        </g>
      ))}
      <line x1={P.l} x2={W - P.r} y1={H - P.b} y2={H - P.b} stroke={MIST} strokeOpacity={0.7} />
      <line x1={P.l} x2={P.l} y1={P.t} y2={H - P.b} stroke={MIST} strokeOpacity={0.7} />
      <text x={(P.l + W - P.r) / 2} y={H - 6} textAnchor="middle" className="sat-axis-title">
        {fig.xLabel[lang]}
      </text>
      <text
        transform={`translate(12 ${(P.t + H - P.b) / 2}) rotate(-90)`}
        textAnchor="middle"
        className="sat-axis-title"
      >
        {fig.yLabel[lang]}
      </text>
      <motion.line
        x1={x(x0)}
        y1={y(fig.fit.m * x0 + fig.fit.b)}
        x2={x(x1)}
        y2={y(fig.fit.m * x1 + fig.fit.b)}
        stroke="var(--accent)"
        strokeWidth={2.5}
        strokeLinecap="round"
        filter={`url(#glow${uid})`}
        {...draw(reduced, 0.35)}
      />
      {fig.points.map(([px, py], i) => (
        <motion.circle
          key={`${px},${py}`}
          cx={x(px)}
          cy={y(py)}
          r={4.5}
          fill={GLACIER}
          fillOpacity={0.9}
          style={{ transformOrigin: `${x(px)}px ${y(py)}px` }}
          {...pop(reduced, i, 0)}
        />
      ))}
    </svg>
  );
}

/* ── Right triangle, right angle at C ── */
function Triangle({
  fig,
  uid,
  reduced,
  label,
}: {
  fig: Of<"triangle">;
  uid: string;
  reduced: boolean;
  label: string;
}) {
  const W = 360;
  const H = 270;
  const s = Math.min(230 / fig.a, 180 / fig.b);
  const C = { x: 70, y: 220 };
  const B = { x: C.x + fig.a * s, y: C.y };
  const A = { x: C.x, y: C.y - fig.b * s };
  // Outward normal of AB, for the hypotenuse label.
  const dx = B.x - A.x;
  const dy = B.y - A.y;
  const len = Math.hypot(dx, dy);
  const n = { x: dy / len, y: -dx / len };
  const mid = { x: (A.x + B.x) / 2 + n.x * 18, y: (A.y + B.y) / 2 + n.y * 18 };
  const legs = `M${A.x},${A.y} L${C.x},${C.y} L${B.x},${B.y}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="block h-auto w-full">
      <defs>
        <Glow id={`glow${uid}`} />
      </defs>
      <path d={`M${A.x},${A.y} L${B.x},${B.y} L${C.x},${C.y} Z`} fill="var(--accent)" fillOpacity={0.06} />
      <motion.path
        d={legs}
        fill="none"
        stroke={GLACIER}
        strokeWidth={2.25}
        strokeLinejoin="round"
        {...draw(reduced)}
      />
      <motion.path
        d={`M${A.x},${A.y} L${B.x},${B.y}`}
        fill="none"
        stroke="var(--accent)"
        strokeWidth={2.75}
        strokeLinecap="round"
        filter={`url(#glow${uid})`}
        {...draw(reduced, 0.5)}
      />
      <path d={`M${C.x},${C.y - 16} h16 v16`} fill="none" stroke={MIST} strokeWidth={1.5} />
      {fig.labels.a && (
        <text x={(C.x + B.x) / 2} y={C.y + 24} textAnchor="middle" className="sat-label sat-big">
          {fig.labels.a}
        </text>
      )}
      {fig.labels.b && (
        <text x={C.x - 14} y={(A.y + C.y) / 2 + 5} textAnchor="end" className="sat-label sat-big">
          {fig.labels.b}
        </text>
      )}
      {fig.labels.c && (
        <text
          x={mid.x}
          y={mid.y + 5}
          textAnchor="middle"
          className={fig.labels.c === "x" ? "sat-label sat-big sat-var" : "sat-label sat-big"}
        >
          {fig.labels.c}
        </text>
      )}
      {fig.vertices && (
        <g className="sat-label sat-var">
          <text x={A.x - 8} y={A.y - 8} textAnchor="end">
            A
          </text>
          <text x={B.x + 8} y={B.y + 6}>
            B
          </text>
          <text x={C.x - 10} y={C.y + 18} textAnchor="end">
            C
          </text>
        </g>
      )}
    </svg>
  );
}

/* ── Circle with a central angle: arc or sector ── */
function Circle({
  fig,
  uid,
  reduced,
  label,
}: {
  fig: Of<"circle">;
  uid: string;
  reduced: boolean;
  label: string;
}) {
  const W = 320;
  const H = 290;
  const O = { x: 160, y: 148 };
  const r = 112;
  const a0 = fig.mode === "arc" ? 25 : 10;
  const a1 = a0 + fig.angle;
  const at = (deg: number, rad = r) => ({
    x: O.x + rad * Math.cos((deg * Math.PI) / 180),
    y: O.y - rad * Math.sin((deg * Math.PI) / 180),
  });
  const P = at(a0);
  const Q = at(a1);
  const large = fig.angle > 180 ? 1 : 0;
  const arc = `M${P.x},${P.y} A${r},${r} 0 ${large} 0 ${Q.x},${Q.y}`;
  const m1 = at(a0, 26);
  const m2 = at(a1, 26);
  const angLabel = at((a0 + a1) / 2, 50);
  const radLabel = at(a0 - 8, r / 2);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="block h-auto w-full">
      <defs>
        <Glow id={`glow${uid}`} />
      </defs>
      <circle cx={O.x} cy={O.y} r={r} fill="none" stroke={MIST} strokeOpacity={0.5} strokeWidth={1.5} />
      {fig.mode === "sector" && (
        <motion.path
          d={`M${O.x},${O.y} L${P.x},${P.y} A${r},${r} 0 ${large} 0 ${Q.x},${Q.y} Z`}
          fill="var(--accent)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ duration: reduced ? DUR.quick : DUR.slow, delay: reduced ? 0 : 0.6 }}
        />
      )}
      <line x1={O.x} y1={O.y} x2={P.x} y2={P.y} stroke={GLACIER} strokeWidth={2} />
      <line x1={O.x} y1={O.y} x2={Q.x} y2={Q.y} stroke={GLACIER} strokeWidth={2} />
      <motion.path
        d={arc}
        fill="none"
        stroke="var(--accent)"
        strokeWidth={4}
        strokeLinecap="round"
        filter={`url(#glow${uid})`}
        {...draw(reduced, 0.1)}
      />
      <path
        d={`M${m1.x},${m1.y} A26,26 0 ${large} 0 ${m2.x},${m2.y}`}
        fill="none"
        stroke={MIST}
        strokeWidth={1.5}
      />
      <text x={angLabel.x} y={angLabel.y + 4} textAnchor="middle" className="sat-label">
        {fig.angle}°
      </text>
      {fig.radiusLabel && (
        <text x={radLabel.x} y={radLabel.y + 12} textAnchor="middle" className="sat-label sat-big">
          {fig.radiusLabel}
        </text>
      )}
      <circle cx={O.x} cy={O.y} r={4} fill={GLACIER} />
      <text x={O.x - 8} y={O.y + 18} textAnchor="end" className="sat-label sat-var">
        O
      </text>
    </svg>
  );
}

/* ── Dot plot on a number line ── */
function Dots({ fig, reduced, label }: { fig: Of<"dots">; reduced: boolean; label: string }) {
  const W = 380;
  const H = 150;
  const x = scaleLinear()
    .domain(fig.x)
    .range([20, W - 20]);
  const base = 104;
  const seen = new Map<number, number>();
  const dots = fig.values.map((v) => {
    const k = seen.get(v) ?? 0;
    seen.set(v, k + 1);
    return { v, cy: base - 14 - k * 18 };
  });
  const ticks = range(fig.x[0], fig.x[1] + 1e-9, fig.step);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="block h-auto w-full">
      <line x1={20} x2={W - 20} y1={base} y2={base} stroke={MIST} strokeOpacity={0.7} />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={x(t)} x2={x(t)} y1={base} y2={base + 6} stroke={MIST} strokeOpacity={0.7} />
          <text x={x(t)} y={base + 22} textAnchor="middle" className="sat-axis">
            {t}
          </text>
        </g>
      ))}
      {dots.map((d, i) => (
        <motion.circle
          key={i}
          cx={x(d.v)}
          cy={d.cy}
          r={7}
          fill={d.v === fig.highlight ? "none" : GLACIER}
          fillOpacity={0.9}
          stroke={d.v === fig.highlight ? "var(--accent)" : "none"}
          strokeWidth={2.5}
          style={{ transformOrigin: `${x(d.v)}px ${d.cy}px` }}
          {...pop(reduced, i, 0.1)}
        />
      ))}
    </svg>
  );
}

/* ── Two-way table ── */
function TwoWay({ fig, lang, label }: { fig: Of<"table">; lang: Lang; label: string }) {
  const colTotals = fig.cols.map((_, c) => fig.rows.reduce((s, r) => s + r.cells[c], 0));
  const grand = colTotals.reduce((a, b) => a + b, 0);
  return (
    <figure className="m-0 overflow-x-auto">
      <table className="sat-table w-full min-w-[280px] border-collapse text-left">
        <caption className="sr-only">{label}</caption>
        <thead>
          <tr>
            <td />
            {fig.cols.map((c) => (
              <th
                key={c.en}
                scope="col"
                className="t-small text-mist px-3 pb-3 text-right align-bottom font-semibold"
              >
                {c[lang]}
              </th>
            ))}
            <th scope="col" className="t-small text-mist px-3 pb-3 text-right align-bottom font-semibold">
              {fig.total[lang]}
            </th>
          </tr>
        </thead>
        <tbody>
          {fig.rows.map((r) => (
            <tr key={r.head.en} className="border-glacier/10 border-t">
              <th scope="row" className="t-small text-glacier py-3 pr-3 font-semibold">
                {r.head[lang]}
              </th>
              {r.cells.map((v, i) => (
                <td key={i} className="t-data text-glacier px-3 py-3 text-right text-[1.05rem]">
                  {v}
                </td>
              ))}
              <td className="t-data text-mist px-3 py-3 text-right text-[1.05rem]">
                {r.cells.reduce((a, b) => a + b, 0)}
              </td>
            </tr>
          ))}
          <tr className="border-t border-[color-mix(in_oklab,var(--accent)_45%,transparent)]">
            <th scope="row" className="t-small text-mist py-3 pr-3 font-semibold">
              {fig.total[lang]}
            </th>
            {colTotals.map((v, i) => (
              <td key={i} className="t-data text-mist px-3 py-3 text-right text-[1.05rem]">
                {v}
              </td>
            ))}
            <td className="t-data px-3 py-3 text-right text-[1.05rem] text-[var(--accent)]">{grand}</td>
          </tr>
        </tbody>
      </table>
    </figure>
  );
}

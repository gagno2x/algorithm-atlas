import { useId, useMemo, useRef, type KeyboardEvent, type PointerEvent } from "react";
import { motion } from "motion/react";
import { Delaunay } from "d3";
import type { Point } from "../../algorithms/kmeans";
import { DUR, EASE } from "../../motion/tokens";
import { cn } from "../../ui/cn";
import { HUES, OX, OY, RADIUS, S, VH, VW, inReach, terrain, toX, toY, type XY } from "./model";

const GLACIER = "#EEF3FF";
const MIST = "#A7B3D1";
const INK = "#0F1730";
const ACCENT = "#FF7A45";
const R = RADIUS * S;

export interface QuakeMapProps {
  points: Point[];
  centers: XY[];
  /** Team of each signal, or null before the first assignment. */
  assign: number[] | null;
  /** Past positions of each team (Watch), drawn as faint trails. */
  trails?: XY[][];
  /** The reader's teams as dashed Glacier rings (Compare). */
  ghosts?: XY[];
  /** Dim the signals no team can reach. */
  dimOutside?: boolean;
  draggable?: boolean;
  onMove?: (i: number, p: XY) => void;
  reduced: boolean;
  label: string;
  team: (n: number) => string;
  pinAria: (n: number) => string;
  className?: string;
}

/** Dark terrain, glowing signals, Voronoi search zones, reach circles and numbered team pins. */
export function QuakeMap({
  points,
  centers,
  assign,
  trails,
  ghosts = [],
  dimOutside,
  draggable,
  onMove,
  reduced,
  label,
  team,
  pinAria,
  className,
}: QuakeMapProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const svgRef = useRef<SVGSVGElement>(null);
  const drag = useRef<{ i: number; dx: number; dy: number } | null>(null);
  const raf = useRef(0);
  const contoursD = useMemo(() => terrain(points), [points]);

  const voronoi = useMemo(() => {
    const v = Delaunay.from(centers.map((c) => [toX(c.x), toY(c.y)] as [number, number])).voronoi([OX, OY, OX + S, OY + S]);
    return centers.map((_, i) => v.renderCell(i));
  }, [centers]);
  const vorKey = centers.map((c) => `${c.x.toFixed(3)},${c.y.toFixed(3)}`).join(";");

  const reachable = useMemo(() => (dimOutside ? points.map((p) => inReach(p, centers)) : null), [dimOutside, points, centers]);

  // ---------- Dragging (pointer) ----------
  const toUnit = (clientX: number, clientY: number): XY | null => {
    const svg = svgRef.current;
    const m = svg?.getScreenCTM();
    if (!svg || !m) return null;
    const pt = new DOMPoint(clientX, clientY).matrixTransform(m.inverse());
    return { x: (pt.x - OX) / S, y: (pt.y - OY) / S };
  };
  const clamp = (p: XY): XY => ({ x: Math.min(1, Math.max(0, p.x)), y: Math.min(1, Math.max(0, p.y)) });
  const down = (i: number) => (e: PointerEvent<SVGGElement>) => {
    if (!draggable) return;
    const p = toUnit(e.clientX, e.clientY);
    if (!p) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    e.currentTarget.focus({ preventScroll: true });
    drag.current = { i, dx: p.x - centers[i].x, dy: p.y - centers[i].y };
  };
  const move = (e: PointerEvent<SVGGElement>) => {
    const d = drag.current;
    if (!d || !onMove) return;
    const p = toUnit(e.clientX, e.clientY);
    if (!p) return;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => onMove(d.i, clamp({ x: p.x - d.dx, y: p.y - d.dy })));
  };
  const up = () => {
    drag.current = null;
  };
  const key = (i: number) => (e: KeyboardEvent<SVGGElement>) => {
    if (!draggable || !onMove) return;
    const step = e.shiftKey ? 0.08 : 0.02;
    const dir: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    const v = dir[e.key];
    if (!v) return;
    e.preventDefault();
    onMove(i, clamp({ x: centers[i].x + v[0], y: centers[i].y + v[1] }));
  };

  const glide = { duration: reduced ? 0 : DUR.slow * 1.6, ease: EASE.inOut };

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${VW} ${VH}`}
      className={cn("block h-full w-full", className)}
      role={draggable ? "group" : "img"}
      aria-label={label}
    >
      <defs>
        <filter id={`${uid}-glow`} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <radialGradient id={`${uid}-bg`} cx="50%" cy="48%" r="62%">
          <stop offset="0%" stopColor={ACCENT} stopOpacity="0.08" />
          <stop offset="70%" stopColor={ACCENT} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Terrain */}
      <rect width={VW} height={VH} fill={`url(#${uid}-bg)`} />
      <g aria-hidden fill="none">
        {contoursD.map((c, k) => (
          <path
            key={k}
            d={c.d}
            stroke={c.level > 0.72 ? ACCENT : GLACIER}
            strokeOpacity={c.level > 0.72 ? 0.12 + 0.1 * c.level : 0.035 + 0.08 * c.level}
            strokeWidth={c.level > 0.72 ? 1.1 : 0.9}
          />
        ))}
      </g>

      {/* Survey frame around the search field */}
      <g aria-hidden stroke={GLACIER} strokeOpacity={0.3} strokeWidth={1.2} fill="none">
        {[
          [OX, OY, 1, 1],
          [OX + S, OY, -1, 1],
          [OX, OY + S, 1, -1],
          [OX + S, OY + S, -1, -1],
        ].map(([x, y, sx, sy], k) => (
          <path key={k} d={`M${x + 18 * sx} ${y}H${x}V${y + 18 * sy}`} />
        ))}
      </g>

      {/* Voronoi search zones */}
      <motion.g
        key={vorKey}
        aria-hidden
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: DUR.slow, ease: EASE.out }}
      >
        {voronoi.map((d, i) => (
          <path key={i} d={d} fill={HUES[i]} fillOpacity={assign || draggable ? 0.045 : 0.02} stroke={ACCENT} strokeOpacity={0.4} strokeWidth={1} />
        ))}
      </motion.g>

      {/* Reach circles */}
      <g aria-hidden>
        {centers.map((c, i) =>
          draggable ? (
            <g key={i} transform={`translate(${toX(c.x)} ${toY(c.y)})`}>
              <ReachCircle hue={HUES[i]} />
            </g>
          ) : (
            <motion.g key={i} initial={false} animate={{ x: toX(c.x), y: toY(c.y) }} transition={glide}>
              <ReachCircle hue={HUES[i]} />
            </motion.g>
          ),
        )}
      </g>

      {/* Trails of past team positions */}
      {trails && (
        <g aria-hidden fill="none" strokeLinecap="round" strokeLinejoin="round">
          {trails.map((tr, i) =>
            tr.length > 1 ? (
              <polyline
                key={i}
                points={tr.map((p) => `${toX(p.x)},${toY(p.y)}`).join(" ")}
                stroke={HUES[i]}
                strokeOpacity={0.55}
                strokeWidth={1.5}
                strokeDasharray="2 5"
              />
            ) : null,
          )}
        </g>
      )}

      {/* Signals */}
      <g aria-hidden>
        {points.map((p, i) => {
          const a = assign ? assign[i] : -1;
          const fill = a >= 0 ? HUES[a] : MIST;
          const near = a >= 0 ? Math.hypot(p.x - centers[a].x, p.y - centers[a].y) : 0;
          const delay = reduced || draggable ? 0 : Math.min(600, near * 1400);
          const op = reachable && !reachable[i] ? 0.32 : 1;
          const r = 2.2 + p.w * 2.8;
          return (
            <g key={i} transform={`translate(${toX(p.x)} ${toY(p.y)})`}>
              <circle className="qk-dot" r={r * 2.6} fill={fill} style={{ opacity: op * 0.16, transitionDelay: `${delay}ms` }} />
              <circle className="qk-dot" r={r} fill={fill} style={{ opacity: op * 0.95, transitionDelay: `${delay}ms` }} />
            </g>
          );
        })}
      </g>

      {/* The reader's teams (Compare) */}
      {ghosts.map((g, i) => (
        <g key={`g${i}`} transform={`translate(${toX(g.x)} ${toY(g.y)})`} aria-hidden>
          <circle r={R} fill="none" stroke={GLACIER} strokeOpacity={0.55} strokeWidth={1.25} strokeDasharray="4 4" />
          <circle r={9} fill="none" stroke={GLACIER} strokeWidth={1.75} strokeDasharray="4 4" />
          <circle r={2.5} fill={GLACIER} />
        </g>
      ))}

      {/* Team pins */}
      {centers.map((c, i) => {
        const pin = <Pin n={i + 1} hue={HUES[i]} glow={`url(#${uid}-glow)`} hit={!!draggable} />;
        if (draggable) {
          return (
            <g
              key={`p${i}`}
              className="qk-pin"
              transform={`translate(${toX(c.x)} ${toY(c.y)})`}
              tabIndex={0}
              role="button"
              aria-roledescription="draggable"
              aria-label={pinAria(i + 1)}
              onPointerDown={down(i)}
              onPointerMove={move}
              onPointerUp={up}
              onPointerCancel={up}
              onKeyDown={key(i)}
            >
              {pin}
            </g>
          );
        }
        return (
          <motion.g key={`p${i}`} initial={false} animate={{ x: toX(c.x), y: toY(c.y) }} transition={glide}>
            <title>{team(i + 1)}</title>
            {pin}
          </motion.g>
        );
      })}
    </svg>
  );
}

function ReachCircle({ hue }: { hue: string }) {
  return <circle r={R} fill={hue} fillOpacity={0.05} stroke={hue} strokeOpacity={0.45} strokeWidth={1.2} />;
}

/** A map pin standing on its ground point, numbered. */
function Pin({ n, hue, glow, hit }: { n: number; hue: string; glow: string; hit: boolean }) {
  return (
    <>
      <ellipse cx={0} cy={1} rx={10} ry={3.8} fill="#03050D" opacity={0.6} />
      <circle r={14} fill={hue} opacity={0.4} filter={glow} />
      <circle r={3} fill={hue} />
      <g className="qk-head">
        <path
          d="M0 -3 C -3 -11, -14 -19, -14 -31 A 14 14 0 1 1 14 -31 C 14 -19, 3 -11, 0 -3 Z"
          fill={hue}
          stroke={INK}
          strokeWidth={2}
        />
        <circle cy={-31} r={9.5} fill={INK} fillOpacity={0.88} />
        <text
          y={-26.5}
          textAnchor="middle"
          fill={hue}
          fontSize={13}
          fontWeight={700}
          style={{ fontFamily: "var(--font-body)", fontVariantNumeric: "tabular-nums" }}
        >
          {n}
        </text>
      </g>
      <circle className="qk-focus" cy={-31} r={20} fill="none" stroke={GLACIER} strokeWidth={2.2} />
      {hit && <circle cy={-16} r={52} fill="transparent" />}
    </>
  );
}

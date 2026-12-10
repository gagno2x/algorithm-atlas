import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { motion } from "motion/react";
import { curveCatmullRom, line } from "d3";
import { DUR, EASE } from "../../motion/tokens";
import { cn } from "../../ui/cn";
import {
  BAND_ALPHA,
  BAND_FILL,
  CELLS,
  CS,
  PAD,
  RIVER_D,
  VH,
  VW,
  band,
  center,
  city,
  isRiver,
  type CellDef,
} from "./model";

const AMBER = "#FFB23F";
const INK = "#0F1730";
const GLACIER = "#EEF3FF";
const POM = "#F24E6E";

export interface CityMapProps {
  /** Driving minutes per cell, or null when there are no stations. */
  dist: number[] | null;
  /** Settle rank per cell (Watch mode). Without it every reachable cell is lit. */
  rank?: Int32Array;
  litCount?: number;
  /** Cells with rank in [frontFrom, litCount) are the fresh wavefront and ignite. */
  frontFrom?: number;
  stations: number[];
  /** "Your" stations drawn as dashed Glacier rings (Compare). */
  ghosts?: number[];
  route?: number[] | null;
  interactive?: boolean;
  onToggle?: (cell: number) => void;
  active: boolean;
  reduced: boolean;
  tilt: boolean;
  label: string;
  stationLabel: string;
  ghostLabel?: string;
  routeLabel?: string;
  className?: string;
}

/** The night city: rounded blocks, a glowing river with bridges, isochrone bands and stations. */
export function CityMap({
  dist,
  rank,
  litCount = Infinity,
  frontFrom = Infinity,
  stations,
  ghosts = [],
  route,
  interactive,
  onToggle,
  active,
  reduced,
  tilt,
  label,
  stationLabel,
  ghostLabel,
  routeLabel,
  className,
}: CityMapProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [cursor, setCursor] = useState(() => Math.floor(city.h / 2) * city.w + Math.floor(city.w / 2));
  const [focused, setFocused] = useState(false);

  const lit = (i: number) => !!dist && Number.isFinite(dist[i]) && (!rank || rank[i] < litCount);
  const isFront = (i: number) => !!rank && rank[i] >= frontFrom && rank[i] < litCount;

  const onClick = (e: MouseEvent<SVGSVGElement>) => {
    if (!interactive || !onToggle) return;
    const el = (e.target as Element).closest("[data-station],[data-i]");
    if (!el) return;
    const v = el.getAttribute("data-station") ?? el.getAttribute("data-i");
    if (v !== null) onToggle(Number(v));
  };

  const onKey = (e: KeyboardEvent<SVGSVGElement>) => {
    if (!interactive || !onToggle) return;
    const x = cursor % city.w;
    const y = Math.floor(cursor / city.w);
    const move: Record<string, [number, number]> = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    };
    if (move[e.key]) {
      e.preventDefault();
      const [dx, dy] = move[e.key];
      const nx = Math.max(0, Math.min(city.w - 1, x + dx));
      const ny = Math.max(0, Math.min(city.h - 1, y + dy));
      setCursor(ny * city.w + nx);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!isRiver(cursor)) onToggle(cursor);
    }
  };

  const routeD = useMemo(() => (route && route.length > 1 ? (line().curve(curveCatmullRom.alpha(0.5))(route.map(center)) ?? "") : ""), [route]);
  const target = route && route.length ? route[route.length - 1] : null;

  return (
    <div
      className={cn("relative h-full w-full", className)}
      style={{ perspective: tilt ? "1500px" : undefined }}
    >
      <div
        className="amb-tilt h-full w-full"
        style={{
          transform: tilt ? "rotateX(20deg) scale(0.94)" : "none",
          transformOrigin: "50% 55%",
        }}
      >
        <svg
          viewBox={`0 0 ${VW} ${VH}`}
          className="amb-map block h-full w-full overflow-visible"
          role={interactive ? "application" : "img"}
          aria-label={interactive ? `${label} ${stationLabel}: ${stations.length}/3.` : label}
          aria-roledescription={interactive ? "map" : undefined}
          tabIndex={interactive ? 0 : undefined}
          data-interactive={interactive ? "true" : undefined}
          onClick={onClick}
          onKeyDown={onKey}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        >
          <defs>
            <filter id={`${uid}-glow`} x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
            <filter id={`${uid}-river`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
            <radialGradient id={`${uid}-halo`} cx="55%" cy="42%" r="60%">
              <stop offset="0%" stopColor={AMBER} stopOpacity="0.10" />
              <stop offset="100%" stopColor={AMBER} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* City glow and the street grid */}
          <rect x={0} y={0} width={VW} height={VH} fill={`url(#${uid}-halo)`} />
          <g aria-hidden stroke={GLACIER} vectorEffect="non-scaling-stroke">
            {Array.from({ length: city.w + 1 }, (_, k) => (
              <line
                key={`v${k}`}
                x1={PAD + k * CS}
                x2={PAD + k * CS}
                y1={PAD - 8}
                y2={PAD + city.h * CS + 8}
                strokeOpacity={k % 6 === 0 ? 0.08 : 0.035}
              />
            ))}
            {Array.from({ length: city.h + 1 }, (_, k) => (
              <line
                key={`h${k}`}
                y1={PAD + k * CS}
                y2={PAD + k * CS}
                x1={PAD - 8}
                x2={PAD + city.w * CS + 8}
                strokeOpacity={k % 4 === 0 ? 0.08 : 0.035}
              />
            ))}
          </g>

          {/* The river (Mtkvari echo): a wide blurred glow, a body and a thin highlight */}
          <g aria-hidden fill="none" strokeLinecap="round">
            <path d={RIVER_D} stroke="#5C7CFA" strokeOpacity={0.45} strokeWidth={CS * 0.9} filter={`url(#${uid}-river)`} />
            <path d={RIVER_D} stroke="#2C3F86" strokeOpacity={0.9} strokeWidth={CS * 0.62} />
            <path d={RIVER_D} stroke="#9DB2FF" strokeOpacity={0.35} strokeWidth={1.5} strokeDasharray="14 10" />
          </g>

          {/* Blocks */}
          <g>
            {CELLS.map((c) => (
              <Block key={c.i} c={c} b={lit(c.i) ? band(dist![c.i]) : -1} front={isFront(c.i)} />
            ))}
          </g>

          {/* Route to the slowest block, with the ambulance */}
          {routeD && target !== null && (
            <g aria-label={routeLabel} role={routeLabel ? "img" : undefined}>
              <motion.path
                key={routeD}
                d={routeD}
                fill="none"
                stroke={AMBER}
                strokeWidth={9}
                strokeOpacity={0.35}
                strokeLinecap="round"
                filter={`url(#${uid}-glow)`}
                initial={reduced ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: DUR.cinematic * 1.6, ease: EASE.inOut }}
              />
              <motion.path
                key={`${routeD}-core`}
                d={routeD}
                fill="none"
                stroke="#FFE3A8"
                strokeWidth={3}
                strokeLinecap="round"
                initial={reduced ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: DUR.cinematic * 1.6, ease: EASE.inOut }}
              />
              <TargetRing at={center(target)} />
              <Ambulance d={routeD} active={active} reduced={reduced} start={center(route![0])} glow={`url(#${uid}-glow)`} />
            </g>
          )}

          {/* "Your" stations as dashed rings */}
          {ghosts.map((g) => {
            const [x, y] = center(g);
            return (
              <g key={`g${g}`} transform={`translate(${x} ${y})`} aria-label={ghostLabel} role={ghostLabel ? "img" : undefined}>
                <circle r={16} fill="none" stroke={GLACIER} strokeWidth={1.75} strokeDasharray="4 4" />
                <circle r={3} fill={GLACIER} />
              </g>
            );
          })}

          {/* Stations */}
          {stations.map((s) => {
            const [x, y] = center(s);
            return (
              <g key={`s${s}`} transform={`translate(${x} ${y})`} data-station={s}>
                {interactive && <circle r={30} fill="transparent" />}
                <circle className="amb-ring" r={11} fill="none" stroke={AMBER} strokeWidth={2} pointerEvents="none" />
                <g className="amb-pop" pointerEvents="none">
                  <circle r={20} fill={AMBER} opacity={0.32} filter={`url(#${uid}-glow)`} />
                  <circle r={11} fill={AMBER} stroke={INK} strokeWidth={2.5} />
                  <path d="M-4.5 0H4.5M0 -4.5V4.5" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
                </g>
                <title>{stationLabel}</title>
              </g>
            );
          })}

          {/* Keyboard cursor */}
          {interactive && focused && (
            <rect
              aria-hidden
              x={center(cursor)[0] - CS / 2 + 1}
              y={center(cursor)[1] - CS / 2 + 1}
              width={CS - 2}
              height={CS - 2}
              rx={9}
              fill="none"
              stroke={GLACIER}
              strokeWidth={2}
              style={{ filter: "drop-shadow(0 0 6px rgb(106 92 255 / .9))" }}
            />
          )}
        </svg>
      </div>
    </div>
  );
}

function Block({ c, b, front }: { c: CellDef; b: number; front: boolean }) {
  const on = b >= 0;
  const fill = BAND_FILL[on ? b : 0];
  const s = CS - 6;
  const deck = c.bridge;
  // Bridges are a narrow deck across the river, not a building block.
  const gx = deck ? c.x + 1 : c.x + 3;
  const gy = deck ? c.y + CS / 2 - 8 : c.y + 3;
  const gw = deck ? CS - 2 : s;
  const gh = deck ? 16 : s;
  const rx = deck ? 4 : 7;
  return (
    <g className="amb-cell" data-i={c.i}>
      {!deck && <rect x={gx - 1} y={gy + 3} width={gw} height={gh} rx={rx} fill="#060A1A" opacity={0.85} />}
      <rect
        className="amb-base"
        x={gx}
        y={gy}
        width={gw}
        height={gh}
        rx={rx}
        fill={deck ? "#26305E" : c.base}
        stroke={GLACIER}
        strokeOpacity={deck ? 0.4 : 0.07}
        strokeWidth={deck ? 1.2 : 1}
      />
      <rect className="amb-fade" x={gx} y={gy} width={gw} height={gh} rx={rx} fill={fill} style={{ opacity: on ? BAND_ALPHA[b] : 0 }} pointerEvents="none" />
      {deck ? (
        <g pointerEvents="none" stroke={GLACIER} strokeOpacity={0.55} strokeWidth={1.2}>
          <line x1={gx + 2} x2={gx + gw - 2} y1={gy - 3} y2={gy - 3} />
          <line x1={gx + 2} x2={gx + gw - 2} y1={gy + gh + 3} y2={gy + gh + 3} />
        </g>
      ) : (
        <rect
          className="amb-fade"
          x={c.x + CS / 2 - c.bs / 2}
          y={c.y + CS / 2 - c.bs / 2}
          width={c.bs}
          height={c.bs}
          rx={2}
          fill={on ? INK : GLACIER}
          style={{ opacity: on ? 0.16 + 0.3 * c.pn : 0.05 + 0.15 * c.pn }}
          pointerEvents="none"
        />
      )}
      {front && (
        <rect
          className="amb-ignite"
          x={gx}
          y={gy}
          width={gw}
          height={gh}
          rx={rx}
          fill="none"
          stroke="#FFE3A8"
          strokeWidth={2}
          pointerEvents="none"
        />
      )}
    </g>
  );
}

function TargetRing({ at }: { at: [number, number] }) {
  return (
    <g transform={`translate(${at[0]} ${at[1]})`} pointerEvents="none">
      <circle r={15} fill="none" stroke={POM} strokeWidth={2.2} />
      <circle r={4} fill={POM} />
    </g>
  );
}

/** The ambulance dot rides the route once (requestAnimationFrame writes to the DOM, no React state). */
function Ambulance({
  d,
  active,
  reduced,
  start,
  glow,
}: {
  d: string;
  active: boolean;
  reduced: boolean;
  start: [number, number];
  glow: string;
}) {
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGGElement>(null);
  useEffect(() => {
    const path = pathRef.current;
    const dot = dotRef.current;
    if (!path || !dot || typeof path.getTotalLength !== "function") return;
    let len = 0;
    try {
      len = path.getTotalLength();
    } catch {
      return;
    }
    const place = (f: number) => {
      const p = path.getPointAtLength(len * f);
      dot.setAttribute("transform", `translate(${p.x} ${p.y})`);
    };
    if (reduced || !active) {
      place(1);
      return;
    }
    const delay = DUR.cinematic * 1000 * 0.6;
    const dur = 2600;
    const t0 = performance.now() + delay;
    let raf = 0;
    const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
    const tick = (now: number) => {
      const f = Math.max(0, Math.min(1, (now - t0) / dur));
      place(ease(f));
      if (f < 1) raf = requestAnimationFrame(tick);
    };
    place(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [d, active, reduced]);

  return (
    <>
      <path ref={pathRef} d={d} fill="none" stroke="none" />
      <g ref={dotRef} transform={`translate(${start[0]} ${start[1]})`} pointerEvents="none">
        <circle r={13} fill={AMBER} opacity={0.5} filter={glow} />
        <circle r={6.5} fill={GLACIER} stroke={INK} strokeWidth={2} />
      </g>
    </>
  );
}

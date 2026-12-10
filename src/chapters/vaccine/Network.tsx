import { useId, type CSSProperties } from "react";
import { motion } from "motion/react";
import { curveCatmullRom, line } from "d3";
import { fmt } from "../../i18n/I18n";
import { NODE_NAMES, type Lang } from "../../i18n/strings";
import { DUR, EASE } from "../../motion/tokens";
import { cn } from "../../ui/cn";
import {
  ACCENT,
  COLS,
  DEMAND,
  EDGES,
  GLACIER,
  INK,
  KIND,
  MIN_CUT,
  MIST,
  POM,
  SINK,
  TOTAL_DEMAND,
  ekey,
  pipePath,
  type Flows,
  type NetLayout,
  type Pt,
} from "./model";
import { VACCINE_TEXT } from "./text";
import "./vaccine.css";

export interface Highlight {
  key: string;
  back: boolean;
}

/**
 * The cold chain as glass pipes: stroke width is capacity, the accent fill is flow, moving dots are doses
 * (denser where more flows). Saturated pipes frost white. Regions fill a demand ring.
 */
export function Network({
  L,
  flows,
  mine,
  highlight,
  showCut,
  stuck,
  active,
  reduced,
  lang,
  total,
}: {
  L: NetLayout;
  /** flow drawn as the solid fill */
  flows: Flows;
  /** the reader's own flows, drawn as dashed Glacier lines (Compare) */
  mine?: Flows;
  highlight?: Highlight[];
  showCut?: boolean;
  stuck?: Map<string, number>;
  active: boolean;
  reduced: boolean;
  lang: Lang;
  total: number;
}) {
  const uid = useId().replace(/:/g, "");
  const T = VACCINE_TEXT[lang];
  const names = NODE_NAMES[lang];
  const k = (n: number) => T.k(fmt(lang, Math.round(n)));
  const h = L.orient === "h";
  const small = Math.min(L.w, L.h) < 380;

  const endA = (id: string): Pt => L.pos[id];
  const endB = (from: string, to: string): Pt => (to === SINK ? L.out[from] : L.pos[to]);

  const pipes = EDGES.map((e) => {
    const a = endA(e.from);
    const b = endB(e.from, e.to);
    const f = Math.max(0, flows.get(ekey(e.from, e.to)) ?? 0);
    const w = Math.max(3, e.cap * L.k);
    return {
      e,
      key: ekey(e.from, e.to),
      a,
      b,
      d: pipePath(a, b, L.orient),
      f,
      w,
      sat: f >= e.cap - 0.01 && f > 0,
    };
  });

  const regionIn = (id: string) => flows.get(ekey(id, SINK)) ?? 0;
  const glow = Math.min(1, total / TOTAL_DEMAND);
  const hl = new Map((highlight ?? []).map((x, i) => [x.key, { ...x, i }]));

  // The min cut as a dashed glass blade through the cut pipes' midpoints.
  const cutPts = MIN_CUT.map((e) => {
    const a = endA(e.from);
    const b = endB(e.from, e.to);
    return [(a.x + b.x) / 2, (a.y + b.y) / 2] as [number, number];
  }).sort((p, q) => (h ? p[1] - q[1] : p[0] - q[0]));
  const bladePts: [number, number][] = h
    ? [[cutPts[0][0] - 12, 8], ...cutPts, [cutPts[cutPts.length - 1][0] + 12, L.h - 8]]
    : [[8, cutPts[0][1] - 12], ...cutPts, [L.w - 8, cutPts[cutPts.length - 1][1] + 12]];
  const blade = line().curve(curveCatmullRom.alpha(0.5))(bladePts) ?? "";
  const cutTotal = MIN_CUT.reduce((s, e) => s + e.cap, 0);

  return (
    <>
      <svg
        width={L.w}
        height={L.h}
        className={cn("absolute inset-0 block", !active && "vx-paused")}
        role="img"
        aria-label={T.svgAria(k(total))}
      >
        <defs>
          <filter id={`${uid}-frost`} x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
          <filter id={`${uid}-glow`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <linearGradient id={`${uid}-people`} x1={h ? "1" : "0"} y1={h ? "0" : "1"} x2="0" y2="0">
            <stop offset="0" stopColor={ACCENT} stopOpacity="0.55" />
            <stop offset="1" stopColor={ACCENT} stopOpacity="0" />
          </linearGradient>
          <clipPath id={`${uid}-cut`}>
            <motion.rect
              x={0}
              y={0}
              initial={false}
              animate={
                h ? { width: L.w, height: showCut ? L.h : 0 } : { width: showCut ? L.w : 0, height: L.h }
              }
              transition={{ duration: reduced ? 0 : DUR.cinematic, ease: EASE.inOut }}
            />
          </clipPath>
        </defs>

        {/* People: a soft glow on the far edge that brightens with every delivered dose */}
        <motion.rect
          x={h ? L.w - 90 : 0}
          y={h ? 0 : L.h - 90}
          width={h ? 90 : L.w}
          height={h ? L.h : 90}
          fill={`url(#${uid}-people)`}
          initial={false}
          animate={{ opacity: 0.15 + 0.85 * glow }}
          transition={{ duration: DUR.slow, ease: EASE.out }}
        />
        <text
          x={h ? L.w - 10 : L.w - 10}
          y={h ? 18 : L.h - 10}
          textAnchor="end"
          fontSize={12}
          fill={GLACIER}
          className="t-data"
        >
          {names[SINK]} {k(total)}
        </text>

        {/* Glass tubes */}
        {pipes.map((p) => (
          <g key={p.key}>
            {p.sat && (
              <path
                d={p.d}
                fill="none"
                stroke={GLACIER}
                strokeOpacity={0.22}
                strokeWidth={p.w + 7}
                filter={`url(#${uid}-frost)`}
              />
            )}
            <path
              d={p.d}
              fill="none"
              stroke={GLACIER}
              strokeOpacity={p.sat ? 0.85 : 0.2}
              strokeWidth={p.w + 2.5}
              style={{ transition: "stroke-opacity var(--base) var(--ease-out)" }}
            />
            <path d={p.d} fill="none" stroke={INK} strokeOpacity={0.92} strokeWidth={p.w} />
            <path
              d={p.d}
              fill="none"
              stroke={GLACIER}
              strokeOpacity={0.05}
              strokeWidth={p.w * 0.35}
              transform={h ? `translate(0 ${-p.w * 0.22})` : `translate(${-p.w * 0.22} 0)`}
            />
          </g>
        ))}

        {/* Path highlight (Watch) */}
        {pipes.map((p) => {
          const x = hl.get(p.key);
          if (!x) return null;
          return (
            <g key={`hl-${p.key}`}>
              <path
                d={p.d}
                fill="none"
                stroke={x.back ? GLACIER : ACCENT}
                strokeOpacity={0.35}
                strokeWidth={p.w + 10}
                filter={`url(#${uid}-glow)`}
              />
              <motion.path
                d={p.d}
                fill="none"
                stroke={x.back ? GLACIER : ACCENT}
                strokeWidth={2}
                strokeDasharray={x.back ? "5 5" : undefined}
                initial={{ pathLength: reduced ? 1 : 0, opacity: reduced ? 0 : 1 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  duration: reduced ? DUR.quick : DUR.base,
                  delay: reduced ? 0 : x.i * 0.11,
                  ease: EASE.out,
                }}
              />
            </g>
          );
        })}

        {/* Flow fill and moving doses */}
        {pipes.map((p) => {
          const fw = p.f > 0 ? Math.max(1.5, p.w * (p.f / p.e.cap)) : 0;
          return (
            <g key={`f-${p.key}`}>
              <path
                className="vx-fill"
                d={p.d}
                fill="none"
                stroke={ACCENT}
                strokeOpacity={p.f > 0 ? 0.78 : 0}
                style={{ strokeWidth: fw }}
              />
            </g>
          );
        })}

        {/* The reader's split, as thin dashed Glacier lines (Compare) */}
        {mine &&
          pipes.map((p) => {
            const f = mine.get(p.key) ?? 0;
            if (f <= 0) return null;
            return (
              <path
                key={`m-${p.key}`}
                d={p.d}
                fill="none"
                stroke={GLACIER}
                strokeWidth={1.5}
                strokeOpacity={0.35 + 0.6 * (f / p.e.cap)}
                strokeDasharray="4 4"
              />
            );
          })}

        {/* Flow / capacity labels */}
        {!small &&
          pipes
            .filter((p) => p.e.to !== SINK)
            .map((p) => {
              const mx = (p.a.x + p.b.x) / 2;
              const my = (p.a.y + p.b.y) / 2;
              return (
                <text
                  key={`t-${p.key}`}
                  x={h ? mx : mx + p.w / 2 + 5}
                  y={h ? my - p.w / 2 - 6 : my + 3.5}
                  textAnchor={h ? "middle" : "start"}
                  fontSize={10.5}
                  className="t-data"
                  fill={p.sat ? GLACIER : MIST}
                  fillOpacity={p.sat ? 0.95 : 0.75}
                >
                  {fmt(lang, Math.round(p.f))}/{p.e.cap}
                </text>
              );
            })}

        {/* Min cut blade */}
        <g clipPath={`url(#${uid}-cut)`} aria-hidden>
          <path
            d={blade}
            fill="none"
            stroke={GLACIER}
            strokeOpacity={0.08}
            strokeWidth={16}
            strokeLinecap="round"
          />
          <path
            d={blade}
            fill="none"
            stroke={GLACIER}
            strokeOpacity={0.9}
            strokeWidth={1.6}
            strokeDasharray="7 6"
          />
          <text
            x={bladePts[0][0] + (h ? 10 : 0)}
            y={bladePts[0][1] + (h ? 14 : -6)}
            fontSize={12}
            fill={GLACIER}
            className="t-data"
          >
            {T.cut(k(cutTotal))}
          </text>
        </g>

        {/* Nodes */}
        {COLS.flat().map((id) => {
          const p = L.pos[id];
          const kind = KIND[id];
          const r = L.r;
          const st = stuck?.get(id) ?? 0;
          const labelBelow = h || kind === "source";
          return (
            <g key={id}>
              {st > 0 && (
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={r + 9}
                  fill={POM}
                  fillOpacity={0.18}
                  stroke={POM}
                  strokeOpacity={0.6}
                />
              )}
              {kind === "source" && (
                <>
                  <rect
                    x={p.x - r - 2}
                    y={p.y - r - 2}
                    width={2 * r + 4}
                    height={2 * r + 4}
                    rx={7}
                    fill="#13203D"
                    stroke={ACCENT}
                    strokeWidth={1.5}
                  />
                  {[-1, 0, 1].map((i) => (
                    <rect
                      key={i}
                      x={p.x + i * r * 0.55 - 2}
                      y={p.y - r * 0.5}
                      width={4}
                      height={r}
                      rx={2}
                      fill={ACCENT}
                    />
                  ))}
                </>
              )}
              {kind === "hub" && (
                <>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={r}
                    fill={INK}
                    stroke={GLACIER}
                    strokeOpacity={0.6}
                    strokeWidth={1.5}
                  />
                  <path
                    d={`M${p.x} ${p.y - r * 0.45} L${p.x + r * 0.45} ${p.y} L${p.x} ${p.y + r * 0.45} L${p.x - r * 0.45} ${p.y} Z`}
                    fill={GLACIER}
                    fillOpacity={0.8}
                  />
                </>
              )}
              {kind === "store" && (
                <>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={r}
                    fill={INK}
                    stroke={ACCENT}
                    strokeOpacity={0.75}
                    strokeWidth={1.5}
                  />
                  {[0, 60, 120].map((a) => {
                    const rad = (a * Math.PI) / 180;
                    const dx = Math.cos(rad) * r * 0.55;
                    const dy = Math.sin(rad) * r * 0.55;
                    return (
                      <line
                        key={a}
                        x1={p.x - dx}
                        y1={p.y - dy}
                        x2={p.x + dx}
                        y2={p.y + dy}
                        stroke={ACCENT}
                        strokeWidth={1.6}
                        strokeLinecap="round"
                      />
                    );
                  })}
                </>
              )}
              {kind === "region" && (
                <RegionRing
                  id={id}
                  p={p}
                  r={r}
                  got={regionIn(id)}
                  reduced={reduced}
                  label={T.region(names[id], k(regionIn(id)), k(DEMAND[id]))}
                  digit={!h}
                />
              )}

              {/* Labels */}
              {kind !== "region" && (
                <text
                  x={labelBelow ? p.x : p.x + r + 6}
                  y={labelBelow ? p.y + r + 16 : p.y - r - 4}
                  textAnchor={labelBelow ? "middle" : "start"}
                  fontSize={12}
                  fontWeight={600}
                  fill={GLACIER}
                  fillOpacity={0.88}
                >
                  {names[id]}
                </text>
              )}
              {kind === "region" && h && (
                <>
                  <text
                    x={p.x}
                    y={p.y + r + 18}
                    textAnchor="middle"
                    fontSize={11.5}
                    fontWeight={600}
                    fill={GLACIER}
                    fillOpacity={0.85}
                  >
                    {names[id]}
                  </text>
                  {!small && (
                    <text x={p.x + r + 10} y={p.y - r + 2} fontSize={10.5} className="t-data" fill={MIST}>
                      {fmt(lang, Math.round(regionIn(id)))}/{DEMAND[id]}
                    </text>
                  )}
                </>
              )}
              {st > 0 && (
                // Regions sit in a tight column, so their label goes beside the ring instead of above it.
                <text
                  x={kind === "region" && h ? p.x - r - 12 : p.x}
                  y={kind === "region" && h ? p.y + 3.5 : p.y - r - 14}
                  textAnchor={kind === "region" && h ? "end" : "middle"}
                  fontSize={10.5}
                  className="t-data"
                  fill={POM}
                >
                  {T.stuck(k(st))}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      {/* Moving doses live in their own composited layer, so the blurred glass below is not repainted every frame. */}
      <svg
        width={L.w}
        height={L.h}
        className={cn("pointer-events-none absolute inset-0 block", !active && "vx-paused")}
        style={{ willChange: "transform" }}
        aria-hidden
      >
        <defs>
          <mask id={`${uid}-nodes`}>
            <rect width={L.w} height={L.h} fill="#fff" />
            {COLS.flat().map((id) => (
              <circle key={id} cx={L.pos[id].x} cy={L.pos[id].y} r={L.r + 4} fill="#000" />
            ))}
          </mask>
        </defs>
        <g mask={`url(#${uid}-nodes)`}>
          {pipes.map((p) => {
            if (p.f <= 0) return null;
            const fw = Math.max(1.5, p.w * (p.f / p.e.cap));
            const gap = Math.round(Math.max(7, Math.min(48, 560 / Math.max(1, p.f))));
            const period = gap + 0.01;
            return (
              <path
                key={`d-${p.key}`}
                className={reduced ? undefined : "vx-flow"}
                d={p.d}
                fill="none"
                stroke="#E6FFFC"
                strokeOpacity={0.9}
                strokeWidth={Math.max(1.4, Math.min(4, fw * 0.4))}
                strokeLinecap="round"
                strokeDasharray={`0.01 ${gap}`}
                style={{ "--vx-to": `${-period}px`, animationDuration: `${period / 38}s` } as CSSProperties}
              />
            );
          })}
        </g>
      </svg>
    </>
  );
}

function RegionRing({
  id,
  p,
  r,
  got,
  reduced,
  label,
  digit,
}: {
  id: string;
  p: Pt;
  r: number;
  got: number;
  reduced: boolean;
  label: string;
  digit: boolean;
}) {
  const need = DEMAND[id];
  const frac = Math.min(1, got / need);
  const R = r + 5;
  return (
    <g>
      <title>{label}</title>
      <circle
        cx={p.x}
        cy={p.y}
        r={r * 0.82}
        fill={INK}
        stroke={GLACIER}
        strokeOpacity={0.35}
        strokeWidth={1.2}
      />
      <circle cx={p.x} cy={p.y} r={R} fill="none" stroke={GLACIER} strokeOpacity={0.12} strokeWidth={3} />
      <motion.circle
        cx={p.x}
        cy={p.y}
        r={R}
        fill="none"
        stroke={ACCENT}
        strokeWidth={3}
        strokeLinecap="round"
        transform={`rotate(-90 ${p.x} ${p.y})`}
        initial={false}
        animate={{ pathLength: frac, opacity: frac > 0 ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : DUR.slow, ease: EASE.out }}
      />
      {frac >= 0.999 && <circle cx={p.x} cy={p.y} r={r * 0.4} fill={ACCENT} />}
      {digit && frac < 0.999 && (
        <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize={11} fontWeight={650} fill={GLACIER}>
          {id.slice(1)}
        </text>
      )}
    </g>
  );
}

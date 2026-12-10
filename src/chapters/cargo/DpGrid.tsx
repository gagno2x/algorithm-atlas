import { memo } from "react";
import { motion } from "motion/react";
import { CARGO_NAMES, type Lang } from "../../i18n/strings";
import { DUR, EASE } from "../../motion/tokens";
import { COLORS, ITEMS, N, type WatchState } from "./model";
import { CARGO_TEXT } from "./text";

/**
 * The knapsack table as a compact heat-grid: rows are supplies, columns are space 0..C (×100 kg).
 * A cell's brightness is its value. Rows ignite left to right with a CSS stagger (no per-frame React state);
 * the traceback draws itself cell by cell.
 */
export const DpGrid = memo(function DpGrid({
  table,
  cap,
  state,
  width,
  lang,
  reduced,
}: {
  table: number[][];
  cap: number;
  state: WatchState;
  width: number;
  lang: Lang;
  reduced: boolean;
}) {
  const T = CARGO_TEXT[lang];
  const names = CARGO_NAMES[lang];
  const compact = width < 460;
  const labelW = compact ? 26 : Math.round(Math.min(156, Math.max(110, width * 0.24)));
  const headH = 18;
  const cols = cap + 1;
  const cw = (width - labelW - 2) / cols;
  const rh = Math.round(Math.max(11, Math.min(15, cw * 0.85)));
  const h = headH + N * rh + 2;
  const max = table[N][cap] || 1;
  const cx = (w: number) => labelW + w * cw + cw / 2;
  const cy = (i: number) => headH + (i - 1) * rh + rh / 2;

  const lit = (i: number) => i <= state.rows;
  const igniting = state.phase === "table" ? state.rows : -1;
  const tracePts = state.trace.map((c) => [cx(c.w), cy(c.i)] as const);
  const done = state.phase === "done";
  const stagger = reduced ? 0 : Math.min(18, 420 / cols);

  return (
    <svg width={width} height={h} role="img" aria-label={T.tableAria} className="block overflow-visible">
      <defs>
        <filter id="cargo-cell-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      {/* Column header: space in 100 kg steps */}
      {Array.from({ length: cols }, (_, w) =>
        w % 5 === 0 || w === cap ? (
          <text
            key={w}
            x={cx(w)}
            y={11}
            textAnchor="middle"
            className="t-data"
            fontSize={10}
            fill={w === cap ? COLORS.accent : COLORS.mist}
            fillOpacity={w === cap ? 1 : 0.7}
          >
            {w}
          </text>
        ) : null,
      )}

      {ITEMS.map((it, k) => {
        const i = k + 1;
        const active = state.activeRow === i;
        return (
          <g key={it.id}>
            {/* Row label */}
            <text
              x={compact ? labelW - 6 : 0}
              y={cy(i) + 3.5}
              textAnchor={compact ? "end" : "start"}
              fontSize={compact ? 10 : 11}
              className={compact ? "t-data" : undefined}
              fontWeight={active ? 650 : 550}
              fill={active ? COLORS.glacier : COLORS.mist}
              fillOpacity={active ? 1 : lit(i) ? 0.85 : 0.5}
              style={{ transition: "fill-opacity var(--base) var(--ease-out)" }}
            >
              {compact ? it.weight : names[it.id]}
            </text>
            {Array.from({ length: cols }, (_, w) => {
              const v = table[i][w];
              const on = lit(i);
              return (
                <g key={w}>
                  <rect
                    x={labelW + w * cw + 0.75}
                    y={headH + (i - 1) * rh + 0.75}
                    width={Math.max(1, cw - 1.5)}
                    height={rh - 1.5}
                    rx={2}
                    fill={COLORS.glacier}
                    fillOpacity={0.035}
                  />
                  <rect
                    x={labelW + w * cw + 0.75}
                    y={headH + (i - 1) * rh + 0.75}
                    width={Math.max(1, cw - 1.5)}
                    height={rh - 1.5}
                    rx={2}
                    fill={COLORS.accent}
                    fillOpacity={v === 0 ? 0.06 : 0.12 + 0.86 * (v / max)}
                    style={{
                      opacity: on ? 1 : 0,
                      transition: `opacity var(--base) var(--ease-out) ${igniting === i ? w * stagger : 0}ms`,
                    }}
                  />
                  {/* Dot: here, taking this supply beats leaving it */}
                  {active && state.phase === "table" && v > table[i - 1][w] && (
                    <circle cx={cx(w)} cy={cy(i)} r={1.5} fill={COLORS.ink} fillOpacity={0.75} />
                  )}
                </g>
              );
            })}
            {active && (
              <motion.rect
                layoutId="cargo-row"
                x={labelW - 1}
                y={headH + (i - 1) * rh - 0.5}
                width={width - labelW + 1}
                height={rh + 1}
                rx={3}
                fill="none"
                stroke={COLORS.glacier}
                strokeOpacity={0.45}
                strokeWidth={1}
                transition={{ duration: reduced ? 0 : DUR.base, ease: EASE.out }}
              />
            )}
          </g>
        );
      })}

      {/* Traceback: walk up from the last cell */}
      {tracePts.map((p, k) =>
        k === 0 ? null : (
          <motion.line
            key={`l${k}`}
            x1={tracePts[k - 1][0]}
            y1={tracePts[k - 1][1]}
            x2={p[0]}
            y2={p[1]}
            stroke={COLORS.glacier}
            strokeWidth={1.5}
            strokeLinecap="round"
            initial={{ pathLength: reduced ? 1 : 0, opacity: reduced ? 0 : 1 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: reduced ? DUR.quick : DUR.base, ease: EASE.out }}
          />
        ),
      )}
      {state.trace.map((c, k) => (
        <motion.rect
          key={`c${k}`}
          x={labelW + c.w * cw - 0.5}
          y={headH + (c.i - 1) * rh - 0.5}
          width={cw + 1}
          height={rh + 1}
          rx={3}
          fill={c.take ? COLORS.glacier : "none"}
          fillOpacity={c.take ? 0.9 : 0}
          stroke={COLORS.glacier}
          strokeWidth={1.4}
          initial={{ opacity: 0, scale: reduced ? 1 : 1.6 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          transition={{ duration: reduced ? DUR.quick : DUR.base, ease: EASE.out }}
        />
      ))}
      {(state.phase === "trace" || done) && (
        <motion.rect
          x={labelW + cap * cw - 2}
          y={headH + (N - 1) * rh - 2}
          width={cw + 4}
          height={rh + 4}
          rx={4}
          fill={COLORS.accent}
          filter="url(#cargo-cell-glow)"
          initial={{ opacity: 0 }}
          animate={{ opacity: done ? 0.9 : 0.5 }}
          transition={{ duration: DUR.slow, ease: EASE.out }}
          style={{ mixBlendMode: "screen" }}
        />
      )}
    </svg>
  );
});

import { useId } from "react";
import { motion } from "motion/react";
import { useI18n } from "../../i18n/I18n";
import { ROLE_COLOR, showNum } from "./core";
import type { Graph, GraphState } from "./algos/graphs";

const W = 600;
const H = 330;
const R = 19;

/** The graph itself: edges (arrows when directed, weights when weighted), nodes with role colours and badges. */
export function GraphView({ g, s }: { g: Graph; s: GraphState }) {
  const uid = useId().replace(/:/g, "");
  const px = (i: number) => ({ x: 30 + (g.pos[i].x / 100) * (W - 60), y: 28 + (g.pos[i].y / 100) * (H - 70) });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[440px]" role="img" aria-label={`graph with ${g.names.length} nodes`}>
      <defs>
        {["base", "compare", "path", "pivot", "swap", "frontier", "muted"].map((k) => (
          <marker key={k} id={`${uid}-a-${k}`} viewBox="0 0 10 10" refX={9} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={k === "base" ? "rgb(238 243 255 / .45)" : ROLE_COLOR[k as keyof typeof ROLE_COLOR]} />
          </marker>
        ))}
      </defs>
      {g.edges.map((e, i) => {
        const a = px(e.u);
        const b = px(e.v);
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const ux = dx / len;
        const uy = dy / len;
        const x1 = a.x + ux * R;
        const y1 = a.y + uy * R;
        const x2 = b.x - ux * (R + (g.directed ? 3 : 0));
        const y2 = b.y - uy * (R + (g.directed ? 3 : 0));
        const role = s.edgeRoles[i];
        const color = role ? ROLE_COLOR[role] : "rgb(238 243 255 / .3)";
        const mx = (a.x + b.x) / 2 - uy * 12;
        const my = (a.y + b.y) / 2 + ux * 12;
        return (
          <g key={i}>
            <motion.line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              animate={{ stroke: color, strokeWidth: role === "path" || role === "pivot" ? 4 : role === "muted" ? 1.2 : 2 }}
              transition={{ duration: 0.25 }}
              strokeLinecap="round"
              opacity={role === "muted" ? 0.45 : 1}
              markerEnd={g.directed ? `url(#${uid}-a-${role ?? "base"})` : undefined}
            />
            {g.weighted && (
              <g>
                <rect x={mx - 13} y={my - 10} width={26} height={19} rx={6} fill="#10182f" stroke="rgb(238 243 255 / .12)" />
                <text x={mx} y={my + 4} textAnchor="middle" fontSize={12} className="t-data" fill={role ? color : "#A7B3D1"}>
                  {e.w}
                </text>
              </g>
            )}
          </g>
        );
      })}
      {g.names.map((name, i) => {
        const { x, y } = px(i);
        const role = s.roles[i];
        const color = role ? ROLE_COLOR[role] : "rgb(238 243 255 / .55)";
        const badge = s.badge?.[i];
        return (
          <g key={i}>
            <motion.circle
              cx={x}
              cy={y}
              r={R}
              fill="#121a36"
              animate={{ stroke: color, strokeWidth: role ? 3 : 1.6 }}
              transition={{ duration: 0.25 }}
              style={{ filter: role === "active" ? `drop-shadow(0 0 10px ${color})` : undefined }}
            />
            <text x={x} y={y + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill="#EEF3FF">
              {name}
            </text>
            {badge != null && (
              <text x={x} y={y + R + 15} textAnchor="middle" fontSize={11.5} className="t-data" fill={role ? color : "#A7B3D1"}>
                {badge}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** Side panel: the queue / stack / priority queue, the output order, the running total. */
export function GraphAside({ s }: { s: GraphState }) {
  const { lang } = useI18n();
  return (
    <div className="flex flex-col gap-3">
      {s.list && (
        <div className="rounded-[14px] border border-glacier/10 bg-ink/35 p-3">
          <p className="t-small mb-2 text-mist">{s.list.label[lang]}</p>
          <div className="flex min-h-9 flex-wrap gap-1.5">
            {s.list.items.length === 0 && <span className="t-small text-mist/60">∅</span>}
            {s.list.items.map((it, k) => (
              <motion.span
                key={`${it}-${k}`}
                layout
                className="t-data rounded-[9px] border border-[#4F9DFF]/40 bg-[#4F9DFF]/12 px-2 py-1 text-[0.8rem] text-glacier"
              >
                {it}
              </motion.span>
            ))}
          </div>
        </div>
      )}
      {s.order && (
        <div className="rounded-[14px] border border-glacier/10 bg-ink/35 p-3">
          <p className="t-small mb-2 text-mist">{s.orderLabel?.[lang]}</p>
          <p className="t-data text-[0.9rem] text-glacier">{s.order.length ? s.order.join(" → ") : "—"}</p>
        </div>
      )}
      {s.table && (
        <div className="overflow-x-auto rounded-[14px] border border-glacier/10 bg-ink/35">
          <table className="t-data w-full border-collapse text-left text-[0.8rem]">
            <thead>
              <tr>
                {s.table.head.map((h, k) => (
                  <th key={k} scope="col" className="px-2.5 py-1.5 font-semibold text-mist">
                    {h[lang]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {s.table.rows.map((r, k) => (
                <tr key={k} className={s.table!.hi?.includes(k) ? "bg-[#FFD27A]/[0.10] text-[#FFE3A8]" : "text-glacier/90"}>
                  {r.map((c, j) => (
                    <td key={j} className="border-t border-glacier/[0.07] px-2.5 py-1">
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {s.total !== undefined && (
        <p className="t-small text-mist">
          {lang === "ru" ? "итог" : lang === "ka" ? "ჯამი" : "total"}: <span className="t-data text-[1.05rem] text-glacier">{showNum(s.total)}</span>
        </p>
      )}
    </div>
  );
}

/** Floyd–Warshall distance matrix. */
export function MatrixView({ g, s }: { g: Graph; s: GraphState }) {
  if (!s.matrix) return null;
  return (
    <table className="t-data border-separate border-spacing-1 text-[0.82rem]" aria-label="distance matrix">
      <thead>
        <tr>
          <th />
          {g.names.map((n) => (
            <th key={n} className="w-10 text-mist">
              {n}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {s.matrix.map((row, i) => (
          <tr key={i}>
            <th className="pr-1 text-mist">{g.names[i]}</th>
            {row.map((v, j) => {
              const role = s.matrixRoles?.[`${i},${j}`];
              return (
                <td
                  key={j}
                  className="h-9 w-10 rounded-[8px] border text-center text-glacier transition-colors duration-200"
                  style={{
                    borderColor: role ? ROLE_COLOR[role] : "rgb(238 243 255 / .1)",
                    background: role ? `color-mix(in srgb, ${ROLE_COLOR[role]} 20%, transparent)` : "rgb(238 243 255 / .03)",
                  }}
                >
                  {showNum(v)}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

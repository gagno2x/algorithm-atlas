import { motion } from "motion/react";
import { useI18n } from "../../i18n/I18n";
import { SPRING } from "../../motion/tokens";
import { ROLE_COLOR, type Role } from "./core";
import type { ArrayState } from "./algos/arrays";

const CELL = 44;

/** Bars for the main array, then auxiliary rows, open recursive calls and (for heap sort) the heap as a tree. */
export function ArrayView({ s }: { s: ArrayState }) {
  const { lang } = useI18n();
  const max = Math.max(1, ...s.a.map((v) => Math.abs(v)));
  const n = s.a.length;
  const inRange = (i: number) => !s.range || (i >= s.range[0] && i <= s.range[1]);
  const width = n * CELL;

  return (
    <div className="flex min-w-max flex-col gap-5">
      <div className="relative" style={{ width }}>
        <div className="flex items-end" style={{ height: 150 }}>
          {s.a.map((v, i) => {
            const role: Role | undefined = s.roles[i];
            const color = role ? ROLE_COLOR[role] : "rgb(238 243 255 / .32)";
            return (
              <div key={i} className="flex flex-col items-center justify-end" style={{ width: CELL, height: "100%", opacity: inRange(i) ? 1 : 0.28 }}>
                <span className="t-data mb-1 text-[0.78rem] text-glacier">{v}</span>
                <motion.div
                  className="w-[30px] rounded-t-[8px]"
                  animate={{ height: Math.max(6, (Math.abs(v) / max) * 118), backgroundColor: color }}
                  transition={SPRING}
                  style={{ boxShadow: role ? `0 0 18px ${color}55` : undefined }}
                />
              </div>
            );
          })}
        </div>
        <div className="flex border-t border-glacier/12">
          {s.a.map((_, i) => (
            <span key={i} className="t-data pt-1 text-center text-[0.7rem] text-mist/70" style={{ width: CELL }}>
              {i}
            </span>
          ))}
        </div>
        <Pointers ptr={s.ptr} />
        {s.calls && s.calls.length > 0 && (
          <div className="mt-2 flex flex-col gap-1" aria-label="call stack">
            {s.calls.map((c, d) => (
              <div key={d} className="relative h-2.5">
                <span
                  className="absolute top-0 h-full rounded-full border border-[var(--accent)]/50 bg-[var(--accent)]/12"
                  style={{ left: c.lo * CELL + 4, width: Math.max(1, c.hi - c.lo) * CELL - 8, opacity: 0.45 + (0.55 * (d + 1)) / s.calls!.length }}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {s.aux?.map((row, r) => (
        <div key={r} className="flex items-start gap-3">
          <span className="t-small w-12 shrink-0 pt-2.5 text-right text-mist">{row.label[lang]}</span>
          <div className="relative">
            <div className="flex gap-1">
              {row.values.map((v, i) => {
                const role = row.roles?.[i];
                return (
                  <div key={i} className="flex flex-col items-center">
                    <motion.span
                      className="t-data grid h-9 min-w-9 place-items-center rounded-[10px] border px-1.5 text-[0.85rem]"
                      animate={{
                        borderColor: role ? ROLE_COLOR[role] : "rgb(238 243 255 / .14)",
                        backgroundColor: role ? `color-mix(in srgb, ${ROLE_COLOR[role]} 18%, transparent)` : "rgb(238 243 255 / .04)",
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      {v ?? ""}
                    </motion.span>
                    {row.labels && <span className="t-data text-[0.66rem] text-mist/60">{row.labels[i]}</span>}
                  </div>
                );
              })}
            </div>
            {row.ptr && <Pointers ptr={row.ptr} cell={40} />}
          </div>
        </div>
      ))}

      {s.heap !== undefined && s.heap > 0 && <HeapTree a={s.a} size={s.heap} roles={s.roles} />}

      {s.stats && (
        <p className="t-small text-mist">
          {lang === "ru" ? "сравнений" : lang === "ka" ? "შედარება" : "comparisons"}: <span className="t-data text-glacier">{s.stats.comparisons}</span>
          <span className="mx-2 opacity-40">·</span>
          {lang === "ru" ? "записей" : lang === "ka" ? "ჩაწერა" : "writes"}: <span className="t-data text-glacier">{s.stats.writes}</span>
        </p>
      )}
    </div>
  );
}

function Pointers({ ptr, cell = CELL }: { ptr?: { i: number; label: string }[]; cell?: number }) {
  if (!ptr || ptr.length === 0) return null;
  // Pointers on the same index stack under each other.
  const seen = new Map<number, number>();
  return (
    <div className="relative h-7" aria-hidden>
      {ptr.map((p) => {
        const row = seen.get(p.i) ?? 0;
        seen.set(p.i, row + 1);
        return (
          <motion.span
            key={p.label}
            className="t-data absolute rounded-md bg-[var(--accent)]/20 px-1 text-[0.7rem] leading-4 font-semibold text-[var(--accent)]"
            initial={false}
            animate={{ left: p.i * cell + cell / 2, top: 4 + row * 15 }}
            transition={SPRING}
            style={{ translateX: "-50%" }}
          >
            ▲{p.label}
          </motion.span>
        );
      })}
    </div>
  );
}

/** Array-as-heap: node k has children 2k+1 and 2k+2. */
export function HeapTree({ a, size, roles }: { a: number[]; size: number; roles: Record<number, Role> }) {
  const depth = Math.max(1, Math.ceil(Math.log2(size + 1)));
  const W = Math.max(320, 2 ** (depth - 1) * 56);
  const H = depth * 62 + 10;
  const pos = (k: number) => {
    const d = Math.floor(Math.log2(k + 1));
    const first = 2 ** d - 1;
    const slots = 2 ** d;
    return { x: ((k - first + 0.5) / slots) * W, y: 26 + d * 62 };
  };
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="heap as a tree">
      {Array.from({ length: size }, (_, k) => k)
        .filter((k) => k > 0)
        .map((k) => {
          const p = pos(Math.floor((k - 1) / 2));
          const c = pos(k);
          return <line key={`e${k}`} x1={p.x} y1={p.y} x2={c.x} y2={c.y} stroke="rgb(238 243 255 / .18)" strokeWidth={1.5} />;
        })}
      {Array.from({ length: size }, (_, k) => {
        const { x, y } = pos(k);
        const role = roles[k];
        const color = role ? ROLE_COLOR[role] : "rgb(238 243 255 / .5)";
        return (
          <g key={k}>
            <circle cx={x} cy={y} r={17} fill="#141d3a" stroke={color} strokeWidth={2} />
            <text x={x} y={y + 4.5} textAnchor="middle" className="t-data" fontSize={12.5} fill="#EEF3FF">
              {a[k]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

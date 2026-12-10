import { motion } from "motion/react";
import { useI18n } from "../../i18n/I18n";
import { ROLE_COLOR } from "./core";
import type { GridState } from "./algos/grids";
import type { TimelineState } from "./algos/greedy";
import type { HuffState } from "./algos/greedy";
import { TreeView } from "./TreeView";

/** Tables (DP), boards (queens, sudoku) and mazes share this renderer. */
export function GridView({ s }: { s: GridState }) {
  const { lang } = useI18n();
  const cols = s.cells[0]?.length ?? 0;
  const size = s.square ? (cols > 6 ? 40 : 52) : 44;
  return (
    <div className="flex flex-wrap items-start gap-6">
      <table className="border-separate border-spacing-[3px]" aria-label="grid">
        {s.colLabels && (
          <thead>
            <tr>
              {s.rowLabels && <th />}
              {s.colLabels.map((c, j) => (
                <th key={j} className="t-data px-1 text-[0.72rem] font-normal text-mist/75">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {s.cells.map((row, r) => (
            <tr key={r}>
              {s.rowLabels && <th className="t-data pr-2 text-right text-[0.72rem] font-normal whitespace-nowrap text-mist/75">{s.rowLabels[r]}</th>}
              {row.map((v, c) => {
                const key = `${r},${c}`;
                const role = s.roles[key];
                const solid = s.solid?.[key];
                const dark = s.square && !s.solid && (r + c) % 2 === 1;
                return (
                  <motion.td
                    key={c}
                    className="t-data rounded-[9px] border text-center text-glacier"
                    style={{ width: size, height: size, minWidth: size, fontSize: v === "♛" ? 24 : 14, fontWeight: solid && v ? 800 : 500 }}
                    animate={{
                      borderColor: role ? ROLE_COLOR[role] : "rgb(238 243 255 / .1)",
                      backgroundColor: role
                        ? `color-mix(in srgb, ${ROLE_COLOR[role]} ${role === "muted" ? 10 : 22}%, transparent)`
                        : solid && !v
                          ? "rgb(4 8 20 / .85)"
                          : dark
                            ? "rgb(238 243 255 / .06)"
                            : "rgb(238 243 255 / .025)",
                    }}
                    transition={{ duration: 0.18 }}
                  >
                    {v}
                  </motion.td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {s.side?.map((sd, i) => (
        <div key={i} className="min-w-[9rem] rounded-[14px] border border-glacier/10 bg-ink/35 p-3">
          <p className="t-small mb-2 text-mist">{sd.label[lang]}</p>
          <div className="flex max-w-[16rem] flex-wrap gap-1.5">
            {sd.items.length === 0 && <span className="t-small text-mist/60">—</span>}
            {sd.items.map((it, k) => (
              <span key={k} className="t-data rounded-[8px] bg-glacier/8 px-2 py-0.5 text-[0.8rem] text-glacier">
                {it}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Intervals on a time axis; for meeting rooms each room is its own lane. */
export function TimelineView({ s }: { s: TimelineState }) {
  const { lang } = useI18n();
  const t0 = Math.min(...s.items.map((i) => i.s));
  const t1 = Math.max(...s.items.map((i) => i.e));
  const W = 560;
  const x = (t: number) => 34 + ((t - t0) / Math.max(1, t1 - t0)) * (W - 50);
  const lanes = s.rooms ? Math.max(1, ...s.rooms.map((r) => r + 1)) : s.items.length;
  const laneOf = (i: number) => (s.rooms ? (s.rooms[i] >= 0 ? s.rooms[i] : -1) : i);
  const H = 30 + (s.rooms ? Math.max(lanes, 1) + 1 : lanes) * 32 + 26;
  const pendingRow = s.rooms ? lanes : -1;
  const names = { chosen: { en: "chosen", ru: "выбрано", ka: "არჩეული" }, rooms: { en: "rooms", ru: "залов", ka: "დარბაზი" }, "free at": { en: "rooms free at", ru: "залы свободны в", ka: "დარბაზები თავისუფლდება" } } as Record<string, Record<string, string>>;
  return (
    <div className="flex flex-col gap-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[440px]" role="img" aria-label="timeline">
        {Array.from({ length: t1 - t0 + 1 }, (_, k) => t0 + k).map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={14} y2={H - 22} stroke="rgb(238 243 255 / .07)" />
            <text x={x(t)} y={H - 6} textAnchor="middle" fontSize={10.5} className="t-data" fill="#A7B3D1">
              {t}
            </text>
          </g>
        ))}
        {s.rooms &&
          Array.from({ length: lanes }, (_, r) => (
            <text key={r} x={4} y={30 + r * 32 + 16} fontSize={10.5} fill="#A7B3D1">
              R{r + 1}
            </text>
          ))}
        {s.marker !== undefined && <line x1={x(s.marker)} x2={x(s.marker)} y1={10} y2={H - 22} stroke="#F2C14E" strokeDasharray="4 4" strokeWidth={1.5} />}
        {s.items.map((it, i) => {
          const lane = laneOf(i);
          const row = lane >= 0 ? lane : pendingRow;
          const role = s.roles[i];
          const color = role ? ROLE_COLOR[role] : "rgb(238 243 255 / .4)";
          return (
            <motion.g key={i} initial={false} animate={{ y: 30 + row * 32 }} transition={{ type: "spring", stiffness: 300, damping: 30 }}>
              <rect x={x(it.s)} y={0} width={Math.max(8, x(it.e) - x(it.s))} height={22} rx={7} fill={`color-mix(in srgb, ${color} 26%, #10182f)`} stroke={color} strokeWidth={role ? 2 : 1} opacity={role === "muted" ? 0.4 : 1} />
              <text x={x(it.s) + 8} y={15} fontSize={11.5} fontWeight={700} fill="#EEF3FF">
                {it.label} <tspan className="t-data" fontWeight={400} fill="#A7B3D1">{it.s}–{it.e}</tspan>
              </text>
            </motion.g>
          );
        })}
      </svg>
      {s.side && (
        <p className="t-small flex flex-wrap gap-x-5 text-mist">
          {s.side.map((sd) => (
            <span key={sd.label}>
              {names[sd.label]?.[lang] ?? sd.label}: <span className="t-data text-glacier">{sd.value}</span>
            </span>
          ))}
        </p>
      )}
    </div>
  );
}

export function HuffmanView({ s }: { s: HuffState }) {
  const { lang } = useI18n();
  return (
    <div className="flex flex-col gap-4">
      <TreeView roots={s.forest} roles={s.roles} edgeLabels label="Huffman forest" />
      {s.codes && (
        <div className="flex flex-wrap gap-2">
          {s.codes.map((c) => (
            <span key={c.ch} className="t-data rounded-[10px] border border-glacier/12 bg-glacier/5 px-2.5 py-1 text-[0.82rem] text-glacier">
              {c.ch === " " ? "␣" : c.ch} <span className="text-mist">×{c.freq}</span> → <span className="text-[#C3A6FF]">{c.code}</span>
            </span>
          ))}
        </div>
      )}
      {s.bits && (
        <p className="t-small text-mist">
          {lang === "ru" ? "битов" : lang === "ka" ? "ბიტი" : "bits"}: <span className="t-data text-glacier">{s.bits.huff}</span> vs <span className="t-data">{s.bits.fixed}</span>
        </p>
      )}
    </div>
  );
}

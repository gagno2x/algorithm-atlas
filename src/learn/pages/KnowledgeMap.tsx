import { useMemo, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { useI18n } from "../../i18n/I18n";
import { href } from "../../router";
import { cn } from "../../ui/cn";
import { AREAS, TOPIC_BY_ID, TOPICS, topicDone, unlocks } from "../content";
import { useLearnProgress } from "../progress";
import { UI } from "../ui";

const NW = 158;
const NH = 38;
const COL = 196;
const ROW = 48;
const LANE_PAD = 26;
const LEFT = 150;

/** Prerequisite depth of every topic (topics without prerequisites are depth 0). */
export function depths(): Record<string, number> {
  const memo: Record<string, number> = {};
  const visit = (id: string, stack: Set<string>): number => {
    if (id in memo) return memo[id];
    if (stack.has(id)) return 0;
    stack.add(id);
    const t = TOPIC_BY_ID[id];
    const d = t ? Math.max(-1, ...t.prereqs.filter((p) => TOPIC_BY_ID[p]).map((p) => visit(p, stack))) + 1 : 0;
    stack.delete(id);
    return (memo[id] = d);
  };
  TOPICS.forEach((t) => visit(t.id, new Set()));
  return memo;
}

/**
 * Swimlanes by area, columns by prerequisite depth. Selecting a topic lights its prerequisites (incoming)
 * and the topics it opens (outgoing); everything else dims.
 */
export function KnowledgeMap() {
  const { lang } = useI18n();
  const u = UI[lang];
  const prog = useLearnProgress();
  const [sel, setSel] = useState<string | null>(null);

  const layout = useMemo(() => {
    const d = depths();
    const pos: Record<string, { x: number; y: number }> = {};
    const lanes: { id: string; y: number; h: number }[] = [];
    let y = 0;
    for (const a of AREAS) {
      const ts = TOPICS.filter((t) => t.area === a.id);
      if (!ts.length) continue;
      const byCol: Record<number, string[]> = {};
      ts.forEach((t) => (byCol[d[t.id]] ??= []).push(t.id));
      const rows = Math.max(...Object.values(byCol).map((c) => c.length));
      const h = rows * ROW + LANE_PAD * 2 - (ROW - NH);
      Object.entries(byCol).forEach(([c, ids]) => ids.forEach((id, i) => (pos[id] = { x: LEFT + Number(c) * COL, y: y + LANE_PAD + i * ROW })));
      lanes.push({ id: a.id, y, h });
      y += h + 12;
    }
    const W = LEFT + (Math.max(0, ...Object.values(d)) + 1) * COL;
    return { pos, lanes, W, H: y };
  }, []);

  const related = useMemo(() => {
    if (!sel) return null;
    const t = TOPIC_BY_ID[sel];
    return new Set([sel, ...t.prereqs, ...unlocks(sel).map((x) => x.id)]);
  }, [sel]);

  const edges = TOPICS.flatMap((t) => t.prereqs.filter((p) => layout.pos[p]).map((p) => ({ from: p, to: t.id })));
  const selected = sel ? TOPIC_BY_ID[sel] : null;

  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="glass-stack overflow-auto rounded-[24px]" style={{ maxHeight: "min(78vh, 900px)" }}>
        <div className="relative" style={{ width: layout.W, height: layout.H }}>
          {layout.lanes.map((l) => {
            const a = AREAS.find((x) => x.id === l.id)!;
            return (
              <div key={l.id} className="absolute inset-x-0 border-b border-glacier/[0.06]" style={{ top: l.y, height: l.h }}>
                <span className="t-small sticky left-0 z-10 flex h-full w-[136px] items-start bg-gradient-to-r from-[#10182f] via-[#10182f]/95 to-transparent px-4 pt-6 font-semibold" style={{ color: a.accent }}>
                  {a.title[lang]}
                </span>
              </div>
            );
          })}
          <svg className="pointer-events-none absolute inset-0" width={layout.W} height={layout.H} aria-hidden>
            {edges.map(({ from, to }) => {
              const a = layout.pos[from];
              const b = layout.pos[to];
              const on = sel && (from === sel || to === sel);
              const x1 = a.x + NW;
              const y1 = a.y + NH / 2;
              const x2 = b.x;
              const y2 = b.y + NH / 2;
              const mx = (x1 + x2) / 2;
              return (
                <path
                  key={`${from}-${to}`}
                  d={x2 > x1 ? `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}` : `M${a.x + NW / 2},${a.y + NH} L${b.x + NW / 2},${b.y}`}
                  fill="none"
                  stroke={on ? (to === sel ? "#FFB23F" : "#5EE6C1") : "rgb(238 243 255 / .08)"}
                  strokeWidth={on ? 2 : 1.2}
                  style={{ transition: "stroke 200ms" }}
                />
              );
            })}
          </svg>
          {TOPICS.map((t) => {
            const p = layout.pos[t.id];
            const a = AREAS.find((x) => x.id === t.area)!;
            const done = topicDone(t, prog.solved);
            const dim = related && !related.has(t.id);
            const role = sel === t.id ? "sel" : selected?.prereqs.includes(t.id) ? "need" : related?.has(t.id) ? "open" : null;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSel(sel === t.id ? null : t.id)}
                aria-pressed={sel === t.id}
                className={cn(
                  "absolute flex items-center gap-1.5 rounded-[11px] border px-2.5 text-left text-[0.78rem] leading-tight font-semibold transition-[opacity,border-color,background] duration-200",
                  dim ? "opacity-30" : "opacity-100",
                )}
                style={
                  {
                    left: p.x,
                    top: p.y,
                    width: NW,
                    height: NH,
                    "--accent": a.accent,
                    borderColor: role === "sel" ? a.accent : role === "need" ? "#FFB23F" : role === "open" ? "#5EE6C1" : "rgb(238 243 255 / .12)",
                    background: role === "sel" ? `color-mix(in srgb, ${a.accent} 22%, #121a36)` : "#121a36",
                    color: "#EEF3FF",
                  } as CSSProperties
                }
              >
                <span className="size-1.5 shrink-0 rounded-full" style={{ background: done ? "#5EE6C1" : a.accent }} />
                <span className="line-clamp-2 min-w-0">{t.title[lang]}</span>
                {done && <Check size={12} strokeWidth={3} className="ml-auto shrink-0 text-[#5EE6C1]" />}
              </button>
            );
          })}
        </div>
      </div>
      <aside className="glass-stack flex flex-col gap-4 self-start rounded-[24px] p-5 xl:sticky xl:top-28" aria-live="polite">
        <AnimatePresence mode="wait">
          {selected ? (
            <motion.div key={selected.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <span className="t-h3">{selected.title[lang]}</span>
                <span className="t-small text-mist">{selected.summary[lang]}</span>
              </div>
              <MapList label={u.mapNeeds} tone="#FFB23F" ids={selected.prereqs} empty={u.noPrereqs} onPick={setSel} />
              <MapList label={u.mapUnlocks} tone="#5EE6C1" ids={unlocks(selected.id).map((x) => x.id)} empty="—" onPick={setSel} />
              <a href={href("learn", selected.id)} className="btn btn-seed self-start">
                {u.mapOpen}
                <ArrowRight size={17} />
              </a>
            </motion.div>
          ) : (
            <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="t-body text-mist">
              {u.mapHint}
            </motion.p>
          )}
        </AnimatePresence>
      </aside>
    </div>
  );
}

function MapList({ label, tone, ids, empty, onPick }: { label: string; tone: string; ids: string[]; empty: string; onPick: (id: string) => void }) {
  const { lang } = useI18n();
  return (
    <div className="flex flex-col gap-2">
      <span className="t-small font-semibold" style={{ color: tone }}>
        {label}
      </span>
      {ids.length ? (
        <div className="flex flex-wrap gap-1.5">
          {ids
            .filter((id) => TOPIC_BY_ID[id])
            .map((id) => (
              <button key={id} type="button" onClick={() => onPick(id)} className="t-small rounded-full border px-2.5 py-1 text-glacier transition-colors hover:bg-glacier/5" style={{ borderColor: `color-mix(in srgb, ${tone} 45%, transparent)` }}>
                {TOPIC_BY_ID[id].title[lang]}
              </button>
            ))}
        </div>
      ) : (
        <span className="t-small text-mist">{empty}</span>
      )}
    </div>
  );
}

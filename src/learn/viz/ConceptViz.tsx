import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { useI18n } from "../../i18n/I18n";
import type { L } from "../types";
import { ROLE_COLOR, tr, type Frame, type Role } from "./core";
import { Player, VizSelect } from "./Player";

/* ───────────── Class diagrams with real method lookup ───────────── */

export interface ClassDef {
  name: string;
  base?: string;
  abstract?: boolean;
  attrs: string[];
  methods: { name: string; abstract?: boolean; returns?: string }[];
  /** "has-a" links (composition): attribute name → class name. */
  has?: Record<string, string>;
}

interface ClassState {
  roles: Record<string, Role>;
  method?: string;
  result?: string;
}

/** Python-style attribute lookup: the object's class first, then up the base chain. */
export function lookup(classes: ClassDef[], cls: string, method: string): { chain: string[]; found: string | null; abstract: boolean } {
  const chain: string[] = [];
  let cur: ClassDef | undefined = classes.find((c) => c.name === cls);
  while (cur) {
    chain.push(cur.name);
    const m = cur.methods.find((x) => x.name === method);
    if (m) return { chain, found: cur.name, abstract: !!m.abstract };
    cur = classes.find((c) => c.name === cur!.base);
  }
  return { chain, found: null, abstract: false };
}

function traceLookup(classes: ClassDef[], cls: string, method: string): Frame<ClassState>[] {
  const { chain, found, abstract } = lookup(classes, cls, method);
  const frames: Frame<ClassState>[] = [{ state: { roles: { [cls]: "active" }, method }, say: tr(`Call obj.${method}() on an object of class ${cls}. Python looks for ${method} in the object's own class first.`, `Вызываем obj.${method}() у объекта класса ${cls}. Python сначала ищет ${method} в собственном классе объекта.`, `ვიძახებთ obj.${method}()-ს ${cls} კლასის ობიექტზე. Python ${method}-ს ჯერ ობიექტის საკუთარ კლასში ეძებს.`) }];
  chain.forEach((c, i) => {
    const hit = c === found;
    frames.push({
      state: { roles: { ...Object.fromEntries(chain.slice(0, i).map((x) => [x, "muted" as Role])), [c]: hit ? (abstract ? "swap" : "found") : "compare" }, method },
      say: hit
        ? abstract
          ? tr(`${c} declares ${method} as abstract: there is no body to run. Calling it raises an error — subclasses must override it.`, `${c} объявляет ${method} абстрактным: тела нет. Вызов приводит к ошибке — подклассы обязаны его переопределить.`, `${c} ${method}-ს აბსტრაქტულად აცხადებს: სხეული არ აქვს. გამოძახება შეცდომას იძლევა — ქვეკლასებმა უნდა გადაფარონ.`)
          : tr(`Found ${method} in ${c}${c === cls ? "" : " (inherited)"}: this version runs.`, `Нашли ${method} в ${c}${c === cls ? "" : " (унаследован)"}: выполняется эта версия.`, `${method} ვიპოვეთ ${c}-ში${c === cls ? "" : " (მემკვიდრეობით)"}: ეს ვერსია სრულდება.`)
        : tr(`${c} has no ${method}: move up to its base class.`, `В ${c} нет ${method}: поднимаемся к базовому классу.`, `${c}-ს ${method} არ აქვს: საბაზო კლასისკენ ავდივართ.`),
    });
  });
  if (!found) frames.push({ state: { roles: Object.fromEntries(chain.map((x) => [x, "muted" as Role])), method }, say: tr(`Reached the top without finding ${method}: AttributeError.`, `Дошли до вершины и не нашли ${method}: AttributeError.`, `ზედა დონემდე მივედით და ${method} ვერ ვიპოვეთ: AttributeError.`) });
  return frames;
}

export function ClassViz({ classes, calls }: { classes: ClassDef[]; calls: { cls: string; method: string }[] }) {
  const { lang } = useI18n();
  const [pick, setPick] = useState("0");
  const call = calls[Number(pick)] ?? calls[0];
  const frames = useMemo(() => traceLookup(classes, call.cls, call.method), [classes, call]);
  // Layout: depth = number of bases above; siblings spread horizontally.
  const depth = (c: ClassDef): number => (c.base ? 1 + depth(classes.find((x) => x.name === c.base)!) : 0);
  const levels: ClassDef[][] = [];
  classes.forEach((c) => (levels[depth(c)] ??= []).push(c));
  const W = 720;
  const BW = 190;
  const pos: Record<string, { x: number; y: number; h: number }> = {};
  levels.forEach((row, d) =>
    row.forEach((c, i) => {
      const h = 46 + (c.attrs.length + c.methods.length) * 17;
      pos[c.name] = { x: ((i + 0.5) / row.length) * W - BW / 2, y: 16 + d * 170, h };
    }),
  );
  const H = 16 + levels.length * 170;
  return (
    <Player
      label="class diagram"
      frames={frames}
      baseMs={1100}
      roles={["active", "compare", "found", "swap"]}
      input={<VizSelect label={lang === "ru" ? "Вызов" : lang === "ka" ? "გამოძახება" : "Call"} value={pick} onChange={setPick} options={calls.map((c, i) => ({ id: String(i), label: `${c.cls}().${c.method}()` }))} />}
      render={(s) => (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[520px]" role="img" aria-label="class hierarchy">
          <defs>
            <marker id="inh" viewBox="0 0 12 12" refX={11} refY={6} markerWidth={11} markerHeight={11} orient="auto">
              <path d="M1 1 L11 6 L1 11 z" fill="#10182f" stroke="rgb(238 243 255 / .55)" />
            </marker>
            <marker id="has" viewBox="0 0 12 12" refX={1} refY={6} markerWidth={11} markerHeight={11} orient="auto">
              <path d="M1 6 L6 2 L11 6 L6 10 z" fill="#C3A6FF" />
            </marker>
          </defs>
          {classes.map((c) =>
            c.base && pos[c.base] ? (
              <line key={`i-${c.name}`} x1={pos[c.name].x + BW / 2} y1={pos[c.name].y} x2={pos[c.base].x + BW / 2} y2={pos[c.base].y + pos[c.base].h} stroke="rgb(238 243 255 / .45)" strokeWidth={1.6} markerEnd="url(#inh)" />
            ) : null,
          )}
          {classes.flatMap((c) =>
            Object.entries(c.has ?? {}).map(([attr, target]) =>
              pos[target] ? (
                <g key={`h-${c.name}-${attr}`}>
                  <line x1={pos[c.name].x + BW} y1={pos[c.name].y + 30} x2={pos[target].x} y2={pos[target].y + 30} stroke="#C3A6FF" strokeDasharray="5 4" strokeWidth={1.5} markerStart="url(#has)" />
                  <text x={(pos[c.name].x + BW + pos[target].x) / 2} y={pos[c.name].y + 22} textAnchor="middle" fontSize={11} fill="#C3A6FF">
                    {attr}
                  </text>
                </g>
              ) : null,
            ),
          )}
          {classes.map((c) => {
            const p = pos[c.name];
            const role = s.roles[c.name];
            const color = role ? ROLE_COLOR[role] : "rgb(238 243 255 / .3)";
            return (
              <motion.g key={c.name} animate={{ opacity: role === "muted" ? 0.55 : 1 }}>
                <rect x={p.x} y={p.y} width={BW} height={p.h} rx={12} fill="#121a36" stroke={color} strokeWidth={role ? 2.5 : 1.3} />
                <text x={p.x + BW / 2} y={p.y + 22} textAnchor="middle" fontSize={14} fontWeight={700} fill="#EEF3FF" fontStyle={c.abstract ? "italic" : undefined}>
                  {c.abstract ? `«abstract» ${c.name}` : c.name}
                </text>
                <line x1={p.x} x2={p.x + BW} y1={p.y + 32} y2={p.y + 32} stroke="rgb(238 243 255 / .14)" />
                {c.attrs.map((a, i) => (
                  <text key={a} x={p.x + 12} y={p.y + 49 + i * 17} fontSize={12} className="code-font" fill="#A7B3D1">
                    {a}
                  </text>
                ))}
                {c.methods.map((m, i) => {
                  const hit = s.method === m.name && role && role !== "muted";
                  return (
                    <text key={m.name} x={p.x + 12} y={p.y + 49 + (c.attrs.length + i) * 17} fontSize={12} className="code-font" fill={hit ? color : "#EEF3FF"} fontStyle={m.abstract ? "italic" : undefined} fontWeight={hit ? 700 : 400}>
                      {m.name}(){m.returns ? ` → ${m.returns}` : ""}
                    </text>
                  );
                })}
              </motion.g>
            );
          })}
        </svg>
      )}
    />
  );
}

/* ───────────── Flows: requests through systems ───────────── */

export interface FlowDef {
  nodes: { id: string; label: string; sub?: L; x: number; y: number }[];
  steps: { from: string; to: string; msg: string; say: L }[];
}

interface FlowState {
  active: number;
}

export function FlowViz({ flow }: { flow: FlowDef }) {
  const { lang } = useI18n();
  const frames = useMemo<Frame<FlowState>[]>(() => flow.steps.map((st, i) => ({ state: { active: i }, say: st.say })), [flow]);
  const W = 720;
  const H = 300;
  const at = (id: string) => {
    const n = flow.nodes.find((x) => x.id === id)!;
    return { x: 20 + (n.x / 100) * (W - 40), y: 24 + (n.y / 100) * (H - 60) };
  };
  return (
    <Player
      label="flow"
      frames={frames}
      baseMs={1500}
      render={(s) => {
        const st = flow.steps[s.active];
        const a = at(st.from);
        const b = at(st.to);
        const visited = new Set(flow.steps.slice(0, s.active + 1).flatMap((x) => [x.from, x.to]));
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[520px]" role="img" aria-label="request flow">
            {flow.steps.slice(0, s.active).map((x, i) => {
              const p = at(x.from);
              const q = at(x.to);
              return <line key={i} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="rgb(238 243 255 / .12)" strokeWidth={2} />;
            })}
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--accent)" strokeWidth={2.5} strokeDasharray="6 6" />
            {flow.nodes.map((n) => {
              const p = at(n.id);
              const on = n.id === st.from || n.id === st.to;
              return (
                <g key={n.id}>
                  <rect x={p.x - 66} y={p.y - 24} width={132} height={48} rx={14} fill="#121a36" stroke={on ? "var(--accent)" : visited.has(n.id) ? "rgb(238 243 255 / .35)" : "rgb(238 243 255 / .16)"} strokeWidth={on ? 2.4 : 1.3} />
                  <text x={p.x} y={p.y + (n.sub ? -3 : 5)} textAnchor="middle" fontSize={13} fontWeight={700} fill="#EEF3FF">
                    {n.label}
                  </text>
                  {n.sub && (
                    <text x={p.x} y={p.y + 14} textAnchor="middle" fontSize={10.5} fill="#A7B3D1">
                      {n.sub[lang]}
                    </text>
                  )}
                </g>
              );
            })}
            <motion.g key={s.active} initial={{ x: a.x, y: a.y, opacity: 0 }} animate={{ x: b.x, y: b.y, opacity: 1 }} transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}>
              <rect x={-Math.min(300, 16 + Math.min(40, st.msg.length) * 7.2) / 2} y={-13} width={Math.min(300, 16 + Math.min(40, st.msg.length) * 7.2)} height={26} rx={9} fill="color-mix(in srgb, var(--accent) 30%, #0f1730)" stroke="var(--accent)" />
              <text y={4.5} textAnchor="middle" fontSize={11.5} className="code-font" fill="#EEF3FF">
                {st.msg.length > 40 ? st.msg.slice(0, 39) + "…" : st.msg}
              </text>
            </motion.g>
          </svg>
        );
      }}
    />
  );
}

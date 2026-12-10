import { useMemo, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { Shuffle } from "lucide-react";
import { useI18n } from "../i18n/I18n";
import { useReducedMotion } from "../motion/hooks";
import { DUR, EASE } from "../motion/tokens";
import { Button } from "../ui/Button";
import { cn } from "../ui/cn";
import { Slider } from "../ui/Slider";
import { Player, VizField } from "../learn/viz/Player";
import { parseNumbers, tr } from "../learn/viz/core";
import type { L } from "../learn/types";
import {
  BRESENHAM_CODE,
  EUCLID_CODE,
  FLOYD_CODE,
  HANOI_CODE,
  KADANE_CODE,
  KMP_CODE,
  MAJORITY_CODE,
  NEWTON_CODE,
  PEG_NAMES,
  SHUFFLE_CODE,
  SIEVE_CODE,
  fmtX,
  sub,
  traceEuclid,
  traceFloyd,
  traceHanoi,
  traceKadane,
  traceKmp,
  traceLine,
  traceMajority,
  traceNewton,
  traceShuffle,
  traceSieve,
  type EuclidState,
  type FloydState,
  type HanoiState,
  type KadaneState,
  type KmpState,
  type LineState,
  type MajorityState,
  type NewtonState,
  type ShuffleState,
  type SieveState,
} from "./traces";

const GLACIER = "#EEF3FF";
const MIST = "#A7B3D1";
const INK = "#0F1730";
const GOOD = "#5EE6C1";
const WARN = "#FFB23F";
const BAD = "#F24E6E";
const ACCENT = "var(--accent)";

const W = {
  a: tr("a", "a", "a"),
  b: tr("b", "b", "b"),
  n: tr("n", "n", "n"),
  s: tr("s (number)", "s (число)", "s (რიცხვი)"),
  disks: tr("disks", "дисков", "დისკო"),
  cards: tr("cards", "карт", "ბარათი"),
  again: tr("Shuffle again", "Перемешать заново", "თავიდან არევა"),
  tail: tr("tail length μ", "длина хвоста μ", "კუდის სიგრძე μ"),
  loop: tr("loop length λ", "длина петли λ", "მარყუჟის სიგრძე λ"),
  votes: tr("letters (a majority wins)", "буквы (большинство побеждает)", "ასოები (უმრავლესობა იმარჯვებს)"),
  numbers: tr("numbers", "числа", "რიცხვები"),
  text: tr("text", "текст", "ტექსტი"),
  pattern: tr("pattern", "образец", "ნიმუში"),
  from: tr("from x, y", "от x, y", "საიდან x, y"),
  to: tr("to x, y", "до x, y", "სადამდე x, y"),
  candidate: tr("candidate", "кандидат", "კანდიდატი"),
  votesLabel: tr("votes", "голоса", "ხმები"),
  correct: tr("correct digits", "верных цифр", "სწორი ციფრი"),
  label: tr("Step-by-step animation", "Пошаговая анимация", "ნაბიჯ-ნაბიჯ ანიმაცია"),
};

function useL() {
  const { lang } = useI18n();
  return (l: L) => l[lang];
}

const clampInt = (v: string, lo: number, hi: number, fallback: number) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) && n >= lo && n <= hi ? n : fallback;
};

function Stage({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto flex w-full max-w-[680px] items-center justify-center", className)}>{children}</div>;
}

/* ===================================================================== Euclid */

const STEP_HUES = ["#7C6CFF", "#4F9DFF", "#5EE6C1", "#FFB23F", "#FF8FB1", "#C3A6FF", "#F24E6E"];

function EuclidView({ s }: { s: EuclidState }) {
  const reduced = useReducedMotion();
  const scale = Math.min(600 / s.W, 300 / s.H);
  const w = s.W * scale;
  const h = s.H * scale;
  const lastStep = s.squares.length ? s.squares[s.squares.length - 1].step : 0;
  return (
    <Stage>
      <svg viewBox={`-4 -4 ${w + 8} ${h + 8}`} className="w-full" style={{ maxHeight: 320 }} role="img" aria-label={`${s.W} × ${s.H}`}>
        <rect x={0} y={0} width={w} height={h} fill="none" stroke={GLACIER} strokeOpacity={0.35} strokeDasharray="4 4" />
        {s.squares.map((q, k) => {
          const final = s.g !== undefined && q.step === lastStep;
          const hue = STEP_HUES[(q.step - 1) % STEP_HUES.length];
          const px = q.s * scale;
          return (
            <motion.g
              key={k}
              initial={reduced ? false : { opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: DUR.base, ease: EASE.out, delay: reduced ? 0 : (k % 12) * 0.035 }}
              style={{ transformOrigin: `${q.x * scale + px / 2}px ${q.y * scale + px / 2}px` }}
            >
              <rect
                x={q.x * scale + 1}
                y={q.y * scale + 1}
                width={px - 2}
                height={px - 2}
                rx={Math.min(8, px / 6)}
                fill={hue}
                fillOpacity={final ? 0.55 : 0.18}
                stroke={hue}
                strokeOpacity={final ? 1 : 0.7}
                strokeWidth={final ? 2.2 : 1.4}
              />
              {px > 26 && (
                <text
                  x={q.x * scale + px / 2}
                  y={q.y * scale + px / 2}
                  dy="0.35em"
                  textAnchor="middle"
                  fontSize={Math.min(22, px / 3)}
                  fontWeight={700}
                  fill={GLACIER}
                  className="t-data"
                >
                  {q.s}
                </text>
              )}
            </motion.g>
          );
        })}
        {s.rest && (
          <rect
            x={s.rest.x * scale + 1}
            y={s.rest.y * scale + 1}
            width={Math.max(0, s.rest.w * scale - 2)}
            height={Math.max(0, s.rest.h * scale - 2)}
            fill={WARN}
            fillOpacity={0.08}
            stroke={WARN}
            strokeOpacity={0.8}
            strokeDasharray="5 4"
          />
        )}
      </svg>
    </Stage>
  );
}

export function EuclidDemo() {
  const t = useL();
  const [a, setA] = useState("1071");
  const [b, setB] = useState("462");
  const A = clampInt(a, 1, 9999, 1071);
  const B = clampInt(b, 1, 9999, 462);
  const frames = useMemo(() => traceEuclid(A, B), [A, B]);
  return (
    <Player
      frames={frames}
      code={EUCLID_CODE}
      label={t(W.label)}
      baseMs={1300}
      render={(s) => <EuclidView s={s} />}
      input={
        <>
          <VizField label={t(W.a)} value={a} onChange={setA} width="7rem" />
          <VizField label={t(W.b)} value={b} onChange={setB} width="7rem" />
        </>
      }
    />
  );
}

/* ===================================================================== Sieve */

function SieveView({ s }: { s: SieveState }) {
  const fresh = new Set(s.fresh);
  const cols = s.n > 60 ? 10 : 10;
  return (
    <Stage>
      <div className="grid w-full gap-1" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {Array.from({ length: s.n }, (_, k) => k + 1).map((i) => {
          const c = s.cells[i];
          const isP = s.p === i;
          const hot = fresh.has(i);
          return (
            <div
              key={i}
              className={cn(
                "t-data relative flex aspect-square items-center justify-center rounded-md text-[0.78rem] transition-colors duration-[var(--base)] sm:text-[0.85rem]",
                c === "prime" && "font-semibold text-ink",
                c === "open" && "text-glacier",
                c === "out" && !hot && "text-mist/35",
                hot && c === "out" && "text-glacier",
              )}
              style={{
                background:
                  c === "prime" ? (isP ? WARN : "var(--accent)") : hot ? "rgb(242 78 110 / .28)" : c === "open" ? "rgb(238 243 255 / .06)" : "transparent",
                boxShadow: isP ? `0 0 0 2px ${WARN}, 0 0 18px ${WARN}` : undefined,
              }}
            >
              {i}
              {c === "out" && i > 1 && (
                <span aria-hidden className="absolute inset-x-1.5 top-1/2 h-px" style={{ background: hot ? BAD : "rgb(167 179 209 / .35)" }} />
              )}
            </div>
          );
        })}
      </div>
    </Stage>
  );
}

export function SieveDemo() {
  const t = useL();
  const [n, setN] = useState(100);
  const frames = useMemo(() => traceSieve(n), [n]);
  return (
    <Player
      frames={frames}
      code={SIEVE_CODE}
      label={t(W.label)}
      baseMs={1400}
      render={(s) => <SieveView s={s} />}
      input={
        <div className="w-60">
          <Slider label={t(W.n)} value={n} min={30} max={150} step={10} onChange={setN} />
        </div>
      }
    />
  );
}

/* ===================================================================== Heron / Newton */

function NewtonView({ s }: { s: NewtonState }) {
  const f = (x: number) => x * x - s.s;
  const root = Math.sqrt(s.s);
  const last = s.xs.length - 1;
  // The window follows the run: it frames the previous guess and the root, so each step zooms in.
  const prev = s.xs[Math.max(0, last - 1)];
  const d = Math.max(Math.abs(prev - root), root * 1e-9);
  const xmin = root - d * 0.35;
  const xmax = root + d * 1.12;
  const ys = [f(xmin), f(xmax), 0];
  const ymin = Math.min(...ys);
  const ymax = Math.max(...ys);
  const VW = 600;
  const VH = 300;
  const X = (x: number) => 30 + ((x - xmin) / (xmax - xmin)) * (VW - 60);
  const Y = (y: number) => 24 + ((ymax - y) / (ymax - ymin || 1)) * (VH - 56);
  const curve = Array.from({ length: 81 }, (_, k) => {
    const x = xmin + (k / 80) * (xmax - xmin);
    return `${X(x).toFixed(1)},${Y(f(x)).toFixed(1)}`;
  }).join(" ");
  const zoom = (s.xs[0] * 1.12) / (xmax - xmin);
  return (
    <Stage>
      <svg viewBox={`0 0 ${VW} ${VH}`} className="w-full" role="img" aria-label={`y = x² − ${s.s}`}>
        <defs>
          <clipPath id="nw-clip">
            <rect x={20} y={10} width={VW - 40} height={VH - 30} />
          </clipPath>
        </defs>
        <g clipPath="url(#nw-clip)">
          <line x1={0} x2={VW} y1={Y(0)} y2={Y(0)} stroke={GLACIER} strokeOpacity={0.35} />
          <polyline points={curve} fill="none" stroke={GLACIER} strokeOpacity={0.75} strokeWidth={2} />
          {s.xs.slice(0, -1).map((x, k) => {
            const nx = s.xs[k + 1];
            const hot = k === last - 1;
            return (
              <g key={`${k}-${last}`} opacity={hot ? 1 : 0.35}>
                <line x1={X(x)} y1={Y(0)} x2={X(x)} y2={Y(f(x))} stroke={MIST} strokeDasharray="3 4" />
                <motion.line
                  initial={{ pathLength: hot ? 0 : 1 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: DUR.slow, ease: EASE.out }}
                  x1={X(x)}
                  y1={Y(f(x))}
                  x2={X(nx)}
                  y2={Y(0)}
                  stroke={ACCENT}
                  strokeWidth={hot ? 2.6 : 1.4}
                />
                <circle cx={X(x)} cy={Y(f(x))} r={4} fill={ACCENT} />
              </g>
            );
          })}
          <circle cx={X(root)} cy={Y(0)} r={4} fill={GOOD} />
          <circle cx={X(s.xs[last])} cy={Y(0)} r={6} fill="none" stroke={WARN} strokeWidth={2.4} />
        </g>
        <text x={X(root)} y={Y(0) + 22} textAnchor="middle" fontSize={13} fill={GOOD}>
          √{s.s}
        </text>
        <text x={X(s.xs[last])} y={Y(0) - 14} textAnchor="middle" fontSize={13} fontWeight={700} fill={WARN}>
          x{sub(last)}
        </text>
        <text x={VW - 24} y={28} textAnchor="end" fontSize={12} className="t-data" fill={MIST}>
          ×{zoom < 1000 ? zoom.toFixed(zoom < 10 ? 1 : 0) : zoom.toExponential(0)}
        </text>
      </svg>
    </Stage>
  );
}

function NewtonTable({ s }: { s: NewtonState }) {
  const t = useL();
  return (
    <div className="rounded-[14px] border border-glacier/10 bg-ink/40 p-3">
      <p className="t-small mb-2 text-mist">{t(W.correct)}</p>
      <ol className="code-font flex flex-col gap-1 text-[0.82rem]">
        {s.xs.map((x, k) => {
          const txt = fmtX(x);
          let seen = 0;
          let cut = 0;
          for (; cut < txt.length && seen < s.digits[k]; cut++) if (/\d/.test(txt[cut]) && !(seen === 0 && txt[cut] === "0")) seen++;
          return (
            <li key={k} className="flex justify-between gap-3">
              <span className="text-mist">x{sub(k)}</span>
              <span>
                <span style={{ color: GOOD }}>{txt.slice(0, cut)}</span>
                <span className="text-mist">{txt.slice(cut)}</span>
              </span>
              <span className="w-6 text-right text-mist">{s.digits[k]}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function NewtonDemo() {
  const t = useL();
  const [v, setV] = useState("10");
  const s = clampInt(v, 2, 100000, 10);
  const frames = useMemo(() => traceNewton(s), [s]);
  return (
    <Player
      frames={frames}
      code={NEWTON_CODE}
      label={t(W.label)}
      baseMs={1500}
      render={(st) => <NewtonView s={st} />}
      aside={(st) => <NewtonTable s={st} />}
      input={<VizField label={t(W.s)} value={v} onChange={setV} width="9rem" />}
    />
  );
}

/* ===================================================================== Hanoi */

function HanoiView({ s }: { s: HanoiState }) {
  const reduced = useReducedMotion();
  const VW = 600;
  const base = 230;
  const dh = Math.min(26, 150 / s.n);
  const pegX = [110, 300, 490];
  const where = new Map<number, [number, number]>();
  s.pegs.forEach((peg, p) => peg.forEach((d, h) => where.set(d, [p, h])));
  return (
    <Stage>
      <svg viewBox={`0 0 ${VW} 260`} className="w-full" role="img" aria-label="Tower of Hanoi">
        <rect x={20} y={base} width={VW - 40} height={6} rx={3} fill={GLACIER} fillOpacity={0.25} />
        {pegX.map((x, p) => (
          <g key={p}>
            <rect x={x - 3} y={base - dh * s.n - 30} width={6} height={dh * s.n + 30} rx={3} fill={GLACIER} fillOpacity={0.3} />
            <text x={x} y={base + 24} textAnchor="middle" fontSize={14} fontWeight={700} fill={MIST}>
              {PEG_NAMES[p]}
            </text>
          </g>
        ))}
        {[...where.entries()].map(([d, [p, h]]) => {
          const w = 30 + (d / s.n) * 140;
          const hot = s.moved === d;
          return (
            <motion.rect
              key={d}
              initial={false}
              animate={{ x: pegX[p] - w / 2, y: base - (h + 1) * dh }}
              transition={reduced ? { duration: 0 } : { duration: DUR.base, ease: EASE.inOut }}
              width={w}
              height={dh - 3}
              rx={(dh - 3) / 2}
              fill={STEP_HUES[(d - 1) % STEP_HUES.length]}
              fillOpacity={hot ? 0.95 : 0.55}
              stroke={hot ? GLACIER : "none"}
              strokeWidth={2}
            />
          );
        })}
        <text x={VW - 24} y={28} textAnchor="end" fontSize={14} className="t-data" fill={MIST}>
          {s.k} / {s.total}
        </text>
      </svg>
    </Stage>
  );
}

export function HanoiDemo() {
  const t = useL();
  const [n, setN] = useState(4);
  const frames = useMemo(() => traceHanoi(n), [n]);
  return (
    <Player
      frames={frames}
      code={HANOI_CODE}
      label={t(W.label)}
      baseMs={700}
      render={(s) => <HanoiView s={s} />}
      input={
        <div className="w-56">
          <Slider label={t(W.disks)} value={n} min={2} max={7} onChange={setN} />
        </div>
      }
    />
  );
}

/* ===================================================================== Fisher–Yates */

function ShuffleView({ s }: { s: ShuffleState }) {
  const reduced = useReducedMotion();
  return (
    <Stage className="min-h-[180px]">
      <div className="flex w-full flex-wrap justify-center gap-2">
        {s.a.map((v, k) => {
          const fixed = k >= s.fixedFrom;
          const isI = k === s.i;
          const isJ = k === s.j;
          return (
            <motion.div
              layout={!reduced}
              key={v}
              transition={{ duration: DUR.slow, ease: EASE.inOut }}
              className="flex flex-col items-center gap-1.5"
            >
              <div
                className="t-data flex h-20 w-12 items-center justify-center rounded-[10px] border text-lg font-bold sm:h-24 sm:w-14"
                style={{
                  background: fixed ? "rgb(94 230 193 / .14)" : "rgb(238 243 255 / .06)",
                  borderColor: isI ? WARN : isJ ? BAD : fixed ? "rgb(94 230 193 / .6)" : "rgb(238 243 255 / .14)",
                  boxShadow: isI || isJ ? `0 0 16px ${isI ? WARN : BAD}55` : undefined,
                  color: fixed ? GOOD : GLACIER,
                }}
              >
                {v}
              </div>
              <span className="t-data text-[0.7rem] text-mist">{isI ? "i" : isJ ? "j" : k}</span>
            </motion.div>
          );
        })}
      </div>
    </Stage>
  );
}

export function ShuffleDemo() {
  const t = useL();
  const [n, setN] = useState(8);
  const [seed, setSeed] = useState(7);
  const frames = useMemo(() => traceShuffle(n, seed), [n, seed]);
  return (
    <Player
      frames={frames}
      code={SHUFFLE_CODE}
      label={t(W.label)}
      baseMs={900}
      render={(s) => <ShuffleView s={s} />}
      input={
        <>
          <div className="w-52">
            <Slider label={t(W.cards)} value={n} min={4} max={10} onChange={setN} />
          </div>
          <Button variant="shuffle" onClick={() => setSeed((x) => x * 31 + 17)}>
            <Shuffle size={16} aria-hidden />
            {t(W.again)}
          </Button>
        </>
      }
    />
  );
}

/* ===================================================================== Floyd */

function FloydView({ s }: { s: FloydState }) {
  const reduced = useReducedMotion();
  const R = 30 + s.lam * 9;
  const gap = 58;
  const cx = 40 + s.mu * gap + R + 20;
  const cy = R + 40;
  const VW = cx + R + 50;
  const VH = 2 * R + 80;
  const pos = (i: number): [number, number] => {
    if (i < s.mu) return [cx - R - (s.mu - i) * gap, cy];
    const a = Math.PI + ((i - s.mu) / s.lam) * 2 * Math.PI;
    return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  };
  const n = s.mu + s.lam;
  const nodes = Array.from({ length: n }, (_, i) => i);
  const next = (i: number) => (i + 1 < n ? i + 1 : s.mu);
  const [sx, sy] = pos(s.slow);
  const [fx, fy] = pos(s.fast);
  const tr0 = reduced ? { duration: 0 } : { duration: DUR.base, ease: EASE.inOut };
  return (
    <Stage>
      <svg viewBox={`0 0 ${VW} ${VH}`} className="w-full" style={{ maxHeight: 340 }} role="img" aria-label="rho-shaped list">
        <defs>
          <marker id="fl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill={MIST} />
          </marker>
        </defs>
        {nodes.map((i) => {
          const [x1, y1] = pos(i);
          const [x2, y2] = pos(next(i));
          const d = Math.hypot(x2 - x1, y2 - y1) || 1;
          const ux = (x2 - x1) / d;
          const uy = (y2 - y1) / d;
          return (
            <line
              key={`e${i}`}
              x1={x1 + ux * 15}
              y1={y1 + uy * 15}
              x2={x2 - ux * 17}
              y2={y2 - uy * 17}
              stroke={MIST}
              strokeOpacity={0.6}
              strokeWidth={1.4}
              markerEnd="url(#fl-arrow)"
            />
          );
        })}
        {nodes.map((i) => {
          const [x, y] = pos(i);
          const start = s.phase === 3 && i === s.slow;
          const meet = s.meet === i && s.phase !== 3;
          return (
            <g key={i}>
              <circle
                cx={x}
                cy={y}
                r={14}
                fill={start ? GOOD : INK}
                stroke={start ? GOOD : meet ? WARN : i === s.mu ? ACCENT : GLACIER}
                strokeOpacity={start || meet || i === s.mu ? 1 : 0.4}
                strokeWidth={start || meet ? 2.4 : 1.4}
              />
              <text x={x} y={y} dy="0.35em" textAnchor="middle" fontSize={12} fontWeight={700} fill={start ? INK : GLACIER}>
                {i}
              </text>
            </g>
          );
        })}
        <motion.text initial={false} animate={{ x: sx, y: sy - 22 }} transition={tr0} textAnchor="middle" fontSize={22}>
          🐢
        </motion.text>
        <motion.text initial={false} animate={{ x: fx, y: fy + 38 }} transition={tr0} textAnchor="middle" fontSize={22}>
          🐇
        </motion.text>
      </svg>
    </Stage>
  );
}

export function FloydDemo() {
  const t = useL();
  const [mu, setMu] = useState(4);
  const [lam, setLam] = useState(7);
  const frames = useMemo(() => traceFloyd(mu, lam), [mu, lam]);
  return (
    <Player
      frames={frames}
      code={FLOYD_CODE}
      label={t(W.label)}
      baseMs={900}
      render={(s) => <FloydView s={s} />}
      input={
        <>
          <div className="w-48">
            <Slider label={t(W.tail)} value={mu} min={0} max={6} onChange={setMu} />
          </div>
          <div className="w-48">
            <Slider label={t(W.loop)} value={lam} min={3} max={10} onChange={setLam} />
          </div>
        </>
      }
    />
  );
}

/* ===================================================================== Boyer–Moore majority */

const LETTER_HUE: Record<string, string> = { A: "#7C6CFF", B: "#FFB23F", C: "#4F9DFF", D: "#FF8FB1", E: "#5EE6C1" };
const hueOf = (x: string) => LETTER_HUE[x] ?? "#C3A6FF";

function MajorityView({ s }: { s: MajorityState }) {
  const t = useL();
  return (
    <Stage className="flex-col gap-6">
      <div className="flex flex-wrap justify-center gap-1.5">
        {s.a.map((x, k) => (
          <div
            key={k}
            className="t-data flex size-9 items-center justify-center rounded-full text-sm font-bold transition-all duration-[var(--base)] sm:size-10"
            style={{
              background: hueOf(x),
              color: INK,
              opacity: k < s.i ? 0.3 : k === s.i ? 1 : 0.75,
              transform: k === s.i ? "translateY(-6px) scale(1.12)" : undefined,
              boxShadow: k === s.i ? `0 0 0 2px ${GLACIER}, 0 0 18px ${hueOf(x)}` : undefined,
            }}
          >
            {x}
          </div>
        ))}
      </div>
      <div className="flex items-end gap-6">
        <div className="flex flex-col items-center gap-2">
          <span className="t-small text-mist">{t(W.candidate)}</span>
          <div
            className="t-data flex size-16 items-center justify-center rounded-2xl text-2xl font-bold"
            style={{ background: s.candidate ? hueOf(s.candidate) : "rgb(238 243 255 / .06)", color: INK }}
          >
            {s.candidate ?? "—"}
          </div>
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="t-small text-mist">
            {t(W.votesLabel)}: {s.votes}
          </span>
          <div className="flex h-16 flex-col-reverse flex-wrap content-start gap-1">
            {Array.from({ length: s.votes }, (_, k) => (
              <motion.span
                key={k}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="block h-2.5 w-8 rounded-full"
                style={{ background: s.candidate ? hueOf(s.candidate) : MIST }}
              />
            ))}
          </div>
        </div>
        <span
          className="t-data mb-4 text-2xl font-bold"
          style={{ color: s.event === "minus" ? BAD : s.event === "plus" || s.event === "new" ? GOOD : MIST }}
        >
          {s.event === "minus" ? "−1" : s.event === "plus" || s.event === "new" ? "+1" : ""}
        </span>
      </div>
    </Stage>
  );
}

export function MajorityDemo() {
  const t = useL();
  const [v, setV] = useState("A B A C A B B A A C A");
  const a = useMemo(() => {
    const xs = v.toUpperCase().match(/[A-E]/g) ?? [];
    return xs.length ? xs.slice(0, 18) : ["A", "B", "A"];
  }, [v]);
  const frames = useMemo(() => traceMajority(a), [a]);
  return (
    <Player
      frames={frames}
      code={MAJORITY_CODE}
      label={t(W.label)}
      baseMs={900}
      render={(s) => <MajorityView s={s} />}
      input={<VizField label={t(W.votes)} value={v} onChange={setV} width="18rem" hint="A–E" />}
    />
  );
}

/* ===================================================================== Kadane */

function KadaneView({ s }: { s: KadaneState }) {
  const VW = 640;
  const VH = 260;
  const n = s.a.length;
  const bw = (VW - 40) / n;
  const m = Math.max(...s.a.map(Math.abs), 1);
  const zero = VH / 2;
  const scale = (VH / 2 - 40) / m;
  const X = (i: number) => 20 + i * bw;
  return (
    <Stage>
      <svg viewBox={`0 0 ${VW} ${VH}`} className="w-full" role="img" aria-label="array">
        <rect
          x={X(s.bestL) + 1}
          y={12}
          width={(s.bestR - s.bestL + 1) * bw - 2}
          height={VH - 24}
          rx={10}
          fill={GOOD}
          fillOpacity={s.done ? 0.16 : 0.07}
          stroke={GOOD}
          strokeOpacity={0.7}
          strokeDasharray={s.done ? undefined : "4 4"}
        />
        {!s.done && (
          <rect
            x={X(s.curL) + 3}
            y={20}
            width={(s.i - s.curL + 1) * bw - 6}
            height={VH - 40}
            rx={8}
            fill="none"
            stroke={WARN}
            strokeWidth={2}
          />
        )}
        <line x1={10} x2={VW - 10} y1={zero} y2={zero} stroke={GLACIER} strokeOpacity={0.3} />
        {s.a.map((x, i) => {
          const h = Math.abs(x) * scale;
          const seen = i <= s.i;
          return (
            <g key={i} opacity={seen ? 1 : 0.35}>
              <rect
                x={X(i) + bw * 0.18}
                y={x >= 0 ? zero - h : zero}
                width={bw * 0.64}
                height={Math.max(2, h)}
                rx={4}
                fill={x >= 0 ? "#4F9DFF" : BAD}
                fillOpacity={i === s.i && !s.done ? 1 : 0.7}
              />
              <text x={X(i) + bw / 2} y={x >= 0 ? zero + 16 : zero - 8} textAnchor="middle" fontSize={12} className="t-data" fill={GLACIER}>
                {x}
              </text>
            </g>
          );
        })}
      </svg>
    </Stage>
  );
}

function KadaneAside({ s }: { s: KadaneState }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="rounded-[14px] border p-3" style={{ borderColor: `${WARN}55` }}>
        <p className="t-small text-mist">cur</p>
        <p className="t-data text-2xl font-bold" style={{ color: WARN }}>
          {s.cur}
        </p>
      </div>
      <div className="rounded-[14px] border p-3" style={{ borderColor: `${GOOD}55` }}>
        <p className="t-small text-mist">best</p>
        <p className="t-data text-2xl font-bold" style={{ color: GOOD }}>
          {s.best}
        </p>
      </div>
    </div>
  );
}

export function KadaneDemo() {
  const t = useL();
  const [v, setV] = useState("-2, 1, -3, 4, -1, 2, 1, -5, 4");
  const a = useMemo(() => parseNumbers(v, { min: -99, max: 99, limit: 14 }) ?? [-2, 1, -3, 4, -1, 2, 1, -5, 4], [v]);
  const frames = useMemo(() => traceKadane(a), [a]);
  return (
    <Player
      frames={frames}
      code={KADANE_CODE}
      label={t(W.label)}
      baseMs={1100}
      render={(s) => <KadaneView s={s} />}
      aside={(s) => <KadaneAside s={s} />}
      input={<VizField label={t(W.numbers)} value={v} onChange={setV} width="20rem" />}
    />
  );
}

/* ===================================================================== KMP */

function KmpView({ s }: { s: KmpState }) {
  const hit = new Set<number>();
  for (const h of s.hits) for (let k = 0; k < s.pat.length; k++) hit.add(h + k);
  const compareCol = s.result ? s.i : -1;
  const patIdx = s.result === "eq" || s.result === "hit" ? s.k - 1 : s.k;
  const cell = "t-data flex size-7 shrink-0 items-center justify-center rounded-md text-[0.85rem] sm:size-8 sm:text-[0.95rem]";
  return (
    <Stage className="overflow-x-auto">
      <div className="flex flex-col gap-2 py-2">
        <div className="flex gap-1">
          {[...s.text].map((ch, k) => (
            <div
              key={k}
              className={cell}
              style={{
                background: k === compareCol ? (s.result === "ne" || s.result === "fall" ? `${BAD}55` : `${GOOD}55`) : "rgb(238 243 255 / .06)",
                color: k < s.i && k !== compareCol ? MIST : GLACIER,
                boxShadow: hit.has(k) ? `inset 0 -3px 0 ${GOOD}` : undefined,
              }}
            >
              {ch}
            </div>
          ))}
        </div>
        <div className="flex gap-1">
          {Array.from({ length: Math.max(0, s.shift) }, (_, k) => (
            <div key={`sp${k}`} className={cn(cell, "opacity-0")} />
          ))}
          {[...s.pat].map((ch, k) => (
            <div
              key={k}
              className={cell}
              style={{
                background: k === patIdx && s.result ? (s.result === "ne" || s.result === "fall" ? `${BAD}55` : `${GOOD}55`) : k < patIdx ? `${GOOD}22` : "rgb(124 108 255 / .18)",
                color: GLACIER,
                border: "1px solid rgb(124 108 255 / .45)",
              }}
            >
              {ch}
            </div>
          ))}
        </div>
        <div className="flex gap-1">
          {Array.from({ length: Math.max(0, s.shift) }, (_, k) => (
            <div key={`sq${k}`} className={cn(cell, "opacity-0")} />
          ))}
          {s.fail.map((f, k) => (
            <div key={k} className={cn(cell, "text-[0.75rem] text-mist")} title="fail">
              {f}
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

export function KmpDemo() {
  const t = useL();
  const [text, setText] = useState("ABABDABACDABABCABAB");
  const [pat, setPat] = useState("ABABCABAB");
  const T = text.replace(/\s+/g, "").slice(0, 24) || "ABABDABACDABABCABAB";
  const P = pat.replace(/\s+/g, "").slice(0, 10) || "ABAB";
  const frames = useMemo(() => traceKmp(T, P), [T, P]);
  return (
    <Player
      frames={frames}
      code={KMP_CODE}
      label={t(W.label)}
      baseMs={800}
      render={(s) => <KmpView s={s} />}
      input={
        <>
          <VizField label={t(W.text)} value={text} onChange={setText} width="17rem" />
          <VizField label={t(W.pattern)} value={pat} onChange={setPat} width="10rem" />
        </>
      }
    />
  );
}

/* ===================================================================== Bresenham */

const GW = 18;
const GH = 11;

function LineView({ s }: { s: LineState }) {
  const C = 32;
  const VW = GW * C;
  const VH = GH * C;
  const lit = new Map(s.pts.map(([x, y], k) => [`${x},${y}`, k]));
  const last = s.pts.length - 1;
  return (
    <Stage>
      <svg viewBox={`0 0 ${VW} ${VH}`} className="w-full" role="img" aria-label="pixel grid">
        {Array.from({ length: GW * GH }, (_, k) => {
          const x = k % GW;
          const y = Math.floor(k / GW);
          const on = lit.get(`${x},${y}`);
          return (
            <rect
              key={k}
              x={x * C + 1.5}
              y={(GH - 1 - y) * C + 1.5}
              width={C - 3}
              height={C - 3}
              rx={5}
              fill={on === undefined ? GLACIER : on === last && !s.done ? WARN : "var(--accent)"}
              fillOpacity={on === undefined ? 0.05 : 0.9}
            />
          );
        })}
        <line
          x1={s.from[0] * C + C / 2}
          y1={(GH - 1 - s.from[1]) * C + C / 2}
          x2={s.to[0] * C + C / 2}
          y2={(GH - 1 - s.to[1]) * C + C / 2}
          stroke={GLACIER}
          strokeWidth={1.6}
          strokeOpacity={0.85}
        />
        {[s.from, s.to].map(([x, y], k) => (
          <circle key={k} cx={x * C + C / 2} cy={(GH - 1 - y) * C + C / 2} r={5} fill={GOOD} />
        ))}
      </svg>
    </Stage>
  );
}

export function LineDemo() {
  const t = useL();
  const [a, setA] = useState("1, 2");
  const [b, setB] = useState("16, 8");
  const p = (v: string, d: [number, number]): [number, number] => {
    const n = parseNumbers(v, { min: 0, max: 99, limit: 2 });
    return n && n.length === 2 ? [Math.min(GW - 1, n[0]), Math.min(GH - 1, n[1])] : d;
  };
  const [x0, y0] = p(a, [1, 2]);
  const [x1, y1] = p(b, [16, 8]);
  const frames = useMemo(() => traceLine(x0, y0, x1, y1), [x0, y0, x1, y1]);
  return (
    <Player
      frames={frames}
      code={BRESENHAM_CODE}
      label={t(W.label)}
      baseMs={750}
      render={(s) => <LineView s={s} />}
      aside={(s) => (
        <div className="rounded-[14px] border border-glacier/10 bg-ink/40 p-3">
          <p className="t-small text-mist">err</p>
          <p className="t-data text-2xl font-bold" style={{ color: WARN }}>
            {s.err}
          </p>
        </div>
      )}
      input={
        <>
          <VizField label={t(W.from)} value={a} onChange={setA} width="7rem" hint={`0–${GW - 1}, 0–${GH - 1}`} />
          <VizField label={t(W.to)} value={b} onChange={setB} width="7rem" hint={`0–${GW - 1}, 0–${GH - 1}`} />
        </>
      }
    />
  );
}

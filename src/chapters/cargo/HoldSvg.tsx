import { useMemo, useRef } from "react";
import { motion, type Transition } from "motion/react";
import { DUR, EASE } from "../../motion/tokens";
import {
  CAP_MAX,
  COLORS,
  CRATE_D,
  CRATE_H,
  FACES,
  FLOOR_D,
  FUSE_R,
  FUSE_Y,
  INSET,
  LIFT,
  PAD_LEN,
  PAD_X0,
  PAD_Z,
  UNIT,
  type CrateView,
  type View,
} from "./model";

type P = [number, number];
const pts = (a: P[]) => a.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
const pathOf = (a: P[], close = true) =>
  "M" + a.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L") + (close ? " Z" : "");

/**
 * SVG isometric hold for phones and devices without WebGL2. Same camera, same crates, same interactions,
 * flat-shaded faces instead of lighting.
 */
export function HoldSvg({
  crates,
  cap,
  view,
  reduced,
  onPick,
}: {
  crates: CrateView[];
  cap: number;
  view: View;
  reduced: boolean;
  onPick?: (id: string) => void;
}) {
  const px = view.px;
  const L = cap * UNIT;
  const z0 = -FLOOR_D / 2;
  const z1 = FLOOR_D / 2;

  const floorTop = pathOf([px(-0.5, 0, z0), px(L + 0.4, 0, z0), px(L + 0.4, 0, z1), px(-0.5, 0, z1)]);
  const floorFront = pathOf([px(-0.5, 0, z1), px(L + 0.4, 0, z1), px(L + 0.4, -0.12, z1), px(-0.5, -0.12, z1)]);
  const floorSide = pathOf([px(L + 0.4, 0, z0), px(L + 0.4, 0, z1), px(L + 0.4, -0.12, z1), px(L + 0.4, -0.12, z0)]);

  const arc = (x: number) => {
    const out: P[] = [];
    for (let k = 0; k <= 16; k++) {
      const a = -0.32 + ((Math.PI / 2 + 0.32) * k) / 16;
      out.push(px(x, FUSE_Y + FUSE_R * Math.sin(a), -FUSE_R * Math.cos(a)));
    }
    return out;
  };
  const skinA = arc(-0.5);
  const skinB = arc(L + 0.4);
  const skin = pathOf([...skinA, ...skinB.slice().reverse()]);
  const ribs = useMemo(() => Array.from({ length: Math.floor((CAP_MAX * UNIT) / 1.5) + 1 }, (_, i) => i * 1.5), []);

  const ticks = Array.from({ length: CAP_MAX + 1 }, (_, i) => {
    const x = i * UNIT;
    const l = i % 5 === 0 ? 0.32 : 0.16;
    return { a: px(x, 0, z1 - 0.02), b: px(x, 0, z1 - 0.02 - l), inside: i <= cap };
  });

  const gate = pathOf([px(L, 0, z0), px(L, 0, z1), px(L, 1.6, z1), px(L, 1.6, z0)]);
  const pad = pathOf([
    px(PAD_X0 - 0.35, 0, PAD_Z - CRATE_D / 2 - 0.3),
    px(PAD_LEN + 0.35, 0, PAD_Z - CRATE_D / 2 - 0.3),
    px(PAD_LEN + 0.35, 0, PAD_Z + CRATE_D / 2 + 0.3),
    px(PAD_X0 - 0.35, 0, PAD_Z + CRATE_D / 2 + 0.3),
  ]);

  // Painter's order: far lane first, then left to right (the +x face is the visible side).
  const order = [...crates].sort((a, b) => a.slot.z * 100 + a.slot.x - (b.slot.z * 100 + b.slot.x));
  const t = { duration: reduced ? 0 : DUR.slow, ease: EASE.out };

  return (
    <svg width={view.w} height={view.h} className="absolute inset-0 overflow-visible" aria-hidden>
      <defs>
        <linearGradient id="cargo-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={COLORS.glacier} stopOpacity="0.1" />
          <stop offset="1" stopColor={COLORS.glacier} stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="cargo-floor" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#25305A" />
          <stop offset="1" stopColor="#151D36" />
        </linearGradient>
      </defs>

      {/* Staging pad */}
      <path d={pad} fill={COLORS.glacier} fillOpacity={0.025} stroke={COLORS.glacier} strokeOpacity={0.1} strokeDasharray="3 5" />

      {/* Glass fuselage behind the floor */}
      <motion.path initial={false} animate={{ d: skin }} transition={t} fill="url(#cargo-glass)" />
      {ribs.map((x) => (
        <polyline
          key={x}
          points={pts(arc(x))}
          fill="none"
          stroke="#8A97B8"
          strokeWidth={1.2}
          strokeOpacity={x <= L + 0.01 ? 0.55 : 0.12}
        />
      ))}

      {/* Floor plate */}
      <motion.path initial={false} animate={{ d: floorFront }} transition={t} fill="#0C1226" />
      <motion.path initial={false} animate={{ d: floorSide }} transition={t} fill="#0A0F20" />
      <motion.path initial={false} animate={{ d: floorTop }} transition={t} fill="url(#cargo-floor)" stroke={COLORS.glacier} strokeOpacity={0.08} />
      {ticks.map((k, i) => (
        <line
          key={i}
          x1={k.a[0]}
          y1={k.a[1]}
          x2={k.b[0]}
          y2={k.b[1]}
          stroke={k.inside ? COLORS.glacier : COLORS.mist}
          strokeOpacity={k.inside ? 0.45 : 0.12}
          strokeWidth={1}
        />
      ))}

      {/* Crates */}
      {order.map((c) => (
        <SvgCrate key={c.id} c={c} view={view} reduced={reduced} onPick={onPick} />
      ))}

      {/* Weight line, drawn last so it reads through crates that overflow */}
      <g>
        <motion.path initial={false} animate={{ d: gate }} transition={t} fill={COLORS.accent} fillOpacity={0.1} />
        <motion.line
          initial={false}
          animate={{ x1: px(L, 0, z0)[0], y1: px(L, 0, z0)[1], x2: px(L, 0, z1)[0], y2: px(L, 0, z1)[1] }}
          transition={t}
          stroke={COLORS.accent}
          strokeWidth={2.5}
          strokeLinecap="round"
        />
        <motion.line
          initial={false}
          animate={{ x1: px(L, 1.6, z0)[0], y1: px(L, 1.6, z0)[1], x2: px(L, 1.6, z1)[0], y2: px(L, 1.6, z1)[1] }}
          transition={t}
          stroke={COLORS.accent}
          strokeOpacity={0.6}
          strokeWidth={1.2}
        />
      </g>
    </svg>
  );
}

function SvgCrate({
  c,
  view,
  reduced,
  onPick,
}: {
  c: CrateView;
  view: View;
  reduced: boolean;
  onPick?: (id: string) => void;
}) {
  const l = c.slot.len - INSET * 2;
  const h = CRATE_H;
  const d = CRATE_D;
  const o = view.px(0, 0, 0);
  const rel = (x: number, y: number, z: number): P => {
    const p = view.px(x, y, z);
    return [p[0] - o[0], p[1] - o[1]];
  };
  const x0 = -l / 2;
  const x1 = l / 2;
  const top = [rel(x0, h, -d / 2), rel(x1, h, -d / 2), rel(x1, h, d / 2), rel(x0, h, d / 2)];
  const front = [rel(x0, 0, d / 2), rel(x1, 0, d / 2), rel(x1, h, d / 2), rel(x0, h, d / 2)];
  const side = [rel(x1, 0, -d / 2), rel(x1, 0, d / 2), rel(x1, h, d / 2), rel(x1, h, -d / 2)];
  const outline = [
    rel(x0 - 0.04, -0.02, d / 2 + 0.04),
    rel(x1 + 0.04, -0.02, d / 2 + 0.04),
    rel(x1 + 0.04, -0.02, -d / 2 - 0.04),
    rel(x1 + 0.04, h + 0.04, -d / 2 - 0.04),
    rel(x0 - 0.04, h + 0.04, -d / 2 - 0.04),
    rel(x0 - 0.04, h + 0.04, d / 2 + 0.04),
  ];
  const strapF = [rel(0, 0, d / 2), rel(0, h, d / 2)];
  const strapT = [rel(0, h, d / 2), rel(0, h, -d / 2)];
  const shadow = [
    rel(x0 - 0.1, 0, -d / 2 - 0.1),
    rel(x1 + 0.1, 0, -d / 2 - 0.1),
    rel(x1 + 0.1, 0, d / 2 + 0.1),
    rel(x0 - 0.1, 0, d / 2 + 0.1),
  ];
  const [ft, ff, fs] = FACES[c.tone];

  const lift = c.focus ? LIFT : 0;
  const [tx, ty] = view.px(c.slot.x, lift, c.slot.z);
  const [gx, gy] = view.px(c.slot.x, 0, c.slot.z);

  // Hops between pad and hold travel along an arc; everything else glides straight.
  // The target is cached per destination so later re-renders never restart or cut the arc.
  const key = `${c.slot.where}:${tx.toFixed(1)}:${ty.toFixed(1)}:${reduced}`;
  const cache = useRef<{
    key: string;
    where: string;
    x: number;
    y: number;
    animate: { x: number | number[]; y: number | number[] };
    transition: Transition;
  } | null>(null);
  if (!cache.current || cache.current.key !== key) {
    const from = cache.current;
    const hop = !!from && from.where !== c.slot.where && !reduced;
    const arcH = Math.min(90, 26 + Math.abs(tx - (from?.x ?? tx)) * 0.12) * Math.min(1.4, view.zoom / 30);
    cache.current = {
      key,
      where: c.slot.where,
      x: tx,
      y: ty,
      animate:
        hop && from ? { x: [from.x, (from.x + tx) / 2, tx], y: [from.y, Math.min(from.y, ty) - arcH, ty] } : { x: tx, y: ty },
      transition: reduced
        ? { duration: 0 }
        : hop
          ? { duration: DUR.cinematic, ease: EASE.out, times: [0, 0.45, 1] }
          : { duration: DUR.slow, ease: EASE.out },
    };
  }
  const { animate, transition } = cache.current;

  return (
    <g>
      {/* Ground shadow stays on the floor while the crate flies */}
      <motion.polygon
        points={pts(shadow)}
        fill="#05070F"
        initial={false}
        animate={{ x: gx, y: gy, opacity: c.focus ? 0.18 : 0.32 }}
        transition={reduced ? { duration: 0 } : { duration: DUR.cinematic * 0.8, ease: EASE.out }}
      />
      <motion.g
        initial={false}
        animate={animate}
        transition={transition}
        onClick={onPick ? () => onPick(c.id) : undefined}
        style={{ cursor: onPick ? "pointer" : undefined }}
      >
        <polygon points={pts(front)} fill={ff} stroke={ff} strokeWidth={0.8} strokeLinejoin="round" style={{ transition: "fill var(--base) var(--ease-out)" }} />
        <polygon points={pts(side)} fill={fs} stroke={fs} strokeWidth={0.8} strokeLinejoin="round" style={{ transition: "fill var(--base) var(--ease-out)" }} />
        <polygon points={pts(top)} fill={ft} stroke={ft} strokeWidth={0.8} strokeLinejoin="round" style={{ transition: "fill var(--base) var(--ease-out)" }} />
        <line x1={strapF[0][0]} y1={strapF[0][1]} x2={strapF[1][0]} y2={strapF[1][1]} stroke={COLORS.ink} strokeOpacity={0.4} strokeWidth={2} />
        <line x1={strapT[0][0]} y1={strapT[0][1]} x2={strapT[1][0]} y2={strapT[1][1]} stroke={COLORS.ink} strokeOpacity={0.3} strokeWidth={2} />
        {/* Highlight along the top front edge */}
        <line x1={top[3][0]} y1={top[3][1]} x2={top[2][0]} y2={top[2][1]} stroke="#fff" strokeOpacity={0.22} strokeWidth={1} />
        {c.focus && (
          <polygon points={pts(outline)} fill="none" stroke={COLORS.accent} strokeWidth={1.5} strokeLinejoin="round" />
        )}
        {c.dashed && (
          <polygon
            points={pts(outline)}
            fill="none"
            stroke={COLORS.glacier}
            strokeWidth={1.4}
            strokeDasharray="4 4"
            strokeLinejoin="round"
          />
        )}
      </motion.g>
    </g>
  );
}

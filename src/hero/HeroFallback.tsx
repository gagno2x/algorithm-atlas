import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { motion } from "motion/react";
import { useI18n } from "../i18n/I18n";
import { useMediaQuery, useReducedMotion } from "../motion/hooks";
import { DUR, EASE } from "../motion/tokens";
import { openChapter } from "../chapters/registry";
import { buildNetwork, type V3 } from "./network";
import { HERO_TEXT } from "./text";
import { clamp01 } from "./ease";

/** Lens diameter in CSS px, and the slight magnification inside it. */
const LENS = 150;
const MAG = 1.07;
const D = 9; // projection distance, same camera idea as the 3D scene
const proj = (p: V3): [number, number] => {
  const f = D / (D - p[2]);
  return [p[0] * f, -p[1] * f];
};
const r3 = (v: number) => Math.round(v * 1000) / 1000;

/**
 * The Solving Lens without WebGL (mobile, no WebGL2, low memory).
 * Two SVG layers of the same deterministic network: tangled underneath, solved on top behind a CSS clip-path circle
 * that follows a draggable glass lens. Nothing re-renders while dragging: everything is written to style directly.
 */
export default function HeroFallback() {
  const { t, lang } = useI18n();
  const ht = HERO_TEXT[lang];
  const reduced = useReducedMotion();
  const wide = useMediaQuery("(min-width: 768px)");

  const net = useMemo(
    () =>
      buildNetwork({
        count: 120,
        semi: wide ? [2.25, 1.35, 0.6] : [1.5, 1.75, 0.6],
        glyphScale: wide ? 0.42 : 0.4,
        edgeFactor: 2.0,
      }),
    [wide],
  );

  const ex = net.semi[0] * 1.14;
  const ey = net.semi[1] * 1.14;
  const ratio = ex / ey;

  const drawing = useMemo(() => {
    const pts = net.nodes.map((n) => proj(n.p));
    let tangle = "";
    for (const [a, b] of net.edges) {
      tangle += `M${r3(pts[a][0])} ${r3(pts[a][1])}L${r3(pts[b][0])} ${r3(pts[b][1])}`;
    }
    const glyphPaths = net.glyphs.map((g) => {
      let d = "";
      for (const [a, b] of g.edges) d += `M${r3(pts[a][0])} ${r3(pts[a][1])}L${r3(pts[b][0])} ${r3(pts[b][1])}`;
      const c = proj(g.center);
      return { id: g.id, color: g.color, d, cx: c[0], cy: c[1], nodes: g.nodes };
    });
    return { pts, tangle, glyphPaths };
  }, [net]);

  /* ---------- Box sizing (resize only) ---------- */
  const areaRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  useLayoutEffect(() => {
    const el = areaRef.current;
    if (!el) return;
    const fit = () => {
      const aw = el.clientWidth;
      const ah = el.clientHeight;
      const w = Math.min(aw, ah * ratio);
      setBox({ w: Math.round(w), h: Math.round(w / ratio) });
    };
    fit();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ratio]);

  /* ---------- Lens position (fractions of the box), written straight to the DOM ---------- */
  const startGlyph = drawing.glyphPaths[1];
  const lensPos = useRef({ fx: (startGlyph.cx + ex) / (2 * ex), fy: (startGlyph.cy + ey) / (2 * ey) });
  const lensRef = useRef<HTMLDivElement>(null);
  const solvedRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLSpanElement>(null);
  const glyphRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const areaBoxRef = useRef<HTMLDivElement>(null);

  const glyphUnder = useCallback(
    (px: number, py: number, radius: number) => {
      let best = -1;
      let bd = radius;
      drawing.glyphPaths.forEach((g, i) => {
        const gx = ((g.cx + ex) / (2 * ex)) * box.w;
        const gy = ((g.cy + ey) / (2 * ey)) * box.h;
        const d = Math.hypot(gx - px, gy - py);
        if (d < bd) {
          bd = d;
          best = i;
        }
      });
      return best;
    },
    [drawing, ex, ey, box],
  );

  const apply = useCallback(() => {
    const lens = lensRef.current;
    const solved = solvedRef.current;
    if (!lens || !solved || box.w === 0) return;
    const px = lensPos.current.fx * box.w;
    const py = lensPos.current.fy * box.h;
    lens.style.transform = `translate3d(${px - LENS / 2}px, ${py - LENS / 2}px, 0)`;
    solved.style.clipPath = `circle(${(LENS / 2 - 2) / MAG}px at ${px}px ${py}px)`;
    solved.style.transformOrigin = `${px}px ${py}px`;
    const on = glyphUnder(px, py, LENS * 0.32);
    glyphRefs.current.forEach((b, i) => b?.setAttribute("data-on", String(i === on)));
    labelRefs.current.forEach((l, i) => l?.setAttribute("data-on", String(i === on)));
  }, [box, glyphUnder]);

  useLayoutEffect(() => {
    apply();
  }, [apply]);

  const drag = useRef<{ id: number; dx: number; dy: number; moved: number; sx: number; sy: number } | null>(null);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const r = areaBoxRef.current?.getBoundingClientRect();
    if (!r) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = {
      id: e.pointerId,
      dx: e.clientX - r.left - lensPos.current.fx * box.w,
      dy: e.clientY - r.top - lensPos.current.fy * box.h,
      moved: 0,
      sx: e.clientX,
      sy: e.clientY,
    };
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const r = areaBoxRef.current?.getBoundingClientRect();
    if (!d || d.id !== e.pointerId || !r || box.w === 0) return;
    d.moved = Math.max(d.moved, Math.hypot(e.clientX - d.sx, e.clientY - d.sy));
    lensPos.current.fx = clamp01((e.clientX - r.left - d.dx) / box.w);
    lensPos.current.fy = clamp01((e.clientY - r.top - d.dy) / box.h);
    apply();
    if (d.moved > 6 && hintRef.current) hintRef.current.style.opacity = "0";
  };
  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    const r = areaBoxRef.current?.getBoundingClientRect();
    if (!d || !r || d.moved > 6) return;
    // A tap on the lens goes through to the glyph beneath it.
    const g = glyphUnder(e.clientX - r.left, e.clientY - r.top, 36);
    if (g >= 0) openChapter(drawing.glyphPaths[g].id);
  };
  const onKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 0.12 : 0.04;
    const p = lensPos.current;
    if (e.key === "ArrowLeft") p.fx = clamp01(p.fx - step);
    else if (e.key === "ArrowRight") p.fx = clamp01(p.fx + step);
    else if (e.key === "ArrowUp") p.fy = clamp01(p.fy - step);
    else if (e.key === "ArrowDown") p.fy = clamp01(p.fy + step);
    else if (e.key === "Enter" || e.key === " ") {
      const g = glyphUnder(p.fx * box.w, p.fy * box.h, LENS * 0.32);
      if (g >= 0) {
        e.preventDefault();
        openChapter(drawing.glyphPaths[g].id);
      }
      return;
    } else return;
    e.preventDefault();
    apply();
  };

  // Keep the lens in step if the box size changes.
  useEffect(() => {
    apply();
  }, [box, apply]);

  const nodeR = (r: number) => r * 0.72;

  const svgCommon = {
    viewBox: `${-ex} ${-ey} ${2 * ex} ${2 * ey}`,
    preserveAspectRatio: "xMidYMid meet",
    className: "absolute inset-0 h-full w-full",
  } as const;

  return (
    <div
      ref={areaRef}
      className={
        wide
          ? "absolute inset-y-0 right-0 flex w-[58%] items-center justify-center pt-24 pb-12"
          : "absolute inset-x-0 top-[var(--nav-h)] flex h-[calc(55svh-var(--nav-h))] items-center justify-center px-3"
      }
      role="group"
      aria-label={ht.sceneLabel}
    >
      <motion.div
        ref={areaBoxRef}
        className="relative"
        style={{ width: box.w, height: box.h }}
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: DUR.cinematic, ease: EASE.out }}
      >
        {/* Tangled layer */}
        <svg {...svgCommon} aria-hidden="true">
          <path
            d={drawing.tangle}
            fill="none"
            stroke="#A7B3D1"
            strokeOpacity={0.3}
            strokeWidth={0.8}
            vectorEffect="non-scaling-stroke"
          />
          {net.nodes.map((n, i) => (
            <circle
              key={i}
              cx={drawing.pts[i][0]}
              cy={drawing.pts[i][1]}
              r={nodeR(n.r)}
              fill={n.kind === 2 ? "#F24E6E" : n.kind === 3 ? "#6A5CFF" : n.kind === 1 ? "#EEF3FF" : "#A7B3D1"}
              fillOpacity={n.kind === 0 ? 0.55 + n.tone * 0.35 : 0.95}
            />
          ))}
        </svg>

        {/* Solved layer, revealed only inside the lens */}
        <div
          ref={solvedRef}
          className="pointer-events-none absolute inset-0"
          style={{
            transform: `scale(${MAG})`,
            clipPath: "circle(0px at 50% 50%)",
            background: "radial-gradient(120% 90% at 50% 30%, rgb(43 30 79 / .96), rgb(15 23 48 / .97) 70%)",
          }}
          aria-hidden="true"
        >
          <svg {...svgCommon}>
            <defs>
              <filter id="hero-fb-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="0.04" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d={drawing.tangle}
              fill="none"
              stroke="#A7B3D1"
              strokeOpacity={0.07}
              strokeWidth={0.8}
              vectorEffect="non-scaling-stroke"
            />
            {net.nodes.map((n, i) =>
              n.glyph >= 0 ? null : (
                <circle
                  key={i}
                  cx={drawing.pts[i][0]}
                  cy={drawing.pts[i][1]}
                  r={nodeR(n.r)}
                  fill="#A7B3D1"
                  fillOpacity={0.2}
                />
              ),
            )}
            <g filter="url(#hero-fb-glow)">
              {drawing.glyphPaths.map((g) => (
                <g key={g.id}>
                  <path
                    d={g.d}
                    fill="none"
                    stroke={g.color}
                    strokeWidth={2.4}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                  {g.nodes.map((i) => (
                    <circle
                      key={i}
                      cx={drawing.pts[i][0]}
                      cy={drawing.pts[i][1]}
                      r={nodeR(net.nodes[i].r) * 1.15}
                      fill={g.color}
                    />
                  ))}
                </g>
              ))}
            </g>
          </svg>
        </div>

        {/* Glyph buttons: tap to go to the chapter */}
        {drawing.glyphPaths.map((g, i) => (
          <button
            key={g.id}
            ref={(el) => {
              glyphRefs.current[i] = el;
            }}
            type="button"
            data-on="false"
            className="group absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
            style={
              {
                left: `${((g.cx + ex) / (2 * ex)) * 100}%`,
                top: `${((g.cy + ey) / (2 * ey)) * 100}%`,
                "--accent": g.color,
              } as CSSProperties
            }
            aria-label={`${t.ch[g.id].nav}, ${t.chapterOf(i + 1, drawing.glyphPaths.length)}`}
            onClick={() => openChapter(g.id)}
            onFocus={() => labelRefs.current[i]?.setAttribute("data-focus", "true")}
            onBlur={() => labelRefs.current[i]?.setAttribute("data-focus", "false")}
          >
            <span
              aria-hidden="true"
              className="block h-7 w-7 rounded-full border opacity-50 transition-opacity duration-[var(--base)] group-hover:opacity-100 group-data-[on=true]:opacity-0"
              style={{ borderColor: `color-mix(in oklab, ${g.color} 55%, transparent)` }}
            />
          </button>
        ))}

        {/* The lens (T4 glass, no backdrop blur so the solved layer stays sharp) */}
        <div
          ref={lensRef}
          role="button"
          tabIndex={0}
          aria-label={ht.lensLabel}
          className="absolute top-0 left-0 cursor-grab touch-none rounded-full select-none active:cursor-grabbing"
          style={{
            width: LENS,
            height: LENS,
            background:
              "radial-gradient(circle at 34% 28%, rgb(238 243 255 / .16), rgb(238 243 255 / .03) 42%, rgb(238 243 255 / 0) 62%), radial-gradient(circle at 50% 50%, transparent 64%, rgb(106 92 255 / .14) 100%)",
            border: "1px solid rgb(238 243 255 / .2)",
            boxShadow:
              "inset 0 1px 0 rgb(255 255 255 / .22), inset 0 -10px 18px -12px rgb(15 23 48 / .7), inset 0 0 0 5px rgb(238 243 255 / .04), 0 0 0 1px rgb(106 92 255 / .18), 0 24px 50px -22px rgb(106 92 255 / .55)",
            willChange: "transform",
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            drag.current = null;
          }}
          onKeyDown={onKeyDown}
        >
          <span
            ref={hintRef}
            aria-hidden="true"
            className="t-small pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 whitespace-nowrap text-mist transition-opacity duration-[var(--slow)]"
          >
            {ht.lensHint}
          </span>
        </div>

        {/* Chapter names, above the lens; shown when the lens rests on a glyph or its button has focus */}
        {drawing.glyphPaths.map((g, i) => (
          <span
            key={g.id}
            ref={(el) => {
              labelRefs.current[i] = el;
            }}
            aria-hidden="true"
            data-on="false"
            data-focus="false"
            className="glass-note t-small pointer-events-none absolute px-3 py-1.5 whitespace-nowrap text-glacier opacity-0 transition-opacity duration-[var(--base)] data-[focus=true]:opacity-100 data-[on=true]:opacity-100"
            style={
              {
                left: `${((g.cx + ex) / (2 * ex)) * 100}%`,
                top: `${((g.cy + ey) / (2 * ey)) * 100}%`,
                // Labels open towards the middle so they never leave the screen.
                transform: g.cx > 0.3 ? "translate(calc(-100% - 14px), calc(-100% - 14px))" : "translate(14px, calc(-100% - 14px))",
                "--accent": g.color,
              } as CSSProperties
            }
          >
            {t.ch[g.id].nav}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

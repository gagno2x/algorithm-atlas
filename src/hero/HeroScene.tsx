import { Suspense, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Canvas, invalidate } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { useI18n } from "../i18n/I18n";
import { useReducedMotion } from "../motion/hooks";
import { CHAPTERS, openChapter } from "../chapters/registry";
import { SolvingLens, type HeroShared } from "./SolvingLens";
import { TUNE } from "./tune";
import { HERO_TEXT } from "./text";
import { clamp01, smoothstep } from "./ease";

const srOnly: CSSProperties = {
  position: "absolute",
  width: 1,
  height: 1,
  margin: -1,
  padding: 0,
  overflow: "hidden",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
  border: 0,
};

/**
 * The Solving Lens (DESIGN.md §5), desktop WebGL.
 * DOM side: pointer / scroll / visibility plumbing, the hidden keyboard list of glyphs, and the Canvas.
 */
export default function HeroScene() {
  const { t, lang } = useI18n();
  const ht = HERO_TEXT[lang];
  const reduced = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const sharedRef = useRef<HeroShared>({
    ndc: { x: 0, y: 0, has: false },
    focus: null,
    skip: false,
    progress: 0,
    active: null,
  });
  const [visible, setVisible] = useState(true);
  const [low, setLow] = useState(false);

  const labels = useMemo(
    () => CHAPTERS.map((c, i) => ({ nav: t.ch[c.id].nav, chapter: t.chapterOf(i + 1, CHAPTERS.length) })),
    [t],
  );

  // Pointer (window-wide, because the copy panel sits above the canvas) and "any input skips the intro".
  useEffect(() => {
    const s = sharedRef.current;
    // Touch (tablets get WebGL too): a touch moves the lens to the finger and it stays there.
    const onMove = (e: PointerEvent) => {
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      s.ndc.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      s.ndc.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      s.ndc.has = true;
      if (reduced) invalidate();
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      s.ndc.has = false;
      if (reduced) invalidate();
    };
    const skip = () => {
      s.skip = true;
    };
    const onDown = (e: PointerEvent) => {
      skip();
      if (e.pointerType === "touch") onMove(e);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("keydown", skip);
    window.addEventListener("wheel", skip, { passive: true });
    window.addEventListener("touchstart", skip, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchstart", skip);
    };
  }, [reduced]);

  // Scroll exit: progress for the camera push, and the fade (a cut with reduced motion). No pinning.
  useEffect(() => {
    const s = sharedRef.current;
    const onScroll = () => {
      const el = wrapRef.current;
      if (!el) return;
      const section = (el.parentElement as HTMLElement | null) ?? el;
      const h = section.offsetHeight || window.innerHeight;
      const p = clamp01((window.scrollY - section.offsetTop) / h);
      s.progress = p;
      if (p > 0.01) s.skip = true;
      const o = reduced ? (p < 0.5 ? 1 : 0) : 1 - smoothstep(0.4, 0.92, p);
      el.style.opacity = String(o);
      el.style.visibility = o < 0.002 ? "hidden" : "";
      invalidate();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  // Stop rendering entirely when the hero is off-screen.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => setVisible(entries[0]?.isIntersecting ?? true), {
      threshold: 0,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const frameloop = !visible ? "never" : reduced ? "demand" : "always";

  const go = (i: number) => openChapter(CHAPTERS[i].id);

  return (
    <div
      ref={wrapRef}
      className="absolute inset-0"
      onClick={() => {
        const a = sharedRef.current.active;
        if (a !== null) go(a);
      }}
    >
      <div className="absolute inset-0" role="img" aria-label={ht.sceneLabel}>
        <Canvas
          frameloop={frameloop}
          dpr={low ? 1 : [1, 1.5]}
          gl={{ alpha: true, antialias: false, stencil: false, powerPreference: "high-performance" }}
          camera={{ fov: TUNE.fov, near: 0.1, far: 60, position: [0, 0, reduced ? TUNE.camZ : TUNE.camZStart] }}
          onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
        >
          <PerformanceMonitor onDecline={() => setLow(true)} onFallback={() => setLow(true)} flipflops={3} />
          <Suspense fallback={null}>
            <SolvingLens sharedRef={sharedRef} low={low} reduced={reduced} labels={labels} />
          </Suspense>
        </Canvas>
      </div>

      <ul aria-label={ht.glyphList} style={srOnly}>
        {CHAPTERS.map((c, i) => (
          <li key={c.id}>
            <button
              type="button"
              onFocus={() => {
                sharedRef.current.focus = i;
                sharedRef.current.skip = true;
                invalidate();
              }}
              onBlur={() => {
                if (sharedRef.current.focus === i) sharedRef.current.focus = null;
                invalidate();
              }}
              onClick={(e) => {
                e.stopPropagation();
                go(i);
              }}
            >
              {labels[i].nav}, {labels[i].chapter}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

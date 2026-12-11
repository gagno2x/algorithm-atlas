import { useEffect } from "react";
import { useReducedMotion } from "./hooks";

/** Primary actions lean toward the pointer and spring back (CSS supplies the elastic return). */
const MAGNETIC = ".btn-launch, .btn-seed, .btn-orbit, .btn-run";
/** Interactive glass catches a soft reflection where the pointer is. Static panels stay still. */
const GLASS = "a.glass-stack, button.glass-stack";
/** Cards with depth tilt a few degrees toward the pointer; their layers move at different depths. */
const CARD = ".card-3d";

/**
 * One delegated pointer listener for the whole site (DESIGN.md §9): no per-component handlers,
 * nothing on touch screens or with reduced motion.
 */
export function PointerFx() {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || typeof matchMedia === "undefined" || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let mag: HTMLElement | null = null;
    let card: HTMLElement | null = null;
    let raf = 0;
    let last: PointerEvent | null = null;

    const flat = () => {
      if (card) {
        card.style.removeProperty("--tx");
        card.style.removeProperty("--ty");
        card.removeAttribute("data-tilt");
      }
      card = null;
    };
    const release = () => {
      if (mag) mag.style.translate = "";
      mag = null;
      flat();
    };
    const frame = () => {
      raf = 0;
      const e = last;
      if (!e) return;
      const target = e.target instanceof Element ? e.target : null;
      const m = target?.closest<HTMLElement>(MAGNETIC) ?? null;
      if (m !== mag) release();
      if (m && !(m as HTMLButtonElement).disabled) {
        mag = m;
        const r = m.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        m.style.translate = `${(dx * 6).toFixed(2)}px ${(dy * 4).toFixed(2)}px`;
      }
      const c = target?.closest<HTMLElement>(CARD) ?? null;
      if (c !== card) flat();
      if (c) {
        card = c;
        const r = c.getBoundingClientRect();
        const tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)));
        const ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)));
        c.style.setProperty("--tx", tx.toFixed(3));
        c.style.setProperty("--ty", ty.toFixed(3));
        c.setAttribute("data-tilt", "");
      }
      const g = target?.closest<HTMLElement>(GLASS);
      if (g) {
        const r = g.getBoundingClientRect();
        g.style.setProperty("--gx", `${e.clientX - r.left}px`);
        g.style.setProperty("--gy", `${e.clientY - r.top}px`);
      }
    };
    const move = (e: PointerEvent) => {
      last = e;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const leave = () => release();
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    return () => {
      cancelAnimationFrame(raf);
      release();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
    };
  }, [reduced]);
  return null;
}

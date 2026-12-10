import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "./hooks";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;

/** Smooth-scroll to an element id, respecting Lenis when it is active. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -8, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Jumps straight to an element (no animation): used for deep links, where the target is the starting point. */
export function jumpToId(id: string, offset = -8) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY + offset;
  if (lenis) {
    lenis.resize(); // the page may have grown since Lenis last measured it (lazy pages, labs)
    lenis.scrollTo(y, { immediate: true, force: true });
  }
  else window.scrollTo(0, y);
}

/** Lenis drives the scroll; GSAP's ticker drives Lenis; ScrollTrigger listens to Lenis. Touch keeps native scroll. */
export function SmoothScroll() {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, [reduced]);
  return null;
}

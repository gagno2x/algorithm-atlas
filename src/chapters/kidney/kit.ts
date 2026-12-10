import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Stepper } from "../../ui/useStepper";

/** Small hooks shared by the kidney and school labs. */

export type Mode = "watch" | "try" | "compare";

/**
 * Measures an element so an SVG can use a 1:1 pixel viewBox.
 * That keeps strokes crisp, text at true size and hit targets at a real 44px on phones.
 * The element must get its size from layout, not from its children.
 */
export function useBoxSize<T extends HTMLElement>(fallback: { w: number; h: number }) {
  const ref = useRef<T>(null);
  const [size, setSize] = useState(fallback);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      if (r.width < 8 || r.height < 8) return;
      const w = Math.round(r.width);
      const h = Math.round(r.height);
      setSize((s) => (s.w === w && s.h === h ? s : { w, h }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, size] as const;
}

/**
 * Watch / Try it / Compare. Story step 4 switches to Try it and steps 1-3 back to Watch,
 * but only until the reader touches the tabs themselves.
 */
export function useLabMode(storyStep: number) {
  const [mode, setModeState] = useState<Mode>("watch");
  const touched = useRef(false);
  const setMode = useCallback((m: Mode) => {
    touched.current = true;
    setModeState(m);
  }, []);
  useEffect(() => {
    if (touched.current) return;
    if (storyStep === 4) setModeState("try");
    else if (storyStep >= 1 && storyStep <= 3) setModeState("watch");
  }, [storyStep]);
  /** True when Watch is showing, or is about to because the story moved back to steps 1-3. */
  const watching = mode === "watch" || (!touched.current && storyStep >= 1 && storyStep <= 3);
  return [mode, setMode, watching] as const;
}

/**
 * Lets the story drive the stepper: each story step names a range [from, to] of the animation.
 * With motion allowed the lab jumps to `from` and plays until `to`; with reduced motion it cuts to `to`.
 * Fires only when the story step changes, and only while `enabled` (Watch mode, on screen).
 * Returns the stepper with a `toggle` that cancels any pending story stop.
 */
export function useStoryPlayback(
  s: Stepper,
  storyStep: number,
  enabled: boolean,
  phase: (step: number) => [number, number] | null,
): Stepper {
  const stopAt = useRef<number | null>(null);
  const latest = useRef({ s, enabled, phase });
  latest.current = { s, enabled, phase };

  useEffect(() => {
    const { s: st, enabled: on, phase: ph } = latest.current;
    if (!on) return;
    const range = ph(storyStep);
    if (!range) return;
    const [from, to] = range;
    if (st.reduced || to - from <= 1) {
      stopAt.current = null;
      st.goTo(to);
      return;
    }
    st.goTo(from);
    stopAt.current = to;
    st.play();
  }, [storyStep]);

  useEffect(() => {
    if (stopAt.current !== null && s.index >= stopAt.current) {
      stopAt.current = null;
      latest.current.s.pause();
    }
  }, [s.index]);

  const { toggle: rawToggle, reset: rawReset } = s;
  const toggle = useCallback(() => {
    stopAt.current = null;
    rawToggle();
  }, [rawToggle]);
  const reset = useCallback(() => {
    stopAt.current = null;
    rawReset();
  }, [rawReset]);
  return { ...s, toggle, reset };
}

/** Pauses the stepper while the chapter is off screen. */
export function usePauseWhenHidden(s: Stepper, active: boolean) {
  const { pause } = s;
  useEffect(() => {
    if (!active) pause();
  }, [active, pause]);
}

/** A sanitised useId value that is safe inside url(#...). */
export function svgId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, "");
}

/** Joins a list as "a, b and c" in the reader's language. */
export function joinList(items: string[], and: string) {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} ${and} ${items[items.length - 1]}`;
}

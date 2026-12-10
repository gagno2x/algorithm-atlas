import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../motion/hooks";

export const SPEEDS = [0.5, 1, 2, 4] as const;
export type Speed = (typeof SPEEDS)[number];

/**
 * Drives an algorithm animation: index 0..total (0 = nothing done yet, total = finished).
 * `baseMs` is the delay per step at 1x. Reduced motion disables autoplay start but still allows stepping.
 */
export function useStepper(total: number, baseMs = 600) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<Speed>(1);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!playing) return;
    if (index >= total) {
      setPlaying(false);
      return;
    }
    timer.current = window.setTimeout(() => setIndex((i) => Math.min(total, i + 1)), baseMs / speed);
    return () => window.clearTimeout(timer.current);
  }, [playing, index, total, baseMs, speed]);

  // Clamp when the scenario changes size.
  useEffect(() => {
    setIndex((i) => Math.min(i, total));
  }, [total]);

  const play = useCallback(() => {
    setIndex((i) => (i >= total ? 0 : i));
    setPlaying(true);
  }, [total]);
  const pause = useCallback(() => setPlaying(false), []);
  const toggle = useCallback(() => (playing ? pause() : play()), [playing, pause, play]);
  const step = useCallback((d = 1) => {
    setPlaying(false);
    setIndex((i) => Math.max(0, Math.min(total, i + d)));
  }, [total]);
  const reset = useCallback(() => {
    setPlaying(false);
    setIndex(0);
  }, []);
  const goTo = useCallback((i: number) => {
    setPlaying(false);
    setIndex(Math.max(0, Math.min(total, i)));
  }, [total]);
  const finish = useCallback(() => {
    setPlaying(false);
    setIndex(total);
  }, [total]);

  return { index, total, playing, speed, setSpeed, play, pause, toggle, step, reset, goTo, finish, reduced };
}

export type Stepper = ReturnType<typeof useStepper>;

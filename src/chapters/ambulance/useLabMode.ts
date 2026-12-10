import { useCallback, useEffect, useRef, useState } from "react";

export type Mode = "watch" | "try" | "compare";

/**
 * Lab mode state. Until the reader touches the tabs, the story drives the mode:
 * story steps 0-3 show Watch, step 4 switches to Try it.
 */
export function useLabMode(storyStep: number) {
  const [mode, setModeState] = useState<Mode>("watch");
  const touched = useRef(false);
  useEffect(() => {
    if (touched.current) return;
    setModeState(storyStep >= 4 ? "try" : "watch");
  }, [storyStep]);
  const setMode = useCallback((m: Mode) => {
    touched.current = true;
    setModeState(m);
  }, []);
  return { mode, setMode };
}

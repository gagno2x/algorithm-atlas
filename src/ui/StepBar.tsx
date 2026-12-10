import { useRef, type KeyboardEvent } from "react";
import * as RSlider from "@radix-ui/react-slider";
import { AnimatePresence, motion } from "motion/react";
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import { useI18n } from "../i18n/I18n";
import { DUR, EASE } from "../motion/tokens";
import { SPEEDS, type Stepper } from "./useStepper";
import { cn } from "./cn";

/**
 * Step-control bar (DESIGN.md §9): scrubber above a glass pill with reset, back, play/pause, forward, speed and counter.
 * Keys while focus is inside: Space play/pause, arrows step, R reset, [ ] speed.
 */
export function StepBar({ s, keyEvents = [], className }: { s: Stepper; keyEvents?: number[]; className?: string }) {
  const { t } = useI18n();
  const root = useRef<HTMLDivElement>(null);

  const onKey = (e: KeyboardEvent) => {
    const tag = (e.target as HTMLElement).tagName;
    if (tag === "INPUT") return;
    if (e.key === " ") {
      e.preventDefault();
      s.toggle();
    } else if (e.key === "ArrowRight" && (e.target as HTMLElement).getAttribute("role") !== "slider") s.step(1);
    else if (e.key === "ArrowLeft" && (e.target as HTMLElement).getAttribute("role") !== "slider") s.step(-1);
    else if (e.key === "r" || e.key === "R") s.reset();
    else if (e.key === "]") s.setSpeed(SPEEDS[Math.min(SPEEDS.length - 1, SPEEDS.indexOf(s.speed) + 1)]);
    else if (e.key === "[") s.setSpeed(SPEEDS[Math.max(0, SPEEDS.indexOf(s.speed) - 1)]);
  };

  return (
    <div ref={root} className={cn("flex flex-col gap-2.5", className)} onKeyDown={onKey}>
      <RSlider.Root
        className="relative flex h-5 w-full touch-none items-center select-none"
        min={0}
        max={Math.max(1, s.total)}
        step={1}
        value={[s.index]}
        onValueChange={([v]) => s.goTo(v)}
        aria-label={t.controls.stepOf(s.index, s.total)}
      >
        <RSlider.Track className="relative h-1 grow overflow-hidden rounded-full bg-glacier/15">
          <RSlider.Range className="absolute h-full rounded-full bg-[var(--accent)]" />
        </RSlider.Track>
        {keyEvents.map((k) => (
          <span
            key={k}
            aria-hidden
            className="pointer-events-none absolute top-1/2 h-2 w-0.5 -translate-y-1/2 rounded-full bg-glacier/50"
            style={{ left: `${(k / Math.max(1, s.total)) * 100}%` }}
          />
        ))}
        <RSlider.Thumb className="block size-4 rounded-full border-2 border-[var(--accent)] bg-glacier shadow-[0_2px_10px_rgb(6_10_24/.6)] transition-[width,height] duration-150 hover:size-5" />
      </RSlider.Root>

      <div className="glass-bench flex min-h-14 flex-wrap items-center gap-1 self-start p-1.5 pr-4 max-sm:self-stretch">
        <button type="button" className="btn btn-icon" onClick={s.reset} aria-label={t.controls.reset} title={t.controls.reset}>
          <RotateCcw size={18} strokeWidth={1.75} />
        </button>
        <button
          type="button"
          className="btn btn-icon"
          onClick={() => s.step(-1)}
          disabled={s.index === 0}
          aria-label={t.controls.step + " −1"}
        >
          <SkipBack size={18} strokeWidth={1.75} />
        </button>
        <button
          type="button"
          className="btn btn-play"
          onClick={s.toggle}
          aria-label={s.playing ? t.controls.pause : t.controls.play}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={s.playing ? "pause" : "play"}
              initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6, rotate: 30 }}
              transition={{ duration: DUR.quick, ease: EASE.out }}
              className="grid place-items-center"
            >
              {s.playing ? <Pause size={20} strokeWidth={2.2} /> : <Play size={20} strokeWidth={2.2} className="translate-x-px" />}
            </motion.span>
          </AnimatePresence>
        </button>
        <button
          type="button"
          className="btn btn-icon"
          onClick={() => s.step(1)}
          disabled={s.index >= s.total}
          aria-label={t.controls.step + " +1"}
        >
          <SkipForward size={18} strokeWidth={1.75} />
        </button>

        <div role="group" aria-label={t.controls.speed} className="ml-2 flex rounded-full bg-ink/40 p-0.5">
          {SPEEDS.map((sp) => (
            <button
              key={sp}
              type="button"
              onClick={() => s.setSpeed(sp)}
              aria-pressed={s.speed === sp}
              className={cn(
                "t-data h-8 rounded-full px-2.5 text-[0.8rem] text-mist transition-colors duration-150 hover:text-glacier",
                s.speed === sp && "bg-glacier/12 text-glacier",
              )}
            >
              {sp}×
            </button>
          ))}
        </div>
        <span className="t-data ml-auto pl-3 text-[0.85rem] text-mist sm:ml-3" aria-live="polite">
          {t.controls.stepOf(s.index, s.total)}
        </span>
      </div>
    </div>
  );
}

import * as RSlider from "@radix-ui/react-slider";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { DUR, EASE } from "../motion/tokens";

/** Labelled slider: label left, value right, accent range, value bubble while dragging. */
export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  format = (v) => String(v),
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  format?: (v: number) => string;
}) {
  const [drag, setDrag] = useState(false);
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="flex w-full flex-col gap-2">
      <div className="flex items-baseline justify-between gap-4">
        <span className="t-small text-mist">{label}</span>
        <span className="t-data shrink-0 whitespace-nowrap text-glacier">{format(value)}</span>
      </div>
      <RSlider.Root
        className="relative flex h-6 w-full touch-none items-center select-none"
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={([v]) => onChange(v)}
        onPointerDown={() => setDrag(true)}
        onPointerUp={() => setDrag(false)}
        onLostPointerCapture={() => setDrag(false)}
        aria-label={label}
      >
        <RSlider.Track className="relative h-1 grow rounded-full bg-glacier/15">
          <RSlider.Range className="absolute h-full rounded-full bg-[var(--accent)]" />
        </RSlider.Track>
        <RSlider.Thumb className="block size-5 rounded-full border-2 border-[var(--accent)] bg-glacier shadow-[0_2px_10px_rgb(6_10_24/.6)] transition-transform duration-150 hover:scale-110" />
        <AnimatePresence>
          {drag && (
            <motion.span
              initial={{ opacity: 0, y: 4, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: DUR.quick, ease: EASE.out }}
              className="glass-note t-data pointer-events-none absolute -top-10 -translate-x-1/2 px-2.5 py-1 text-[0.85rem]"
              style={{ left: `${pct}%` }}
            >
              {format(value)}
            </motion.span>
          )}
        </AnimatePresence>
      </RSlider.Root>
    </div>
  );
}

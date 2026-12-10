import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { rng } from "../../algorithms/random";
import { DUR, EASE } from "../../motion/tokens";

const W = 600;
const H = 30;

/** A deterministic seismogram: quiet noise, a sharp P-wave, a long decaying S-wave, then calm. */
const TRACE = (() => {
  const r = rng(7);
  let d = `M0 ${H / 2}`;
  for (let x = 2; x <= W; x += 2) {
    let a = 0.6 + r() * 0.6;
    if (x > 150 && x < 190) a += 5 * ((x - 150) / 40);
    if (x >= 190) a += 13 * Math.exp(-(x - 190) / 70) + 4 * Math.exp(-(x - 190) / 200);
    const y = H / 2 + a * Math.sin(x * 0.9 + r() * 1.4) * (r() < 0.5 ? -1 : 1);
    d += `L${x} ${y.toFixed(1)}`;
  }
  return d;
})();

/** Chapter motif: the trace writes itself once when the lab first comes on screen, then stays still. */
export function Seismo({ active, reduced }: { active: boolean; reduced: boolean }) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (active) setSeen(true);
  }, [active]);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="block h-6 w-full" aria-hidden>
      <line x1={0} x2={W} y1={H / 2} y2={H / 2} stroke="#EEF3FF" strokeOpacity={0.08} vectorEffect="non-scaling-stroke" />
      <motion.path
        d={TRACE}
        fill="none"
        stroke="var(--accent)"
        strokeWidth={1.25}
        strokeLinejoin="round"
        initial={reduced ? false : { pathLength: 0, opacity: 0.4 }}
        animate={seen || reduced ? { pathLength: 1, opacity: 0.85 } : { pathLength: 0, opacity: 0.4 }}
        transition={{ duration: DUR.epic * 1.4, ease: EASE.out }}
      />
    </svg>
  );
}

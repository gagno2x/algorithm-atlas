/** Motion system (DESIGN.md §8). Durations in seconds for Motion/GSAP. */
export const DUR = {
  instant: 0.09,
  quick: 0.16,
  base: 0.26,
  slow: 0.42,
  cinematic: 0.9,
  epic: 1.6,
} as const;

export const EASE = {
  out: [0.22, 1, 0.36, 1] as [number, number, number, number],
  inOut: [0.65, 0, 0.35, 1] as [number, number, number, number],
  in: [0.55, 0, 1, 0.45] as [number, number, number, number],
  settle: [0.34, 1.36, 0.64, 1] as [number, number, number, number],
};

/** GSAP equivalents of the CSS curves. */
export const GSAP_EASE = {
  out: "expo.out",
  inOut: "power3.inOut",
  in: "power3.in",
  settle: "back.out(1.4)",
};

export const SPRING = { type: "spring" as const, stiffness: 420, damping: 32, mass: 0.8 };

export const STAGGER = { list: 0.04, node: 0.024, nodeMax: 0.6 };

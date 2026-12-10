# Specialist brief: shared rules

The project is at `algorithms-that-save-lives/`. It uses Vite 8, React 19, TS strict and Tailwind v4.
Read `DESIGN.md` (the art direction) before writing anything. Follow it exactly: palette, glass tiers, motion tokens and component specs.

## You own only your files
- Write only inside the folders you were assigned. You may add new files there.
- Do NOT edit shared files: `src/ui/*`, `src/layout/*`, `src/motion/*`, `src/i18n/*`, `src/styles.css`, `src/algorithms/*`, `src/chapters/registry.ts`, `src/App.tsx`, `package.json`.
  If you truly need a change in one of them, describe it in your final report instead of making it.
- Do not install packages. The available packages are:
  - react 19, three 0.187, @react-three/fiber 9, @react-three/drei 10, @react-three/postprocessing 3, postprocessing;
  - motion (`import { motion } from "motion/react"`), gsap with ScrollTrigger, lenis, d3 7;
  - @radix-ui/react-slider, react-tabs and react-tooltip; lucide-react; clsx and tailwind-merge.
- Do not start a dev server or browser. The coordinator does the visual QA.
  Check your work with `npx tsc -b`, and with `npx eslint <your folder>` for warnings in your own files.
  For PowerShell, first run: `$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")`.

## Shared building blocks (use them; do not re-create them)
- `useI18n()` from `src/i18n/I18n` returns `{ lang, t }`.
  - `t.controls.*`: play, pause, step, reset, speed, optimal, yours, greedy, run, random, clear, stepOf(a, b), watch, tryIt, compare, modes.
  - `t.labels.*`: see `src/i18n/strings.ts`.
  - `t.ch[id]`: the chapter texts.
  - `fmt(lang, n, digits)` formats numbers.
  - `CARGO_NAMES`, `NODE_NAMES` and `SCHOOL_NAMES` are in `strings.ts`.
  - If you need extra UI words, create `text.ts` in your own folder, shaped as `Record<Lang, {...}>`, and write natural English, Russian and Georgian. Georgian must be real Georgian (Mkhedruli), not transliteration.
- `useStepper(total, baseMs)` from `src/ui/useStepper` returns `index` (0..total), `playing`, `toggle`, `step`, `reset`, `goTo`, `finish` and `reduced`.
- `<StepBar s={stepper} keyEvents={[...]}/>` is the full step-control bar: scrubber, play/pause, speed and counter.
- `<Tabs tabs={[{id,label}]} value onChange label>` is the glass tabs component with a spring lozenge. Use it for the lab modes Watch / Try it / Compare.
- `<Button variant="seed|bead|ghost|icon" loading active>`:
  - seed is the primary button, at most one per lab;
  - bead is the glass secondary button;
  - ghost is an underlined text button.
- `<Slider label value min max step onChange format/>`.
- `<Tooltip content>` (Radix, T3 glass).
- `<ResultStack rows={[{label, value, bar, kind:"yours"|"optimal"|"baseline"}]} matched title/>` is the T5 result sheets. `<Note>` is a T3 callout.
- `useReducedMotion()`, `useInView()` and `useMediaQuery()` are in `src/motion/hooks`. Motion tokens `DUR`, `EASE`, `SPRING` and `STAGGER` are in `src/motion/tokens`.
- CSS classes:
  - glass tiers: `glass-note`, `glass-bench`, `glass-stack`, plus `glass-sheen` for the rim highlight;
  - type: `t-h2`, `t-h3`, `t-small`, `t-data`, `t-body-l`;
  - Tailwind colours: `ink`, `plum`, `glacier`, `mist`, `pom`, `nebula`, and the chapter accents `kidney`, `ambulance`, `cargo`, `vaccine`, `quake`, `school`;
  - `var(--accent)` is already set to the chapter accent on the section.

## Lab contract
- Each lab is `src/chapters/<id>/Lab.tsx` with `export default function Lab({ storyStep, active }: LabProps)`.
  - `storyStep` is 0 for the intro, 1–3 for the three "how it works" steps the reader is on, and 4 for "try it".
  - Use `storyStep` meaningfully. For example: in Watch mode, steps 1–3 jump the animation to the phase that step describes; reaching 4 can switch the lab to Try it, but only if the user has not touched the tabs yet.
  - When `active` is false, pause timers and stop any render loop (`frameloop="never"` for a Canvas).
- The lab fills its container:
  - desktop: a sticky panel `100svh - 112px` tall, at least 560px, with 28px radius and `overflow:hidden`;
  - mobile: auto height. Give the lab a sensible `min-h` and an aspect ratio for the visual on mobile.
- Internal layout, as in DESIGN.md §7:
  - a top row with the mode tabs (left) and a small algorithm label or scenario button (right);
  - the visual fills the middle;
  - the StepBar sits at the bottom in Watch mode, and the Try / Compare controls sit there in the other modes;
  - a ResultStack or Note floats in a corner over the visual where useful. Keep it readable and never let it cover the key part of the visual.
  - Padding is 20–24px desktop and 16px mobile.
- The three modes:
  - **Watch:** the algorithm animates step by step with StepBar. Every step must be visible and meaningful, with a short caption (a Note) saying what just happened in the user's language.
  - **Try it:** the user solves the problem by hand, directly on the visual (click, drag, toggle), and sees a live score.
  - **Compare:** the user's answer, a naive rule of thumb, and the algorithm's optimum in a ResultStack. The visual shows the optimum, with the user's answer as a dashed Glacier overlay where that makes sense.
    - If the user matches the optimum, show one accent ring pulse and set `matched` on the ResultStack.
- Visual quality bar:
  - This is the core of the site. It must feel like a premium, art-directed interactive piece, not a chart library demo.
  - Use SVG with D3 (scales, force, shapes, transitions) or Motion for 2D. Animate meaningful changes: path draw-ins with `pathLength`, nodes igniting, flows as moving dashes or particles.
  - Glows are allowed via SVG filters (feGaussianBlur) on accent elements, used sparingly. Use `vector-effect: non-scaling-stroke` where it helps.
  - Use `viewBox` scaling so the visual is crisp at any size. Hit targets are at least 44px on touch.
- Accessibility:
  - Every interactive element is keyboard-operable with a visible focus.
  - The SVG gets `role="img"` and an `aria-label`, or interactive elements get proper roles and labels.
  - Captions use `aria-live="polite"`.
  - Respect `useReducedMotion()`: no autoplay, and use crossfades instead of motion.
- Performance:
  - No per-frame React state for animations. Use Motion values, CSS transitions, or requestAnimationFrame writing to refs.
  - Memoise heavy computations with `useMemo`.
  - No WebGL unless the chapter is explicitly assigned light 3D.
- Language: all visible text comes from `t`, `NAMES` or your `text.ts`. Never hard-code English in the JSX. Georgian text is longer, so allow wrapping and never truncate it.

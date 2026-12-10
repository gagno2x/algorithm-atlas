# Algorithms That Save Lives: Art Direction

## 1. Concept
The world arrives as a tangle: hundreds of people, places and supplies joined by grey, crossing lines. An algorithm does not add anything to that world. It changes how you see it. So the site is built around a **lens**. Everywhere else the network is noise; through the glass it resolves into a plan: a closed donor cycle, an ambulance route, a matched pair. The look is a Tbilisi night seen through cold glass: deep indigo, plum haze, light that only gathers where a problem is solved. Each chapter is a glass "lab" on a bench, made by a student who wants you to touch everything.

**The one memorable element: the Living Algorithm Tree.** The home hero is a recursion tree grown in glass: translucent filaments rise from one root, split in two at every junction and end in six glass nodes, one per learning area; their twigs are the topics. Light travels from the root to the tips. Pointing at a node lights the whole path back to the root in that area's colour and names it; clicking opens that area in Learn. Under it, the three tracks stand as physical 3D cards on a silver horizon. Every other part of the site stays calm so that this one moment carries the weight. (The chapter labs keep the original idea of the site: the algorithm as a lens that turns a tangle into a plan.)

## 2. Palette
| Name | Hex | Role |
|---|---|---|
| Ink Indigo | `#0F1730` | Page base, glass tint source, text on Pomegranate |
| Dusk Plum | `#2B1E4F` | Radial background haze, lab gradient stop |
| Glacier | `#EEF3FF` | Primary text; "your answer" strokes (dashed) |
| Mist | `#A7B3D1` | Secondary text, inactive controls, unsolved edges at 35% |
| Pomegranate | `#F24E6E` | Brand and primary action. Used sparingly |
| Nebula | `#6A5CFF` | Focus halo, links, selection |

- **Background:** `radial-gradient(120% 80% at 70% 10%, #2B1E4F 0%, #0F1730 55%)` plus a 2% SVG noise overlay, so the glass has something to refract.
- **Contrast on Ink:** Glacier 16:1, Mist 8.5:1, Pomegranate 5.2:1 (AA body). Nebula is 3.7:1 and is used only for non-text UI and focus.
- **Pomegranate buttons get Ink text (5.2:1). Never Glacier on Pomegranate: that is 3.1:1 and fails.**
- **White on glass:** a text-bearing tier must have an Ink tint alpha of **at least 0.66**. Even over a pure white backdrop the composite reaches about #607182, so Glacier on it stays at **5.2:1 or better**.
- Tiers below 0.66 (Bench and other thin glass) may hold only large text (24px+, 3:1) or icons, and the 3D layout keeps bloom out from behind them (§5).
- If `backdrop-filter` is unsupported (`@supports not`), every tint alpha goes up to 0.9.

## 3. Typography
Packages: `@fontsource-variable/unbounded` (display, Latin and Cyrillic), `@fontsource-variable/manrope` (body, Latin and Cyrillic), `@fontsource-variable/noto-sans-georgian` (all Georgian). Unbounded and Manrope have no Mkhedruli, so Georgian gets its own stack instead of relying on glyph fallback.
```css
--font-display: "Unbounded Variable", "Noto Sans Georgian Variable", sans-serif;
--font-body: "Manrope Variable", "Noto Sans Georgian Variable", system-ui, sans-serif;
:lang(ka) { --font-display: "Noto Sans Georgian Variable", sans-serif; --font-body: "Noto Sans Georgian Variable", sans-serif; }
```
| Token | Size (rem) | Latin wght / track / lh | Cyrillic (`:lang(ru)`) | Georgian (`:lang(ka)`) |
|---|---|---|---|---|
| display | clamp(2.5, 5.2vw, 4.75) | 600 / -0.02em / 1.04 | 600 / -0.01em / 1.08, size x0.9 | 700 / 0 / 1.28 |
| h1 | clamp(2, 3.6vw, 3.25) | 600 / -0.015em / 1.08 | 600 / -0.01em / 1.12, size x0.9 | 700 / 0 / 1.3 |
| h2 | 2.25 | 600 / -0.01em / 1.15 | 600 / 0 / 1.18 | 650 / 0 / 1.35 |
| h3 (Manrope) | 1.5 | 700 / -0.005em / 1.25 | 700 / 0 / 1.28 | 650 / 0 / 1.45 |
| body-l | 1.1875 | 450 / 0 / 1.55 | 450 / 0 / 1.58 | 450 / 0.005em / 1.75 |
| body | 1.0625 | 450 / 0 / 1.6 | 450 / 0 / 1.62 | 450 / 0.005em / 1.8 |
| small | 0.875 | 550 / 0.01em / 1.45 | 550 / 0.01em / 1.45 | 500 / 0.01em / 1.6 |
| data | 0.9375 | 600, `tabular-nums` | same | same, digits stay Latin |

- Georgian has no capitals, so `text-transform` is never used anywhere.
- No negative tracking in Georgian, and its line-height is always 0.15–0.25 higher than Latin.
- Russian runs about 20% longer, hence the x0.9 sizes and `text-wrap: balance` on all headings.
- Body measure is max 62ch (Georgian 58ch).
- Weights 600–700 are the ceiling: Unbounded 800 looks toy-like.
- Numbers always use tabular-nums. There is no monospace anywhere.

## 4. Glass system
Every tier except Veil shares a rim-only sheen (the parent needs `position:relative; isolation:isolate`):
```css
.glass::before { content:""; position:absolute; inset:0; padding:1px; border-radius:inherit; pointer-events:none;
  background: linear-gradient(115deg, rgba(255,255,255,.14) 0%, rgba(255,255,255,0) 38% 72%, rgba(255,255,255,.05) 100%);
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); }
```
**T1 Veil (navigation, mobile top bar).** Radius 0, no sheen.
`background: rgba(15,23,48,.68); backdrop-filter: blur(18px) saturate(160%); border-bottom: 1px solid rgba(238,243,255,.10); box-shadow: inset 0 -1px 0 rgba(255,255,255,.04), 0 12px 32px -20px rgba(6,10,24,.8);`
**T2 Lens Panel (hero copy, one per page).** Radius `40px 40px 40px 12px`, so it reads as cut glass, not a card. Large text only; the subline gets `text-shadow: 0 1px 14px rgba(15,23,48,.7)`.
`background: linear-gradient(160deg, rgba(43,30,79,.38), rgba(15,23,48,.52)); backdrop-filter: blur(32px) saturate(140%); border: 1px solid rgba(238,243,255,.14); box-shadow: inset 0 1px 0 rgba(255,255,255,.18), inset 0 0 0 1px rgba(255,255,255,.03), 0 40px 80px -40px rgba(242,78,110,.25);`
**T3 Note (floating info cards, story callouts, tooltips).** Radius `20px 20px 20px 6px`: the 6px corner points at what it annotates. The shadow is tinted with the accent, never grey.
`background: rgba(15,23,48,.72); backdrop-filter: blur(16px) saturate(150%); border: 1px solid rgba(238,243,255,.12); border-left: 2px solid var(--accent); box-shadow: inset 0 1px 0 rgba(255,255,255,.10), 0 18px 40px -24px color-mix(in oklab, var(--accent) 45%, transparent);`
**T4 Bench (simulation controls over a canvas, glass buttons, the tab lozenge).** Nearly clear, radius 999px. Icons and labels of weight 600+ only.
`background: rgba(238,243,255,.05); backdrop-filter: blur(10px); border: 1px solid rgba(238,243,255,.16); box-shadow: inset 0 1px 0 rgba(255,255,255,.12), inset 0 -8px 16px -12px rgba(15,23,48,.6);`
**T5 Stack (result panels, you vs optimal).** Two sheets, radius 14px. "Your result" is on the back sheet (`translate(10px,10px)`, opacity .5), "Optimal" on the front. When the student matches the optimum, the sheets slide together (`--slow`).
`background: rgba(15,23,48,.78); backdrop-filter: blur(24px) saturate(130%); border: 1px solid rgba(238,243,255,.14); box-shadow: inset 0 1px 0 rgba(255,255,255,.14), 0 30px 60px -30px rgba(6,10,24,.9);`
**Lab container (not a tier, the "bench top"):** sits on the solid page background, so it has no blur. `background: linear-gradient(180deg, rgba(43,30,79,.30), rgba(15,23,48,.10)); border: 1px solid rgba(238,243,255,.08); border-radius: 28px;`
**Performance:** at most 4 elements with an active backdrop-filter in view at once; blur capped at 12px on mobile. Never animate `backdrop-filter`: crossfade the opacity of a pre-blurred layer instead.

## 5. 3D hero (the Living Algorithm Tree)
- **Layout:** copy on the left (no panel), the tree on the right with its six branches as real links underneath it ("Fields of study"), and the three track cards (`#tracks`) directly below, so every way in is in the first screen. Mobile: tree on top (max 400px, camera pulled back so all six nodes fit), the branch links as one horizontal scroller, then the copy and the cards.
- **Shape** (`src/hero/treeShape.ts`, shared by the 3D scene and its SVG still): a binary tree, deterministic (seeded). Stem, two limbs, two sub-limbs, six area nodes (Fundamentals, OOP, Data structures, Algorithms, Software engineering, Technologies, in the order of `AREAS`), two twigs per area that split once more (once only on narrow screens), short side shoots on the load-bearing filaments, and a few roots that fade out. Every filament carries a bit mask of the areas it leads to.
- **Material** (`src/hero/AlgorithmTree.tsx`): one merged geometry of tapered tubes, additive, fresnel rim (silver-blue at the stem, cyan toward the tips) with a faint bright core; helical glass fibres wound around the stem and limbs. Nodes: a dark clear shell with a thin-film rim (cyan, lilac, silver shifting with view angle), a lit core in the area colour, and a hairline ring that opens on hover. Junctions and tips are point sprites with a glass rim.
- **Motion:** the tree grows from the root on load (about 2.6 s; a bright growing front); one slow wave of light runs root to tips every ~12 s; the crown sways (the GLSL and JS `sway` must match); dust in three depth layers drifts up and separates by parallax as the camera leans toward the pointer. Leaving the hero, the tree rises, recedes and dims.
- **Interaction:** hover or keyboard focus on a branch link selects an area: its path to the root takes the area colour and carries faster pulses, everything else steps back to 50%, the node grows and a glass label appears. Touch: first tap labels, second tap opens. Click opens `#/learn` scrolled to that area (`openLearnAt`).
- **Fallbacks:** reduced motion: fully grown, still, `frameloop="demand"` (hover still works). Off-screen: `frameloop="never"`. No WebGL 2 (or <2 GB memory): the same tree as SVG, also shown while the 3D chunk loads. Bloom only on wide screens (`intensity 0.85, threshold 0.7`).
- **Background:** cool blue and cyan glows behind the tree, a 56px survey grid masked to the tree's area, and a silver horizon under the cards; the layer fades out at the bottom into the page.
- **Logo:** a small planet with meridians, a gold orbit and satellite, and a Pomegranate route between two nodes (`public/favicon.svg`).
- **Track cards:** perspective 1400px. Each card is a face plus five stacked layers 3px apart (a visible edge on turns), art at translateZ 48px, text at 26px. At rest they fan (rotateX 9deg, rotateY ±10deg) and float; hover flattens, lifts 34px and tilts up to 9deg toward the pointer with a moving sheen. Touch and reduced motion: no tilt, no float.
- **"Choose a track" (`.btn-launch`):** solid Pomegranate pill with Ink text (5.2:1), an Ink well holding an arrow that drops on hover, a light sweep across the pill. **"Explore learning paths" (`.btn-orbit`):** the quieter secondary, a clear glass pill with a silver edge that turns cyan on hover and an arrow that travels.

## 6. Per-chapter identity
Each chapter section sets `--accent`. In "Try it", "You" is drawn as a dashed Glacier stroke (4 4) and "Optimal" as a solid accent stroke. All accents are at least 6:1 on Ink.
| # | Chapter | Accent | Motif | The lab's hero visual |
|---|---|---|---|---|
| 1 | Kidney exchange | Rose `#FF8FB1` | Closed loops, links holding hands | D3 force graph. Each node is a split disc (donor half, recipient half, blood-type letter). A light runs each found cycle once, then the loop stays lit. |
| 2 | Emergency response | Siren Amber `#FFB23F` | Isochrone rings, street grid | SVG city grid (20x14, with a river bend that echoes the Mtkvari). The Dijkstra wavefront spreads as contour bands; the user drags stations. Uncovered blocks pulse Pomegranate. |
| 3 | Aid logistics | Cargo Blue `#4F9DFF` | Crates, the weight line | **Light 3D:** orthographic isometric truck bed with flat-shaded crates labelled value/kg, plus a D3 DP table filling cell by cell below. |
| 4 | Vaccine distribution | Cold Chain `#48E5D9` | Pipes whose width is capacity | SVG network from depot to clinics. Particle density shows flow; saturated edges frost white; the min cut is a dashed glass blade. |
| 5 | Earthquake zones | Ember `#FF7A45` | Seismograph trace, Voronoi cells | **Light 3D:** low-poly terrain (64x64 heightmap, `flatShading`) with collapse reports as points. k centroid pins drop, and Voronoi cells drape over the ground. |
| 6 | School matching | Chalk Lilac `#C3A6FF` | Two columns, ribbons untangling | Students on the left, schools on the right. Proposal arcs cross, rejections fall away, and stable pairs straighten. The 2012 Nobel gets a story Note. |

Only chapters 3 and 5 lazy-load a second R3F canvas. On mobile they fall back to an SVG isometric drawing and a contour map.

## 7. Layout
- **Grid:** 12 columns, 24px gutters, max content width 1240px, outer margin `clamp(16px, 4vw, 56px)`.
- **Spacing scale (px):** 4, 8, 12, 16, 24, 32, 48, 64, 96, 144. Sections are 144 apart (96 on mobile).
- **Alignment:** text is left-aligned in every language, and nothing is centred. The story column and the lab share a top line.
```
PAGE (desktop)
┌ Veil: logo glyph ............................ Chapters ▾   [ქა|En|Ру] ┐
│ display headline (cols 1-6)        LIVING ALGORITHM TREE (cols 7-12)  │  home hero
│ subline                            (six glass nodes = learning areas) │
│ [Choose a track ↓] [Learning paths →]   · Fields of study links ·     │
│ three 3D track cards: SAT Math · Python · Algorithms                  │
│ (algorithms page) chapter labs 1..6 > "How I built this" > footer     │
└───────────────────────────────────────────────────────────────────────┘
CHAPTER LAB (≥1024)
┌ cols 1-5 STORY (scrolls) ┬ cols 6-12 LAB  sticky; top 88px; height calc(100vh - 120px) ┐
│ Chapter 1 of 6 (small)   │ ╭ bench top ──────────────────────────────────────╮ │
│ h1                       │ │ [Watch | Try it | Compare]                       │ │
│ story step 1 (active)    │ │            SVG / canvas visual    ╭ Note ╮       │ │
│ story step 2 (Note)      │ │ ( ⟲  ◁  ▶  ▷   0.5 1 2 4   Step 7 of 23 )       │ │
│ ...                      │ ╰──────────────────────────────────────────────────╯ │
└──────────────────────────┴──────────────────────────────────────────────────────┘
In "Try it" the story collapses to a 64px rail; the lab spans cols 1-12 with Stack docked right.
MOBILE (<768)
┌ Veil 56px + 3px chapter progress line ┐
│ LAB sticky top 56px, aspect 4/3       │
│ story steps as full-width Notes       │
│ Bench step bar fixed at bottom        │
│   bottom: max(12px, safe-area)        │
└───────────────────────────────────────┘
```
- **Tablet (768–1023):** the lab is not sticky; it sits on top with the story below.
- **Touch targets:** 44px minimum.
- **Story steps:** at least 60vh each on desktop.

## 8. Motion system
- **Durations:** `--instant 90ms`, `--quick 160ms`, `--base 260ms`, `--slow 420ms`, `--cinematic 900ms`, `--epic 1600ms` (load only).
- **Easing:** `--ease-out cubic-bezier(.22,1,.36,1)` (default); `--ease-in-out cubic-bezier(.65,0,.35,1)` (scrubs, state morphs); `--ease-in cubic-bezier(.55,0,1,.45)` (exits only); `--ease-settle cubic-bezier(.34,1.36,.64,1)` (node snaps; max one per view); Motion spring `{stiffness:420, damping:32, mass:0.8}` (tab indicator, toggles).
- **Stagger:** lists 40ms. Graph nodes 24ms in BFS order, with the total capped at 600ms.

**Page load, the only orchestrated moment (2.4s max; any input skips to the end state):**
| t (ms) | What happens |
|---|---|
| 0 | Background and Veil are already static. The tree starts growing from its root; a bright front climbs every filament. |
| 900 | Junction beads appear as the front passes them. |
| 1800 | The six area nodes open (scale 0→1) as the front reaches the crown; the twigs finish by ~2600. |
| 1500 | Headline lines reveal through a per-line `clip-path: inset(0 0 100% 0)` mask (`--slow`, 80ms stagger). |
| 1900 | Subline and buttons fade in (`--base`). |
| 2100 | The progress chain draws its line. |

**ScrollTrigger rules:**
- Lenis (`lerp 0.1`) drives `ScrollTrigger.update` via `gsap.ticker`; touch uses native scroll. Only the hero is pinned; labs use CSS sticky.
- Story steps are discrete triggers (`start:"top 60%"`) that call `sim.goTo(step)`. Algorithm state is never scrubbed.
- Scrub (0.6) is allowed only for the hero exit and the progress chain.
- Animate only transform, opacity and clip-path. One timeline per chapter, killed on unmount.

**Entrances, one per element type (no global fade-up):** headings use the line mask. The lab's bench-top border draws clockwise (`--cinematic`), then its nodes ignite in BFS order. Notes slide 12px from their anchored corner. In Stack, the back sheet lands before the front.
**Micro-interactions:** algorithm steps tween at `--base` / speed. An optimal answer gets one accent ring pulse (scale 1→1.04→1, `--slow`). On language switch, text blurs 4px and crossfades (`--quick`).
**Reduced motion:** Lenis off and the Canvas on `frameloop="demand"`. The hero tree is fully grown and still (no sway, no light waves); selecting an area still lights its path. All movement becomes opacity crossfades of `--quick` or less. Simulations default to manual stepping with no autoplay, and story triggers still set lab state instantly.

## 9. Components
No arrow glyphs on buttons (the run button's keyboard chip shows ↵ as a key name, not an arrow). Lucide icons (1.75 stroke, 20px) appear only where they carry meaning. **Focus-visible everywhere:** `outline: 2px solid #EEF3FF; outline-offset: 3px; box-shadow: 0 0 0 6px rgba(106,92,255,.45)`.
| Component | Spec |
|---|---|
| **Primary "Seed"** (one per view) | **Base:** height 52, padding 0 28px, pill, Pomegranate fill, Ink text 650, `box-shadow: inset 0 1px 0 rgba(255,255,255,.35), 0 10px 28px -10px rgba(242,78,110,.6)`. **Hover:** fill `#FF6482`, translateY(-1px), larger shadow, inner highlight follows cursor x (`--mx` radial gradient). **Press:** scale .97 + `inset 0 2px 6px rgba(15,23,48,.35)` (`--instant`). **Loading:** width locked, label kept, 2px conic-gradient ring travels the border (1.2s loop), `aria-busy`. **Disabled:** fill `#5A3A55`, Mist text, no shadow. |
| **Secondary "Bead"** | **Base:** height 48, radius 16px, T4 with tint .10 and border .22, Glacier text 600. **Hover:** border .36, sheen band sweeps across (`::after` -120%→120%, `--slow`). **Press:** tint .16, scale .98. **Loading:** sheen loops every 1.2s, label dims to Mist. **Disabled:** opacity .45, no blur. |
| **Ghost "Ink line"** | **Base:** no fill, Glacier text, 1px Mist underline at offset 6px. **Hover:** underline 2px in `--accent`. **Press:** text Mist. **Loading:** underline dashes march. For "Read the source", "Skip intro". |
| **Buttons by role** (`src/ui/Button.tsx`) | One family, a different shape per job. **Seed** takes the view's `--accent` (chapter colour, Python mint, SAT gold); disabled = accent mixed 24% into Ink with an accent hairline. **Launch** (hero only): 62px Pomegranate pill, Ink well with a dropping arrow. **Orbit** (hero secondary): clear glass pill, silver edge, travelling arrow. **Magnetic primaries:** Launch, Seed, Orbit and Run lean up to 6px toward a fine pointer and spring back (`translate`, `cubic-bezier(.34,1.56,.64,1)`); one delegated listener (`src/motion/PointerFx.tsx`), off on touch and with reduced motion. Interactive glass cards (`a.glass-stack`) catch a soft pointer reflection and take a hint of their accent on the edge; static panels do not. **Run** (Python): seed body + dark play well (spins while running) + keyboard chip. **Stamp** (SAT check/continue): 14px radius, 4px accent-dark base that the press pushes into; hollow and dashed until an answer exists; tick opens its own room and draws in. **Versus** (compare with the algorithm): accent-tinted glass with two marks (dashed you, solid algorithm) that meet on hover. **Shuffle** (new scenario): compact pill, icon turns 180° on a springy ease. **Erase** (clear/reset/restart/try again): Mist text, icon winds back, soft plate on hover. **Toggle** (flag): accent fill + icon pop when pressed. **Hint**: amber-lit bulb, speech-bubble radius, "1/2" count. **Code** (show code / solution): tab with `</>` glyph and turning chevron. **Warn**: Pom-tinted, for stepping past a warning. **Danger**: two taps; armed state fills Pom and a 4 s fuse line burns down, then disarms. **Pair nav**: previous/next as one split pill. All roles respect reduced motion. |
| **Step-control bar** | T4 pill, height 56, padding 6. Order: Reset (`RotateCcw`), Step back, **Play/Pause** (48px accent circle, Ink icon morphing over `--quick`), Step forward, segmented speed `0.5× 1× 2× 4×`, then "Step 7 of 23" in the data style. Above it: a 4px Radix Slider scrubber, one tick per step, 8px accent ticks for key events. Keys: Space, ←/→, R, `[` `]`. Icon buttons are 40px circles (hover tint .10, press scale .94). |
| **Slider (Radix)** | 4px track `rgba(238,243,255,.16)`, range `--accent`. Thumb 20px Glacier with 2px accent ring, 24px on hover. While dragging, a T3 bubble shows the tabular value. Step 1, Shift for 10. Label left and value right, above the track. |
| **Tabs (Radix)** "Watch / Try it / Compare" | Text only: inactive Mist 600, active Glacier. The active marker is a T4 lozenge sliding via Motion `layoutId` with the spring. Tabs size to content; Georgian never truncates. |
| **Tooltip (Radix)** | T3 Note, max-width 18rem, small text, 300ms delay. Enters from the trigger side (scale .96→1, `--quick`), 8px arrow. |
| **Language switch** | Segmented `ქა \| En \| Ру` in the Veil, each label in its own script and font, T4 active lozenge. Full names in `aria-label` and tooltip. On switch: set `<html lang>`, save to localStorage, crossfade the text, keep the scroll position. |
| **Chapter progress "chain"** | Fixed on the right edge: six 14px nodes on a 1px Mist line that fills with each chapter's accent (scrubbed). States: hollow (unseen), accent dot (visited), closed accent ring (matched the optimum in "Try it"). Hover shows a T3 label; click jumps. Mobile: a 3px segmented line under the Veil. |

## 10. Copy voice
- Write like a student explaining to a smart friend. Use "I" for why and how it was built, and "you" for what to do.
- Open every chapter with a person, a place or a number, never a definition. Name the algorithm only after the problem hurts.
- Keep sentences to 22 words or fewer, with one idea per story step.
- Buttons say exactly what happens: "Run Dijkstra", "Load the truck", "Show the best answer".
- Be honest about simplifications, for example: "Real exchanges also test tissue match. Here we only check blood type."
- Banned words: revolutionize, empower, seamless, unlock, harness, journey, cutting-edge.
- Write each language natively. A Georgian teacher reviews the Georgian copy; Russian uses «ёлочки» quotes.
- **Sample headline:** "Who gets the kidney, and where should the ambulance wait?"
- **Sample subline:** "I'm a high-school student in Tbilisi. These are six real problems where a few lines of computer science decide what happens to people. Play with each one, then try to beat the algorithm."

**Cliché review:**
- Indigo and plum, not cream and not black with acid green.
- Radii, tints and accent-tinted shadows differ per tier.
- Sentence-case labels, no middle dots, no button arrows, no single-word headline accents, no monospace.
- Entrances differ by element type.

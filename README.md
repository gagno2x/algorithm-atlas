# Algorithm Atlas

Math and code, one real problem at a time. A trilingual (ქართული / English / Русский) learning site with three tracks:

| Track | What you do |
| --- | --- |
| **Algorithms** | Six interactive labs, each built on a real problem: kidney exchange cycles, ambulance placement (Dijkstra + swaps), relief cargo (0/1 knapsack DP), vaccine distribution (Edmonds–Karp max flow), earthquake relief hubs (k-means++), fair school places (Gale–Shapley). Every lab has *Watch* (step through the algorithm), *Try it* (beat it yourself) and *Compare*, plus the full Python implementation. |
| **Python** | 17 problems from first loops to graphs. Code runs in the browser through Pyodide in a Web Worker, against hidden tests, with a 5-second time limit, hints and an explained model solution. |
| **SAT Math** | 40 original questions across the four digital-SAT math domains, rendered with KaTeX. Timed practice, worked solutions, a mastery map and a mistakes review. Progress is saved in the browser. |

## Stack

React 19 · TypeScript (strict) · Vite 8 · Tailwind CSS 4 · Three.js / React Three Fiber (3D hero, cargo hold) · GSAP ScrollTrigger + Lenis · Motion · D3 · Radix UI · CodeMirror 6 · Pyodide · KaTeX · Vitest + Testing Library · Playwright.

Design direction, tokens and the glass system are in [DESIGN.md](DESIGN.md).

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build
npm test           # unit and component tests
npm run e2e        # Playwright smoke tests (desktop + mobile)
```

## Notes

- Routes are hash-based: `#/algorithms/<chapter>`, `#/python/<problem>`, `#/sat`, `#/sat/practice`.
- Heavy parts load on demand: each lab, the 3D scenes, the code editor and Pyodide.
- Reduced motion is respected everywhere; the 3D hero falls back to SVG on phones and weak GPUs.
- All SAT questions and Python problems are original. Algorithm answers are checked by unit tests.

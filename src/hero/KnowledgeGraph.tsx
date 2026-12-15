import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { forceCollide, forceLink, forceManyBody, forceSimulation, forceX, forceY, type Simulation } from "d3";
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  Crosshair,
  Expand,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  Route,
  Search,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Tag,
  Type,
  X,
} from "lucide-react";
import { AREAS, topicRatio } from "../learn/content";
import { useLearnProgress } from "../learn/progress";
import type { AreaId } from "../learn/types";
import type { Lang } from "../i18n/strings";
import { navigate, openLearnAt } from "../router";
import { buildGraph, shortestPath, type GLink, type GNode } from "./graphData";
import type { GraphText } from "./text";

interface Props {
  lang: Lang;
  reduced: boolean;
  t: GraphText;
  /** An area lit from outside (the hidden list of fields under the graph). */
  focusArea: AreaId | null;
}

/** Camera: the point it looks at, zoom, and the two orbit angles. */
interface Cam {
  tx: number;
  ty: number;
  tz: number;
  k: number;
  yaw: number;
  pitch: number;
}

const MIN_K = 0.3;
const MAX_K = 6;
const FOCAL = 640;
const BASE_YAW = 0.55;
const BASE_PITCH = -0.38;
const PANEL_W = 300;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const ease = (from: number, to: number, f: number) => from + (to - from) * f;
const easeOut = (x: number) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);

function hexRgb(hex: string): [number, number, number] {
  const v = parseInt(hex.slice(1), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
}

/** A soft round glow, drawn once per colour and stamped wherever it is needed. */
function glowSprite(rgb: [number, number, number]): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  const [r, gg, b] = rgb;
  gr.addColorStop(0, `rgba(${r},${gg},${b},0.9)`);
  gr.addColorStop(0.18, `rgba(${r},${gg},${b},0.45)`);
  gr.addColorStop(0.5, `rgba(${r},${gg},${b},0.1)`);
  gr.addColorStop(1, `rgba(${r},${gg},${b},0)`);
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
  return c;
}

/** Control point of the gentle curve each link is drawn as (a bend of 7% of its length, to one side). */
function bend(ax: number, ay: number, bx: number, by: number): [number, number] {
  return [(ax + bx) / 2 - (by - ay) * 0.07, (ay + by) / 2 + (bx - ax) * 0.07];
}
function onCurve(ax: number, ay: number, cx: number, cy: number, bx: number, by: number, t: number): [number, number] {
  const u = 1 - t;
  return [u * u * ax + 2 * u * t * cx + t * t * bx, u * u * ay + 2 * u * t * cy + t * t * by];
}

/**
 * The knowledge graph: every lesson is a note, prerequisites are links, the fields of study are
 * clusters floating at their own depth. Orbit it in 3D or flatten it to 2D, point at a note to
 * light its neighbourhood, click to read about it, trace the shortest path between two lessons.
 */
export default function KnowledgeGraph({ lang, reduced, t, focusArea }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const progress = useLearnProgress();
  const graph = useMemo(() => buildGraph(), []);
  const rgb = useMemo(() => Object.fromEntries(AREAS.map((a) => [a.id, hexRgb(a.accent)])) as Record<AreaId, [number, number, number]>, []);

  const [hover, setHover] = useState<GNode | null>(null);
  const [selected, setSelected] = useState<GNode | null>(null);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [hidden, setHidden] = useState<Set<AreaId>>(() => new Set());
  const [filters, setFilters] = useState(false);
  // Phones get the flat map: a small rotating sphere is unreadable on a narrow screen.
  const [mode, setMode] = useState<"3d" | "2d">(() =>
    typeof window !== "undefined" && window.matchMedia?.("(max-width: 760px)").matches ? "2d" : "3d",
  );
  const [labels, setLabels] = useState(true);
  const [flow, setFlow] = useState(true);
  const [glow, setGlow] = useState(1);
  const [picking, setPicking] = useState(false);
  const [path, setPath] = useState<GNode[] | null>(null);
  const [pathMiss, setPathMiss] = useState(false);
  const [full, setFull] = useState(false);
  const [more, setMore] = useState(false);

  // Everything the frame loop reads lives here, so React renders never restart the scene.
  const st = useRef({
    cam: { tx: 0, ty: 0, tz: 0, k: 1, yaw: BASE_YAW, pitch: BASE_PITCH } as Cam,
    goal: { tx: 0, ty: 0, tz: 0, k: 1, yaw: BASE_YAW, pitch: BASE_PITCH } as Cam,
    zf: mode === "3d" ? 1 : 0,
    userMoved: false,
    lastTouch: 0,
    dragging: false,
    hover: null as GNode | null,
    selected: null as GNode | null,
    picking: false,
    focusArea: null as AreaId | null,
    matches: null as Set<GNode> | null,
    hidden: new Set<AreaId>(),
    path: null as GNode[] | null,
    mode: mode as "3d" | "2d",
    labels: true,
    flow: true,
    glow: 1,
    lang,
    w: 0,
    h: 0,
    t0: 0,
    kick: () => {},
    click: (() => {}) as (n: GNode | null) => void,
    open: (() => {}) as (n: GNode) => void,
  });
  const sim = useRef<Simulation<GNode, GLink> | null>(null);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return graph.nodes
      .filter((n) => n.label[lang].toLowerCase().includes(q) || n.label.en.toLowerCase().includes(q) || n.group?.[lang].toLowerCase().includes(q))
      .sort((a, b) => Number(b.label[lang].toLowerCase().startsWith(q)) - Number(a.label[lang].toLowerCase().startsWith(q)) || b.deg - a.deg);
  }, [query, lang, graph]);

  // Keep the frame loop's view of React state current.
  useEffect(() => {
    const s = st.current;
    s.hover = hover;
    s.selected = selected;
    s.picking = picking;
    s.focusArea = focusArea;
    s.hidden = hidden;
    s.path = path;
    s.mode = mode;
    s.labels = labels;
    s.flow = flow;
    s.glow = glow;
    s.lang = lang;
    s.matches = matches.length ? new Set(matches) : null;
    s.kick();
  }, [hover, selected, picking, focusArea, hidden, path, mode, labels, flow, glow, lang, matches]);

  useEffect(() => {
    for (const n of graph.nodes) if (n.topic) n.ratio = topicRatio(n.topic, progress.solved);
    st.current.kick();
  }, [progress, graph]);

  // Scene: simulation, camera and drawing.
  useEffect(() => {
    const el = canvas.current!;
    const box = wrap.current!;
    const ctx = el.getContext("2d")!;
    const s = st.current;
    const { nodes, links } = graph;
    const N = nodes.length;
    const SX = new Float32Array(N);
    const SY = new Float32Array(N);
    const SS = new Float32Array(N);
    const DZ = new Float32Array(N);
    const order = nodes.map((_, i) => i);

    const sprites = new Map<string, HTMLCanvasElement>();
    const sprite = (c: [number, number, number]) => {
      const key = c.join(",");
      let sp = sprites.get(key);
      if (!sp) sprites.set(key, (sp = glowSprite(c)));
      return sp;
    };

    // Faint far stars, fixed to the scene so they turn with it (slower: parallax).
    const stars = Array.from({ length: 240 }, (_, i) => {
      const u = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
      const v = Math.abs(Math.sin(i * 78.233) * 12345.6789) % 1;
      const a = u * Math.PI * 2;
      const b = Math.acos(2 * v - 1);
      const r = 900 + ((u * 7) % 1) * 500;
      return { x: r * Math.sin(b) * Math.cos(a), y: r * Math.cos(b) * 0.6, z: r * Math.sin(b) * Math.sin(a), s: 0.5 + (i % 5) * 0.2, tw: i * 0.7 };
    });

    // Lessons bloom outward from their hubs.
    const areaAngle = new Map(AREAS.map((a, i) => [a.id, (i / AREAS.length) * Math.PI * 2]));
    for (const n of nodes) {
      const a = areaAngle.get(n.area)!;
      const d = n.kind === "area" ? 40 : 46 + Math.random() * 14;
      n.x = Math.cos(a) * d + (Math.random() - 0.5) * 8;
      n.y = Math.sin(a) * d + (Math.random() - 0.5) * 8;
    }

    const simulation = forceSimulation<GNode>(nodes)
      .force(
        "link",
        forceLink<GNode, GLink>(links)
          .distance((l) => (l.kind === "hub" ? (l.source.kind === "area" && l.target.kind === "area" ? 95 : 26) : 34))
          .strength((l) => (l.kind === "hub" ? 0.55 : 0.12)),
      )
      .force("charge", forceManyBody<GNode>().strength((n) => (n.kind === "area" ? -480 : n.kind === "group" ? -110 : -38)).distanceMax(300))
      .force("collide", forceCollide<GNode>((n) => n.r + 2.5))
      .force("x", forceX<GNode>(0).strength(0.045))
      .force("y", forceY<GNode>(0).strength(0.06))
      .alphaDecay(0.022)
      .velocityDecay(0.32);
    sim.current = simulation;
    if (reduced) {
      simulation.stop();
      simulation.tick(320);
    }
    s.t0 = performance.now();

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const family = getComputedStyle(el).fontFamily;

    const panelRoom = () => (s.selected && s.w > 760 ? PANEL_W : 0);

    /** Camera looking at the whole visible graph. */
    const fit = (): Cam => {
      let cx = 0,
        cy = 0,
        cz = 0,
        m = 0;
      for (const n of nodes) {
        if (s.hidden.has(n.area)) continue;
        cx += n.x!;
        cy += n.y!;
        cz += n.z * s.zf;
        m++;
      }
      if (!m) return { ...s.goal };
      cx /= m;
      cy /= m;
      cz /= m;
      let rmax = 1;
      for (const n of nodes) {
        if (s.hidden.has(n.area)) continue;
        rmax = Math.max(rmax, Math.hypot(n.x! - cx, n.y! - cy, (n.z * s.zf - cz) * 0.45) + n.r);
      }
      const panel = panelRoom();
      const k = clamp((Math.min(s.w - panel, s.h - 90) / 2 - 8) / rmax, MIN_K, 2.4);
      // Shift right along the camera's own horizontal axis, so the graph clears the panel at any rotation.
      const off = panel / 2 / k;
      return { ...s.goal, tx: cx + off * Math.cos(s.goal.yaw), ty: cy + 8 / k, tz: cz + off * Math.sin(s.goal.yaw), k };
    };

    const project = () => {
      const { tx, ty, tz, k, yaw, pitch } = s.cam;
      const cyw = Math.cos(yaw),
        syw = Math.sin(yaw),
        cp = Math.cos(pitch),
        sp = Math.sin(pitch);
      for (let i = 0; i < N; i++) {
        const n = nodes[i];
        const x = n.x! - tx,
          y = n.y! - ty,
          z = n.z * s.zf - tz;
        const x1 = x * cyw + z * syw;
        const z1 = -x * syw + z * cyw;
        const y2 = y * cp - z1 * sp;
        const z2 = y * sp + z1 * cp;
        const p = FOCAL / Math.max(FOCAL * 0.25, FOCAL + z2 * k);
        SX[i] = s.w / 2 + x1 * k * p;
        SY[i] = s.h / 2 + y2 * k * p;
        SS[i] = p;
        DZ[i] = z2;
      }
    };
    /** Any point, already relative to the camera target, to the screen (stars, orbit rings). */
    const toScreen = (x: number, y: number, z: number, parallax = 1): [number, number, number] => {
      const { k, yaw, pitch } = s.cam;
      const yw = yaw * parallax;
      const x1 = x * Math.cos(yw) + z * Math.sin(yw);
      const z1 = -x * Math.sin(yw) + z * Math.cos(yw);
      const y2 = y * Math.cos(pitch) - z1 * Math.sin(pitch);
      const z2 = y * Math.sin(pitch) + z1 * Math.cos(pitch);
      const p = FOCAL / Math.max(FOCAL * 0.25, FOCAL + z2 * k);
      return [s.w / 2 + x1 * k * p, s.h / 2 + y2 * k * p, p];
    };

    /** Which notes are lit: a path, the hovered or selected note and its neighbours, a search, or a field. */
    const focusSet = (): { set: Set<GNode> | null; root: GNode | null } => {
      if (s.path) return { set: new Set(s.path), root: null };
      const r = s.hover ?? s.selected;
      if (r) {
        const set = new Set<GNode>([r]);
        r.nb.forEach((i) => set.add(nodes[i]));
        return { set, root: r };
      }
      if (s.matches) return { set: s.matches, root: null };
      if (s.focusArea) return { set: new Set(nodes.filter((n) => n.area === s.focusArea)), root: null };
      return { set: null, root: null };
    };

    let raf = 0;
    let visible = true;
    let last = performance.now();

    function frame(now: number) {
      raf = 0;
      if (!visible || document.hidden) return;
      const dt = Math.min(64, now - last);
      last = now;
      const { set, root } = focusSet();
      const f = reduced ? 1 : 1 - Math.pow(0.86, dt / 16);

      let busy = false;
      for (const n of nodes) {
        const tv = s.hidden.has(n.area) ? 0 : 1;
        const th = set ? (set.has(n) ? 1 : 0.08) : 1;
        const tg = n === s.hover || n === s.selected ? 1 : 0;
        n.vis = ease(n.vis, tv, f);
        n.hl = ease(n.hl, th, f);
        n.grow = ease(n.grow, tg, f);
        if (Math.abs(n.vis - tv) + Math.abs(n.hl - th) + Math.abs(n.grow - tg) > 0.003) busy = true;
      }

      // 2D and 3D are the same graph: depth eases in and out while the camera levels off.
      const zt = s.mode === "3d" ? 1 : 0;
      s.zf = reduced ? zt : ease(s.zf, zt, 1 - Math.pow(0.92, dt / 16));
      if (Math.abs(s.zf - zt) > 0.001) busy = true;
      else s.zf = zt;

      // A slow drift around the graph while nobody is touching it.
      if (!s.userMoved && (simulation.alpha() > 0.02 || busy)) {
        const g = fit();
        s.goal.tx = g.tx;
        s.goal.ty = g.ty;
        s.goal.tz = g.tz;
        s.goal.k = g.k;
      }
      const c = s.cam,
        g = s.goal;
      const cf = reduced ? 1 : 1 - Math.pow(0.88, dt / 16);
      c.tx = ease(c.tx, g.tx, cf);
      c.ty = ease(c.ty, g.ty, cf);
      c.tz = ease(c.tz, g.tz, cf);
      c.k = ease(c.k, g.k, cf);
      c.yaw = ease(c.yaw, g.yaw, cf);
      c.pitch = ease(c.pitch, g.pitch, cf);
      const camBusy = Math.abs(c.k - g.k) / g.k + Math.abs(c.yaw - g.yaw) + Math.abs(c.pitch - g.pitch) + Math.abs(c.tx - g.tx) + Math.abs(c.ty - g.ty) > 0.002;

      project();
      draw(now, set, root);
      placeTip();

      // Keep going while anything moves; with reduced motion, only until the scene settles.
      const live = !reduced && (s.mode === "3d" || s.flow || set !== null || now - s.t0 < 3000);
      if (live || busy || camBusy || simulation.alpha() > simulation.alphaMin()) raf = requestAnimationFrame(frame);
    }

    function draw(now: number, set: Set<GNode> | null, root: GNode | null) {
      const { k } = s.cam;
      const W = s.w,
        H = s.h;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const elapsed = now - s.t0;
      const appear = (n: GNode) => (reduced ? 1 : easeOut((elapsed - n.order * 120) / 650));
      const glowK = s.glow;

      // Depth fog: nearer notes are brighter.
      let zmin = Infinity,
        zmax = -Infinity;
      for (let i = 0; i < N; i++) {
        if (nodes[i].vis < 0.05) continue;
        zmin = Math.min(zmin, DZ[i]);
        zmax = Math.max(zmax, DZ[i]);
      }
      const zr = Math.max(1, zmax - zmin);
      const fog = (i: number) => 1 - 0.62 * s.zf * ((DZ[i] - zmin) / zr);

      // Stars and two orbit rings: only with depth, and very quiet.
      if (s.zf > 0.02) {
        ctx.globalCompositeOperation = "lighter";
        const intro = Math.min(1, elapsed / 1400);
        for (const p of stars) {
          const [x, y, sc] = toScreen(p.x, p.y, p.z, 0.35);
          if (x < 0 || x > W || y < 0 || y > H) continue;
          const tw = reduced ? 0.7 : 0.55 + 0.45 * Math.sin(now / 1400 + p.tw);
          const sz = p.s * Math.min(1.4, sc);
          ctx.fillStyle = `rgba(220,226,240,${0.24 * tw * s.zf * intro})`;
          ctx.fillRect(x, y, sz, sz);
        }
        ctx.globalCompositeOperation = "source-over";

        let cx = 0,
          cy = 0,
          cz = 0,
          rr = 0;
        for (const n of nodes) {
          cx += n.x!;
          cy += n.y!;
          cz += n.z;
        }
        cx /= N;
        cy /= N;
        cz /= N;
        for (const n of nodes) rr = Math.max(rr, Math.hypot(n.x! - cx, n.z - cz));
        ctx.lineWidth = 1;
        for (const [ring, alpha] of [
          [rr * 1.1, 0.1],
          [rr * 0.6, 0.06],
        ] as const) {
          ctx.strokeStyle = `rgba(200,210,228,${alpha * s.zf * intro})`;
          ctx.beginPath();
          for (let a = 0; a <= 72; a++) {
            const th = (a / 72) * Math.PI * 2;
            const [x, y] = toScreen(cx + Math.cos(th) * ring - s.cam.tx, cy - s.cam.ty, (cz + Math.sin(th) * ring) * s.zf - s.cam.tz);
            if (a === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }

      // Cluster atmosphere: a soft region of colour behind each field.
      ctx.globalCompositeOperation = "lighter";
      for (const a of AREAS) {
        const hub = graph.byId.get(`area:${a.id}`)!;
        if (hub.vis < 0.05) continue;
        const R = 120 * k * SS[hub.i];
        const dim = set ? (set.has(hub) || (root && root.area === a.id) ? 1 : 0.3) : 1;
        ctx.globalAlpha = Math.min(1, 0.08 * glowK * hub.vis * dim * appear(hub) * fog(hub.i));
        ctx.drawImage(sprite(rgb[a.id]), SX[hub.i] - R, SY[hub.i] - R, R * 2, R * 2);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";

      // Links: hairlines with a hierarchy (hub links above prerequisites), lit in the root's colour.
      const onPath = new Set<GLink>();
      if (s.path) {
        for (let i = 1; i < s.path.length; i++) {
          const a = s.path[i - 1],
            b = s.path[i];
          const l = links.find((l) => (l.source === a && l.target === b) || (l.source === b && l.target === a));
          if (l) onPath.add(l);
        }
      }
      const lw = clamp(0.9 * Math.sqrt(k), 0.6, 1.3);
      const flowing: { l: GLink; c: [number, number, number]; a: number; n: number }[] = [];
      links.forEach((l, li) => {
        const a = l.source,
          b = l.target;
        const vis = Math.min(a.vis, b.vis) * Math.min(appear(a), appear(b));
        if (vis < 0.01) return;
        const lit = !!root && (a === root || b === root);
        const pathLit = onPath.has(l);
        const depth = (fog(a.i) + fog(b.i)) / 2;
        let alpha: number;
        let color: string;
        let width = lw;
        if (pathLit) {
          alpha = 0.9;
          color = "236,239,244";
          width = lw * 2.2;
        } else if (lit) {
          alpha = 0.72;
          color = rgb[root!.area].join(",");
          width = lw * 1.6;
        } else {
          alpha = (l.kind === "hub" ? 0.2 : 0.1) * Math.min(a.hl, b.hl) * (set ? 0.8 : 1);
          color = "190,198,214";
        }
        alpha *= vis * depth;
        if (alpha < 0.004) return;
        const [cx, cy] = bend(SX[a.i], SY[a.i], SX[b.i], SY[b.i]);
        ctx.strokeStyle = `rgba(${color},${alpha})`;
        ctx.lineWidth = width;
        ctx.beginPath();
        ctx.moveTo(SX[a.i], SY[a.i]);
        ctx.quadraticCurveTo(cx, cy, SX[b.i], SY[b.i]);
        ctx.stroke();
        if (!reduced) {
          if (pathLit) flowing.push({ l, c: [236, 239, 244], a: vis, n: 3 });
          else if (lit) flowing.push({ l, c: rgb[root!.area], a: vis * depth, n: 2 });
          else if (s.flow && !set && li % 4 === 0) flowing.push({ l, c: rgb[b.area], a: 0.45 * vis * depth, n: 1 });
        }
      });

      // Particles: light travelling from a prerequisite toward what it unlocks.
      if (flowing.length) {
        ctx.globalCompositeOperation = "lighter";
        for (const { l, c, a, n } of flowing) {
          const sp = sprite(c);
          const A = l.source.i,
            B = l.target.i;
          const [cx, cy] = bend(SX[A], SY[A], SX[B], SY[B]);
          const len = Math.hypot(SX[B] - SX[A], SY[B] - SY[A]);
          const dur = 900 + len * 14;
          for (let p = 0; p < n; p++) {
            const ph = (now / dur + p / n + (A * 0.137 + B * 0.071)) % 1;
            const [x, y] = onCurve(SX[A], SY[A], cx, cy, SX[B], SY[B], ph);
            const fade = Math.sin(ph * Math.PI);
            const R = (n === 1 ? 5 : 7) * Math.max(0.7, Math.sqrt(k));
            ctx.globalAlpha = Math.min(1, a * fade * glowK);
            ctx.drawImage(sp, x - R, y - R, R * 2, R * 2);
          }
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
      }

      // Notes, back to front.
      order.sort((i, j) => DZ[j] - DZ[i]);
      const pulse = reduced ? 0.5 : (Math.sin(elapsed / 1100) + 1) / 2;
      for (const i of order) {
        const n = nodes[i];
        const ap = appear(n);
        if (n.vis < 0.01 || ap <= 0) continue;
        const c = rgb[n.area];
        const done = n.kind === "topic" && n.ratio >= 1;
        const R = Math.max(1.2, n.r * k * SS[i] * (1 + n.grow * 0.4) * (0.4 + 0.6 * ap));
        const a = n.vis * (0.12 + 0.88 * n.hl) * fog(i) * ap;
        const x = SX[i],
          y = SY[i];

        // Glow: hubs and solved lessons carry light; the rest only when pointed at.
        const gl = n.kind === "area" ? 0.8 + 0.2 * pulse : n.kind === "group" ? 0.45 : done ? 0.55 : 0.16 + n.grow * 0.6;
        if (gl * glowK > 0.01) {
          const G = R * (n.kind === "area" ? 4.4 : 3.6) * (1 + n.grow * 0.3);
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = Math.min(1, gl * glowK * a);
          ctx.drawImage(sprite(c), x - G, y - G, G * 2, G * 2);
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
        }

        // Body: a lit sphere for hubs and finished lessons, a soft pearl for the rest; a ring for loose notes.
        const isolated = n.kind === "topic" && n.deg <= 1;
        const base: [number, number, number] = n.kind === "topic" && !done && n.ratio === 0 ? [196, 201, 210] : c;
        if (isolated) {
          ctx.strokeStyle = `rgba(${base.join(",")},${a})`;
          ctx.lineWidth = Math.max(1, R * 0.35);
          ctx.beginPath();
          ctx.arc(x, y, R * 0.8, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          const gr = ctx.createRadialGradient(x - R * 0.35, y - R * 0.4, R * 0.1, x, y, R);
          gr.addColorStop(0, `rgba(${Math.min(255, base[0] + 70)},${Math.min(255, base[1] + 70)},${Math.min(255, base[2] + 70)},${a})`);
          gr.addColorStop(1, `rgba(${base[0]},${base[1]},${base[2]},${a * (n.kind === "topic" && !done ? 0.82 : 1)})`);
          ctx.fillStyle = gr;
          ctx.beginPath();
          ctx.arc(x, y, R, 0, Math.PI * 2);
          ctx.fill();
        }
        if (n.kind === "topic" && n.ratio > 0 && !done) {
          ctx.strokeStyle = `rgba(${c.join(",")},${a})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(x, y, R + 2.5, -Math.PI / 2, -Math.PI / 2 + n.ratio * Math.PI * 2);
          ctx.stroke();
        }
        if (n === s.selected) {
          ctx.strokeStyle = `rgba(240,242,246,${0.9 * n.vis})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(x, y, R + 4, 0, Math.PI * 2);
          ctx.stroke();
          if (!reduced) {
            const ph = (elapsed % 1800) / 1800;
            ctx.strokeStyle = `rgba(${c.join(",")},${0.5 * (1 - ph)})`;
            ctx.beginPath();
            ctx.arc(x, y, R + 4 + ph * 14, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      }

      // Labels in screen space: fields always, sub-groups and lessons as you come closer or light them.
      // They are placed by priority and never overlap: a label that would collide tries above its
      // note, and otherwise waits until there is room.
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      const cands: { n: GNode; a: number; pri: number }[] = [];
      for (const i of order) {
        const n = nodes[i];
        if (n.vis < 0.05) continue;
        const scale = k * SS[i];
        const inFocus = set?.has(n) ?? false;
        let a: number;
        if (n.kind === "area") a = 0.95 * (0.25 + 0.75 * n.hl);
        else if (!s.labels) a = 0;
        else if (n.kind === "group") a = Math.max(clamp((scale - 1.1) / 0.5, 0, 1) * 0.7 * n.hl, inFocus ? 0.85 : 0);
        else a = Math.max(clamp((scale - 1.7) / 0.6, 0, 1) * 0.7 * n.hl, inFocus ? 0.9 : 0);
        const lead = n === root || n === s.selected;
        if (lead) a = 1;
        a *= n.vis * fog(i) * appear(n);
        if (a < 0.03) continue;
        const pri = lead ? 0 : n.kind === "area" ? 1 : inFocus ? 2 : n.kind === "group" ? 3 : 4;
        cands.push({ n, a, pri: pri * 10000 + DZ[i] });
      }
      cands.sort((p, q) => p.pri - q.pri);
      const boxes: [number, number, number, number][] = [];
      const hits = (x0: number, y0: number, x1: number, y1: number) => boxes.some(([a0, b0, a1, b1]) => x0 < a1 && x1 > a0 && y0 < b1 && y1 > b0);
      ctx.shadowColor = "rgba(6,7,9,0.95)";
      for (const { n, a } of cands) {
        const i = n.i;
        const y = SY[i];
        if (SX[i] < -40 || SX[i] > W + 40 || y < -20 || y > H + 20) continue;
        const size = n.kind === "area" ? 13.5 : n.kind === "group" ? 11.5 : 11;
        ctx.font = `${n.kind === "area" ? 650 : n.kind === "group" ? 600 : 500} ${size}px ${family}`;
        const text = n.label[s.lang];
        const label = text.length > 36 ? text.slice(0, 34) + "…" : text;
        const tw = ctx.measureText(label).width;
        // Keep labels inside the frame: near an edge they slide inward instead of being cut.
        const x = clamp(SX[i], tw / 2 + 8, W - tw / 2 - 8);
        const rr = n.r * k * SS[i] * (1 + n.grow * 0.4);
        let ty = y + rr + 6;
        if (hits(x - tw / 2 - 3, ty - 2, x + tw / 2 + 3, ty + size + 2)) {
          ty = y - rr - 6 - size;
          if (hits(x - tw / 2 - 3, ty - 2, x + tw / 2 + 3, ty + size + 2)) continue;
        }
        boxes.push([x - tw / 2 - 3, ty - 2, x + tw / 2 + 3, ty + size + 2]);
        ctx.shadowBlur = 6;
        ctx.fillStyle = n.kind === "area" ? `rgba(244,245,247,${a})` : `rgba(214,218,226,${a})`;
        ctx.fillText(label, x, ty);
      }
      ctx.shadowBlur = 0;
    }

    function placeTip() {
      const node = s.hover;
      const box2 = tip.current;
      if (!box2 || !node) return;
      const x0 = SX[node.i],
        y0 = SY[node.i];
      const cw = box2.offsetWidth,
        ch = box2.offsetHeight;
      let x = x0 + 22;
      if (x + cw > s.w - panelRoom() - 10) x = x0 - cw - 22;
      const y = clamp(y0 - ch / 2, 10, s.h - ch - 10);
      box2.style.transform = `translate3d(${Math.round(Math.max(10, x))}px, ${Math.round(y)}px, 0)`;
    }

    function kick() {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    }
    s.kick = kick;
    simulation.on("tick", kick);

    const resize = () => {
      const r = box.getBoundingClientRect();
      s.w = r.width;
      s.h = r.height;
      el.width = Math.round(r.width * dpr);
      el.height = Math.round(r.height * dpr);
      kick();
    };
    resize();
    const first = fit();
    s.goal = { ...s.goal, ...first, yaw: BASE_YAW, pitch: BASE_PITCH };
    s.cam = { ...s.goal, k: first.k * (reduced ? 1 : 0.55), yaw: reduced ? BASE_YAW : BASE_YAW - 0.9 };
    const ro = new ResizeObserver(resize);
    ro.observe(box);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) kick();
    });
    io.observe(box);
    const onVisibility = () => kick();
    document.addEventListener("visibilitychange", onVisibility);

    // Pointer: hover, orbit or pan the background, drag notes in 2D, zoom with Ctrl + wheel.
    const pick = (cx: number, cy: number): GNode | null => {
      const r = el.getBoundingClientRect();
      const x = cx - r.left,
        y = cy - r.top;
      let best: GNode | null = null,
        bd = Infinity;
      for (const i of order) {
        const n = nodes[i];
        if (n.vis < 0.5) continue;
        const reach = Math.max(7, n.r * s.cam.k * SS[i] + 5);
        const d = Math.hypot(SX[i] - x, SY[i] - y);
        if (d < reach && d < bd) {
          best = n;
          bd = d;
        }
      }
      return best;
    };
    let drag: { node: GNode | null; x: number; y: number; cam: Cam; moved: boolean; id: number; pan: boolean } | null = null;
    const flat = () => s.zf < 0.05;

    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      s.lastTouch = performance.now();
      const node = pick(e.clientX, e.clientY);
      drag = { node, x: e.clientX, y: e.clientY, cam: { ...s.goal }, moved: false, id: e.pointerId, pan: e.shiftKey || flat() };
      if (e.pointerType === "mouse") el.setPointerCapture(e.pointerId);
      if (node && flat()) {
        node.fx = node.x;
        node.fy = node.y;
      }
    };
    const move = (e: PointerEvent) => {
      if (drag && drag.id === e.pointerId) {
        const dx = e.clientX - drag.x,
          dy = e.clientY - drag.y;
        if (!drag.moved && Math.hypot(dx, dy) > 4) {
          drag.moved = true;
          s.dragging = true;
          el.dataset.drag = "1";
          if (drag.node && flat()) simulation.alphaTarget(0.25).restart();
          setHover(null);
        }
        if (!drag.moved) return;
        s.lastTouch = performance.now();
        if (drag.node && flat()) {
          const r = el.getBoundingClientRect();
          drag.node.fx = (e.clientX - r.left - s.w / 2) / s.cam.k + s.cam.tx;
          drag.node.fy = (e.clientY - r.top - s.h / 2) / s.cam.k + s.cam.ty;
        } else if (drag.pan) {
          s.userMoved = true;
          const cyw = Math.cos(s.cam.yaw),
            syw = Math.sin(s.cam.yaw);
          s.goal.tx = drag.cam.tx - (dx * cyw) / s.cam.k;
          s.goal.tz = drag.cam.tz - (dx * syw) / s.cam.k;
          s.goal.ty = drag.cam.ty - dy / s.cam.k;
          s.cam.tx = s.goal.tx;
          s.cam.ty = s.goal.ty;
          s.cam.tz = s.goal.tz;
        } else {
          s.goal.yaw = drag.cam.yaw + dx * 0.006;
          s.goal.pitch = clamp(drag.cam.pitch + dy * 0.005, -1.25, 1.25);
          s.cam.yaw = ease(s.cam.yaw, s.goal.yaw, 0.6);
          s.cam.pitch = ease(s.cam.pitch, s.goal.pitch, 0.6);
        }
        kick();
        return;
      }
      if (e.pointerType !== "mouse") return;
      const node = pick(e.clientX, e.clientY);
      el.style.cursor = node ? "pointer" : flat() ? "grab" : "move";
      setHover((h) => (h === node ? h : node));
    };
    const up = (e: PointerEvent) => {
      if (!drag || drag.id !== e.pointerId) return;
      const { node, moved } = drag;
      drag = null;
      s.dragging = false;
      delete el.dataset.drag;
      if (node) {
        node.fx = null;
        node.fy = null;
        simulation.alphaTarget(0);
      }
      if (!moved) s.click(node);
    };
    const leave = () => {
      if (!drag) setHover(null);
    };
    const dbl = (e: MouseEvent) => {
      const node = pick(e.clientX, e.clientY);
      if (node) s.open(node);
    };
    const wheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey && !document.fullscreenElement) return;
      e.preventDefault();
      e.stopPropagation();
      s.userMoved = true;
      s.lastTouch = performance.now();
      s.goal.k = clamp(s.goal.k * Math.exp(-e.deltaY * 0.0022), MIN_K, MAX_K);
      kick();
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("dblclick", dbl);
    el.addEventListener("wheel", wheel, { passive: false });

    kick();
    return () => {
      cancelAnimationFrame(raf);
      simulation.stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("dblclick", dbl);
      el.removeEventListener("wheel", wheel);
      sprites.clear();
      s.kick = () => {};
    };
  }, [graph, reduced, rgb]);

  function flyTo(node: GNode, k: number) {
    const s = st.current;
    s.userMoved = true;
    s.lastTouch = performance.now();
    const panel = s.w > 760 ? PANEL_W : 0;
    s.goal.k = clamp(k, MIN_K, MAX_K);
    const off = panel / 2 / s.goal.k;
    s.goal.tx = node.x! + off * Math.cos(s.goal.yaw);
    s.goal.ty = node.y!;
    s.goal.tz = node.z * s.zf + off * Math.sin(s.goal.yaw);
    s.kick();
  }
  function openNode(node: GNode) {
    if (node.kind === "topic") navigate("learn", node.id);
    else openLearnAt(`area-${node.area}`);
  }
  /** A click on the canvas: select a note (or finish a path); the background clears. */
  function clickNode(node: GNode | null) {
    const s = st.current;
    if (!node) {
      setSelected(null);
      setPath(null);
      setPicking(false);
      setPathMiss(false);
      return;
    }
    if (s.picking && s.selected && node !== s.selected) {
      const p = shortestPath(graph.nodes, s.selected, node);
      setPath(p);
      setPathMiss(!p);
      setPicking(false);
      return;
    }
    setPath(null);
    setPathMiss(false);
    setMore(false);
    setSelected(node);
    flyTo(node, Math.max(s.goal.k, 1.6));
  }
  // The canvas listeners are attached once; they call the latest handlers through the ref.
  useEffect(() => {
    st.current.click = clickNode;
    st.current.open = openNode;
  });

  const fitView = () => {
    const s = st.current;
    s.userMoved = false;
    s.goal.yaw = s.mode === "3d" ? BASE_YAW : 0;
    s.goal.pitch = s.mode === "3d" ? BASE_PITCH : 0;
    s.kick();
  };
  const zoom = (f: number) => {
    const s = st.current;
    s.userMoved = true;
    s.goal.k = clamp(s.goal.k * f, MIN_K, MAX_K);
    s.kick();
  };
  const switchMode = (m: "3d" | "2d") => {
    const s = st.current;
    setMode(m);
    s.goal.yaw = m === "3d" ? BASE_YAW : 0;
    s.goal.pitch = m === "3d" ? BASE_PITCH : 0;
    s.userMoved = false;
    s.kick();
  };
  const toggleArea = (id: AreaId) =>
    setHidden((h) => {
      const n = new Set(h);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  const toggleFull = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void root.current?.requestFullscreen?.();
  };
  useEffect(() => {
    const on = () => {
      setFull(document.fullscreenElement === root.current);
      st.current.userMoved = false;
    };
    document.addEventListener("fullscreenchange", on);
    return () => document.removeEventListener("fullscreenchange", on);
  }, []);

  const choose = (n: GNode) => {
    setSearchOpen(false);
    setQuery("");
    clickNode(n);
    flyTo(n, 2.4);
  };
  const searchKeys = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => Math.min(c + 1, Math.min(6, matches.length - 1)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => Math.max(0, c - 1));
    } else if (e.key === "Enter" && matches[cursor]) {
      choose(matches[cursor]);
    } else if (e.key === "Escape") {
      setQuery("");
      setSearchOpen(false);
    }
  };
  const rootKeys = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape" && (selected || path)) {
      setSelected(null);
      setPath(null);
      setPicking(false);
    }
  };

  const topicCount = graph.nodes.filter((n) => n.kind === "topic").length;
  const doneCount = graph.nodes.filter((n) => n.kind === "topic" && n.topic && topicRatio(n.topic, progress.solved) >= 1).length;
  const tipNode = hover && hover !== selected ? hover : null;

  return (
    <div ref={root} className="kg" data-full={full || undefined} onKeyDown={rootKeys}>
      <div className="kg-bar">
        <span className="kg-tab">
          <GraphGlyph />
          {t.tab}
        </span>

        <div className="kg-searchbox">
          <label className="kg-search">
            <Search size={14} strokeWidth={2} aria-hidden />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setCursor(0);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              onBlur={() => setSearchOpen(false)}
              onKeyDown={searchKeys}
              placeholder={t.search}
              aria-label={t.search}
              spellCheck={false}
              role="combobox"
              aria-expanded={searchOpen && !!query}
              aria-controls="kg-results"
            />
            {query && (
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => setQuery("")} aria-label={t.clear}>
                <X size={12} strokeWidth={2.4} />
              </button>
            )}
          </label>
          {searchOpen && query && (
            <ul id="kg-results" className="kg-results" role="listbox">
              {matches.length === 0 && <li className="kg-results-empty">{t.noResults}</li>}
              {matches.slice(0, 7).map((n, i) => (
                <li key={n.id} role="option" aria-selected={i === cursor}>
                  <button
                    type="button"
                    tabIndex={-1}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => choose(n)}
                    onMouseEnter={() => setCursor(i)}
                    style={{ "--accent": n.accent } as CSSProperties}
                  >
                    <span className="kg-dot" aria-hidden />
                    <span className="kg-results-title">{n.label[lang]}</span>
                    <span className="kg-results-area">{AREAS.find((a) => a.id === n.area)!.title[lang]}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="kg-bar-end">
          <div className="kg-seg" role="group" aria-label="2D / 3D">
            <button type="button" aria-pressed={mode === "3d"} onClick={() => switchMode("3d")}>
              {t.mode3d}
            </button>
            <button type="button" aria-pressed={mode === "2d"} onClick={() => switchMode("2d")}>
              {t.mode2d}
            </button>
          </div>
          <button type="button" className="kg-icon" aria-pressed={filters} aria-label={t.filter} title={t.filter} onClick={() => setFilters((f) => !f)}>
            <SlidersHorizontal size={15} strokeWidth={2} />
            {hidden.size > 0 && <span className="kg-icon-badge" aria-hidden />}
          </button>
          <button type="button" className="kg-icon" aria-label={t.fullscreen} title={t.fullscreen} onClick={toggleFull}>
            {full ? <Minimize2 size={15} strokeWidth={2} /> : <Expand size={15} strokeWidth={2} />}
          </button>
        </div>
      </div>

      <div ref={wrap} className="kg-stage">
        <canvas ref={canvas} className="kg-canvas" aria-hidden />

        <div ref={tip} className="kg-tip" data-on={tipNode ? "" : undefined} style={{ "--accent": tipNode?.accent } as CSSProperties} aria-hidden>
          {tipNode && <Tooltip node={tipNode} lang={lang} t={t} />}
        </div>

        <div className="kg-legend" role="group" aria-label={t.filter} data-on={filters || undefined}>
          <div className="kg-legend-head">
            <span>{t.fields}</span>
            <button type="button" onClick={() => setHidden(new Set())} disabled={hidden.size === 0}>
              {t.all}
            </button>
          </div>
          {AREAS.map((a) => (
            <button key={a.id} type="button" className="kg-chip" aria-pressed={!hidden.has(a.id)} style={{ "--accent": a.accent } as CSSProperties} onClick={() => toggleArea(a.id)}>
              <span aria-hidden />
              {a.title[lang]}
            </button>
          ))}
        </div>

        {selected && (
          <Panel
            key={selected.id}
            node={selected}
            graph={graph.nodes}
            lang={lang}
            t={t}
            more={more}
            onMore={() => setMore(true)}
            picking={picking}
            path={path}
            pathMiss={pathMiss}
            onPick={() => {
              setPicking((p) => !p);
              setPath(null);
              setPathMiss(false);
            }}
            onClose={() => clickNode(null)}
            onSelect={(n) => clickNode(n)}
            onOpen={() => openNode(selected)}
          />
        )}

        <div className="kg-dock">
          <button type="button" onClick={() => selected && flyTo(selected, 2.8)} disabled={!selected} title={t.focus}>
            <Crosshair size={15} strokeWidth={2} />
            <span>{t.focus}</span>
          </button>
          <button type="button" onClick={fitView} title={t.fit}>
            <Maximize2 size={14} strokeWidth={2} />
            <span>{t.fit}</span>
          </button>
          <span className="kg-dock-sep" aria-hidden />
          <label className="kg-glow" title={t.intensity}>
            <Sun size={15} strokeWidth={2} aria-hidden />
            <input type="range" min={0} max={1.6} step={0.05} value={glow} onChange={(e) => setGlow(Number(e.target.value))} aria-label={t.intensity} />
            <span className="kg-glow-n">{Math.round(glow * 100)}%</span>
          </label>
          <span className="kg-dock-sep" aria-hidden />
          <button type="button" aria-pressed={labels} onClick={() => setLabels((v) => !v)} title={t.labels}>
            <Type size={15} strokeWidth={2} />
            <span>{t.labels}</span>
          </button>
          <button type="button" aria-pressed={flow} onClick={() => setFlow((v) => !v)} title={t.particles}>
            <Sparkles size={15} strokeWidth={2} />
            <span>{t.particles}</span>
          </button>
        </div>

        <div className="kg-zoom">
          <button type="button" onClick={() => zoom(1.3)} aria-label={t.zoomIn}>
            <Plus size={14} strokeWidth={2} />
          </button>
          <button type="button" onClick={() => zoom(1 / 1.3)} aria-label={t.zoomOut}>
            <Minus size={14} strokeWidth={2} />
          </button>
        </div>

        <p className="kg-stats">
          <span>
            {topicCount} {t.notes}
          </span>
          <span>
            {graph.links.length} {t.links}
          </span>
          <span>
            {doneCount} {t.done}
          </span>
          <span className="kg-hint">{mode === "3d" ? t.hint3d : t.hint2d}</span>
        </p>

        {picking && <p className="kg-toast">{t.pathPick}</p>}
      </div>
    </div>
  );
}

function GraphGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="kg-glyph">
      <path d="M3.6 4.2 8 8l4.8-3.4M8 8l-3.4 4.8M8 8l4.4 3.9" stroke="currentColor" strokeOpacity=".45" strokeWidth="1.1" />
      <circle cx="8" cy="8" r="2.1" fill="currentColor" />
      <circle cx="3.6" cy="4.2" r="1.4" fill="currentColor" fillOpacity=".7" />
      <circle cx="12.8" cy="4.6" r="1.4" fill="currentColor" fillOpacity=".7" />
      <circle cx="4.6" cy="12.8" r="1.4" fill="currentColor" fillOpacity=".7" />
      <circle cx="12.4" cy="11.9" r="1.4" fill="currentColor" fillOpacity=".7" />
    </svg>
  );
}

function crumbs(node: GNode, lang: Lang): string {
  const area = AREAS.find((a) => a.id === node.area)!.title[lang];
  return node.kind === "topic" && node.group ? `${area} / ${node.group[lang]}` : area;
}

function tags(node: GNode, t: GraphText): string[] {
  return node.levels.map((l) => `#${t.levels[l]}`);
}

function Tooltip({ node, lang, t }: { node: GNode; lang: Lang; t: GraphText }) {
  const area = AREAS.find((a) => a.id === node.area)!;
  return (
    <>
      <p className="kg-tip-title">
        <span className="kg-dot" aria-hidden />
        {node.label[lang]}
      </p>
      <p className="kg-tip-crumb">{crumbs(node, lang)}</p>
      <p className="kg-tip-io">
        {node.kind === "topic" ? (
          <>
            <span>
              <ArrowDownLeft size={12} strokeWidth={2.2} aria-hidden />
              {t.incoming}: {node.incoming}
            </span>
            <span>
              <ArrowUpRight size={12} strokeWidth={2.2} aria-hidden />
              {t.outgoing}: {node.outgoing}
            </span>
          </>
        ) : (
          <span>
            <Route size={12} strokeWidth={2.2} aria-hidden />
            {t.total}: {node.deg}
          </span>
        )}
      </p>
      {node.levels.length > 0 && (
        <p className="kg-tags">
          {tags(node, t).map((g) => (
            <span key={g}>{g}</span>
          ))}
        </p>
      )}
      <p className="kg-tip-sum">{node.topic ? node.topic.summary[lang] : area.blurb[lang]}</p>
      <p className="kg-tip-foot">{t.clickToSelect}</p>
    </>
  );
}

interface PanelProps {
  node: GNode;
  graph: GNode[];
  lang: Lang;
  t: GraphText;
  more: boolean;
  onMore: () => void;
  picking: boolean;
  path: GNode[] | null;
  pathMiss: boolean;
  onPick: () => void;
  onClose: () => void;
  onSelect: (n: GNode) => void;
  onOpen: () => void;
}

/** Details for the selected note: where it sits, how connected it is, and its neighbourhood. */
function Panel({ node, graph, lang, t, more, onMore, picking, path, pathMiss, onPick, onClose, onSelect, onOpen }: PanelProps) {
  const area = AREAS.find((a) => a.id === node.area)!;
  const related = [...node.nb].map((i) => graph[i]).sort((a, b) => Number(b.kind === "topic") - Number(a.kind === "topic") || b.deg - a.deg);
  const shown = more ? related : related.slice(0, 5);
  const topic = node.topic;
  return (
    <aside className="kg-panel" style={{ "--accent": node.accent } as CSSProperties} aria-label={node.label[lang]}>
      <header className="kg-panel-head">
        <span className="kg-panel-mark" aria-hidden />
        <h3>{node.label[lang]}</h3>
        <button type="button" className="kg-icon" onClick={onClose} aria-label={t.close}>
          <X size={15} strokeWidth={2} />
        </button>
      </header>
      <p className="kg-panel-crumb">{crumbs(node, lang)}</p>
      {node.levels.length > 0 && (
        <p className="kg-tags">
          <Tag size={11} strokeWidth={2.2} aria-hidden />
          {tags(node, t).map((g) => (
            <span key={g}>{g}</span>
          ))}
        </p>
      )}
      <p className="kg-panel-sum">{topic ? topic.summary[lang] : area.blurb[lang]}</p>

      <dl className="kg-panel-stats">
        {topic && (
          <>
            <div>
              <dt>
                <ArrowDownLeft size={13} strokeWidth={2} aria-hidden />
                {t.incoming}
              </dt>
              <dd>{node.incoming}</dd>
            </div>
            <div>
              <dt>
                <ArrowUpRight size={13} strokeWidth={2} aria-hidden />
                {t.outgoing}
              </dt>
              <dd>{node.outgoing}</dd>
            </div>
          </>
        )}
        <div>
          <dt>
            <Route size={13} strokeWidth={2} aria-hidden />
            {t.total}
          </dt>
          <dd>{node.deg}</dd>
        </div>
        {topic && (
          <div>
            <dt>
              {topic.minutes} {t.min} · {topic.exercises.length} {t.tasks}
            </dt>
            <dd>{Math.round(node.ratio * 100)}%</dd>
          </div>
        )}
      </dl>
      {topic && (
        <span className="kg-panel-bar" aria-hidden>
          <span style={{ width: `${Math.max(2, Math.round(node.ratio * 100))}%` }} />
        </span>
      )}

      <div className="kg-panel-actions">
        <button type="button" className="kg-btn-primary" onClick={onOpen}>
          {t.open}
          <ArrowRight size={15} strokeWidth={2.2} />
        </button>
        <button type="button" className="kg-btn" aria-pressed={picking} onClick={onPick}>
          <Route size={14} strokeWidth={2} />
          {t.path}
        </button>
      </div>

      {(path || pathMiss) && (
        <div className="kg-path">
          {pathMiss || !path ? (
            <p className="kg-path-miss">{t.pathNone}</p>
          ) : (
            <>
              <p className="kg-path-head">{t.pathSteps(path.length - 1)}</p>
              <ol>
                {path.map((p) => (
                  <li key={p.id} style={{ "--accent": p.accent } as CSSProperties}>
                    <button type="button" onClick={() => onSelect(p)}>
                      <span className="kg-dot" aria-hidden />
                      {p.label[lang]}
                    </button>
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      )}

      <p className="kg-panel-label">{t.related}</p>
      <ul className="kg-related">
        {shown.map((n) => (
          <li key={n.id} style={{ "--accent": n.accent } as CSSProperties}>
            <button type="button" onClick={() => onSelect(n)}>
              <span className="kg-dot" aria-hidden />
              <span>{n.label[lang]}</span>
            </button>
          </li>
        ))}
      </ul>
      {!more && related.length > 5 && (
        <button type="button" className="kg-more" onClick={onMore}>
          {t.showMore} ({related.length - 5})
        </button>
      )}
    </aside>
  );
}

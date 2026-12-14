import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { forceCollide, forceLink, forceManyBody, forceSimulation, forceX, forceY, type Simulation } from "d3";
import { Maximize2, Minus, Plus, Search, SlidersHorizontal, X } from "lucide-react";
import { AREAS, topicRatio } from "../learn/content";
import { useLearnProgress } from "../learn/progress";
import type { AreaId } from "../learn/types";
import type { Lang } from "../i18n/strings";
import { navigate, openLearnAt } from "../router";
import { buildGraph, type GLink, type GNode } from "./graphData";
import type { GraphText } from "./text";

interface Props {
  lang: Lang;
  reduced: boolean;
  t: GraphText;
  /** An area lit from outside (the list of fields under the graph). */
  focusArea: AreaId | null;
}

interface Cam {
  x: number;
  y: number;
  k: number;
}

const LINK = "167,179,209";
const MIN_K = 0.35;
const MAX_K = 5;
const ease = (from: number, to: number, f: number) => from + (to - from) * f;

function hexRgb(hex: string): string {
  const v = parseInt(hex.slice(1), 16);
  return `${(v >> 16) & 255},${(v >> 8) & 255},${v & 255}`;
}

/**
 * A vault-style knowledge graph drawn on a canvas: every lesson is a note, prerequisites are links.
 * Point at a note to light it and its neighbours, drag notes around (the rest of the graph follows),
 * drag the background to pan, Ctrl + scroll or pinch to zoom, click a note to open it.
 */
export default function KnowledgeGraph({ lang, reduced, t, focusArea }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const progress = useLearnProgress();
  const graph = useMemo(() => buildGraph(), []);
  const rgb = useMemo(() => Object.fromEntries(AREAS.map((a) => [a.id, hexRgb(a.accent)])), []);

  const [hover, setHover] = useState<GNode | null>(null);
  const [pinned, setPinned] = useState<GNode | null>(null);
  const [query, setQuery] = useState("");
  const [hidden, setHidden] = useState<Set<AreaId>>(() => new Set());
  const [filters, setFilters] = useState(false);
  const [chipArea, setChipArea] = useState<AreaId | null>(null);

  // Everything the frame loop reads lives in refs, so React renders never restart the simulation.
  const st = useRef({
    cam: { x: 0, y: 0, k: 1 } as Cam,
    goal: { x: 0, y: 0, k: 1 } as Cam,
    userMoved: false,
    hover: null as GNode | null,
    pinned: null as GNode | null,
    focusArea: null as AreaId | null,
    matches: null as Set<GNode> | null,
    hidden: new Set<AreaId>(),
    lang,
    w: 0,
    h: 0,
    dirty: true,
    born: 0,
  });
  const sim = useRef<Simulation<GNode, GLink> | null>(null);

  // Keep the frame loop's view of React state current.
  useEffect(() => {
    const s = st.current;
    s.hover = hover;
    s.pinned = pinned;
    s.focusArea = focusArea ?? chipArea;
    s.hidden = hidden;
    s.lang = lang;
    const q = query.trim().toLowerCase();
    s.matches = q ? new Set(graph.nodes.filter((n) => n.label[lang].toLowerCase().includes(q) || n.label.en.toLowerCase().includes(q))) : null;
    s.dirty = true;
  }, [hover, pinned, focusArea, chipArea, hidden, query, lang, graph]);

  useEffect(() => {
    for (const n of graph.nodes) if (n.topic) n.ratio = topicRatio(n.topic, progress.solved);
    st.current.dirty = true;
  }, [progress, graph]);

  // Simulation, camera and drawing.
  useEffect(() => {
    const el = canvas.current!;
    const box = wrap.current!;
    const ctx = el.getContext("2d")!;
    const s = st.current;
    const { nodes, links } = graph;

    // Start every note near its hub so the graph blooms outward from the middle.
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
    simulation.on("tick", () => (s.dirty = true));
    s.born = performance.now();

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const family = getComputedStyle(el).fontFamily;
    const resize = () => {
      const r = box.getBoundingClientRect();
      s.w = r.width;
      s.h = r.height;
      el.width = Math.round(r.width * dpr);
      el.height = Math.round(r.height * dpr);
      s.dirty = true;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);

    const fit = (): Cam => {
      let x0 = Infinity,
        y0 = Infinity,
        x1 = -Infinity,
        y1 = -Infinity;
      for (const n of nodes) {
        if (s.hidden.has(n.area)) continue;
        x0 = Math.min(x0, n.x! - n.r);
        y0 = Math.min(y0, n.y! - n.r);
        x1 = Math.max(x1, n.x! + n.r);
        y1 = Math.max(y1, n.y! + n.r);
      }
      if (!isFinite(x0)) return { x: 0, y: 0, k: 1 };
      const pad = 44;
      const k = Math.min((s.w - pad * 2) / (x1 - x0 || 1), (s.h - pad * 2 - 40) / (y1 - y0 || 1));
      return { x: (x0 + x1) / 2, y: (y0 + y1) / 2 + 8 / k, k: Math.max(MIN_K, Math.min(2.2, k)) };
    };
    const first = fit();
    s.cam = { ...first, k: first.k * (reduced ? 1 : 0.6) };
    s.goal = first;

    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(box);

    function focusSet(): { set: Set<GNode> | null; root: GNode | null } {
      const root = s.hover ?? s.pinned;
      if (root) {
        const set = new Set<GNode>([root]);
        root.nb.forEach((i) => set.add(nodes[i]));
        return { set, root };
      }
      if (s.matches) return { set: s.matches, root: null };
      if (s.focusArea) {
        return { set: new Set(nodes.filter((n) => n.area === s.focusArea)), root: null };
      }
      return { set: null, root: null };
    }

    function frame() {
      raf = 0;
      if (!visible) return;
      const now = performance.now();
      const { set, root } = focusSet();
      const step = reduced ? 1 : 0.16;

      // Ease every node's emphasis and visibility.
      let moving = false;
      for (const n of nodes) {
        const tv = s.hidden.has(n.area) ? 0 : 1;
        const th = set ? (set.has(n) ? 1 : 0.1) : 1;
        const nv = ease(n.vis, tv, step);
        const nh = ease(n.hl, th, step);
        if (Math.abs(nv - tv) > 0.002 || Math.abs(nh - th) > 0.002) moving = true;
        n.vis = Math.abs(nv - tv) < 0.002 ? tv : nv;
        n.hl = Math.abs(nh - th) < 0.002 ? th : nh;
      }

      // The camera follows the blooming graph until the visitor takes over.
      if (!s.userMoved && simulation.alpha() > 0.02) s.goal = fit();
      const c = s.cam;
      const g = s.goal;
      const f = reduced ? 1 : 0.12;
      c.x = ease(c.x, g.x, f);
      c.y = ease(c.y, g.y, f);
      c.k = ease(c.k, g.k, f);
      if (Math.abs(c.k - g.k) > 0.0005 || Math.abs(c.x - g.x) > 0.05 || Math.abs(c.y - g.y) > 0.05) moving = true;

      draw(now, set, root);
      positionCard();
      const live = simulation.alpha() > simulation.alphaMin() && !reduced;
      if (moving || live || s.dirty || hasDone) raf = requestAnimationFrame(frame);
      s.dirty = false;
    }
    let hasDone = false;

    const toScreen = (x: number, y: number): [number, number] => [(x - s.cam.x) * s.cam.k + s.w / 2, (y - s.cam.y) * s.cam.k + s.h / 2];

    function draw(now: number, set: Set<GNode> | null, root: GNode | null) {
      const { k } = s.cam;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, s.w, s.h);
      ctx.setTransform(dpr * k, 0, 0, dpr * k, dpr * (s.w / 2 - s.cam.x * k), dpr * (s.h / 2 - s.cam.y * k));

      // Links: hairlines, lit in the root's colour when they touch it.
      const lw = 0.9 / Math.sqrt(k);
      for (const l of links) {
        const a = l.source;
        const b = l.target;
        const vis = Math.min(a.vis, b.vis);
        if (vis < 0.01) continue;
        const lit = root && (a === root || b === root);
        const alpha = lit ? 0.85 : (l.kind === "hub" ? 0.2 : 0.13) * Math.min(a.hl, b.hl) * (set ? 0.9 : 1);
        ctx.strokeStyle = lit ? `rgba(${rgb[root.area]},${alpha * vis})` : `rgba(${LINK},${alpha * vis})`;
        ctx.lineWidth = lit ? lw * 1.8 : lw;
        ctx.beginPath();
        ctx.moveTo(a.x!, a.y!);
        ctx.lineTo(b.x!, b.y!);
        ctx.stroke();
      }

      // Nodes: hubs solid, lessons dim until solved. A ring shows partial progress.
      hasDone = false;
      const pulse = reduced ? 0 : (Math.sin((now - s.born) / 900) + 1) / 2;
      for (const n of nodes) {
        if (n.vis < 0.01) continue;
        const a = n.vis * (0.18 + 0.82 * n.hl);
        const c = rgb[n.area];
        const done = n.kind === "topic" && n.ratio >= 1;
        if (done) hasDone = true;
        if (done || n.kind === "area") {
          const halo = n.r * (n.kind === "area" ? 3.2 : 2.6 + pulse * 0.6);
          const gr = ctx.createRadialGradient(n.x!, n.y!, n.r * 0.6, n.x!, n.y!, halo);
          gr.addColorStop(0, `rgba(${c},${0.32 * a})`);
          gr.addColorStop(1, `rgba(${c},0)`);
          ctx.fillStyle = gr;
          ctx.beginPath();
          ctx.arc(n.x!, n.y!, halo, 0, Math.PI * 2);
          ctx.fill();
        }
        const fill = n.kind === "topic" ? (done ? 1 : 0.42 + n.ratio * 0.3) : 1;
        ctx.fillStyle = n.kind === "topic" && !done && n.ratio === 0 ? `rgba(196,204,226,${a * 0.75})` : `rgba(${c},${a * fill})`;
        ctx.beginPath();
        ctx.arc(n.x!, n.y!, n.r, 0, Math.PI * 2);
        ctx.fill();
        if (n.kind === "topic" && n.ratio > 0 && !done) {
          ctx.strokeStyle = `rgba(${c},${a})`;
          ctx.lineWidth = 0.9 / Math.sqrt(k);
          ctx.beginPath();
          ctx.arc(n.x!, n.y!, n.r + 1.4, -Math.PI / 2, -Math.PI / 2 + n.ratio * Math.PI * 2);
          ctx.stroke();
        }
        if (n === root || n === s.pinned) {
          ctx.strokeStyle = `rgba(238,243,255,${0.9 * n.vis})`;
          ctx.lineWidth = 1.1 / k;
          ctx.beginPath();
          ctx.arc(n.x!, n.y!, n.r + 2.6, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Labels in screen space: hubs always, lessons as you zoom in or when they are lit.
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      const zoomFade = Math.max(0, Math.min(1, (k - 1.5) / 0.6));
      for (const n of nodes) {
        if (n.vis < 0.05) continue;
        const inFocus = set?.has(n) ?? false;
        let a: number;
        if (n.kind === "area") a = 0.92 * n.hl;
        else if (n.kind === "group") a = Math.max(Math.min(1, (k - 1.25) / 0.4) * 0.75 * n.hl, inFocus ? 0.85 : 0);
        else a = Math.max(zoomFade * 0.7 * n.hl, inFocus && root ? 0.9 : inFocus && s.matches ? 0.8 : 0);
        if (n === root) a = 1;
        a *= n.vis;
        if (a < 0.03) continue;
        const [sx, sy] = toScreen(n.x!, n.y!);
        if (sx < -80 || sx > s.w + 80 || sy < -20 || sy > s.h + 20) continue;
        const size = n.kind === "area" ? 12.5 : n.kind === "group" ? 11 : 10.5;
        ctx.font = `${n.kind === "topic" ? 500 : 600} ${size}px ${family}`;
        const text = n.label[s.lang];
        const label = text.length > 34 ? text.slice(0, 32) + "…" : text;
        ctx.fillStyle = `rgba(15,23,48,${a * 0.8})`;
        const ty = sy + n.r * k + 5;
        // A soft plate behind each label keeps it readable over the links.
        const tw = ctx.measureText(label).width;
        ctx.globalAlpha = 0.6;
        ctx.fillRect(sx - tw / 2 - 3, ty - 1, tw + 6, size + 3);
        ctx.globalAlpha = 1;
        ctx.fillStyle = n.kind === "area" ? `rgba(238,243,255,${a})` : `rgba(214,222,242,${a})`;
        ctx.fillText(label, sx, ty);
      }
    }

    function positionCard() {
      const node = s.hover ?? s.pinned;
      const el = card.current;
      if (!el || !node) return;
      const [sx, sy] = toScreen(node.x!, node.y!);
      const cw = el.offsetWidth;
      const ch = el.offsetHeight;
      let x = sx + 18;
      if (x + cw > s.w - 10) x = sx - cw - 18;
      const y = Math.max(10, Math.min(s.h - ch - 10, sy - ch / 2));
      el.style.transform = `translate3d(${Math.round(Math.max(10, x))}px, ${Math.round(y)}px, 0)`;
    }

    const kick = () => {
      if (!raf && visible) raf = requestAnimationFrame(frame);
    };
    (st.current as { kick?: () => void }).kick = kick;
    simulation.on("tick.kick", kick);
    kick();

    return () => {
      cancelAnimationFrame(raf);
      simulation.stop();
      ro.disconnect();
      io.disconnect();
    };
  }, [graph, reduced, rgb]);

  // Any change in what is lit needs a frame.
  useEffect(() => {
    (st.current as { kick?: () => void }).kick?.();
  }, [hover, pinned, focusArea, chipArea, hidden, query, lang, progress]);

  // Pointer: hover, drag a note, pan the background, zoom with Ctrl + wheel or pinch.
  useEffect(() => {
    const el = canvas.current!;
    const s = st.current;
    const kick = () => (s as { kick?: () => void }).kick?.();
    const world = (e: { clientX: number; clientY: number }) => {
      const r = el.getBoundingClientRect();
      return [(e.clientX - r.left - s.w / 2) / s.cam.k + s.cam.x, (e.clientY - r.top - s.h / 2) / s.cam.k + s.cam.y];
    };
    const pick = (e: PointerEvent): GNode | null => {
      const [x, y] = world(e);
      let best: GNode | null = null;
      let bd = Infinity;
      for (const n of graph.nodes) {
        if (n.vis < 0.5) continue;
        const d = Math.hypot(n.x! - x, n.y! - y);
        const reach = n.r + 6 / s.cam.k;
        if (d < reach && d < bd) {
          best = n;
          bd = d;
        }
      }
      return best;
    };

    let drag: { node: GNode | null; x: number; y: number; cx: number; cy: number; moved: boolean; id: number } | null = null;

    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const node = pick(e);
      drag = { node, x: e.clientX, y: e.clientY, cx: s.cam.x, cy: s.cam.y, moved: false, id: e.pointerId };
      if (node && e.pointerType === "mouse") {
        el.setPointerCapture(e.pointerId);
        node.fx = node.x;
        node.fy = node.y;
      } else if (!node && e.pointerType === "mouse") {
        el.setPointerCapture(e.pointerId);
      }
    };
    const move = (e: PointerEvent) => {
      if (drag && drag.id === e.pointerId) {
        const dx = e.clientX - drag.x;
        const dy = e.clientY - drag.y;
        if (!drag.moved && Math.hypot(dx, dy) > 4) {
          drag.moved = true;
          if (drag.node) sim.current?.alphaTarget(0.25).restart();
          el.dataset.drag = "1";
        }
        if (drag.moved) {
          if (drag.node) {
            const [x, y] = world(e);
            drag.node.fx = x;
            drag.node.fy = y;
          } else if (e.pointerType === "mouse") {
            s.userMoved = true;
            s.cam.x = s.goal.x = drag.cx - dx / s.cam.k;
            s.cam.y = s.goal.y = drag.cy - dy / s.cam.k;
          }
          s.dirty = true;
          kick();
        }
        return;
      }
      if (e.pointerType !== "mouse") return;
      const node = pick(e);
      el.style.cursor = node ? "pointer" : "grab";
      setHover((h) => (h === node ? h : node));
    };
    const up = (e: PointerEvent) => {
      if (!drag || drag.id !== e.pointerId) return;
      const { node, moved } = drag;
      drag = null;
      delete el.dataset.drag;
      if (node) {
        node.fx = null;
        node.fy = null;
        sim.current?.alphaTarget(0);
      }
      if (moved) return;
      if (!node) {
        setPinned(null);
        return;
      }
      // Mouse: a click opens the note. Touch: the first tap previews it, the second opens it.
      if (e.pointerType !== "mouse" && s.pinned !== node) {
        setPinned(node);
        return;
      }
      open(node);
    };
    const leave = () => {
      if (!drag) setHover(null);
    };
    const wheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      e.stopPropagation();
      const [wx, wy] = world(e);
      const k = Math.max(MIN_K, Math.min(MAX_K, s.cam.k * Math.exp(-e.deltaY * 0.0022)));
      const r = el.getBoundingClientRect();
      const px = e.clientX - r.left - s.w / 2;
      const py = e.clientY - r.top - s.h / 2;
      s.userMoved = true;
      s.cam = s.goal = { k, x: wx - px / k, y: wy - py / k };
      s.cam = { ...s.goal };
      s.dirty = true;
      kick();
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("wheel", wheel, { passive: false });
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("wheel", wheel);
    };
  }, [graph]);

  const zoom = (f: number) => {
    const s = st.current;
    s.userMoved = true;
    s.goal = { ...s.goal, k: Math.max(MIN_K, Math.min(MAX_K, s.goal.k * f)) };
    (s as { kick?: () => void }).kick?.();
  };
  const reset = () => {
    const s = st.current;
    s.userMoved = false;
    setPinned(null);
    setQuery("");
    sim.current?.alpha(0.3).restart();
  };
  const toggleArea = (id: AreaId) =>
    setHidden((h) => {
      const n = new Set(h);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  const shown = hover ?? pinned;
  const topicCount = graph.nodes.filter((n) => n.kind === "topic").length;
  const doneCount = graph.nodes.filter((n) => n.kind === "topic" && n.topic && topicRatio(n.topic, progress.solved) >= 1).length;

  return (
    <div className="kg">
      <div className="kg-bar">
        <span className="kg-tab">
          <span className="kg-tab-dot" aria-hidden />
          {t.tab}
        </span>
        <label className="kg-search">
          <Search size={13} strokeWidth={2.2} aria-hidden />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.search} aria-label={t.search} spellCheck={false} />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label={t.clear}>
              <X size={12} strokeWidth={2.4} />
            </button>
          )}
        </label>
        <button type="button" className="kg-icon" aria-pressed={filters} aria-label={t.filter} title={t.filter} onClick={() => setFilters((f) => !f)}>
          <SlidersHorizontal size={14} strokeWidth={2.2} />
          {hidden.size > 0 && <span className="kg-icon-badge" aria-hidden />}
        </button>
      </div>

      <div ref={wrap} className="kg-stage">
        <canvas ref={canvas} className="kg-canvas" aria-hidden />

        <div ref={card} className="kg-card" data-on={shown ? "" : undefined} style={{ "--accent": shown?.accent } as CSSProperties} aria-live="polite">
          {shown && <Preview node={shown} lang={lang} t={t} touch={!!pinned && !hover} />}
        </div>

        <div className="kg-legend" role="group" aria-label={t.filter} data-on={filters || undefined} onPointerLeave={() => setChipArea(null)}>
          <p className="kg-legend-head">{t.fields}</p>
          {AREAS.map((a) => (
            <button
              key={a.id}
              type="button"
              className="kg-chip"
              aria-pressed={!hidden.has(a.id)}
              style={{ "--accent": a.accent } as CSSProperties}
              onClick={() => toggleArea(a.id)}
              onPointerEnter={() => setChipArea(hidden.has(a.id) ? null : a.id)}
              onFocus={() => setChipArea(a.id)}
              onBlur={() => setChipArea(null)}
              title={a.title[lang]}
            >
              <span aria-hidden />
              {a.title[lang]}
            </button>
          ))}
        </div>

        <div className="kg-tools">
          <button type="button" onClick={() => zoom(1.3)} aria-label={t.zoomIn}>
            <Plus size={14} strokeWidth={2.2} />
          </button>
          <button type="button" onClick={() => zoom(1 / 1.3)} aria-label={t.zoomOut}>
            <Minus size={14} strokeWidth={2.2} />
          </button>
          <button type="button" onClick={reset} aria-label={t.reset}>
            <Maximize2 size={13} strokeWidth={2.2} />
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
          <span className="kg-hint">{t.hint}</span>
        </p>
      </div>
    </div>
  );

  function open(node: GNode) {
    if (node.kind === "topic") navigate("learn", node.id);
    else openLearnAt(`area-${node.area}`);
  }
}

function Preview({ node, lang, t, touch }: { node: GNode; lang: Lang; t: GraphText; touch: boolean }) {
  const area = AREAS.find((a) => a.id === node.area)!;
  const topic = node.topic;
  return (
    <>
      <p className="kg-card-area">
        <span aria-hidden />
        {area.title[lang]}
      </p>
      <p className="kg-card-title">{node.label[lang]}</p>
      {topic ? <p className="kg-card-sum">{topic.summary[lang]}</p> : <p className="kg-card-sum">{area.blurb[lang]}</p>}
      <p className="kg-card-meta">
        {topic ? (
          <>
            <span>
              {topic.minutes} {t.min}
            </span>
            <span>
              {topic.exercises.length} {t.tasks}
            </span>
            <span>
              {node.deg} {t.links}
            </span>
          </>
        ) : (
          <span>
            {node.deg} {t.links}
          </span>
        )}
      </p>
      {topic && node.ratio > 0 && (
        <span className="kg-card-bar" aria-hidden>
          <span style={{ width: `${Math.round(node.ratio * 100)}%` }} />
        </span>
      )}
      <p className="kg-card-open">
        {touch ? t.tapAgain : t.clickToOpen}
        <kbd>↵</kbd>
      </p>
    </>
  );
}

import { useEffect, useMemo, useRef, useState, type CSSProperties, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Html, Lightformer, MeshTransmissionMaterial, useFBO } from "@react-three/drei";
import { Bloom, EffectComposer, Noise, Vignette } from "@react-three/postprocessing";
import { motion } from "motion/react";
import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  Group,
  IcosahedronGeometry,
  InstancedBufferAttribute,
  InstancedMesh,
  LatheGeometry,
  LineBasicMaterial,
  LineSegments,
  MeshBasicMaterial,
  PerspectiveCamera,
  SRGBColorSpace,
  Vector2,
  Vector3,
} from "three";
import { LineSegments2 } from "three/examples/jsm/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { DUR, EASE } from "../motion/tokens";
import { buildNetwork, radialOrder } from "./network";
import { clamp, clamp01, damp, easeInOut, easeOut, easeSettle, smoothDamp3 } from "./ease";
import { TUNE } from "./tune";

/** State shared between the DOM layer (HeroScene) and the render loop. Mutated, never rendered. */
export interface HeroShared {
  /** Pointer in canvas NDC. */
  ndc: { x: number; y: number; has: boolean };
  /** Glyph focused from the hidden keyboard list. */
  focus: number | null;
  /** Any input skips the load sequence. */
  skip: boolean;
  /** 0 at the top of the hero, 1 when it has scrolled out. */
  progress: number;
  /** Glyph currently showing its note (clicks go there). */
  active: number | null;
}

export interface GlyphLabel {
  nav: string;
  chapter: string;
}

interface Props {
  sharedRef: RefObject<HeroShared>;
  low: boolean;
  reduced: boolean;
  labels: GlyphLabel[];
}

const MIST = new Color("#A7B3D1");
const GLACIER = new Color("#EEF3FF");
const POM = new Color("#F24E6E");
const NEBULA = new Color("#6A5CFF");

/** Biconvex lens profile, axis along Z, unit radius. */
function makeLensGeometry() {
  const R = 1;
  const c = 0.21; // half centre thickness
  const e = 0.03; // half edge thickness (rim radius)
  const pts: Vector2[] = [];
  const steps = 28;
  const rim = R - e;
  // Bottom face, centre -> rim (bottom to top keeps Lathe normals pointing outwards).
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    pts.push(new Vector2(u * rim, -(e + (c - e) * (1 - u * u))));
  }
  for (let k = 1; k < 12; k++) {
    const a = -Math.PI / 2 + (Math.PI * k) / 12;
    pts.push(new Vector2(rim + Math.cos(a) * e, Math.sin(a) * e));
  }
  for (let i = steps; i >= 0; i--) {
    const u = i / steps;
    pts.push(new Vector2(u * rim, e + (c - e) * (1 - u * u)));
  }
  const g = new LatheGeometry(pts, 96);
  g.rotateX(Math.PI / 2);
  return g;
}

/** Screen-space copy of the page background (styles.css body gradient), for the solved buffer. */
function makeBackground(aspect: number) {
  const w = 256;
  const h = Math.max(64, Math.round(w / Math.max(0.3, aspect)));
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  const ctx = cv.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#0F1730";
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    // radial-gradient(120% 80% at 70% 10%, #2B1E4F 0%, #0F1730 55%)
    ctx.setTransform(1.2 * w, 0, 0, 0.8 * h, 0.7 * w, 0.1 * h);
    const grd = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    grd.addColorStop(0, "#2B1E4F");
    grd.addColorStop(0.55, "#0F1730");
    grd.addColorStop(1, "#0F1730");
    ctx.fillStyle = grd;
    ctx.fillRect(-2, -2, 4, 4);
    ctx.restore();
  }
  const tex = new CanvasTexture(cv);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

export function SolvingLens({ sharedRef, low, reduced, labels }: Props) {
  const size = useThree((s) => s.size);
  const scene = useThree((s) => s.scene);
  const invalidate = useThree((s) => s.invalidate);
  const aspect = size.width / Math.max(1, size.height);

  const net = useMemo(
    () => buildNetwork({ count: TUNE.nodes, semi: TUNE.semi, glyphScale: TUNE.glyphScale }),
    [],
  );
  const order = useMemo(() => radialOrder(net), [net]);
  const N = net.nodes.length;
  const liveNodes = low ? Math.min(TUNE.lowNodes, N) : N;

  /* ---------- Layout (responsive) ---------- */
  const layout = useMemo(() => {
    const visH = 2 * TUNE.camZ * Math.tan(((TUNE.fov / 2) * Math.PI) / 180);
    const visW = visH * aspect;
    const s = clamp(visW / 9.2, 0.72, 1.12);
    const netX = visW * TUNE.netShift;
    const home = new Vector3(netX - 0.2 * s, 0.12 * s, TUNE.lensZ);
    return { s, netX, home, lensR: TUNE.lensR * s };
  }, [aspect]);

  /* ---------- Geometry and materials (created once) ---------- */
  const nodeGeo = useMemo(() => new IcosahedronGeometry(1, 1), []);
  const lensGeo = useMemo(() => makeLensGeometry(), []);

  const colors = useMemo(() => {
    const main = new Float32Array(N * 3);
    const solved = new Float32Array(N * 3);
    const c = new Color();
    net.nodes.forEach((n, i) => {
      if (n.glyph >= 0) {
        const acc = new Color(net.glyphs[n.glyph].color);
        c.copy(MIST).lerp(acc, 0.3).multiplyScalar(0.95);
        c.toArray(main, i * 3);
        c.copy(acc).multiplyScalar(TUNE.glyphNodeGain);
        c.toArray(solved, i * 3);
      } else {
        if (n.kind === 1) c.copy(GLACIER).multiplyScalar(1.45 + n.tone * 0.4);
        else if (n.kind === 2) c.copy(POM).multiplyScalar(1.25);
        else if (n.kind === 3) c.copy(NEBULA).multiplyScalar(1.4);
        else c.copy(MIST).lerp(GLACIER, n.tone * 0.35).multiplyScalar(0.7 + n.tone * 0.5);
        c.toArray(main, i * 3);
        c.copy(MIST).multiplyScalar(0.16 + n.tone * 0.06);
        c.toArray(solved, i * 3);
      }
    });
    return { main, solved };
  }, [net, N]);

  const meshes = useMemo(() => {
    const mainMat = new MeshBasicMaterial({ toneMapped: false });
    const solvedMat = new MeshBasicMaterial({ toneMapped: false });
    const main = new InstancedMesh(nodeGeo, mainMat, N);
    const solved = new InstancedMesh(nodeGeo, solvedMat, N);
    // The solved render shares the very same instance matrices.
    solved.instanceMatrix = main.instanceMatrix;
    main.instanceColor = new InstancedBufferAttribute(colors.main.slice(), 3);
    solved.instanceColor = new InstancedBufferAttribute(colors.solved.slice(), 3);
    main.frustumCulled = false;
    solved.frustumCulled = false;
    solved.layers.set(1);
    return { main, solved };
  }, [nodeGeo, N, colors]);

  const edges = useMemo(() => {
    const E = net.edges.length;
    const pos = new Float32Array(E * 6);
    const col = new Float32Array(E * 6);
    const c = new Color();
    net.edges.forEach(([a, b], k) => {
      const pa = net.nodes[a].p;
      const pb = net.nodes[b].p;
      pos.set(pa, k * 6);
      pos.set(pb, k * 6 + 3);
      const tint = (a * 31 + b * 17) % 13 === 0;
      for (let v = 0; v < 2; v++) {
        const p = v === 0 ? pa : pb;
        const depth = 0.72 + 0.34 * (p[2] / TUNE.semi[2]);
        c.copy(MIST);
        if (tint) c.lerp(NEBULA, 0.45);
        c.multiplyScalar(depth);
        c.toArray(col, k * 6 + v * 3);
      }
    });
    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(pos, 3));
    geo.setAttribute("color", new BufferAttribute(col, 3));
    const mainMat = new LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      toneMapped: false,
    });
    const solvedMat = new LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      toneMapped: false,
    });
    const main = new LineSegments(geo, mainMat);
    const solved = new LineSegments(geo, solvedMat);
    main.frustumCulled = false;
    solved.frustumCulled = false;
    solved.layers.set(1);
    return { geo, main, solved, mainMat, solvedMat };
  }, [net]);

  const glyphLine = useMemo(() => {
    const pos: number[] = [];
    net.glyphs.forEach((g) => {
      for (const [a, b] of g.edges) pos.push(...net.nodes[a].p, ...net.nodes[b].p);
    });
    const geo = new LineSegmentsGeometry();
    geo.setPositions(pos);
    const cols: number[] = [];
    const c = new Color();
    net.glyphs.forEach((g) => {
      c.set(g.color).multiplyScalar(TUNE.glyphLineGain);
      for (let k = 0; k < g.edges.length * 2; k++) cols.push(c.r, c.g, c.b);
    });
    geo.setColors(cols);
    const mat = new LineMaterial({
      linewidth: TUNE.glyphLineWidth,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
      opacity: 0,
    });
    const line = new LineSegments2(geo, mat);
    line.frustumCulled = false;
    line.layers.set(1);
    return { geo, mat, line };
  }, [net]);

  /* ---------- React state that changes rarely ---------- */
  const [active, setActive] = useState<number | null>(null);

  // Glyph colours (brighter for the active glyph). Rewritten only when `active` changes.
  useEffect(() => {
    const cols: number[] = [];
    const c = new Color();
    net.glyphs.forEach((g, gi) => {
      c.set(g.color).multiplyScalar(gi === active ? TUNE.activeGain : TUNE.glyphLineGain);
      for (let k = 0; k < g.edges.length * 2; k++) cols.push(c.r, c.g, c.b);
    });
    glyphLine.geo.setColors(cols);

    const mainCol = meshes.main.instanceColor;
    if (mainCol) {
      const arr = mainCol.array as Float32Array;
      arr.set(colors.main);
      if (active !== null) {
        const acc = new Color(net.glyphs[active].color).multiplyScalar(1.6);
        for (const i of net.glyphs[active].nodes) acc.toArray(arr, i * 3);
      }
      mainCol.needsUpdate = true;
    }
    invalidate();
  }, [active, net, glyphLine, meshes, colors, invalidate]);

  useEffect(() => {
    glyphLine.mat.resolution.set(size.width, size.height);
  }, [size, glyphLine]);

  useEffect(() => {
    meshes.main.count = liveNodes;
    meshes.solved.count = liveNodes;
    edges.geo.setDrawRange(0, net.edgeCountFor(liveNodes) * 2);
  }, [liveNodes, meshes, edges, net]);

  const bgTex = useMemo(() => makeBackground(aspect), [aspect]);
  useEffect(() => () => bgTex.dispose(), [bgTex]);

  useEffect(
    () => () => {
      nodeGeo.dispose();
      lensGeo.dispose();
      (meshes.main.material as MeshBasicMaterial).dispose();
      (meshes.solved.material as MeshBasicMaterial).dispose();
      edges.geo.dispose();
      edges.mainMat.dispose();
      edges.solvedMat.dispose();
      glyphLine.geo.dispose();
      glyphLine.mat.dispose();
    },
    [nodeGeo, lensGeo, meshes, edges, glyphLine],
  );

  /* ---------- The solved buffer ---------- */
  const res = low ? TUNE.lowFboRes : TUNE.fboRes;
  const fbo = useFBO(Math.max(64, Math.round(res * aspect)), res);

  /* ---------- Per-frame state (refs only) ---------- */
  const groupRef = useRef<Group>(null);
  const lensRef = useRef<Group>(null);
  const st = useRef({
    intro: reduced ? 10 : 0,
    time: 0,
    lens: layout.home.clone(),
    lensVel: new Vector3(),
    par: new Vector3(),
    parVel: new Vector3(),
    tiltX: 0,
    tiltY: 0,
    dwellId: null as number | null,
    dwellT: 0,
    active: null as number | null,
    nodesDirty: true,
    lastPulse: 0,
  });
  const tmp = useMemo(
    () => ({
      a: new Vector3(),
      b: new Vector3(),
      target: new Vector3(),
      look: new Vector3(),
      camBase: new Vector3(),
      camPush: new Vector3(),
      lensWorld: new Vector3(),
      ray: new Vector3(),
      glyphPlane: net.glyphs.map(() => new Vector3()),
      dist: new Float32Array(net.glyphs.length),
    }),
    [net],
  );

  useFrame((state, rawDt) => {
    const dt = Math.min(rawDt, 1 / 20);
    const s = sharedRef.current;
    const S = st.current;
    const cam = state.camera as PerspectiveCamera;
    const group = groupRef.current;
    const lens = lensRef.current;
    if (!group || !lens) return;

    if (reduced || s.skip) S.intro = Math.max(S.intro, 10);
    else S.intro += dt;
    const it = S.intro;
    if (!reduced) S.time += dt;
    const introRunning = it < 2.5;

    /* Network group: placement and a slow, dimensional sway. */
    group.position.set(layout.netX, 0.05, 0);
    group.scale.setScalar(layout.s);
    group.rotation.set(reduced ? 0 : Math.sin(S.time * 0.09) * 0.035, reduced ? 0 : Math.sin(S.time * 0.13) * 0.08, 0);
    group.updateMatrixWorld();

    /* Camera: dolly in, parallax, then the scroll push. */
    const dolly = easeOut(clamp01(it / 2.1));
    const camZ = TUNE.camZStart + (TUNE.camZ - TUNE.camZStart) * dolly;
    tmp.target.set(0, 0, 0);
    if (!reduced && s.ndc.has) tmp.target.set(s.ndc.x * TUNE.parallax, s.ndc.y * TUNE.parallax, 0);
    smoothDamp3(S.par, tmp.target, S.parVel, TUNE.parallaxSmooth, dt);
    const push = reduced ? 0 : easeInOut(clamp01(s.progress / 0.9));

    /* Lens target: keyboard focus > pointer (clamped) > home. Frozen during the scroll exit. */
    const lensZ = TUNE.lensZ;
    const projectToLensPlane = (from: Vector3, through: Vector3, out: Vector3) => {
      out.copy(through).sub(from);
      const t = (lensZ - from.z) / (out.z || -1e-6);
      return out.multiplyScalar(t).add(from);
    };
    // Camera matrices from the previous frame are fine for picking the target.
    const camPos = cam.position;
    net.glyphs.forEach((g, gi) => {
      tmp.a.set(...g.center).applyMatrix4(group.matrixWorld);
      projectToLensPlane(camPos, tmp.a, tmp.glyphPlane[gi]);
    });
    let pointerPlane: Vector3 | null = null;
    if (s.ndc.has) {
      tmp.ray.set(s.ndc.x, s.ndc.y, 0.5).unproject(cam);
      pointerPlane = projectToLensPlane(camPos, tmp.ray, tmp.b);
    }

    const home = layout.home;
    if (push > 0.001) {
      tmp.target.copy(S.lens);
    } else if (s.focus !== null && !reduced) {
      tmp.target.copy(tmp.glyphPlane[s.focus]);
      tmp.target.z = lensZ;
    } else if (pointerPlane && !reduced) {
      const dx = pointerPlane.x - home.x;
      const dy = pointerPlane.y - home.y;
      const rx = (dx > 0 ? TUNE.reach[0] : TUNE.reach[1]) * layout.s;
      const ry = TUNE.reach[2] * layout.s;
      const k = (dx / rx) ** 2 + (dy / ry) ** 2;
      const f = k > 1 ? 1 / Math.sqrt(k) : 1;
      tmp.target.set(home.x + dx * f, home.y + dy * f, lensZ);
    } else {
      tmp.target.copy(home);
    }
    if (reduced) {
      S.lens.copy(home);
      S.lensVel.set(0, 0, 0);
    } else {
      smoothDamp3(S.lens, tmp.target, S.lensVel, s.focus !== null ? 0.35 : TUNE.followSmooth, dt);
    }

    // Load: the lens descends with the settle ease from 0.9s to 2.1s.
    const drop = (1 - easeSettle(clamp01((it - 0.9) / 1.2))) * 3.2;
    const float = reduced ? 0 : Math.sin(S.time * 0.8) * 0.025;
    tmp.lensWorld.set(S.lens.x, S.lens.y + drop + float, S.lens.z);
    lens.position.copy(tmp.lensWorld);
    lens.scale.setScalar(layout.lensR);
    const tx = clamp(-S.lensVel.y * 0.16, -TUNE.maxTilt, TUNE.maxTilt);
    const ty = clamp(S.lensVel.x * 0.16, -TUNE.maxTilt, TUNE.maxTilt);
    S.tiltX = damp(S.tiltX, tx, 8, dt);
    S.tiltY = damp(S.tiltY, ty, 8, dt);
    lens.rotation.set(S.tiltX + (reduced ? 0 : Math.sin(S.time * 0.6) * 0.03), S.tiltY, 0);

    tmp.camBase.set(S.par.x, S.par.y, camZ);
    tmp.camPush.set(tmp.lensWorld.x, tmp.lensWorld.y, tmp.lensWorld.z + 1.15);
    cam.position.lerpVectors(tmp.camBase, tmp.camPush, push);
    tmp.look.set(0, 0, 0).lerp(tmp.lensWorld, push);
    cam.lookAt(tmp.look);
    cam.updateMatrixWorld();

    /* Glyph hover: the lens centre (or, with reduced motion, the pointer) over a glyph. */
    const probe = reduced ? pointerPlane : it > 1.9 ? tmp.lensWorld : null;
    let cand: number | null = null;
    let best = TUNE.hoverR * layout.s;
    for (let gi = 0; gi < net.glyphs.length; gi++) {
      const gp = tmp.glyphPlane[gi];
      const d = probe ? Math.hypot(probe.x - gp.x, probe.y - gp.y) : Infinity;
      tmp.dist[gi] = d;
      if (d < best) {
        best = d;
        cand = gi;
      }
    }
    let next = S.active;
    if (push > 0.05) next = null;
    else if (s.focus !== null) next = s.focus;
    else {
      if (cand !== S.dwellId) {
        S.dwellId = cand;
        S.dwellT = 0;
      } else S.dwellT += dt;
      if (cand !== null && (reduced || S.dwellT >= TUNE.dwell)) next = cand;
      else if (next !== null && tmp.dist[next] > TUNE.hoverR * layout.s * 1.35) next = null;
    }
    if (next !== S.active) {
      S.active = next;
      s.active = next;
      S.nodesDirty = true;
      state.gl.domElement.style.cursor = next !== null ? "pointer" : "";
      setActive(next);
    }

    /* Node matrices: ignite outward on load, pulse the active glyph. */
    if (introRunning || S.active !== null || S.nodesDirty) {
      const arr = meshes.main.instanceMatrix.array as Float32Array;
      const pulseGlyph = S.active;
      const pulse = reduced ? 1.15 : 1 + 0.15 * (0.5 - 0.5 * Math.cos(S.time * 5.2));
      for (let i = 0; i < N; i++) {
        const n = net.nodes[i];
        const local = clamp01((it - order[i] * 0.6) / 0.3);
        let sc = n.r * easeOut(local);
        if (pulseGlyph !== null && n.glyph === pulseGlyph) sc *= pulse;
        const o = i * 16;
        arr[o] = sc;
        arr[o + 1] = 0;
        arr[o + 2] = 0;
        arr[o + 3] = 0;
        arr[o + 4] = 0;
        arr[o + 5] = sc;
        arr[o + 6] = 0;
        arr[o + 7] = 0;
        arr[o + 8] = 0;
        arr[o + 9] = 0;
        arr[o + 10] = sc;
        arr[o + 11] = 0;
        arr[o + 12] = n.p[0];
        arr[o + 13] = n.p[1];
        arr[o + 14] = n.p[2];
        arr[o + 15] = 1;
      }
      meshes.main.instanceMatrix.needsUpdate = true;
      S.nodesDirty = introRunning;
    }

    /* Edge and glyph fades. */
    const edgeIn = easeOut(clamp01((it - 0.4) / 0.6));
    edges.mainMat.opacity = TUNE.edgeOpacity * edgeIn;
    edges.solvedMat.opacity = TUNE.solvedEdgeOpacity * edgeIn;
    const solvedIn = easeOut(clamp01((it - 1.6) / 0.7));
    glyphLine.mat.opacity = solvedIn * (S.active !== null && !reduced ? 0.85 + 0.15 * Math.cos(S.time * 5.2) : 1);

    /* Render the SOLVED network (layer 1) into the lens buffer, with the same camera. */
    {
      const gl = state.gl;
      const prevBg = TUNE.opaqueBackground ? bgTex : null;
      scene.background = bgTex;
      cam.layers.set(1);
      gl.setRenderTarget(fbo);
      gl.clear(true, true, false);
      gl.render(scene, cam);
      gl.setRenderTarget(null);
      cam.layers.set(0);
      scene.background = prevBg;
    }
  });

  const activeGlyph = active !== null ? net.glyphs[active] : null;

  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight color="#EEF3FF" intensity={0.6} position={[3, 5, 4]} />

      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" color="#6A5CFF" intensity={2} position={[-5, 1, -4]} scale={[6, 4, 1]} />
        <Lightformer form="ring" color="#F24E6E" intensity={1.5} position={[1.5, 0, -5]} scale={3} />
        <Lightformer form="rect" color="#EEF3FF" intensity={3} position={[0, 5, 0]} scale={[10, 1.2, 1]} />
        <Lightformer form="rect" color="#EEF3FF" intensity={1.2} position={[5, -0.5, 1]} scale={[1, 6, 1]} />
        <Lightformer form="ring" color="#EEF3FF" intensity={0.8} position={[-2.5, 2.5, 6]} scale={1.4} />
      </Environment>

      <group ref={groupRef}>
        <primitive object={edges.main} />
        <primitive object={meshes.main} />
        <primitive object={edges.solved} />
        <primitive object={meshes.solved} />
        <primitive object={glyphLine.line} />
        {activeGlyph && active !== null && (
          <Html
            key={activeGlyph.id}
            position={[activeGlyph.center[0], activeGlyph.center[1] + TUNE.glyphScale * 0.5, activeGlyph.center[2]]}
            zIndexRange={[40, 0]}
            pointerEvents="none"
          >
            <div style={{ transform: "translate(20px, calc(-100% - 12px))" }}>
              <motion.div
                className="glass-note flex min-w-[148px] flex-col gap-0.5 px-4 py-3 whitespace-nowrap"
                style={{ "--accent": activeGlyph.color } as CSSProperties}
                initial={reduced ? { opacity: 0 } : { opacity: 0, x: -12, y: 12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: reduced ? DUR.quick : DUR.slow, ease: EASE.out }}
              >
                <span className="t-small text-mist">{labels[active]?.chapter}</span>
                <span className="font-display text-[1.0625rem] leading-tight font-semibold text-glacier">
                  {labels[active]?.nav}
                </span>
              </motion.div>
            </div>
          </Html>
        )}
      </group>

      <group ref={lensRef} position={[layout.home.x, layout.home.y + 3.2, layout.home.z]}>
        <mesh geometry={lensGeo} renderOrder={2}>
          <MeshTransmissionMaterial
            buffer={fbo.texture}
            resolution={32}
            samples={low ? 3 : 6}
            transmission={1}
            thickness={0.9}
            roughness={0.04}
            ior={1.35}
            chromaticAberration={0.06}
            anisotropicBlur={0.12}
            distortion={0.22}
            distortionScale={0.4}
            temporalDistortion={reduced ? 0 : 0.06}
            backside={false}
            color="#EEF3FF"
            attenuationColor="#6A5CFF"
            attenuationDistance={2.4}
            clearcoat={1}
            clearcoatRoughness={0.08}
            envMapIntensity={1.15}
            specularIntensity={1}
          />
        </mesh>
      </group>

      <EffectComposer multisampling={low ? 0 : 4} enableNormalPass={false}>
        <Bloom mipmapBlur intensity={0.85} luminanceThreshold={0.62} luminanceSmoothing={0.2} radius={0.7} />
        <Vignette offset={0.3} darkness={0.55} />
        <Noise opacity={0.025} premultiply />
      </EffectComposer>
    </>
  );
}

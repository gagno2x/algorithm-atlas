import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Html, PerformanceMonitor } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import { AREA_ACCENTS, AREA_IDS, buildTree, sway, type Seg, type TreeShape, type V3 } from "./treeShape";

/**
 * The Living Algorithm Tree (DESIGN.md §5). Glass filaments grow out of a single root, split in two at
 * every junction and end in six glass nodes, one per learning area. Light travels from the root to the
 * tips; pointing at a node lights the whole path down to the root in that area's colour.
 */

export interface TreeProps {
  compact: boolean;
  reduced: boolean;
  /** Area index under the pointer or keyboard focus, -1 for none. */
  hover: number;
  onHover: (i: number) => void;
  onPick: (i: number) => void;
  labels: string[];
  openLabel: string;
}

const SWAY_GLSL = /* glsl */ `
  uniform float uTime;
  uniform float uSway;
  vec3 sway(vec3 p) {
    float h = clamp((p.y + 2.35) / 4.5, 0.0, 1.0);
    float w = h * h * uSway;
    return vec3(sin(uTime * 0.55 + p.y * 1.1 + p.z) * 0.06 * w, 0.0, cos(uTime * 0.45 + p.y * 0.9 + p.x) * 0.05 * w);
  }
`;

const SELECT_GLSL = /* glsl */ `
  uniform float uHover;
  uniform float uGlow;
  uniform vec3 uAccent;
  float selected(float mask) {
    if (uHover < 0.0) return 0.0;
    return mod(floor(mask / exp2(uHover) + 0.001), 2.0);
  }
`;

/** One merged geometry for every filament: a tapered tube per segment, with its depth and area mask. */
function filamentGeometry(shape: TreeShape, radial: number) {
  const pos: number[] = [];
  const nor: number[] = [];
  const depth: number[] = [];
  const mask: number[] = [];
  const root: number[] = [];
  const along: number[] = [];
  const idx: number[] = [];
  const v = (p: V3) => new THREE.Vector3(...p);

  const tube = (curve: THREE.Curve<THREE.Vector3>, rad: (t: number) => number, s: Seg, sides: number, alpha = 1) => {
    const n = Math.max(6, Math.ceil(curve.getLength() * 26));
    const frames = curve.computeFrenetFrames(n, false);
    const base = pos.length / 3;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const p = curve.getPointAt(t);
      const r = rad(t);
      const N = frames.normals[i];
      const B = frames.binormals[i];
      for (let j = 0; j <= sides; j++) {
        const a = (j / sides) * Math.PI * 2;
        const nx = Math.cos(a) * N.x + Math.sin(a) * B.x;
        const ny = Math.cos(a) * N.y + Math.sin(a) * B.y;
        const nz = Math.cos(a) * N.z + Math.sin(a) * B.z;
        pos.push(p.x + nx * r, p.y + ny * r, p.z + nz * r);
        nor.push(nx, ny, nz);
        depth.push((s.d0 + (s.d1 - s.d0) * t) / shape.maxDepth);
        mask.push(s.mask);
        // aRoot doubles as "faintness": roots fade along their length, fibres stay a touch quieter.
        root.push(s.root ? 1 : 0);
        along.push(alpha < 1 ? -alpha : t);
      }
    }
    for (let i = 0; i < n; i++)
      for (let j = 0; j < sides; j++) {
        const a = base + i * (sides + 1) + j;
        const b = a + sides + 1;
        idx.push(a, b, a + 1, b, b + 1, a + 1);
      }
  };

  shape.segs.forEach((s: Seg, si) => {
    const curve = new THREE.QuadraticBezierCurve3(v(s.a), v(s.c), v(s.b));
    tube(curve, (t) => s.r0 + (s.r1 - s.r0) * t, s, radial);
    // Fibres: thin strands wound around the load-bearing filaments, like a bundle of glass fibre.
    const f = s.fibres ?? 0;
    if (!f) return;
    const n = 48;
    const frames = curve.computeFrenetFrames(n, false);
    for (let k = 0; k < f; k++) {
      const phase = (k / f) * Math.PI * 2 + si;
      const turns = 0.6 + (k % 2) * 0.35;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= n; i++) {
        const t = i / n;
        const p = curve.getPointAt(t);
        const r = (s.r0 + (s.r1 - s.r0) * t) * (1.55 + 0.35 * Math.sin(t * 9 + k));
        const th = phase + t * turns * Math.PI * 2 * (k % 2 ? -1 : 1);
        p.addScaledVector(frames.normals[i], Math.cos(th) * r).addScaledVector(frames.binormals[i], Math.sin(th) * r);
        pts.push(p);
      }
      tube(new THREE.CatmullRomCurve3(pts), () => 0.0055, s, 5, 0.55);
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("aDepth", new THREE.Float32BufferAttribute(depth, 1));
  g.setAttribute("aMask", new THREE.Float32BufferAttribute(mask, 1));
  g.setAttribute("aRoot", new THREE.Float32BufferAttribute(root, 1));
  g.setAttribute("aT", new THREE.Float32BufferAttribute(along, 1));
  g.setIndex(idx);
  return g;
}

interface Shared {
  uTime: { value: number };
  uSway: { value: number };
  uHover: { value: number };
  uGlow: { value: number };
  uAccent: { value: THREE.Color };
  uGrow: { value: number };
  uFade: { value: number };
  uPulse: { value: number };
}

function Filaments({ shape, radial, u }: { shape: TreeShape; radial: number; u: Shared }) {
  const geo = useMemo(() => filamentGeometry(shape, radial), [shape, radial]);
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: u as unknown as Record<string, THREE.IUniform>,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: /* glsl */ `
          ${SWAY_GLSL}
          attribute float aDepth; attribute float aMask; attribute float aRoot; attribute float aT;
          varying float vDepth; varying float vMask; varying float vRoot; varying float vT;
          varying vec3 vN; varying vec3 vV;
          void main() {
            vDepth = aDepth; vMask = aMask; vRoot = aRoot; vT = aT;
            vec4 mv = modelViewMatrix * vec4(position + sway(position), 1.0);
            vN = normalize(normalMatrix * normal);
            vV = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: /* glsl */ `
          ${SELECT_GLSL}
          uniform float uTime; uniform float uGrow; uniform float uFade; uniform float uPulse;
          varying float vDepth; varying float vMask; varying float vRoot; varying float vT;
          varying vec3 vN; varying vec3 vV;
          void main() {
            // Growth: the filament exists up to the growing front, which glows as it advances.
            float front = uGrow * 1.08;
            if (vDepth > front) discard;
            float tip = smoothstep(front - 0.05, front, vDepth) * (1.0 - step(1.0, uGrow));

            float fres = 1.0 - abs(dot(normalize(vN), normalize(vV)));
            float rim = pow(fres, 1.7);
            float core = pow(1.0 - fres, 6.0);
            vec3 silver = vec3(0.62, 0.72, 0.95);
            vec3 cyan = vec3(0.55, 0.9, 1.0);
            vec3 col = mix(silver, cyan, smoothstep(0.2, 1.0, vDepth)) * (0.45 + 0.9 * rim) + vec3(0.9, 0.97, 1.0) * core * 0.35;
            float a = 0.08 + 0.5 * rim + 0.2 * core;

            // One slow wave of light from the root to every tip.
            float w = fract(uTime * 0.085) * 1.35 - 0.15;
            float band = exp(-pow((vDepth - w) / 0.03, 2.0)) * uPulse;
            col += vec3(0.85, 0.97, 1.0) * band * 1.5;
            a += band * 0.55;

            // Selection: the path to the chosen area takes its colour and carries faster pulses; the rest steps back.
            float sel = selected(vMask) * uGlow;
            float run = exp(-pow((fract(vDepth * 2.2 - uTime * 0.55) - 0.5) / 0.07, 2.0)) * max(uPulse, 0.35);
            col = mix(col, uAccent * (0.75 + 0.9 * rim) + uAccent * run * 1.3 + vec3(1.0) * run * 0.25, sel);
            a = mix(a, 0.2 + 0.6 * rim + run * 0.5, sel);
            a *= 1.0 - 0.5 * uGlow * step(0.0, uHover) * (1.0 - selected(vMask));

            col += vec3(0.9, 0.97, 1.0) * tip * 1.2;
            a += tip * 0.6;
            if (vT < 0.0) a *= -vT; else a *= mix(1.0, pow(1.0 - vT, 1.5), vRoot);
            gl_FragColor = vec4(col, a * uFade);
          }`,
      }),
    [u],
  );
  useEffect(() => () => (geo.dispose(), mat.dispose()), [geo, mat]);
  return <mesh geometry={geo} material={mat} frustumCulled={false} />;
}

/** Junction beads and topic tips: glass dots that follow the same sway and light with their area. */
function Beads({ shape, u }: { shape: TreeShape; u: Shared }) {
  const { size, viewport, camera } = useThree();
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(shape.beads.flatMap((b) => b.pos), 3));
    g.setAttribute("aSize", new THREE.Float32BufferAttribute(shape.beads.map((b) => b.size), 1));
    g.setAttribute("aMask", new THREE.Float32BufferAttribute(shape.beads.map((b) => b.mask), 1));
    g.setAttribute("aDepth", new THREE.Float32BufferAttribute(shape.beads.map((b) => b.depth), 1));
    return g;
  }, [shape]);
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { ...(u as unknown as Record<string, THREE.IUniform>), uScale: { value: 1 } },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: /* glsl */ `
          ${SWAY_GLSL}
          uniform float uScale; uniform float uGrow;
          attribute float aSize; attribute float aMask; attribute float aDepth;
          varying float vMask; varying float vOn;
          void main() {
            vMask = aMask;
            vOn = smoothstep(aDepth - 0.02, aDepth + 0.06, uGrow * 1.08);
            vec4 mv = modelViewMatrix * vec4(position + sway(position), 1.0);
            gl_PointSize = aSize * uScale / -mv.z * vOn;
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: /* glsl */ `
          ${SELECT_GLSL}
          uniform float uFade;
          varying float vMask; varying float vOn;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            if (d > 0.5) discard;
            float rim = smoothstep(0.5, 0.42, d) * smoothstep(0.22, 0.44, d);
            float core = smoothstep(0.2, 0.0, d);
            float sel = selected(vMask) * uGlow;
            vec3 base = vec3(0.78, 0.9, 1.0);
            vec3 col = mix(base, uAccent, sel * 0.85);
            float a = (rim * 0.55 + core * 0.9) * (1.0 - 0.55 * uGlow * step(0.0, uHover) * (1.0 - selected(vMask)));
            gl_FragColor = vec4(col * (1.0 + sel * 0.6), a * vOn * uFade);
          }`,
      }),
    [u],
  );
  useFrame(() => {
    const fov = (camera as THREE.PerspectiveCamera).fov;
    mat.uniforms.uScale.value = (size.height * viewport.dpr) / (2 * Math.tan(THREE.MathUtils.degToRad(fov) / 2));
  });
  useEffect(() => () => (geo.dispose(), mat.dispose()), [geo, mat]);
  return <points geometry={geo} material={mat} frustumCulled={false} />;
}

const glassVertex = /* glsl */ `
  varying vec3 vN; varying vec3 vV;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }`;

/** A glass node: an iridescent rim, a dark clear body and a lit core. */
function AreaNode({ i, shape, u, hover, onHover, onPick, label, openLabel, reduced }: { i: number; shape: TreeShape; u: Shared; hover: number; onHover: (i: number) => void; onPick: (i: number) => void; label: string; openLabel: string; reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const accent = AREA_ACCENTS[AREA_IDS[i]];
  const { pos, depth } = shape.areas[i];
  const shell = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uAccent: { value: new THREE.Color(accent) }, uOn: { value: 0 }, uFade: u.uFade, uTime: u.uTime, uPhase: { value: i * 1.3 } },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: glassVertex,
        fragmentShader: /* glsl */ `
          uniform vec3 uAccent; uniform float uOn; uniform float uFade; uniform float uTime; uniform float uPhase;
          varying vec3 vN; varying vec3 vV;
          void main() {
            float f = 1.0 - abs(dot(normalize(vN), normalize(vV)));
            // Thin-film tint that shifts with the viewing angle: cyan, lilac, silver.
            vec3 film = 0.55 + 0.45 * cos(6.2831 * (vec3(0.0, 0.33, 0.67) + f * 0.7 + uTime * 0.03 + uPhase));
            film = mix(vec3(0.8, 0.9, 1.0), film, 0.45);
            vec3 col = mix(film, uAccent, 0.25 + 0.6 * uOn) * (0.25 + 1.4 * pow(f, 2.2));
            float a = 0.05 + 0.85 * pow(f, 2.4) + 0.1 * uOn;
            gl_FragColor = vec4(col, a * uFade);
          }`,
      }),
    [accent, i, u],
  );
  const core = useMemo(() => new THREE.MeshBasicMaterial({ color: new THREE.Color(accent).lerp(new THREE.Color("#EEF3FF"), 0.55), transparent: true, toneMapped: false }), [accent]);
  useEffect(() => () => (shell.dispose(), core.dispose()), [shell, core]);

  const on = hover === i;
  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const t = u.uTime.value;
    const s = sway(pos, t, u.uSway.value);
    g.position.set(pos[0] + s[0], pos[1] + s[1], pos[2] + s[2]);
    const grown = THREE.MathUtils.smoothstep(u.uGrow.value * 1.08, depth - 0.02, depth + 0.08);
    const target = on ? 1 : 0;
    const k = reduced ? 1 : Math.min(1, dt * 7);
    shell.uniforms.uOn.value += (target - shell.uniforms.uOn.value) * k;
    const breathe = reduced ? 1 : 1 + Math.sin(t * 1.4 + i) * 0.025;
    g.scale.setScalar(grown * (1 + shell.uniforms.uOn.value * 0.22) * breathe);
    core.opacity = u.uFade.value;
    if (ring.current) {
      ring.current.quaternion.copy(state.camera.quaternion);
      const rs = shell.uniforms.uOn.value;
      ring.current.scale.setScalar(0.7 + rs * 0.3);
      (ring.current.material as THREE.MeshBasicMaterial).opacity = rs * 0.9 * u.uFade.value;
    }
  });

  const enter = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (e.nativeEvent.pointerType !== "touch") onHover(i);
  };
  const click = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const touch = (e.nativeEvent as PointerEvent).pointerType === "touch";
    // On touch the first tap reveals the label, the second one opens the area.
    if (touch && hover !== i) onHover(i);
    else onPick(i);
  };

  return (
    <group ref={group} position={pos}>
      <mesh material={shell}>
        <sphereGeometry args={[0.2, 40, 28]} />
      </mesh>
      <mesh material={core}>
        <sphereGeometry args={[0.058, 20, 14]} />
      </mesh>
      <mesh ref={ring}>
        <torusGeometry args={[0.32, 0.0045, 8, 96]} />
        <meshBasicMaterial color={accent} transparent opacity={0} depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh onPointerOver={enter} onPointerOut={() => onHover(-1)} onClick={click}>
        <sphereGeometry args={[0.42, 12, 8]} />
        <meshBasicMaterial colorWrite={false} depthWrite={false} />
      </mesh>
      {on && (
        <Html center position={[0, 0.48, 0]} zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
          <span className="tree-label" style={{ "--accent": accent } as React.CSSProperties}>
            <span className="tree-label-dot" aria-hidden />
            <span>{label}</span>
            <span className="tree-label-open">{openLabel}</span>
          </span>
        </Html>
      )}
    </group>
  );
}

/** Dust in three depth layers: it drifts upward and separates by parallax when the view moves. */
function Dust({ n, u }: { n: number; u: Shared }) {
  const geo = useMemo(() => {
    let s = 5;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const p: number[] = [];
    const sz: number[] = [];
    for (let i = 0; i < n; i++) {
      const layer = i % 3;
      p.push((r() - 0.5) * 11, (r() - 0.5) * 7, [-3.5, -1.2, 1.6][layer] + (r() - 0.5) * 0.8);
      sz.push([0.018, 0.026, 0.04][layer] * (0.6 + r() * 0.8));
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute("aSize", new THREE.Float32BufferAttribute(sz, 1));
    return g;
  }, [n]);
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uTime: u.uTime, uFade: u.uFade, uScale: { value: 900 } },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: /* glsl */ `
          uniform float uTime; uniform float uScale; attribute float aSize; varying float vA;
          void main() {
            vec3 p = position;
            p.y = mod(p.y + 3.5 + uTime * 0.05 * (1.0 + aSize * 10.0), 7.0) - 3.5;
            vA = smoothstep(3.5, 2.2, abs(p.y));
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_PointSize = aSize * uScale / -mv.z;
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: /* glsl */ `
          uniform float uFade; varying float vA;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            float a = smoothstep(0.5, 0.0, d) * 0.5 * vA;
            gl_FragColor = vec4(vec3(0.75, 0.85, 1.0), a * uFade);
          }`,
      }),
    [u],
  );
  useEffect(() => () => (geo.dispose(), mat.dispose()), [geo, mat]);
  return <points geometry={geo} material={mat} frustumCulled={false} />;
}

/** Time, growth, pointer parallax and the hand-off to the page as the hero scrolls away. */
function Rig({ u, reduced, hover, dist, children }: { u: Shared; reduced: boolean; hover: number; dist: number; children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const start = useRef<number | null>(null);
  const { invalidate } = useThree();

  useEffect(() => {
    const on = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", on, { passive: true });
    const scroll = () => invalidate();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", on);
      window.removeEventListener("scroll", scroll);
    };
  }, [invalidate]);

  useEffect(() => {
    u.uHover.value = hover;
    if (hover >= 0) u.uAccent.value.set(AREA_ACCENTS[AREA_IDS[hover]]);
    invalidate();
  }, [hover, u, invalidate]);

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05);
    if (start.current === null) start.current = state.clock.elapsedTime;
    const t = state.clock.elapsedTime;
    u.uTime.value = reduced ? 0 : t;
    u.uGrow.value = reduced ? 1.2 : Math.min(1.2, ((t - start.current) / 2.6) ** 0.8 * 1.2);
    u.uGlow.value += ((hover >= 0 ? 1 : 0) - u.uGlow.value) * (reduced ? 1 : Math.min(1, d * 6));

    // Leaving the hero: the tree rises, recedes and dims into the page.
    const k = Math.min(1, window.scrollY / Math.max(1, window.innerHeight * 0.85));
    u.uFade.value = 1 - k * 0.75;

    const g = group.current;
    if (g) {
      const p = reduced ? { x: 0, y: 0 } : pointer.current;
      const ry = (reduced ? 0 : Math.sin(t * 0.07) * 0.22) + p.x * 0.28;
      g.rotation.y += (ry - g.rotation.y) * Math.min(1, d * 2.5);
      g.rotation.x += (p.y * 0.06 - g.rotation.x) * Math.min(1, d * 2.5);
      g.position.y = -0.1 + k * 0.7;
    }
    const cam = state.camera;
    const px = reduced ? 0 : pointer.current.x * 0.35;
    const py = reduced ? 0 : -pointer.current.y * 0.22;
    cam.position.x += (px - cam.position.x) * Math.min(1, d * 2);
    cam.position.y += (py - cam.position.y) * Math.min(1, d * 2);
    cam.position.z = dist + k * 1.2;
    cam.lookAt(0, 0.12, 0);
    if (u.uGlow.value > 0.001 && u.uGlow.value < 0.999) invalidate();
  });

  return <group ref={group}>{children}</group>;
}

export default function AlgorithmTree({ compact, reduced, hover, onHover, onPick, labels, openLabel }: TreeProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  // A struggling GPU first loses the bloom, then resolution.
  const [lite, setLite] = useState(false);
  const shape = useMemo(() => buildTree(compact), [compact]);
  const u = useMemo<Shared>(
    () => ({
      uTime: { value: 0 },
      uSway: { value: reduced ? 0 : 1 },
      uHover: { value: -1 },
      uGlow: { value: 0 },
      uAccent: { value: new THREE.Color("#EEF3FF") },
      uGrow: { value: reduced ? 1.2 : 0 },
      uFade: { value: 1 },
      uPulse: { value: reduced ? 0 : 1 },
    }),
    [reduced],
  );

  useEffect(() => {
    const el = wrap.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((e) => setVisible(e[0]?.isIntersecting ?? true));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute -inset-x-[10%] -inset-y-[6%] touch-pan-y" style={{ cursor: hover >= 0 ? "pointer" : "default" }}>
      <Canvas
        frameloop={!visible ? "never" : reduced ? "demand" : "always"}
        dpr={lite ? 1 : [1, compact ? 1.5 : 1.75]}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        camera={{ fov: 32, near: 0.1, far: 40, position: [0, 0, compact ? 10.8 : 8.9] }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
        onPointerMissed={() => onHover(-1)}
      >
        <PerformanceMonitor onDecline={() => setLite(true)} flipflops={1} />
        <Dust n={compact ? 140 : 300} u={u} />
        <Rig u={u} reduced={reduced} hover={hover} dist={compact ? 10.8 : 8.9}>
          <Filaments shape={shape} radial={compact ? 6 : 10} u={u} />
          <Beads shape={shape} u={u} />
          {shape.areas.map((_, i) => (
            <AreaNode key={i} i={i} shape={shape} u={u} hover={hover} onHover={onHover} onPick={onPick} label={labels[i]} openLabel={openLabel} reduced={reduced} />
          ))}
        </Rig>
        {!compact && !lite && (
          <EffectComposer multisampling={0}>
            <Bloom mipmapBlur intensity={0.85} luminanceThreshold={0.7} luminanceSmoothing={0.25} radius={0.6} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}

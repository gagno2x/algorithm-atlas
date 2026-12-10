import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import { CHAPTERS } from "../chapters/registry";
import { TRACK_COLORS } from "./colors";

/**
 * The Atlas (DESIGN.md §5): a dark glass planet whose surface is a knowledge graph.
 * Front-facing nodes and edges read clearly; the far side is hidden by the planet body.
 * Routes arc above the surface in the chapter accents, the way flights cross a globe,
 * and three satellites (one per track) orbit on tilted rings.
 */

const R = 1.6;

/** Deterministic PRNG so the globe looks the same on every visit. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildGraph(n: number) {
  const rand = rng(7);
  const pts: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i + (rand() - 0.5) * 0.35;
    const v = new THREE.Vector3(Math.cos(th) * r, y + (rand() - 0.5) * 0.04, Math.sin(th) * r).normalize().multiplyScalar(R);
    pts.push(v);
  }
  // Each node links to its nearest neighbours: a mesh that reads as a map, not a hairball.
  const seen = new Set<string>();
  const edges: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const near = pts
      .map((p, j) => [j, p.distanceToSquared(pts[i])] as const)
      .filter(([j]) => j !== i)
      .sort((a, b) => a[1] - b[1])
      .slice(0, rand() < 0.3 ? 4 : 3);
    for (const [j] of near) {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (!seen.has(key)) {
        seen.add(key);
        edges.push([i, j]);
      }
    }
  }
  return { pts, edges, rand };
}

const GLACIER = new THREE.Color("#EEF3FF");
const MIST = new THREE.Color("#A7B3D1");
const ACCENTS = [...CHAPTERS.map((c) => c.accent), ...Object.values(TRACK_COLORS)];

function Nodes({ pts, rand }: { pts: THREE.Vector3[]; rand: () => number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useEffect(() => {
    const m = ref.current;
    if (!m) return;
    const o = new THREE.Object3D();
    const c = new THREE.Color();
    pts.forEach((p, i) => {
      o.position.copy(p);
      const hub = rand() < 0.08;
      o.scale.setScalar(hub ? 1.9 : 0.8 + rand() * 0.6);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      if (hub) c.set(ACCENTS[i % ACCENTS.length]).multiplyScalar(1.6);
      else c.copy(rand() < 0.55 ? GLACIER : MIST).multiplyScalar(0.9);
      m.setColorAt(i, c);
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [pts, rand]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, pts.length]}>
      <icosahedronGeometry args={[0.022, 1]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}

function Edges({ pts, edges }: { pts: THREE.Vector3[]; edges: [number, number][] }) {
  const geo = useMemo(() => {
    const arr = new Float32Array(edges.length * 6);
    edges.forEach(([a, b], k) => {
      // Lift each edge slightly off the body so it never z-fights with it.
      const pa = pts[a].clone().multiplyScalar(1.004);
      const pb = pts[b].clone().multiplyScalar(1.004);
      arr.set([pa.x, pa.y, pa.z, pb.x, pb.y, pb.z], k * 6);
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, [pts, edges]);
  return (
    <lineSegments geometry={geo}>
      <lineBasicMaterial color="#A7B3D1" transparent opacity={0.34} />
    </lineSegments>
  );
}

/** The planet body: dark indigo with a fresnel rim, so the globe reads as a solid object. */
function Body() {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { cA: { value: new THREE.Color("#0B1128") }, cB: { value: new THREE.Color("#3A2A72") }, cRim: { value: new THREE.Color("#8F86FF") } },
        vertexShader: /* glsl */ `
          varying vec3 vN; varying vec3 vV; varying vec3 vW;
          void main() {
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vW = normalize((modelMatrix * vec4(position, 0.0)).xyz);
            vN = normalize(normalMatrix * normal);
            vV = normalize(-(viewMatrix * wp).xyz);
            gl_Position = projectionMatrix * viewMatrix * wp;
          }`,
        fragmentShader: /* glsl */ `
          uniform vec3 cA; uniform vec3 cB; uniform vec3 cRim;
          varying vec3 vN; varying vec3 vV; varying vec3 vW;
          void main() {
            float f = pow(1.0 - max(dot(vN, vV), 0.0), 2.6);
            float light = clamp(dot(vW, normalize(vec3(-0.6, 0.7, 0.5))) * 0.5 + 0.5, 0.0, 1.0);
            vec3 col = mix(cA, cB, light * 0.75) + cRim * f * 0.9;
            gl_FragColor = vec4(col, 0.96);
          }`,
        transparent: true,
      }),
    [],
  );
  return (
    <mesh material={mat} renderOrder={-1}>
      <sphereGeometry args={[R * 0.985, 64, 64]} />
    </mesh>
  );
}

/** Soft atmosphere: an additive back-face shell that glows at the silhouette. */
function Atmosphere() {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { c1: { value: new THREE.Color("#6A5CFF") }, c2: { value: new THREE.Color("#C2508F") } },
        vertexShader: /* glsl */ `
          varying vec3 vN; varying float vY;
          void main() { vN = normalize(normalMatrix * normal); vY = normal.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: /* glsl */ `
          uniform vec3 c1; uniform vec3 c2; varying vec3 vN; varying float vY;
          void main() {
            float i = clamp(pow(0.64 - dot(vN, vec3(0.0, 0.0, 1.0)), 3.0) * 0.2, 0.0, 0.3);
            vec3 c = mix(c2, c1, smoothstep(-0.9, 0.2, vY));
            gl_FragColor = vec4(c * i, 1.0);
          }`,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      }),
    [],
  );
  return (
    <mesh material={mat} scale={1.2}>
      <sphereGeometry args={[R, 48, 48]} />
    </mesh>
  );
}

type Route = { mesh: THREE.Mesh; head: THREE.Mesh; curve: THREE.QuadraticBezierCurve3; t: number; speed: number; total: number };

/** Glowing routes that draw themselves between far-apart nodes, then fade and move on. */
function Routes({ pts, rand, count, animate }: { pts: THREE.Vector3[]; rand: () => number; count: number; animate: boolean }) {
  const group = useRef<THREE.Group>(null);
  const routes = useRef<Route[]>([]);

  const pick = (r: Partial<Route>, color: string) => {
    let a = pts[Math.floor(rand() * pts.length)];
    let b = pts[Math.floor(rand() * pts.length)];
    for (let k = 0; k < 20 && (a.distanceTo(b) < R * 0.9 || a.distanceTo(b) > R * 1.7); k++) {
      a = pts[Math.floor(rand() * pts.length)];
      b = pts[Math.floor(rand() * pts.length)];
    }
    const mid = a.clone().add(b).multiplyScalar(0.5);
    mid.setLength(R + a.distanceTo(b) * 0.42);
    const curve = new THREE.QuadraticBezierCurve3(a.clone(), mid, b.clone());
    const geo = new THREE.TubeGeometry(curve, 64, 0.009, 6, false);
    r.mesh!.geometry.dispose();
    r.mesh!.geometry = geo;
    (r.mesh!.material as THREE.MeshBasicMaterial).color.set(color).multiplyScalar(1.8);
    (r.head!.material as THREE.MeshBasicMaterial).color.set(color).multiplyScalar(2.4);
    r.curve = curve;
    r.total = geo.index ? geo.index.count : 0;
  };

  useEffect(() => {
    const g = group.current;
    if (!g) return;
    routes.current = [];
    for (let i = 0; i < count; i++) {
      const mesh = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false }));
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 12), new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false }));
      g.add(mesh, head);
      const r: Route = { mesh, head, curve: new THREE.QuadraticBezierCurve3(), t: -i * 0.55, speed: 0.32 + rand() * 0.18, total: 0 };
      pick(r, CHAPTERS[i % CHAPTERS.length].accent);
      if (!animate) r.t = 1;
      routes.current.push(r);
    }
    return () => {
      routes.current.forEach((r) => {
        g.remove(r.mesh, r.head);
        r.mesh.geometry.dispose();
        r.head.geometry.dispose();
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pts, count, animate]);

  useFrame((_, dt) => {
    routes.current.forEach((r, i) => {
      if (animate) r.t += Math.min(dt, 0.05) * r.speed;
      // 0..1 draw, 1..1.6 hold, 1.6..2 fade; then a new route.
      if (r.t > 2) {
        r.t = 0;
        pick(r, CHAPTERS[(i + Math.floor(rand() * 6)) % CHAPTERS.length].accent);
      }
      const draw = THREE.MathUtils.clamp(r.t, 0, 1);
      const eased = 1 - Math.pow(1 - draw, 3);
      const fade = r.t > 1.6 ? 1 - (r.t - 1.6) / 0.4 : 1;
      const n = Math.floor((r.total * eased) / 6) * 6;
      r.mesh.geometry.setDrawRange(0, n);
      (r.mesh.material as THREE.MeshBasicMaterial).opacity = fade * 0.95;
      r.mesh.visible = r.t > 0;
      r.head.visible = r.t > 0 && r.t < 1.6;
      r.head.position.copy(r.curve.getPoint(eased));
      (r.head.material as THREE.MeshBasicMaterial).opacity = fade;
    });
  });

  return <group ref={group} />;
}

/** Three tilted orbits, one satellite per track (Algorithms, Python, SAT). */
function Orbits({ animate }: { animate: boolean }) {
  const sats = useRef<THREE.Mesh[]>([]);
  const rings = [
    { color: TRACK_COLORS.algorithms, radius: R * 1.42, tilt: [1.2, 0.2, 0.3] as const, speed: 0.32, phase: 0.3 },
    { color: TRACK_COLORS.python, radius: R * 1.58, tilt: [1.45, -0.5, -0.2] as const, speed: -0.24, phase: 2.2 },
    { color: TRACK_COLORS.sat, radius: R * 1.3, tilt: [1.75, 0.6, 0.1] as const, speed: 0.4, phase: 4.1 },
  ];
  useFrame(({ clock }) => {
    const t = animate ? clock.getElapsedTime() : 0;
    sats.current.forEach((m, i) => {
      const r = rings[i];
      const a = r.phase + t * r.speed;
      m.position.set(Math.cos(a) * r.radius, Math.sin(a) * r.radius, 0);
    });
  });
  return (
    <>
      {rings.map((r, i) => (
        <group key={i} rotation={r.tilt}>
          <mesh>
            <torusGeometry args={[r.radius, 0.004, 6, 180]} />
            <meshBasicMaterial color={r.color} transparent opacity={0.28} toneMapped={false} />
          </mesh>
          <mesh
            ref={(m) => {
              if (m) sats.current[i] = m;
            }}
          >
            <sphereGeometry args={[0.055, 20, 20]} />
            <meshBasicMaterial color={new THREE.Color(r.color).multiplyScalar(2)} toneMapped={false} />
          </mesh>
        </group>
      ))}
    </>
  );
}

function Stars({ n }: { n: number }) {
  const geo = useMemo(() => {
    const rand = rng(99);
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const v = new THREE.Vector3(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1).normalize().multiplyScalar(9 + rand() * 9);
      arr.set([v.x, v.y, v.z - 6], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, [n]);
  return (
    <points geometry={geo}>
      <pointsMaterial color="#C9D2F0" size={0.045} sizeAttenuation transparent opacity={0.7} depthWrite={false} />
    </points>
  );
}

/** Drag to spin with inertia; otherwise a slow drift, and the camera leans toward the pointer. */
function Rig({ children, animate }: { children: React.ReactNode; animate: boolean }) {
  const spin = useRef<THREE.Group>(null);
  const { camera, gl } = useThree();
  const state = useRef({ vy: 0, vx: 0, drag: false, lx: 0, ly: 0, px: 0, py: 0, tiltX: 0.32 });

  useEffect(() => {
    const el = gl.domElement;
    const s = state.current;
    const down = (e: PointerEvent) => {
      s.drag = true;
      s.lx = e.clientX;
      s.ly = e.clientY;
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      s.px = ((e.clientX - r.left) / r.width) * 2 - 1;
      s.py = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (!s.drag) return;
      s.vy = (e.clientX - s.lx) * 0.006;
      s.vx = (e.clientY - s.ly) * 0.004;
      s.lx = e.clientX;
      s.ly = e.clientY;
      if (spin.current) {
        spin.current.rotation.y += s.vy;
        s.tiltX = THREE.MathUtils.clamp(s.tiltX + s.vx, -0.6, 0.9);
      }
    };
    const up = () => {
      s.drag = false;
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [gl]);

  useFrame((_, dt) => {
    const s = state.current;
    const g = spin.current;
    if (!g) return;
    const d = Math.min(dt, 0.05);
    if (!s.drag) {
      s.vy *= Math.pow(0.04, d);
      g.rotation.y += s.vy + (animate ? d * 0.07 : 0);
    }
    g.rotation.x += (s.tiltX - g.rotation.x) * Math.min(1, d * 4);
    camera.position.x += (s.px * 0.35 - camera.position.x) * Math.min(1, d * 2);
    camera.position.y += (-s.py * 0.25 - camera.position.y) * Math.min(1, d * 2);
    camera.lookAt(0, 0, 0);
  });

  return (
    <group rotation={[0, 0, -0.18]}>
      <group ref={spin} rotation={[0.32, 0.6, 0]}>
        {children}
      </group>
    </group>
  );
}

export default function AtlasGlobe({ compact, reduced }: { compact: boolean; reduced: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const graph = useMemo(() => buildGraph(compact ? 240 : 420), [compact]);

  useEffect(() => {
    const el = wrap.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((e) => setVisible(e[0]?.isIntersecting ?? true));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const animate = !reduced;
  return (
    <div ref={wrap} className="absolute -inset-[14%] cursor-grab touch-pan-y active:cursor-grabbing">
      <Canvas
        frameloop={!visible ? "never" : animate ? "always" : "demand"}
        dpr={[1, compact ? 1.5 : 1.75]}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        camera={{ fov: 34, near: 0.1, far: 40, position: [0, 0, 8.4] }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <Stars n={compact ? 260 : 520} />
        <Rig animate={animate}>
          <Body />
          <Edges pts={graph.pts} edges={graph.edges} />
          <Nodes pts={graph.pts} rand={graph.rand} />
          <Routes pts={graph.pts} rand={graph.rand} count={compact ? 4 : 7} animate={animate} />
          <Orbits animate={animate} />
        </Rig>
        <Atmosphere />
        {!compact && (
          <EffectComposer multisampling={0}>
            <Bloom mipmapBlur intensity={0.7} luminanceThreshold={0.82} luminanceSmoothing={0.2} radius={0.65} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}

import { useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Environment, Lightformer, Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import {
  CAM_DIR,
  CAP_MAX,
  COLORS,
  CRATE_D,
  CRATE_H,
  FLOOR_D,
  FUSE_R,
  FUSE_Y,
  INSET,
  LIFT,
  PAD_LEN,
  PAD_X0,
  PAD_Z,
  TONE_3D,
  UNIT,
  type CrateView,
  type View,
} from "./model";

/**
 * Light 3D cargo hold (DESIGN.md §6, chapter 3): orthographic dimetric view of a cut-away glass fuselage,
 * crates as rounded boxes, the capacity "weight line" as a glowing gate. Renders on demand only.
 */
export default function HoldScene({
  crates,
  cap,
  view,
  active,
  reduced,
  onPick,
}: {
  crates: CrateView[];
  cap: number;
  view: View;
  active: boolean;
  reduced: boolean;
  onPick?: (id: string) => void;
}) {
  return (
    <Canvas
      orthographic
      dpr={[1, 1.5]}
      frameloop={active ? "demand" : "never"}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      camera={{ zoom: view.zoom, near: 0.1, far: 200, position: [0, 20, 30] }}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden
    >
      <CameraRig view={view} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 10, 7]} intensity={1.5} color={COLORS.glacier} />
      <directionalLight position={[-6, 4, -3]} intensity={0.35} color="#6A5CFF" />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2} color="#6A5CFF" position={[-6, 3, -4]} scale={[8, 4, 1]} />
        <Lightformer form="ring" intensity={1.2} color={COLORS.accent} position={[6, 4, -5]} scale={3} />
        <Lightformer
          form="rect"
          intensity={3}
          color={COLORS.glacier}
          position={[0, 8, 0]}
          rotation-x={Math.PI / 2}
          scale={[14, 1.5, 1]}
        />
      </Environment>
      <Hold cap={cap} reduced={reduced} />
      {crates.map((c) => (
        <Crate key={c.id} c={c} reduced={reduced} onPick={onPick} />
      ))}
    </Canvas>
  );
}

function CameraRig({ view }: { view: View }) {
  const camera = useThree((s) => s.camera);
  const invalidate = useThree((s) => s.invalidate);
  useLayoutEffect(() => {
    const [tx, ty, tz] = view.target;
    camera.position.set(tx + CAM_DIR[0] * 40, ty + CAM_DIR[1] * 40, tz + CAM_DIR[2] * 40);
    camera.up.set(0, 1, 0);
    camera.lookAt(tx, ty, tz);
    camera.zoom = view.zoom;
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, view, invalidate]);
  return null;
}

/** Damped approach used everywhere: fast start, soft landing, never overshoots. */
const damp = (dt: number, lambda = 7) => 1 - Math.exp(-lambda * Math.min(dt, 0.05));

function Hold({ cap, reduced }: { cap: number; reduced: boolean }) {
  const invalidate = useThree((s) => s.invalidate);
  const floor = useRef<THREE.Mesh>(null);
  const gate = useRef<THREE.Group>(null);
  const skin = useRef<THREE.Mesh>(null);
  const len = useRef(cap * UNIT);
  const target = cap * UNIT;

  // Floor, skin and gate are driven from refs only, so React never fights the damped length.
  const apply = (l: number) => {
    if (floor.current) {
      floor.current.scale.x = l + 0.9;
      floor.current.position.x = l / 2 - 0.05;
    }
    if (skin.current) {
      skin.current.scale.y = l + 0.9;
      skin.current.position.x = l / 2 - 0.05;
    }
    if (gate.current) gate.current.position.x = l;
  };
  const applyRef = useRef(apply);
  applyRef.current = apply;

  useLayoutEffect(() => {
    if (reduced) len.current = target;
    applyRef.current(len.current);
    invalidate();
  }, [target, reduced, invalidate]);

  useFrame((_, dt) => {
    const d = target - len.current;
    if (d === 0) return;
    len.current = Math.abs(d) < 0.002 ? target : len.current + d * damp(dt, 9);
    apply(len.current);
    invalidate();
  });

  // Ruler ticks every 100 kg along the front edge; every 5th is longer.
  const ticks = useMemo(() => {
    const inside: number[] = [];
    const outside: number[] = [];
    for (let i = 0; i <= CAP_MAX; i++) {
      const x = i * UNIT;
      const l = i % 5 === 0 ? 0.32 : 0.16;
      (i <= cap ? inside : outside).push(x, 0.005, FLOOR_D / 2 - 0.02, x, 0.005, FLOOR_D / 2 - 0.02 - l);
    }
    const mk = (a: number[]) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(a, 3));
      return g;
    };
    return { inside: mk(inside), outside: mk(outside) };
  }, [cap]);

  // Rib positions are fixed (every metre of fuselage); ribs beyond the weight line fade.
  const ribs = useMemo(() => Array.from({ length: Math.floor((CAP_MAX * UNIT) / 1.5) + 1 }, (_, i) => i * 1.5), []);

  return (
    <group>
      {/* Staging pad: a faint glass plate in front of the hold */}
      <mesh position={[(PAD_X0 + PAD_LEN) / 2, -0.02, PAD_Z]}>
        <boxGeometry args={[PAD_LEN - PAD_X0 + 0.7, 0.04, CRATE_D + 0.6]} />
        <meshStandardMaterial color="#202B4D" transparent opacity={0.55} metalness={0.3} roughness={0.6} />
      </mesh>
      {/* Metal floor plate */}
      <mesh ref={floor} position-y={-0.06}>
        <boxGeometry args={[1, 0.12, FLOOR_D]} />
        <meshStandardMaterial color="#1A2441" metalness={0.75} roughness={0.38} envMapIntensity={0.9} />
      </mesh>
      {/* Floor rails */}
      {[-0.45, 0.45].map((z) => (
        <mesh key={z} position={[(CAP_MAX * UNIT) / 2, 0.004, z]}>
          <boxGeometry args={[CAP_MAX * UNIT + 0.6, 0.008, 0.03]} />
          <meshBasicMaterial color={COLORS.glacier} transparent opacity={0.07} />
        </mesh>
      ))}
      <lineSegments geometry={ticks.inside}>
        <lineBasicMaterial color={COLORS.glacier} transparent opacity={0.45} />
      </lineSegments>
      <lineSegments geometry={ticks.outside}>
        <lineBasicMaterial color={COLORS.mist} transparent opacity={0.12} />
      </lineSegments>

      {/* Glass fuselage skin: the back half of a cylinder along x (cut away at the front) */}
      <mesh ref={skin} position-y={FUSE_Y} rotation={[0, 0, Math.PI / 2]} renderOrder={2}>
        <cylinderGeometry args={[FUSE_R, FUSE_R, 1, 48, 1, true, Math.PI / 2, Math.PI * 0.62]} />
        <meshPhysicalMaterial
          color="#CFE0FF"
          transparent
          opacity={0.1}
          roughness={0.12}
          metalness={0.1}
          envMapIntensity={1.4}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      {/* Ribs */}
      {ribs.map((x) => (
        <mesh key={x} position={[x, FUSE_Y, 0]} rotation={[0, Math.PI / 2, -0.32]}>
          <torusGeometry args={[FUSE_R + 0.01, 0.022, 6, 32, Math.PI / 2 + 0.32]} />
          <meshStandardMaterial
            color="#8A97B8"
            metalness={0.9}
            roughness={0.3}
            transparent
            opacity={x <= cap * UNIT + 0.01 ? 0.85 : 0.18}
          />
        </mesh>
      ))}

      {/* The weight line: a glowing gate at the capacity */}
      <group ref={gate}>
        <mesh position={[0, 0.012, 0]}>
          <boxGeometry args={[0.05, 0.02, FLOOR_D + 0.1]} />
          <meshBasicMaterial color={COLORS.accent} toneMapped={false} />
        </mesh>
        <mesh position={[0, 0.8, 0]} rotation={[0, Math.PI / 2, 0]} renderOrder={3}>
          <planeGeometry args={[FLOOR_D, 1.6]} />
          <meshBasicMaterial
            color={COLORS.accent}
            transparent
            opacity={0.1}
            side={THREE.DoubleSide}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[0, 1.6, 0]}>
          <boxGeometry args={[0.03, 0.03, FLOOR_D]} />
          <meshBasicMaterial color={COLORS.accent} transparent opacity={0.6} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

function boxEdges(l: number, h: number, d: number): [number, number, number][] {
  const x = l / 2 + 0.03;
  const z = d / 2 + 0.03;
  const y0 = -0.02;
  const y1 = h + 0.03;
  const c: [number, number, number][] = [
    [-x, y0, -z], [x, y0, -z], [x, y0, z], [-x, y0, z],
    [-x, y1, -z], [x, y1, -z], [x, y1, z], [-x, y1, z],
  ];
  const e = [0, 1, 1, 2, 2, 3, 3, 0, 4, 5, 5, 6, 6, 7, 7, 4, 0, 4, 1, 5, 2, 6, 3, 7];
  return e.map((i) => c[i]);
}

function Crate({ c, reduced, onPick }: { c: CrateView; reduced: boolean; onPick?: (id: string) => void }) {
  const invalidate = useThree((s) => s.invalidate);
  const group = useRef<THREE.Group>(null);
  const shadow = useRef<THREE.Mesh>(null);
  const mat = useRef<THREE.MeshStandardMaterial>(null);
  const anim = useRef({ from: new THREE.Vector3(), to: new THREE.Vector3(), t: 1, arc: 0, init: false });
  const colorTarget = useMemo(() => new THREE.Color(), []);
  const emissiveTarget = useMemo(() => new THREE.Color(), []);

  const tx = c.slot.x;
  const ty = c.focus ? LIFT : 0;
  const tz = c.slot.z;
  const len = c.slot.len - INSET * 2;

  useLayoutEffect(() => {
    const a = anim.current;
    const g = group.current;
    if (!g) return;
    colorTarget.set(TONE_3D[c.tone]);
    emissiveTarget.set(c.focus ? COLORS.accent : "#000000");
    if (!a.init || reduced) {
      g.position.set(tx, ty, tz);
      a.to.set(tx, ty, tz);
      a.t = 1;
      a.init = true;
      if (mat.current) {
        mat.current.color.copy(colorTarget);
        mat.current.emissive.copy(emissiveTarget);
      }
    } else if (a.to.x !== tx || a.to.y !== ty || a.to.z !== tz) {
      a.from.copy(g.position);
      a.to.set(tx, ty, tz);
      const travel = Math.hypot(tx - a.from.x, tz - a.from.z);
      // Long hops between pad and hold arc up; small shuffles inside the hold just slide.
      a.arc = travel > 1.2 ? Math.min(2.2, 0.8 + travel * 0.12) : 0;
      a.t = 0;
    }
    invalidate();
  }, [tx, ty, tz, c.tone, c.focus, reduced, colorTarget, emissiveTarget, invalidate]);

  useFrame((_, dt) => {
    const a = anim.current;
    const g = group.current;
    const m = mat.current;
    if (!g || !m) return;
    let busy = false;
    if (a.t < 1) {
      a.t += (1 - a.t) * damp(dt, 5.5);
      if (1 - a.t < 0.002) a.t = 1;
      g.position.lerpVectors(a.from, a.to, a.t);
      g.position.y += a.arc * 4 * a.t * (1 - a.t);
      busy = true;
    }
    if (shadow.current) {
      shadow.current.position.y = -g.position.y + 0.004;
      const mm = shadow.current.material as THREE.MeshBasicMaterial;
      mm.opacity = 0.32 / (1 + g.position.y * 1.6);
    }
    const k = damp(dt, 8);
    if (!colorEq(m.color, colorTarget)) {
      m.color.lerp(colorTarget, k);
      busy = true;
    }
    if (!colorEq(m.emissive, emissiveTarget)) {
      m.emissive.lerp(emissiveTarget, k);
      busy = true;
    }
    if (busy) invalidate();
  });

  const edges = useMemo(() => (c.dashed ? boxEdges(len, CRATE_H, CRATE_D) : null), [c.dashed, len]);

  const pick = (e: ThreeEvent<MouseEvent>) => {
    if (!onPick) return;
    e.stopPropagation();
    onPick(c.id);
  };

  return (
    <group ref={group}>
      <mesh ref={shadow} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[len + 0.22, CRATE_D + 0.22]} />
        <meshBasicMaterial color="#05070F" transparent opacity={0.3} depthWrite={false} />
      </mesh>
      <RoundedBox
        args={[len, CRATE_H, CRATE_D]}
        radius={0.07}
        smoothness={3}
        position={[0, CRATE_H / 2, 0]}
        onClick={pick}
        onPointerOver={(e) => {
          if (!onPick) return;
          e.stopPropagation();
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "";
        }}
      >
        <meshStandardMaterial ref={mat} roughness={0.5} metalness={0.06} envMapIntensity={0.9} emissiveIntensity={0.45} />
      </RoundedBox>
      {/* Strap around the middle */}
      <mesh position={[0, CRATE_H / 2, 0]}>
        <boxGeometry args={[Math.min(0.08, len * 0.2), CRATE_H + 0.014, CRATE_D + 0.014]} />
        <meshStandardMaterial color={COLORS.ink} transparent opacity={0.4} roughness={0.8} />
      </mesh>
      {edges && (
        <Line points={edges} segments dashed dashSize={0.12} gapSize={0.09} color={COLORS.glacier} lineWidth={1.4} />
      )}
    </group>
  );
}

function colorEq(a: THREE.Color, b: THREE.Color) {
  return Math.abs(a.r - b.r) + Math.abs(a.g - b.g) + Math.abs(a.b - b.b) < 0.004;
}

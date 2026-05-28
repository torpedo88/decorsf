"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { scrollState } from "@/lib/scroll";

const GOLD = "#d9b44a";
const GOLD_BRIGHT = "#f3d77c";

// ── Camera rig: flies forward through the scene as the page scrolls ───────
function Rig({ reducedMotion }: { reducedMotion: boolean }) {
  const target = useRef(new THREE.Vector3());
  useFrame((state, delta) => {
    const p = scrollState.progress;
    const camZ = 8 - p * 62; // travel from z=8 to z=-54
    const swayX = reducedMotion ? 0 : Math.sin(p * Math.PI * 2) * 1.6;
    const swayY = reducedMotion ? 0.4 : Math.sin(p * Math.PI * 4) * 0.6 + 0.3;
    const k = reducedMotion ? 1 : Math.min(1, delta * 3);
    state.camera.position.lerp(
      target.current.set(swayX, swayY, camZ),
      k
    );
    state.camera.lookAt(swayX * 0.4, 0.3, camZ - 8);
  });
  return null;
}

// ── Warm gold lighting ───────────────────────────────────────────────────
function Lights() {
  return (
    <>
      <ambientLight intensity={0.35} color="#7a5a28" />
      <hemisphereLight args={["#3a2a12", "#0a0806", 0.5]} />
      <pointLight position={[0, 4, 4]} intensity={40} color={GOLD_BRIGHT} distance={30} />
      <pointLight position={[-6, 2, -16]} intensity={30} color={GOLD} distance={26} />
      <pointLight position={[6, -2, -30]} intensity={30} color="#f0a85a" distance={26} />
      <pointLight position={[0, 3, -46]} intensity={45} color={GOLD_BRIGHT} distance={34} />
    </>
  );
}

// ── Hero golden ring — echoes the crest ring ─────────────────────────────
function GoldRing({ reducedMotion }: { reducedMotion: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current && !reducedMotion) ref.current.rotation.z += delta * 0.12;
  });
  return (
    <group ref={ref} position={[0, 0.4, -1]}>
      <mesh>
        <torusGeometry args={[3.2, 0.06, 24, 140]} />
        <meshStandardMaterial
          color={GOLD}
          emissive={GOLD}
          emissiveIntensity={0.8}
          metalness={1}
          roughness={0.25}
        />
      </mesh>
      <mesh>
        <torusGeometry args={[2.6, 0.025, 16, 120]} />
        <meshStandardMaterial
          color={GOLD_BRIGHT}
          emissive={GOLD_BRIGHT}
          emissiveIntensity={0.6}
          metalness={1}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
}

// ── Reusable instanced cluster (roses / candles / crystals) ──────────────
function InstancedCluster({
  count,
  positions,
  color,
  emissive,
  emissiveIntensity,
  geometry,
  scaleBase,
}: {
  count: number;
  positions: THREE.Vector3[];
  color: string;
  emissive: string;
  emissiveIntensity: number;
  geometry: React.ReactNode;
  scaleBase: number;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(
    () => positions.map(() => Math.random() * Math.PI * 2),
    [positions]
  );

  useFrame((state) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const p = positions[i];
      dummy.position.set(
        p.x,
        p.y + Math.sin(t * 0.6 + seeds[i]) * 0.12,
        p.z
      );
      const s = scaleBase * (0.7 + (Math.sin(seeds[i]) + 1) * 0.25);
      dummy.scale.setScalar(s);
      dummy.rotation.set(seeds[i], t * 0.2 + seeds[i], 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      {geometry}
      <meshStandardMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={emissiveIntensity}
        metalness={0.4}
        roughness={0.4}
      />
    </instancedMesh>
  );
}

// ── Floral arch station (wedding mandap) ─────────────────────────────────
function FloralArch({ z, density }: { z: number; density: number }) {
  const positions = useMemo(() => {
    const arr: THREE.Vector3[] = [];
    for (let i = 0; i < density; i++) {
      const a = Math.PI * (i / (density - 1));
      const r = 3.4 + (Math.random() - 0.5) * 0.5;
      arr.push(
        new THREE.Vector3(
          Math.cos(a) * r,
          Math.sin(a) * r - 1.2,
          z + (Math.random() - 0.5) * 0.8
        )
      );
    }
    return arr;
  }, [z, density]);

  return (
    <group>
      <mesh position={[0, -1.2, z]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.4, 0.12, 16, 80, Math.PI]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.4} metalness={1} roughness={0.3} />
      </mesh>
      <InstancedCluster
        count={positions.length}
        positions={positions}
        color="#e7889b"
        emissive="#7a2438"
        emissiveIntensity={0.5}
        scaleBase={0.34}
        geometry={<icosahedronGeometry args={[1, 1]} />}
      />
    </group>
  );
}

// ── Floating candle constellation ────────────────────────────────────────
function Candles({ z, count }: { z: number; count: number }) {
  const positions = useMemo(() => {
    const arr: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      arr.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 12,
          (Math.random() - 0.5) * 8,
          z + (Math.random() - 0.5) * 8
        )
      );
    }
    return arr;
  }, [z, count]);

  return (
    <InstancedCluster
      count={positions.length}
      positions={positions}
      color={GOLD_BRIGHT}
      emissive={GOLD_BRIGHT}
      emissiveIntensity={2.4}
      scaleBase={0.13}
      geometry={<sphereGeometry args={[1, 12, 12]} />}
    />
  );
}

// ── Chandelier crystals ──────────────────────────────────────────────────
function Chandelier({ z, count }: { z: number; count: number }) {
  const positions = useMemo(() => {
    const arr: THREE.Vector3[] = [];
    const strands = 9;
    for (let s = 0; s < strands; s++) {
      const a = (s / strands) * Math.PI * 2;
      const r = 1.4 + (s % 3) * 0.7;
      const per = Math.ceil(count / strands);
      for (let i = 0; i < per; i++) {
        arr.push(
          new THREE.Vector3(
            Math.cos(a) * r,
            3.5 - i * 0.55,
            z + Math.sin(a) * r
          )
        );
      }
    }
    return arr;
  }, [z, count]);

  return (
    <InstancedCluster
      count={positions.length}
      positions={positions}
      color="#e9ddff"
      emissive="#cbb6f0"
      emissiveIntensity={1.1}
      scaleBase={0.16}
      geometry={<octahedronGeometry args={[1, 0]} />}
    />
  );
}

// ── Final glowing portal ─────────────────────────────────────────────────
function Portal({ z, reducedMotion }: { z: number; reducedMotion: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current && !reducedMotion) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 0.8) * 0.04;
      ref.current.scale.setScalar(s);
    }
  });
  return (
    <mesh ref={ref} position={[0, 0.3, z]}>
      <ringGeometry args={[2.4, 3.6, 80]} />
      <meshStandardMaterial
        color={GOLD_BRIGHT}
        emissive={GOLD_BRIGHT}
        emissiveIntensity={1.4}
        metalness={1}
        roughness={0.2}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export function Scene({
  isMobile,
  reducedMotion,
}: {
  isMobile: boolean;
  reducedMotion: boolean;
}) {
  // Scale geometry density to device capability (Quick Ref §3 perf).
  const q = isMobile ? 0.5 : 1;
  const roses = Math.round(60 * q);
  const candles = Math.round(70 * q);
  const crystals = Math.round(54 * q);
  const sparkles = Math.round(140 * q);

  return (
    <>
      <color attach="background" args={["#0a0806"]} />
      <fog attach="fog" args={["#0a0806", 8, 34]} />
      <Lights />
      <Rig reducedMotion={reducedMotion} />

      <Float speed={reducedMotion ? 0 : 1.2} rotationIntensity={0.2} floatIntensity={0.4}>
        <GoldRing reducedMotion={reducedMotion} />
      </Float>

      <FloralArch z={-13} density={roses} />
      <Candles z={-26} count={candles} />
      <Chandelier z={-38} count={crystals} />
      <Portal z={-52} reducedMotion={reducedMotion} />

      <Sparkles
        count={sparkles}
        scale={[24, 14, 70]}
        position={[0, 0, -22]}
        size={3}
        speed={reducedMotion ? 0 : 0.3}
        color={GOLD_BRIGHT}
        opacity={0.7}
      />
    </>
  );
}

"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Points, PointMaterial } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type Pointer = { x: number; y: number };

function Particles({ count = 520 }: { count?: number }) {
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.5 + Math.random() * 2.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      p[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      p[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      p[i * 3 + 2] = r * Math.cos(phi);
    }
    return p;
  }, [count]);

  const ref = useRef<THREE.Points>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.025;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#c4b1ff"
        size={0.022}
        sizeAttenuation
        depthWrite={false}
        opacity={0.85}
      />
    </Points>
  );
}

function Aura({ pointer, still }: { pointer: React.RefObject<Pointer>; still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const ico = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    if (still) {
      g.rotation.set(0.5, 0.4, 0);
      return;
    }
    const scrollN =
      typeof window !== "undefined"
        ? window.scrollY / Math.max(window.innerHeight, 1)
        : 0;
    g.rotation.y += delta * 0.12;
    const targetX = (pointer.current?.y ?? 0) * 0.25 + scrollN * 0.5;
    const targetZ = (pointer.current?.x ?? 0) * 0.18;
    g.rotation.x += (targetX - g.rotation.x) * 0.04;
    g.rotation.z += (targetZ - g.rotation.z) * 0.04;
    if (ico.current) {
      ico.current.rotation.x += delta * 0.2;
      ico.current.rotation.y -= delta * 0.15;
    }
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.1) * 0.03;
    g.scale.setScalar(pulse);
  });

  return (
    <group ref={group}>
      <mesh rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[2.15, 0.016, 18, 220]} />
        <meshStandardMaterial
          color="#6d3bff"
          emissive="#8b5cff"
          emissiveIntensity={2.3}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>
      <mesh rotation={[Math.PI / 1.7, 0.6, 0]}>
        <torusGeometry args={[1.62, 0.01, 16, 200]} />
        <meshStandardMaterial
          color="#8b5cff"
          emissive="#c4b1ff"
          emissiveIntensity={1.7}
          roughness={0.4}
        />
      </mesh>
      <mesh ref={ico}>
        <icosahedronGeometry args={[0.92, 1]} />
        <meshBasicMaterial color="#9a6dff" wireframe transparent opacity={0.26} />
      </mesh>
      <Particles />
    </group>
  );
}

export default function AuraScene() {
  const pointer = useRef<Pointer>({ x: 0, y: 0 });
  const [still, setStill] = useState(false);

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 42 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 3, 5]} intensity={2} color="#b79cff" />
      <pointLight position={[-5, -2, 2]} intensity={1.2} color="#6d3bff" />
      <Float speed={still ? 0 : 1.3} rotationIntensity={still ? 0 : 0.4} floatIntensity={still ? 0 : 0.6}>
        <Aura pointer={pointer} still={still} />
      </Float>
    </Canvas>
  );
}

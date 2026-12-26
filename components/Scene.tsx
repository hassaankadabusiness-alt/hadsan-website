"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";

// An idea (the core) being built into layered product screens.
function Stack() {
  const g = useRef<Group>(null);
  useFrame(({ pointer, clock }) => {
    if (!g.current) return;
    g.current.rotation.y += (-0.5 + pointer.x * 0.5 - g.current.rotation.y) * 0.05;
    g.current.rotation.x += (0.2 - pointer.y * 0.3 - g.current.rotation.x) * 0.05;
    g.current.position.y = Math.sin(clock.elapsedTime * 0.8) * 0.08;
  });
  return (
    <group ref={g}>
      {[-1, 0, 1].map(z => (
        <mesh key={z} position={[z * 0.35, -z * 0.25, z * 0.8]}>
          <boxGeometry args={[2.6, 1.7, 0.08]} />
          <meshStandardMaterial color={z === 1 ? "#1d5cff" : "#20242e"} metalness={0.6} roughness={0.25} transparent opacity={z === 1 ? 0.75 : 0.9} />
        </mesh>
      ))}
      <mesh position={[1.4, 1, 0.4]}><icosahedronGeometry args={[0.55, 0]} /><meshStandardMaterial color="#fff" wireframe /></mesh>
    </group>
  );
}
export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }} dpr={[1, 1.5]} style={{ touchAction: "pan-y" }}>
      <ambientLight intensity={0.8} /><directionalLight position={[3, 4, 5]} intensity={2.5} />
      <pointLight position={[-3, -1, 2]} color="#3b82f6" intensity={20} />
      <Stack />
    </Canvas>
  );
}

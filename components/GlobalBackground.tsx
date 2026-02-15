"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Float, PerspectiveCamera, OrbitControls } from "@react-three/drei";
import { useRef, useState, useMemo } from "react";
import * as THREE from "three";

function Shard({ position, color, speed, distort }: { position: [number, number, number], color: string, speed: number, distort: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHover] = useState(false);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime() * speed;
    meshRef.current.position.y = position[1] + Math.sin(t) * 0.2;
    meshRef.current.rotation.x = Math.cos(t / 4) / 2;
    meshRef.current.rotation.y = Math.sin(t / 4) / 2;
    meshRef.current.rotation.z = Math.sin(t / 8) / 2;
    
    // Magnetic-like cursor reaction
    const mouse = state.pointer;
    const targetX = mouse.x * 2;
    const targetY = mouse.y * 2;
    meshRef.current.position.x += (targetX - meshRef.current.position.x) * 0.01;
    meshRef.current.position.z += (targetY - meshRef.current.position.z) * 0.01;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh
        ref={meshRef}
        position={position}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
      >
        <octahedronGeometry args={[1, 0]} />
        <MeshDistortMaterial
          color={color}
          speed={speed}
          distort={distort}
          radius={1}
          metalness={0.9}
          roughness={0.1}
          transparent
          opacity={0.6}
        />
      </mesh>
    </Float>
  );
}

export default function HeroScene() {
  const shards = useMemo(() => {
    return [
      { position: [-4, 2, -5], color: "#3b82f6", speed: 1.2, distort: 0.4 },
      { position: [5, -3, -2], color: "#8b5cf6", speed: 0.8, distort: 0.3 },
      { position: [-2, -4, -8], color: "#10b981", speed: 1.5, distort: 0.5 },
      { position: [6, 4, -4], color: "#6366f1", speed: 1.0, distort: 0.2 },
      { position: [0, 0, -10], color: "#3b82f6", speed: 0.5, distort: 0.1 },
    ];
  }, []);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={50} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#3b82f6" />
        
        {shards.map((shard, i) => (
          <Shard key={i} {...shard} position={shard.position as [number, number, number]} />
        ))}
        
        {/* Subtle background particles */}
        <Stars count={500} size={0.02} color="#ffffff" />
      </Canvas>
    </div>
  );
}

function Stars({ count, size, color }: { count: number, size: number, color: string }) {
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
        p[i * 3] = (Math.random() - 0.5) * 50;
        p[i * 3 + 1] = (Math.random() - 0.5) * 50;
        p[i * 3 + 2] = (Math.random() - 0.5) * 50;
    }
    return p;
  }, [count]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[points, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={size} color={color} transparent opacity={0.3} sizeAttenuation />
    </points>
  );
}

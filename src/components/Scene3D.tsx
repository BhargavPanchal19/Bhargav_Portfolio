"use client";

import { useRef, useState, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  Float,
  MeshDistortMaterial,
  Sphere,
  Box,
  Torus,
  MeshWobbleMaterial,
  Stars,
  PerspectiveCamera,
  useHelper,
} from "@react-three/drei";
import * as THREE from "three";

/* ─────────────────────────────────────────────
   MAIN 3-D SCENE OBJECT
   Replace / extend this component to match
   your exact model from the recording.
───────────────────────────────────────────── */
function Model() {
  const groupRef = useRef<THREE.Group>(null!);
  const innerRef = useRef<THREE.Mesh>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);
  const ring2Ref = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.3;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = t * 0.7;
      innerRef.current.rotation.z = t * 0.5;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.sin(t * 0.5) * 0.4;
      ringRef.current.rotation.z = t * 0.4;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = t * 0.6;
      ring2Ref.current.rotation.x = Math.cos(t * 0.4) * 0.5;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <group ref={groupRef}>
        {/* Core sphere */}
        <Sphere args={[0.9, 64, 64]}>
          <MeshDistortMaterial
            color="#6366f1"
            attach="material"
            distort={0.45}
            speed={2.5}
            roughness={0.1}
            metalness={0.9}
            envMapIntensity={1.5}
          />
        </Sphere>

        {/* Inner spinning orb */}
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[0.55, 2]} />
          <meshStandardMaterial
            color="#f472b6"
            wireframe
            emissive="#f472b6"
            emissiveIntensity={0.4}
          />
        </mesh>

        {/* Orbital ring 1 */}
        <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.6, 0.04, 16, 100]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={0.6}
            roughness={0.1}
            metalness={0.8}
          />
        </mesh>

        {/* Orbital ring 2 */}
        <mesh ref={ring2Ref} rotation={[0.9, 0.4, 0]}>
          <torusGeometry args={[2.0, 0.025, 16, 100]} />
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#a78bfa"
            emissiveIntensity={0.5}
            roughness={0.15}
            metalness={0.7}
          />
        </mesh>

        {/* Floating satellite cubes */}
        {[0, 1, 2, 3, 4].map((i) => {
          const angle = (i / 5) * Math.PI * 2;
          return (
            <SatelliteCube key={i} angle={angle} radius={1.6} index={i} />
          );
        })}
      </group>
    </Float>
  );
}

function SatelliteCube({
  angle,
  radius,
  index,
}: {
  angle: number;
  radius: number;
  index: number;
}) {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const a = angle + t * 0.5;
    ref.current.position.x = Math.cos(a) * radius;
    ref.current.position.z = Math.sin(a) * radius;
    ref.current.position.y = Math.sin(t * 1.2 + index) * 0.3;
    ref.current.rotation.x = t * 1.5;
    ref.current.rotation.y = t * 1.0;
  });

  const colors = ["#f472b6", "#38bdf8", "#a78bfa", "#34d399", "#fbbf24"];

  return (
    <mesh ref={ref}>
      <boxGeometry args={[0.18, 0.18, 0.18]} />
      <meshStandardMaterial
        color={colors[index % colors.length]}
        emissive={colors[index % colors.length]}
        emissiveIntensity={0.5}
        roughness={0.1}
        metalness={0.9}
      />
    </mesh>
  );
}

function Particles() {
  const ref = useRef<THREE.Points>(null!);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.05;
    }
  });

  const count = 800;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
  }

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#a78bfa"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

/* ─────────────────────────────────────────────
   EXPORTED COMPONENT — drop this anywhere in
   your Next.js page / layout
───────────────────────────────────────────── */
export default function Scene3D({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      className={className}
      style={{ width: "100%", height: "100%", background: "transparent" }}
    >
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={50} />

        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#6366f1" />
        <pointLight position={[-10, -5, -10]} intensity={1} color="#f472b6" />
        <spotLight
          position={[0, 8, 0]}
          angle={0.4}
          penumbra={1}
          intensity={2}
          color="#38bdf8"
          castShadow
        />

        <Suspense fallback={null}>
          <Model />
          <Particles />
          <Environment preset="night" />
        </Suspense>

        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={3}
          maxDistance={12}
          autoRotate={false}
        />
      </Canvas>
    </div>
  );
}

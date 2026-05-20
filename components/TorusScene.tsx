'use client';

import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  PerspectiveCamera, 
  Environment, 
  BakeShadows,
} from '@react-three/drei';
import { Bloom, EffectComposer, Noise, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';

const Torus = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshPhysicalMaterial>(null);

  const colorSequence = useMemo(() => [
    new THREE.Color('#080808'),
    new THREE.Color('#00FF80'),
    new THREE.Color('#C0C0C0'),
    new THREE.Color('#FFFFFF'),
  ], []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.2;
      meshRef.current.rotation.x = Math.sin(t * 0.2) * 0.1 + 0.43; // ~25 deg
    }
    if (materialRef.current) {
      const duration = 10;
      const cycle = (t % duration) / duration;
      const index = (cycle * colorSequence.length);
      const i1 = Math.floor(index) % colorSequence.length;
      const i2 = (i1 + 1) % colorSequence.length;
      const weight = index % 1;
      materialRef.current.color.copy(colorSequence[i1]).lerp(colorSequence[i2], weight);
    }
  });

  return (
    <mesh ref={meshRef}>
      <torusGeometry args={[3.5, 0.25, 128, 256]} />
      <meshPhysicalMaterial
        ref={materialRef}
        metalness={1.0}
        roughness={0.02}
        clearcoat={1.0}
        clearcoatRoughness={0.01}
        reflectivity={1.0}
        iridescence={0.6}
        envMapIntensity={1.5}
      />
    </mesh>
  );
};

export default function TorusScene() {
  return (
    <Suspense fallback={null}>
      <Canvas gl={{ antialias: true }} dpr={[1, 2]}>
        <color attach="background" args={['#000000']} />
        <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={35} />
        
        <Torus />
        
        <Environment preset="studio" />
        
        {/* Using directional lights for better stability across environments */}
        <directionalLight position={[5, 10, 5]} intensity={2} color="#ffffff" />
        <spotLight position={[-8, 4, -5]} intensity={200} angle={0.3} penumbra={1} color="#ffffff" />
        <ambientLight intensity={0.1} />

        <EffectComposer>
          <Bloom luminanceThreshold={1} mipmapBlur intensity={0.5} radius={0.4} />
          <Noise opacity={0.05} />
          <Vignette darkness={1.1} offset={0.1} />
        </EffectComposer>

        <BakeShadows />
      </Canvas>
    </Suspense>
  );
}

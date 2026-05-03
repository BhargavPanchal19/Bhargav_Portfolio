import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Icosahedron, Edges } from "@react-three/drei";
import * as THREE from "three";

function AnimatedShape() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.1;
      meshRef.current.rotation.y += delta * 0.15;
      
      // Subtle float
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <mesh ref={meshRef}>
      <Icosahedron args={[2, 1]}>
        <meshBasicMaterial color="#0a0a0a" transparent opacity={0.8} />
        <Edges scale={1} threshold={15} color="white" />
      </Icosahedron>
    </mesh>
  );
}

export default function HeroScene() {
  return (
    <div className="w-full h-full absolute inset-0 -z-10 pointer-events-none opacity-40 md:opacity-100 md:relative md:pointer-events-auto">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        style={{ width: "100%", height: "100%" }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="white" />
        <AnimatedShape />
      </Canvas>
    </div>
  );
}

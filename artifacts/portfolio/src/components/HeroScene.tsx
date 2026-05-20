import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Icosahedron, Edges } from "@react-three/drei";
import * as THREE from "three";

type AnimatedShapeProps = {
  isDark: boolean;
};

function AnimatedShape({ isDark }: AnimatedShapeProps) {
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
        <meshBasicMaterial
          color={isDark ? "#0a0a0a" : "#d1d5db"}
          transparent
          opacity={isDark ? 0.8 : 0.95}
        />
        <Edges scale={1} threshold={15} color={isDark ? "#f5f5f5" : "#374151"} />
      </Icosahedron>
    </mesh>
  );
}

export default function HeroScene() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));

  useEffect(() => {
    const root = document.documentElement;
    const updateTheme = () => setIsDark(root.classList.contains("dark"));
    const observer = new MutationObserver(updateTheme);

    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    updateTheme();

    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full h-full absolute inset-0 -z-10 pointer-events-none opacity-40 md:opacity-100 md:relative md:pointer-events-auto">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        style={{ width: "100%", height: "100%" }}
      >
        <ambientLight intensity={isDark ? 0.5 : 0.8} />
        <directionalLight position={[10, 10, 5]} intensity={isDark ? 1 : 1.2} color="white" />
        <AnimatedShape isDark={isDark} />
      </Canvas>
    </div>
  );
}

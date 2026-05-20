import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getShapePositions, ShapeType, NUM_PARTICLES } from '../mathFunctions';

interface ParticleSystemProps {
  shape: ShapeType;
  morphSpeed: number;
  particleSize: number;
  color: string;
}

export function ParticleSystem({ shape, morphSpeed, particleSize, color }: ParticleSystemProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const geometryRef = useRef<THREE.BufferGeometry>(null);
  
  const targetPositions = useMemo(() => {
    const cache: Record<string, Float32Array> = {};
    const shapes: ShapeType[] = ['mobius', 'toroidal', 'spherical', 'lissajous', 'fractal'];
    shapes.forEach(s => {
      cache[s] = getShapePositions(s);
    });
    return cache;
  }, []);

  const currentPositions = useMemo(() => new Float32Array(targetPositions['mobius']), [targetPositions]);
  
  useFrame((state, delta) => {
    if (!geometryRef.current || !pointsRef.current) return;
    
    const target = targetPositions[shape];
    const positions = geometryRef.current.attributes.position.array as Float32Array;
    
    let needsUpdate = false;
    
    // Frame-rate independent lerp factor
    const lerpFactor = 1 - Math.exp(-morphSpeed * delta * 5);
    
    for (let i = 0; i < NUM_PARTICLES * 3; i++) {
      const diff = target[i] - positions[i];
      if (Math.abs(diff) > 0.001) {
        positions[i] += diff * lerpFactor;
        needsUpdate = true;
      }
    }
    
    if (needsUpdate) {
      geometryRef.current.attributes.position.needsUpdate = true;
    }
    
    // Rotate the whole system slowly
    pointsRef.current.rotation.y += delta * 0.1;
    pointsRef.current.rotation.x += delta * 0.05;
  });

  const materialColor = useMemo(() => new THREE.Color(color), [color]);

  return (
    <points ref={pointsRef}>
      <bufferGeometry ref={geometryRef}>
        <bufferAttribute
          attach="attributes-position"
          count={NUM_PARTICLES}
          array={currentPositions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={particleSize}
        color={materialColor}
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

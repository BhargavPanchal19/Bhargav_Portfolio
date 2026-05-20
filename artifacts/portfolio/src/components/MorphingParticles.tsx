import { useRef, useMemo, useEffect, useState, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// ─── Math Shapes ─────────────────────────────────────────────────────────────

const NUM_PARTICLES = 30000;

type ShapeType = 'mobius' | 'toroidal' | 'spherical' | 'lissajous' | 'fractal';

const SHAPE_ORDER: ShapeType[] = ['mobius', 'toroidal', 'spherical', 'lissajous', 'fractal'];

// World scale of the morphing shapes (larger = bigger model on screen).
const SCALE = 1.50;

/** Worst-case radius after SCALE (spherical + lissajous + Lorenz attractor). */
const BOUNDING_RADIUS = 8.75;

function getShapePositions(shape: ShapeType): Float32Array {
  const positions = new Float32Array(NUM_PARTICLES * 3);
  let lx = 0.1, ly = 0, lz = 0;

  for (let i = 0; i < NUM_PARTICLES; i++) {
    let x = 0, y = 0, z = 0;
    const t = i / NUM_PARTICLES;

    if (shape === 'mobius') {
      const u = t * Math.PI * 4;
      const v = (Math.random() - 0.5) * 2;
      const R = 3;
      x = (R + v * Math.cos(u / 2)) * Math.cos(u);
      y = (R + v * Math.cos(u / 2)) * Math.sin(u);
      z = v * Math.sin(u / 2);
    } else if (shape === 'toroidal') {
      const u = Math.random() * Math.PI * 2;
      const v = Math.random() * Math.PI * 2;
      const R = 3;
      const r = 1 + 0.2 * Math.sin(8 * u) * Math.cos(4 * v);
      x = (R + r * Math.cos(v)) * Math.cos(u);
      y = (R + r * Math.cos(v)) * Math.sin(u);
      z = r * Math.sin(v);
    } else if (shape === 'spherical') {
      const theta = Math.acos(2 * Math.random() - 1);
      const phi = Math.random() * Math.PI * 2;
      const r = 3 + 1.5 * Math.sin(4 * phi) * Math.sin(5 * theta);
      x = r * Math.sin(theta) * Math.cos(phi);
      y = r * Math.sin(theta) * Math.sin(phi);
      z = r * Math.cos(theta);
    } else if (shape === 'lissajous') {
      const u = t * Math.PI * 200;
      const noiseX = (Math.random() - 0.5) * 0.2;
      const noiseY = (Math.random() - 0.5) * 0.2;
      const noiseZ = (Math.random() - 0.5) * 0.2;
      x = 4 * Math.sin(3 * u) + noiseX;
      y = 4 * Math.sin(2 * u + Math.PI / 4) + noiseY;
      z = 4 * Math.sin(5 * u) + noiseZ;
    } else if (shape === 'fractal') {
      // Lorenz attractor
      const dt = 0.005;
      const dx = 10 * (ly - lx) * dt;
      const dy = (lx * (28 - lz) - ly) * dt;
      const dz = (lx * ly - 8 / 3 * lz) * dt;
      lx += dx;
      ly += dy;
      lz += dz;
      x = lx * 0.2;
      y = ly * 0.2;
      z = (lz - 28) * 0.2;
    }

    // Scale down to prevent clipping
    positions[i * 3] = x * SCALE;
    positions[i * 3 + 1] = y * SCALE;
    positions[i * 3 + 2] = z * SCALE;
  }

  return positions;
}

// ─── Particle System Inner Component ─────────────────────────────────────────

function ParticleSystemInner({ isDark }: { isDark: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const geometryRef = useRef<THREE.BufferGeometry>(null);
  const shapeIndexRef = useRef(0);
  const timerRef = useRef(0);

  // Pre-compute all shape positions
  const targetPositions = useMemo(() => {
    const cache: Record<string, Float32Array> = {};
    SHAPE_ORDER.forEach(s => {
      cache[s] = getShapePositions(s);
    });
    return cache;
  }, []);

  const currentPositions = useMemo(
    () => new Float32Array(targetPositions['mobius']),
    [targetPositions]
  );

  const particleColor = useMemo(
    () => new THREE.Color(isDark ? '#e0e0e0' : '#1a1a1a'),
    [isDark]
  );

  useFrame((_state, delta) => {
    if (!geometryRef.current || !pointsRef.current) return;

    // Auto-cycle shapes every 4 seconds
    timerRef.current += delta;
    if (timerRef.current > 4) {
      timerRef.current = 0;
      shapeIndexRef.current = (shapeIndexRef.current + 1) % SHAPE_ORDER.length;
    }

    const currentShape = SHAPE_ORDER[shapeIndexRef.current];
    const target = targetPositions[currentShape];
    const positions = geometryRef.current.attributes.position.array as Float32Array;

    // Frame-rate independent lerp
    const lerpFactor = 1 - Math.exp(-0.8 * delta * 5);
    let needsUpdate = false;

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

    // Gentle rotation
    pointsRef.current.rotation.y += delta * 0.12;
    pointsRef.current.rotation.x += delta * 0.04;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry ref={geometryRef}>
        <bufferAttribute
          attach="attributes-position"
          count={NUM_PARTICLES}
          args={[currentPositions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.034}
        color={particleColor}
        transparent
        opacity={isDark ? 0.55 : 0.5}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/** Push camera back so the full cloud fits (narrow aspect ratios need more distance). */
function FitParticlesCamera({ margin = 1.04 }: { margin?: number }) {
  const { camera, size } = useThree();

  useEffect(() => {
    if (!(camera instanceof THREE.PerspectiveCamera)) return;
    const fovRad = (camera.fov * Math.PI) / 180;
    const tanHalfFov = Math.tan(fovRad / 2);
    const aspect = Math.max(size.width / size.height, 0.001);
    const r = BOUNDING_RADIUS * margin;
    const distV = r / tanHalfFov;
    const distH = r / (tanHalfFov * aspect);
    const dist = Math.max(distV, distH);
    camera.position.set(0, 0, dist);
    camera.near = Math.max(0.1, dist / 200);
    camera.far = dist * 20;
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height, margin]);

  return null;
}

// ─── Exported Component ──────────────────────────────────────────────────────

type MorphingParticlesProps = {
  className?: string;
};

export default function MorphingParticles({ className = '' }: MorphingParticlesProps) {
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains('dark')
  );

  useEffect(() => {
    const root = document.documentElement;
    const updateTheme = () => setIsDark(root.classList.contains('dark'));
    const observer = new MutationObserver(updateTheme);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    updateTheme();
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`relative w-full h-full ${className}`.trim()}>
      <Canvas
        camera={{ position: [0, 0, 12], fov: 50 }}
        style={{ width: '100%', height: '100%' }}
        gl={{ alpha: true }}
      >
        <FitParticlesCamera />
        {/* Transparent background so it blends with the section */}
        <ambientLight intensity={0.5} />
        <Suspense fallback={null}>
          <ParticleSystemInner isDark={isDark} />
        </Suspense>
        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.3}
        />
      </Canvas>
    </div>
  );
}

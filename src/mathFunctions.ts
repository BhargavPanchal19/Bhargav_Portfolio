import * as THREE from 'three';

export const NUM_PARTICLES = 50000;

export type ShapeType = 'mobius' | 'toroidal' | 'spherical' | 'lissajous' | 'fractal';

export function getShapePositions(shape: ShapeType): Float32Array {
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
      const dz = (lx * ly - 8/3 * lz) * dt;
      lx += dx;
      ly += dy;
      lz += dz;
      
      // Scale down and center
      x = lx * 0.2;
      y = ly * 0.2;
      z = (lz - 28) * 0.2;
    }
    
    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
  }
  
  return positions;
}

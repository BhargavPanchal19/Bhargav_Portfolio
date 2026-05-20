import { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stats } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { ParticleSystem } from './components/ParticleSystem';
import { ShapeType } from './mathFunctions';
import { Settings, Activity, Hexagon, Layers, Zap, Box } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [shape, setShape] = useState<ShapeType>('mobius');
  const [morphSpeed, setMorphSpeed] = useState(0.5);
  const [particleSize, setParticleSize] = useState(0.02);
  const [color, setColor] = useState('#00ffcc');
  const [bloomIntensity, setBloomIntensity] = useState(1.5);

  const shapes: { id: ShapeType; label: string; icon: any }[] = [
    { id: 'mobius', label: 'Möbius Strip', icon: Layers },
    { id: 'toroidal', label: 'Toroidal Vortex', icon: Box },
    { id: 'spherical', label: 'Spherical Harmonics', icon: Hexagon },
    { id: 'lissajous', label: 'Lissajous Curves', icon: Activity },
    { id: 'fractal', label: 'Fractal Branches', icon: Zap },
  ];

  return (
    <div className="w-full h-screen bg-black text-cyan-400 font-mono overflow-hidden relative">
      {/* 3D Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
          <color attach="background" args={['#050505']} />
          <ambientLight intensity={0.5} />
          <Suspense fallback={null}>
            <ParticleSystem 
              shape={shape} 
              morphSpeed={morphSpeed} 
              particleSize={particleSize} 
              color={color} 
            />
            <EffectComposer>
              <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={bloomIntensity} />
            </EffectComposer>
          </Suspense>
          <OrbitControls 
            enableDamping 
            dampingFactor={0.05} 
            autoRotate 
            autoRotateSpeed={0.5} 
          />
          <Stats className="!absolute !top-auto !bottom-4 !left-4 !right-auto" />
        </Canvas>
      </div>

      {/* HUD Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none p-6 flex flex-col justify-between">
        {/* Header */}
        <header className="flex justify-between items-start">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-l-2 border-cyan-500 pl-4"
          >
            <h1 className="text-2xl font-bold tracking-widest uppercase text-cyan-300">
              Nexus<span className="text-cyan-600">.</span>Core
            </h1>
            <p className="text-xs text-cyan-600 uppercase tracking-widest mt-1">
              Quantum Particle Simulator v3.14
            </p>
          </motion.div>
          
          <div className="flex items-center gap-2 text-xs text-cyan-500 bg-cyan-950/30 px-3 py-1 rounded-full border border-cyan-900/50 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            SYSTEM ONLINE
          </div>
        </header>

        {/* Controls Sidebar */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="self-end w-80 bg-black/40 backdrop-blur-md border border-cyan-900/50 rounded-xl p-5 pointer-events-auto"
        >
          <div className="flex items-center gap-2 mb-6 border-b border-cyan-900/50 pb-3">
            <Settings className="w-5 h-5 text-cyan-500" />
            <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
              Parameters
            </h2>
          </div>

          <div className="space-y-6">
            {/* Shape Selector */}
            <div className="space-y-2">
              <label className="text-xs text-cyan-600 uppercase tracking-wider">Topology</label>
              <div className="grid grid-cols-1 gap-2">
                {shapes.map((s) => {
                  const Icon = s.icon;
                  return (
                    <button
                      key={s.id}
                      onClick={() => setShape(s.id)}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-300 ${
                        shape === s.id 
                          ? 'bg-cyan-900/40 text-cyan-300 border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.2)]' 
                          : 'bg-transparent text-cyan-600 border border-transparent hover:border-cyan-900/50 hover:text-cyan-400'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sliders */}
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-cyan-600">
                  <span>Morph Speed</span>
                  <span>{morphSpeed.toFixed(2)}</span>
                </div>
                <input 
                  type="range" 
                  min="0.1" max="2" step="0.1" 
                  value={morphSpeed}
                  onChange={(e) => setMorphSpeed(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 h-1 bg-cyan-950 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs text-cyan-600">
                  <span>Particle Size</span>
                  <span>{particleSize.toFixed(3)}</span>
                </div>
                <input 
                  type="range" 
                  min="0.005" max="0.1" step="0.005" 
                  value={particleSize}
                  onChange={(e) => setParticleSize(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 h-1 bg-cyan-950 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs text-cyan-600">
                  <span>Bloom Intensity</span>
                  <span>{bloomIntensity.toFixed(1)}</span>
                </div>
                <input 
                  type="range" 
                  min="0" max="5" step="0.1" 
                  value={bloomIntensity}
                  onChange={(e) => setBloomIntensity(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 h-1 bg-cyan-950 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>

            {/* Color Picker */}
            <div className="space-y-2">
              <label className="text-xs text-cyan-600 uppercase tracking-wider">Energy Signature</label>
              <div className="flex gap-2">
                {['#00ffcc', '#ff00ff', '#0066ff', '#ffaa00', '#ffffff'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    className={`w-8 h-8 rounded-full transition-transform duration-200 ${
                      color === c ? 'scale-110 ring-2 ring-offset-2 ring-offset-black ring-cyan-500' : 'hover:scale-105'
                    }`}
                    style={{ backgroundColor: c, boxShadow: `0 0 10px ${c}80` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Decorative HUD Elements */}
      <div className="absolute bottom-0 right-0 w-64 h-64 pointer-events-none opacity-20" 
           style={{ background: 'radial-gradient(circle at bottom right, rgba(6,182,212,0.4), transparent 70%)' }} />
      <div className="absolute top-0 left-0 w-64 h-64 pointer-events-none opacity-20" 
           style={{ background: 'radial-gradient(circle at top left, rgba(6,182,212,0.4), transparent 70%)' }} />
           
      {/* Reticle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-10">
        <div className="w-32 h-32 border border-cyan-500 rounded-full flex items-center justify-center">
          <div className="w-1 h-1 bg-cyan-500 rounded-full" />
        </div>
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-cyan-500/50 -translate-y-1/2" />
        <div className="absolute top-0 left-1/2 w-[1px] h-full bg-cyan-500/50 -translate-x-1/2" />
      </div>
    </div>
  );
}

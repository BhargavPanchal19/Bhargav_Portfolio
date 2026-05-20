'use client';

import React from 'react';
import { motion } from 'motion/react';
import { 
  Activity, 
  Box, 
  Cpu, 
  Layers, 
  Play, 
  Settings, 
  Sun, 
  Search, 
  Maximize, 
  Zap 
} from 'lucide-react';
import TorusScene from '@/components/TorusScene';

const SidebarSection = ({ title, children, expanded = true }: { title: string, children: React.ReactNode, expanded?: boolean }) => (
  <div className="mb-8">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#00FF80] font-semibold">
        {title}
      </h3>
      <div className="w-1 h-1 bg-[#00FF80] rounded-full shadow-[0_0_4px_#00FF80]" />
    </div>
    <div className="space-y-4">
      {children}
    </div>
  </div>
);

const ParameterSlider = ({ label, value, progress }: { label: string, value: string, progress: number }) => (
  <div className="space-y-1">
    <div className="flex justify-between text-[10px] font-mono opacity-50 uppercase tracking-tighter">
      <span>{label}</span>
      <span>{value}</span>
    </div>
    <div className="h-1 bg-[#1a1a1a] relative overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="absolute left-0 top-0 h-full bg-[#00FF80]" 
      />
    </div>
  </div>
);

export default function EditorialPage() {
  return (
    <div className="w-full h-screen bg-black text-[#f0f0f0] font-sans flex flex-col overflow-hidden selection:bg-[#00FF80] selection:text-black">
      
      {/* Top Navigation Bar */}
      <header className="h-14 border-b border-[#1a1a1a] flex items-center justify-between px-6 bg-[#050505] z-50">
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 flex items-center justify-center">
              <div className="w-2 h-2 bg-[#00FF80] rounded-sm transform rotate-45 animate-pulse" />
            </div>
            <span className="font-bold tracking-tighter text-xl mt-[-2px]">OCTANE_CORE <span className="text-[#00FF80] font-light">v4.2</span></span>
          </div>
          <nav className="hidden lg:flex gap-8 text-[10px] uppercase tracking-[0.3em] font-medium opacity-40">
            <a href="#" className="hover:opacity-100 text-[#00FF80] transition-opacity">Viewport</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Materials</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Lighting</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Renderer</a>
          </nav>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex gap-4 text-[10px] font-mono text-[#00FF80] bg-[#111] px-3 py-1 border border-[#1a1a1a]">
            <span className="opacity-60">FPS: <span className="text-white">60.0</span></span>
            <span className="opacity-60 border-l border-[#1a1a1a] pl-4">SAMPLES: <span className="text-white">256/1024</span></span>
          </div>
          <Settings className="w-4 h-4 text-gray-500 cursor-pointer hover:text-white transition-colors" />
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        
        {/* Left Sidebar: Geometry & Materials */}
        <aside className="hidden xl:flex w-72 border-r border-[#1a1a1a] bg-[#050505] p-8 flex-col overflow-y-auto scrollbar-hide z-40">
          <SidebarSection title="Geometry // Torus_01">
            <ParameterSlider label="MAJOR_RAD" value="3.50u" progress={75} />
            <ParameterSlider label="MINOR_RAD" value="0.25u" progress={15} />
            <div className="flex gap-2 mt-4">
              <div className="flex-1 bg-[#1a1a1a] border border-white/5 py-3 text-center text-[9px] uppercase tracking-widest text-gray-400">
                256 Segments
              </div>
              <div className="flex-1 bg-[#1a1a1a] border border-white/5 py-3 text-center text-[9px] uppercase tracking-widest text-gray-400">
                128 Sides
              </div>
            </div>
          </SidebarSection>

          <SidebarSection title="Material Properties">
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'METALLIC', val: '1.000' },
                { label: 'ROUGHNESS', val: '0.020', accent: true },
                { label: 'CLEARCOAT', val: '1.000' },
                { label: 'SPECULAR', val: '1.000' }
              ].map((m) => (
                <div key={m.label} className={`border border-[#1a1a1a] bg-black/50 p-3 space-y-2 ${m.accent ? 'border-l-[#00FF80] border-l-2' : ''}`}>
                  <span className="block text-[8px] opacity-40 uppercase tracking-widest">{m.label}</span>
                  <span className="block font-mono text-xs">{m.val}</span>
                </div>
              ))}
            </div>
          </SidebarSection>

          <SidebarSection title="Environment">
            <div className="p-4 bg-black border border-[#1a1a1a] rounded-sm">
              <div className="flex items-center justify-between mb-2">
                <Sun className="w-3 h-3 text-[#00FF80]" />
                <span className="text-[9px] opacity-40 font-mono">HDR v.04</span>
              </div>
              <div className="text-[10px] font-mono">STUDIO_DARK_01</div>
            </div>
          </SidebarSection>
          
          <div className="mt-auto pt-8">
            <div className="bg-[#00FF80]/5 border border-[#00FF80]/20 p-4">
              <div className="text-[9px] text-[#00FF80] uppercase tracking-[0.2em] mb-1">Status</div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#00FF80] rounded-full animate-pulse" />
                <span className="text-[10px] font-mono uppercase">System Optimal</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Central Viewport */}
        <section className="flex-1 relative bg-black overflow-hidden flex items-center justify-center cursor-crosshair">
          
          {/* Viewport Grid Overlay */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
               style={{ 
                 backgroundImage: 'linear-gradient(#f0f0f0 1px, transparent 1px), linear-gradient(90deg, #f0f0f0 1px, transparent 1px)',
                 backgroundSize: '40px 40px' 
               }} 
          />
          
          {/* The 3D Scene */}
          <div className="absolute inset-0">
            <TorusScene />
          </div>

          {/* Viewport HUD Overlays */}
          
          {/* Top Left HUD: Current Albedo Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute top-10 left-10 z-30"
          >
            <div className="p-5 border-l-2 border-[#00FF80] bg-black/60 backdrop-blur-xl border border-white/5">
              <div className="text-[9px] opacity-40 uppercase tracking-[0.3em] mb-2 font-semibold">Active Color_Map</div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-5 bg-gradient-to-r from-black via-[#00FF80] to-white border border-white/20" />
                <div className="font-mono text-[10px] uppercase tracking-widest">#00FF80 <span className="opacity-30 mx-2">|</span> [K 4200]</div>
              </div>
            </div>
          </motion.div>

          {/* Bottom Right HUD: Design Identifier */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="absolute bottom-10 right-10 z-30 text-right pointer-events-none"
          >
            <div className="text-[44px] md:text-[56px] font-light tracking-tight text-white mb-1 leading-none">TORUS_PBR_01</div>
            <div className="text-[10px] tracking-[0.5em] text-[#00FF80] uppercase font-medium opacity-60">
              Studio Dark // High Intensity Volumetrics
            </div>
          </motion.div>

          {/* Viewport Corners Indicators */}
          <div className="absolute top-6 right-6 flex gap-3 text-white/40">
            <Maximize className="w-3 h-3 cursor-pointer hover:text-[#00FF80]" />
            <Layers className="w-3 h-3 cursor-pointer hover:text-[#00FF80]" />
          </div>

          {/* Volumetrics / Atmosphere Overlay */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(0,255,128,0.02)_0%,transparent_70%)]" />

        </section>

        {/* Right Sidebar: Scene Hierarchy & Stats */}
        <aside className="hidden lg:flex w-72 border-l border-[#1a1a1a] bg-[#050505] p-8 flex-col z-40">
          <SidebarSection title="Scene Hierarchy">
            <div className="space-y-1">
              {[
                { name: 'Camera.Main', active: true, icon: '◒' },
                { name: 'AreaLight.01', icon: '☀' },
                { name: 'FillLight.01', icon: '☀' },
                { name: 'RimLight.01', icon: '☀', accent: true },
                { name: 'Volumetrics', icon: '☁' }
              ].map((item) => (
                <div 
                  key={item.name}
                  className={`group p-2.5 text-[10px] tracking-wider transition-all cursor-pointer flex justify-between items-center ${
                    item.active ? 'bg-[#111] border-l-2 border-[#00FF80]' : 'hover:bg-[#111] border-l-2 border-transparent'
                  }`}
                >
                  <span className="opacity-80">{item.name}</span>
                  <span className={`text-base leading-none transition-colors ${item.accent ? 'text-[#00FF80]' : 'opacity-20 group-hover:opacity-100'}`}>
                    {item.icon}
                  </span>
                </div>
              ))}
            </div>
          </SidebarSection>

          <SidebarSection title="Render Profiler">
            <div className="space-y-4 font-mono text-[10px] bg-black/40 p-4 border border-[#1a1a1a]">
              <div className="flex justify-between border-b border-[#1a1a1a] pb-2">
                <span className="opacity-40">Memory Usage</span>
                <span className="text-[#00FF80]">2.44 GB</span>
              </div>
              <div className="flex justify-between border-b border-[#1a1a1a] pb-2">
                <span className="opacity-40">Polygons</span>
                <span>32,768</span>
              </div>
              <div className="flex justify-between border-b border-[#1a1a1a] pb-2">
                <span className="opacity-40">BVH Build</span>
                <span>0.12s</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-40">CUDA Device</span>
                <span className="truncate max-w-[100px] opacity-70">RTX_4090_TI</span>
              </div>
            </div>
          </SidebarSection>

          <div className="mt-8 space-y-4">
            <div className="h-px bg-gradient-to-r from-transparent via-[#1a1a1a] to-transparent" />
            <div className="flex items-center justify-between px-2">
              <span className="text-[9px] opacity-40 uppercase tracking-widest font-semibold">Real-Time Refresh</span>
              <div className="w-8 h-4 bg-[#111] border border-[#333] rounded-full relative p-0.5 cursor-pointer">
                <div className="w-2.5 h-2.5 bg-[#00FF80] rounded-full absolute right-0.5" />
              </div>
            </div>
          </div>
        </aside>

      </main>

      {/* Bottom Timeline Bar */}
      <footer className="h-24 border-t border-[#1a1a1a] bg-[#050505] flex items-center px-8 gap-10 overflow-hidden shrink-0 z-50">
        <div className="flex-none flex gap-3">
          <div className="w-12 h-12 border border-[#1a1a1a] flex items-center justify-center bg-black hover:bg-white transition-colors group cursor-pointer">
            <Play className="w-4 h-4 text-white fill-current group-hover:text-black" />
          </div>
          <div className="hidden md:flex flex-col justify-center gap-1">
            <span className="text-[10px] font-mono tracking-tighter">00:00:14:02</span>
            <div className="flex gap-1">
              <div className="w-1 h-1 bg-[#00FF80]" />
              <div className="w-1 h-1 bg-[#00FF80]" />
              <div className="w-1 h-1 bg-white/20" />
            </div>
          </div>
        </div>

        <div className="flex-1 max-w-4xl relative">
          <div className="flex justify-between text-[9px] mb-2 opacity-40 uppercase tracking-[0.3em] font-bold">
            <span className="flex items-center gap-2">
               <Zap className="w-3 h-3 text-[#00FF80]" />
               Timeline // Precision Loop 30.0s
            </span>
            <span className="text-[#00FF80]">Frame <span className="text-white">422</span> / 1800</span>
          </div>
          
          <div className="relative h-10 bg-[#0a0a0a] border border-[#1a1a1a] flex items-center group cursor-pointer">
            {/* Timeline Ticks */}
            <div className="absolute inset-0 flex justify-between items-end pb-2 px-2 opacity-10">
              {Array.from({ length: 48 }).map((_, i) => (
                <div key={i} className={`w-px bg-white ${i % 4 === 0 ? 'h-3' : 'h-1.5'}`} />
              ))}
            </div>
            
            {/* Playhead */}
            <motion.div 
              animate={{ left: ['0%', '100%'] }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute h-full w-0.5 bg-[#00FF80] shadow-[0_0_15px_rgba(0,255,128,0.8)] z-10" 
            />

            {/* Keyframes */}
            <div className="absolute left-[15%] w-2 h-2 rotate-45 border border-white bg-[#00FF80] shadow-[0_0_10px_#00FF80]" />
            <div className="absolute left-[45%] w-2 h-2 rotate-45 border border-white bg-white/40" />
            <div className="absolute left-[82%] w-2 h-2 rotate-45 border border-white bg-transparent" />
          </div>
        </div>

        <div className="hidden xl:flex w-56 flex-col items-end gap-1">
          <div className="text-xs font-mono tracking-tight text-white">ROT_Y: 144.00°</div>
          <div className="text-[10px] opacity-40 uppercase tracking-[0.2em] font-medium">Render Speed: 1.0 RPM</div>
        </div>
      </footer>

      {/* Global Texture Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] z-[100] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}

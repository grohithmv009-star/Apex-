import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Layers, Rotate3d, Maximize2, Zap, Palette, ShieldAlert } from 'lucide-react';
import { Template, ColorPreset } from '../types';

interface ThreeDExplodeProps {
  template: Template;
  colorPreset: ColorPreset;
  isLight?: boolean;
}

export default function ThreeDExplode({ template, colorPreset, isLight = false }: ThreeDExplodeProps) {
  const [explodeFactor, setExplodeFactor] = useState(60); // px distance between layers
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [selectedSection, setSelectedSection] = useState<string | null>(null);

  // Mouse rotation values
  const rotateXVal = useMotionValue(15);
  const rotateYVal = useMotionValue(-20);

  // Smooth springs for rotation
  const rotateX = useSpring(rotateXVal, { stiffness: 60, damping: 15 });
  const rotateY = useSpring(rotateYVal, { stiffness: 60, damping: 15 });

  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const dragStartPos = useRef({ x: 0, y: 0 });

  // Handle manual dragging to rotate the 3D stack
  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    dragStartPos.current = { x: e.clientX, y: e.clientY };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      const deltaX = e.clientX - dragStartPos.current.x;
      const deltaY = e.clientY - dragStartPos.current.y;

      // Update motion values with scaling
      rotateYVal.set(rotateYVal.get() + deltaX * 0.45);
      rotateXVal.set(Math.max(-45, Math.min(45, rotateXVal.get() - deltaY * 0.45)));

      dragStartPos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging.current = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  // Reset rotation
  const handleReset = () => {
    rotateXVal.set(15);
    rotateYVal.set(-20);
    setExplodeFactor(60);
  };

  return (
    <div className={`w-full flex flex-col xl:flex-row items-center gap-8 border rounded-2xl p-6 md:p-8 transition-colors duration-300 ${
      isLight ? 'bg-white border-slate-200 shadow-md' : 'bg-zinc-950/60 border-zinc-800/80'
    }`} id="threed-explode-module">
      
      {/* 3D Render Canvas Stage */}
      <div className="flex-1 w-full flex flex-col items-center">
        <div className="w-full flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Layers className="w-4 h-4" />
            </span>
            <div>
              <h4 className={`text-sm font-semibold transition-colors ${isLight ? 'text-slate-900' : 'text-white'}`}>3D Exploded Blueprint</h4>
              <p className={`text-[11px] font-mono transition-colors ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>DRAG TO ROTATE • SLIDE TO DISASSEMBLE</p>
            </div>
          </div>
          
          <button
            onClick={handleReset}
            className={`text-xs font-mono px-3 py-1.5 border rounded-lg transition-colors cursor-pointer ${
              isLight
                ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-250 shadow-sm'
                : 'bg-zinc-900 border border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-white'
            }`}
          >
            Reset Camera
          </button>
        </div>

        {/* 3D Container viewport */}
        <div 
          ref={containerRef}
          onMouseDown={handleMouseDown}
          className={`relative w-full h-[400px] flex items-center justify-center border rounded-xl overflow-hidden cursor-grab active:cursor-grabbing select-none shadow-inner group transition-colors ${
            isLight ? 'bg-slate-50 border-slate-200' : 'bg-zinc-950 border-zinc-900'
          }`}
          style={{ perspective: '1000px' }}
        >
          {/* Subtle Grid overlay background */}
          <div className={`absolute inset-0 [background-size:24px_24px] pointer-events-none transition-opacity ${
            isLight ? 'bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] opacity-30' : 'bg-[radial-gradient(#3f3f46_1px,transparent_1px)] opacity-10'
          }`} />

          {/* Glowing ambient ring in depth */}
          <div 
            className={`absolute w-72 h-72 rounded-full blur-[100px] pointer-events-none transition-all duration-700 ${
              isLight ? 'opacity-15' : 'opacity-25'
            }`}
            style={{
              background: `radial-gradient(circle, ${colorPreset.primary} 0%, transparent 70%)`
            }}
          />

          {/* Interactive instruction banner */}
          <div className={`absolute bottom-3 left-1/2 -translate-x-1/2 backdrop-blur-md border px-3 py-1 rounded-full text-[10px] font-mono pointer-events-none group-hover:opacity-10 transition-opacity ${
            isLight
              ? 'bg-white/80 border-slate-200 text-slate-500 shadow-sm'
              : 'bg-zinc-900/80 border border-zinc-800/50 text-zinc-400'
          }`}>
            🖲️ Drag to Rotate in 3D Space
          </div>

          {/* 3D Stack assembly */}
          <motion.div
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }}
            className="relative w-[280px] sm:w-[360px] h-2/3 flex flex-col justify-center items-center pointer-events-none"
          >
            {template.sections.map((section, idx) => {
              // Calculate layer offset
              // Center-indexed separation so the middle layer stays stationary
              const middleIndex = (template.sections.length - 1) / 2;
              const zOffset = (middleIndex - idx) * explodeFactor;
              
              const isSectionHovered = hoveredSection === section.id;
              const isSectionSelected = selectedSection === section.id;

              return (
                <motion.div
                  key={section.id}
                  style={{
                    transformStyle: 'preserve-3d',
                  }}
                  animate={{
                    z: zOffset,
                    y: (idx - middleIndex) * 2, // fine-tune vertical stacking
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 80,
                    damping: 15,
                  }}
                  className={`pointer-events-auto absolute w-full rounded-xl border p-4 transition-all duration-300 shadow-2xl cursor-pointer ${
                    isSectionSelected
                      ? isLight
                        ? 'border-indigo-500 ring-2 ring-indigo-500/20 bg-white shadow-xl'
                        : 'border-indigo-400 ring-2 ring-indigo-500/20 bg-zinc-900/90'
                      : isSectionHovered
                      ? isLight
                        ? 'border-slate-400 bg-white shadow-xl scale-[1.02]'
                        : 'border-zinc-500 bg-zinc-900/80 shadow-[0_20px_50px_rgba(0,0,0,0.5)] scale-[1.02]'
                      : isLight
                      ? 'border-slate-200 bg-white/95 shadow-md'
                      : 'border-zinc-800/80 bg-zinc-900/50 shadow-[0_10px_30px_rgba(0,0,0,0.3)]'
                  }`}
                  onMouseEnter={() => setHoveredSection(section.id)}
                  onMouseLeave={() => setHoveredSection(null)}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSection(section.id === selectedSection ? null : section.id);
                  }}
                >
                  {/* Floating inspect tag */}
                  <div className={`absolute -top-3.5 left-4 px-2 py-0.5 rounded border text-[9px] font-mono font-medium flex items-center space-x-1 transition-colors duration-300 ${
                    isLight
                      ? 'bg-white border-slate-200 text-slate-600'
                      : 'bg-zinc-950 border border-zinc-800 text-zinc-300'
                  }`}>
                    <span 
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: colorPreset.primary }}
                    />
                    <span>{section.name}</span>
                  </div>

                  {/* Tiny layout content representing the template design */}
                  <div className="flex flex-col h-full justify-between select-none">
                    <div className={`flex items-center justify-between border-b pb-1.5 mb-1.5 transition-colors duration-300 ${
                      isLight ? 'border-slate-100' : 'border-zinc-800'
                    }`}>
                      <h5 className={`text-[11px] font-bold tracking-tight uppercase font-sans truncate transition-colors duration-300 ${
                        isLight ? 'text-slate-800' : 'text-white'
                      }`}>
                        {section.previewContent.title}
                      </h5>
                      <span className={`text-[8px] font-mono transition-colors duration-300 ${
                        isLight ? 'text-slate-400' : 'text-zinc-500'
                      }`}>Z-index: {20 - idx * 2}</span>
                    </div>

                    <p className={`text-[10px] line-clamp-1 leading-tight mb-2 transition-colors duration-300 ${
                      isLight ? 'text-slate-500' : 'text-zinc-400'
                    }`}>
                      {section.previewContent.subtitle}
                    </p>

                    {/* Section specifics */}
                    {section.previewContent.features && (
                      <div className="flex flex-wrap gap-1.5 mb-1.5">
                        {section.previewContent.features.map((feat, fidx) => (
                          <span 
                            key={fidx} 
                            className={`text-[7px] font-mono border px-1 py-0.5 rounded transition-colors duration-300 ${
                              isLight ? 'bg-slate-100 border-slate-200 text-slate-600' : 'bg-zinc-950 border-zinc-800 text-zinc-400'
                            }`}
                          >
                            {feat}
                          </span>
                        ))}
                      </div>
                    )}

                    {section.previewContent.buttonText && (
                      <div className="flex justify-end pt-1">
                        <span 
                          className="text-[8px] font-bold font-sans px-2 py-1 rounded text-white shadow-md text-center max-w-[100px] truncate"
                          style={{
                            background: `linear-gradient(135deg, ${colorPreset.primary}, ${colorPreset.secondary})`
                          }}
                        >
                          {section.previewContent.buttonText}
                        </span>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Control Console */}
      <div className="w-full xl:w-80 flex flex-col justify-between">
        <div className="space-y-6">
          <div className={`border-b pb-4 transition-colors duration-300 ${
            isLight ? 'border-slate-200' : 'border-zinc-800/80'
          }`}>
            <h4 className={`text-md font-semibold font-sans flex items-center gap-1.5 transition-colors duration-300 ${
              isLight ? 'text-slate-900' : 'text-white'
            }`}>
              <Palette className="w-4 h-4 text-indigo-500" />
              <span>Blueprint Parameters</span>
            </h4>
            <p className={`text-xs mt-1 transition-colors duration-300 ${
              isLight ? 'text-slate-500' : 'text-zinc-400'
            }`}>
              Select any block in the visual stack to inspect modular component parameters and custom configuration files.
            </p>
          </div>

          {/* Explosion factor slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className={isLight ? 'text-slate-500' : 'text-zinc-400'}>Separation Index</span>
              <span className={`font-bold transition-colors ${isLight ? 'text-slate-800' : 'text-white'}`}>{explodeFactor}px</span>
            </div>
            <input
              type="range"
              min="20"
              max="110"
              value={explodeFactor}
              onChange={(e) => setExplodeFactor(Number(e.target.value))}
              className={`w-full h-1.5 rounded-lg appearance-none cursor-pointer accent-indigo-500 transition-colors ${
                isLight ? 'bg-slate-200' : 'bg-zinc-800'
              }`}
              aria-label="Separation Index"
            />
          </div>

          {/* Custom Inspector feedback */}
          <div className={`border rounded-xl p-4 min-h-[160px] flex flex-col justify-between transition-colors duration-300 ${
            isLight ? 'bg-slate-50 border-slate-200' : 'bg-zinc-900/50 border border-zinc-800'
          }`}>
            {selectedSection ? (
              (() => {
                const sec = template.sections.find(s => s.id === selectedSection);
                if (!sec) return null;
                return (
                  <div className="space-y-3 animate-fade-in">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase text-indigo-500 font-sans">{sec.name}</span>
                      <span className={`text-[9px] font-mono border px-1.5 py-0.5 rounded transition-colors ${
                        isLight ? 'bg-slate-200 border-slate-300 text-slate-700' : 'bg-zinc-800 border-zinc-700 text-zinc-300'
                      }`}>
                        .{sec.id}-node
                      </span>
                    </div>
                    <p className={`text-xs leading-relaxed font-sans transition-colors ${
                      isLight ? 'text-slate-600' : 'text-zinc-300'
                    }`}>{sec.description}</p>
                    <div className={`border-t pt-2.5 space-y-1.5 transition-colors ${
                      isLight ? 'border-slate-200' : 'border-zinc-800'
                    }`}>
                      <div className="flex items-center text-[10px] font-mono">
                        <span className={isLight ? 'w-24 text-slate-500' : 'w-24 text-zinc-500'}>Component Class:</span>
                        <span className={isLight ? 'text-slate-800 font-bold' : 'text-white'}>Apex{sec.name.replace(/\s+/g, '')}</span>
                      </div>
                      <div className="flex items-center text-[10px] font-mono">
                        <span className={isLight ? 'w-24 text-slate-500' : 'w-24 text-zinc-500'}>Responsiveness:</span>
                        <span className="text-green-500 font-bold">Fluid (Flex/Grid)</span>
                      </div>
                      <div className="flex items-center text-[10px] font-mono">
                        <span className={isLight ? 'w-24 text-slate-500' : 'w-24 text-zinc-500'}>File Reference:</span>
                        <span className="text-amber-600 font-bold">/components/sections/{sec.id}.tsx</span>
                      </div>
                    </div>
                  </div>
                );
              })()
            ) : hoveredSection ? (
              (() => {
                const sec = template.sections.find(s => s.id === hoveredSection);
                if (!sec) return null;
                return (
                  <div className="space-y-2">
                    <span className={`text-[11px] font-bold font-mono ${isLight ? 'text-slate-400' : 'text-zinc-500'}`}>HOVER INSPECTING:</span>
                    <h5 className={`text-sm font-semibold transition-colors ${isLight ? 'text-slate-900' : 'text-white'}`}>{sec.name}</h5>
                    <p className={`text-xs leading-snug transition-colors ${isLight ? 'text-slate-600' : 'text-zinc-400'}`}>{sec.description}</p>
                    <p className={`text-[10px] font-mono pt-2 italic ${isLight ? 'text-slate-400' : 'text-zinc-500'}`}>Click to freeze/select parameter node</p>
                  </div>
                );
              })()
            ) : (
              <div className="flex flex-col items-center justify-center text-center h-full py-6 space-y-2">
                <Rotate3d className={`w-8 h-8 animate-pulse ${isLight ? 'text-slate-400' : 'text-zinc-600'}`} />
                <span className={`text-xs font-sans ${isLight ? 'text-slate-500' : 'text-zinc-500'}`}>
                  Click on any block slice or hover over layers to inspect file exports, classes, and layout rules.
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

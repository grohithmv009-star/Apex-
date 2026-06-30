import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Layout, Zap, ArrowRight, Eye, Layers } from 'lucide-react';
import { Template } from '../types';

interface ThreeDCarouselProps {
  templates: Template[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  onQuickView: (template: Template) => void;
  isLight?: boolean;
}

export default function ThreeDCarousel({
  templates,
  selectedIndex,
  onSelect,
  onQuickView,
  isLight = false,
}: ThreeDCarouselProps) {
  const [dragStart, setDragStart] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  // Auto play logic
  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      onSelect((selectedIndex + 1) % templates.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [selectedIndex, isAutoPlay, templates.length, onSelect]);

  const handlePrev = () => {
    setIsAutoPlay(false);
    onSelect((selectedIndex - 1 + templates.length) % templates.length);
  };

  const handleNext = () => {
    setIsAutoPlay(false);
    onSelect((selectedIndex + 1) % templates.length);
  };

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  return (
    <div className="relative w-full py-12 flex flex-col items-center justify-center overflow-hidden" id="carousel-section">
      {/* 3D Stage Container */}
      <div 
        className="relative w-full max-w-5xl h-[460px] flex items-center justify-center"
        style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
      >
        {/* Navigation Arrow Left */}
        <button
          id="prev-carousel-btn"
          onClick={handlePrev}
          className={`absolute left-4 md:left-12 z-40 p-3 rounded-full border backdrop-blur-md shadow-xl transition-all hover:scale-110 active:scale-95 group cursor-pointer ${
            isLight
              ? 'bg-white/90 hover:bg-slate-100 text-slate-800 border-slate-200'
              : 'bg-zinc-900/80 hover:bg-zinc-800 text-white border-zinc-700/50'
          }`}
          aria-label="Previous Template"
        >
          <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform" />
        </button>

        {/* Carousel Items */}
        <div className="relative w-full h-full flex items-center justify-center">
          {templates.map((template, idx) => {
            // Calculate relative offset in 3D space
            let offset = idx - selectedIndex;
            
            // Handle wrap-around for smooth seamless loop offsets
            const total = templates.length;
            if (offset < -total / 2) offset += total;
            if (offset > total / 2) offset -= total;

            const isActive = offset === 0;
            const isVisible = Math.abs(offset) <= 2; // Only render immediate neighbors to save resources

            if (!isVisible) return null;

            // Compute 3D values based on offset
            const rotateY = offset * -35;
            const translateZ = Math.abs(offset) * -180;
            const translateX = offset * 280;
            const scale = isActive ? 1 : 0.85;
            const opacity = isActive ? 1 : 0.45;
            const zIndex = 30 - Math.abs(offset) * 10;

            const primaryPreset = template.colorPresets[0];

            return (
              <motion.div
                key={template.id}
                id={`carousel-item-${template.id}`}
                className="absolute w-[320px] sm:w-[400px] h-[380px] rounded-2xl cursor-pointer select-none"
                style={{
                  transformStyle: 'preserve-3d',
                }}
                animate={{
                  x: translateX,
                  scale: scale,
                  rotateY: rotateY,
                  z: translateZ,
                  opacity: opacity,
                  zIndex: zIndex,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 120,
                  damping: 18,
                }}
                onClick={() => {
                  setIsAutoPlay(false);
                  if (!isActive) {
                    onSelect(idx);
                  }
                }}
              >
                {/* 3D Glass Card Outer Structure */}
                <div 
                  className={`relative w-full h-full rounded-2xl overflow-hidden p-6 border transition-all duration-500 flex flex-col justify-between ${
                    isActive 
                      ? isLight
                        ? 'bg-white border-slate-300 shadow-[0_10px_35px_-12px_rgba(99,102,241,0.25)]'
                        : 'bg-zinc-900/90 border-zinc-700/50 shadow-[0_0_50px_-12px_rgba(99,102,241,0.35)]' 
                      : isLight
                        ? 'bg-white/75 border-slate-200/80 shadow-md'
                        : 'bg-zinc-950/60 border-zinc-800/80 shadow-2xl'
                  }`}
                  style={{
                    transform: 'translateZ(20px)', // give cards depth
                  }}
                >
                  {/* Decorative glowing gradient sphere behind card contents */}
                  <div 
                    className={`absolute -top-12 -right-12 w-32 h-32 rounded-full blur-3xl transition-all duration-500 ${
                      isLight ? 'opacity-15' : 'opacity-30'
                    }`}
                    style={{
                      background: `radial-gradient(circle, ${primaryPreset.primary} 0%, transparent 70%)`
                    }}
                  />

                  {/* Card Header Info */}
                  <div className="z-10 flex items-start justify-between">
                    <div>
                      <span className={`text-xs font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full border transition-colors ${
                        isLight
                          ? 'bg-slate-100 text-slate-600 border-slate-200'
                          : 'bg-zinc-800 text-zinc-300 border-zinc-700/50'
                      }`}>
                        {template.category}
                      </span>
                      <h3 className={`text-2xl font-semibold tracking-tight mt-3 font-sans transition-colors ${
                        isLight ? 'text-slate-900' : 'text-white'
                      }`}>
                        {template.name}
                      </h3>
                    </div>
                    <div className={`flex items-center space-x-1.5 border px-2 py-1 rounded-lg transition-colors ${
                      isLight ? 'bg-slate-100/80 border-slate-200' : 'bg-zinc-900/80 border-zinc-800'
                    }`}>
                      <span className="text-xs font-semibold text-amber-400">★</span>
                      <span className={`text-xs font-mono font-medium transition-colors ${
                        isLight ? 'text-slate-700' : 'text-zinc-200'
                      }`}>{template.rating}</span>
                    </div>
                  </div>

                  {/* 3D Embedded Mini Layout Preview */}
                  <div className={`z-10 relative my-2 w-full h-32 rounded-lg border p-3 overflow-hidden flex flex-col justify-between transition-colors ${
                    isLight 
                      ? 'bg-slate-50 border-slate-200/80' 
                      : 'bg-zinc-950/80 border-zinc-800/80'
                  }`}>
                    <div className={`flex items-center justify-between border-b pb-1.5 transition-colors ${
                      isLight ? 'border-slate-200' : 'border-zinc-900'
                    }`}>
                      <div className="flex space-x-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500/80" />
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/80" />
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500/80" />
                      </div>
                      <div className={`text-[9px] font-mono truncate max-w-[120px] ${
                        isLight ? 'text-slate-400' : 'text-zinc-500'
                      }`}>
                        {template.id}.apex.io
                      </div>
                    </div>
                    
                    {/* Simulated page content skeleton depending on preset primary colors */}
                    <div className="space-y-1.5 py-1">
                      <div className={`h-2 w-2/3 rounded transition-colors ${isLight ? 'bg-slate-200' : 'bg-zinc-800'}`} />
                      <div className={`h-1.5 w-full rounded transition-colors ${isLight ? 'bg-slate-200/60' : 'bg-zinc-800/60'}`} />
                      <div className={`h-1.5 w-4/5 rounded transition-colors ${isLight ? 'bg-slate-200/40' : 'bg-zinc-800/40'}`} />
                      <div className="pt-2 flex items-center space-x-1">
                        <div 
                          className="h-3 w-8 rounded-sm animate-pulse"
                          style={{ backgroundColor: primaryPreset.primary }}
                        />
                        <div className={`h-1 w-6 rounded transition-colors ${isLight ? 'bg-slate-200' : 'bg-zinc-800'}`} />
                      </div>
                    </div>
                  </div>

                  {/* Card Actions Footer */}
                  <div className={`z-10 flex items-center justify-between mt-2 pt-2 border-t transition-colors ${
                    isLight ? 'border-slate-100' : 'border-zinc-800/50'
                  }`}>
                    <div className="flex flex-col">
                      <span className={`text-[10px] font-mono uppercase tracking-wider transition-colors ${
                        isLight ? 'text-slate-400' : 'text-zinc-400'
                      }`}>Starting At</span>
                      <span className={`text-2xl font-bold font-mono transition-colors ${
                        isLight ? 'text-slate-900' : 'text-white'
                      }`}>${template.price}</span>
                    </div>
                    
                    {isActive ? (
                      <div className="flex space-x-2">
                        <button
                          id={`quick-view-btn-${template.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onQuickView(template);
                          }}
                          className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all hover:scale-105 active:scale-95 cursor-pointer ${
                            isLight
                              ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-250 shadow-sm'
                              : 'bg-zinc-800 hover:bg-zinc-700 text-white border-zinc-700/50'
                          }`}
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Showroom</span>
                        </button>
                        <button
                          id={`cta-interactive-btn-${template.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onQuickView(template); // triggers full view details
                          }}
                          className={`flex items-center justify-center p-2 rounded-xl border transition-all active:scale-95 cursor-pointer ${
                            isLight
                              ? 'bg-slate-900 text-white hover:bg-slate-800 border-slate-950 shadow-sm'
                              : 'bg-white text-zinc-950 hover:bg-indigo-50 hover:scale-105'
                          }`}
                        >
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <span className={`text-xs font-medium transition-colors ${
                        isLight ? 'text-slate-400 group-hover:text-slate-600' : 'text-zinc-500 group-hover:text-zinc-400'
                      }`}>
                        Click to Focus
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Navigation Arrow Right */}
        <button
          id="next-carousel-btn"
          onClick={handleNext}
          className={`absolute right-4 md:right-12 z-40 p-3 rounded-full border backdrop-blur-md shadow-xl transition-all hover:scale-110 active:scale-95 group cursor-pointer ${
            isLight
              ? 'bg-white/90 hover:bg-slate-100 text-slate-800 border-slate-200'
              : 'bg-zinc-900/80 hover:bg-zinc-800 text-white border-zinc-700/50'
          }`}
          aria-label="Next Template"
        >
          <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* Slide Navigation Indicator Pips */}
      <div className="flex items-center justify-center space-x-2.5 mt-2 z-10">
        {templates.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setIsAutoPlay(false);
              onSelect(idx);
            }}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              idx === selectedIndex 
                ? 'w-8 bg-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.5)]' 
                : isLight
                  ? 'w-2.5 bg-slate-300 hover:bg-slate-400'
                  : 'w-2.5 bg-zinc-700 hover:bg-zinc-500'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

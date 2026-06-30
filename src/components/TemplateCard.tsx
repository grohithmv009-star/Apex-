import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Eye, Layers, ShoppingCart, Zap, Star } from 'lucide-react';
import { Template } from '../types';

interface TemplateCardProps {
  key?: string;
  template: Template;
  onQuickView: () => void;
  onExplodeView: () => void;
  onCheckout: () => void;
  isLight?: boolean;
}

export default function TemplateCard({
  template,
  onQuickView,
  onExplodeView,
  onCheckout,
  isLight = false,
}: TemplateCardProps) {
  // 3D tilt and scale states
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsHovered(true);
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Relative coordinates (-0.5 to 0.5)
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;

    // Set rotational tilt values (max 10 degrees)
    setTilt({
      x: mouseX * 12,
      y: -mouseY * 12,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  const primaryPreset = template.colorPresets[0];

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[410px] rounded-2xl group cursor-pointer"
      style={{ perspective: '1000px' }}
      id={`catalog-card-${template.id}`}
    >
      <motion.div
        animate={{
          rotateY: tilt.x,
          rotateX: tilt.y,
          scale: isHovered ? 1.025 : 1,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        style={{ transformStyle: 'preserve-3d' }}
        className={`w-full h-full border p-5 rounded-2xl flex flex-col justify-between overflow-hidden transition-all duration-300 ${
          isLight
            ? 'bg-white border-slate-200 hover:border-slate-350 shadow-md hover:shadow-xl text-slate-800'
            : 'bg-zinc-900/60 border-zinc-800/80 hover:border-zinc-700/80 shadow-xl hover:shadow-2xl text-zinc-100'
        }`}
      >
        {/* Subtle decorative color bloom on tilt */}
        <div 
          className={`absolute -top-10 -right-10 w-28 h-28 rounded-full blur-[40px] pointer-events-none transition-all ${
            isLight ? 'opacity-10' : 'opacity-20 group-hover:opacity-30'
          }`}
          style={{
            background: `radial-gradient(circle, ${primaryPreset.primary} 0%, transparent 70%)`
          }}
        />

        {/* Card Header Tag & Rating */}
        <div className="z-10 flex items-center justify-between" style={{ transform: 'translateZ(10px)' }}>
          <span className={`text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full border transition-colors ${
            isLight
              ? 'bg-slate-100 text-slate-600 border-slate-200'
              : 'bg-zinc-800 text-zinc-300 border-zinc-700/50'
          }`}>
            {template.category}
          </span>
          <div className="flex items-center space-x-1">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className={`text-xs font-mono font-bold transition-colors ${
              isLight ? 'text-slate-700' : 'text-zinc-200'
            }`}>{template.rating}</span>
          </div>
        </div>

        {/* Visual Skeleton preview block representing 3D page structure */}
        <div 
          className={`relative w-full h-40 border rounded-xl my-4 overflow-hidden p-3 flex flex-col justify-between transition-colors ${
            isLight ? 'bg-slate-50 border-slate-200' : 'bg-zinc-950 border-zinc-850'
          }`}
          style={{ transform: 'translateZ(20px)' }}
        >
          {/* Simulated header */}
          <div className={`flex justify-between items-center border-b pb-1.5 text-[8px] font-bold font-mono transition-colors ${
            isLight ? 'border-slate-200 text-slate-500' : 'border-zinc-900 text-zinc-400'
          }`}>
            <span>{template.name.toUpperCase()}</span>
            <span className="flex space-x-1.5">
              <span>EXPLODE</span>
              <span>SANDBOX</span>
            </span>
          </div>

          {/* Skeleton page highlights */}
          <div className="space-y-1.5 py-1 text-left flex-1 flex flex-col justify-center">
            <div className={`h-2 w-3/4 rounded transition-colors ${isLight ? 'bg-slate-200' : 'bg-zinc-800'}`} />
            <div className={`h-1.5 w-full rounded transition-colors ${isLight ? 'bg-slate-200/60' : 'bg-zinc-800/50'}`} />
            <div className={`h-1.5 w-5/6 rounded transition-colors ${isLight ? 'bg-slate-200/40' : 'bg-zinc-800/30'}`} />
          </div>

          {/* Actions overlays visible on card hover */}
          <div className={`absolute inset-0 flex flex-col justify-center items-center gap-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
            isLight ? 'bg-slate-50/95' : 'bg-zinc-950/90'
          }`}>
            <button
              id={`card-quick-btn-${template.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onQuickView();
              }}
              className={`w-40 py-2 border text-xs font-semibold rounded-lg flex items-center justify-center space-x-1.5 transition-transform hover:scale-105 active:scale-95 cursor-pointer ${
                isLight
                  ? 'bg-slate-900 hover:bg-slate-800 border-slate-950 text-white shadow'
                  : 'bg-zinc-900 hover:bg-zinc-800 border-zinc-800 text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Full Showroom</span>
            </button>
            <button
              id={`card-explode-btn-${template.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onExplodeView();
              }}
              className="w-40 py-2 bg-indigo-600/10 hover:bg-indigo-600/20 border border-indigo-500/20 text-indigo-400 text-xs font-semibold rounded-lg flex items-center justify-center space-x-1.5 transition-transform hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>3D Explode View</span>
            </button>
          </div>
        </div>

        {/* Title & Info */}
        <div className="text-left mt-1" style={{ transform: 'translateZ(10px)' }}>
          <h4 className={`text-lg font-bold font-sans truncate transition-colors ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}>{template.name}</h4>
          <p className={`text-xs font-sans mt-1 line-clamp-2 leading-relaxed transition-colors ${
            isLight ? 'text-slate-600' : 'text-zinc-400'
          }`}>
            {template.description}
          </p>
        </div>

        {/* Price & Primary CTA */}
        <div className={`flex items-center justify-between border-t pt-3 mt-3 z-10 transition-colors ${
          isLight ? 'border-slate-200' : 'border-zinc-850'
        }`} style={{ transform: 'translateZ(15px)' }}>
          <div className="text-left">
            <span className="text-[9px] font-mono text-zinc-500 uppercase">License Fee</span>
            <p className={`text-xl font-black font-mono leading-none transition-colors ${
              isLight ? 'text-slate-900' : 'text-white'
            }`}>${template.price}</p>
          </div>
          <button
            id={`card-purchase-btn-${template.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onCheckout();
            }}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all active:scale-95 flex items-center space-x-1 border cursor-pointer ${
              isLight
                ? 'bg-slate-900 text-white hover:bg-slate-800 border-slate-950 shadow-md'
                : 'bg-white text-zinc-950 hover:bg-indigo-50 hover:scale-105 shadow-md border-transparent'
            }`}
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>Licence</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}

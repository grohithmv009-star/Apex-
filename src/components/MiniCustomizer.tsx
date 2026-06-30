import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, Download, Copy, Check, Sparkles, Smartphone, Monitor, Tablet, CheckCircle, RefreshCw } from 'lucide-react';
import { Template, ColorPreset, CustomizerState } from '../types';

interface MiniCustomizerProps {
  template: Template;
  selectedPreset: ColorPreset;
  onPresetChange: (preset: ColorPreset) => void;
  isLight?: boolean;
}

export default function MiniCustomizer({
  template,
  selectedPreset,
  onPresetChange,
  isLight = false,
}: MiniCustomizerProps) {
  // State for customization options
  const [borderRadius, setBorderRadius] = useState<'none' | 'sm' | 'md' | 'lg' | 'full'>('md');
  const [themeMode, setThemeMode] = useState<'dark' | 'light' | 'glass'>('dark');
  const [typography, setTypography] = useState<'sans' | 'serif' | 'mono'>('sans');
  const [headerLayout, setHeaderLayout] = useState<'left' | 'centered'>('left');
  
  // Device viewport size state
  const [deviceSize, setDeviceSize] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  
  // Export modal state
  const [showExportModal, setShowExportModal] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  // Mouse tilt variables for 3D device preview
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // range -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // range -0.5 to 0.5
    setTilt({ x: x * 12, y: -y * 12 }); // limit angle
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  // Helper classes mapping
  const radiusMap = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-lg',
    lg: 'rounded-2xl',
    full: 'rounded-full',
  };

  const fontMap = {
    sans: 'font-sans',
    serif: 'font-serif font-semibold',
    mono: 'font-mono text-xs tracking-tight',
  };

  const themeBgMap = {
    dark: 'bg-zinc-950 text-white border-zinc-850',
    light: 'bg-white text-zinc-900 border-zinc-200',
    glass: 'bg-zinc-900/60 backdrop-blur-md text-white border-zinc-700/40',
  };

  // Generate dynamic HTML/CSS template code based on custom options
  const generateExportCode = () => {
    const radiusCss = borderRadius === 'none' ? '0px' : borderRadius === 'sm' ? '4px' : borderRadius === 'md' ? '8px' : borderRadius === 'lg' ? '16px' : '9999px';
    const fontCss = typography === 'sans' ? 'Inter, sans-serif' : typography === 'serif' ? 'Playfair Display, serif' : 'Fira Code, monospace';
    
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Apex Live Export - ${template.name}</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        :root {
            --primary: ${selectedPreset.primary};
            --secondary: ${selectedPreset.secondary};
            --font-family: ${fontCss};
            --radius: ${radiusCss};
        }
        body {
            font-family: var(--font-family);
            background-color: ${themeMode === 'light' ? '#fcfcfc' : '#05070a'};
            color: ${themeMode === 'light' ? '#18181b' : '#f4f4f5'};
        }
    </style>
</head>
<body class="min-h-screen flex flex-col justify-between">

    <!-- NAVIGATION BAR -->
    <nav class="border-b ${themeMode === 'light' ? 'border-zinc-200' : 'border-zinc-800'} py-4 px-6 md:px-12 sticky top-0 backdrop-blur-md bg-opacity-80 z-50">
        <div class="max-w-6xl mx-auto flex items-center justify-between">
            <div class="flex items-center space-x-3">
                <span class="font-black text-xl tracking-wider">${template.name.toUpperCase()}</span>
            </div>
            <div class="hidden md:flex space-x-8 text-sm font-medium">
                <a href="#" class="hover:opacity-75">Features</a>
                <a href="#" class="hover:opacity-75">Pricing</a>
                <a href="#" class="hover:opacity-75">Documentation</a>
            </div>
            <button class="text-xs px-4 py-2 font-bold text-white transition-transform hover:scale-105 active:scale-95" 
                    style="background: linear-gradient(135deg, var(--primary), var(--secondary)); border-radius: var(--radius)">
                Get Started
            </button>
        </div>
    </nav>

    <!-- HERO CHAMBER -->
    <main class="flex-1 max-w-4xl mx-auto text-center py-24 px-6 flex flex-col items-center justify-center">
        <span class="text-xs font-mono tracking-widest uppercase px-3 py-1 rounded-full mb-6"
              style="background-color: var(--primary)15; color: var(--primary); border: 1px solid var(--primary)30">
            SECURE EXPORT
        </span>
        <h1 class="text-5xl md:text-6xl font-black tracking-tight mb-6 leading-tight">
            ${template.sections[1].previewContent.title}
        </h1>
        <p class="text-lg opacity-75 max-w-2xl mb-10 leading-relaxed">
            ${template.sections[1].previewContent.subtitle}
        </p>
        <div class="flex flex-col sm:flex-row gap-4">
            <button class="px-8 py-4 text-sm font-bold text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
                    style="background: linear-gradient(135deg, var(--primary), var(--secondary)); border-radius: var(--radius)">
                ${template.sections[1].previewContent.buttonText || 'Join Blueprint'}
            </button>
            <button class="px-8 py-4 text-sm font-bold border hover:bg-opacity-10 transition-transform hover:scale-105 active:scale-95"
                    style="border-color: ${themeMode === 'light' ? '#d4d4d8' : '#3f3f46'}; border-radius: var(--radius)">
                Demo Blueprint
            </button>
        </div>
    </main>

    <!-- CORE FEATURE SHOWCASE -->
    <section class="max-w-5xl mx-auto py-16 px-6 border-t ${themeMode === 'light' ? 'border-zinc-200' : 'border-zinc-800'}">
        <h2 class="text-2xl font-bold mb-10 text-center uppercase tracking-widest">${template.sections[2].previewContent.title}</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            ${template.sections[2].previewContent.features?.map(feat => `
            <div class="p-6 border flex flex-col justify-between" 
                 style="border-color: ${themeMode === 'light' ? '#e4e4e7' : '#27272a'}; border-radius: var(--radius); background-color: ${themeMode === 'light' ? '#ffffff' : '#0a0d14'}">
                <div class="w-8 h-8 rounded mb-4 flex items-center justify-center text-white" 
                     style="background: var(--primary)">
                    ✓
                </div>
                <h4 class="font-bold text-md mb-2">${feat}</h4>
                <p class="text-xs opacity-60">High-performance production components engineered for seamless visual fluidity.</p>
            </div>
            `).join('') || ''}
        </div>
    </section>

    <!-- FOOTER -->
    <footer class="border-t ${themeMode === 'light' ? 'border-zinc-200' : 'border-zinc-800'} py-8 px-6 text-center text-xs opacity-50">
        <p>${template.sections[4].previewContent.subtitle}</p>
    </footer>

</body>
</html>`;
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generateExportCode());
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const downloadFile = () => {
    const element = document.createElement("a");
    const file = new Blob([generateExportCode()], { type: 'text/html' });
    element.href = URL.createObjectURL(file);
    element.download = `${template.id}-custom-apex.html`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="w-full flex flex-col lg:flex-row items-stretch gap-8 mt-4" id="sandbox-customizer">
      
      {/* 1. Control Parameters Panel */}
      <div className={`w-full lg:w-[350px] border rounded-2xl p-6 flex flex-col justify-between transition-colors duration-300 ${
        isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-zinc-900/60 border-zinc-800/85'
      }`}>
        <div className="space-y-6">
          <div className={`border-b pb-4 transition-colors ${isLight ? 'border-slate-200' : 'border-zinc-800/80'}`}>
            <div className="flex items-center space-x-2">
              <span className="p-1 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <Settings className="w-4 h-4" />
              </span>
              <h4 className={`text-sm font-semibold transition-colors ${isLight ? 'text-slate-900' : 'text-white'}`}>Interactive Sandbox</h4>
            </div>
            <p className={`text-xs mt-1 transition-colors ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>
              Customize the style structure of **{template.name}** and watch it update live.
            </p>
          </div>

          {/* Preset Color Selection */}
          <div className="space-y-2">
            <span className={`text-xs font-mono transition-colors ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>Color Palette</span>
            <div className="grid grid-cols-3 gap-2">
              {template.colorPresets.map((preset) => (
                <button
                  key={preset.name}
                  id={`preset-color-picker-${preset.name.replace(/\s+/g, '-').toLowerCase()}`}
                  onClick={() => onPresetChange(preset)}
                  className={`relative p-2.5 rounded-xl border flex flex-col items-center justify-between transition-all cursor-pointer ${
                    selectedPreset.name === preset.name
                      ? 'border-indigo-500 bg-indigo-500/5 ring-1 ring-indigo-500/30'
                      : isLight
                        ? 'border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-slate-100/50'
                        : 'border-zinc-800 bg-zinc-950/40 hover:border-zinc-700 hover:bg-zinc-900/30'
                  }`}
                >
                  <div className="flex items-center space-x-1 mb-1.5">
                    <span className="w-3 h-3 rounded-full border border-black/20" style={{ backgroundColor: preset.primary }} />
                    <span className="w-3 h-3 rounded-full border border-black/20" style={{ backgroundColor: preset.secondary }} />
                  </div>
                  <span className={`text-[9px] font-mono font-medium truncate w-full text-center transition-colors ${
                    isLight ? 'text-slate-600' : 'text-zinc-300'
                  }`}>
                    {preset.name.split(' ')[0]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Theme Mode Toggle */}
          <div className="space-y-2">
            <span className={`text-xs font-mono transition-colors ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>Theme Atmosphere</span>
            <div className={`grid grid-cols-3 gap-1.5 border p-1 rounded-xl transition-colors ${
              isLight ? 'bg-slate-50 border-slate-200' : 'bg-zinc-950 border-zinc-800'
            }`}>
              {(['dark', 'light', 'glass'] as const).map((mode) => (
                <button
                  key={mode}
                  id={`theme-selector-${mode}`}
                  onClick={() => setThemeMode(mode)}
                  className={`text-[10px] font-mono py-1.5 rounded-lg font-bold uppercase transition-all cursor-pointer ${
                    themeMode === mode
                      ? isLight
                        ? 'bg-white text-slate-800 border border-slate-200 shadow-sm'
                        : 'bg-zinc-800 text-white shadow-md'
                      : isLight
                        ? 'text-slate-400 hover:text-slate-600'
                        : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* Border Radius Selection */}
          <div className="space-y-2">
            <span className={`text-xs font-mono transition-colors ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>Border Sharpness</span>
            <div className={`grid grid-cols-5 gap-1.5 border p-1 rounded-xl transition-colors ${
              isLight ? 'bg-slate-50 border-slate-200' : 'bg-zinc-950 border-zinc-800'
            }`}>
              {(['none', 'sm', 'md', 'lg', 'full'] as const).map((rad) => (
                <button
                  key={rad}
                  id={`radius-selector-${rad}`}
                  onClick={() => setBorderRadius(rad)}
                  className={`text-[9px] font-mono py-1.5 rounded-md font-bold uppercase transition-all cursor-pointer ${
                    borderRadius === rad
                      ? isLight
                        ? 'bg-white text-slate-800 border border-slate-200 shadow-sm'
                        : 'bg-zinc-800 text-white'
                      : isLight
                        ? 'text-slate-400 hover:text-slate-600'
                        : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {rad}
                </button>
              ))}
            </div>
          </div>

          {/* Typography font-family */}
          <div className="space-y-2">
            <span className={`text-xs font-mono transition-colors ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>Typography Suite</span>
            <div className={`grid grid-cols-3 gap-1.5 border p-1 rounded-xl transition-colors ${
              isLight ? 'bg-slate-50 border-slate-200' : 'bg-zinc-950 border-zinc-800'
            }`}>
              {(['sans', 'serif', 'mono'] as const).map((font) => (
                <button
                  key={font}
                  id={`font-selector-${font}`}
                  onClick={() => setTypography(font)}
                  className={`text-[10px] font-mono py-1.5 rounded-lg font-bold uppercase transition-all cursor-pointer ${
                    typography === font
                      ? isLight
                        ? 'bg-white text-slate-800 border border-slate-200 shadow-sm'
                        : 'bg-zinc-800 text-white'
                      : isLight
                        ? 'text-slate-400 hover:text-slate-600'
                        : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {font}
                </button>
              ))}
            </div>
          </div>

          {/* Navigation layout */}
          <div className="space-y-2">
            <span className={`text-xs font-mono transition-colors ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>Navbar Alignment</span>
            <div className={`grid grid-cols-2 gap-1.5 border p-1 rounded-xl transition-colors ${
              isLight ? 'bg-slate-50 border-slate-200' : 'bg-zinc-950 border-zinc-800'
            }`}>
              {(['left', 'centered'] as const).map((align) => (
                <button
                  key={align}
                  id={`nav-alignment-${align}`}
                  onClick={() => setHeaderLayout(align)}
                  className={`text-[10px] font-mono py-1.5 rounded-lg font-bold uppercase transition-all cursor-pointer ${
                    headerLayout === align
                      ? isLight
                        ? 'bg-white text-slate-800 border border-slate-200 shadow-sm'
                        : 'bg-zinc-800 text-white'
                      : isLight
                        ? 'text-slate-400 hover:text-slate-600'
                        : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {align}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Action button */}
        <button
          id="sandbox-export-btn"
          onClick={() => setShowExportModal(true)}
          className={`w-full mt-6 py-3 px-4 font-bold rounded-xl text-xs transition-all hover:scale-102 active:scale-98 flex items-center justify-center space-x-2 shadow-md cursor-pointer ${
            isLight
              ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-sm'
              : 'bg-white hover:bg-indigo-50 text-zinc-950 shadow-lg'
          }`}
        >
          <Download className="w-4 h-4" />
          <span>Export Source Code</span>
        </button>
      </div>

      {/* 2. Interactive Device Canvas Viewport */}
      <div className={`flex-1 border rounded-2xl p-4 md:p-6 flex flex-col items-center justify-between min-h-[500px] transition-colors duration-300 ${
        isLight ? 'bg-slate-50 border-slate-200 shadow-inner' : 'bg-zinc-950 border-zinc-900'
      }`}>
        {/* Device toggle switches */}
        <div className={`w-full flex justify-between items-center pb-4 border-b transition-colors ${
          isLight ? 'border-slate-200' : 'border-zinc-900'
        }`}>
          <span className={`text-[11px] font-mono uppercase tracking-widest transition-colors ${
            isLight ? 'text-slate-500' : 'text-zinc-500'
          }`}>
            3D Responsive Preview
          </span>
          <div className={`flex space-x-1.5 border p-0.5 rounded-lg transition-colors ${
            isLight ? 'bg-white border-slate-200' : 'bg-zinc-900 border-zinc-800'
          }`}>
            <button
              id="device-toggle-desktop"
              onClick={() => setDeviceSize('desktop')}
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                deviceSize === 'desktop' 
                  ? isLight
                    ? 'bg-slate-100 text-slate-800 border border-slate-200/50 shadow-sm'
                    : 'bg-zinc-800 text-white' 
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
              title="Desktop Layout"
            >
              <Monitor className="w-4 h-4" />
            </button>
            <button
              id="device-toggle-tablet"
              onClick={() => setDeviceSize('tablet')}
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                deviceSize === 'tablet' 
                  ? isLight
                    ? 'bg-slate-100 text-slate-800 border border-slate-200/50 shadow-sm'
                    : 'bg-zinc-800 text-white' 
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
              title="Tablet Layout"
            >
              <Tablet className="w-4 h-4" />
            </button>
            <button
              id="device-toggle-mobile"
              onClick={() => setDeviceSize('mobile')}
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                deviceSize === 'mobile' 
                  ? isLight
                    ? 'bg-slate-100 text-slate-800 border border-slate-200/50 shadow-sm'
                    : 'bg-zinc-800 text-white' 
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
              title="Mobile Layout"
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3D Tilted Device Mockup Container */}
        <div 
          className="relative w-full flex-1 flex items-center justify-center py-8 overflow-hidden"
          style={{ perspective: '1000px' }}
        >
          <motion.div
            style={{
              rotateY: tilt.x,
              rotateX: tilt.y,
              transformStyle: 'preserve-3d',
            }}
            animate={{
              width: deviceSize === 'desktop' ? '100%' : deviceSize === 'tablet' ? '480px' : '280px',
              height: deviceSize === 'desktop' ? '380px' : '440px',
            }}
            transition={{ type: 'spring', stiffness: 90, damping: 15 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`border shadow-2xl overflow-hidden transition-shadow flex flex-col justify-between rounded-xl cursor-alias ${
              isLight ? 'border-slate-300 bg-white' : 'border-zinc-800 bg-zinc-950/80 shadow-[0_30px_70px_rgba(0,0,0,0.8)]'
            }`}
          >
            {/* Embedded custom style variables inline so they update reactive */}
            <div 
              className={`w-full h-full p-4 md:p-6 flex flex-col justify-between overflow-y-auto ${themeBgMap[themeMode]} ${fontMap[typography]}`}
              style={{
                borderRadius: borderRadius === 'full' ? '28px' : '12px',
              }}
            >
              {/* NAVIGATION BLOCK */}
              <div 
                className={`w-full border-b border-dashed pb-3 flex items-center justify-between ${
                  themeMode === 'light' ? 'border-zinc-200' : 'border-zinc-850'
                } ${headerLayout === 'centered' ? 'flex-col space-y-2' : 'flex-row'}`}
              >
                <span className="font-extrabold tracking-wider text-sm">
                  {template.name.toUpperCase()}
                </span>
                <div className="flex space-x-3 text-[10px] opacity-70">
                  <span>Home</span>
                  <span>Features</span>
                  <span>Pricing</span>
                </div>
                <span 
                  className={`text-[9px] font-bold px-2.5 py-1 text-white shadow-sm ${radiusMap[borderRadius]}`}
                  style={{
                    background: `linear-gradient(135deg, ${selectedPreset.primary}, ${selectedPreset.secondary})`
                  }}
                >
                  Apply
                </span>
              </div>

              {/* HERO BLOCK */}
              <div className="flex-1 flex flex-col items-center justify-center text-center py-6 space-y-4">
                <span 
                  className="text-[8px] font-mono uppercase tracking-widest px-2 py-0.5 border"
                  style={{ 
                    borderColor: `${selectedPreset.primary}40`, 
                    color: selectedPreset.primary,
                    backgroundColor: `${selectedPreset.primary}10`,
                    borderRadius: borderRadius === 'full' ? '99px' : '4px'
                  }}
                >
                  Interactive Sandbox Preview
                </span>
                <h2 className="text-xl md:text-2xl font-black tracking-tight leading-tight max-w-md">
                  {template.sections[1].previewContent.title}
                </h2>
                <p className="text-[11px] opacity-70 max-w-sm leading-relaxed">
                  {template.sections[1].previewContent.subtitle}
                </p>

                {/* Styled custom button action */}
                <div className="flex items-center space-x-2.5 pt-2">
                  <span 
                    className={`text-[10px] font-bold py-2 px-4 text-white shadow-md cursor-pointer ${radiusMap[borderRadius]}`}
                    style={{
                      background: `linear-gradient(135deg, ${selectedPreset.primary}, ${selectedPreset.secondary})`
                    }}
                  >
                    {template.sections[1].previewContent.buttonText || 'Deploy Now'}
                  </span>
                  <span 
                    className={`text-[10px] font-bold py-2 px-4 border cursor-pointer hover:bg-white/5 ${radiusMap[borderRadius]}`}
                    style={{
                      borderColor: themeMode === 'light' ? '#d4d4d8' : '#3f3f46'
                    }}
                  >
                    View Stack
                  </span>
                </div>
              </div>

              {/* FLOATING DECORATIONS (Glow pointers) */}
              <div className="flex items-center justify-between border-t border-dashed pt-3 text-[9px] opacity-40">
                <span>Theme: {themeMode.toUpperCase()}</span>
                <span>Type: {typography.toUpperCase()}</span>
                <span>Radius: {borderRadius.toUpperCase()}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tip */}
        <div className={`text-[10px] font-mono mt-2 text-center ${isLight ? 'text-slate-400' : 'text-zinc-500'}`}>
          💡 Move cursor over preview device to tilt and review viewport angles.
        </div>
      </div>

      {/* 3. Export Code Code Modal overlay */}
      <AnimatePresence>
        {showExportModal && (
          <div 
            id="export-modal-backdrop"
            onClick={() => setShowExportModal(false)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              id="export-modal-panel"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-zinc-950 border border-zinc-800 rounded-2xl w-full max-w-2xl h-[500px] overflow-hidden flex flex-col justify-between shadow-2xl"
            >
              {/* Header */}
              <div className="p-5 border-b border-zinc-800 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <h4 className="text-sm font-semibold text-white">Dynamic Export Compiled</h4>
                </div>
                <button
                  id="close-export-btn"
                  onClick={() => setShowExportModal(false)}
                  className="text-zinc-500 hover:text-white font-mono text-xs cursor-pointer"
                >
                  [CLOSE]
                </button>
              </div>

              {/* Code window */}
              <div className="flex-1 p-5 overflow-auto font-mono text-[10px] text-zinc-300 bg-zinc-950 border-b border-zinc-900 leading-normal select-text">
                <pre>{generateExportCode()}</pre>
              </div>

              {/* Footer Actions */}
              <div className="p-4 bg-zinc-900/40 flex items-center justify-between gap-4">
                <div className="flex items-center space-x-1.5 text-zinc-400 text-xs font-mono">
                  <CheckCircle className="w-3.5 h-3.5 text-green-400" />
                  <span>Tailwind CDN • Responsive Layout Ready</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    id="copy-export-code"
                    onClick={handleCopyCode}
                    className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-xs font-semibold flex items-center space-x-1.5 border border-zinc-700/50 cursor-pointer"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{isCopied ? 'Copied' : 'Copy Code'}</span>
                  </button>
                  <button
                    id="download-export-file"
                    onClick={downloadFile}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download File</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

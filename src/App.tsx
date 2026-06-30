import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Layout, Palette, Zap, ArrowUpRight, Cpu, Layers, 
  HelpCircle, Flame, Star, ShieldCheck, ShoppingCart, 
  Eye, RefreshCw, Sparkles, Sliders, ChevronDown,
  Sun, Moon
} from 'lucide-react';

import { templates } from './data/templates';
import { Template, ColorPreset } from './types';

// Importing our modular 3D-styled components
import ThreeDCarousel from './components/ThreeDCarousel';
import ThreeDExplode from './components/ThreeDExplode';
import MiniCustomizer from './components/MiniCustomizer';
import SmartMatchAssistant from './components/SmartMatchAssistant';
import TemplateComparer from './components/TemplateComparer';
import TemplateCard from './components/TemplateCard';
import CheckoutModal from './components/CheckoutModal';

export default function App() {
  // Global theme state
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const isLight = theme === 'light';

  // Main showcase selected template state
  const [activeTemplateIndex, setActiveTemplateIndex] = useState(0);
  const activeTemplate = templates[activeTemplateIndex];

  // Selected preset inside active template state
  const [selectedPreset, setSelectedPreset] = useState<ColorPreset>(activeTemplate.colorPresets[0]);

  // Synchronize color preset when active template switches
  useEffect(() => {
    setSelectedPreset(activeTemplate.colorPresets[0]);
  }, [activeTemplateIndex]);

  // Modal interaction states
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutTemplate, setCheckoutTemplate] = useState<Template | null>(null);

  // Filter category state
  const [activeCategory, setActiveCategory] = useState<'All' | 'SaaS' | 'Agency' | 'E-commerce' | 'Portfolio' | 'AI App'>('All');

  // Filter templates list
  const filteredTemplates = templates.filter(temp => {
    if (activeCategory === 'All') return true;
    return temp.category === activeCategory;
  });

  // Handler to quickly set template context from sub-modules
  const handleSelectTemplate = (template: Template) => {
    const idx = templates.findIndex(t => t.id === template.id);
    if (idx !== -1) {
      setActiveTemplateIndex(idx);
      // Scroll to showcase section
      document.getElementById('showcase-workspace')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenCheckout = (template: Template) => {
    setCheckoutTemplate(template);
    setIsCheckoutOpen(true);
  };

  return (
    <div className={`min-h-screen font-sans relative selection:bg-indigo-500 selection:text-white pb-24 overflow-x-hidden transition-colors duration-300 ${
      isLight ? 'bg-zinc-50 text-slate-900' : 'bg-black text-zinc-100'
    }`}>
      
      {/* Decorative ambient visual background glows */}
      <div className={`absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full blur-[150px] pointer-events-none transition-opacity duration-300 ${
        isLight ? 'opacity-[0.06] bg-indigo-400' : 'opacity-[0.12] bg-indigo-500'
      }`} />
      <div className={`absolute top-[800px] right-1/4 w-[600px] h-[600px] rounded-full blur-[180px] pointer-events-none transition-opacity duration-300 ${
        isLight ? 'opacity-[0.04] bg-purple-400' : 'opacity-[0.08] bg-purple-500'
      }`} />
      <div className={`absolute bottom-[200px] left-10 w-[400px] h-[400px] rounded-full blur-[130px] pointer-events-none transition-opacity duration-300 ${
        isLight ? 'opacity-[0.03] bg-cyan-400' : 'opacity-[0.06] bg-cyan-500'
      }`} />
      
      {/* Grid overlay for brutalist futuristic alignment */}
      <div className={`absolute inset-0 bg-[radial-gradient(#3f3f46_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none transition-opacity duration-300 ${
        isLight ? 'opacity-10' : 'opacity-5'
      }`} />

      {/* 1. STICKY GLASS NAVIGATION HEADER */}
      <header className={`sticky top-0 z-40 backdrop-blur-xl border-b transition-colors duration-300 px-6 py-4 ${
        isLight ? 'bg-white/85 border-slate-200 shadow-sm' : 'bg-black/60 border-zinc-900'
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center space-x-3 group">
            <span className={`p-2 rounded-xl font-extrabold shadow-lg transition-transform group-hover:rotate-6 ${
              isLight ? 'bg-slate-900 text-white' : 'bg-white text-black'
            }`}>
              Λ
            </span>
            <div className="text-left">
              <span className={`text-lg font-black tracking-widest block transition-colors ${
                isLight ? 'text-slate-900' : 'text-white'
              }`}>APEX</span>
              <span className={`text-[9px] font-mono uppercase tracking-widest leading-none transition-colors ${
                isLight ? 'text-slate-400' : 'text-zinc-500'
              }`}>3D Showroom</span>
            </div>
          </div>

          {/* Nav Items */}
          <nav className={`hidden md:flex items-center space-x-8 text-xs font-semibold uppercase tracking-wider transition-colors ${
            isLight ? 'text-slate-600' : 'text-zinc-400'
          }`}>
            <a href="#hero-section" className={`transition-colors ${isLight ? 'hover:text-slate-900' : 'hover:text-white'}`}>Carousel</a>
            <a href="#showcase-workspace" className={`transition-colors ${isLight ? 'hover:text-slate-900' : 'hover:text-white'}`}>3D Exploder</a>
            <a href="#sandbox-customizer" className={`transition-colors ${isLight ? 'hover:text-slate-900' : 'hover:text-white'}`}>Sandbox</a>
            <a href="#advisor-wizard-module" className={`transition-colors ${isLight ? 'hover:text-slate-900' : 'hover:text-white'}`}>Match Advisor</a>
            <a href="#blueprint-comparison" className={`transition-colors ${isLight ? 'hover:text-slate-900' : 'hover:text-white'}`}>Compare</a>
            <a href="#template-catalog" className={`transition-colors ${isLight ? 'hover:text-slate-900' : 'hover:text-white'}`}>All Blueprints</a>
          </nav>

          {/* Direct Sandbox CTA */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              id="global-theme-toggle"
              onClick={() => setTheme(isLight ? 'dark' : 'light')}
              className={`p-2.5 rounded-xl border transition-all duration-300 flex items-center justify-center cursor-pointer ${
                isLight
                  ? 'bg-white hover:bg-slate-100 text-amber-500 border-slate-200 shadow-sm'
                  : 'bg-zinc-900 hover:bg-zinc-800 text-indigo-400 border-zinc-800'
              }`}
              title="Toggle Theme Atmosphere"
            >
              {isLight ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <a
              href="#template-catalog"
              className={`text-xs font-mono font-bold border-b border-dashed transition-colors ${
                isLight ? 'text-slate-600 hover:text-slate-900 border-slate-300 hover:border-slate-900' : 'text-zinc-400 hover:text-white border-zinc-700 hover:border-white'
              }`}
            >
              Catalog & Rates
            </a>
            <a
              href="#showcase-workspace"
              className={`hidden sm:inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                isLight
                  ? 'bg-slate-900 hover:bg-slate-800 text-white border-slate-950 shadow-md'
                  : 'bg-zinc-900 hover:bg-zinc-800 text-white border-zinc-800 hover:border-zinc-700'
              }`}
            >
              <span>Showroom</span>
              <ArrowUpRight className={`w-3.5 h-3.5 ${isLight ? 'text-slate-300' : 'text-zinc-400'}`} />
            </a>
          </div>
        </div>
      </header>

      {/* 2. HERO MASTERPIECE CONSOLE */}
      <section id="hero-section" className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 text-center flex flex-col items-center">
        
        {/* Release tag */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`inline-flex items-center space-x-2 border px-3.5 py-1.5 rounded-full mb-6 shadow-inner transition-colors duration-300 ${
            isLight ? 'bg-slate-200/60 border-slate-300 text-slate-800' : 'bg-zinc-900 border-zinc-800/80 text-zinc-300'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
          <span className="text-[10px] font-mono uppercase tracking-widest">
            STATION 3.0 // LIVE ENGINE
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={`text-4xl sm:text-6xl md:text-7xl font-black font-sans tracking-tight max-w-4xl leading-[1.1] transition-colors duration-300 ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}
        >
          Aesthetic <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400">3D Blueprints</span> for High-Growth Ventures.
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`text-sm md:text-lg max-w-2xl mt-6 leading-relaxed font-sans transition-colors duration-300 ${
            isLight ? 'text-slate-600' : 'text-zinc-400'
          }`}
        >
          Explore, deconstruct, and live-edit premium website templates using high-performance 3D visualizers. Fully optimized code packages compiled with a click.
        </motion.p>

        {/* 3D CAROUSEL COMPONENT PLACEMENT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full mt-8"
        >
          <ThreeDCarousel
            templates={templates}
            selectedIndex={activeTemplateIndex}
            onSelect={setActiveTemplateIndex}
            onQuickView={handleSelectTemplate}
            isLight={isLight}
          />
        </motion.div>
      </section>

      {/* 3. SHOWROOM & BENTO GRID WORKSPACE */}
      <section id="showcase-workspace" className="max-w-7xl mx-auto px-6 py-24 space-y-12">
        
        {/* Dynamic header */}
        <div className={`flex flex-col md:flex-row md:items-end justify-between border-b pb-6 gap-4 transition-colors duration-300 ${
          isLight ? 'border-slate-200' : 'border-zinc-900'
        }`}>
          <div className="text-left">
            <div className="flex items-center space-x-2 text-indigo-500 text-xs font-mono uppercase tracking-widest mb-1.5">
              <Cpu className="w-4 h-4" />
              <span>Workspace Console</span>
            </div>
            <h2 className={`text-3xl md:text-4xl font-black font-sans tracking-tight transition-colors duration-300 ${
              isLight ? 'text-slate-900' : 'text-white'
            }`}>
              Active Showroom: {activeTemplate.name}
            </h2>
          </div>
 
          {/* Quick template selector buttons */}
          <div className="flex flex-wrap gap-2">
            {templates.map((temp, idx) => (
              <button
                key={temp.id}
                id={`workspace-selector-${temp.id}`}
                onClick={() => setActiveTemplateIndex(idx)}
                className={`text-xs font-semibold px-3.5 py-2 rounded-xl transition-all border cursor-pointer ${
                  idx === activeTemplateIndex
                    ? isLight
                      ? 'bg-slate-900 text-white border-slate-950'
                      : 'bg-zinc-100 text-zinc-950 border-white'
                    : isLight
                      ? 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
                      : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:border-zinc-700 hover:text-white'
                }`}
              >
                {temp.name}
              </button>
            ))}
          </div>
        </div>
 
        {/* 3D EXPLODER MODULE */}
        <ThreeDExplode 
          template={activeTemplate} 
          colorPreset={selectedPreset} 
          isLight={isLight}
        />
 
        {/* INTERACTIVE CUSTOMIZER AND DEVICE SANDBOX */}
        <div className={`mt-8 pt-8 border-t transition-colors duration-300 ${
          isLight ? 'border-slate-200' : 'border-zinc-900/50'
        }`}>
          <div className="text-left mb-6">
            <div className="flex items-center space-x-1.5 text-indigo-500 text-xs font-mono uppercase tracking-widest">
              <Sliders className="w-4 h-4" />
              <span>Active Customizer</span>
            </div>
            <h3 className={`text-2xl font-bold mt-1 font-sans transition-colors duration-300 ${
              isLight ? 'text-slate-900' : 'text-white'
            }`}>Interactive Styling Sandbox</h3>
          </div>
          
          <MiniCustomizer
            template={activeTemplate}
            selectedPreset={selectedPreset}
            onPresetChange={setSelectedPreset}
            isLight={isLight}
          />
        </div>
      </section>
 
      {/* 4. SMART MATCH DIAGNOSTIC WIZARD */}
      <section id="match-advisor" className="max-w-7xl mx-auto px-6 py-12">
        <div className={`text-left mb-8 border-b pb-4 transition-colors duration-300 ${
          isLight ? 'border-slate-200' : 'border-zinc-900'
        }`}>
          <div className="flex items-center space-x-2 text-indigo-500 text-xs font-mono uppercase tracking-widest">
            <Sparkles className="w-4 h-4" />
            <span>AI Diagnostic Engine</span>
          </div>
          <h3 className={`text-2xl md:text-3xl font-black font-sans mt-1 transition-colors duration-300 ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}>Branding Match Advisor</h3>
        </div>
 
        <SmartMatchAssistant
          templates={templates}
          onSelectTemplate={handleSelectTemplate}
          isLight={isLight}
        />
      </section>
 
      {/* 4.5 SIDE-BY-SIDE BLUEPRINT COMPARER */}
      <section id="blueprint-comparison" className="max-w-7xl mx-auto px-6 py-12">
        <TemplateComparer
          templates={templates}
          onSelectTemplate={handleSelectTemplate}
          isLight={isLight}
        />
      </section>
 
      {/* 5. DYNAMIC CATALOGUE GRID */}
      <section id="template-catalog" className="max-w-7xl mx-auto px-6 py-20 space-y-12">
        
        {/* Section title */}
        <div className={`text-center md:text-left border-b pb-6 flex flex-col md:flex-row md:items-end justify-between gap-6 transition-colors duration-300 ${
          isLight ? 'border-slate-200' : 'border-zinc-900'
        }`}>
          <div className="text-left">
            <div className="flex items-center space-x-1.5 text-indigo-500 text-xs font-mono uppercase tracking-widest mb-1.5">
              <Layers className="w-4 h-4" />
              <span>Apex Catalog</span>
            </div>
            <h3 className={`text-3xl md:text-4xl font-black font-sans tracking-tight transition-colors duration-300 ${
              isLight ? 'text-slate-900' : 'text-white'
            }`}>All Design Blueprints</h3>
            <p className={`text-sm mt-1 transition-colors duration-300 ${
              isLight ? 'text-slate-600' : 'text-zinc-400'
            }`}>Review fees, components density, and speed indices across designs.</p>
          </div>
 
          {/* Interactive filter pips */}
          <div className={`flex flex-wrap gap-1.5 p-1 border rounded-xl transition-colors duration-300 ${
            isLight ? 'bg-slate-100 border-slate-200' : 'bg-zinc-950 border-zinc-850'
          }`}>
            {(['All', 'SaaS', 'Agency', 'E-commerce', 'Portfolio', 'AI App'] as const).map((cat) => (
              <button
                key={cat}
                id={`catalog-filter-${cat.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => setActiveCategory(cat)}
                className={`text-[10px] font-semibold uppercase px-3 py-2 rounded-lg transition-all cursor-pointer ${
                  activeCategory === cat
                    ? isLight
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-zinc-100 text-zinc-950'
                    : isLight
                      ? 'text-slate-500 hover:text-slate-900'
                      : 'text-zinc-500 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
 
        {/* Catalog list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredTemplates.map((temp) => (
            <TemplateCard
              key={temp.id}
              template={temp}
              onQuickView={() => handleSelectTemplate(temp)}
              onExplodeView={() => handleSelectTemplate(temp)}
              onCheckout={() => handleOpenCheckout(temp)}
              isLight={isLight}
            />
          ))}
        </div>
      </section>
 
      {/* 6. TRUST FOOTER ELEMENTS */}
      <footer className={`max-w-7xl mx-auto px-6 pt-16 mt-16 border-t flex flex-col md:flex-row items-center justify-between text-xs gap-6 font-mono transition-colors duration-300 ${
        isLight ? 'border-slate-200 text-slate-500' : 'border-zinc-900 text-zinc-500'
      }`}>
        <div className="flex items-center space-x-3">
          <span className={`p-1 rounded-lg border font-bold transition-colors ${
            isLight ? 'bg-slate-200 border-slate-300 text-slate-800' : 'bg-zinc-900 border-zinc-800 text-zinc-400'
          }`}>
            Λ
          </span>
          <span>© 2026 APEX TEMPLATE ENGINE. POWERED BY GOOGLE AI STUDIO.</span>
        </div>
        <div className="flex space-x-6">
          <span>PING: ACTIVE</span>
          <span>STATION: SECURED</span>
          <span className={isLight ? 'text-slate-800 font-bold' : 'text-zinc-400'}>STATUS: 100% ONLINE</span>
        </div>
      </footer>
 
      {/* 7. CHECKOUT MODAL DRAWER OVERLAY */}
      <AnimatePresence>
        {isCheckoutOpen && checkoutTemplate && (
          <CheckoutModal
            template={checkoutTemplate}
            colorPreset={checkoutTemplate.colorPresets[0]}
            onClose={() => setIsCheckoutOpen(false)}
            isLight={isLight}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

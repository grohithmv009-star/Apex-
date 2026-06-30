import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Sparkles, Filter, CheckCircle, RefreshCw, Layers, ArrowRight, Lightbulb } from 'lucide-react';
import { Template } from '../types';

interface SmartMatchAssistantProps {
  templates: Template[];
  onSelectTemplate: (template: Template) => void;
  isLight?: boolean;
}

export default function SmartMatchAssistant({
  templates,
  onSelectTemplate,
  isLight = false,
}: SmartMatchAssistantProps) {
  // Wizard state
  const [step, setStep] = useState<'intro' | 'industry' | 'vibe' | 'analyzing' | 'result'>('intro');
  const [selectedIndustry, setSelectedIndustry] = useState<string>('');
  const [selectedVibe, setSelectedVibe] = useState<string>('');
  const [matchedTemplate, setMatchedTemplate] = useState<Template | null>(null);

  // Analyzing status strings
  const [analysisStatus, setAnalysisStatus] = useState('Booting diagnostic pipeline...');

  const startAnalysis = () => {
    setStep('analyzing');
    
    // Simulate analyzing updates
    const statuses = [
      'Scanning template repository database...',
      'Evaluating layout conversion indices for SEO...',
      'Running typography contrast benchmarks...',
      'Validating 3D device responsiveness...',
      'Finalizing tailored matches...'
    ];

    statuses.forEach((status, idx) => {
      setTimeout(() => {
        setAnalysisStatus(status);
        if (idx === statuses.length - 1) {
          // Calculate best match
          let match = templates[0]; // Default
          if (selectedIndustry === 'tech' || selectedIndustry === 'finance') {
            match = selectedVibe === 'minimal' ? templates[4] : templates[0]; // Zenith or NovaSaaS
          } else if (selectedIndustry === 'creative' || selectedIndustry === 'portfolio') {
            match = selectedVibe === 'brutalist' ? templates[4] : templates[2]; // Zenith or Horizon Studio
          } else if (selectedIndustry === 'retail' || selectedIndustry === 'commerce') {
            match = templates[3]; // Veloce E-com
          } else if (selectedIndustry === 'ai') {
            match = templates[1]; // Aura AI
          }

          setMatchedTemplate(match);
          setStep('result');
        }
      }, (idx + 1) * 800);
    });
  };

  const handleReset = () => {
    setSelectedIndustry('');
    setSelectedVibe('');
    setMatchedTemplate(null);
    setStep('intro');
  };

  return (
    <div className={`w-full border rounded-2xl p-6 md:p-8 transition-colors duration-300 ${
      isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-zinc-900/40 border-zinc-800/80'
    }`} id="advisor-wizard-module">
      <AnimatePresence mode="wait">
        
        {/* STEP 1: INTRO */}
        {step === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col items-center text-center space-y-6 py-6"
          >
            <div className="w-14 h-14 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(99,102,241,0.2)]">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div className="space-y-2 max-w-lg">
              <h4 className={`text-xl font-bold font-sans transition-colors ${isLight ? 'text-slate-900' : 'text-white'}`}>Find Your Perfect Blueprint</h4>
              <p className={`text-xs leading-relaxed font-sans transition-colors ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>
                Unsure which style suits your business best? Our custom match algorithm analyzes your brand goals, target metrics, and styling desires to engineer the ideal setup.
              </p>
            </div>
            <button
              id="start-advisor-btn"
              onClick={() => setStep('industry')}
              className={`px-6 py-3 font-bold rounded-xl text-xs transition-all hover:scale-105 active:scale-95 flex items-center space-x-2 cursor-pointer ${
                isLight ? 'bg-slate-900 text-white hover:bg-slate-800' : 'bg-white text-zinc-950 hover:bg-indigo-50'
              }`}
            >
              <span>Launch Match Advisor</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}

        {/* STEP 2: INDUSTRY SELECTION */}
        {step === 'industry' && (
          <motion.div
            key="industry"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6 py-4"
          >
            <div className="text-center md:text-left">
              <span className={`text-[9px] font-mono border px-2 py-0.5 rounded transition-colors ${
                isLight ? 'bg-slate-100 border-slate-200 text-slate-600' : 'bg-zinc-800 text-zinc-300 border-zinc-700'
              }`}>
                STEP 01 // CATEGORIZE
              </span>
              <h4 className={`text-lg font-bold mt-2 font-sans transition-colors ${isLight ? 'text-slate-900' : 'text-white'}`}>What are you constructing?</h4>
              <p className={`text-xs mt-1 font-sans transition-colors ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>Select the core category that aligns closest with your venture.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { id: 'tech', label: 'Tech & SaaS', desc: 'Software platforms & startups' },
                { id: 'creative', label: 'Creative Studio', desc: 'Agencies, photography, architectural' },
                { id: 'ai', label: 'AI Intelligence', desc: 'Generative AI apps & tools' },
                { id: 'retail', label: 'E-commerce Shop', desc: 'Fashion boutique, digital storefront' },
                { id: 'portfolio', label: 'Tech Portfolio', desc: 'Personal logs & technical blogs' },
              ].map((ind) => (
                <button
                  key={ind.id}
                  id={`advisor-industry-opt-${ind.id}`}
                  onClick={() => setSelectedIndustry(ind.id)}
                  className={`p-4 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                    selectedIndustry === ind.id
                      ? 'border-indigo-500 bg-indigo-500/5 ring-1 ring-indigo-500/20'
                      : isLight
                        ? 'border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-slate-100/50'
                        : 'border-zinc-800 bg-zinc-950/40 hover:border-zinc-700 hover:bg-zinc-900/30'
                  }`}
                >
                  <span className={`text-xs font-bold transition-colors ${isLight ? 'text-slate-800' : 'text-white'}`}>{ind.label}</span>
                  <span className={`text-[10px] mt-1.5 leading-snug transition-colors ${isLight ? 'text-slate-400' : 'text-zinc-500'}`}>{ind.desc}</span>
                </button>
              ))}
            </div>

            <div className="flex justify-between items-center pt-2">
              <button
                onClick={handleReset}
                className={`text-xs font-mono transition-colors cursor-pointer ${
                  isLight ? 'text-slate-400 hover:text-slate-600' : 'text-zinc-500 hover:text-white'
                }`}
              >
                Cancel
              </button>
              <button
                id="advisor-industry-next"
                disabled={!selectedIndustry}
                onClick={() => setStep('vibe')}
                className={`px-5 py-2.5 disabled:opacity-50 disabled:cursor-not-allowed font-bold rounded-lg text-xs hover:bg-indigo-50 transition-all flex items-center space-x-1 cursor-pointer ${
                  isLight ? 'bg-slate-900 text-white hover:bg-slate-800' : 'bg-white text-zinc-950'
                }`}
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 3: VIBE SELECTION */}
        {step === 'vibe' && (
          <motion.div
            key="vibe"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6 py-4"
          >
            <div className="text-center md:text-left">
              <span className={`text-[9px] font-mono border px-2 py-0.5 rounded transition-colors ${
                isLight ? 'bg-slate-100 border-slate-200 text-slate-600' : 'bg-zinc-800 text-zinc-300 border-zinc-700'
              }`}>
                STEP 02 // ESTHETIC VIBE
              </span>
              <h4 className={`text-lg font-bold mt-2 font-sans transition-colors ${isLight ? 'text-slate-900' : 'text-white'}`}>Choose your design identity</h4>
              <p className={`text-xs mt-1 font-sans transition-colors ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>What aesthetic statement should your templates express?</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: 'gradient', label: 'Vibrant Gradients', desc: 'Eye-catching energetic glows & curves' },
                { id: 'minimal', label: 'Swiss Minimalist', desc: 'Absolute high-contrast grid layouts and large text' },
                { id: 'brutalist', label: 'Brutalist Terminal', desc: 'Technical wireframe manual monospace aesthetics' },
              ].map((v) => (
                <button
                  key={v.id}
                  id={`advisor-vibe-opt-${v.id}`}
                  onClick={() => setSelectedVibe(v.id)}
                  className={`p-4 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                    selectedVibe === v.id
                      ? 'border-indigo-500 bg-indigo-500/5 ring-1 ring-indigo-500/20'
                      : isLight
                        ? 'border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-slate-100/50'
                        : 'border-zinc-800 bg-zinc-950/40 hover:border-zinc-700 hover:bg-zinc-900/30'
                  }`}
                >
                  <span className={`text-xs font-bold transition-colors ${isLight ? 'text-slate-800' : 'text-white'}`}>{v.label}</span>
                  <span className={`text-[10px] mt-1.5 leading-snug transition-colors ${isLight ? 'text-slate-400' : 'text-zinc-500'}`}>{v.desc}</span>
                </button>
              ))}
            </div>

            <div className="flex justify-between items-center pt-2">
              <button
                onClick={() => setStep('industry')}
                className={`text-xs font-mono transition-colors cursor-pointer ${
                  isLight ? 'text-slate-400 hover:text-slate-600' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Back
              </button>
              <button
                id="advisor-vibe-next"
                disabled={!selectedVibe}
                onClick={startAnalysis}
                className="px-5 py-2.5 bg-indigo-600 disabled:opacity-50 text-white disabled:cursor-not-allowed font-bold rounded-lg text-xs hover:bg-indigo-500 transition-all flex items-center space-x-1.5 shadow-lg shadow-indigo-600/20 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Run Diagnostic Match</span>
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 4: ANALYZING SIMULATOR */}
        {step === 'analyzing' && (
          <motion.div
            key="analyzing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-12 space-y-6"
          >
            <div className="relative w-16 h-16">
              <span className="absolute inset-0 rounded-full border-2 border-indigo-500/20 border-t-indigo-500 animate-spin" />
              <Layers className="absolute inset-4 text-indigo-400 w-8 h-8 animate-pulse" />
            </div>
            <div className="space-y-1 text-center">
              <span className="text-[10px] font-mono uppercase tracking-widest text-indigo-500 font-bold">Matching Engines Computing</span>
              <p className={`text-sm font-medium transition-all ${isLight ? 'text-slate-850' : 'text-white'}`}>{analysisStatus}</p>
            </div>
          </motion.div>
        )}

        {/* STEP 5: RESULTS */}
        {step === 'result' && matchedTemplate && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6 py-4"
          >
            <div className={`flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b pb-4 ${
              isLight ? 'border-slate-100' : 'border-zinc-800'
            }`}>
              <div>
                <span className={`text-[9px] font-mono border px-2 py-0.5 rounded transition-colors ${
                  isLight ? 'bg-green-100 border-green-200 text-green-700 font-bold' : 'bg-green-500/10 text-green-400 border-green-500/20'
                }`}>
                  DIAGNOSTIC RESOLVED • 100% MATCH
                </span>
                <h4 className={`text-xl font-black mt-1.5 font-sans transition-colors ${isLight ? 'text-slate-900' : 'text-white'}`}>Blueprint Resolved: {matchedTemplate.name}</h4>
              </div>
              <button
                onClick={handleReset}
                className={`text-xs font-mono flex items-center space-x-1 cursor-pointer transition-colors ${
                  isLight ? 'text-slate-400 hover:text-slate-600' : 'text-zinc-500 hover:text-white'
                }`}
              >
                <RefreshCw className="w-3 h-3" />
                <span>Retry Advisor</span>
              </button>
            </div>

            <div className="flex flex-col md:flex-row gap-6 items-stretch">
              {/* Info Block */}
              <div className="flex-1 space-y-4 flex flex-col justify-between">
                <div>
                  <h5 className={`text-sm font-semibold transition-colors ${isLight ? 'text-slate-850' : 'text-white'}`}>Why this template fits your brand:</h5>
                  <p className={`text-xs leading-relaxed mt-2 font-sans transition-colors ${isLight ? 'text-slate-600' : 'text-zinc-400'}`}>
                    {matchedTemplate.longDescription}
                  </p>
                </div>

                <div className={`border p-4 rounded-xl space-y-2 transition-colors ${
                  isLight ? 'bg-slate-50 border-slate-200' : 'bg-zinc-900/60 border-zinc-850'
                }`}>
                  <div className={`flex items-center space-x-2 text-xs font-semibold transition-colors ${isLight ? 'text-slate-850' : 'text-white'}`}>
                    <Lightbulb className="w-4 h-4 text-amber-500" />
                    <span>Tailored Recommendations:</span>
                  </div>
                  <ul className={`text-[11px] list-disc list-inside space-y-1 pl-1 leading-snug transition-colors ${
                    isLight ? 'text-slate-500' : 'text-zinc-400'
                  }`}>
                    <li>Initialize with the **{matchedTemplate.colorPresets[0].name}** palette for maximum branding impact.</li>
                    <li>Employ **{selectedVibe === 'minimal' ? 'Sharp border radii' : 'Rounded grid outlines'}** to build absolute visual confidence.</li>
                    <li>Utilize the specialized **{matchedTemplate.sections[2].name}** component to highlight key conversion metrics.</li>
                  </ul>
                </div>
              </div>

              {/* Match CTA side cards */}
              <div className={`w-full md:w-72 border rounded-2xl p-5 flex flex-col justify-between items-center text-center transition-colors duration-300 ${
                isLight ? 'bg-white border-slate-250 shadow-md' : 'bg-zinc-950 border-zinc-850'
              }`}>
                <span className={`text-[10px] font-mono uppercase tracking-wider transition-colors ${isLight ? 'text-slate-400' : 'text-zinc-500'}`}>Starting price</span>
                <span className={`text-4xl font-extrabold font-mono mt-1 transition-colors ${isLight ? 'text-slate-800' : 'text-white'}`}>${matchedTemplate.price}</span>
                
                <div className={`w-full space-y-2 mt-4 pt-4 border-t transition-colors ${isLight ? 'border-slate-100' : 'border-zinc-900'}`}>
                  <div className={`flex justify-between text-[11px] font-mono transition-colors ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>
                    <span>Performance:</span>
                    <span className="text-green-500 font-bold">Speed {matchedTemplate.speedScore}%</span>
                  </div>
                  <div className={`flex justify-between text-[11px] font-mono transition-colors ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>
                    <span>Included blocks:</span>
                    <span className={`font-bold transition-colors ${isLight ? 'text-slate-800' : 'text-white'}`}>{matchedTemplate.componentsCount} cells</span>
                  </div>
                </div>

                <button
                  id="advisor-select-match"
                  onClick={() => onSelectTemplate(matchedTemplate)}
                  className={`w-full mt-5 py-3 font-bold rounded-xl text-xs transition-transform hover:scale-102 active:scale-98 cursor-pointer ${
                    isLight ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-sm' : 'bg-white hover:bg-indigo-50 shadow-md'
                  }`}
                >
                  Apply Match Blueprint
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

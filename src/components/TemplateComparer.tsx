import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeftRight, Check, X, Sparkles, Scale, Percent, Zap, Layers, DollarSign } from 'lucide-react';
import { Template } from '../types';

interface TemplateComparerProps {
  templates: Template[];
  onSelectTemplate: (template: Template) => void;
  isLight?: boolean;
}

export default function TemplateComparer({
  templates,
  onSelectTemplate,
  isLight = false,
}: TemplateComparerProps) {
  const [templateIdA, setTemplateIdA] = useState<string>(templates[0].id);
  const [templateIdB, setTemplateIdB] = useState<string>(templates[1]?.id || templates[0].id);

  const templateA = templates.find((t) => t.id === templateIdA) || templates[0];
  const templateB = templates.find((t) => t.id === templateIdB) || templates[1] || templates[0];

  const specs = [
    {
      label: 'License Cost',
      icon: <DollarSign className="w-4 h-4 text-emerald-500" />,
      getValue: (t: Template) => `$${t.price}`,
      highlightBetter: (t1: Template, t2: Template) => t1.price <= t2.price,
    },
    {
      label: 'Performance Score',
      icon: <Zap className="w-4 h-4 text-amber-500" />,
      getValue: (t: Template) => `${t.speedScore}/100`,
      highlightBetter: (t1: Template, t2: Template) => t1.speedScore >= t2.speedScore,
    },
    {
      label: 'Component Count',
      icon: <Layers className="w-4 h-4 text-indigo-500" />,
      getValue: (t: Template) => `${t.componentsCount} Cells`,
      highlightBetter: (t1: Template, t2: Template) => t1.componentsCount >= t2.componentsCount,
    },
    {
      label: 'Conversion Index',
      icon: <Percent className="w-4 h-4 text-cyan-550" />,
      getValue: (t: Template) => t.conversionRate,
      highlightBetter: (t1: Template, t2: Template) => parseFloat(t1.conversionRate) >= parseFloat(t2.conversionRate),
    },
    {
      label: 'Included Pages',
      icon: <Check className="w-4 h-4 text-emerald-500" />,
      getValue: (t: Template) => `${t.pages.length} Pages (${t.pages.join(', ')})`,
      highlightBetter: (t1: Template, t2: Template) => t1.pages.length >= t2.pages.length,
    },
    {
      label: 'Key Tech Tags',
      icon: <Sparkles className="w-4 h-4 text-purple-550" />,
      getValue: (t: Template) => t.tags.slice(0, 3).join(' • '),
      highlightBetter: () => false,
    },
  ];

  return (
    <div className={`w-full border rounded-2xl p-6 md:p-8 transition-colors duration-300 ${
      isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-zinc-900/40 border-zinc-800/80'
    }`} id="comparer-module">
      {/* Header */}
      <div className={`flex items-center space-x-2 mb-6 border-b pb-4 transition-colors ${
        isLight ? 'border-slate-100' : 'border-zinc-800'
      }`}>
        <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
          <Scale className="w-5 h-5" />
        </span>
        <div>
          <h4 className={`text-lg font-bold font-sans transition-colors ${isLight ? 'text-slate-900' : 'text-white'}`}>Side-by-Side Blueprint Analysis</h4>
          <p className={`text-xs mt-0.5 transition-colors ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>Compare layout weights, SEO optimization, and licensing matrices side by side.</p>
        </div>
      </div>

      {/* Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {/* Selector A */}
        <div className="flex flex-col space-y-2">
          <label htmlFor="compare-select-a" className={`text-xs font-mono uppercase tracking-widest transition-colors ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>Blueprint A</label>
          <select
            id="compare-select-a"
            value={templateIdA}
            onChange={(e) => setTemplateIdA(e.target.value)}
            className={`w-full border rounded-xl py-3 px-4 text-sm outline-none transition-all cursor-pointer ${
              isLight 
                ? 'bg-slate-50 border-slate-200 text-slate-800 focus:border-indigo-500 focus:bg-white'
                : 'bg-zinc-950 border-zinc-800 text-white focus:border-indigo-500'
            }`}
          >
            {templates.map((t) => (
              <option key={t.id} value={t.id} className={isLight ? 'text-slate-800 bg-white' : 'text-white bg-zinc-955'}>
                {t.name} ({t.category})
              </option>
            ))}
          </select>
        </div>

        {/* Selector B */}
        <div className="flex flex-col space-y-2">
          <label htmlFor="compare-select-b" className={`text-xs font-mono uppercase tracking-widest transition-colors ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>Blueprint B</label>
          <select
            id="compare-select-b"
            value={templateIdB}
            onChange={(e) => setTemplateIdB(e.target.value)}
            className={`w-full border rounded-xl py-3 px-4 text-sm outline-none transition-all cursor-pointer ${
              isLight 
                ? 'bg-slate-50 border-slate-200 text-slate-800 focus:border-indigo-500 focus:bg-white'
                : 'bg-zinc-950 border-zinc-800 text-white focus:border-indigo-500'
            }`}
          >
            {templates.map((t) => (
              <option key={t.id} value={t.id} className={isLight ? 'text-slate-800 bg-white' : 'text-white bg-zinc-955'}>
                {t.name} ({t.category})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Comparison Grid/Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className={`border-b transition-colors ${isLight ? 'border-slate-200' : 'border-zinc-800/80'}`}>
              <th className={`py-4 px-3 text-xs font-mono uppercase tracking-wider w-1/3 transition-colors ${isLight ? 'text-slate-400' : 'text-zinc-500'}`}>Specifications</th>
              <th className={`py-4 px-4 text-sm font-black w-1/3 text-center md:text-left transition-colors ${isLight ? 'text-slate-850' : 'text-white'}`}>
                <div className="flex items-center space-x-2 justify-center md:justify-start">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: templateA.colorPresets[0].primary }} />
                  <span>{templateA.name}</span>
                </div>
              </th>
              <th className={`py-4 px-4 text-sm font-black w-1/3 text-center md:text-left transition-colors ${isLight ? 'text-slate-850' : 'text-white'}`}>
                <div className="flex items-center space-x-2 justify-center md:justify-start">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: templateB.colorPresets[0].primary }} />
                  <span>{templateB.name}</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody className={`divide-y transition-colors ${isLight ? 'divide-slate-100' : 'divide-zinc-850/50'}`}>
            {/* Core specs rows */}
            {specs.map((spec, index) => {
              const betterA = spec.highlightBetter(templateA, templateB);
              const betterB = spec.highlightBetter(templateB, templateA);

              return (
                <tr key={index} className={`transition-colors ${isLight ? 'hover:bg-slate-50/50' : 'hover:bg-zinc-900/10'}`}>
                  {/* Spec Label */}
                  <td className="py-4 px-3 flex items-center space-x-2">
                    {spec.icon}
                    <span className={`text-xs font-semibold font-sans transition-colors ${isLight ? 'text-slate-700' : 'text-zinc-300'}`}>{spec.label}</span>
                  </td>

                  {/* Template A Value */}
                  <td className="py-4 px-4 text-center md:text-left">
                    <span className={`text-xs md:text-sm font-mono ${betterA ? 'text-green-500 font-bold' : isLight ? 'text-slate-600' : 'text-zinc-400'}`}>
                      {spec.getValue(templateA)}
                    </span>
                    {betterA && <span className="hidden md:inline-block ml-2 text-[10px] bg-green-500/10 text-green-500 px-1.5 py-0.5 rounded border border-green-500/20 font-bold">Best</span>}
                  </td>

                  {/* Template B Value */}
                  <td className="py-4 px-4 text-center md:text-left">
                    <span className={`text-xs md:text-sm font-mono ${betterB ? 'text-green-500 font-bold' : isLight ? 'text-slate-600' : 'text-zinc-400'}`}>
                      {spec.getValue(templateB)}
                    </span>
                    {betterB && <span className="hidden md:inline-block ml-2 text-[10px] bg-green-500/10 text-green-500 px-1.5 py-0.5 rounded border border-green-500/20 font-bold">Best</span>}
                  </td>
                </tr>
              );
            })}

            {/* Layout features checklist */}
            <tr className={`transition-colors ${isLight ? 'hover:bg-slate-50/50' : 'hover:bg-zinc-900/10'}`}>
              <td className="py-4 px-3">
                <div className="flex items-center space-x-2">
                  <ArrowLeftRight className="w-4 h-4 text-indigo-400" />
                  <span className={`text-xs font-semibold font-sans transition-colors ${isLight ? 'text-slate-700' : 'text-zinc-300'}`}>Specialized Features</span>
                </div>
              </td>
              <td className="py-4 px-4 text-center md:text-left">
                <ul className={`text-[11px] list-disc list-inside space-y-1 transition-colors ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>
                  {templateA.features.slice(0, 3).map((f, i) => (
                    <li key={i} className="truncate max-w-[280px]" title={f}>{f}</li>
                  ))}
                </ul>
              </td>
              <td className="py-4 px-4 text-center md:text-left">
                <ul className={`text-[11px] list-disc list-inside space-y-1 transition-colors ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>
                  {templateB.features.slice(0, 3).map((f, i) => (
                    <li key={i} className="truncate max-w-[280px]" title={f}>{f}</li>
                  ))}
                </ul>
              </td>
            </tr>

            {/* Launch Workspace triggers */}
            <tr className={`border-t transition-colors ${isLight ? 'border-slate-200' : 'border-zinc-800'}`}>
              <td className={`py-4 px-3 text-xs font-mono transition-colors ${isLight ? 'text-slate-400' : 'text-zinc-500'}`}>Workspace Redirects</td>
              <td className="py-4 px-4 text-center md:text-left">
                <button
                  onClick={() => onSelectTemplate(templateA)}
                  className={`text-[11px] font-bold px-3.5 py-2 rounded-xl transition-all hover:scale-105 cursor-pointer ${
                    isLight 
                      ? 'bg-slate-900 text-white hover:bg-slate-850 shadow-sm' 
                      : 'bg-zinc-800 text-white hover:bg-zinc-700'
                  }`}
                >
                  Load {templateA.name}
                </button>
              </td>
              <td className="py-4 px-4 text-center md:text-left">
                <button
                  onClick={() => onSelectTemplate(templateB)}
                  className={`text-[11px] font-bold px-3.5 py-2 rounded-xl transition-all hover:scale-105 cursor-pointer ${
                    isLight 
                      ? 'bg-slate-900 text-white hover:bg-slate-850 shadow-sm' 
                      : 'bg-zinc-800 text-white hover:bg-zinc-700'
                  }`}
                >
                  Load {templateB.name}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

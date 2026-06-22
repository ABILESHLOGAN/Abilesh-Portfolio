import React, { useState } from 'react';
import { Compass, DatabaseBackup, Eraser, Search, BarChart3, Lightbulb, Play, Terminal, ArrowRight, Code } from 'lucide-react';
import { journeySteps } from '../data';

export default function Journey() {
  const [activeStep, setActiveStep] = useState<number>(0);

  // Helper mapping icon names to Lucide elements
  const getStepIcon = (name: string, active: boolean) => {
    const iconClass = active ? 'scale-110 transition-transform' : '';
    switch (name) {
      case 'DatabaseBackup': return <DatabaseBackup className={iconClass} size={24} />;
      case 'Eraser': return <Eraser className={iconClass} size={24} />;
      case 'Search': return <Search className={iconClass} size={24} />;
      case 'BarChart3': return <BarChart3 className={iconClass} size={24} />;
      case 'Lightbulb': return <Lightbulb className={iconClass} size={24} />;
      default: return <Compass className={iconClass} size={24} />;
    }
  };

  return (
    <section id="journey" className="py-20 bg-brand-bg relative overflow-hidden">
      {/* Dynamic background element */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 rounded-full bg-brand-accent/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-2 text-brand-primary font-mono text-[10px] tracking-widest uppercase mb-2">
            <Compass size={12} />
            <span>04 // INGESTION TO INSIGHT</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Data Analytics <span className="bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent">Journey</span>
          </h2>
          <div className="w-12 h-1 bg-brand-primary mt-3 rounded-full" />
        </div>

        {/* Informational Subtitle */}
        <p className="text-gray-400 text-xs sm:text-sm max-w-xl mb-12">
          My standardized five-stage data pipeline workflow for turning chaotic streams into solid, interactive, corporate decision models. Click through each cycle below to see it in action:
        </p>

        {/* 1. Desktop Connected Map Track */}
        <div className="hidden lg:grid grid-cols-5 gap-4 relative mb-12">
          {/* Connecting high-tech background line */}
          <div className="absolute top-8 left-[10%] right-[10%] h-0.5 bg-white/5 z-0" />
          
          {journeySteps.map((step, idx) => {
            const isActive = activeStep === idx;
            const isCompleted = idx < activeStep;
            return (
              <button
                key={step.phase}
                id={`journey-step-btn-${idx}`}
                onClick={() => setActiveStep(idx)}
                className="flex flex-col items-center text-center focus:outline-none z-10 group cursor-pointer"
              >
                {/* Node Orb */}
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center border transition-all duration-300 ${
                    isActive
                      ? `bg-gradient-to-br ${step.color} border-transparent text-white shadow-lg shadow-brand-primary/20 scale-110`
                      : isCompleted
                      ? 'bg-brand-primary/10 border-brand-primary/30 text-brand-primary'
                      : 'bg-white/5 border-white/5 text-gray-500 hover:bg-white/10 hover:border-white/10 hover:text-white'
                  }`}
                >
                  {getStepIcon(step.iconName, isActive)}
                </div>

                {/* Info titles */}
                <span className="font-mono text-[10px] text-gray-500 mt-4 tracking-widest uppercase">
                  PHASE {step.phase}
                </span>
                <span
                  className={`font-display text-sm font-bold mt-1 max-w-[130px] transition-colors ${
                    isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'
                  }`}
                >
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* 2. Interactive Phase Detail Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Text and Description details */}
          <div className="lg:col-span-7 space-y-4">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border-l-4 border-brand-accent space-y-4">
              
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-brand-primary/15 text-brand-primary font-bold">
                  STAGE {journeySteps[activeStep].phase}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
                <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">Wrangling standard</span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-black text-white tracking-tight">
                {journeySteps[activeStep].title}
              </h3>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                {journeySteps[activeStep].description}
              </p>

              {/* Back & Next micro navigation triggers */}
              <div className="flex items-center gap-3 pt-3">
                <button
                  onClick={() => setActiveStep(prev => (prev > 0 ? prev - 1 : 4))}
                  className="px-3 py-1.5 rounded-lg text-[10px] font-mono text-gray-500 hover:text-white hover:bg-white/5 transition-all outline-none"
                >
                  &lt; BACK CYCLE
                </button>
                <div className="flex gap-1.5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className={`w-1.5 h-1.5 rounded-full transition-all ${
                        activeStep === i ? 'bg-brand-accent w-4' : 'bg-white/10'
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={() => setActiveStep(prev => (prev < 4 ? prev + 1 : 0))}
                  className="px-3 py-1.5 rounded-lg text-[10px] font-mono text-brand-accent hover:text-white hover:bg-brand-accent/10 transition-all outline-none flex items-center gap-1"
                >
                  <span>NEXT CYCLE</span>
                  <ArrowRight size={10} />
                </button>
              </div>

            </div>
          </div>

          {/* Code Terminal View for this specific phase */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-black border border-white/10 shadow-2xl overflow-hidden font-mono text-xs text-gray-300">
              
              {/* Terminal Title Header */}
              <div className="bg-white/5 px-4 py-3 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                </div>
                <span className="text-[10px] text-gray-500 font-mono tracking-wider">
                  abilesh_pipeline.sh
                </span>
              </div>

              {/* Terminal Commands body */}
              <div className="p-5 space-y-3 min-h-[200px] flex flex-col justify-between">
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-brand-primary">
                    <span className="text-gray-600">&gt;</span>
                    <span>bash initialize_phase.sh --stage={journeySteps[activeStep].phase}</span>
                  </div>

                  <p className="text-[11px] text-gray-400 leading-relaxed italic">
                    {/* Unique descriptive pseudo console output */}
                    [SYSTEM_LOG] Booting operational nodes for "{journeySteps[activeStep].title}" schema elements...
                  </p>
                </div>

                {/* Highlighted active action block */}
                <div className="p-3 bg-white/5 border border-white/5 rounded-xl font-mono text-brand-accent flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Terminal size={14} className="text-brand-secondary shrink-0" />
                    <span className="text-[11px] select-all font-mono font-bold leading-none break-all">
                      {journeySteps[activeStep].sampleAction}
                    </span>
                  </div>
                  <Play size={10} className="text-emerald-400 hover:scale-125 transition-transform" />
                </div>

                <div className="text-[10px] text-gray-500 border-t border-white/5 pt-2 flex items-center justify-between">
                  <span>OUTFLOW STATUS: OK</span>
                  <span>CPU COMPUTE: 0.04s</span>
                </div>

              </div>

            </div>
          </div>

        </div>

        {/* 3. Mobile list display (renders on mobile, hidden on wide screen) */}
        <div className="grid lg:hidden grid-cols-1 gap-4 mt-6">
          {journeySteps.map((step, idx) => {
            const isSelected = activeStep === idx;
            return (
              <button
                key={step.phase}
                onClick={() => setActiveStep(idx)}
                className={`text-left p-4 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-white/5 border-brand-accent/50 text-white'
                    : 'bg-white/2 border-white/2 text-gray-400 hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-brand-accent font-bold">PHASE {step.phase}</span>
                  <span className="font-display font-semibold text-xs text-white">{step.title}</span>
                </div>
                <ArrowRight size={14} className={isSelected ? 'text-brand-accent' : 'text-gray-600'} />
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}

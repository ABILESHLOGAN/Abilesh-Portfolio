import React from 'react';
import { User, ShieldAlert, Award, FileSpreadsheet, Compass, Brain, Code2, Sparkles } from 'lucide-react';
import { portfolioOwner } from '../data';

export default function About() {
  return (
    <section id="about" className="py-20 relative">
      {/* Background visual detail */}
      <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-brand-primary/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-2 text-brand-primary font-mono text-[10px] tracking-widest uppercase mb-2">
            <User size={12} />
            <span>01 // PROFESSIONAL BLUEPRINT</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            About <span className="bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-12 h-1 bg-brand-primary mt-3 rounded-full" />
        </div>

        {/* Bento-grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Story Text Pane - Col Span 7 */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border-l-4 border-brand-primary space-y-6">
              
              <div className="flex items-center gap-2 font-mono text-xs text-brand-primary">
                <Sparkles size={14} />
                <span>PROFILE OBJECTIVE ACTIVE</span>
              </div>

              {/* Story list rendered cleanly */}
              {portfolioOwner.aboutStory.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-gray-300 text-sm sm:text-base leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              {/* Personal quote banner */}
              <div className="bg-white/5 border border-white/5 p-4 rounded-xl font-mono text-xs text-gray-400 italic">
                "By writing elegant code and applying statistical frameworks, I aim to uncover the narrative hidden inside raw data columns."
              </div>
            </div>

            {/* Interest Badges summary */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              <div className="glass-panel p-4 rounded-xl text-center flex flex-col items-center justify-center">
                <FileSpreadsheet className="text-brand-accent mb-2" size={20} />
                <span className="font-display text-[11px] font-semibold text-white">Data Wrangling</span>
              </div>
              <div className="glass-panel p-4 rounded-xl text-center flex flex-col items-center justify-center">
                <Brain className="text-brand-secondary mb-2" size={20} />
                <span className="font-display text-[11px] font-semibold text-white">Machine Learning</span>
              </div>
              <div className="glass-panel p-4 rounded-xl text-center flex flex-col items-center justify-center">
                <Code2 className="text-brand-primary mb-2" size={20} />
                <span className="font-display text-[11px] font-semibold text-white">DB Design</span>
              </div>
              <div className="glass-panel p-4 rounded-xl text-center flex flex-col items-center justify-center">
                <Compass className="text-emerald-400 mb-2" size={20} />
                <span className="font-display text-[11px] font-semibold text-white">Pattern Querying</span>
              </div>
            </div>
          </div>

          {/* Core Values / Standouts Sidebar - Col Span 5 */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            
            <div className="glass-panel p-6 rounded-2xl space-y-6 flex-1 flex flex-col justify-between">
              
              <h3 className="font-mono text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-white/5 pb-2">
                Core Academic Identity
              </h3>

              <div className="space-y-4 flex-1 py-2">
                
                {/* Identity Item 1 */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-primary/10 flex items-center justify-center text-brand-primary shrink-0">
                    <User size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white font-mono uppercase tracking-wide">
                      CURIOUS MINDSET
                    </h4>
                    <p className="text-xs text-gray-400 mt-1">
                      Constantly asking "Why?" behind anomalies in standard outlier data columns.
                    </p>
                  </div>
                </div>

                {/* Identity Item 2 */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-secondary/10 flex items-center justify-center text-brand-secondary shrink-0">
                    <Code2 size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white font-mono uppercase tracking-wide">
                      CSE FOUNDATIONS
                    </h4>
                    <p className="text-xs text-gray-400 mt-1">
                      Synthesizing core software principles, object handling, and network architectures.
                    </p>
                  </div>
                </div>

                {/* Identity Item 3 */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-accent/10 flex items-center justify-center text-brand-accent shrink-0">
                    <Compass size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white font-mono uppercase tracking-wide">
                      DECISION FOCUS
                    </h4>
                    <p className="text-xs text-gray-400 mt-1">
                      Focusing purely on the actionable outcomes of technical reports and charts.
                    </p>
                  </div>
                </div>

              </div>

              {/* Analytical statement banner */}
              <div className="bg-brand-secondary/5 border border-brand-secondary/15 rounded-xl p-4 flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-secondary animate-pulse shrink-0" />
                <p className="text-[11px] text-gray-300 leading-relaxed font-mono">
                  Currently examining Python exploratory frameworks & SQL optimizations.
                </p>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

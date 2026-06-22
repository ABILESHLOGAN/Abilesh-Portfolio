import React from 'react';
import { Compass, Sparkles, Target, Zap, Clock, ArrowUpRight } from 'lucide-react';
import { futureRoadmap } from '../data';

export default function Experience() {
  return (
    <section id="roadmap" className="py-20 relative bg-brand-bg">
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-brand-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-2 text-brand-primary font-mono text-[10px] tracking-widest uppercase mb-2">
            <Target size={12} />
            <span>06 // TRAJECTORY CHRONOLOGY</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Experience <span className="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">&amp; Growth Roadmap</span>
          </h2>
          <div className="w-12 h-1 bg-brand-primary mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Current Focus left sidebar - Span 5 */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border-l-4 border-brand-secondary flex-1 flex flex-col justify-between space-y-6">
              
              <div className="space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-brand-secondary/15 text-brand-secondary font-mono text-[10px] tracking-wider uppercase font-bold">
                  <Clock size={12} className="animate-pulse" />
                  <span>CURRENT ENGIN RUNS</span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
                  Active Professional Focus
                </h3>

                <p className="text-gray-300 text-sm leading-relaxed">
                  "Actively developing practical skills in Data Analytics through academic learning, self-study, and personal projects."
                </p>

                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                  Combining the theoretical rigorous principles of standard **Computer Science Engineering** with technical hands-on database setups and exploratory model tests outside of normal college coursework.
                </p>
              </div>

              {/* Practical checklist values */}
              <div className="space-y-3 pt-2">
                <span className="text-[10px] text-gray-500 block uppercase font-mono tracking-wider">Growth Focus Matrices:</span>
                
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-white uppercase">Self-Guided Work</span>
                    <span className="text-brand-accent font-mono text-[10px]">Active</span>
                  </div>
                  <p className="text-[11px] text-gray-400">1~2 full SQL datasets cleaned and plotted weekly.</p>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-white uppercase">Industry Sync</span>
                    <span className="text-brand-secondary font-mono text-[10px]">Seeking Opportunity</span>
                  </div>
                  <p className="text-[11px] text-gray-400">Preparing core dashboards for upcoming corporate internship roles.</p>
                </div>
              </div>

            </div>
          </div>

          {/* Timeline Milestones - Span 7 */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 flex-grow space-y-8 relative">
              
              <h3 className="font-display text-sm font-bold text-white tracking-wider flex items-center gap-2 border-b border-white/5 pb-2 uppercase font-mono">
                <Zap size={14} className="text-brand-accent" />
                <span>Future Career Roadmap Targets</span>
              </h3>

              {/* Timeline Container */}
              <div className="space-y-6 relative before:absolute before:top-2 before:bottom-2 before:left-2 before:w-0.5 before:bg-white/5">
                {futureRoadmap.map((item, idx) => (
                  <div key={idx} className="relative pl-8 group">
                    {/* Circle timeline dot */}
                    <div className="absolute top-1.5 left-0.5 w-3.5 h-3.5 rounded-full bg-brand-bg border-2 border-brand-accent group-hover:bg-brand-accent transition-colors z-10" />
                    
                    <div className="space-y-1.5">
                      <span className="font-mono text-xs text-brand-accent font-semibold tracking-wide block">
                        {item.period}
                      </span>
                      <ul className="space-y-2">
                        {item.milestones.map((milestone, mIdx) => (
                          <li key={mIdx} className="text-xs text-gray-300 flex items-start gap-2">
                            <span className="w-1 h-1 rounded-full bg-brand-secondary shrink-0 mt-2" />
                            <span>{milestone}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

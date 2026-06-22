import React from 'react';
import { Bookmark, Database, Code2, Sheet, BarChart, Presentation, HelpCircle } from 'lucide-react';
import { certificationsRoadmap } from '../data';

export default function Certifications() {
  
  // Mapping certifications icon statically
  const getCertIcon = (name: string) => {
    switch (name) {
      case 'Database': return <Database className="text-brand-primary" size={20} />;
      case 'Code2': return <Code2 className="text-brand-secondary" size={20} />;
      case 'Sheet': return <Sheet className="text-emerald-400" size={20} />;
      case 'BarChart': return <BarChart className="text-amber-500" size={20} />;
      case 'Presentation': return <Presentation className="text-pink-500" size={20} />;
      default: return <Bookmark className="text-gray-400" size={20} />;
    }
  };

  return (
    <section id="certifications" className="py-20 relative">
      <div className="absolute top-1/4 right-[10%] w-[400px] h-[400px] rounded-full bg-brand-secondary/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-2 text-brand-primary font-mono text-[10px] tracking-widest uppercase mb-2">
            <Bookmark size={12} />
            <span>07 // CREDENTIAL ACCELERATOR</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Learning <span className="bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent">Certifications</span>
          </h2>
          <div className="w-12 h-1 bg-brand-primary mt-3 rounded-full" />
        </div>

        {/* Learning Roadmap Style Grid */}
        <div className="relative border-l-2 border-white/5 pl-6 sm:pl-8 space-y-6 pt-2 pb-2">
          {certificationsRoadmap.map((cert) => {
            const isProgress = cert.status === 'In Progress';
            return (
              <div
                key={cert.name}
                id={`cert-item-${cert.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                className="relative group"
              >
                {/* Node indicator dot */}
                <span className={`absolute -left-[35px] sm:-left-[43px] top-4 w-5 h-5 rounded-full flex items-center justify-center border transition-colors ${
                  isProgress
                    ? 'bg-brand-primary/20 border-brand-primary text-brand-primary animate-pulse'
                    : 'bg-black border-white/20 text-gray-500'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${isProgress ? 'bg-brand-primary' : 'bg-gray-600'}`} />
                </span>

                {/* Main Card */}
                <div className="glass-panel p-5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-white/5 hover:border-brand-primary/20 transition-all duration-300">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/5">
                      {getCertIcon(cert.iconName)}
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold text-white tracking-tight">
                        {cert.name}
                      </h3>
                      <p className="font-mono text-[10px] text-gray-400 mt-0.5">
                        Provider: <strong className="text-gray-300 font-medium">{cert.provider}</strong>
                      </p>
                    </div>
                  </div>

                  {/* Status Badges */}
                  <div className="shrink-0">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[9px] font-bold uppercase tracking-wider ${
                      isProgress
                        ? 'bg-brand-primary/10 text-brand-primary border border-brand-primary/20 animate-pulse'
                        : 'bg-white/5 text-gray-500 border border-white/5'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${isProgress ? 'bg-brand-primary' : 'bg-gray-500'}`} />
                      <span>{cert.status}</span>
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

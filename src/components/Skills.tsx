import React, { useState } from 'react';
import { Server, BarChart3, Code2, BrainCircuit, UserCheck, CheckCircle2, TrendingUp, Sparkles, Filter } from 'lucide-react';
import { skillsData } from '../data';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    { id: 'All', label: 'All Clusters', icon: <Filter size={12} /> },
    { id: 'Database', label: 'Databases', icon: <Server size={12} /> },
    { id: 'Data Analytics', label: 'Data Analytics', icon: <BarChart3 size={12} /> },
    { id: 'Programming', label: 'Programming', icon: <Code2 size={12} /> },
    { id: 'AI Tools', label: 'AI Tools', icon: <BrainCircuit size={12} /> },
    { id: 'Soft Skills', label: 'Soft Skills', icon: <UserCheck size={12} /> }
  ];

  const filteredSkills = selectedCategory === 'All'
    ? skillsData
    : skillsData.filter(skill => skill.category === selectedCategory);

  return (
    <section id="skills" className="py-20 relative">
      <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-brand-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-2 text-brand-primary font-mono text-[10px] tracking-widest uppercase mb-2">
            <Server size={12} />
            <span>03 // INTELLECTUAL CAPITAL</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Skill <span className="bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent">Clusters &amp; Tools</span>
          </h2>
          <div className="w-12 h-1 bg-brand-primary mt-3 rounded-full" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-2 border-b border-white/5">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`skill-filter-${cat.id.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-mono font-medium border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-brand-primary/10 border-brand-primary text-white shadow-md shadow-brand-primary/10'
                    : 'bg-white/5 border-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {cat.icon}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => (
            <div
              key={skill.name}
              id={`skill-card-${skill.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
              className="glass-panel p-5 rounded-2xl flex flex-col justify-between hover:border-white/15 transition-all group duration-300"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <h3 className="font-display text-sm font-bold text-white group-hover:text-brand-primary transition-colors">
                    {skill.name}
                  </h3>
                  <span className="font-mono text-xs text-brand-accent font-semibold px-2 py-0.5 rounded bg-brand-accent/5">
                    {skill.level}%
                  </span>
                </div>

                {skill.description && (
                  <p className="text-gray-400 text-xs leading-relaxed min-h-8">
                    {skill.description}
                  </p>
                )}
              </div>

              {/* Progress Bar Container */}
              <div className="mt-4 space-y-1.5">
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-linear-to-r from-brand-primary to-brand-accent relative transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
                
                <div className="flex items-center justify-between text-[9px] font-mono text-gray-500">
                  <span>FOUNDATION</span>
                  <span>PROFICIENT</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic callout: continuous growth mindset */}
        <div className="mt-12 glass-panel p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-brand-secondary/10 flex items-center justify-center text-brand-secondary grow-0 shrink-0">
              <TrendingUp size={22} className="animate-pulse" />
            </div>
            <div>
              <h4 className="font-display text-sm font-bold text-white tracking-tight">
                Active Continuous Upskilling Blueprint
              </h4>
              <p className="text-xs text-gray-400 mt-1 leading-relaxed max-w-xl">
                As a fast-growing CSE student, I am spending 10+ hours weekly completing analytical tasks, solving algorithm patterns, learning pandas methods, and practicing secure schema creations.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-brand-primary/10 px-3.5 py-2 rounded-xl border border-brand-primary/20 text-brand-primary font-mono text-xs">
            <Sparkles size={14} className="text-brand-accent" />
            <span>Curiosity Driven Learning</span>
          </div>
        </div>

      </div>
    </section>
  );
}

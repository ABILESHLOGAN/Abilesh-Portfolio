import React, { useState } from 'react';
import { GraduationCap, Database, Cpu, Brain, Compass, Code, Sigma, Terminal, ArrowRight, BookOpen, MapPin, Calendar, CheckSquare } from 'lucide-react';
import { portfolioOwner, relevantCoursework } from '../data';

export default function Education() {
  const [selectedCourse, setSelectedCourse] = useState<string | null>('Database Management Systems');

  // Key explanatory text for courses to show professional utility
  const courseExplanations: Record<string, { purpose: string; relevance: string }> = {
    'Database Management Systems': {
      purpose: 'Design relational tables, normal forms, and optimal indexing structures.',
      relevance: 'Essential for running fast, structured SQL retrievals, Joins, and aggregations.'
    },
    'Data Structures & Algorithms': {
      purpose: 'Understanding complex lists, binary trees, sorting algorithms, and complexity analysis.',
      relevance: 'Enables writing clean, optimized exploratory scripts that run efficiently on large memory states.'
    },
    'Artificial Intelligence': {
      purpose: 'Fundamental study of probabilistic reasoning, logic-driven systems, and search state optimizations.',
      relevance: 'Gives the grounding required to understand search parameters and advanced productivity tooling.'
    },
    'Machine Learning Fundamentals': {
      purpose: 'Mathematical study of regression algorithms, clustering models, and classifier structures.',
      relevance: 'Supports predictive modeling, customer clustering, and outcome division on clean profiles.'
    },
    'Software Engineering': {
      purpose: 'Architectural system flows, testing benchmarks, Git version controls, and engineering lifecycles.',
      relevance: 'Aids in collaborating cleanly with professional developer systems and building robust products.'
    },
    'Statistics Fundamentals': {
      purpose: 'Probability distributions, central tendency metrics, variances, hypothesis testing, and correlations.',
      relevance: 'The absolute backbone of Data Analysis! Supports recognizing if trends are mathematically sound or random waves.'
    },
    'Programming Concepts': {
      purpose: 'Logical looping configurations, parameters, functions, and object-oriented paradigms.',
      relevance: 'Forms the baseline needed to write professional Python codes and data scraping workflows.'
    }
  };

  // Helper to map string descriptors to Lucide components
  const getIcon = (name: string) => {
    switch (name) {
      case 'Database': return <Database className="text-brand-primary" size={18} />;
      case 'Cpu': return <Cpu className="text-brand-secondary" size={18} />;
      case 'Brain': return <Brain className="text-brand-accent" size={18} />;
      case 'Compass': return <Compass className="text-emerald-400" size={18} />;
      case 'Code': return <Code className="text-amber-400" size={18} />;
      case 'Sigma': return <Sigma className="text-pink-400" size={18} />;
      case 'Terminal': return <Terminal className="text-indigo-400" size={18} />;
      default: return <BookOpen className="text-gray-400" size={18} />;
    }
  };

  return (
    <section id="education" className="py-20 bg-brand-bg relative">
      <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full bg-brand-secondary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-2 text-brand-primary font-mono text-[10px] tracking-widest uppercase mb-2">
            <GraduationCap size={12} />
            <span>02 // ACADEMIC FOUNDATIONS</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Education <span className="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">&amp; Focus</span>
          </h2>
          <div className="w-12 h-1 bg-brand-primary mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Degree Card Column - Left (Span 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border-t-2 border-brand-primary flex-1 flex flex-col justify-between space-y-6">
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded bg-brand-primary/10 text-brand-primary font-mono text-[10px] tracking-wider uppercase">
                    UNDERGRADUATE DEGREE
                  </span>
                  <span className="text-[11px] font-mono text-gray-500 flex items-center gap-1">
                    <Calendar size={12} />
                    <span>2024 - 2028</span>
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {portfolioOwner.degree}
                </h3>

                <p className="font-mono text-xs text-brand-accent flex items-center gap-1.5 font-medium">
                  <MapPin size={12} />
                  <span>{portfolioOwner.institution}</span>
                </p>

                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                  Deeply investigating computational systems at <strong>AVS Engineering College</strong>. Emphasizing data queries, system schemas, programming patterns, and artificial intelligence models in my active curriculum.
                </p>
              </div>

              {/* Status details banner */}
              <div className="bg-white/5 border border-white/5 rounded-xl p-4 space-y-2 mt-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">Current Standing:</span>
                  <span className="text-white font-mono font-bold">{portfolioOwner.currentYear}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">Major Core:</span>
                  <span className="text-white font-mono">Computer Science</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">Academic Scope:</span>
                  <span className="text-brand-accent font-mono">Databases &amp; ML</span>
                </div>
              </div>

            </div>
          </div>

          {/* Interactive Coursework Column - Right (Span 7) */}
          <div className="lg:col-span-7 flex flex-col space-y-4">
            
            <div className="glass-panel p-6 rounded-2xl space-y-4 flex-1 flex flex-col justify-between">
              
              <div>
                <h4 className="font-display text-lg font-bold text-white tracking-tight flex items-center gap-2">
                  <BookOpen size={18} className="text-brand-accent" />
                  <span>Relevant Coursework Grid</span>
                </h4>
                <p className="text-xs text-gray-400 mt-1">
                  Select any course tab to inspect its direct utility in modern data analyst positions:
                </p>
              </div>

              {/* Grid of Courses */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-2">
                {relevantCoursework.map((course) => {
                  const isSelected = selectedCourse === course.title;
                  return (
                    <button
                      key={course.title}
                      id={`course-tab-${course.title.toLowerCase().replace(/\s+/g, '-')}`}
                      onClick={() => setSelectedCourse(course.title)}
                      className={`text-left p-3.5 rounded-xl border transition-all text-xs flex items-center gap-3 cursor-pointer ${
                        isSelected
                          ? 'bg-brand-primary/15 border-brand-primary text-white font-semibold'
                          : 'bg-white/5 border-white/5 text-gray-300 hover:bg-white/10 hover:border-white/10'
                      }`}
                    >
                      <span className="shrink-0">{getIcon(course.iconName)}</span>
                      <span className="truncate">{course.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Secondary Detail Explainer Panel */}
              {selectedCourse && (
                <div className="mt-2 p-4 rounded-xl bg-brand-primary/5 border border-brand-primary/10 animate-fadeIn space-y-2">
                  <div className="flex items-center gap-1.5 text-brand-accent font-mono text-[10px] tracking-widest uppercase">
                    <CheckSquare size={12} />
                    <span>ANALYST UTILITY MATRIX</span>
                  </div>
                  <h5 className="text-white text-xs font-bold font-mono">
                    {selectedCourse}
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1.5">
                    <div>
                      <span className="text-[10px] text-gray-500 block uppercase font-mono tracking-wider">Course Focus:</span>
                      <p className="text-xs text-gray-400 mt-0.5">{courseExplanations[selectedCourse]?.purpose}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-brand-primary block uppercase font-mono tracking-wider">Relevance for Data Roles:</span>
                      <p className="text-xs text-gray-300 mt-0.5">{courseExplanations[selectedCourse]?.relevance}</p>
                    </div>
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

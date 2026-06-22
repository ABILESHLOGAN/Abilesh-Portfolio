import React, { useState } from 'react';
import { FolderGit2, LineChart, FileText, ChevronRight, Sparkles, Sliders, Layout, TrendingUp, HelpCircle } from 'lucide-react';
import { ResponsiveContainer, LineChart as ReLineChart, Line, BarChart as ReBarChart, Bar, PieChart as RePieChart, Pie, Cell, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { projectsData } from '../data';

export default function Projects() {
  const [activeProject, setActiveProject] = useState<string>('sales-dashboard');
  
  // Interactive Simulator States
  const [salesRegion, setSalesRegion] = useState<string>('All');
  const [studyFactor, setStudyFactor] = useState<string>('study-hours');
  const [segmentFilter, setSegmentFilter] = useState<string>('All');

  // Sales mock data simulator by Region
  const salesMockData: Record<string, { month: string; sales: number; profit: number }[]> = {
    'All': [
      { month: 'Jan', sales: 4000, profit: 1200 },
      { month: 'Feb', sales: 4500, profit: 1400 },
      { month: 'Mar', sales: 5100, profit: 1800 },
      { month: 'Apr', sales: 4800, profit: 1600 },
      { month: 'May', sales: 5900, profit: 2100 },
      { month: 'Jun', sales: 6800, profit: 2500 }
    ],
    'North': [
      { month: 'Jan', sales: 1500, profit: 450 },
      { month: 'Feb', sales: 1800, profit: 540 },
      { month: 'Mar', sales: 2200, profit: 710 },
      { month: 'Apr', sales: 1900, profit: 600 },
      { month: 'May', sales: 2400, profit: 820 },
      { month: 'Jun', sales: 2900, profit: 1050 }
    ],
    'South': [
      { month: 'Jan', sales: 1200, profit: 360 },
      { month: 'Feb', sales: 1400, profit: 420 },
      { month: 'Mar', sales: 1600, profit: 520 },
      { month: 'Apr', sales: 1500, profit: 480 },
      { month: 'May', sales: 1900, profit: 650 },
      { month: 'Jun', sales: 2100, profit: 720 }
    ],
    'East': [
      { month: 'Jan', sales: 1300, profit: 390 },
      { month: 'Feb', sales: 1300, profit: 440 },
      { month: 'Mar', sales: 1300, profit: 570 },
      { month: 'Apr', sales: 1400, profit: 520 },
      { month: 'May', sales: 1600, profit: 630 },
      { month: 'Jun', sales: 1800, profit: 730 }
    ]
  };

  // Student performance correlation mock data (Grade averages grouped by study/sleep ratios)
  const studentPerformanceMockData = {
    'study-hours': [
      { label: '< 2 hrs', Math: 62, Science: 58, Reading: 65 },
      { label: '2-4 hrs', Math: 71, Science: 73, Reading: 72 },
      { label: '4-6 hrs', Math: 82, Science: 85, Reading: 80 },
      { label: '6-8 hrs', Math: 91, Science: 94, Reading: 88 },
      { label: '> 8 hrs', Math: 95, Science: 97, Reading: 92 }
    ],
    'sleep-hours': [
      { label: '< 5 hrs', Math: 59, Science: 60, Reading: 55 },
      { label: '5-6 hrs', Math: 70, Science: 68, Reading: 71 },
      { label: '6-7 hrs', Math: 80, Science: 82, Reading: 79 },
      { label: '7-8 hrs', Math: 88, Science: 89, Reading: 85 },
      { label: '> 8 hrs', Math: 92, Science: 91, Reading: 90 }
    ]
  };

  // Customer Segmentation counts & spend averages
  const customerSegmentationMockData = [
    { name: 'VIP Champions', value: 120, spend: 1850, color: '#3b82f6' },
    { name: 'Loyal Mid-Tier', value: 240, spend: 920, color: '#06b6d4' },
    { name: 'Occasional Spenders', value: 310, spend: 340, color: '#a855f7' },
    { name: 'Slipping/Churn Risk', value: 180, spend: 120, color: '#f43f5e' }
  ];

  const currentProjectIndex = projectsData.findIndex(p => p.id === activeProject);
  const currentProject = projectsData[currentProjectIndex >= 0 ? currentProjectIndex : 0];

  return (
    <section id="projects" className="py-20 relative bg-brand-bg/40">
      <div className="absolute bottom-1/4 right-[5%] w-80 h-80 rounded-full bg-brand-primary/5 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-2 text-brand-primary font-mono text-[10px] tracking-widest uppercase mb-2">
            <Layout size={12} />
            <span>05 // INTELLECTUAL PORTFOLIO</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Learning Projects <span className="bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent">&amp; Sandbox</span>
          </h2>
          <div className="w-12 h-1 bg-brand-primary mt-3 rounded-full" />
        </div>

        {/* Intro */}
        <p className="text-gray-400 text-xs sm:text-sm max-w-xl mb-10 leading-relaxed">
          I am actively constructing my analysis core. Here is my current learning roadmap of upcoming and active projects, along with interactive mock simulator dashboards:
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Projects Selector Left Side - Span 4 */}
          <div className="lg:col-span-4 flex flex-col space-y-3">
            {projectsData.map((project) => {
              const isSelected = activeProject === project.id;
              return (
                <button
                  key={project.id}
                  id={`project-tab-btn-${project.id}`}
                  onClick={() => {
                    setActiveProject(project.id);
                  }}
                  className={`text-left p-4.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-brand-primary/10 border-brand-primary/40 text-white'
                      : 'bg-white/5 border-white/5 text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/10'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${project.status === 'In Progress' ? 'bg-amber-400' : 'bg-indigo-400'}`} />
                      <span className="font-mono text-[9px] uppercase tracking-wide text-gray-500">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="font-display text-xs sm:text-sm font-bold tracking-tight line-clamp-1">
                      {project.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-white/5 text-gray-400">
                      {project.status}
                    </span>
                    <span className="text-brand-accent text-xs flex items-center gap-0.5 font-semibold">
                      <span>Interactive Tab</span>
                      <ChevronRight size={12} />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Project Panel / Sandbox Simulator - Span 8 */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 flex flex-col justify-between h-full space-y-6">
              
              {/* Top Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start border-b border-white/5 pb-5">
                
                {/* Text descriptions */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-1.5">
                    <FolderGit2 size={13} className="text-brand-primary" />
                    <span className="font-mono text-[10px] text-brand-primary uppercase font-bold">PROJECT OUTLINE SPECIFICATION</span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
                    {currentProject.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {currentProject.description}
                  </p>
                  
                  {/* Tools / Tech items */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {currentProject.tools.map(tool => (
                      <span key={tool} className="px-2 py-0.5 rounded bg-white/5 text-gray-300 font-mono text-[9px] border border-white/5">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Expected outcomes checklist */}
                <div className="space-y-2">
                  <span className="text-[10px] text-gray-500 block uppercase font-mono tracking-wider">Learning Objectives:</span>
                  <ul className="space-y-1.5">
                    {currentProject.expectedOutcomes.map((outcome, idx) => (
                      <li key={idx} className="text-xs text-gray-300 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-accent shrink-0 mt-1.5" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* LIVE SIMULATOR WORKGROUND (Recharts Graphics Playground) */}
              <div className="p-4 rounded-xl bg-black/60 border border-white/5 space-y-4">
                
                {/* Simulator controller bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-3">
                  <div className="flex items-center gap-1.5 text-brand-accent font-mono text-[10px] tracking-wider uppercase font-bold">
                    <Sliders size={12} />
                    <span>LOBBY SANDBOX INTERACTIVE GRAPHICS</span>
                  </div>

                  {/* 1. Controller for Sales analysis */}
                  {activeProject === 'sales-dashboard' && (
                    <div className="flex gap-1 bg-white/5 p-1 rounded-lg text-[9px] font-mono">
                      {['All', 'North', 'South', 'East'].map((reg) => (
                        <button
                          key={reg}
                          onClick={() => setSalesRegion(reg)}
                          className={`px-2 py-1 rounded transition-all cursor-pointer ${
                            salesRegion === reg ? 'bg-brand-primary text-white font-bold' : 'text-gray-400 hover:text-white'
                          }`}
                        >
                          {reg}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* 2. Controller for Student Performance */}
                  {activeProject === 'student-performance' && (
                    <div className="flex gap-1 bg-white/5 p-1 rounded-lg text-[9px] font-mono">
                      <button
                        onClick={() => setStudyFactor('study-hours')}
                        className={`px-2 py-1 rounded transition-all cursor-pointer ${
                          studyFactor === 'study-hours' ? 'bg-brand-primary text-white font-bold' : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        Hrs Studied
                      </button>
                      <button
                        onClick={() => setStudyFactor('sleep-hours')}
                        className={`px-2 py-1 rounded transition-all cursor-pointer ${
                          studyFactor === 'sleep-hours' ? 'bg-brand-primary text-white font-bold' : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        Hrs Sleept
                      </button>
                    </div>
                  )}

                  {/* 3. Controller for Customer segmentation */}
                  {activeProject === 'customer-segmentation' && (
                    <div className="flex gap-1 bg-white/5 p-1 rounded-lg text-[9px] font-mono">
                      {['All', 'Heuristics'].map((flt) => (
                        <button
                          key={flt}
                          onClick={() => setSegmentFilter(flt)}
                          className={`px-2 py-1 rounded transition-all pointer-events-none cursor-default ${
                            flt === 'All' ? 'bg-brand-primary text-white font-bold' : 'text-gray-500'
                          }`}
                        >
                          {flt}
                        </button>
                      ))}
                    </div>
                  )}

                </div>

                {/* GRAPH CONTAINER ELEMENT */}
                <div className="h-56 w-full flex items-center justify-center font-mono">
                  
                  {activeProject === 'sales-dashboard' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <ReLineChart data={salesMockData[salesRegion]}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                        <XAxis dataKey="month" stroke="#6b7280" tick={{ fontSize: 10 }} />
                        <YAxis stroke="#6b7280" tick={{ fontSize: 10 }} />
                        <Tooltip
                          contentStyle={{ backgroundColor: '#090d16', borderColor: '#1f2937', borderRadius: '8px' }}
                          labelStyle={{ color: '#9ca3af', fontFamily: 'monospace', fontSize: '10px' }}
                        />
                        <Line type="monotone" dataKey="sales" name="Store Sales" stroke="#4f46e5" strokeWidth={2} activeDot={{ r: 6 }} />
                        <Line type="monotone" dataKey="profit" name="Net Profit" stroke="#06b6d4" strokeWidth={2} />
                      </ReLineChart>
                    </ResponsiveContainer>
                  )}

                  {activeProject === 'student-performance' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <ReBarChart data={studentPerformanceMockData[studyFactor as 'study-hours' | 'sleep-hours']}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                        <XAxis dataKey="label" stroke="#6b7280" tick={{ fontSize: 10 }} />
                        <YAxis stroke="#6b7280" tick={{ fontSize: 10 }} />
                        <Tooltip
                          contentStyle={{ backgroundColor: '#090d16', borderColor: '#1f2937', borderRadius: '8px' }}
                          labelStyle={{ color: '#9ca3af', fontFamily: 'monospace', fontSize: '10px' }}
                        />
                        <Bar dataKey="Math" name="Math Grades" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="Science" name="Science Grades" fill="#a855f7" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="Reading" name="Reading Grades" fill="#ec4899" radius={[4, 4, 0, 0]} />
                      </ReBarChart>
                    </ResponsiveContainer>
                  )}

                  {activeProject === 'customer-segmentation' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full h-full items-center">
                      {/* Pie chart representing divisions */}
                      <div className="h-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <RePieChart>
                            <Pie
                              data={customerSegmentationMockData}
                              cx="50%"
                              cy="50%"
                              innerRadius={45}
                              outerRadius={70}
                              paddingAngle={5}
                              dataKey="value"
                            >
                              {customerSegmentationMockData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip
                              contentStyle={{ backgroundColor: '#090d16', borderColor: '#1f2937', borderRadius: '8px' }}
                              itemStyle={{ fontSize: '11px' }}
                            />
                          </RePieChart>
                        </ResponsiveContainer>
                      </div>

                      {/* Segments details indicator panel */}
                      <div className="space-y-2 select-all">
                        {customerSegmentationMockData.map((item) => (
                          <div key={item.name} className="flex items-center justify-between text-[10px] border-b border-white/5 pb-1">
                            <div className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                              <span className="text-white font-medium">{item.name}</span>
                            </div>
                            <span className="text-gray-400 font-mono">avg ${item.spend}/mo</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>

                {/* Explanation text on dynamic outcomes */}
                <div className="text-[10px] text-gray-500 italic border-t border-white/5 pt-2 flex items-center justify-between">
                  <span>NOTE: The charts demonstrate predictive correlations using simulated inputs.</span>
                  <span>SQL-COMPILED: YES</span>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

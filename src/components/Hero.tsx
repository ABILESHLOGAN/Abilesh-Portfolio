import React, { useState, useEffect, useRef } from 'react';
import { Download, Mail, Linkedin, Github, ArrowRight, Sparkles, TrendingUp, Cpu, Database } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioOwner } from '../data';

export default function Hero() {
  const [downloading, setDownloading] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Background visual effect: interactive data network/particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles: { x: number; y: number; vx: number; vy: number; radius: number; alpha: number }[] = [];
    const count = Math.min(60, Math.floor((width * height) / 15000));

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.2
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    // Track mouse coordinates for subtle attraction
    let mouse = { x: -1000, y: -1000 };
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const parent = canvas.parentElement;
    if (parent) {
      parent.addEventListener('mousemove', handleMouseMove);
      parent.addEventListener('mouseleave', handleMouseLeave);
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw mathematical digital grid lines
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.03)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw connection lines
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < 120) {
            ctx.strokeStyle = `rgba(168, 85, 247, ${0.12 * (1 - dist / 120)})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Draw connection to mouse
      if (mouse.x > 0) {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const dist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          if (dist < 150) {
            ctx.strokeStyle = `rgba(6, 182, 212, ${0.25 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // Draw and update particles
      for (const p of particles) {
        ctx.fillStyle = `rgba(59, 130, 246, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Extra subtle pulse on select glow nodes
        if (p.radius > 2.5) {
          ctx.strokeStyle = 'rgba(6, 182, 212, 0.15)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius + 3 * Math.sin(Date.now() / 400), 0, Math.PI * 2);
          ctx.stroke();
        }

        // Kinetic motion
        p.x += p.vx;
        p.y += p.vy;

        // Boundaries
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (parent) {
        parent.removeEventListener('mousemove', handleMouseMove);
        parent.removeEventListener('mouseleave', handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleResumeDownload = () => {
    setDownloading(true);
    // Mimic standard high fidelity resume preparation downflow
    setTimeout(() => {
      setDownloading(false);
      
      // We will construct a styled text representation or structured JSON file of his resume and prompt a virtual download
      const resumeContent = `=====================================================
ABILESH L. - COMPUTER SCIENCE & ASPIRED DATA ANALYST
=====================================================
Email: ${portfolioOwner.email}
LinkedIn: ${portfolioOwner.linkedin}
GitHub: ${portfolioOwner.github}
College: ${portfolioOwner.institution}
Degree: ${portfolioOwner.degree} (Third Year Student)

SUMMARY:
A highly motivated Computer Science and Engineering student at AVS Engineering College with an active passion for Data Analytics, Artificial Intelligence, and technology. Focused on turning complex data structures into visually transparent, optimized business insights.

EXPERIENCE:
Data Analytics & Engineering self projects (Sales Analysis, Customer Clusters, and Academic Trackers)

TECHNICAL STACKS:
- Databases: SQL (Standard Queries, Base Normalization & ER structures)
- Analytics: Data cleaning, exploratory analysis (EDA), data visualization metrics
- Programming: Python (Pandas, NumPy, Matplotlib)
- AI Toolkits: Google AI Studio, ChatGPT LLM interfaces

CERTIFICATIONS:
SQL for Data Analytics (In Progress), Python for Data Analysis (In Progress)

DOWNLOADED FROM ONLINE WEBSITE:
Completed June 2026.
=====================================================`;

      const blob = new Blob([resumeContent], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Abilesh_L_Data_Analyst_Resume.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }, 1200);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex items-center overflow-hidden"
    >
      {/* Canvas background for nodes */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Decorative Radial Orbs for Tech Atmosphere */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-brand-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/10 w-[400px] h-[400px] rounded-full bg-brand-secondary/10 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Copy - Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Seeking Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary font-mono text-[11px] tracking-wider uppercase">
              <Sparkles size={12} className="animate-spin duration-3000" />
              <span>DATA ANALYTICS PRACTITIONER</span>
            </div>

            {/* Glowing Tagline Header */}
            <div className="space-y-2">
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-none">
                Hi, I'm <span className="bg-gradient-to-r from-brand-primary via-cyan-400 to-brand-secondary bg-clip-text text-transparent">{portfolioOwner.name}</span>
              </h1>
              <p className="font-display text-lg sm:text-xl md:text-2xl font-semibold text-gray-200 mt-2">
                {portfolioOwner.role}
              </p>
            </div>

            {/* Main Tagline */}
            <p className="text-gray-400 text-sm sm:text-base max-w-xl leading-relaxed">
              "{portfolioOwner.tagline}"
            </p>

            {/* Interactive Analytical Metrics Grid for Hero */}
            <div className="grid grid-cols-3 gap-4 w-full max-w-md py-4 font-mono">
              <div className="glass-panel p-3.5 rounded-xl border-l-2 border-brand-primary">
                <span className="block text-xl font-bold text-white">3rd</span>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest">Year CSE</span>
              </div>
              <div className="glass-panel p-3.5 rounded-xl border-l-2 border-brand-accent">
                <span className="block text-xl font-bold text-white">3+</span>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest">Analytics Projects</span>
              </div>
              <div className="glass-panel p-3.5 rounded-xl border-l-2 border-brand-secondary">
                <span className="block text-xl font-bold text-white">5+</span>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest">Roadmap skills</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full pt-2">
              <button
                onClick={handleResumeDownload}
                disabled={downloading}
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-primary to-brand-accent hover:from-brand-primary/90 hover:to-brand-accent/90 text-white text-xs font-semibold px-6 py-3.5 rounded-xl transition-all shadow-md shadow-brand-primary/25 group w-full sm:w-auto cursor-pointer"
              >
                <Download size={14} className={`${downloading ? 'animate-bounce' : 'group-hover:-translate-y-0.5 transition-transform'}`} />
                <span>{downloading ? 'Compiling Resume...' : 'Download Resume'}</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 glass-panel hover:bg-white/10 text-white border border-white/10 px-6 py-3.5 rounded-xl text-xs font-semibold transition-all w-full sm:w-auto"
              >
                <span>Let's Connect</span>
                <ArrowRight size={14} className="text-brand-accent" />
              </a>
            </div>

            {/* Social Media Anchors */}
            <div className="flex items-center gap-4 pt-4 border-t border-white/5 w-full">
              <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">CONNECT SECURELY:</span>
              <div className="flex items-center gap-3">
                <a
                  href={portfolioOwner.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-primary/20 hover:border-brand-primary/35 transition-all shadow"
                  title="LinkedIn Profile"
                >
                  <Linkedin size={15} />
                </a>
                <a
                  href={portfolioOwner.github}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-secondary/20 hover:border-brand-secondary/35 transition-all shadow"
                  title="GitHub Profile"
                >
                  <Github size={15} />
                </a>
                <a
                  href={`mailto:${portfolioOwner.email}`}
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-accent/20 hover:border-brand-accent/35 transition-all shadow"
                  title="Direct Email"
                >
                  <Mail size={15} />
                </a>
              </div>
            </div>
          </div>

          {/* Futuristic Profile Column - Right Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative">
              {/* Outer Decorative Rings */}
              <div className="absolute inset-0 rounded-full border border-dashed border-brand-primary/20 animate-spin duration-30000 pointer-events-none" />
              <div className="absolute -inset-4 rounded-full border border-dotted border-brand-secondary/15 animate-spin duration-20000 pointer-events-none" />
              
              {/* Spinning Analytics Frame */}
              <div className="absolute inset-x-0 -top-6 mx-auto w-fit text-[9px] font-mono text-brand-primary bg-brand-primary/10 px-2 py-0.5 rounded border border-brand-primary/20 select-none">
                SYS.NODE_ID: 0xABI2026
              </div>

              {/* Glowing Profile Frame */}
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-84 md:h-84 rounded-2xl glass-panel p-3 overflow-hidden border border-white/15 shadow-2xl flex items-center justify-center">
                
                {/* Embedded dynamic HUD metrics */}
                <div className="absolute top-2 left-3 font-mono text-[8px] text-gray-400">
                  ENGIN: ACTIVE
                </div>
                <div className="absolute bottom-2 right-3 font-mono text-[8px] text-brand-accent flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-ping" />
                  <span>MATRIX: READY</span>
                </div>

                {/* Profile Hologram Canvas */}
                <div className="relative w-full h-full bg-brand-bg rounded-lg border border-white/5 flex flex-col items-center justify-center p-6 text-center group overflow-hidden">
                  
                  {/* Decorative digital scan lines */}
                  <div className="absolute inset-0 bg-linear-to-b from-brand-primary/0 via-brand-accent/5 to-brand-primary/0 bg-300% animate-[shimmer_8s_infinite] pointer-events-none" />
                  
                  {/* Animated tech visualization inside avatar slot */}
                  <div className="relative mb-4 w-28 h-28 rounded-full bg-gradient-to-tr from-brand-primary/20 via-cyan-500/10 to-brand-secondary/20 flex items-center justify-center border border-white/10 shadow-inner">
                    <Database size={42} className="text-brand-accent animate-pulse" />
                    
                    {/* Small orbital code symbol */}
                    <div className="absolute w-8 h-8 rounded-full bg-brand-bg border border-brand-secondary flex items-center justify-center -bottom-1 -right-1 text-brand-secondary">
                      <Cpu size={12} className="animate-spin duration-5000" />
                    </div>
                  </div>

                  <h3 className="font-display text-lg font-bold text-white tracking-tight">
                    Abilesh.L
                  </h3>
                  <p className="font-mono text-xs text-brand-primary mt-1">
                    CSE Student
                  </p>
                  
                  {/* Decorative chart indicators */}
                  <div className="w-full mt-5 space-y-1">
                    <div className="flex justify-between items-center text-[9px] text-gray-500 font-mono">
                      <span>DATA EXPLORATION</span>
                      <span className="text-brand-accent">90%</span>
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className="w-[90%] h-full bg-gradient-to-r from-brand-primary to-brand-accent rounded-full" />
                    </div>
                  </div>

                  <div className="w-full mt-2.5 space-y-1">
                    <div className="flex justify-between items-center text-[9px] text-gray-500 font-mono">
                      <span>ALGORITHMIC THINKING</span>
                      <span className="text-brand-secondary">85%</span>
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className="w-[85%] h-full bg-gradient-to-r from-brand-accent to-brand-secondary rounded-full" />
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

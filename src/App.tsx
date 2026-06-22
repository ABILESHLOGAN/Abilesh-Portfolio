import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Journey from './components/Journey';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import { portfolioOwner } from './data';
import { Mail, Linkedin, Github } from 'lucide-react';

export default function App() {
  return (
    <div id="app-viewport" className="min-h-screen bg-brand-bg text-gray-200 overflow-x-hidden selection:bg-brand-primary/30 selection:text-white">
      {/* Dynamic Nav Header */}
      <Header />

      {/* Main Sections Body */}
      <main className="relative">
        <Hero />
        <About />
        <Education />
        <Journey />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>

      {/* Humble, Clean Corporate Footer */}
      <footer id="app-footer" className="bg-black/80 border-t border-white/5 py-10 relative z-10 font-mono text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Branding details */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-1.5">
              <span className="font-display font-extrabold text-sm text-white tracking-wide">
                {portfolioOwner.name} . 2026
              </span>
              <span className="text-[10px] text-gray-500 uppercase tracking-widest">
                Computer Science Undergraduate &amp; Data Analyst Portfolio
              </span>
            </div>

            {/* Quick social redirects */}
            <div className="flex items-center gap-4">
              <a
                href={portfolioOwner.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-gray-500 hover:text-brand-primary transition-colors p-1"
                title="LinkedIn Network"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={portfolioOwner.github}
                target="_blank"
                rel="noreferrer"
                className="text-gray-500 hover:text-brand-secondary transition-colors p-1"
                title="GitHub Cluster"
              >
                <Github size={16} />
              </a>
              <a
                href={`mailto:${portfolioOwner.email}`}
                className="text-gray-500 hover:text-brand-accent transition-colors p-1"
                title="Email Coordinates"
              >
                <Mail size={16} />
              </a>
            </div>

            {/* Technical Stamp */}
            <div className="text-[10px] text-gray-600 text-center md:text-right">
              <span>DEPLOYED SECURELY ON CLOUD CONTAINER RECON</span>
            </div>

          </div>
        </div>
      </footer>
    </div>
  );
}

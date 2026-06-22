import React, { useState } from 'react';
import { Mail, Linkedin, Github, Send, Terminal, ShieldCheck, HelpCircle } from 'lucide-react';
import { portfolioOwner } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [simulatedLogs, setSimulatedLogs] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Simulated Submission with beautiful real-looking logs
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitting(true);
    setSimulatedLogs([
      'INIT: Connecting to secure API Gateway route /api/contact/v1...',
      'LOG: Framing JSON parameters...',
      `LOG: Payload values: { sender: "${formData.name}", origin: "${formData.email}" }`
    ]);

    // Stage 2 log
    setTimeout(() => {
      setSimulatedLogs(prev => [
        ...prev,
        'DATA: Running regular expression schema cleanups ... [PASSED]',
        'DATA: Formatting UTF-8 body arrays...'
      ]);
    }, 600);

    // Stage 3 finish log
    setTimeout(() => {
      setSimulatedLogs(prev => [
        ...prev,
        'AUTH: Handshaking secure channel TLS 1.3... [OK]',
        'POST: Dispatching secure packet... STATUS [200 OK]',
        'INIT: Success caching confirmation token locally!'
      ]);
      setSubmitting(false);
      setSubmitted(true);
      // Reset after submission
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 relative bg-brand-bg/60">
      <div className="absolute top-1/2 left-1/4 w-[350px]. h-[350px] rounded-full bg-brand-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-2 text-brand-primary font-mono text-[10px] tracking-widest uppercase mb-2">
            <Mail size={12} />
            <span>08 // SECURE CHANNEL HANDSHAKE</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Let's <span className="bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent">Connect</span>
          </h2>
          <div className="w-12 h-1 bg-brand-primary mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Contact Coordinates left column - Span 5 */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            <div className="space-y-6">
              <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
                Get In Touch
              </h3>
              
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                "{portfolioOwner.message}"
              </p>
            </div>

            {/* Coordinate Cards */}
            <div className="space-y-4">
              
              {/* Email */}
              <a
                href={`mailto:${portfolioOwner.email}`}
                className="glass-panel p-4 rounded-xl flex items-center gap-4 border border-white/5 hover:border-brand-primary/20 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-lg bg-brand-primary/10 group-hover:bg-brand-primary/15 flex items-center justify-center text-brand-primary shrink-0 transition-colors">
                  <Mail size={18} />
                </div>
                <div className="truncate">
                  <span className="block text-[10px] font-mono text-gray-500 uppercase tracking-widest leading-none">EMAIL ABILESH</span>
                  <span className="text-xs sm:text-sm text-gray-200 font-semibold truncate block mt-1">{portfolioOwner.email}</span>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href={portfolioOwner.linkedin}
                target="_blank"
                rel="noreferrer"
                className="glass-panel p-4 rounded-xl flex items-center gap-4 border border-white/5 hover:border-brand-primary/20 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-lg bg-brand-accent/10 group-hover:bg-brand-accent/15 flex items-center justify-center text-brand-accent shrink-0 transition-colors">
                  <Linkedin size={18} />
                </div>
                <div>
                  <span className="block text-[10px] font-mono text-gray-500 uppercase tracking-widest leading-none">LINKEDIN NETWORK</span>
                  <span className="text-xs sm:text-sm text-gray-200 font-semibold block mt-1">Abilesh L Data Analyst</span>
                </div>
              </a>

              {/* GitHub */}
              <a
                href={portfolioOwner.github}
                target="_blank"
                rel="noreferrer"
                className="glass-panel p-4 rounded-xl flex items-center gap-4 border border-white/5 hover:border-brand-primary/20 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-lg bg-brand-secondary/10 group-hover:bg-brand-secondary/15 flex items-center justify-center text-brand-secondary shrink-0 transition-colors">
                  <Github size={18} />
                </div>
                <div>
                  <span className="block text-[10px] font-mono text-gray-500 uppercase tracking-widest leading-none">GITHUB CLUSTER</span>
                  <span className="text-xs sm:text-sm text-gray-200 font-semibold block mt-1">Abilesh-cs</span>
                </div>
              </a>

            </div>

            {/* Secure data badge */}
            <div className="p-4 rounded-xl bg-brand-primary/5 border border-brand-primary/10 flex items-center gap-3">
              <ShieldCheck size={20} className="text-brand-accent shrink-0 animate-pulse" />
              <p className="text-[10px] sm:text-xs text-gray-400 leading-normal font-mono select-none">
                Data pipeline configured natively. Inputs are isolated locally within standard secure sandbox targets.
              </p>
            </div>

          </div>

          {/* Secure Contact Form right column - Span 7 */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 flex-col h-full space-y-6">
              
              {!submitted && simulatedLogs.length === 0 ? (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Name */}
                    <div className="space-y-1">
                      <label htmlFor="contact-name" className="text-[10px] text-gray-400 font-mono uppercase tracking-widest">Name</label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-white/5 border border-white/5 focus:border-brand-primary focus:bg-white/10 text-white rounded-xl px-4 py-3 text-xs outline-none transition-all placeholder-gray-500 font-sans"
                        placeholder="John Doe"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label htmlFor="contact-email" className="text-[10px] text-gray-400 font-mono uppercase tracking-widest">Email Address</label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-white/5 border border-white/5 focus:border-brand-primary focus:bg-white/10 text-white rounded-xl px-4 py-3 text-xs outline-none transition-all placeholder-gray-500 font-sans"
                        placeholder="john@example.com"
                      />
                    </div>

                  </div>

                  {/* Subject */}
                  <div className="space-y-1">
                    <label htmlFor="contact-subject" className="text-[10px] text-gray-400 font-mono uppercase tracking-widest">Subject (Optional)</label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={e => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-white/5 border border-white/5 focus:border-brand-primary focus:bg-white/10 text-white rounded-xl px-4 py-3 text-xs outline-none transition-all placeholder-gray-500 font-sans"
                      placeholder="Collaboration opportunity / Feedback"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label htmlFor="contact-message" className="text-[10px] text-gray-400 font-mono uppercase tracking-widest">Message Payload</label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-white/5 border border-white/5 focus:border-brand-primary focus:bg-white/10 text-white rounded-xl px-4 py-3 text-xs outline-none transition-all placeholder-gray-500 font-sans resize-none"
                      placeholder="Hi Abilesh, I viewed your portfolio and would like to connect to discuss..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    id="submit-contact-form"
                    type="submit"
                    className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-primary to-brand-accent hover:from-brand-primary/95 hover:to-brand-accent/95 text-white font-semibold text-xs py-3.5 px-6 rounded-xl transition-all shadow shadow-brand-primary/20 cursor-pointer"
                  >
                    <Send size={13} />
                    <span>Deploy Message Cargo</span>
                  </button>

                </form>
              ) : (
                /* Dynamic Telemetry Terminal view upon submitting */
                <div className="space-y-4">
                  <div className="bg-black/90 border border-white/15 rounded-xl overflow-hidden font-mono text-xs text-gray-300">
                    
                    {/* Header bar */}
                    <div className="bg-white/5 px-4 py-2 border-b border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                        <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                      </div>
                      <span className="text-[9px] text-gray-500">telemetry_log_inbound.sh</span>
                    </div>

                    {/* Console commands outputs */}
                    <div className="p-4 space-y-2 min-h-[220px]">
                      {simulatedLogs.map((log, idx) => (
                        <p key={idx} className="leading-relaxed">
                          <span className="text-gray-500">&gt; </span>
                          <span className={`${log.includes('STATUS [200 OK]') || log.includes('Success') ? 'text-emerald-400 font-bold' : ''}`}>
                            {log}
                          </span>
                        </p>
                      ))}
                      
                      {/* Spinning indicator if submitting */}
                      {submitting && (
                        <div className="flex items-center gap-2 text-brand-accent animate-pulse mt-2 pt-1 border-t border-white/5">
                          <Terminal size={12} className="animate-spin" />
                          <span>Streaming logs...</span>
                        </div>
                      )}
                    </div>

                  </div>

                  {/* Sincere thanks card once submitted */}
                  {submitted && (
                    <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-2 animate-fadeIn">
                      <h4 className="text-sm font-bold text-emerald-400 font-display">
                        Submission Successfully Registered!
                      </h4>
                      <p className="text-xs text-gray-300">
                        Thank you! Your simulated message log was processed seamlessly. I will review it and get back to your email coordinates as soon as possible.
                      </p>
                      <button
                        onClick={() => {
                          setSubmitted(false);
                          setSimulatedLogs([]);
                        }}
                        className="mt-2 text-[10px] font-mono text-brand-primary hover:underline hover:text-brand-accent outline-none cursor-pointer"
                      >
                        [ SEND ANOTHER MESSAGE ]
                      </button>
                    </div>
                  )}

                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

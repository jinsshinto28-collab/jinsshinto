import React, { useState, useEffect } from 'react';
import { ShieldCheck, Download, Mail, Terminal, GraduationCap, Building, Award, UserCheck, Github, Linkedin } from 'lucide-react';
import { personalInfo, statsData } from '../data/portfolioData';

const Hero = ({ onOpenResume }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const roles = personalInfo.typingRoles;
    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && charIndex < currentRole.length) {
      timeout = setTimeout(() => setCharIndex(charIndex + 1), 90);
    } else if (!isDeleting && charIndex === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex(charIndex - 1), 45);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  const currentTypingText = personalInfo.typingRoles[roleIndex].substring(0, charIndex);

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden cyber-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center md:text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-cyan-500/30 text-cyan-400 text-xs sm:text-sm font-mono tracking-wide">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>⚡ Cyber Security Enthusiast & BCA Scholar</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-poppins font-extrabold tracking-tight text-white leading-tight">
              Hi, I'm <span className="text-gradient">{personalInfo.name}</span>
            </h1>

            <div className="text-xl sm:text-2xl font-poppins font-semibold text-cyan-400 flex items-center justify-center md:justify-start gap-2 h-10">
              <span>&gt;</span>
              <span className="font-mono text-cyan-300">{currentTypingText}</span>
              <span className="w-2 h-6 bg-cyan-400 animate-pulse"></span>
            </div>

            <p className="text-slate-400 text-base sm:text-lg max-w-2xl leading-relaxed">
              {personalInfo.bio}
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
              <button
                onClick={onOpenResume}
                className="glow-btn bg-gradient-blue text-white px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base flex items-center gap-2 shadow-xl shadow-blue-600/30"
              >
                <Download className="w-5 h-5" />
                <span>Download Resume</span>
              </button>
              
              <a
                href="#contact"
                className="glass-panel hover:bg-slate-800/80 text-white px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base flex items-center gap-2 border border-slate-700 transition-all"
              >
                <Mail className="w-5 h-5 text-cyan-400" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Icons Row */}
            <div className="flex items-center justify-center md:justify-start gap-4 pt-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl glass-panel border border-slate-800 text-slate-400 hover:text-cyan-400 flex items-center justify-center transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl glass-panel border border-slate-800 text-slate-400 hover:text-cyan-400 flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="w-10 h-10 rounded-xl glass-panel border border-slate-800 text-slate-400 hover:text-cyan-400 flex items-center justify-center transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-800/80">
              {statsData.map((stat, idx) => (
                <div key={idx} className="glass-panel p-4 rounded-xl text-center md:text-left">
                  <div className="text-2xl sm:text-3xl font-poppins font-bold text-cyan-400">
                    {stat.value}{stat.suffix}
                  </div>
                  <div className="text-xs text-slate-400 font-medium uppercase tracking-wider mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Profile Card HUD */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="glass-panel rounded-2xl p-6 relative z-10 border border-slate-700/60 shadow-2xl">
                
                <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                    <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
                  </div>
                  <div className="text-xs font-mono text-cyan-400 flex items-center gap-1.5 bg-slate-900/60 px-3 py-1 rounded-md border border-cyan-500/20">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>sec_profile.sys</span>
                  </div>
                </div>

                <div className="relative mb-6 rounded-xl overflow-hidden bg-slate-900/90 border border-slate-800 p-6 flex flex-col items-center text-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-600 via-cyan-500 to-indigo-600 p-1 shadow-xl shadow-cyan-500/30 mb-4 flex items-center justify-center">
                    <UserCheck className="w-12 h-12 text-cyan-300" />
                  </div>
                  <h3 className="text-xl font-poppins font-bold text-white">{personalInfo.name}</h3>
                  <p className="text-xs text-cyan-400 font-mono mt-1">BCA Student & Cyber Learner</p>
                </div>

                <div className="space-y-3 text-xs font-mono text-slate-300">
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                    <span className="text-slate-400 flex items-center gap-1.5"><GraduationCap className="w-4 h-4 text-cyan-400" /> Degree:</span>
                    <span className="text-white font-semibold">BCA (MG University)</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                    <span className="text-slate-400 flex items-center gap-1.5"><Building className="w-4 h-4 text-blue-400" /> College:</span>
                    <span className="text-white font-semibold">DIST, Angamaly</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                    <span className="text-slate-400 flex items-center gap-1.5"><Award className="w-4 h-4 text-cyan-400" /> Internship:</span>
                    <span className="text-cyan-400 font-semibold">SMEC Technologies</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;

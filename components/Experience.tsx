'use client';

import React from 'react';
import { History } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="badge-cyber mb-3"><History className="w-4 h-4" /> MILESTONES</div>
          <h2 className="text-3xl sm:text-4xl font-poppins font-bold text-white tracking-tight">
            Experience & <span className="text-gradient">Future Goals</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-400 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-6 glass-panel rounded-3xl p-8 border border-slate-800 relative hover:border-cyan-500/40 transition-all">
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl font-poppins font-extrabold text-cyan-400">2026</span>
              <span className="bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 px-3 py-1 rounded-full text-xs font-mono">Completed Internship</span>
            </div>
            <h3 className="text-xl font-poppins font-bold text-white">Cyber Security & Networking Internship</h3>
            <p className="text-sm text-cyan-400 font-medium mt-1">SMEC Technologies Pvt Ltd</p>
            <p className="text-slate-300 text-sm mt-3 leading-relaxed">
              Successfully completed intensive hands-on industrial training focused on IP subnetting, network troubleshooting, hardware crimping, and routing protocols.
            </p>
          </div>

          <div className="lg:col-span-6 glass-panel rounded-3xl p-8 border border-slate-800 relative hover:border-blue-500/40 transition-all bg-gradient-to-br from-blue-950/30 to-cyan-950/30">
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl font-poppins font-extrabold text-blue-400">FUTURE GOAL</span>
              <span className="bg-blue-500/10 text-blue-300 border border-blue-500/30 px-3 py-1 rounded-full text-xs font-mono">Career Vision</span>
            </div>
            <h3 className="text-xl font-poppins font-bold text-white">Software Developer & Cyber Security Analyst</h3>
            <p className="text-sm text-blue-400 font-medium mt-1">Industry Professional & Security Specialist</p>
            <p className="text-slate-300 text-sm mt-3 leading-relaxed">
              Aspiring to design secure software applications, analyze network vulnerabilities, and lead modern software engineering projects with high reliability and zero-trust security standards.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;

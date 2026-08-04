'use client';

import React from 'react';
import { GraduationCap } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 relative bg-slate-950/40 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="badge-cyber mb-3"><GraduationCap className="w-4 h-4" /> ACADEMIC JOURNEY</div>
          <h2 className="text-3xl sm:text-4xl font-poppins font-bold text-white tracking-tight">
            Education <span className="text-gradient">Timeline</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-400 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="timeline-container max-w-4xl mx-auto py-4">
          <div className="relative pl-10 md:pl-0 mb-12 group">
            <div className="md:grid md:grid-cols-2 md:gap-12 items-center">
              
              <div className="md:text-right">
                <div className="glass-panel p-6 rounded-2xl border border-slate-800 relative hover:border-cyan-500/50 transition-all">
                  <span className="inline-block bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 px-3 py-1 rounded-full text-xs font-mono mb-3">Degree Program</span>
                  <h3 className="text-xl font-poppins font-bold text-white">Bachelor of Computer Applications (BCA)</h3>
                  <p className="text-cyan-400 font-semibold text-sm mt-1">De Paul Institute of Science and Technology (DIST)</p>
                  <p className="text-xs text-slate-400 mt-1 font-mono">Affiliated to Mahatma Gandhi University (MG University)</p>
                  <p className="text-slate-300 text-sm mt-4 leading-relaxed">
                    Specializing in computer software, database management systems, cyber security principles, data structures, and computer networking architectures.
                  </p>
                </div>
              </div>

              <div className="absolute left-0 md:left-1/2 top-6 -translate-x-1/2 w-8 h-8 rounded-full bg-[#0B1120] border-2 border-cyan-400 flex items-center justify-center shadow-lg shadow-cyan-500/50 group-hover:scale-125 transition-transform z-10">
                <div className="w-3 h-3 rounded-full bg-cyan-400 animate-ping"></div>
              </div>

              <div className="hidden md:block pl-6">
                <span className="text-2xl font-poppins font-extrabold text-slate-500 group-hover:text-cyan-400 transition-colors">BCA Undergraduate</span>
                <p className="text-xs font-mono text-slate-400 mt-1">MG University Affiliated Curriculum</p>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Education;

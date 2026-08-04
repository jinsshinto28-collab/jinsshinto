import React from 'react';
import { History } from 'lucide-react';
import { experienceTimeline } from '../data/portfolioData';

const Experience = () => {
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
          {experienceTimeline.map((item, idx) => (
            <div
              key={idx}
              className={`lg:col-span-6 glass-panel rounded-3xl p-8 border border-slate-800 relative hover:border-cyan-500/40 transition-all ${
                idx === 1 ? 'bg-gradient-to-br from-blue-950/30 to-cyan-950/30' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className={`text-2xl font-poppins font-extrabold ${idx === 0 ? 'text-cyan-400' : 'text-blue-400'}`}>
                  {item.year}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-mono border ${
                  idx === 0
                    ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
                    : 'bg-blue-500/10 text-blue-300 border-blue-500/30'
                }`}>
                  {item.status}
                </span>
              </div>

              <h3 className="text-xl font-poppins font-bold text-white">{item.title}</h3>
              <p className={`text-sm font-medium mt-1 ${idx === 0 ? 'text-cyan-400' : 'text-blue-400'}`}>
                {item.company}
              </p>
              <p className="text-slate-300 text-sm mt-3 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;

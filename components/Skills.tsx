'use client';

import React from 'react';
import { Code2, Terminal, HeartHandshake, MessageSquare, Puzzle, Users, Compass, RefreshCw, Clock } from 'lucide-react';

const Skills: React.FC = () => {
  const techSkills = [
    { name: 'HTML5', pct: '95%' },
    { name: 'CSS3 & Responsive Layouts', pct: '90%' },
    { name: 'JavaScript (ES6+)', pct: '85%' },
    { name: 'Networking & Subnetting', pct: '90%' },
    { name: 'Cyber Security Fundamentals', pct: '85%' },
    { name: 'Python Programming', pct: '80%' },
    { name: 'C / C++', pct: '85%' },
    { name: 'SQL, Git & Windows Admin', pct: '88%' },
  ];

  return (
    <section id="skills" className="py-24 relative bg-slate-950/40 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="badge-cyber mb-3"><Code2 className="w-4 h-4" /> EXPERTISE & TOOLS</div>
          <h2 className="text-3xl sm:text-4xl font-poppins font-bold text-white tracking-tight">
            Technical & Soft <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-400 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-7 space-y-6 glass-panel rounded-3xl p-8 border border-slate-800">
            <h3 className="text-xl font-poppins font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-4">
              <Terminal className="w-5 h-5 text-cyan-400" /> Technical Skills
            </h3>

            <div className="space-y-4 pt-2">
              {techSkills.map((skill, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium text-slate-200">{skill.name}</span>
                    <span className="text-cyan-400 font-mono font-semibold">{skill.pct}</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full transition-all duration-1000"
                      style={{ width: skill.pct }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6 glass-panel rounded-3xl p-8 border border-slate-800 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-poppins font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-4 mb-6">
                <HeartHandshake className="w-5 h-5 text-blue-400" /> Soft Skills
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div className="glass-panel p-4 rounded-xl border border-slate-800 hover:border-cyan-400/50 transition-all flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">Communication</h4>
                    <p className="text-xs text-slate-400">Clear tech dialogue</p>
                  </div>
                </div>

                <div className="glass-panel p-4 rounded-xl border border-slate-800 hover:border-cyan-400/50 transition-all flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                    <Puzzle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">Problem Solving</h4>
                    <p className="text-xs text-slate-400">Analytical debugging</p>
                  </div>
                </div>

                <div className="glass-panel p-4 rounded-xl border border-slate-800 hover:border-cyan-400/50 transition-all flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">Teamwork</h4>
                    <p className="text-xs text-slate-400">Collaborative mindset</p>
                  </div>
                </div>

                <div className="glass-panel p-4 rounded-xl border border-slate-800 hover:border-cyan-400/50 transition-all flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">Leadership</h4>
                    <p className="text-xs text-slate-400">Initiative taking</p>
                  </div>
                </div>

                <div className="glass-panel p-4 rounded-xl border border-slate-800 hover:border-cyan-400/50 transition-all flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
                    <RefreshCw className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">Adaptability</h4>
                    <p className="text-xs text-slate-400">Fast learner</p>
                  </div>
                </div>

                <div className="glass-panel p-4 rounded-xl border border-slate-800 hover:border-cyan-400/50 transition-all flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">Time Management</h4>
                    <p className="text-xs text-slate-400">Punctual & structured</p>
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

export default Skills;

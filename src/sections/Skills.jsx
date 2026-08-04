import React from 'react';
import { Code2, Terminal, HeartHandshake, MessageSquare, Users, Compass, RefreshCw, Puzzle, Clock } from 'lucide-react';
import { technicalSkills, softSkills } from '../data/portfolioData';

const softIconMap = {
  MessageSquare: MessageSquare,
  Users: Users,
  Compass: Compass,
  RefreshCw: RefreshCw,
  Puzzle: Puzzle,
  Clock: Clock
};

const Skills = () => {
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
          
          {/* Technical Skills Column */}
          <div className="lg:col-span-7 space-y-6 glass-panel rounded-3xl p-8 border border-slate-800">
            <h3 className="text-xl font-poppins font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-4">
              <Terminal className="w-5 h-5 text-cyan-400" /> Technical Skills
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-2">
              {technicalSkills.map((skill, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium text-slate-200">{skill.name}</span>
                    <span className="text-cyan-400 font-mono font-semibold">{skill.level}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills Column */}
          <div className="lg:col-span-5 space-y-6 glass-panel rounded-3xl p-8 border border-slate-800 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-poppins font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-4 mb-6">
                <HeartHandshake className="w-5 h-5 text-blue-400" /> Soft Skills
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {softSkills.map((soft, idx) => {
                  const Icon = softIconMap[soft.icon] || MessageSquare;
                  return (
                    <div key={idx} className="glass-panel p-4 rounded-xl border border-slate-800 hover:border-cyan-400/50 transition-all flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white text-sm">{soft.name}</h4>
                        <p className="text-xs text-slate-400">{soft.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 mt-6 text-xs text-slate-300">
              <span className="text-cyan-400 font-mono font-bold block mb-1">💡 Professional Ethos:</span>
              "Combining disciplined continuous study with active hands-on implementation to deliver secure and resilient digital systems."
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;

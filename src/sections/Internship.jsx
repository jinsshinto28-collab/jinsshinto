import React from 'react';
import { Briefcase, CheckCircle, Building2, ShieldAlert, Cpu, Network, Binary, Split, Cable, Wrench, Tag, WifiOff, Terminal, HardDrive, Activity } from 'lucide-react';
import { internshipData } from '../data/portfolioData';

const iconMap = {
  Network: Network,
  Binary: Binary,
  Split: Split,
  Cable: Cable,
  Wrench: Wrench,
  Tag: Tag,
  WifiOff: WifiOff,
  Terminal: Terminal,
  HardDrive: HardDrive,
  Activity: Activity
};

const Internship = () => {
  return (
    <section id="internship" className="py-24 relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="badge-cyber mb-3"><Briefcase className="w-4 h-4" /> INDUSTRIAL TRAINING</div>
          <h2 className="text-3xl sm:text-4xl font-poppins font-bold text-white tracking-tight">
            Internship <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-slate-400 mt-3 text-base">Practical field learning and hands-on lab experiments</p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-400 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="glass-panel rounded-3xl p-8 sm:p-10 border border-slate-800 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 bg-blue-600/20 text-blue-400 border border-blue-500/30 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold">
                <CheckCircle className="w-4 h-4" /> Verified Internship
              </div>
              
              <h3 className="text-2xl sm:text-3xl font-poppins font-bold text-white leading-tight">
                {internshipData.title}
              </h3>
              
              <div className="flex items-center gap-3 text-cyan-400 text-lg font-semibold">
                <Building2 className="w-5 h-5" />
                <span>{internshipData.company}</span>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed">
                {internshipData.description}
              </p>

              <div className="pt-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">Key Focus Domain</div>
                  <div className="text-slate-400 text-xs font-mono">Infrastructure Security & Network Operations</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-slate-900/80 rounded-2xl p-6 border border-slate-800">
              <h4 className="text-sm font-mono text-cyan-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                <Cpu className="w-4 h-4" /> Technical Competencies Mastered
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {internshipData.topics.map((t, idx) => {
                  const Icon = iconMap[t.icon] || Network;
                  return (
                    <div key={idx} className="glass-panel p-3 rounded-xl border border-slate-800/80 flex items-center gap-3 hover:border-cyan-400/50 transition-all">
                      <div className="w-9 h-9 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-slate-200 text-sm font-medium">{t.title}</div>
                        <div className="text-xs text-slate-400 font-mono">{t.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Internship;

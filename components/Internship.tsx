'use client';

import React from 'react';
import { Briefcase, CheckCircle, Building2, ShieldAlert, Cpu, Network, Binary, Split, Cable, Wrench, Tag, WifiOff, Terminal, HardDrive, Activity } from 'lucide-react';

const Internship: React.FC = () => {
  const topics = [
    { title: 'Network Topologies', icon: Network, color: 'text-blue-400', bg: 'bg-blue-500/20' },
    { title: 'IPv4 & IPv6 Addressing', icon: Binary, color: 'text-cyan-400', bg: 'bg-cyan-500/20' },
    { title: 'Subnetting & VLSM', icon: Split, color: 'text-indigo-400', bg: 'bg-indigo-500/20' },
    { title: 'RJ45 Cable Crimping', icon: Cable, color: 'text-teal-400', bg: 'bg-teal-500/20' },
    { title: 'Network Troubleshooting', icon: Wrench, color: 'text-rose-400', bg: 'bg-rose-500/20' },
    { title: 'MAC Addressing & ARP', icon: Tag, color: 'text-amber-400', bg: 'bg-amber-500/20' },
    { title: 'APIPA Protocols', icon: WifiOff, color: 'text-purple-400', bg: 'bg-purple-500/20' },
    { title: 'Mini IOS & Cisco CLI', icon: Terminal, color: 'text-sky-400', bg: 'bg-sky-500/20' },
    { title: 'Flash Memory Management', icon: HardDrive, color: 'text-emerald-400', bg: 'bg-emerald-500/20' },
    { title: 'PING & ICMP Diagnostics', icon: Activity, color: 'text-cyan-400', bg: 'bg-cyan-500/20' },
  ];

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
                Cyber Security & Networking Intern
              </h3>
              
              <div className="flex items-center gap-3 text-cyan-400 text-lg font-semibold">
                <Building2 className="w-5 h-5" />
                <span>SMEC Technologies Pvt Ltd</span>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed">
                Gained comprehensive practical experience in network engineering, physical infrastructure, protocol analysis, hardware diagnostics, and Cisco router configurations during internship training at SMEC Technologies.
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
                {topics.map((t, idx) => {
                  const Icon = t.icon;
                  return (
                    <div key={idx} className="glass-panel p-3 rounded-xl border border-slate-800/80 flex items-center gap-3 hover:border-cyan-400/50 transition-all">
                      <div className={`w-9 h-9 rounded-lg ${t.bg} ${t.color} flex items-center justify-center shrink-0`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-slate-200 text-sm font-medium">{t.title}</span>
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

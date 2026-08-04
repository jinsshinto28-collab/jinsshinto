'use client';

import React from 'react';
import { Award, ShieldCheck, Globe, Network, CheckCircle2 } from 'lucide-react';

const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-24 relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="badge-cyber mb-3"><Award className="w-4 h-4" /> CREDENTIALS</div>
          <h2 className="text-3xl sm:text-4xl font-poppins font-bold text-white tracking-tight">
            Professional <span className="text-gradient">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-400 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="glass-panel rounded-2xl p-6 border border-slate-800 flex flex-col justify-between hover:border-cyan-500/40 transition-all group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-600/20 text-cyan-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-md border border-cyan-500/30">SMEC Technologies</span>
              <h3 className="text-xl font-poppins font-bold text-white mt-3">Cyber Security & Networking Certification</h3>
              <p className="text-slate-400 text-sm mt-2">
                Certified hands-on training in network topology setup, IP addressing, router configuration, cable crimping, and troubleshooting.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>Verified 2026</span>
              <span className="text-cyan-400 flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Active</span>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6 border border-slate-800 flex flex-col justify-between hover:border-cyan-500/40 transition-all group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-cyan-600/20 text-cyan-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Globe className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-md border border-cyan-500/30">DIST / MG University</span>
              <h3 className="text-xl font-poppins font-bold text-white mt-3">Web Development & Database Systems</h3>
              <p className="text-slate-400 text-sm mt-2">
                Academic certification covering HTML5, CSS3, JavaScript ES6, relational SQL database architecture, and software development practices.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>BCA Academic</span>
              <span className="text-cyan-400 flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Active</span>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6 border border-slate-800 flex flex-col justify-between hover:border-cyan-500/40 transition-all group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Network className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-md border border-cyan-500/30">Networking Fundamentals</span>
              <h3 className="text-xl font-poppins font-bold text-white mt-3">Cisco Networking & Diagnostic Protocols</h3>
              <p className="text-slate-400 text-sm mt-2">
                Practical proficiency in Cisco Packet Tracer, PING/Traceroute diagnostics, ARP resolution, MAC filtering, and subnet planning.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>Lab Accredited</span>
              <span className="text-cyan-400 flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Active</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Certifications;

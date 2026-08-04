'use client';

import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-slate-800 bg-[#0B1120]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center font-bold text-white text-base">
              JS
            </div>
            <div>
              <div className="font-poppins font-bold text-white text-sm">JINS SHINTO</div>
              <div className="text-xs text-slate-400 font-mono">© 2026 JINS SHINTO. All rights reserved.</div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/jinsshinto"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl glass-panel border border-slate-800 text-slate-400 hover:text-cyan-400 flex items-center justify-center transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/jinsshinto"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl glass-panel border border-slate-800 text-slate-400 hover:text-cyan-400 flex items-center justify-center transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:jinsshinto28@gmail.com"
              className="w-10 h-10 rounded-xl glass-panel border border-slate-800 text-slate-400 hover:text-cyan-400 flex items-center justify-center transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;

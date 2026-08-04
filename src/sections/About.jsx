import React from 'react';
import { User, Sparkles, MapPin, Mail, Phone, GraduationCap, Shield, Network, Code, BrainCircuit, Users } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const About = () => {
  return (
    <section id="about" className="py-24 relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="badge-cyber mb-3"><User className="w-4 h-4" /> GET TO KNOW ME</div>
          <h2 className="text-3xl sm:text-4xl font-poppins font-bold text-white tracking-tight">
            About <span className="text-gradient">{personalInfo.name}</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-400 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          <div className="lg:col-span-7 glass-panel rounded-2xl p-8 flex flex-col justify-between border border-slate-800">
            <div className="space-y-4">
              <h3 className="text-2xl font-poppins font-semibold text-cyan-400 flex items-center gap-2">
                <Sparkles className="w-6 h-6" /> Driven BCA Student & Tech Innovator
              </h3>
              <p className="text-slate-300 leading-relaxed text-base">
                I am currently pursuing my <strong className="text-white">Bachelor of Computer Applications (BCA)</strong> at {personalInfo.college}, affiliated to {personalInfo.university}. My academic journey combines computer science fundamentals with an intense curiosity for how networks communicate and how systems stay secure.
              </p>
              <p className="text-slate-300 leading-relaxed text-base">
                With hands-on internship experience in <strong className="text-cyan-300">Cyber Security & Networking</strong> at SMEC Technologies Pvt Ltd, I have gained real-world experience in IP subnetting, network troubleshooting, hardware crimping, and Cisco command diagnostic tools.
              </p>
              <p className="text-slate-300 leading-relaxed text-base">
                My goal is to evolve into a proficient <strong className="text-blue-400">Software Developer & Cyber Security Analyst</strong>, leveraging code and security protocols to safeguard digital assets.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-sm text-slate-300 bg-slate-900/80 px-4 py-2 rounded-xl border border-slate-800">
                <MapPin className="w-4 h-4 text-cyan-400" /> {personalInfo.location}
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-300 bg-slate-900/80 px-4 py-2 rounded-xl border border-slate-800">
                <Mail className="w-4 h-4 text-blue-400" /> {personalInfo.email}
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-300 bg-slate-900/80 px-4 py-2 rounded-xl border border-slate-800">
                <Phone className="w-4 h-4 text-cyan-400" /> +91 {personalInfo.phone}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div className="glass-panel p-5 rounded-xl border border-slate-800 flex flex-col justify-between hover:border-cyan-500/40">
              <div className="w-10 h-10 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center mb-3">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-poppins font-semibold text-white text-base">BCA Scholar</h4>
                <p className="text-xs text-slate-400 mt-1">Strong computer science, algorithms & database foundation.</p>
              </div>
            </div>

            <div className="glass-panel p-5 rounded-xl border border-slate-800 flex flex-col justify-between hover:border-cyan-500/40">
              <div className="w-10 h-10 rounded-lg bg-cyan-600/20 text-cyan-400 flex items-center justify-center mb-3">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-poppins font-semibold text-white text-base">Cyber Security</h4>
                <p className="text-xs text-slate-400 mt-1">Interest in network defense, vulnerability assessment & protocols.</p>
              </div>
            </div>

            <div className="glass-panel p-5 rounded-xl border border-slate-800 flex flex-col justify-between hover:border-cyan-500/40">
              <div className="w-10 h-10 rounded-lg bg-indigo-600/20 text-indigo-400 flex items-center justify-center mb-3">
                <Network className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-poppins font-semibold text-white text-base">Networking Learner</h4>
                <p className="text-xs text-slate-400 mt-1">Hands-on knowledge of IP addressing, OSI model & cabling.</p>
              </div>
            </div>

            <div className="glass-panel p-5 rounded-xl border border-slate-800 flex flex-col justify-between hover:border-cyan-500/40">
              <div className="w-10 h-10 rounded-lg bg-teal-600/20 text-teal-400 flex items-center justify-center mb-3">
                <Code className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-poppins font-semibold text-white text-base">Software Developer</h4>
                <p className="text-xs text-slate-400 mt-1">Building responsive web apps with JavaScript, Python, C, C++.</p>
              </div>
            </div>

            <div className="glass-panel p-5 rounded-xl border border-slate-800 flex flex-col justify-between hover:border-cyan-500/40">
              <div className="w-10 h-10 rounded-lg bg-sky-600/20 text-sky-400 flex items-center justify-center mb-3">
                <BrainCircuit className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-poppins font-semibold text-white text-base">Quick Problem Solver</h4>
                <p className="text-xs text-slate-400 mt-1">Analytical mindset for debugging network errors & code logic.</p>
              </div>
            </div>

            <div className="glass-panel p-5 rounded-xl border border-slate-800 flex flex-col justify-between hover:border-cyan-500/40">
              <div className="w-10 h-10 rounded-lg bg-emerald-600/20 text-emerald-400 flex items-center justify-center mb-3">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-poppins font-semibold text-white text-base">Team Player</h4>
                <p className="text-xs text-slate-400 mt-1">Collaborative communication and adaptability in technical projects.</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;

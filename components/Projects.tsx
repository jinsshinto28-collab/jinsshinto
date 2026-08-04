'use client';

import React from 'react';
import { FolderGit2, Github, ExternalLink } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      id: 'portfolio-website',
      title: 'Developer & Cyber Portfolio Website',
      image: './images/portfolio_preview.png',
      badge: 'Web Application',
      desc: 'A modern, high-performance personal portfolio built with Next.js, React, Tailwind CSS, and glassmorphic UI design. Features interactive cyber particle background, animated skill bars, and smooth section scrolling.',
      techs: ['Next.js', 'Tailwind CSS', 'React', 'JavaScript'],
    },
    {
      id: 'cyber-security-internship',
      title: 'Cyber Security & Network Lab Suite',
      image: './images/cyber_security.png',
      badge: 'Security & Labs',
      desc: 'Comprehensive practical security suite created during internship at SMEC Technologies. Covers packet capture analysis, network vulnerability inspection, Wireshark traffic breakdown, and firewall rule setup.',
      techs: ['Wireshark', 'Packet Tracer', 'Nmap', 'Cyber Defense'],
    },
    {
      id: 'network-design-project',
      title: 'Enterprise Network Design & Topology',
      image: './images/network_topology.png',
      badge: 'Networking Architecture',
      desc: 'Simulated multi-router and multi-subnet corporate network design with IPv4/IPv6 allocation, VLAN trunking, DHCP services, and redundant routing paths for high-availability enterprise environments.',
      techs: ['Packet Tracer', 'IPv4 / IPv6', 'Subnetting', 'Routing'],
    },
    {
      id: 'student-management-system',
      title: 'Student Management System',
      image: './images/student_management.png',
      badge: 'Software & Database',
      desc: 'A software solution for managing student profiles, course registrations, academic records, and fee status. Built with clean OOP architecture and relational SQL database storage.',
      techs: ['Python', 'SQL', 'C++', 'HTML / CSS'],
    },
  ];

  return (
    <section id="projects" className="py-24 relative bg-slate-950/40 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="badge-cyber mb-3"><FolderGit2 className="w-4 h-4" /> PORTFOLIO WORK</div>
          <h2 className="text-3xl sm:text-4xl font-poppins font-bold text-white tracking-tight">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-400 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className="glass-panel rounded-2xl overflow-hidden border border-slate-800 hover:border-cyan-500/50 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="relative h-56 overflow-hidden bg-slate-900">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-transparent opacity-80"></div>
                  <div className="absolute top-4 right-4 bg-cyan-500/20 backdrop-blur-md border border-cyan-400/40 text-cyan-300 text-xs px-3 py-1 rounded-full font-mono">
                    {proj.badge}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-poppins font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-slate-400 text-sm mt-2 line-clamp-2">{proj.desc}</p>
                  
                  <div className="flex flex-wrap gap-2 mt-4">
                    {proj.techs.map((t, i) => (
                      <span key={i} className="badge-cyber">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-slate-800/60">
                <a
                  href="https://github.com/jinsshinto"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-slate-300 hover:text-white flex items-center gap-1 font-mono"
                >
                  <Github className="w-4 h-4 text-cyan-400" /> GitHub
                </a>
                <a
                  href="#contact"
                  className="glow-btn bg-gradient-blue text-white text-xs px-4 py-2 rounded-lg font-semibold flex items-center gap-1"
                >
                  <span>Live Demo</span> <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;

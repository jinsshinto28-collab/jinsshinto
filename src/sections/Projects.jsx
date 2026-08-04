import React from 'react';
import { FolderGit2, Github, ExternalLink } from 'lucide-react';
import { projectsData } from '../data/portfolioData';

const Projects = ({ onSelectProject }) => {
  return (
    <section id="projects" className="py-24 relative bg-slate-950/40 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="badge-cyber mb-3"><FolderGit2 className="w-4 h-4" /> PORTFOLIO WORK</div>
          <h2 className="text-3xl sm:text-4xl font-poppins font-bold text-white tracking-tight">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-slate-400 mt-2 text-sm">Click any project card to view full technical preview</p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-400 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((proj) => (
            <div
              key={proj.id}
              onClick={() => onSelectProject(proj)}
              className="glass-panel rounded-2xl overflow-hidden border border-slate-800 hover:border-cyan-500/50 transition-all cursor-pointer group flex flex-col justify-between"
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
                    {proj.category}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-poppins font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-slate-400 text-sm mt-2 line-clamp-2">{proj.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mt-4">
                    {proj.techs.map((t, idx) => (
                      <span key={idx} className="badge-cyber">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-slate-800/60">
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="text-xs text-slate-300 hover:text-white flex items-center gap-1 font-mono"
                >
                  <Github className="w-4 h-4 text-cyan-400" /> GitHub
                </a>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectProject(proj);
                  }}
                  className="glow-btn bg-gradient-blue text-white text-xs px-4 py-2 rounded-lg font-semibold flex items-center gap-1"
                >
                  <span>Live Demo</span> <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;

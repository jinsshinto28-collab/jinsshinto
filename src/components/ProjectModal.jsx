import React from 'react';
import { X, ExternalLink, Github } from 'lucide-react';

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#0B1120]/85 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="glass-panel w-full max-w-2xl rounded-3xl border border-slate-700 shadow-2xl overflow-hidden flex flex-col">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
          <h3 className="font-poppins font-bold text-white text-lg">{project.title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-800">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-4 bg-[#0B1120]">
          <div className="rounded-xl overflow-hidden h-56 bg-slate-900 border border-slate-800">
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          </div>

          <p className="text-slate-300 text-sm leading-relaxed">{project.description}</p>

          <div>
            <span className="text-xs font-mono text-slate-400 block mb-2">Technologies Used:</span>
            <div className="flex flex-wrap gap-2">
              {project.techs.map((t, idx) => (
                <span key={idx} className="badge-cyber">{t}</span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-slate-300 hover:text-white flex items-center gap-1.5 font-mono"
            >
              <Github className="w-4 h-4 text-cyan-400" /> View Source Code
            </a>
            <button
              onClick={onClose}
              className="glow-btn bg-gradient-blue text-white text-xs px-4 py-2 rounded-lg font-semibold flex items-center gap-1.5"
            >
              <span>Close Preview</span> <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;

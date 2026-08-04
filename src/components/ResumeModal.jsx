import React from 'react';
import { FileText, Download, X } from 'lucide-react';
import { personalInfo, educationData, internshipData, technicalSkills } from '../data/portfolioData';

const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    const resumeContent = `JINS SHINTO
BCA Student | Cyber Security Enthusiast | Networking Learner
Phone: +91 ${personalInfo.phone} | Email: ${personalInfo.email}
LinkedIn: ${personalInfo.linkedin} | GitHub: ${personalInfo.github}

==================================================
SUMMARY
==================================================
${personalInfo.bio}

==================================================
EDUCATION
==================================================
${educationData[0].degree}
${educationData[0].institution}
${educationData[0].university}

==================================================
INTERNSHIP EXPERIENCE
==================================================
${internshipData.title}
${internshipData.company} (${internshipData.year})
${internshipData.description}

Key Competencies Mastered:
${internshipData.topics.map(t => `- ${t.title}: ${t.desc}`).join('\n')}

==================================================
TECHNICAL SKILLS
==================================================
${technicalSkills.map(s => `- ${s.name}: ${s.level}%`).join('\n')}
`;

    const blob = new Blob([resumeContent], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'JINS_SHINTO_RESUME.txt');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0B1120]/85 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="glass-panel w-full max-w-3xl rounded-3xl border border-slate-700 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-poppins font-bold text-white text-lg">Curriculum Vitae - {personalInfo.name}</h3>
              <p className="text-xs font-mono text-cyan-400">BCA Student & Cyber Security Intern</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-800">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6 text-slate-300 text-sm leading-relaxed bg-[#0B1120]">
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h4 className="text-lg font-bold text-white">{personalInfo.name}</h4>
              <p className="text-cyan-400 font-mono text-xs mt-0.5">Phone: +91 {personalInfo.phone} | Email: {personalInfo.email}</p>
              <p className="text-xs text-slate-400 font-mono mt-0.5">LinkedIn: {personalInfo.linkedin}</p>
            </div>
            <button
              onClick={handleDownload}
              className="glow-btn bg-gradient-blue text-white px-5 py-2.5 rounded-xl font-semibold text-xs flex items-center gap-2"
            >
              <Download className="w-4 h-4" /> Download (.TXT)
            </button>
          </div>

          <div>
            <h4 className="font-poppins font-bold text-white text-base border-b border-slate-800 pb-2 mb-2 text-cyan-400">Summary</h4>
            <p>{personalInfo.bio}</p>
          </div>

          <div>
            <h4 className="font-poppins font-bold text-white text-base border-b border-slate-800 pb-2 mb-2 text-cyan-400">Education</h4>
            <p className="font-semibold text-white">{educationData[0].degree}</p>
            <p className="text-xs text-slate-400 font-mono">{educationData[0].institution}</p>
            <p className="text-xs text-slate-400 font-mono">{educationData[0].university}</p>
          </div>

          <div>
            <h4 className="font-poppins font-bold text-white text-base border-b border-slate-800 pb-2 mb-2 text-cyan-400">Internship Experience</h4>
            <p className="font-semibold text-white">{internshipData.title}</p>
            <p className="text-xs text-slate-400 font-mono">{internshipData.company} ({internshipData.year})</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-slate-300 text-xs">
              {internshipData.topics.slice(0, 5).map((t, idx) => (
                <li key={idx}><strong className="text-white">{t.title}:</strong> {t.desc}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-poppins font-bold text-white text-base border-b border-slate-800 pb-2 mb-2 text-cyan-400">Technical Skills</h4>
            <div className="flex flex-wrap gap-2 pt-1">
              {technicalSkills.map((s, idx) => (
                <span key={idx} className="badge-cyber">{s.name} ({s.level}%)</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;

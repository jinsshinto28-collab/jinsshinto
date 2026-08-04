import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, ChevronRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Navbar = ({ onOpenResume }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      const scrollPos = window.scrollY + 150;

      sections.forEach((section) => {
        const id = section.getAttribute('id') || '';
        const top = section.offsetTop;
        const height = section.offsetHeight;

        if (scrollPos >= top && scrollPos < top + height) {
          setActiveSection(id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero', id: 'hero' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Education', href: '#education', id: 'education' },
    { name: 'Internship', href: '#internship', id: 'internship' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-40 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center font-poppins font-bold text-xl text-white shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
            JS
          </div>
          <div className="flex flex-col">
            <span className="font-poppins font-bold text-lg tracking-wider text-white flex items-center gap-1">
              {personalInfo.name} <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            </span>
            <span className="text-xs text-cyan-400 font-mono tracking-widest">BCA & SEC</span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-7 font-medium text-sm text-slate-300">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`nav-link relative py-1 hover:text-cyan-400 transition-colors ${
                activeSection === link.id ? 'active text-cyan-400' : ''
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onOpenResume}
            className="glow-btn bg-gradient-blue text-white px-5 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 shadow-lg shadow-blue-500/25"
          >
            <FileText className="w-4 h-4" />
            <span>Resume</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-300 hover:text-cyan-400 p-2"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-[#0B1120]/95 backdrop-blur-xl md:hidden flex flex-col justify-between p-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center font-bold text-xl">
                JS
              </div>
              <span className="font-poppins font-bold text-lg text-white">{personalInfo.name}</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white p-2">
              <X className="w-7 h-7" />
            </button>
          </div>

          <nav className="flex flex-col gap-4 text-lg font-medium text-slate-300 py-6">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="hover:text-cyan-400 py-2 border-b border-slate-800/50 flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-cyan-400" />
              </a>
            ))}
          </nav>

          <div className="pt-4 border-t border-slate-800">
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenResume();
              }}
              className="glow-btn bg-gradient-blue text-white w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" /> View Resume
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

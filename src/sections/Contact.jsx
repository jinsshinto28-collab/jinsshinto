import React, { useState, useRef } from 'react';
import { Mail, Phone, Linkedin, Github, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Contact = () => {
  const formRef = useRef(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setToast({ type: 'error', text: 'Please fill out all fields before sending.' });
      setTimeout(() => setToast(null), 4000);
      return;
    }

    setLoading(true);

    // Simulate form submission / EmailJS send trigger
    setTimeout(() => {
      setLoading(false);
      setToast({
        type: 'success',
        text: `Thank you ${formState.name}! Your message has been sent to Jins Shinto.`
      });
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setToast(null), 4500);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 relative bg-slate-950/40 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="badge-cyber mb-3"><Mail className="w-4 h-4" /> GET IN TOUCH</div>
          <h2 className="text-3xl sm:text-4xl font-poppins font-bold text-white tracking-tight">
            Contact <span className="text-gradient">{personalInfo.name}</span>
          </h2>
          <p className="text-slate-400 mt-2 text-sm">Have a question or opportunity? Feel free to send a message!</p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-400 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Details Card */}
          <div className="lg:col-span-5 space-y-6 glass-panel rounded-3xl p-8 border border-slate-800 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-poppins font-bold text-white mb-6">Direct Contact Channels</h3>

              <div className="space-y-4">
                
                <a href={`tel:${personalInfo.phone}`} className="glass-panel p-4 rounded-2xl border border-slate-800 hover:border-cyan-400/50 transition-all flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 uppercase font-mono">Phone Number</div>
                    <div className="text-white font-semibold text-base font-mono group-hover:text-cyan-400 transition-colors">{personalInfo.phone}</div>
                  </div>
                </a>

                <a href={`mailto:${personalInfo.email}`} className="glass-panel p-4 rounded-2xl border border-slate-800 hover:border-cyan-400/50 transition-all flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 uppercase font-mono">Email Address</div>
                    <div className="text-white font-semibold text-base font-mono group-hover:text-cyan-400 transition-colors">{personalInfo.email}</div>
                  </div>
                </a>

                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="glass-panel p-4 rounded-2xl border border-slate-800 hover:border-cyan-400/50 transition-all flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Linkedin className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 uppercase font-mono">LinkedIn Profile</div>
                    <div className="text-white font-semibold text-base font-mono group-hover:text-cyan-400 transition-colors">linkedin.com/in/jinsshinto</div>
                  </div>
                </a>

                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="glass-panel p-4 rounded-2xl border border-slate-800 hover:border-cyan-400/50 transition-all flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-slate-800 text-slate-200 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Github className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 uppercase font-mono">GitHub Profile</div>
                    <div className="text-white font-semibold text-base font-mono group-hover:text-cyan-400 transition-colors">github.com/jinsshinto</div>
                  </div>
                </a>

              </div>
            </div>

            <div className="pt-6 border-t border-slate-800 text-xs text-slate-400 font-mono">
              📍 {personalInfo.college}
            </div>
          </div>

          {/* Contact Form Card */}
          <div className="lg:col-span-7 glass-panel rounded-3xl p-8 border border-slate-800">
            <h3 className="text-xl font-poppins font-bold text-white mb-6">Send Message</h3>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-mono text-slate-300 uppercase mb-2">Your Name</label>
                <input
                  type="text"
                  name="user_name"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="cyber-input w-full px-4 py-3 rounded-xl text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 uppercase mb-2">Your Email</label>
                <input
                  type="email"
                  name="user_email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="name@example.com"
                  className="cyber-input w-full px-4 py-3 rounded-xl text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 uppercase mb-2">Your Message</label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Write your message or project inquiry..."
                  className="cyber-input w-full px-4 py-3 rounded-xl text-sm resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="glow-btn bg-gradient-blue text-white w-full py-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-xl shadow-blue-600/30"
              >
                {loading ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 glass-panel px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 border ${
            toast.type === 'error'
              ? 'border-red-500/50 text-red-300'
              : 'border-cyan-500/50 text-cyan-300'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="w-5 h-5 text-red-400" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-cyan-400" />
          )}
          <span className="text-sm font-medium">{toast.text}</span>
        </div>
      )}
    </section>
  );
};

export default Contact;

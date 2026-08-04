/* ================================================================
   JINS SHINTO — script.js   (NO particles)
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) window.lucide.createIcons();

  initScrollProgress();
  initScrollTop();
  initNavActiveLink();
  initMobileMenu();
  initTypingEffect();
  initSkillBars();
  initCounters();
  initContactForm();
  initResumeModal();
});

/* ── Scroll Progress ── */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = total > 0 ? `${(window.scrollY / total) * 100}%` : '0%';
  }, { passive: true });
}

/* ── Scroll To Top ── */
function initScrollTop() {
  const btn = document.getElementById('scroll-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── Active Nav ── */
function initNavActiveLink() {
  const links = document.querySelectorAll('.nav-link[data-section]');
  const sections = document.querySelectorAll('section[id]');
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(l => {
            l.classList.toggle('active', l.dataset.section === entry.target.id);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );
  sections.forEach(s => observer.observe(s));
}

/* ── Mobile Menu ── */
function initMobileMenu() {
  const openBtn  = document.getElementById('menu-open');
  const closeBtn = document.getElementById('menu-close');
  const menu     = document.getElementById('mobile-menu');
  if (!openBtn || !menu) return;

  openBtn.addEventListener('click', () => {
    menu.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
  const closeMenu = () => {
    menu.classList.remove('open');
    document.body.style.overflow = '';
  };
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
}

/* ── Typing Effect ── */
function initTypingEffect() {
  const el = document.getElementById('typing-text');
  if (!el) return;

  const roles = [
    'BCA Student',
    'Cyber Security Enthusiast',
    'Networking Learner',
    'Future Software Developer',
    'Problem Solver'
  ];
  let ri = 0, ci = 0, deleting = false;

  function tick() {
    const role = roles[ri];
    if (!deleting) {
      el.textContent = role.slice(0, ++ci);
      if (ci === role.length) {
        deleting = true;
        return setTimeout(tick, 1800);
      }
    } else {
      el.textContent = role.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        ri = (ri + 1) % roles.length;
        return setTimeout(tick, 400);
      }
    }
    setTimeout(tick, deleting ? 45 : 90);
  }
  tick();
}

/* ── Skill Bars ── */
function initSkillBars() {
  const section = document.getElementById('skills');
  if (!section) return;

  const bars = section.querySelectorAll('.skill-bar-fill');
  let animated = false;

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !animated) {
      animated = true;
      bars.forEach(b => { b.style.width = b.dataset.pct; });
    }
  }, { threshold: 0.2 });

  observer.observe(section);
}

/* ── Animated Counters ── */
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      let cur = 0;
      const step = Math.max(1, Math.ceil(target / 40));
      const timer = setInterval(() => {
        cur = Math.min(cur + step, target);
        el.textContent = cur + suffix;
        if (cur >= target) clearInterval(timer);
      }, 30);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

/* ── Contact Form ── */
function initContactForm() {
  const form  = document.getElementById('contact-form');
  const toast = document.getElementById('toast');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name    = form.querySelector('#f-name').value.trim();
    const email   = form.querySelector('#f-email').value.trim();
    const message = form.querySelector('#f-msg').value.trim();

    if (!name || !email || !message) {
      showToast('Please fill all fields ⚠️', 'error');
      return;
    }

    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.innerHTML = `<i data-lucide="loader-2" class="animate-spin w-4 h-4"></i> Sending…`;
    if (window.lucide) window.lucide.createIcons();

    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = `<i data-lucide="send" class="w-4 h-4"></i> Send Message`;
      if (window.lucide) window.lucide.createIcons();
      showToast(`Message sent! Jins Shinto will reply soon ✓`, 'success');
      form.reset();
    }, 1200);
  });

  function showToast(msg, type) {
    if (!toast) return;
    toast.innerHTML = `<i data-lucide="${type === 'error' ? 'alert-circle' : 'check-circle-2'}" class="w-5 h-5"></i> ${msg}`;
    toast.style.borderColor = type === 'error' ? 'rgba(239,68,68,.5)' : 'rgba(6,182,212,.4)';
    toast.style.color       = type === 'error' ? '#f87171' : '#22d3ee';
    if (window.lucide) window.lucide.createIcons();
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4000);
  }
}

/* ── Resume Modal ── */
function initResumeModal() {
  const modal     = document.getElementById('resume-modal');
  const openBtns  = document.querySelectorAll('[data-open-resume]');
  const closeBtn  = document.getElementById('close-resume');
  const dlBtn     = document.getElementById('dl-resume');
  if (!modal) return;

  const open  = () => { modal.classList.add('open');  document.body.style.overflow = 'hidden'; };
  const close = () => { modal.classList.remove('open'); document.body.style.overflow = ''; };

  openBtns.forEach(b => b.addEventListener('click', open));
  if (closeBtn) closeBtn.addEventListener('click', close);
  modal.addEventListener('click', e => { if (e.target === modal) close(); });

  if (dlBtn) {
    dlBtn.addEventListener('click', () => {
      const txt = `JINS SHINTO
Phone: +91 7560826727 | Email: jinsshinto28@gmail.com
LinkedIn: linkedin.com/in/jinsshinto | Location: Kerala, India

SUMMARY
Motivated BCA graduate with a strong foundation in programming, computer networking,
cybersecurity, and problem-solving.

EDUCATION
Bachelor of Computer Applications (BCA) — Mahatma Gandhi University, Kerala (2024-2027)
Higher Secondary (12th) — 2024

EXPERIENCE
Cyber Security and Networking Intern — SMEC Technologies Pvt. Ltd.
- Practical knowledge of networking, cybersecurity principles, and system administration.
- Network configuration, troubleshooting, and basic security implementation.

PROJECTS
Student Management System (Python, MySQL)
- CRUD operations for efficient student record management.

TECHNICAL SKILLS
Programming: C, C++, Python, Java
Web Technologies: HTML, CSS, JavaScript
Database: MySQL
OS: Windows, Linux
Computer Networking | Cybersecurity Fundamentals | Microsoft Office

CERTIFICATIONS
- Introduction to Cyber Security
- Python Programming
- Computer Networking Fundamentals

SOFT SKILLS
Problem Solving | Communication | Teamwork | Time Management | Adaptability | Quick Learning

LANGUAGES
English | Malayalam | Hindi
`;
      const blob = new Blob([txt], { type: 'text/plain' });
      const url  = URL.createObjectURL(blob);
      const a    = document.createElement('a');
      a.href = url; a.download = 'JINS_SHINTO_RESUME.txt';
      document.body.appendChild(a); a.click();
      document.body.removeChild(a);
    });
  }
}

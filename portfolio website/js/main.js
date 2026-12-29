import { CASE_STUDIES } from './projects-data.js';

document.addEventListener('DOMContentLoaded', () => {
  initYear();
  initThemeToggle();
  initMobileNav();
  initScrollSpy();
  initProjectFilters();
  initCaseStudyModal();
  initAboutTabs();
  initResumePrint();
  initContactForm();
});

function initYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  const iconEl = document.getElementById('theme-icon');
  if (!toggleBtn || !iconEl) return;

  const savedTheme = localStorage.getItem('portfolio-theme');
  const initialTheme = savedTheme || 'dark';

  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    const isLight = theme === 'light';
    toggleBtn.setAttribute('aria-pressed', String(isLight));
    iconEl.innerHTML = isLight ? '&#9790;' : '&#9728;';
  };

  applyTheme(initialTheme);

  toggleBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    localStorage.setItem('portfolio-theme', next);
    applyTheme(next);
  });
}

function initMobileNav() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const nav = document.getElementById('primary-nav');
  if (!menuBtn || !nav) return;

  const closeMenu = () => {
    nav.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
  };

  menuBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
}

function initScrollSpy() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      cards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const match = filter === 'all' || categories.includes(filter);
        card.style.display = match ? 'flex' : 'none';
      });
    });
  });
}

function initCaseStudyModal() {
  const modal = document.getElementById('case-study-modal');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const closeBtn = document.getElementById('modal-close-btn');
  const triggers = document.querySelectorAll('.open-case-study');

  if (!modal || !modalBody || !closeBtn) return;

  let lastTrigger = null;

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger) lastTrigger.focus();
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.project;
      const data = CASE_STUDIES[key];
      if (!data) return;

      lastTrigger = btn;
      modalCategory.textContent = data.category;
      modalTitle.textContent = data.title;

      modalBody.innerHTML = '';

      const createSection = (heading, text) => {
        const wrap = document.createElement('div');
        wrap.style.marginBottom = '16px';
        const h = document.createElement('h3');
        h.style.fontSize = '1rem';
        h.style.marginBottom = '6px';
        h.textContent = heading;
        const p = document.createElement('p');
        p.style.margin = '0';
        p.textContent = text;
        wrap.append(h, p);
        return wrap;
      };

      modalBody.appendChild(createSection('Context & Goal', data.context));
      modalBody.appendChild(createSection('Engineering Approach', data.approach));

      const outcomesWrap = document.createElement('div');
      outcomesWrap.style.marginBottom = '20px';
      const outcomesHeading = document.createElement('h3');
      outcomesHeading.style.fontSize = '1rem';
      outcomesHeading.style.marginBottom = '8px';
      outcomesHeading.textContent = 'Key Outcomes';
      const ul = document.createElement('ul');
      ul.style.listStyle = 'disc';
      ul.style.paddingLeft = '20px';
      ul.style.color = 'var(--text-secondary)';
      data.outcomes.forEach((item) => {
        const li = document.createElement('li');
        li.style.marginBottom = '6px';
        li.textContent = item;
        ul.appendChild(li);
      });
      outcomesWrap.append(outcomesHeading, ul);
      modalBody.appendChild(outcomesWrap);

      const link = document.createElement('a');
      link.href = data.github;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'btn btn-primary';
      link.textContent = 'Open GitHub Repository \u2197';
      modalBody.appendChild(link);

      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    });
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) closeModal();
  });
}

function initAboutTabs() {
  const tabs = document.querySelectorAll('[role="tab"]');
  const panels = document.querySelectorAll('[role="tabpanel"]');
  if (!tabs.length || !panels.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('aria-controls');

      tabs.forEach((t) => {
        const selected = t === tab;
        t.classList.toggle('is-active', selected);
        t.setAttribute('aria-selected', String(selected));
      });

      panels.forEach((panel) => {
        panel.hidden = panel.id !== targetId;
      });
    });
  });
}

function initResumePrint() {
  const printBtn = document.getElementById('print-resume-btn');
  if (!printBtn) return;

  printBtn.addEventListener('click', () => {
    window.print();
  });
}

function sanitizeInput(value) {
  return value.replace(/[<>]/g, '').trim();
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    feedback.className = 'form-feedback';

    const name = sanitizeInput(form.name.value);
    const email = sanitizeInput(form.email.value);
    const phone = sanitizeInput(form.phone.value);
    const message = sanitizeInput(form.message.value);

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailValid || !message) {
      feedback.textContent = 'Please provide your name, a valid email address, and a message.';
      feedback.classList.add('is-error');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const bodyLines = [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      '',
      message
    ].filter((line) => line !== null);

    const mailtoHref = `mailto:sevakpallavi886@gmail.com?subject=${subject}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

    feedback.textContent = 'Opening your email client to send your message to sevakpallavi886@gmail.com.';
    feedback.classList.add('is-success');
    window.location.href = mailtoHref;
    form.reset();
  });
}

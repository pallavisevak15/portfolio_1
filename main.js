import { CASE_STUDIES } from './projects-data.js';

document.addEventListener('DOMContentLoaded', () => {
  initYear();
  initThemeToggle();
  initMobileNav();
  initScrollSpy();
  initScrollProgressAndParallax();
  initScrollReveals();
  initStarfield();
  initCardSpotlights();
  initFlyoverTour();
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
  const orbitalDots = document.querySelectorAll('.orbital-dot');
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
        orbitalDots.forEach((dot) => {
          dot.classList.toggle('is-active', dot.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

function initScrollProgressAndParallax() {
  const progressBar = document.getElementById('scroll-progress');
  const heroBg = document.querySelector('.hero-bg-layer');
  const heroSection = document.getElementById('home');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let ticking = false;

  const update = () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
      progressBar.style.width = `${pct.toFixed(2)}%`;
    }

    if (heroBg && heroSection && !reducedMotion) {
      const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
      if (scrollY <= heroBottom) {
        const offset = Math.min(80, scrollY * 0.18);
        heroBg.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.04)`;
      }
    }
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
  update();
}

function initScrollReveals() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}

function initStarfield() {
  const canvas = document.getElementById('starfield-canvas');
  if (!canvas) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  const starCount = 70;
  const stars = [];

  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };

  resize();
  window.addEventListener('resize', resize, { passive: true });

  for (let i = 0; i < starCount; i += 1) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.4,
      speed: Math.random() * 0.25 + 0.08,
      alpha: Math.random() * 0.65 + 0.25,
      lavender: i % 3 === 0
    });
  }

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    for (const s of stars) {
      s.y -= s.speed;
      if (s.y < -4) {
        s.y = height + 4;
        s.x = Math.random() * width;
      }
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.lavender
        ? `rgba(201, 167, 255, ${s.alpha})`
        : `rgba(255, 255, 255, ${s.alpha})`;
      ctx.fill();
    }
    window.requestAnimationFrame(draw);
  };

  window.requestAnimationFrame(draw);
}

function initCardSpotlights() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  });
}

function initFlyoverTour() {
  const toggleBtn = document.getElementById('flyover-toggle');
  const heroBtn = document.getElementById('hero-flyover-btn');
  const prevBtn = document.getElementById('flyover-prev');
  const nextBtn = document.getElementById('flyover-next');
  const mapToggleBtn = document.getElementById('flyover-map-toggle');
  const mapCard = document.getElementById('flyover-map-card');
  const earthMapEl = document.getElementById('earth-map');
  const svgFallback = document.getElementById('flyover-svg-fallback');
  const routeActive = document.getElementById('flyover-route-active');
  const marker = document.getElementById('flyover-marker');
  const coordsEl = document.getElementById('flyover-coords');
  const mapNodes = document.querySelectorAll('.map-node');
  const statusEl = document.getElementById('flyover-status');
  const mainEl = document.getElementById('main-content');
  if (!toggleBtn || !prevBtn || !nextBtn || !statusEl || !mainEl) return;

  const waypoints = [
    { id: 'home', label: '1/6 · Home (Ahmedabad)', x: 26, y: 64, lat: 23.0225, lng: 72.5714, zoom: 11, coord: '23.0225° N, 72.5714° E' },
    { id: 'projects', label: '2/6 · Projects', x: 84, y: 30, lat: 23.0380, lng: 72.5110, zoom: 13, coord: '23.0380° N, 72.5110° E' },
    { id: 'about', label: '3/6 · AIT (GTU) & Skills', x: 144, y: 62, lat: 23.1060, lng: 72.5410, zoom: 14, coord: '23.1060° N, 72.5410° E' },
    { id: 'experience', label: '4/6 · Experience & INDUS', x: 204, y: 28, lat: 23.0685, lng: 72.4640, zoom: 14, coord: '23.0685° N, 72.4640° E' },
    { id: 'resume', label: '5/6 · Resume', x: 262, y: 62, lat: 23.0300, lng: 72.5800, zoom: 13, coord: '23.0300° N, 72.5800° E' },
    { id: 'contact', label: '6/6 · Contact & Map', x: 314, y: 32, lat: 23.0225, lng: 72.5714, zoom: 12, coord: '23.0225° N, 72.5714° E' }
  ];

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentIndex = 0;
  let isPlaying = false;
  let timerId = null;
  let earthMap = null;
  let earthActiveLine = null;
  let earthPin = null;

  const ensureEarthMap = () => {
    if (!earthMapEl) return;
    if (typeof window.L === 'undefined') {
      earthMapEl.hidden = true;
      if (svgFallback) svgFallback.hidden = false;
      return;
    }

    if (!earthMap) {
      earthMapEl.hidden = false;
      if (svgFallback) svgFallback.hidden = true;

      const wp0 = waypoints[currentIndex];
      earthMap = window.L.map(earthMapEl, {
        center: [wp0.lat, wp0.lng],
        zoom: wp0.zoom,
        zoomControl: false,
        attributionControl: true
      });

      window.L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        {
          attribution: 'Tiles &copy; Esri',
          maxZoom: 18
        }
      ).addTo(earthMap);

      const allCoords = waypoints.map((w) => [w.lat, w.lng]);
      window.L.polyline(allCoords, {
        color: '#c9a7ff',
        weight: 2,
        opacity: 0.35,
        dashArray: '5, 6'
      }).addTo(earthMap);

      earthActiveLine = window.L.polyline([[wp0.lat, wp0.lng]], {
        color: '#c9a7ff',
        weight: 3.5,
        opacity: 0.95
      }).addTo(earthMap);

      waypoints.forEach((w, idx) => {
        const dot = window.L.circleMarker([w.lat, w.lng], {
          radius: 5,
          color: '#ffffff',
          weight: 1.5,
          fillColor: '#7138c8',
          fillOpacity: 0.9
        }).addTo(earthMap);
        dot.bindTooltip(w.label, { direction: 'top' });
        dot.on('click', () => {
          stopTour();
          flyTo(idx);
        });
      });

      earthPin = window.L.circleMarker([wp0.lat, wp0.lng], {
        radius: 8,
        color: '#ffffff',
        weight: 2,
        fillColor: '#c9a7ff',
        fillOpacity: 1
      }).addTo(earthMap);
    }

    window.setTimeout(() => {
      if (earthMap) earthMap.invalidateSize();
    }, 60);
  };

  const setMapOpen = (open) => {
    if (!mapCard || !mapToggleBtn) return;
    mapCard.hidden = !open;
    mapToggleBtn.setAttribute('aria-expanded', String(open));
    if (open) ensureEarthMap();
  };

  const updateMapProgress = (idx) => {
    const wp = waypoints[idx];
    if (coordsEl) coordsEl.textContent = wp.coord;
    if (routeActive) {
      const pts = waypoints.slice(0, idx + 1).map((p) => `${p.x},${p.y}`).join(' ');
      routeActive.setAttribute('points', pts);
    }
    if (marker) {
      marker.setAttribute('cx', String(wp.x));
      marker.setAttribute('cy', String(wp.y));
    }
    mapNodes.forEach((node, nIdx) => {
      node.classList.toggle('is-active', nIdx === idx);
      node.classList.toggle('is-visited', nIdx < idx);
    });

    if (earthMap) {
      const activeCoords = waypoints.slice(0, idx + 1).map((w) => [w.lat, w.lng]);
      if (earthActiveLine) earthActiveLine.setLatLngs(activeCoords);
      if (earthPin) earthPin.setLatLng([wp.lat, wp.lng]);
      if (reducedMotion) {
        earthMap.setView([wp.lat, wp.lng], wp.zoom);
      } else {
        earthMap.flyTo([wp.lat, wp.lng], wp.zoom, { animate: true, duration: 1.35 });
      }
    }
  };

  const clearLanded = () => {
    waypoints.forEach((wp) => {
      const sec = document.getElementById(wp.id);
      if (sec) sec.classList.remove('flyover-landed');
    });
  };

  const flyTo = (index) => {
    currentIndex = (index + waypoints.length) % waypoints.length;
    const target = waypoints[currentIndex];
    const section = document.getElementById(target.id);
    if (!section) return;

    statusEl.textContent = target.label;
    updateMapProgress(currentIndex);
    clearLanded();

    if (!reducedMotion) {
      mainEl.classList.add('is-flying');
      window.setTimeout(() => {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 160);
      window.setTimeout(() => {
        mainEl.classList.remove('is-flying');
        section.classList.add('flyover-landed');
      }, 580);
    } else {
      section.scrollIntoView({ behavior: 'auto', block: 'start' });
      section.classList.add('flyover-landed');
    }
  };

  const stopTour = () => {
    isPlaying = false;
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
    toggleBtn.setAttribute('aria-pressed', 'false');
    toggleBtn.innerHTML = '&#9654; Flyover';
    if (heroBtn) heroBtn.innerHTML = '&#9992; Start Flyover Tour';
  };

  const startTour = () => {
    isPlaying = true;
    setMapOpen(true);
    toggleBtn.setAttribute('aria-pressed', 'true');
    toggleBtn.innerHTML = '&#9646;&#9646; Pause';
    if (heroBtn) heroBtn.innerHTML = '&#9646;&#9646; Pause Flyover';

    flyTo(currentIndex === 0 ? 1 : currentIndex);
    timerId = window.setInterval(() => {
      if (currentIndex >= waypoints.length - 1) {
        stopTour();
        return;
      }
      flyTo(currentIndex + 1);
    }, 4200);
  };

  const handleToggle = () => {
    if (isPlaying) {
      stopTour();
    } else {
      startTour();
    }
  };

  if (mapToggleBtn && mapCard) {
    mapToggleBtn.addEventListener('click', () => {
      setMapOpen(mapCard.hidden);
    });
  }

  mapNodes.forEach((node) => {
    const go = () => {
      const idx = Number(node.dataset.flyoverIndex);
      if (Number.isNaN(idx)) return;
      stopTour();
      flyTo(idx);
    };
    node.addEventListener('click', go);
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        go();
      }
    });
  });

  toggleBtn.addEventListener('click', handleToggle);
  if (heroBtn) heroBtn.addEventListener('click', handleToggle);

  prevBtn.addEventListener('click', () => {
    setMapOpen(true);
    stopTour();
    flyTo(currentIndex - 1);
  });

  nextBtn.addEventListener('click', () => {
    setMapOpen(true);
    stopTour();
    flyTo(currentIndex + 1);
  });

  updateMapProgress(0);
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

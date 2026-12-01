/* ============================================================
   TIDE LINE v2 — main.js
   Custom cursor, sticky nav, mobile menu, scroll animations,
   service tabs, accordion, counters, form handler
   ============================================================ */

(function () {
  'use strict';

  // ── Sticky Header ──────────────────────────────────────────
  const header = document.getElementById('site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ── Mobile Menu ────────────────────────────────────────────
  const toggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  const overlay = document.getElementById('nav-overlay');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      toggle.classList.toggle('open');
      document.body.style.overflow = isOpen ? 'hidden' : '';
      if (overlay) overlay.classList.toggle('show');
    });
    overlay.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggle.classList.remove('open');
      overlay.classList.remove('show');
      document.body.style.overflow = '';
    });
    navLinks.querySelectorAll('.nav-item').forEach(l => {
      l.addEventListener('click', () => {
        navLinks.classList.remove('open');
        toggle.classList.remove('open');
        document.body.style.overflow = '';
        if (overlay) overlay.classList.remove('show');
      });
    });
  }

  // ── Scroll Animation ───────────────────────────────────────
  const animEls = document.querySelectorAll('[data-anim]');
  if (animEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = el.dataset.delay ? 0 : 0;
        setTimeout(() => el.classList.add('in'), delay);
        io.unobserve(el);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    animEls.forEach(el => io.observe(el));
  }

  // ── Counter Animate ────────────────────────────────────────
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const countIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const end = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        const dur = 1400;
        const step = 16;
        const inc = end / (dur / step);
        let cur = 0;
        const timer = setInterval(() => {
          cur += inc;
          if (cur >= end) { cur = end; clearInterval(timer); }
          el.textContent = Math.floor(cur) + suffix;
        }, step);
        countIO.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(c => countIO.observe(c));
  }

  // ── Contact Form ───────────────────────────────────────────
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('.form-btn');
      const origText = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';
      btn.disabled = true;
      setTimeout(() => {
        form.style.display = 'none';
        const suc = document.getElementById('form-success');
        if (suc) suc.classList.add('show');
      }, 1300);
    });
  }

  // ── Active nav link ────────────────────────────────────────
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-item').forEach(l => {
    const href = l.getAttribute('href');
    if (href === page || href === '../' + page) l.classList.add('active');
    if (page.includes('services') || page.includes('-cleaning') || page.includes('fumigation') || page.includes('residential') || page.includes('kitchen')) {
      document.querySelectorAll('.nav-item[href*="services"]').forEach(sl => sl.classList.add('active'));
    }
  });

  // ── Service Filtering ──────────────────────────────────────────
  const maintenanceCardIds = [
    'svc-electrical', 'svc-glass-aluminum', 'svc-hvac', 'svc-plumbing',
    'svc-carpentry', 'svc-painting', 'svc-fire-safety', 'svc-swimming-pools'
  ];

  const filterServices = () => {
    const hash = window.location.hash;
    const listingContainer = document.getElementById('services-listing-container');
    const cleaningGrid = document.getElementById('services-grid');
    const detailWrap = document.getElementById('services-detail-wrap');
    const controls = document.getElementById('filter-controls');
    const allCards = document.querySelectorAll('.svc-card');
    const sections = document.querySelectorAll('.svc-detail-section');
    const sectionDivider = document.querySelector('.section-divider');
    const divisionCleaning = document.getElementById('division-cleaning');
    const divisionMaintenance = document.getElementById('division-maintenance');
    const allGrids = document.querySelectorAll('.services-grid');

    if (!cleaningGrid && !detailWrap) return;

    if (hash && hash.startsWith('#svc-')) {
      const targetId = hash.substring(1);
      const targetSection = document.getElementById('detail-' + targetId.replace('svc-', ''));

      if (!targetSection) return;

      if (listingContainer) listingContainer.style.display = 'none';

      if (detailWrap && targetSection) {
        sections.forEach(s => s.classList.remove('active'));
        detailWrap.style.opacity = '0';
        detailWrap.style.transform = 'translateY(20px)';
        detailWrap.style.display = 'block';
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            detailWrap.style.opacity = '';
            detailWrap.style.transform = '';
            detailWrap.classList.add('show');
            targetSection.classList.add('active');
          });
        });
      }

      setTimeout(() => {
        if (detailWrap) {
          const rect = detailWrap.getBoundingClientRect();
          window.scrollTo({ top: rect.top + window.scrollY - 100, behavior: 'smooth' });
        }
      }, 80);

    } else {
      if (listingContainer) listingContainer.style.display = '';
      allCards.forEach(c => c.classList.remove('filtered-out'));
      allGrids.forEach(g => g.style.display = '');

      if (detailWrap) {
        detailWrap.classList.remove('show');
        detailWrap.style.display = 'none';
        detailWrap.style.opacity = '';
        detailWrap.style.transform = '';
        sections.forEach(s => s.classList.remove('active'));
      }

      if (controls) controls.classList.remove('show');
      if (sectionDivider) sectionDivider.style.display = 'block';

      if (divisionCleaning) divisionCleaning.style.display = '';
      if (divisionMaintenance) divisionMaintenance.style.display = '';
    }
  };

  // ── Show-All Button ────────────────────────────────────────
  const showAllBtn = document.getElementById('show-all-btn');
  if (showAllBtn) {
    showAllBtn.addEventListener('click', () => {
      history.pushState(null, '', window.location.pathname + window.location.search);
      filterServices();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── Service Card Click Navigation ──────────────────────────
  const serviceCards = document.querySelectorAll('.svc-card');
  serviceCards.forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a') || e.target.closest('button')) return;
      e.preventDefault();
      history.pushState(null, '', '#' + card.id);
      filterServices();
    });
  });

  window.addEventListener('load', filterServices);
  window.addEventListener('hashchange', filterServices);
  window.addEventListener('popstate', filterServices);

  // ── Keyboard Navigation: ESC to close detail sections ───────
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const detailWrap = document.getElementById('services-detail-wrap');
      if (detailWrap && detailWrap.classList.contains('show')) {
        history.back();
      }
    }
  });

  // ── Smooth scroll for hash links ───────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (window.location.pathname.includes('services.html') && href.startsWith('#svc-')) {
        // Just let the hash change
      } else {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

})();

// ================================================================
// ENHANCEMENTS v2
// ================================================================

(function () {
  'use strict';

  // ── 1. Back-to-Top Button ─────────────────────────────────────
  const bttBtn = document.createElement('button');
  bttBtn.id = 'back-to-top';
  bttBtn.setAttribute('aria-label', 'Back to top');
  bttBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
  document.body.appendChild(bttBtn);

  window.addEventListener('scroll', () => {
    bttBtn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  bttBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── 2. Scroll Progress Bar ────────────────────────────────────
  const prog = document.createElement('div');
  prog.id = 'scroll-progress';
  document.body.appendChild(prog);

  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    prog.style.width = pct + '%';
  }, { passive: true });

  // ── 3. Sticky Mobile CTA ──────────────────────────────────────
  const mobileCta = document.createElement('a');
  mobileCta.id = 'mobile-sticky-cta';
  mobileCta.href = 'quote.html';
  mobileCta.innerHTML = '<i class="fas fa-file-invoice-dollar"></i> Get a Free Quote';
  mobileCta.className = 'btn btn-fire';
  document.body.appendChild(mobileCta);

  // ── 4. Active Section Nav Highlighting on Scroll ──────────────
  const sections = document.querySelectorAll('section[id]');
  if (sections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          document.querySelectorAll('.nav-item').forEach(link => {
            const href = link.getAttribute('href') || '';
            if (href.includes('#' + id)) {
              link.classList.add('active');
            }
          });
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    sections.forEach(s => sectionObserver.observe(s));
  }

  // ── 5. Add loading=lazy to all non-hero images ─────────────
  document.querySelectorAll('img').forEach(img => {
    const src = img.getAttribute('src') || '';
    const isHero = img.closest('.hero') || img.closest('.hero-main-card') || img.closest('.pg-hero');
    if (!isHero && !img.hasAttribute('loading')) {
      img.setAttribute('loading', 'lazy');
    }
  });

  // ── 6. FAQ Accordion ──────────────────────────────────────────
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-q');
    const answer = item.querySelector('.faq-a');
    if (!question || !answer) return;

    answer.style.maxHeight = '0';
    answer.style.overflow = 'hidden';
    answer.style.transition = 'max-height 0.4s cubic-bezier(0.16,1,0.3,1), padding 0.4s';

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(openItem => {
        openItem.classList.remove('open');
        const a = openItem.querySelector('.faq-a');
        if (a) a.style.maxHeight = '0';
      });
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 40 + 'px';
      }
    });
  });

  // ── 7. Real-time Form Validation ──────────────────────────────
  const validateField = (field) => {
    const val = field.value.trim();
    let valid = true;

    let err = field.parentElement.querySelector('.field-error');
    if (err) err.remove();
    field.classList.remove('field-invalid', 'field-valid');

    if (field.hasAttribute('required') && !val) {
      valid = false;
    } else if (field.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      valid = false;
    } else if (field.type === 'tel' && val && !/^[\d\s\+\-\(\)]{7,}$/.test(val)) {
      valid = false;
    }

    if (!valid && val !== '') {
      const errEl = document.createElement('span');
      errEl.className = 'field-error';
      errEl.textContent = field.type === 'email' ? 'Please enter a valid email address.' :
        field.type === 'tel' ? 'Please enter a valid phone number.' :
          'This field is required.';
      field.parentElement.appendChild(errEl);
      field.classList.add('field-invalid');
    } else if (val) {
      field.classList.add('field-valid');
    }
    return valid;
  };

  document.querySelectorAll('.form-group input, .form-group textarea, .form-group select').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('field-invalid')) validateField(field);
    });
  });

  document.querySelectorAll('form').forEach(f => {
    f.addEventListener('submit', e => {
      let allValid = true;
      f.querySelectorAll('.form-group input, .form-group textarea, .form-group select').forEach(field => {
        if (!validateField(field)) allValid = false;
      });
      if (!allValid) e.preventDefault();
    }, true);
  });

})();

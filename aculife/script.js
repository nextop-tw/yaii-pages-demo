/* ============================================================
   ACULIFE / INNO HEALTH TECHNOLOGY — script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. NAVBAR SCROLL EFFECT ─────────────────── */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    });
  }

  /* ── 2. ACTIVE NAV LINK ──────────────────────── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── 3. SCROLL REVEAL ────────────────────────── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ── 4. BACK TO TOP ──────────────────────────── */
  const btt = document.getElementById('backToTop');
  if (btt) {
    window.addEventListener('scroll', () => {
      btt.classList.toggle('visible', window.scrollY > 400);
    });
    btt.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── 5. HERO FADE-IN STAGGER ─────────────────── */
  const heroEls = document.querySelectorAll('.hero-content > *');
  heroEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.8s ease ${i * 0.15}s, transform 0.8s ease ${i * 0.15}s`;
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 100);
  });

  /* ── 6. COUNTER ANIMATION ────────────────────── */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          countObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => countObserver.observe(c));
  }

  function animateCounter(el) {
    const target   = parseInt(el.dataset.count, 10);
    const suffix   = el.dataset.suffix || '';
    const duration = 2000;
    const step     = 16;
    const steps    = duration / step;
    let current    = 0;
    const inc      = target / steps;
    const timer = setInterval(() => {
      current += inc;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current) + suffix;
    }, step);
  }

  /* ── 7. SMOOTH ANCHOR SCROLL ─────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── 8. NAVBAR COLLAPSE ON MOBILE CLICK ─────── */
  document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const toggler = document.querySelector('.navbar-toggler');
      const collapse = document.querySelector('.navbar-collapse');
      if (collapse && collapse.classList.contains('show')) {
        toggler && toggler.click();
      }
    });
  });

  /* ── 9. HERO ROTATING DOTS ───────────────────── */
  const dotsContainer = document.querySelector('.hero-dots');
  if (dotsContainer) {
    const positions = [
      { top: '5%',  left: '50%' },
      { top: '25%', left: '95%' },
      { top: '75%', left: '95%' },
      { top: '95%', left: '50%' },
      { top: '75%', left: '5%' },
      { top: '25%', left: '5%' },
    ];
    positions.forEach((pos, i) => {
      const dot = document.createElement('div');
      dot.className = 'hero-dot';
      Object.assign(dot.style, { top: pos.top, left: pos.left, animationDelay: `${i * 0.3}s` });
      dotsContainer.appendChild(dot);
    });
  }

  /* ── 10. FORM SUBMIT FEEDBACK ────────────────── */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = '✓ &nbsp; 訊息已送出，我們將盡快聯絡您';
      btn.disabled = true;
      btn.style.background = '#1a7a4a';
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled  = false;
        btn.style.background = '';
        form.reset();
      }, 4000);
    });
  }

});

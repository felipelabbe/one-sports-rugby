/* ============================================================
   CORE.JS — Shared utilities for One Sports pitch decks
   ============================================================ */

/* ---- PROGRESS BAR ---- */
function initProgressBar() {
  const bar = document.getElementById('progress-bar');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (window.scrollY / max * 100) + '%';
  }, { passive: true });
}

/* ---- ANIMATED COUNTER ---- */
// Uses GSAP. Call after GSAP is loaded.
function initCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;

    ScrollTrigger.create({
      trigger: el,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.fromTo({ val: 0 }, { val: target, duration: 2, ease: 'power2.out',
          onUpdate: function () {
            el.textContent = this.targets()[0].val.toFixed(decimals) + suffix;
          }
        });
      }
    });
  });
}

/* ---- VIDEO AUTO-PLAY on viewport ---- */
function initVideoAutoplay() {
  const videos = document.querySelectorAll('.phone__screen video, [data-autoplay]');
  if (!videos.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.play().catch(() => {});
      else e.target.pause();
    });
  }, { threshold: 0.4 });
  videos.forEach(v => obs.observe(v));
}

/* ---- VIDEO HOVER for cards ---- */
function initVideoHover() {
  document.querySelectorAll('.card [data-hover-video]').forEach(card => {
    const v = card.querySelector('video');
    if (!v) return;
    card.addEventListener('mouseenter', () => v.play().catch(() => {}));
    card.addEventListener('mouseleave', () => { v.pause(); v.currentTime = 0; });
  });
}

/* ---- NAV DOT INDICATOR ---- */
function initNavDots(sections) {
  const nav = document.getElementById('nav-dots');
  if (!nav || !sections.length) return;
  sections.forEach((id, i) => {
    const dot = document.createElement('button');
    dot.className = 'nav-dot';
    dot.setAttribute('aria-label', 'Ir a sección ' + (i + 1));
    dot.addEventListener('click', () => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    });
    nav.appendChild(dot);
  });

  const allDots = nav.querySelectorAll('.nav-dot');
  sections.forEach((id, i) => {
    ScrollTrigger.create({
      trigger: '#' + id,
      start: 'top center',
      end: 'bottom center',
      onToggle: self => {
        allDots[i]?.classList.toggle('active', self.isActive);
      }
    });
  });
}

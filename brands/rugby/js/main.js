/* ============================================================
   MAIN.JS — One Sports Rugby
   Requires: GSAP + ScrollTrigger (CDN), core.js loaded first
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  /* ---- init shared ---- */
  initProgressBar();
  initCounters();
  initVideoAutoplay();
  initNavDots([
    'hero', 'contexto', 'stat-87', 'quote-section',
    'perfil', 'ventajas', 'usa-system', 'kpis', 'crecimiento', 'cierre'
  ]);

  /* ---- NAV scroll class ---- */
  const nav = document.querySelector('.site-nav');
  window.addEventListener('scroll', () => {
    nav?.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  /* ============================================================
     HERO — staggered entrance
     ============================================================ */
  const heroTl = gsap.timeline({ delay: 0.3 });
  heroTl
    .from('.hero__eyebrow',  { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out' })
    .from('.hero__title',    { opacity: 0, y: 40, duration: 0.8, ease: 'power3.out' }, '-=0.3')
    .from('.hero__subtitle', { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out' }, '-=0.4')
    .from('.hero__badge',    { opacity: 0, scale: 0.8, duration: 0.5, ease: 'back.out(2)' }, '-=0.3')
    .from('.hero__ball-wrap',{ opacity: 0, scale: 0.7, rotation: -10, duration: 1, ease: 'power3.out' }, 0.2)
    .from('.hero__ring',     { opacity: 0, scale: 0.5, duration: 0.8, ease: 'power2.out' }, 0.5)
    .from('.hero__ring-2',   { opacity: 0, scale: 0.5, duration: 0.8, ease: 'power2.out' }, 0.6)
    .from('.hero__scroll',   { opacity: 0, y: 10, duration: 0.5 }, 1);

  /* ============================================================
     GENERIC FADE-UP triggers
     ============================================================ */
  gsap.utils.toArray('.fade-up').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true }
      }
    );
  });
  gsap.utils.toArray('.fade-left').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, x: -50 },
      {
        opacity: 1, x: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true }
      }
    );
  });
  gsap.utils.toArray('.fade-right').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, x: 50 },
      {
        opacity: 1, x: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true }
      }
    );
  });

  /* ============================================================
     CONTEXTO — cards stagger
     ============================================================ */
  gsap.fromTo('.contexto__card',
    { opacity: 0, y: 60 },
    {
      opacity: 1, y: 0,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.15,
      scrollTrigger: { trigger: '#contexto', start: 'top 70%', once: true }
    }
  );

  /* ============================================================
     STAT 87 — pinned counter section
     ============================================================ */
  ScrollTrigger.create({
    trigger: '#stat-87',
    start: 'top 60%',
    once: true,
    onEnter: () => {
      const el = document.querySelector('.stat87__number-display');
      if (!el || el.dataset.animated) return;
      el.dataset.animated = 'true';
      gsap.fromTo({ val: 0 },
        { val: 87, duration: 2.2, ease: 'power2.out',
          onUpdate: function() {
            el.textContent = Math.round(this.targets()[0].val) + '%';
          }
        }
      );
      gsap.from(el, { scale: 0.6, opacity: 0, duration: 1, ease: 'back.out(1.5)' });
    }
  });

  gsap.fromTo('.stat87__label-big',
    { opacity: 0, y: 30 },
    {
      opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: '#stat-87', start: 'top 65%', once: true }
    }
  );
  gsap.fromTo('.schools-marquee',
    { opacity: 0 },
    {
      opacity: 1, duration: 1,
      scrollTrigger: { trigger: '#stat-87', start: 'top 60%', once: true }
    }
  );

  /* ============================================================
     QUOTE — reveal line by line
     ============================================================ */
  gsap.fromTo('#quote-section .quote-card',
    { opacity: 0, x: -60 },
    {
      opacity: 1, x: 0, duration: 1.2, ease: 'power3.out',
      scrollTrigger: { trigger: '#quote-section', start: 'top 70%', once: true }
    }
  );

  /* ============================================================
     PERFIL — split entrance
     ============================================================ */
  gsap.fromTo('.perfil__left',
    { opacity: 0, x: -60 },
    {
      opacity: 1, x: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '#perfil', start: 'top 70%', once: true }
    }
  );
  gsap.fromTo('.perfil__stat-row',
    { opacity: 0, x: 60 },
    {
      opacity: 1, x: 0, duration: 0.7, ease: 'power3.out',
      stagger: 0.12,
      scrollTrigger: { trigger: '#perfil', start: 'top 65%', once: true }
    }
  );

  /* ============================================================
     VENTAJAS — stagger cards
     ============================================================ */
  gsap.fromTo('.ventaja-card',
    { opacity: 0, y: 50 },
    {
      opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
      stagger: 0.1,
      scrollTrigger: { trigger: '#ventajas', start: 'top 70%', once: true }
    }
  );

  /* ============================================================
     USA SYSTEM — division cards slide in
     ============================================================ */
  gsap.fromTo('.division-card',
    { opacity: 0, x: 40 },
    {
      opacity: 1, x: 0, duration: 0.7, ease: 'power3.out',
      stagger: 0.15,
      scrollTrigger: { trigger: '#usa-system', start: 'top 65%', once: true }
    }
  );
  gsap.fromTo('.season-col',
    { opacity: 0, y: 30 },
    {
      opacity: 1, y: 0, duration: 0.6, ease: 'power3.out',
      stagger: 0.15,
      scrollTrigger: { trigger: '.season-timeline', start: 'top 80%', once: true }
    }
  );

  /* ============================================================
     KPIs — bounce in
     ============================================================ */
  gsap.fromTo('.kpi-block',
    { opacity: 0, scale: 0.85 },
    {
      opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.5)',
      stagger: 0.1,
      scrollTrigger: { trigger: '#kpis', start: 'top 70%', once: true }
    }
  );

  /* ============================================================
     CHART — initialize when in view
     ============================================================ */
  ScrollTrigger.create({
    trigger: '#crecimiento',
    start: 'top 70%',
    once: true,
    onEnter: initGrowthChart
  });

  /* ============================================================
     CIERRE — pinned final reveal
     ============================================================ */
  const cierreTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#cierre',
      start: 'top 60%',
      once: true
    }
  });
  cierreTl
    .from('.cierre__headline',  { opacity: 0, y: 60, duration: 1, ease: 'power3.out' })
    .from('.cierre__subline',   { opacity: 0, y: 30, duration: 0.7, ease: 'power3.out' }, '-=0.4')
    .from('.cierre__brand',     { opacity: 0, scale: 0.8, duration: 0.7, ease: 'back.out(2)' }, '-=0.3')
    .from('.cierre__presented', { opacity: 0, duration: 0.5 }, '-=0.1');

});

/* ============================================================
   CHART — Rugby growth in Chile + USA Rugby market
   ============================================================ */
function initGrowthChart() {
  const ctx = document.getElementById('growth-chart');
  if (!ctx || ctx.dataset.initialized) return;
  ctx.dataset.initialized = 'true';

  const labels = ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'];
  const federados = [8200, 9500, 11000, 13200, 15800, 14000, 16500, 20000, 24000, 28000];
  const colegios  = [40, 55, 72, 95, 120, 110, 140, 180, 220, 260];
  const becasUsa  = [2, 4, 6, 9, 12, 10, 16, 22, 30, 38];

  new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Jugadores federados (Chile)',
          data: federados,
          borderColor: '#00d4ff',
          backgroundColor: 'rgba(0,212,255,0.06)',
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          pointBackgroundColor: '#00d4ff',
          yAxisID: 'y',
        },
        {
          label: 'Colegios con rugby',
          data: colegios,
          borderColor: '#f5a623',
          backgroundColor: 'rgba(245,166,35,0.04)',
          fill: false,
          tension: 0.4,
          pointRadius: 4,
          pointBackgroundColor: '#f5a623',
          yAxisID: 'y1',
        },
        {
          label: 'Becas rugby universitario EE.UU. (est.)',
          data: becasUsa,
          borderColor: 'rgba(180,100,255,0.8)',
          backgroundColor: 'transparent',
          fill: false,
          tension: 0.4,
          borderDash: [6,3],
          pointRadius: 4,
          pointBackgroundColor: 'rgba(180,100,255,0.8)',
          yAxisID: 'y1',
        }
      ]
    },
    options: {
      responsive: true,
      animation: { duration: 1500, easing: 'easeInOutQuart' },
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          position: 'top',
          labels: {
            color: 'rgba(221,230,240,0.7)',
            font: { family: 'JetBrains Mono', size: 11 },
            boxWidth: 16,
            padding: 20
          }
        },
        tooltip: {
          backgroundColor: '#0a1020',
          borderColor: 'rgba(0,212,255,0.2)',
          borderWidth: 1,
          titleColor: '#00d4ff',
          bodyColor: 'rgba(221,230,240,0.8)',
          padding: 12,
          titleFont: { family: 'Barlow Condensed', size: 14 },
          bodyFont: { family: 'DM Sans', size: 12 },
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: { color: 'rgba(221,230,240,0.4)', font: { family: 'JetBrains Mono', size: 10 } }
        },
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: { color: 'rgba(0,212,255,0.6)', font: { family: 'JetBrains Mono', size: 10 } }
        },
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          grid: { drawOnChartArea: false },
          ticks: { color: 'rgba(245,166,35,0.6)', font: { family: 'JetBrains Mono', size: 10 } }
        }
      }
    }
  });
}

/* ═══════════════════════════════════════════════════════
   FOTORADIO — main.js
   Hamburger menu · Player tabs · Year filter · Giscus lazy
═══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── HAMBURGER MENU ─────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const navMobile = document.getElementById('nav-mobile');

  if (hamburger && navMobile) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      navMobile.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    // chiudi cliccando un link del menu mobile
    navMobile.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMobile.classList.remove('open');
        document.body.style.overflow = '';
        hamburger.setAttribute('aria-expanded', false);
      });
    });

    // chiudi con ESC
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && hamburger.classList.contains('open')) {
        hamburger.classList.remove('open');
        navMobile.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  /* ── PLAYER TABS (Spotify / YouTube) ───────────── */
  document.querySelectorAll('.player-wrap').forEach(wrap => {
    const tabs   = wrap.querySelectorAll('.player-tab');
    const embeds = wrap.querySelectorAll('.player-embed');

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => {
        tabs.forEach(t   => t.classList.remove('active'));
        embeds.forEach(e => e.classList.remove('active'));
        tab.classList.add('active');
        if (embeds[i]) embeds[i].classList.add('active');
      });
    });

    // attiva il primo tab di default
    if (tabs[0])   tabs[0].classList.add('active');
    if (embeds[0]) embeds[0].classList.add('active');
  });

  /* ── YEAR FILTER (archivio puntate) ─────────────── */
  const yearBtns  = document.querySelectorAll('.year-btn');
  const archItems = document.querySelectorAll('.archive-item[data-year]');

  if (yearBtns.length && archItems.length) {
    yearBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        yearBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const selected = btn.dataset.year; // 'all' oppure es. '2019'

        archItems.forEach(item => {
          if (selected === 'all' || item.dataset.year === selected) {
            item.removeAttribute('hidden');
          } else {
            item.setAttribute('hidden', '');
          }
        });
      });
    });
  }

  /* ── GISCUS LAZY LOAD (commenti) ─────────────────── */
  const commentsSection = document.getElementById('comments');
  if (commentsSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const script = document.createElement('script');
          script.src               = 'https://giscus.app/client.js';
          script.dataset.repo      = 'REPO_OWNER/fotoradio-comments'; // da configurare
          script.dataset.repoId    = 'REPO_ID';                        // da configurare
          script.dataset.category  = 'Commenti';
          script.dataset.categoryId = 'CATEGORY_ID';                   // da configurare
          script.dataset.mapping   = 'pathname';
          script.dataset.strict    = '0';
          script.dataset.reactionsEnabled = '1';
          script.dataset.emitMetadata     = '0';
          script.dataset.inputPosition    = 'bottom';
          script.dataset.theme            = 'dark';
          script.dataset.lang             = 'it';
          script.crossOrigin              = 'anonymous';
          script.async                    = true;
          commentsSection.appendChild(script);
          observer.disconnect();
        }
      });
    }, { rootMargin: '200px' });

    observer.observe(commentsSection);
  }

});

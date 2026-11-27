(() => {
  'use strict';

  const PHONE = '5571985189148';
  const MOBILE = '(max-width: 760px)';
  const REVEAL_SELECTOR = '.section-heading,.care-grid article,.program-art,.about-art,.gallery,.mentor img';

  function configureWhatsApp() {
    document.querySelectorAll('[data-wa]').forEach(link => {
      link.href = `https://wa.me/${PHONE}?text=${encodeURIComponent(link.dataset.wa)}`;
      link.target = '_blank';
      link.rel = 'noopener';
    });
  }

  function configureMenu() {
    const toggle = document.querySelector('.menu');
    const nav = document.querySelector('#links');
    if (!toggle || !nav) return;
    const mobile = window.matchMedia(MOBILE);
    const setOpen = open => {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    };
    const isOpen = () => nav.classList.contains('open');
    toggle.addEventListener('click', () => setOpen(!isOpen()));
    nav.addEventListener('click', event => {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener('click', event => {
      if (isOpen() && !nav.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
    });
    const resetMenu = () => setOpen(false);
    if (mobile.addEventListener) mobile.addEventListener('change', resetMenu);
    else mobile.addListener(resetMenu);
    document.documentElement.classList.add('menu-ready');
  }

  function configureReveals() {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(REVEAL_SELECTOR).forEach(element => {
      observer.observe(element);
      element.classList.add('reveal');
    });
    document.documentElement.classList.add('js');
  }

  configureWhatsApp();
  configureMenu();
  configureReveals();
})();

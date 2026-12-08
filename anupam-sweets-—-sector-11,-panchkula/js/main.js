/**
 * Anupam Sweets — Core Vanilla JS Interactions
 * Handles preloader, character reveals, staggered nav links,
 * magnetic buttons, subheader drawer, mobile menu, and mouse parallax/repulsion.
 */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Preloader Curtain
     ------------------------------------------------------------------------ */
  function initPreloader() {
    const preloader = document.querySelector('.preloader');
    if (!preloader) return;

    const skip = sessionStorage.getItem('anupam_preloader_skip') === '1';
    if (skip || prefersReducedMotion) {
      preloader.style.display = 'none';
      return;
    }

    const counterEl = preloader.querySelector('[data-preloader-counter]');
    let progress = 0;
    const duration = 680;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      progress = Math.min(100, Math.round((elapsed / duration) * 100));
      if (counterEl) counterEl.textContent = progress + '%';

      if (progress < 100) {
        requestAnimationFrame(step);
      } else {
        setTimeout(function () {
          preloader.classList.add('is-done');
          setTimeout(function () {
            preloader.style.display = 'none';
          }, 760);
        }, 140);
      }
    }

    requestAnimationFrame(step);

    // Mark internal navigation clicks so returning home skips heavy curtain
    document.addEventListener('click', function (e) {
      const link = e.target.closest('a');
      if (!link) return;
      const href = link.getAttribute('href') || '';
      if (!href || href.startsWith('#') || href.startsWith('tel:') || href.startsWith('mailto:') || link.target === '_blank') {
        return;
      }
      sessionStorage.setItem('anupam_preloader_skip', '1');
    });
  }

  /* ------------------------------------------------------------------------
     2. Hero Character Split Reveal
     ------------------------------------------------------------------------ */
  function initCharReveal() {
    const els = document.querySelectorAll('[data-ix-reveal="chars"]');
    els.forEach(function (el) {
      const text = el.textContent.trim();
      if (!text) return;
      const words = text.split(/\s+/);
      el.textContent = '';

      let charIndex = 0;
      words.forEach(function (word, wIdx) {
        const wordSpan = document.createElement('span');
        wordSpan.style.display = 'inline-block';
        wordSpan.style.whiteSpace = 'nowrap';

        Array.from(word).forEach(function (ch) {
          const mask = document.createElement('span');
          mask.className = 'char-mask';
          const inner = document.createElement('span');
          inner.className = 'char-inner';
          inner.textContent = ch;
          inner.style.transitionDelay = (charIndex * 22 + 120) + 'ms';
          mask.appendChild(inner);
          wordSpan.appendChild(mask);
          charIndex++;
        });

        el.appendChild(wordSpan);
        if (wIdx < words.length - 1) {
          el.appendChild(document.createTextNode(' '));
        }
      });

      requestAnimationFrame(function () {
        setTimeout(function () {
          el.querySelectorAll('.char-inner').forEach(function (inner) {
            inner.classList.add('is-revealed');
          });
        }, prefersReducedMotion ? 0 : 280);
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Staggered Link Hover
     ------------------------------------------------------------------------ */
  function initStaggerLinks() {
    if (prefersReducedMotion) return;
    document.querySelectorAll('[stagger-link]').forEach(function (link) {
      const textNode = link.querySelector('[stagger-link-text]') || link;
      const raw = textNode.textContent.trim();
      if (!raw || textNode.dataset.staggerReady === '1') return;
      textNode.dataset.staggerReady = '1';
      textNode.textContent = '';

      Array.from(raw).forEach(function (ch, idx) {
        const span = document.createElement('span');
        span.className = 'stagger-char';
        span.textContent = ch === ' ' ? '\u00A0' : ch;
        span.style.transitionDelay = (idx * 12) + 'ms';
        textNode.appendChild(span);
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Magnetic Hover Pull
     ------------------------------------------------------------------------ */
  function initMagnetic() {
    if (prefersReducedMotion || window.matchMedia('(pointer: coarse)').matches) return;
    document.querySelectorAll('[data-magnetic]').forEach(function (el) {
      const strength = parseFloat(el.getAttribute('data-magnetic-strength') || '0.28');
      el.addEventListener('mousemove', function (e) {
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        el.style.transform = 'translate3d(' + (relX * strength).toFixed(1) + 'px, ' + (relY * strength).toFixed(1) + 'px, 0)';
      });
      el.addEventListener('mouseleave', function () {
        el.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Header 4-Tile Menu Preview Drawer + Mobile Burger Drawer
     ------------------------------------------------------------------------ */
  function initNavigationDrawers() {
    const toggleBtn = document.querySelector('[data-menu-preview-toggle]');
    const drawer = document.querySelector('.subheader-container');

    if (toggleBtn && drawer) {
      function setOpen(open) {
        drawer.classList.toggle('is-open', open);
        toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      }

      toggleBtn.addEventListener('click', function (e) {
        e.preventDefault();
        const isOpen = drawer.classList.contains('is-open');
        setOpen(!isOpen);
      });

      document.addEventListener('click', function (e) {
        if (!drawer.classList.contains('is-open')) return;
        if (!e.target.closest('.header-wrapper')) {
          setOpen(false);
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') setOpen(false);
      });
    }

    const burgerBtn = document.querySelector('.burger-btn');
    const mobileMenu = document.querySelector('.menu-wrapper');
    if (burgerBtn && mobileMenu) {
      burgerBtn.addEventListener('click', function () {
        const open = !mobileMenu.classList.contains('is-open');
        mobileMenu.classList.toggle('is-open', open);
        burgerBtn.classList.toggle('is-open', open);
        burgerBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        const label = burgerBtn.querySelector('.burger-label');
        if (label) label.textContent = open ? 'close' : 'menu';
      });

      mobileMenu.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          mobileMenu.classList.remove('is-open');
          burgerBtn.classList.remove('is-open');
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. Mouse Parallax + Radial Repulsion Floating Spices
     ------------------------------------------------------------------------ */
  function initParallaxScene() {
    if (prefersReducedMotion) return;
    const scenes = document.querySelectorAll('[data-parallax="scene"]');
    scenes.forEach(function (scene) {
      const els = Array.from(scene.querySelectorAll('[data-layer]'));
      if (!els.length) return;

      const items = els.map(function (el) {
        return {
          el: el,
          layer: parseFloat(el.dataset.layer || '0.5'),
          rot: parseFloat(el.dataset.rot || '0'),
          phX: Math.random() * Math.PI * 2,
          phY: Math.random() * Math.PI * 2,
          phR: Math.random() * Math.PI * 2,
          repX: 0,
          repY: 0
        };
      });

      let targetX = 0;
      let targetY = 0;
      let curX = 0;
      let curY = 0;
      let mouseX = -9999;
      let mouseY = -9999;
      let last = null;
      let elapsed = 0;

      document.addEventListener('mousemove', function (e) {
        targetX = e.clientX / window.innerWidth - 0.5;
        targetY = e.clientY / window.innerHeight - 0.5;
        mouseX = e.clientX;
        mouseY = e.clientY;
      });

      document.addEventListener('mouseleave', function () {
        targetX = 0;
        targetY = 0;
        mouseX = -9999;
        mouseY = -9999;
      });

      function tick(now) {
        if (last === null) last = now;
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        elapsed += dt;

        curX += (targetX - curX) * 0.06;
        curY += (targetY - curY) * 0.06;

        items.forEach(function (item) {
          const d = item.layer;
          const ft = elapsed * 0.9;
          const fX = Math.sin(ft * 0.7 + item.phX) * 7;
          const fY = Math.sin(ft + item.phY) * 9;
          const fR = Math.sin(ft * 0.5 + item.phR) * 5;

          const mX = curX * -75 * d;
          const mY = curY * -55 * d;

          const rect = item.el.getBoundingClientRect();
          const cx = rect.left + rect.width * 0.5;
          const cy = rect.top + rect.height * 0.5;
          const dx = mouseX - cx;
          const dy = mouseY - cy;
          const dist = Math.hypot(dx, dy);

          let tRepX = 0;
          let tRepY = 0;
          if (dist < 260 && dist > 1) {
            const force = (1 - dist / 260) * 32;
            tRepX = (-dx / dist) * force;
            tRepY = (-dy / dist) * force;
          }

          item.repX += (tRepX - item.repX) * 0.08;
          item.repY += (tRepY - item.repY) * 0.08;

          const tx = mX + fX + item.repX;
          const ty = mY + fY + item.repY;
          item.el.style.transform =
            'translate3d(' + tx.toFixed(1) + 'px, ' + ty.toFixed(1) + 'px, 0) rotate(' + (item.rot + fR).toFixed(2) + 'deg)';
        });

        requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
    });
  }

  /* ------------------------------------------------------------------------
     7. Scroll Intersection Reveals
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    items.forEach(function (el) { io.observe(el); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initPreloader();
    initCharReveal();
    initStaggerLinks();
    initMagnetic();
    initNavigationDrawers();
    initParallaxScene();
    initScrollReveals();
  });
})();

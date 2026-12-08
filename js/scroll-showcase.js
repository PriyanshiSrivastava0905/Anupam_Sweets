/**
 * Anupam Sweets — Scroll Showcase, Curved Velocity Text & Subpage Interactions
 * Pure Vanilla JS · No Frameworks
 */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Sticky 4-Dish Scroll Showcase (.hp-section-2)
     ------------------------------------------------------------------------ */
  function initDishShowcase() {
    const section = document.querySelector('.hp-section-2');
    const wrapper = document.querySelector('.flawors-slider-wrapper');
    if (!section || !wrapper) return;

    const dishes = [
      {
        theme: 'red',
        stampTop: 'Punjabi',
        stampBottom: 'Classic',
        bigWord: 'BHATURE',
        price: '₹160',
        name: 'Chole Bhature',
        desc: 'Two golden pillowy bhature served with slow-simmered Amritsari chole, ginger juliennes, pickled onions, and mint chutney.',
        img: 'assets/images/chole-bhature.jpg',
        alt: 'Punjabi Chole Bhature served hot at Anupam Sweets Sector 11 Panchkula'
      },
      {
        theme: 'brown',
        stampTop: 'South',
        stampBottom: 'Indian',
        bigWord: 'DOSA',
        price: '₹180',
        name: 'Masala Dosa',
        desc: 'Paper-crisp roasted rice & lentil crepe stuffed with tempered potato masala, served with steaming sambar and twin chutneys.',
        img: 'assets/images/masala-dosa.jpg',
        alt: 'Crisp Masala Dosa on banana leaf with sambar and chutneys'
      },
      {
        theme: 'orange',
        stampTop: 'Pure Desi',
        stampBottom: 'Ghee',
        bigWord: 'JALEBI',
        price: '₹140',
        name: 'Kesar Jalebi & Rabri',
        desc: 'Hot, crackling saffron-infused jalebi spirals dipped in fragrant cardamom syrup and paired with chilled pistachio rabri.',
        img: 'assets/images/kesar-jalebi.jpg',
        alt: 'Hot Desi Ghee Kesar Jalebi and kulhad rabri'
      },
      {
        theme: 'lemon',
        stampTop: 'House',
        stampBottom: 'Special',
        bigWord: 'THALI',
        price: '₹280',
        name: 'Royal Veg Thali',
        desc: 'A wholesome Panchkula favorite: Paneer Butter Masala, creamy Dal Makhani, Aloo Gobhi, Boondi Raita, Stuffed Paneer Naan, Pulao & Gulab Jamun.',
        img: 'assets/images/royal-thali.jpg',
        alt: 'Pure Vegetarian North Indian Royal Thali in brass platter'
      }
    ];

    const stampTopEl = wrapper.querySelector('[data-dish-stamp-top]');
    const stampBottomEl = wrapper.querySelector('[data-dish-stamp-bottom]');
    const bigWordEl = wrapper.querySelector('[data-dish-word]');
    const imgEl = wrapper.querySelector('[data-dish-img]');
    const priceEl = wrapper.querySelector('[data-dish-price]');
    const nameEl = wrapper.querySelector('[data-dish-name]');
    const descEl = wrapper.querySelector('[data-dish-desc]');
    const dotBtns = Array.from(wrapper.querySelectorAll('[data-dish-index]'));

    let currentIdx = -1;

    function applyDish(idx) {
      if (idx === currentIdx || !dishes[idx]) return;
      currentIdx = idx;
      const d = dishes[idx];

      wrapper.setAttribute('data-theme', d.theme);
      if (stampTopEl) stampTopEl.textContent = d.stampTop;
      if (stampBottomEl) stampBottomEl.textContent = d.stampBottom;
      if (bigWordEl) bigWordEl.textContent = d.bigWord;
      if (imgEl) {
        imgEl.src = d.img;
        imgEl.alt = d.alt;
      }
      if (priceEl) priceEl.textContent = d.price;
      if (nameEl) nameEl.textContent = d.name;
      if (descEl) descEl.textContent = d.desc;

      dotBtns.forEach(function (btn, bIdx) {
        btn.classList.toggle('is-active', bIdx === idx);
      });
    }

    dotBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const idx = parseInt(btn.getAttribute('data-dish-index') || '0', 10);
        applyDish(idx);
        const rect = section.getBoundingClientRect();
        const sectionTop = window.scrollY + rect.top;
        const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
        const targetY = sectionTop + (idx / dishes.length + 0.05) * scrollable;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      });
    });

    function onScroll() {
      const rect = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const progress = scrolled / total;
      const idx = Math.min(dishes.length - 1, Math.floor(progress * dishes.length));
      applyDish(idx);
    }

    applyDish(0);
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ------------------------------------------------------------------------
     2. Sticky 5-Pillar Horizontal Stack (.hp-section-3) + Curved Velocity SVG
     ------------------------------------------------------------------------ */
  function initHeritageSection() {
    const section = document.querySelector('.hp-section-3');
    if (section && !prefersReducedMotion) {
      const cards = Array.from(section.querySelectorAll('.benefit-wrapper'));
      // Cards slide in sequentially from right: is-5 stays base or slides out/in
      // We stack is-1 (base) -> is-2 -> is-3 -> is-4 -> is-5 sliding from 100% -> 0%
      const slidingCards = cards.slice(1); // is-2 .. is-5

      function updateCards() {
        if (window.innerWidth <= 991) {
          cards.forEach(function (c) { c.style.transform = ''; });
          return;
        }
        const rect = section.getBoundingClientRect();
        const total = Math.max(1, section.offsetHeight - window.innerHeight);
        const progress = Math.min(Math.max(-rect.top / total, 0), 1);

        slidingCards.forEach(function (card, idx) {
          const segStart = idx / slidingCards.length;
          const segEnd = (idx + 1) / slidingCards.length;
          const local = Math.min(Math.max((progress - segStart) / (segEnd - segStart), 0), 1);
          const translateX = (1 - local) * 100;
          card.style.transform = 'translate3d(' + translateX.toFixed(2) + '%, 0, 0)';
        });
      }

      window.addEventListener('scroll', updateCards, { passive: true });
      window.addEventListener('resize', updateCards, { passive: true });
      updateCards();
    }

    // Curved SVG Scroll-Velocity TextPath (matching Henrietta script #16)
    const tp = document.getElementById('anupam-tp');
    if (tp && !prefersReducedMotion) {
      let offset = 0;
      let velocity = 0.25;
      const friction = 0.96;
      const repeatLen = 740;
      let lastScroll = window.scrollY;

      function tick() {
        velocity = velocity * friction + 0.12;
        offset = (offset + velocity) % repeatLen;
        if (offset < 0) offset += repeatLen;
        tp.setAttribute('startOffset', (-offset).toFixed(1) + 'px');
        requestAnimationFrame(tick);
      }

      window.addEventListener('wheel', function (e) {
        velocity = Math.max(-18, Math.min(18, velocity + e.deltaY * 0.015));
      }, { passive: true });

      window.addEventListener('scroll', function () {
        const dy = window.scrollY - lastScroll;
        lastScroll = window.scrollY;
        velocity = Math.max(-18, Math.min(18, velocity + dy * 0.012));
      }, { passive: true });

      requestAnimationFrame(tick);
    }
  }

  /* ------------------------------------------------------------------------
     3. Menu Page Category Filter Tabs
     ------------------------------------------------------------------------ */
  function initMenuFilters() {
    const tabContainer = document.querySelector('[data-menu-filters]');
    if (!tabContainer) return;

    const tabs = Array.from(tabContainer.querySelectorAll('[data-filter]'));
    const cards = Array.from(document.querySelectorAll('[data-category]'));

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const filter = tab.getAttribute('data-filter');
        tabs.forEach(function (t) {
          t.classList.toggle('is-active', t === tab);
        });
        cards.forEach(function (card) {
          const cat = card.getAttribute('data-category');
          const match = filter === 'all' || cat === filter;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Gallery Page Lightbox
     ------------------------------------------------------------------------ */
  function initGalleryLightbox() {
    const lightbox = document.getElementById('gallery-lightbox');
    if (!lightbox) return;

    const img = lightbox.querySelector('.lightbox-img');
    const caption = lightbox.querySelector('.lightbox-caption');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const tiles = document.querySelectorAll('.gallery-tile');

    function close() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
    }

    tiles.forEach(function (tile) {
      tile.addEventListener('click', function () {
        const src = tile.getAttribute('data-img');
        const cap = tile.getAttribute('data-caption');
        if (img && src) img.src = src;
        if (img && cap) img.alt = cap;
        if (caption) caption.textContent = cap || '';
        lightbox.classList.add('is-open');
        lightbox.setAttribute('aria-hidden', 'false');
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', close);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox.classList.contains('is-open')) close();
    });
  }

  /* ------------------------------------------------------------------------
     5. Contact & Bulk Mithai Order Form Validation
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById('anupam-contact-form');
    if (!form) return;

    const status = document.getElementById('form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = (form.querySelector('#contact-name')?.value || '').trim();
      const phone = (form.querySelector('#contact-phone')?.value || '').trim();
      const message = (form.querySelector('#contact-message')?.value || '').trim();

      const validPhone = /^[+\d\s-]{8,16}$/.test(phone);
      if (!name || !validPhone || message.length < 6) {
        if (status) {
          status.className = 'form-status is-error';
          status.textContent = 'Please enter your name, a valid phone number, and a brief note about your order or table inquiry.';
        }
        return;
      }

      if (status) {
        status.className = 'form-status is-success';
        status.textContent = 'Thank you, ' + name + '. Your inquiry for Anupam Sweets (Sector 11, Panchkula) is logged—for immediate assistance call +91 172 256 4641.';
      }
      form.reset();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initDishShowcase();
    initHeritageSection();
    initMenuFilters();
    initGalleryLightbox();
    initContactForm();
  });
})();

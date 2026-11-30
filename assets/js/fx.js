/* Playful Particle, Floating Score & Confetti Effects (Respects reducedMotion 100%) */
(function (global) {
  'use strict';

  const COLORS = ['#2563EB', '#F59E0B', '#16A34A', '#EC4899', '#8B5CF6', '#06B6D4'];
  const SHAPES = ['★', '✦', '●', '▲', '♦'];

  function isMotionReduced() {
    if (document.documentElement.dataset.reducedMotion === 'true') return true;
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function getLayer() {
    let layer = document.getElementById('th4-fx-layer');
    if (!layer) {
      layer = document.createElement('div');
      layer.id = 'th4-fx-layer';
      layer.className = 'th4-fx-layer';
      layer.setAttribute('aria-hidden', 'true');
      document.body.appendChild(layer);
    }
    return layer;
  }

  function burst(x, y, count) {
    if (isMotionReduced()) return;
    const layer = getLayer();
    const n = count || 16;
    const cx = typeof x === 'number' ? x : window.innerWidth / 2;
    const cy = typeof y === 'number' ? y : window.innerHeight / 2;

    for (let i = 0; i < n; i++) {
      const el = document.createElement('span');
      el.className = 'th4-fx-spark';
      const angle = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.4;
      const dist = 50 + Math.random() * 75;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 20;
      const color = COLORS[i % COLORS.length];
      el.textContent = SHAPES[i % SHAPES.length];
      el.style.left = cx + 'px';
      el.style.top = cy + 'px';
      el.style.color = color;
      el.style.setProperty('--dx', dx.toFixed(1) + 'px');
      el.style.setProperty('--dy', dy.toFixed(1) + 'px');
      el.style.setProperty('--rot', Math.round((Math.random() - 0.5) * 320) + 'deg');
      layer.appendChild(el);
      setTimeout(() => el.remove(), 820);
    }
  }

  function burstFromElement(el, count) {
    if (!el || !el.getBoundingClientRect) {
      burst(window.innerWidth / 2, window.innerHeight * 0.45, count);
      return;
    }
    const r = el.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, count);
  }

  function floatText(x, y, text, color) {
    if (isMotionReduced()) return;
    const layer = getLayer();
    const el = document.createElement('span');
    el.className = 'th4-fx-float';
    el.textContent = text;
    el.style.left = (typeof x === 'number' ? x : window.innerWidth / 2) + 'px';
    el.style.top = (typeof y === 'number' ? y : window.innerHeight * 0.4) + 'px';
    if (color) el.style.color = color;
    layer.appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }

  function confetti(count) {
    if (isMotionReduced()) return;
    const layer = getLayer();
    const n = count || 42;
    for (let i = 0; i < n; i++) {
      const piece = document.createElement('span');
      piece.className = 'th4-fx-confetti';
      piece.style.left = (Math.random() * 100).toFixed(2) + 'vw';
      piece.style.backgroundColor = COLORS[i % COLORS.length];
      piece.style.setProperty('--fall-dur', (1.8 + Math.random() * 1.4).toFixed(2) + 's');
      piece.style.setProperty('--delay', (Math.random() * 0.45).toFixed(2) + 's');
      piece.style.setProperty('--sway', Math.round((Math.random() - 0.5) * 140) + 'px');
      layer.appendChild(piece);
      setTimeout(() => piece.remove(), 3800);
    }
  }

  function pulseStars() {
    const pill = document.querySelector('.th4-star-pill');
    if (!pill || isMotionReduced()) return;
    pill.classList.remove('th4-star-pill--pop');
    void pill.offsetWidth;
    pill.classList.add('th4-star-pill--pop');
  }

  global.TH4FX = {
    burst,
    burstFromElement,
    floatText,
    confetti,
    pulseStars
  };
})(window);

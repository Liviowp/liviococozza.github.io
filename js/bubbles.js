(() => {
  'use strict';
  const canvas = document.getElementById('bubblesCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const speedScale = reduced ? 0.45 : 1.65;
  const isSmallScreen = window.matchMedia('(max-width: 700px)').matches;
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.25);
  const bubbleCount = isSmallScreen ? 20 : 38;
  let width = 0, height = 0, running = false, lastFrame = 0;
  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  class Bubble {
    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : height + Math.random() * 80;
      this.r = Math.random() * 5 + 1.8;
      this.speed = (Math.random() * 1.0 + 0.65) * speedScale;
      this.alpha = Math.random() * 0.38 + 0.14;
      this.phase = Math.random() * Math.PI * 2;
      this.swing = Math.random() * 0.012 * speedScale;
    }
    constructor() { this.reset(true); }
    update() {
      this.y -= this.speed;
      this.phase += this.swing;
      this.x += Math.sin(this.phase) * 0.42 * speedScale;
      if (this.y < -12) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(56,189,248,${this.alpha})`;
      ctx.shadowBlur = 3;
      ctx.shadowColor = 'rgba(56,189,248,0.35)';
      ctx.fill();
    }
  }
  const bubbles = Array.from({ length: bubbleCount }, () => new Bubble());
  function frame(timestamp) {
    if (document.hidden) { running = false; return; }
    if (timestamp - lastFrame < 16) { requestAnimationFrame(frame); return; }
    lastFrame = timestamp;
    ctx.clearRect(0, 0, width, height);
    bubbles.forEach(b => { b.update(); b.draw(); });
    requestAnimationFrame(frame);
  }
  function start() {
    if (running || document.hidden) return;
    running = true;
    requestAnimationFrame(frame);
  }
  // Defer the decorative canvas work until after the initial page rendering.
  // This keeps the hero content as the priority for mobile LCP.
  const initializeBubbles = () => {
    window.setTimeout(() => {
      if (document.hidden) return;
      ctx.clearRect(0, 0, width, height);
      bubbles.forEach(b => b.draw());
      start();
    }, 1200);
  };
  if (document.readyState === 'complete') initializeBubbles();
  else window.addEventListener('load', initializeBubbles, { once: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) running = false;
    else start();
  });
})();
/**
 * Lightweight Theme-Aware Canvas Particle Network
 * Reads CSS theme variables dynamically and pauses when tab is hidden.
 */

(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.getElementById('bg-particles');
  if (!canvas || prefersReducedMotion) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let animationId = null;
  let palette = {
    a: 'rgba(85, 200, 255, 0.48)',
    b: 'rgba(139, 92, 246, 0.44)',
    line: 'rgba(165, 180, 204, 0.1)',
  };

  function syncThemeColors() {
    const styles = getComputedStyle(document.documentElement);
    palette = {
      a: styles.getPropertyValue('--particle-a').trim() || palette.a,
      b: styles.getPropertyValue('--particle-b').trim() || palette.b,
      line: styles.getPropertyValue('--particle-line').trim() || palette.line,
    };
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initParticles();
  }

  function initParticles() {
    const targetCount = width < 768 ? 16 : Math.min(34, Math.floor((width * height) / 42000));
    particles = Array.from({ length: targetCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      radius: Math.random() * 1.4 + 0.9,
      useB: i % 2 === 1,
    }));
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);
    const maxDist = width < 768 ? 95 : 130;

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.useB ? palette.b : palette.a;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < maxDist) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = palette.line;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }
    }

    animationId = window.requestAnimationFrame(drawFrame);
  }

  function start() {
    if (!animationId) animationId = window.requestAnimationFrame(drawFrame);
  }

  function stop() {
    if (animationId) {
      window.cancelAnimationFrame(animationId);
      animationId = null;
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });

  window.addEventListener('kck-theme-change', syncThemeColors);

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resizeCanvas, 180);
  });

  syncThemeColors();
  resizeCanvas();
  start();
})();

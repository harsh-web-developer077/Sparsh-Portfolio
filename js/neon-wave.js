
(() => {
  "use strict";

  const canvas = document.getElementById("neonWaveCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d", {
    alpha: true,
    desynchronized: true
  });

  if (!ctx) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const hero = canvas.closest(".neon-hero");

  let width = 0;
  let height = 0;
  let dpr = 1;
  let frame = 0;
  let lastFrame = 0;
  let raf = 0;

  const FPS_INTERVAL = 1000 / 30;

  function resize() {
    const rect = hero.getBoundingClientRect();

    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);

    // Lower resolution means less GPU work.
    dpr = Math.min(window.devicePixelRatio || 1, 1.25);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw(timestamp) {
    if (document.hidden) {
      raf = 0;
      return;
    }

    if (!reducedMotion && timestamp - lastFrame < FPS_INTERVAL) {
      raf = requestAnimationFrame(draw);
      return;
    }

    lastFrame = timestamp;

    ctx.clearRect(0, 0, width, height);

    // One soft ambient glow, instead of a glow on every line.
    const glow = ctx.createRadialGradient(
      width * .82, height * .27, 0,
      width * .82, height * .27, width * .55
    );

    glow.addColorStop(0, "rgba(120,255,0,.12)");
    glow.addColorStop(.55, "rgba(75,150,0,.035)");
    glow.addColorStop(1, "rgba(0,0,0,0)");

    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    const spacing = width < 600 ? 19 : 21;
    const lineCount = Math.ceil(height / spacing) + 10;
    const movement = reducedMotion ? 0 : (frame * .22) % spacing;

    // Perspective laser lines.
    ctx.lineWidth = .8;
    ctx.strokeStyle = "rgba(183,255,40,.48)";
    ctx.shadowBlur = 0;

    for (let i = -5; i < lineCount; i++) {
      const baseY = height * .15 + i * spacing + movement;

      ctx.beginPath();

      // Fewer points per line = significantly less work.
      const points = 42;

      for (let p = 0; p <= points; p++) {
        const progress = p / points;
        const x = progress * width;

        const curve = Math.pow(progress, 2.1);
        const y = baseY + (height * .22 - baseY) * curve;

        if (p === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      ctx.stroke();
    }

    // A single bright curved horizon.
    ctx.beginPath();

    for (let p = 0; p <= 42; p++) {
      const progress = p / 42;
      const x = width * (.42 + progress * .58);

      const y = height * .77 -
        height * .53 * Math.pow(x / width, 2.1);

      if (p === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    ctx.strokeStyle = "rgba(198,255,61,.78)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    if (!reducedMotion) {
      frame++;
      raf = requestAnimationFrame(draw);
    }
  }

  function start() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    resize();
    lastFrame = 0;

    if (reducedMotion) {
      draw(0);
    } else {
      raf = requestAnimationFrame(draw);
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    } else {
      start();
    }
  });

  window.addEventListener("resize", resize, { passive: true });

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(resize);
    observer.observe(hero);
  }

  start();
})();

(() => {
  "use strict";

  const canvas = document.getElementById("neonWaveCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let frame = 0;
  let animationId = null;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    const spacing = width < 600 ? 13 : 11;
    const vanishX = width * 0.99;
    const vanishY = height * 0.23;
    const startY = height * 0.13;
    const lineCount = Math.ceil(height / spacing) + 25;
    const drift = reducedMotion ? 0 : (frame * 0.17) % spacing;

    // Subtle green atmosphere
    const glow = ctx.createRadialGradient(
      width * 0.88, height * 0.28, 0,
      width * 0.88, height * 0.28, width * 0.72
    );

    glow.addColorStop(0, "rgba(139,255,0,0.10)");
    glow.addColorStop(0.45, "rgba(93,180,0,0.035)");
    glow.addColorStop(1, "rgba(0,0,0,0)");

    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    // Perspective laser lines
    for (let i = -12; i < lineCount; i++) {
      const baseY = startY + i * spacing + drift;
      const hue = 72 + (i % 5) * 2;

      ctx.beginPath();

      for (let step = 0; step <= 120; step++) {
        const x = (step / 120) * width;
        const progress = x / width;

        // The lines bend upward into a shared vanishing area.
        const curve = Math.pow(progress, 2.15);
        const bend = (vanishY - baseY) * curve;

        // A very small travelling wave keeps the field alive.
        const wave = reducedMotion
          ? 0
          : Math.sin(progress * 5.4 + frame * 0.009 + i * 0.12)
            * 1.6 * progress;

        const y = baseY + bend + wave;

        if (step === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      const distance = Math.abs(baseY - vanishY);
      const opacity = Math.max(
        0.12,
        0.58 - distance / (height * 1.8)
      );

      ctx.strokeStyle =
        "hsla(" + hue + ", 100%, 62%, " + opacity + ")";

      ctx.lineWidth = width < 600 ? 0.7 : 0.85;

      ctx.shadowColor = "rgba(167,255,0,.8)";
      ctx.shadowBlur = width < 600 ? 4 : 7;
      ctx.stroke();
    }

    // Bright curved edge at the vanishing point
    ctx.beginPath();

    for (let step = 0; step <= 100; step++) {
      const x = width * 0.45 + (width * 0.55) * (step / 100);
      const progress = x / width;
      const y = height * 0.77 -
        height * 0.54 * Math.pow(progress, 2.2);

      if (step === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    ctx.strokeStyle = "rgba(196,255,61,.7)";
    ctx.lineWidth = 1.1;
    ctx.shadowColor = "#baff25";
    ctx.shadowBlur = 18;
    ctx.stroke();

    ctx.shadowBlur = 0;

    if (!reducedMotion) {
      frame++;
      animationId = requestAnimationFrame(draw);
    }
  }

  function start() {
    if (animationId) cancelAnimationFrame(animationId);
    resize();
    draw();
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (animationId) cancelAnimationFrame(animationId);
      animationId = null;
    } else if (!reducedMotion) {
      start();
    }
  });

  window.addEventListener("resize", resize, { passive: true });
  start();
})();


const fs = require("fs");
const path = require("path");

const root = process.cwd();

function read(file) {
  return fs.readFileSync(path.join(root, file), "utf8");
}

function write(file, data) {
  const target = path.join(root, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, data, "utf8");
  console.log("Updated:", file);
}

if (!fs.existsSync(path.join(root, "index.html"))) {
  console.error("Run this script inside your Sparsh Portfolio folder.");
  process.exit(1);
}

// 1. INSERT THE 3D GLASS OBJECT

let html = read("index.html");

const objectMarkup = `
<div class="neon-glass-object" aria-hidden="true">
  <div class="glass-ring ring-back"></div>
  <div class="glass-ring ring-middle"></div>
  <div class="glass-ring ring-front"></div>
  <div class="glass-core"></div>
  <div class="glass-reflection"></div>
</div>
`;

if (!html.includes('class="neon-glass-object"')) {
  const marker = '<div class="neon-hero-main">';

  if (!html.includes(marker)) {
    console.error("Hero section not found. No HTML changes made.");
    process.exit(1);
  }

  html = html.replace(marker, marker + objectMarkup);
}

write("index.html", html);

// 2. ADD 3D OBJECT CSS

const objectCSS = `

/* ===== 3D GLASS NEON OBJECT ===== */

.neon-hero-main {
  position: relative;
  isolation: isolate;
}

.neon-glass-object {
  position: absolute;
  z-index: -1;
  left: 53%;
  top: 45%;
  width: clamp(190px, 28vw, 390px);
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  pointer-events: none;
  perspective: 900px;
  filter: drop-shadow(0 0 35px rgba(135,255,0,.20));
}

.glass-ring {
  position: absolute;
  inset: 8%;
  border-radius: 50%;
  transform-style: preserve-3d;
  background:
    conic-gradient(
      from 20deg,
      #071300 0deg,
      #48d900 45deg,
      #caff26 85deg,
      #f0ff89 105deg,
      #1c7900 145deg,
      #051000 190deg,
      #8bff00 245deg,
      #d9ff4c 285deg,
      #092000 330deg,
      #071300 360deg
    );

  -webkit-mask:
    radial-gradient(
      circle,
      transparent 0 34%,
      #000 36% 54%,
      transparent 57%
    );

  mask:
    radial-gradient(
      circle,
      transparent 0 34%,
      #000 36% 54%,
      transparent 57%
    );

  box-shadow:
    inset 0 0 28px rgba(190,255,80,.65),
    0 0 30px rgba(120,255,0,.35);
}

.ring-back {
  transform: rotateX(63deg) rotateY(-24deg) rotateZ(-30deg) scale(1.05);
  opacity: .82;
  filter: blur(1px);
}

.ring-middle {
  inset: 14%;
  transform: rotateX(65deg) rotateY(18deg) rotateZ(35deg) scale(1.02);
  opacity: .95;
}

.ring-front {
  inset: 20%;
  transform: rotateX(58deg) rotateY(-12deg) rotateZ(-42deg);
  opacity: .9;
  filter: brightness(1.3);
}

.glass-core {
  position: absolute;
  width: 34%;
  height: 34%;
  left: 33%;
  top: 33%;
  border-radius: 50%;
  background:
    radial-gradient(
      circle at 32% 25%,
      rgba(180,255,110,.32),
      rgba(12,35,5,.88) 50%,
      #020702 75%
    );
  border: 1px solid rgba(205,255,125,.55);
  box-shadow:
    inset 0 0 25px rgba(100,255,0,.22),
    0 0 30px rgba(130,255,0,.18);
  transform: rotateX(18deg);
}

.glass-reflection {
  position: absolute;
  width: 50%;
  height: 12%;
  left: 24%;
  top: 20%;
  border-radius: 50%;
  background: rgba(220,255,180,.23);
  filter: blur(13px);
  transform: rotate(-32deg);
}

@media (max-width: 600px) {
  .neon-glass-object {
    left: 62%;
    top: 34%;
    width: 230px;
    opacity: .75;
  }

  .neon-heading {
    position: relative;
    z-index: 2;
  }
}

@media (prefers-reduced-motion: reduce) {
  .neon-glass-object {
    animation: none !important;
  }
}
`;

const cssPath = path.join(root, "css/neon-agency.css");

if (!fs.existsSync(cssPath)) {
  console.error("css/neon-agency.css not found.");
  process.exit(1);
}

let currentCSS = fs.readFileSync(cssPath, "utf8");

if (!currentCSS.includes("3D GLASS NEON OBJECT")) {
  fs.appendFileSync(cssPath, objectCSS, "utf8");
  console.log("Added 3D glass object CSS.");
} else {
  console.log("3D object CSS already exists.");
}

// 3. REPLACE HEAVY ANIMATION WITH OPTIMIZED VERSION

const optimizedAnimation = `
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
`;

write("js/neon-wave.js", optimizedAnimation);

console.log("");
console.log("======================================");
console.log("NEON GLASS + PERFORMANCE FIX COMPLETE");
console.log("======================================");
console.log("3D glass ring added.");
console.log("Laser animation optimized.");
console.log("30 FPS cap enabled.");
console.log("Canvas resolution reduced.");
console.log("Existing backend and app.js untouched.");

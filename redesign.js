
const fs = require("fs");
const path = require("path");

const ROOT = process.cwd();

function writeFile(relativePath, content) {
  const filePath = path.join(ROOT, relativePath);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content.trimStart(), "utf8");
  console.log("UPDATED:", relativePath);
}

function updateFile(relativePath, callback) {
  const filePath = path.join(ROOT, relativePath);

  if (!fs.existsSync(filePath)) {
    console.log("SKIPPED (not found):", relativePath);
    return;
  }

  const oldContent = fs.readFileSync(filePath, "utf8");
  const newContent = callback(oldContent);

  fs.writeFileSync(filePath, newContent, "utf8");
  console.log("UPDATED:", relativePath);
}

// ================================================
// 1. NEW HOMEPAGE HERO
// ================================================

const hero = `
<section class="neon-hero" id="home">
  <canvas id="neonWaveCanvas" aria-hidden="true"></canvas>
  <div class="neon-hero-shade"></div>

  <div class="neon-hero-inner">
    <div class="neon-topline">
      <span class="neon-label">
        <i></i> DIGITAL ENGINEERING STUDIO
      </span>
      <span class="neon-index">INTRO <b>01</b></span>
    </div>

    <div class="neon-hero-main">
      <div class="neon-heading-wrap">
        <p class="neon-kicker">DESIGN · ENGINEERING · INNOVATION</p>

        <h1 class="neon-heading">
          Creative
          <span><em>Digital</em> Agency<span class="neon-period">.</span></span>
        </h1>
      </div>

      <div class="neon-hero-description">
        <span class="neon-year">SPARSH PORTFOLIO</span>
        <p>
          We design and engineer meaningful digital experiences,
          websites and software products built for the real world.
        </p>
        <a href="projects.html" class="neon-text-link">
          EXPLORE OUR WORK <span>↗</span>
        </a>
      </div>
    </div>

    <div class="neon-hero-bottom">
      <a href="booking.html" class="neon-contact-button">
        Start a project <span>↗</span>
      </a>

      <a href="#services" class="neon-scroll">
        <span class="neon-scroll-line"></span>
        SCROLL TO EXPLORE
      </a>

      <span class="neon-bottom-note">BUILT WITH PURPOSE.</span>
    </div>
  </div>
</section>
`;

// ================================================
// 2. PREMIUM NEON AGENCY THEME
// ================================================

const css = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@300;400;500;600;700;800&display=swap');

:root {
  --bg: #030604;
  --panel: #080d09;
  --panel2: #0d140d;
  --text: #f4f5f0;
  --muted: #999f96;
  --line: rgba(220,255,205,.13);
  --lime: #c6ff3d;
  --lime2: #a8ed21;
  --shadow: 0 25px 90px rgba(0,0,0,.5);
  --radius: 2px;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 90px;
  background: var(--bg);
}

body {
  margin: 0;
  color: var(--text);
  background: var(--bg);
  font-family: 'DM Sans', sans-serif;
  line-height: 1.65;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

body::after {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 5;
  opacity: .035;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.45'/%3E%3C/svg%3E");
}

a {
  color: inherit;
  text-decoration: none;
}

button, input, textarea, select {
  font: inherit;
}

.container {
  width: min(1240px, calc(100% - 9vw));
  margin-inline: auto;
}

h1, h2, h3, h4 {
  font-family: 'Manrope', sans-serif;
  letter-spacing: -.055em;
  line-height: 1.1;
  color: var(--text);
}

h1 {
  font-weight: 400;
}

h2 {
  font-size: clamp(35px, 5vw, 65px);
  font-weight: 400;
}

h3 {
  font-weight: 500;
}

p {
  color: var(--muted);
}

.gradient-text {
  color: var(--lime);
  background: none;
  -webkit-text-fill-color: var(--lime);
}

.small, .muted {
  color: var(--muted);
}

/* BACKGROUND CANVAS */

#neonWaveCanvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
  opacity: .9;
}

.topbar,
main,
footer,
body > section,
body > div:not(#neonWaveCanvas) {
  position: relative;
  z-index: 1;
}

main, footer {
  background: transparent;
}

/* NAVIGATION */

.topbar {
  position: absolute;
  top: 28px;
  left: 0;
  right: 0;
  z-index: 100;
  background: transparent;
  border: 0;
  backdrop-filter: none;
}

.nav {
  width: min(1240px, calc(100% - 9vw));
  min-height: 64px;
  height: auto;
  padding: 0 0 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  background: rgba(0,0,0,.84);
  border: 1px solid rgba(255,255,255,.13);
  backdrop-filter: blur(20px);
}

.brand {
  color: white;
  font-family: 'Manrope', sans-serif;
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -.04em;
}

.brand-mark {
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  border-radius: 0;
  color: #101509;
  background: var(--lime);
  box-shadow: none;
  font-weight: 800;
}

.brand small {
  color: #92978d;
  font-size: 8px;
  letter-spacing: .15em;
}

.navlinks {
  gap: 3px;
}

.navlinks a {
  color: #c1c5bc;
  font-size: 12px;
  border-radius: 0;
  padding: 12px 13px;
  transition: color .25s ease;
}

.navlinks a:hover,
.navlinks a.active {
  color: var(--lime);
  background: transparent;
}

.nav-actions {
  gap: 0;
}

.nav-actions .btn {
  border-radius: 0;
  min-height: 64px;
  padding-inline: 22px;
}

.nav-actions .btn-primary {
  background: var(--lime);
  color: #080b05;
  box-shadow: none;
}

.nav-actions .btn-ghost {
  border: 0;
  color: white;
  background: transparent;
}

.menu-toggle {
  border-radius: 0;
  background: var(--lime);
  color: #050805;
  border: 0;
}

/* BUTTONS */

.btn {
  border-radius: 0;
  padding: 14px 22px;
  font-size: 12px;
  letter-spacing: .015em;
  transition: .25s ease;
}

.btn-primary {
  color: #080b05;
  background: var(--lime);
  box-shadow: 0 0 30px rgba(198,255,61,.12);
}

.btn-primary:hover {
  background: #d7ff78;
  box-shadow: 0 0 40px rgba(198,255,61,.25);
}

.btn-ghost {
  color: white;
  background: rgba(255,255,255,.025);
  border: 1px solid var(--line);
}

.btn-ghost:hover {
  border-color: var(--lime);
  color: var(--lime);
}

/* HERO */

.neon-hero {
  position: relative;
  isolation: isolate;
  min-height: 100svh;
  overflow: hidden;
  display: flex;
  align-items: stretch;
  background: #020402;
  border-bottom: 1px solid rgba(198,255,61,.18);
}

.neon-hero #neonWaveCanvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -2;
}

.neon-hero-shade {
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(90deg, rgba(0,0,0,.82), transparent 75%),
    linear-gradient(0deg, #020402 0%, transparent 45%, rgba(0,0,0,.38) 100%);
  pointer-events: none;
}

.neon-hero-inner {
  width: min(1240px, calc(100% - 9vw));
  margin: auto;
  padding-top: 155px;
  padding-bottom: 30px;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.neon-topline {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 18px;
  border-bottom: 1px solid rgba(255,255,255,.17);
}

.neon-label {
  color: #d1d5cb;
  font-size: 10px;
  letter-spacing: .13em;
}

.neon-label i {
  display: inline-block;
  width: 7px;
  height: 7px;
  margin-right: 8px;
  background: var(--lime);
  box-shadow: 0 0 13px var(--lime);
}

.neon-index {
  color: #a4a99e;
  font-size: 11px;
}

.neon-index b {
  display: inline-block;
  margin-left: 16px;
  padding: 5px 0 5px 16px;
  color: var(--lime);
  border-left: 1px solid var(--lime);
}

.neon-hero-main {
  display: grid;
  grid-template-columns: 1fr 250px;
  align-items: end;
  gap: 40px;
  padding: 65px 0 60px;
}

.neon-kicker {
  margin: 0 0 22px;
  color: var(--lime);
  font-size: 10px;
  letter-spacing: .2em;
}

.neon-heading {
  margin: 0;
  font-size: clamp(72px, 11.5vw, 160px);
  font-weight: 300;
  line-height: .84;
  letter-spacing: -.085em;
  color: #f4f5f0;
}

.neon-heading > span {
  display: block;
  margin-top: 28px;
  white-space: nowrap;
}

.neon-heading em {
  font-style: normal;
  color: var(--lime);
}

.neon-period {
  color: var(--lime);
}

.neon-hero-description {
  max-width: 260px;
  padding-bottom: 8px;
}

.neon-year {
  display: block;
  color: var(--lime);
  font-size: 13px;
  margin-bottom: 17px;
  letter-spacing: .1em;
}

.neon-hero-description p {
  color: #b8bdb3;
  font-size: 13px;
  line-height: 1.7;
}

.neon-text-link {
  display: inline-flex;
  align-items: center;
  gap: 20px;
  margin-top: 18px;
  color: white;
  font-size: 10px;
  letter-spacing: .1em;
}

.neon-text-link span {
  color: var(--lime);
  font-size: 20px;
  transition: transform .2s ease;
}

.neon-text-link:hover span {
  transform: translate(4px,-4px);
}

.neon-hero-bottom {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  align-items: end;
  padding-top: 22px;
  border-top: 1px solid rgba(255,255,255,.16);
}

.neon-contact-button {
  justify-self: start;
  padding: 14px 19px;
  background: var(--lime);
  color: #090d05;
  font-size: 12px;
  font-weight: 700;
}

.neon-contact-button span {
  margin-left: 22px;
}

.neon-scroll {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  color: #c3c8bd;
  font-size: 9px;
  letter-spacing: .14em;
}

.neon-scroll-line {
  height: 36px;
  width: 1px;
  background: linear-gradient(var(--lime), transparent);
  box-shadow: 0 0 12px var(--lime);
}

.neon-bottom-note {
  justify-self: end;
  color: #8f9689;
  font-size: 9px;
  letter-spacing: .14em;
}

/* SECTIONS */

.section {
  padding: 110px 0;
  background: rgba(3,7,4,.91);
  border-bottom: 1px solid rgba(255,255,255,.055);
}

.section-head {
  margin-bottom: 45px;
}

.section-head p {
  max-width: 430px;
  color: #a1a69c;
  font-size: 14px;
}

.eyebrow {
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--lime);
  font-size: 10px;
  letter-spacing: .16em;
}

.dot {
  width: 6px;
  height: 6px;
  background: var(--lime);
  box-shadow: 0 0 12px var(--lime);
}

.grid {
  gap: 1px;
  background: rgba(255,255,255,.12);
  border: 1px solid rgba(255,255,255,.12);
}

.card {
  padding: 30px;
  border: 0;
  border-radius: 0;
  background: #070b07;
  box-shadow: none;
}

.card:hover {
  transform: translateY(-4px);
  border-color: transparent;
  background: #10180a;
  box-shadow: inset 0 0 0 1px rgba(198,255,61,.25);
}

.card h3 {
  font-size: 22px;
}

.card p {
  color: #a1a69c;
  font-size: 13px;
}

.card-icon {
  border-radius: 0;
  color: var(--lime);
  border: 1px solid rgba(198,255,61,.28);
  background: rgba(198,255,61,.06);
}

.project-card {
  padding: 0;
  background: #070b07;
}

.project-visual {
  height: 190px;
  background: #111a0a !important;
  border-bottom: 1px solid rgba(198,255,61,.16);
}

.project-visual:before,
.project-visual:after {
  border-radius: 0;
  border-color: rgba(198,255,61,.3);
  background: rgba(198,255,61,.045);
}

.project-visual span {
  color: var(--lime);
}

.project-body {
  padding: 25px;
}

.project-body .meta {
  color: var(--lime);
  letter-spacing: .13em;
}

.project-body p {
  color: #9ca397;
}

.offer {
  border-radius: 0;
  border: 1px solid rgba(198,255,61,.25);
  background: #090e07;
  padding: 42px;
}

.offer strong {
  color: var(--lime);
}

.offer .eyebrow {
  color: var(--lime);
}

.offer p {
  color: #aeb4a8;
}

.cta-panel {
  border-radius: 0;
  padding: 65px 30px;
  border: 1px solid rgba(198,255,61,.28);
  background:
    radial-gradient(ellipse at 50% 100%,rgba(143,255,0,.12),transparent 60%),
    #070b07;
}

.cta-panel p {
  color: #a8aea2;
}

.page-hero {
  padding: 180px 0 65px;
  background: rgba(3,7,4,.86);
}

.page-hero p {
  color: #a8aea2;
}

.tag {
  border-radius: 0;
  border-color: rgba(198,255,61,.2);
  background: rgba(198,255,61,.035);
  color: #c1c8b8;
}

/* FORMS AND ACCOUNT PAGES */

.form-wrap,
.auth-card {
  border-radius: 0;
  border: 1px solid rgba(198,255,61,.17);
  background: #080d08;
  box-shadow: var(--shadow);
}

.field label {
  color: #d5dacd;
}

.field input,
.field textarea,
.field select {
  border-radius: 0;
  border-color: rgba(255,255,255,.16);
  background: #030603;
}

.field input:focus,
.field textarea:focus,
.field select:focus {
  border-color: var(--lime);
  box-shadow: 0 0 0 2px rgba(198,255,61,.12);
}

.inline-link {
  color: var(--lime);
}

.notice.success {
  background: #13210b;
  color: #d4ff9b;
}

.notice.error {
  background: #301313;
  color: #ffc2c2;
}

/* FOOTER */

.footer {
  margin-top: 0;
  border-top: 1px solid rgba(198,255,61,.15);
  background: #020402;
}

.footer-grid {
  padding: 65px 0;
}

.footer h4 {
  color: white;
  font-size: 12px;
  letter-spacing: .08em;
}

.footer a,
.footer p {
  color: #92998e;
  font-size: 12px;
}

.footer a:hover {
  color: var(--lime);
}

.copyright {
  border-color: rgba(255,255,255,.1);
  color: #737a70;
}

/* ACCESSIBILITY */

a:focus-visible,
button:focus-visible,
input:focus-visible,
textarea:focus-visible,
select:focus-visible {
  outline: 2px solid var(--lime);
  outline-offset: 4px;
}

.skip-link {
  background: var(--lime);
  color: #050805;
}

img {
  max-width: 100%;
  height: auto;
}

/* RESPONSIVE */

@media (max-width: 900px) {
  .topbar {
    top: 12px;
  }

  .nav {
    width: calc(100% - 28px);
    padding-left: 12px;
  }

  .navlinks {
    top: 68px;
    background: #080d08;
    border: 1px solid rgba(198,255,61,.2);
  }

  .navlinks a {
    color: #e6eadf;
  }

  .nav-actions .btn {
    min-height: 50px;
    padding-inline: 13px;
  }

  .neon-hero-inner {
    width: calc(100% - 9vw);
    padding-top: 145px;
  }

  .neon-hero-main {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .neon-hero-description {
    max-width: 420px;
  }

  .neon-heading {
    font-size: clamp(65px, 12vw, 110px);
  }

  .grid {
    grid-template-columns: repeat(2,1fr);
  }

  .footer-grid {
    grid-template-columns: repeat(2,1fr);
  }
}

@media (max-width: 600px) {
  .container {
    width: calc(100% - 32px);
  }

  .nav {
    min-height: 54px;
  }

  .brand {
    font-size: 16px;
  }

  .brand-mark {
    width: 29px;
    height: 29px;
  }

  .brand small {
    font-size: 7px;
  }

  .nav-actions .btn-ghost {
    display: none;
  }

  .nav-actions .btn-primary {
    display: none;
  }

  .neon-hero-inner {
    width: calc(100% - 34px);
    padding-top: 115px;
    padding-bottom: 20px;
  }

  .neon-topline {
    padding-bottom: 12px;
  }

  .neon-label {
    font-size: 8px;
  }

  .neon-hero-main {
    padding: 70px 0 55px;
    gap: 35px;
  }

  .neon-heading {
    font-size: clamp(58px, 13.5vw, 83px);
    line-height: .9;
  }

  .neon-heading > span {
    margin-top: 15px;
  }

  .neon-kicker {
    font-size: 8px;
  }

  .neon-hero-description {
    max-width: 300px;
  }

  .neon-hero-description p {
    font-size: 12px;
  }

  .neon-hero-bottom {
    grid-template-columns: 1fr 1fr;
  }

  .neon-scroll {
    justify-self: end;
  }

  .neon-bottom-note {
    display: none;
  }

  .section {
    padding: 70px 0;
  }

  .grid {
    grid-template-columns: 1fr;
  }

  .offer {
    padding: 25px;
  }

  .page-hero {
    padding-top: 130px;
  }

  .footer-grid {
    grid-template-columns: 1fr 1fr;
    gap: 25px 15px;
  }

  .copyright {
    flex-direction: column;
  }

  .form-wrap,
  .auth-card {
    padding: 22px;
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *, *::before, *::after {
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
  }
}
`;

// ================================================
// 3. ANIMATED PERSPECTIVE LASER BACKGROUND
// ================================================

const animation = `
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
`;

// ================================================
// 4. APPLY CHANGES
// ================================================

const homepage = path.join(ROOT, "index.html");

if (!fs.existsSync(homepage)) {
  console.error("ERROR: index.html not found.");
  console.error("Run this script inside your Sparsh Portfolio folder.");
  process.exit(1);
}

updateFile("index.html", (html) => {
  // Replace the old hero section.
  const heroPattern = /<section class="hero">[\s\S]*?<\/section>/i;

  if (!heroPattern.test(html)) {
    console.error("Could not find the existing homepage hero section.");
    console.error("No homepage changes were made.");
    process.exit(1);
  }

  html = html.replace(heroPattern, hero);

  // Remove the previous animation reference if present.
  html = html.replace(
    /<script[^>]*src=["']\/js\/kinetic-grid\.js["'][^>]*><\/script>/gi,
    ""
  );

  // Add the new stylesheet once.
  if (!html.includes("/css/neon-agency.css")) {
    html = html.replace(
      /<link[^>]*href=["']css\/style\.css["'][^>]*>/i,
      (match) => match + '\\n<link rel="stylesheet" href="/css/neon-agency.css">'
    );
  }

  // Add the new animation script once.
  if (!html.includes("/js/neon-wave.js")) {
    html = html.replace(
      /<\/body>/i,
      '<script src="/js/neon-wave.js" defer></script>\\n</body>'
    );
  }

  return html;
});

// Write the theme and animation files.
writeFile("css/neon-agency.css", css);
writeFile("js/neon-wave.js", animation);

// Apply the theme to all other public pages without touching admin styling.
const publicPages = [
  "about.html",
  "services.html",
  "projects.html",
  "contact.html",
  "booking.html",
  "signin.html",
  "signup.html",
  "forgot-password.html",
  "reset-password.html",
  "dashboard.html"
];

for (const page of publicPages) {
  updateFile(page, (html) => {
    if (!html.includes("/css/neon-agency.css")) {
      html = html.replace(
        /<link[^>]*href=["']css\/style\.css["'][^>]*>/i,
        (match) => match + '\\n<link rel="stylesheet" href="/css/neon-agency.css">'
      );
    }
    return html;
  });
}

console.log("\\n======================================");
console.log("SPARSH NEON AGENCY DESIGN INSTALLED");
console.log("======================================");
console.log("New hero: installed");
console.log("Neon theme: installed");
console.log("Perspective laser animation: installed");
console.log("Existing application JS: preserved");
console.log("Backend and environment variables: untouched");
console.log("\\nNext: test locally, then push to GitHub.");

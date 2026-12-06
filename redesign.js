
const fs = require("fs");
const path = require("path");

const ROOT = process.cwd();

function read(file) {
  return fs.readFileSync(path.join(ROOT, file), "utf8");
}

function write(file, content) {
  const target = path.join(ROOT, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content, "utf8");
  console.log("UPDATED:", file);
}

const projects = [
  {
    key: "jajus-mart",
    name: "Jaju's Mart",
    url: "https://jaju-s-mart.onrender.com",
    color: "#43D9C5"
  },
  {
    key: "titan-gym",
    name: "TITAN GYM",
    url: "https://titan-gym-pha0.onrender.com",
    color: "#FF7557"
  },
  {
    key: "bizcalc",
    name: "BizCalc",
    url: "https://business-flowchart.onrender.com",
    color: "#48B9FF"
  },
  {
    key: "e-mitra",
    name: "e-Mitra Kendra",
    url: "https://apna-e-mitra.onrender.com",
    color: "#42D6A4"
  },
  {
    key: "bazario",
    name: "Bazario",
    url: "https://marketplace.onrender.com",
    color: "#B68CFF"
  },
  {
    key: "news",
    name: "News Website",
    url: "https://news-power.onrender.com",
    color: "#8AB4FF"
  },
  {
    key: "lifeos",
    name: "LifeOS",
    url: "https://lifeos-odh9.onrender.com",
    color: "#5BD6FF"
  },
  {
    key: "titan-fitness",
    name: "Titan-GYM-Fitness",
    url: "https://titan-gym-fitness.onrender.com",
    color: "#FFBA58"
  },
  {
    key: "protools",
    name: "ProTools",
    url: "https://protools150.onrender.com",
    color: "#B8F34B"
  },
  {
    key: "jaju-cement",
    name: "Jaju Cement Suppliers",
    url: "https://jsc-77.onrender.com",
    color: "#D6A16B"
  },
  {
    key: "board-prep",
    name: "Board Prep",
    url: "https://boards-prep-1cm1.onrender.com",
    color: "#63B8F5"
  }
];

const byUrl = new Map(projects.map(p => [p.url, p]));

// 1. CLEAN LITERAL \n FROM ALL HTML FILES

function cleanHtmlFiles(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (
      entry.name === "node_modules" ||
      entry.name === ".git"
    ) continue;

    const full = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      cleanHtmlFiles(full);
      continue;
    }

    if (!entry.name.endsWith(".html")) continue;

    let html = fs.readFileSync(full, "utf8");

    // Remove accidental literal backslash-n sequences.
    html = html.replace(/\\n/g, "\n");

    fs.writeFileSync(full, html, "utf8");
  }
}

cleanHtmlFiles(ROOT);
console.log("Cleaned accidental literal \\n from HTML files.");

// 2. REPLACE HERO OBJECT

let home = read("index.html");

const newObject = `
<div class="neon-glass-object" aria-hidden="true">
  <div class="emerald-ring">
    <div class="emerald-inner">
      <div class="emerald-rays"></div>
      <div class="emerald-ray-core"></div>
    </div>
    <div class="emerald-glass-highlight"></div>
  </div>
  <div class="emerald-light-halo"></div>
</div>
`;

const objectRegex =
  /<div class="neon-glass-object"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>/;

if (objectRegex.test(home)) {
  home = home.replace(objectRegex, newObject);
} else if (!home.includes('class="emerald-ring"')) {
  home = home.replace(
    '<div class="neon-hero-main">',
    '<div class="neon-hero-main">' + newObject
  );
}

write("index.html", home);

// 3. PROJECT SCREENSHOT THUMBNAILS

function updateProjectCards(file) {
  if (!fs.existsSync(path.join(ROOT, file))) return;

  let html = read(file);

  html = html.replace(
    /<article class="card project-card">([\s\S]*?)<\/article>/g,
    (whole, content) => {
      const match = content.match(/href="(https:\/\/[^"]+)"/);
      if (!match) return whole;

      const project = byUrl.get(match[1]);
      if (!project) return whole;

      const visual = `
<div class="project-visual" style="--project-accent:${project.color}">
  <img
    src="assets/projects/${project.key}.webp"
    alt="${project.name} website screenshot"
    loading="lazy"
    decoding="async"
    onerror="this.style.display='none'"
  >
  <span class="project-image-label">${project.name}</span>
</div>`;

      const updated = content.replace(
        /<div class="project-visual"[^>]*>[\s\S]*?<\/div>/,
        visual
      );

      return `<article class="card project-card" style="--project-accent:${project.color}">${updated}</article>`;
    }
  );

  write(file, html);
}

updateProjectCards("projects.html");
updateProjectCards("index.html");

// 4. NEW FONT + EMERALD GLASS DESIGN

const css = `

/* =====================================
   SPARSH NEON V2
   ===================================== */

@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap');

:root {
  --lime: #c6ff3d;
  --emerald: #00b86b;
  --emerald-light: #70ffbd;
  --bg: #020503;
  --text: #f4f6ef;
}

body {
  font-family: 'DM Sans', sans-serif;
}

h1, h2, h3, h4, .brand {
  font-family: 'Space Grotesk', sans-serif;
}

/* Smaller typography on every page except homepage */
body:not(:has(.neon-hero)) h1 {
  font-size: clamp(32px, 4.2vw, 54px);
  line-height: 1.08;
}

body:not(:has(.neon-hero)) h2 {
  font-size: clamp(28px, 3.5vw, 43px);
  line-height: 1.15;
}

body:not(:has(.neon-hero)) h3 {
  font-size: clamp(18px, 2vw, 23px);
}

body:not(:has(.neon-hero)) p {
  font-size: 13px;
  line-height: 1.75;
}

body:not(:has(.neon-hero)) .page-hero {
  padding-top: 155px;
  padding-bottom: 55px;
}

/* HERO OBJECT POSITION */

.neon-hero-main {
  position: relative;
  isolation: isolate;
}

.neon-glass-object {
  position: absolute;
  z-index: -1;
  left: 55%;
  top: 39%;
  width: clamp(230px, 31vw, 420px);
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  perspective: 1000px;
  pointer-events: none;
  filter: drop-shadow(0 0 32px rgba(0,255,135,.2));
}

.emerald-ring {
  position: absolute;
  inset: 9%;
  border-radius: 50%;
  transform-style: preserve-3d;
  transform: rotateX(62deg) rotateZ(-32deg);
  background:
    linear-gradient(#001b10,#001b10) padding-box,
    conic-gradient(
      from 20deg,
      #063b24,
      #8affc1,
      #00a75b,
      #e0fff0,
      #007c42,
      #00e58b,
      #063b24
    ) border-box;
  border: clamp(18px, 3vw, 30px) solid transparent;
  box-shadow:
    inset 0 0 20px rgba(103,255,180,.65),
    0 0 30px rgba(0,255,130,.34),
    0 0 70px rgba(0,190,90,.17);
  animation: emeraldFloat 8s ease-in-out infinite;
}

.emerald-ring::before {
  content: "";
  position: absolute;
  inset: -17px;
  border-radius: 50%;
  border: 2px solid rgba(182,255,218,.7);
  filter: blur(1px);
}

.emerald-ring::after {
  content: "";
  position: absolute;
  inset: -7px;
  border-radius: 50%;
  border: 5px solid rgba(0,255,130,.12);
  filter: blur(5px);
}

.emerald-inner {
  position: absolute;
  inset: 5%;
  border-radius: 50%;
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 50%, #010a05 0 48%, #052b18 72%, #001308);
  box-shadow: inset 0 0 25px rgba(0,255,135,.28);
}

.emerald-rays {
  position: absolute;
  inset: -50%;
  background: repeating-conic-gradient(
    from 0deg,
    transparent 0deg 5deg,
    rgba(80,255,160,.65) 5.5deg 6deg,
    transparent 6.5deg 12deg
  );
  filter: blur(1px);
  opacity: .85;
  animation: raySpin 16s linear infinite;
}

.emerald-ray-core {
  position: absolute;
  width: 140%;
  height: 4px;
  left: -20%;
  top: 49%;
  background: linear-gradient(
    90deg,
    transparent,
    #50ffac,
    #e5fff2,
    #50ffac,
    transparent
  );
  box-shadow: 0 0 18px #00ff88, 0 0 38px #00c66c;
  transform: rotate(-18deg);
}

.emerald-glass-highlight {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background:
    linear-gradient(
      130deg,
      rgba(255,255,255,.48),
      transparent 16%,
      transparent 68%,
      rgba(120,255,185,.2)
    );
  mix-blend-mode: screen;
  pointer-events: none;
}

.emerald-light-halo {
  position: absolute;
  inset: 18%;
  border-radius: 50%;
  background: rgba(0,255,125,.12);
  filter: blur(55px);
  z-index: -1;
}

@keyframes emeraldFloat {
  0%,100% {
    transform: rotateX(62deg) rotateZ(-32deg) translateY(0);
  }
  50% {
    transform: rotateX(62deg) rotateZ(-25deg) translateY(-9px);
  }
}

@keyframes raySpin {
  to {
    transform: rotate(360deg);
  }
}

/* PROJECT IMAGE CARDS */

.project-card {
  overflow: hidden;
  border: 1px solid color-mix(
    in srgb,
    var(--project-accent, #c6ff3d) 24%,
    transparent
  );
  background: #070b08;
  transition: transform .35s ease, border-color .35s ease;
}

.project-card:hover {
  transform: translateY(-6px);
  border-color: var(--project-accent, #c6ff3d);
}

.project-visual {
  position: relative;
  height: 230px;
  overflow: hidden;
  background:
    radial-gradient(
      circle at 50% 20%,
      color-mix(in srgb, var(--project-accent) 35%, transparent),
      transparent 65%
    ),
    #090e0a !important;
  border-bottom: 1px solid color-mix(
    in srgb,
    var(--project-accent) 45%,
    transparent
  );
}

.project-visual img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  transition: transform .6s ease;
}

.project-card:hover .project-visual img {
  transform: scale(1.045);
}

.project-image-label {
  position: absolute;
  right: 12px;
  bottom: 12px;
  z-index: 2;
  padding: 5px 9px;
  color: white;
  background: rgba(0,0,0,.72);
  border: 1px solid color-mix(
    in srgb,
    var(--project-accent) 55%,
    transparent
  );
  font-size: 10px;
  letter-spacing: .08em;
}

.project-body .meta {
  color: var(--project-accent, var(--lime));
}

.project-body .btn-primary {
  background: var(--project-accent, var(--lime));
  color: #071008;
}

.project-body {
  background: #070b08;
}

.project-card h3 {
  color: white;
}

/* NAV AND SECTION POLISH */

.nav {
  border-color: rgba(255,255,255,.13);
}

.section {
  background: rgba(3,7,4,.96);
}

.card {
  border-radius: 2px;
}

@media (max-width: 700px) {
  .neon-glass-object {
    left: 65%;
    top: 32%;
    width: 235px;
    opacity: .8;
  }

  .project-visual {
    height: 200px;
  }

  body:not(:has(.neon-hero)) h1 {
    font-size: 34px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .emerald-ring,
  .emerald-rays {
    animation: none !important;
  }
}
`;

let cssFile = "css/neon-agency.css";
let currentCSS = read(cssFile);

// Remove earlier V2 block if script is run again.
currentCSS = currentCSS.replace(
  /\/\* =====================================\s*SPARSH NEON V2[\s\S]*$/,
  ""
);

write(cssFile, currentCSS + "\n" + css);

// 5. GENERATE SCREENSHOT CAPTURE SCRIPT

const captureScript = `
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const projects = ${JSON.stringify(projects, null, 2)};

(async () => {
  const output = path.join(process.cwd(), "assets", "projects");
  fs.mkdirSync(output, { recursive: true });

  const browser = await chromium.launch({ headless: true });

  const page = await browser.newPage({
    viewport: { width: 1440, height: 950 },
    deviceScaleFactor: 1
  });

  for (const project of projects) {
    console.log("\\\\nCapturing:", project.name);

    try {
      await page.goto(project.url, {
        waitUntil: "domcontentloaded",
        timeout: 120000
      });

      await page.waitForTimeout(3500);

      await page.screenshot({
        path: path.join(output, project.key + ".webp"),
        type: "webp",
        quality: 78,
        fullPage: false,
        animations: "disabled"
      });

      console.log("SAVED:", project.key + ".webp");
    } catch (error) {
      console.log("FAILED:", project.name, error.message);
    }
  }

  await browser.close();
  console.log("\\\\nScreenshot capture finished.");
})();
`;

write("capture-projects.js", captureScript);

console.log("");
console.log("==================================");
console.log("SPARSH NEON V2 INSTALLED");
console.log("==================================");
console.log("HTML newline artifacts cleaned.");
console.log("Emerald glass ring installed.");
console.log("Typography updated.");
console.log("Non-home page typography reduced.");
console.log("Project cards prepared for screenshots.");
console.log("capture-projects.js created.");
console.log("");
console.log("Next: install Playwright and capture screenshots.");

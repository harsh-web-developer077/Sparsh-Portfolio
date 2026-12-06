
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const projects = [
  {
    "key": "jajus-mart",
    "name": "Jaju's Mart",
    "url": "https://jaju-s-mart.onrender.com",
    "color": "#43D9C5"
  },
  {
    "key": "titan-gym",
    "name": "TITAN GYM",
    "url": "https://titan-gym-pha0.onrender.com",
    "color": "#FF7557"
  },
  {
    "key": "bizcalc",
    "name": "BizCalc",
    "url": "https://business-flowchart.onrender.com",
    "color": "#48B9FF"
  },
  {
    "key": "e-mitra",
    "name": "e-Mitra Kendra",
    "url": "https://apna-e-mitra.onrender.com",
    "color": "#42D6A4"
  },
  {
    "key": "bazario",
    "name": "Bazario",
    "url": "https://marketplace.onrender.com",
    "color": "#B68CFF"
  },
  {
    "key": "news",
    "name": "News Website",
    "url": "https://news-power.onrender.com",
    "color": "#8AB4FF"
  },
  {
    "key": "lifeos",
    "name": "LifeOS",
    "url": "https://lifeos-odh9.onrender.com",
    "color": "#5BD6FF"
  },
  {
    "key": "titan-fitness",
    "name": "Titan-GYM-Fitness",
    "url": "https://titan-gym-fitness.onrender.com",
    "color": "#FFBA58"
  },
  {
    "key": "protools",
    "name": "ProTools",
    "url": "https://protools150.onrender.com",
    "color": "#B8F34B"
  },
  {
    "key": "jaju-cement",
    "name": "Jaju Cement Suppliers",
    "url": "https://jsc-77.onrender.com",
    "color": "#D6A16B"
  },
  {
    "key": "board-prep",
    "name": "Board Prep",
    "url": "https://boards-prep-1cm1.onrender.com",
    "color": "#63B8F5"
  }
];

(async () => {
  const output = path.join(process.cwd(), "assets", "projects");
  fs.mkdirSync(output, { recursive: true });

  const browser = await chromium.launch({ headless: true });

  const page = await browser.newPage({
    viewport: { width: 1440, height: 950 },
    deviceScaleFactor: 1
  });

  for (const project of projects) {
    console.log("\\nCapturing:", project.name);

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
  console.log("\\nScreenshot capture finished.");
})();

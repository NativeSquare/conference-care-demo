import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});

const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(700);

// For each section on the page, find the widest descendant that extends past viewport
const perSection = await page.evaluate(() => {
  const vw = window.innerWidth;
  const sections = [...document.querySelectorAll("section")];
  const out = [];
  for (const s of sections) {
    const sr = s.getBoundingClientRect();
    const overflow = [];
    for (const el of s.querySelectorAll("*")) {
      const r = el.getBoundingClientRect();
      if (r.right > vw + 1 && r.width > 0 && r.width < 5000 && r.left > -5000) {
        overflow.push({
          tag: el.tagName,
          cls: (el.className || "").toString().slice(0, 90),
          x: Math.round(r.x),
          w: Math.round(r.width),
          right: Math.round(r.right),
        });
      }
    }
    const head = s.querySelector("h1,h2,h3")?.textContent?.slice(0, 50) || "(no heading)";
    out.push({
      head,
      sectionWidth: Math.round(sr.width),
      sectionOverflowEl: overflow.length,
      sectionScrollWidth: s.scrollWidth,
      sectionClientWidth: s.clientWidth,
      sectionOverflowing: s.scrollWidth > s.clientWidth,
      first: overflow.slice(0, 4),
    });
  }
  return out;
});

console.log(JSON.stringify(perSection, null, 2));
await browser.close();

import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
const h = page.getByText("Join us in transforming").first();
await h.scrollIntoViewIfNeeded();
await page.waitForTimeout(1500);

const info = await page.evaluate(() => {
  const paths = [...document.querySelectorAll('svg path[stroke-dasharray]')];
  return paths.slice(0, 6).map(p => ({
    dasharray: p.getAttribute('stroke-dasharray'),
    offset: p.getAttribute('stroke-dashoffset') || window.getComputedStyle(p).strokeDashoffset,
    styleOffset: p.style.strokeDashoffset,
    opacity: p.getAttribute('opacity') || window.getComputedStyle(p).opacity,
    stroke: p.getAttribute('stroke'),
    filter: p.getAttribute('filter'),
  }));
});
console.log(JSON.stringify(info, null, 2));

await browser.close();

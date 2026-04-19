import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const ctx = await browser.newContext({ viewport: { width: 390, height: 1400 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(700);
await page.evaluate(() => {
  const h2s = [...document.querySelectorAll("h2")];
  // Stats12 first h2 contains NumberFlow with '+'
  const section = document.querySelector("section.bg-white.py-24:not(.py-14)");
  if (section) section.scrollIntoView({ block: "start" });
});
// Scroll to stats section (find by text '5000' since NumberFlow renders digits)
await page.evaluate(() => {
  const els = [...document.querySelectorAll("p")];
  const t = els.find(e => (e.textContent || "").includes("Conference participations"));
  if (t) t.scrollIntoView({ block: "center" });
});
await page.waitForTimeout(1200);
await page.screenshot({ path: "docs/screenshots/resp-a-stats-390-full.png", fullPage: false });
await browser.close();

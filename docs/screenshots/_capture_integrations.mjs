import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(500);
/* Scroll so the network viz (center logo) is in view */
await page.evaluate(() => {
  const sec = [...document.querySelectorAll('section')].find(s => s.textContent?.includes('Seamless Integrations'));
  if (sec) sec.scrollIntoView({ block: 'center' });
});
/* Wait for a full cycle to settle so the comet + ripple are aligned */
await page.waitForTimeout(4500);

/* Capture 8 frames over one 4s cycle — frame 1 and 2 should land near
   beam arrival (~0.93s mark) where the ripple bursts. */
const timings = [0, 300, 600, 900, 1100, 1400, 1800, 2400];
let prev = 0;
for (let i = 0; i < timings.length; i++) {
  const wait = timings[i] - prev;
  if (wait > 0) await page.waitForTimeout(wait);
  prev = timings[i];
  await page.screenshot({ path: `docs/screenshots/integrations-frame-${i}.png`, fullPage: false });
}
await browser.close();
console.log("done");

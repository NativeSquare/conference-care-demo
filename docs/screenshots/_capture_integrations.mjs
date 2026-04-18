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
  const center = document.querySelectorAll('[role="region"][aria-label*="BP Premier"], [role="region"]');
  const sec = [...document.querySelectorAll('section')].find(s => s.textContent?.includes('Seamless Integrations'));
  if (sec) sec.scrollIntoView({ block: 'center' });
});
await page.waitForTimeout(1500);
for (let i = 0; i < 6; i++) {
  await page.waitForTimeout(500);
  await page.screenshot({ path: `docs/screenshots/integrations-frame-${i}.png`, fullPage: false });
}
await browser.close();
console.log("done");

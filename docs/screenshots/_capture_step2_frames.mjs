import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(500);
await page.getByText("Add patients").first().scrollIntoViewIfNeeded();
await page.evaluate(() => window.scrollBy(0, -80));
await page.waitForTimeout(500);
const t = page.getByText("Add patients").first();
const box = await t.boundingBox();
// Capture three frames at ~0.5s, ~2.5s, ~4.5s into the 6s loop
for (const [i, ms] of [[0, 500], [1, 2500], [2, 4500]]) {
  await page.waitForTimeout(i === 0 ? ms : ms - [500,2500,4500][i-1]);
  await page.screenshot({ path: `docs/screenshots/step2-frame-${i}.png`, fullPage: false, clip: { x: Math.max(0, box.x - 20), y: Math.max(0, box.y - 280), width: 360, height: 340 } });
}
await ctx.close();
await browser.close();
console.log("done");

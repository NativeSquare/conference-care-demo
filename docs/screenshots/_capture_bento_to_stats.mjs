import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
for (const { w, label } of [{ w: 1440, label: "desktop" }, { w: 390, label: "mobile" }]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 1200 } });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  const h = page.getByText("Conference participations").first();
  await h.scrollIntoViewIfNeeded();
  // scroll back a bit to include the bento above
  await page.evaluate(() => window.scrollBy(0, -400));
  await page.waitForTimeout(2500);
  await page.screenshot({ path: `docs/screenshots/bento-to-stats-${label}.png`, fullPage: false });
  await ctx.close();
}
await browser.close();
console.log("done");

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
const h = page.getByText("Join & collaborate").first();
await h.scrollIntoViewIfNeeded();
await page.evaluate(() => window.scrollBy(0, -80));
await page.waitForTimeout(2000);
const stepTitle = page.getByText("Join & collaborate").first();
const box = await stepTitle.boundingBox();
await page.screenshot({ path: `docs/screenshots/howitworks-step4-closeup.png`, fullPage: false, clip: { x: Math.max(0, box.x - 20), y: Math.max(0, box.y - 280), width: 360, height: 340 } });
await ctx.close();
await browser.close();
console.log("done");

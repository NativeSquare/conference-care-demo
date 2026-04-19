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
const stepTitle = page.getByText("Join & collaborate").first();
await stepTitle.scrollIntoViewIfNeeded();
await page.evaluate(() => window.scrollBy(0, -80));
await page.waitForTimeout(800);
const box = await stepTitle.boundingBox();
const mockupCenter = { x: box.x + 100, y: box.y - 140 };

// idle
await page.screenshot({ path: `docs/screenshots/step4-idle.png`, fullPage: false, clip: { x: Math.max(0, box.x - 20), y: Math.max(0, box.y - 280), width: 360, height: 340 } });

// hover
await page.mouse.move(mockupCenter.x, mockupCenter.y);
await page.waitForTimeout(1000);
await page.screenshot({ path: `docs/screenshots/step4-hover.png`, fullPage: false, clip: { x: Math.max(0, box.x - 20), y: Math.max(0, box.y - 280), width: 360, height: 340 } });

await ctx.close();
await browser.close();
console.log("done");

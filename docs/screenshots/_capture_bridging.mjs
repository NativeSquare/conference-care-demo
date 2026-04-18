import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });

const target = page.locator("section.commitment").first();
await target.scrollIntoViewIfNeeded();
await page.evaluate(() => window.scrollBy(0, -100));
await page.waitForTimeout(500);
await page.screenshot({ path: "docs/screenshots/bridging-desktop.png" });

// Mobile
const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
const mobilePage = await mobileContext.newPage();
await mobilePage.goto("http://localhost:3000", { waitUntil: "networkidle" });
const mobileTarget = mobilePage.locator("section.commitment").first();
await mobileTarget.scrollIntoViewIfNeeded();
await mobilePage.evaluate(() => window.scrollBy(0, -60));
await mobilePage.waitForTimeout(500);
await mobilePage.screenshot({ path: "docs/screenshots/bridging-mobile.png" });

await browser.close();
console.log("done");

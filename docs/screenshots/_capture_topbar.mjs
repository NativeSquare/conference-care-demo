import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(800);
await page.screenshot({ path: "docs/screenshots/topbar-fullwidth.png", clip: { x: 0, y: 0, width: 1440, height: 400 } });

const mobile = await browser.newContext({ viewport: { width: 390, height: 900 } });
const mpage = await mobile.newPage();
await mpage.goto("http://localhost:3000", { waitUntil: "networkidle" });
await mpage.waitForTimeout(800);
await mpage.screenshot({ path: "docs/screenshots/topbar-fullwidth-mobile.png", clip: { x: 0, y: 0, width: 390, height: 400 } });

await browser.close();
console.log("done");

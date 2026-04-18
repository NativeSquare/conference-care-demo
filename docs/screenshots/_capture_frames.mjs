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
const h = page.getByText("Join us in transforming").first();
await h.scrollIntoViewIfNeeded();
await page.waitForTimeout(800);
for (let i = 0; i < 10; i++) {
  await page.waitForTimeout(400);
  await page.screenshot({
    path: `docs/screenshots/joinus-frame-${i}.png`,
    fullPage: false,
  });
}
await browser.close();
console.log("done");

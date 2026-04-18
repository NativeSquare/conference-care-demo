import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });

// Transition 1: IntegrationsGrid → Founders quote
const foundersEyebrow = page.locator("text=From the founders").first();
await foundersEyebrow.evaluate((el) => el.scrollIntoView({ block: 'center' }));
await page.waitForTimeout(500);
await page.screenshot({ path: "docs/screenshots/transition-integrations-to-quote.png" });

// Scroll so we see top of quote (transition from integrations bg to quote bg)
await page.evaluate(() => {
  const el = document.querySelector('h2, [class*="From the founders"]');
});
await foundersEyebrow.evaluate((el) => {
  const rect = el.getBoundingClientRect();
  window.scrollBy(0, rect.top - 200);
});
await page.waitForTimeout(500);
await page.screenshot({ path: "docs/screenshots/transition-top-of-quote.png" });

// Transition 2: Founders quote → Leadership "Building better care together"
const leadershipHeading = page.locator("text=Building better care").first();
await leadershipHeading.evaluate((el) => {
  const rect = el.getBoundingClientRect();
  window.scrollBy(0, rect.top - 300);
});
await page.waitForTimeout(500);
await page.screenshot({ path: "docs/screenshots/transition-quote-to-leadership.png" });

await browser.close();
console.log("done");

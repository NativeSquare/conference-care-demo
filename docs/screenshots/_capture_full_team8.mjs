import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });

// Capture full Team8 section: from just before founders quote to end of leadership
const fromFounders = page.locator("text=From the founders").first();
await fromFounders.evaluate((el) => {
  const rect = el.getBoundingClientRect();
  window.scrollBy(0, rect.top - 100);
});
await page.waitForTimeout(500);
await page.screenshot({ path: "docs/screenshots/team8-top.png" });

// Scroll to show junction between quote and leadership (centered)
const buildingBetter = page.locator("text=Building better care").first();
await buildingBetter.evaluate((el) => {
  const rect = el.getBoundingClientRect();
  window.scrollBy(0, rect.top - 450);
});
await page.waitForTimeout(500);
await page.screenshot({ path: "docs/screenshots/team8-junction.png" });

// Full-page scroll area around junction, larger view
await page.setViewportSize({ width: 1440, height: 1400 });
await buildingBetter.evaluate((el) => {
  const rect = el.getBoundingClientRect();
  window.scrollBy(0, rect.top - 700);
});
await page.waitForTimeout(500);
await page.screenshot({ path: "docs/screenshots/team8-junction-wide.png" });

await browser.close();
console.log("done");

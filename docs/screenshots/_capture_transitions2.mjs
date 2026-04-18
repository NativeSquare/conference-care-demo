import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });

// Leadership → Testimonial transition
const meetTeam = page.locator("text=Meet our team").first();
await meetTeam.evaluate((el) => {
  const rect = el.getBoundingClientRect();
  window.scrollBy(0, rect.top - 200);
});
await page.waitForTimeout(500);
await page.screenshot({ path: "docs/screenshots/transition-leadership-to-testimonial.png" });

// Middle of testimonial
await page.evaluate(() => {
  const section = document.querySelector('section.testimonials');
  if (section) {
    const rect = section.getBoundingClientRect();
    window.scrollBy(0, rect.top - 100);
  }
});
await page.waitForTimeout(500);
await page.screenshot({ path: "docs/screenshots/testimonial-section.png" });

// Testimonial → Feature97
await page.evaluate(() => {
  const section = document.querySelector('section.testimonials');
  if (section) {
    const rect = section.getBoundingClientRect();
    window.scrollBy(0, rect.bottom - 400);
  }
});
await page.waitForTimeout(500);
await page.screenshot({ path: "docs/screenshots/transition-testimonial-to-feature97.png" });

await browser.close();
console.log("done");

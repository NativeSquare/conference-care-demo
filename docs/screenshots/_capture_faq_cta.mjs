import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.waitForTimeout(500);

// FAQ (now before CTA) — should be single column
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("h2")).find((el) =>
    el.textContent?.includes("Frequently")
  );
  if (h) h.scrollIntoView({ block: "center" });
});
await page.waitForTimeout(600);
await page.screenshot({ path: "docs/screenshots/faq-single-col.png", fullPage: false });

// CTA at the end — map should no longer be cropped on top/sides, more top padding
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("h2")).find((el) =>
    el.textContent?.toLowerCase().includes("transforming healthcare")
  );
  if (h) h.scrollIntoView({ block: "center" });
});
await page.waitForTimeout(700);
await page.screenshot({ path: "docs/screenshots/cta-no-crop.png", fullPage: false });

// Mid-viewport (1440) too
await page.setViewportSize({ width: 1440, height: 900 });
await page.waitForTimeout(300);
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("h2")).find((el) =>
    el.textContent?.toLowerCase().includes("transforming healthcare")
  );
  if (h) h.scrollIntoView({ block: "center" });
});
await page.waitForTimeout(600);
await page.screenshot({ path: "docs/screenshots/cta-no-crop-1440.png", fullPage: false });

await browser.close();
console.log("done");

import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});

for (const { w, label } of [{ w: 1440, label: "desktop" }, { w: 390, label: "mobile" }]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 1100 } });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  // Scroll to CTA
  const cta = page.getByText("Join us in transforming").first();
  await cta.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `docs/screenshots/joinus-${label}.png`, fullPage: false });
  // Scroll to footer
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `docs/screenshots/footer-${label}.png`, fullPage: false });
  await ctx.close();
}

await browser.close();
console.log("done");

import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.waitForTimeout(1200);

await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("h3")).find((el) =>
    el.textContent?.includes("Billing handled")
  );
  if (h) h.scrollIntoView({ block: "center" });
});
await page.waitForTimeout(1200);

const cardHandle = await page.evaluateHandle(() => {
  const h = Array.from(document.querySelectorAll("h3")).find((el) =>
    el.textContent?.includes("Billing handled")
  );
  return h ? h.closest(".rounded-\\[32px\\]") : null;
});
const cardEl = cardHandle.asElement();
const box = await cardEl.boundingBox();
await page.screenshot({
  path: "docs/screenshots/billing-widget-desktop.png",
  clip: box,
});

await page.setViewportSize({ width: 390, height: 844 });
await page.waitForTimeout(500);
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("h3")).find((el) =>
    el.textContent?.includes("Billing handled")
  );
  if (h) h.scrollIntoView({ block: "center" });
});
await page.waitForTimeout(800);
await page.screenshot({
  path: "docs/screenshots/billing-widget-mobile.png",
  fullPage: false,
});

await browser.close();
console.log("done");

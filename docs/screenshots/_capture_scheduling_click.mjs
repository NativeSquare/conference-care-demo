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
    el.textContent?.includes("Scheduling managed")
  );
  if (h) h.scrollIntoView({ block: "center" });
});
await page.waitForTimeout(1200);

/* Click a different cell (Thu 13:00) — last day, last hour.
   aria-label = "Thu 13:00" */
const btn = await page.$('button[aria-label="Thu 13:00"]');
if (btn) {
  await btn.click();
  await page.waitForTimeout(600);
}

const cardEl = await page.evaluateHandle(() => {
  const h = Array.from(document.querySelectorAll("h3")).find((el) =>
    el.textContent?.includes("Scheduling managed")
  );
  return h ? h.closest(".rounded-\\[32px\\]") : null;
});
const box = cardEl ? await cardEl.asElement().boundingBox() : null;
await page.screenshot({
  path: "docs/screenshots/scheduling-widget-after-click.png",
  clip: box
    ? { x: box.x, y: box.y, width: box.width, height: box.height }
    : undefined,
});

await browser.close();
console.log("done");

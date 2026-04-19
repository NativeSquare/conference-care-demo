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
await page.waitForTimeout(1000);

const cardHandle = await page.evaluateHandle(() => {
  const h = Array.from(document.querySelectorAll("h3")).find((el) =>
    el.textContent?.includes("Scheduling managed")
  );
  return h ? h.closest(".rounded-\\[32px\\]") : null;
});
const cardEl = cardHandle.asElement();
const box = await cardEl.boundingBox();

// Idle
await page.mouse.move(10, 10);
await page.waitForTimeout(400);
await page.screenshot({
  path: "docs/screenshots/scheduling-idle.png",
  clip: box,
});

// Hover in the lower text area so we still trigger group-hover
await page.mouse.move(box.x + 120, box.y + box.height - 80);
await page.waitForTimeout(900); // wait for full transition
await page.screenshot({
  path: "docs/screenshots/scheduling-hover.png",
  clip: box,
});

await browser.close();
console.log("done");

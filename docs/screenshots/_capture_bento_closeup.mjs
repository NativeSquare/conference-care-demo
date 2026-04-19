import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000/wireframes", { waitUntil: "networkidle" });
await page.waitForTimeout(2000);

/* Scroll to "Specialist network" card area */
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("h3")).find((el) =>
    el.textContent?.includes("Specialist network")
  );
  if (h) h.scrollIntoView({ block: "center" });
});
await page.waitForTimeout(1500);
await page.screenshot({ path: "docs/screenshots/bento-closeup-network.png", fullPage: false });

/* Scroll back to top to see the bento from above */
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(500);
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("h2")).find((el) =>
    el.textContent?.includes("How we make conferencing")
  );
  if (h) h.scrollIntoView({ block: "start" });
});
await page.waitForTimeout(1500);
await page.screenshot({ path: "docs/screenshots/bento-closeup-full.png", fullPage: false });

await browser.close();
console.log("done");

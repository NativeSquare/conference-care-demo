import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.waitForTimeout(500);

// 1. Medicare section (rotation animation final state)
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("h2")).find((el) =>
    el.textContent?.includes("Get paid for")
  );
  if (h) h.scrollIntoView({ block: "center" });
});
await page.waitForTimeout(1800);
await page.screenshot({ path: "docs/screenshots/sweep-medicare.png", fullPage: false });

// 2. Compare8 — should show only iPad card now
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("h3")).find((el) =>
    el.textContent?.includes("All GPs receive a free iPad")
  );
  if (h) h.scrollIntoView({ block: "center" });
});
await page.waitForTimeout(800);
await page.screenshot({ path: "docs/screenshots/sweep-compare8.png", fullPage: false });

// 3. Support — should have white bg
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("span")).find((el) =>
    el.textContent?.trim() === "Support"
  );
  if (h) h.scrollIntoView({ block: "center" });
});
await page.waitForTimeout(800);
await page.screenshot({ path: "docs/screenshots/sweep-support.png", fullPage: false });

// 4. Team8 — should only show founders quote + attribution
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("span")).find((el) =>
    el.textContent?.trim() === "From the founders"
  );
  if (h) h.scrollIntoView({ block: "start" });
});
await page.waitForTimeout(1000);
await page.screenshot({ path: "docs/screenshots/sweep-team8.png", fullPage: false });

// 5. Research section — should be centered on large screen (1920px)
await page.setViewportSize({ width: 1920, height: 1080 });
await page.waitForTimeout(400);
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("h2")).find((el) =>
    el.textContent?.includes("Building the evidence base")
  );
  if (h) h.scrollIntoView({ block: "center" });
});
await page.waitForTimeout(800);
await page.screenshot({ path: "docs/screenshots/sweep-research-wide.png", fullPage: false });

await browser.close();
console.log("done");

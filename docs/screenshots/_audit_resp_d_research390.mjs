import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});

const ctx = await browser.newContext({ viewport: { width: 390, height: 1400 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(600);
const loc = page.getByText("Building the evidence base", { exact: false }).first();
await loc.scrollIntoViewIfNeeded();
await page.waitForTimeout(400);
await page.evaluate(() => window.scrollBy(0, -180));
await page.waitForTimeout(300);
// Measure heading div width
const info = await page.evaluate(() => {
  const h = [...document.querySelectorAll("h2")].find((el) => el.textContent?.includes("Building the evidence"));
  if (!h) return null;
  const parent = h.parentElement;
  const pr = parent.getBoundingClientRect();
  const hr = h.getBoundingClientRect();
  return { parentWidth: pr.width, parentX: pr.x, headingWidth: hr.width, headingX: hr.x };
});
console.log(JSON.stringify(info, null, 2));
await page.screenshot({ path: "docs/screenshots/resp-d-research-390-full.png", fullPage: false });
await browser.close();

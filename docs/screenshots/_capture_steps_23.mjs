import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(500);
await page.getByText("How it works").first().scrollIntoViewIfNeeded();
await page.waitForTimeout(1500);
for (const label of ["Add patients", "Choose specialists"]) {
  const t = page.getByText(label).first();
  const box = await t.boundingBox();
  const slug = label.toLowerCase().replace(/ /g, "-");
  await page.screenshot({ path: `docs/screenshots/howitworks-${slug}-closeup.png`, fullPage: false, clip: { x: Math.max(0, box.x - 20), y: Math.max(0, box.y - 280), width: 360, height: 340 } });
}
await ctx.close();
await browser.close();
console.log("done");

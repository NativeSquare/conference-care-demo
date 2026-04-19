import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});

for (const w of [390, 768]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 1200 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  await page.evaluate(() => {
    const wrapper = [...document.querySelectorAll('[style*="72cqw"]')].find(
      (w) => w.offsetParent !== null,
    );
    wrapper?.parentElement?.scrollIntoView({ block: "center" });
  });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: `docs/screenshots/zoom-step1-${w}.png`, fullPage: false });
  await ctx.close();
}

await browser.close();

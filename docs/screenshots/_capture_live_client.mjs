import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto("https://conference.care", { waitUntil: "networkidle", timeout: 60000 });
await page.waitForTimeout(2000);

// Slow scroll to trigger lazy-loaded content
await page.evaluate(async () => {
  const h = document.documentElement.scrollHeight;
  const step = 400;
  for (let y = 0; y < h; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 200));
  }
  window.scrollTo(0, 0);
});

await page.waitForTimeout(1500);

// Full page screenshot
await page.screenshot({ path: "docs/screenshots/live-client-full.png", fullPage: true });

// Also capture individual section viewports
const headings = ["What is a case conference", "Our service", "How it works", "How we make"];
for (const text of headings) {
  try {
    const h = page.getByText(text, { exact: false }).first();
    await h.scrollIntoViewIfNeeded({ timeout: 3000 });
    await page.waitForTimeout(800);
    const safe = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    await page.screenshot({ path: `docs/screenshots/live-client-${safe}.png`, fullPage: false });
  } catch (e) {
    console.log(`skip ${text}: ${e.message.slice(0, 80)}`);
  }
}

await browser.close();
console.log("done");

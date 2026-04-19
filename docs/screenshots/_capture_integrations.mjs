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

await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("p")).find((el) =>
    el.textContent?.includes("Seamless Integrations")
  );
  if (h) h.scrollIntoView({ block: "start" });
});
await page.waitForTimeout(800);
await page.screenshot({ path: "docs/screenshots/integrations-logos.png", fullPage: false });

await browser.close();
console.log("done");

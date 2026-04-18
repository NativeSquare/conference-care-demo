import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(800);

/* Scroll so the junction between Hero and Incentives6 is visible */
await page.evaluate(() => {
  const sec = [...document.querySelectorAll("section")].find((s) =>
    s.textContent?.includes("I am a..."),
  );
  if (sec) {
    const top = sec.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top - 300, behavior: "instant" });
  }
});
await page.waitForTimeout(800);
await page.screenshot({ path: "docs/screenshots/hero-to-roles-junction.png", fullPage: false });

/* Full page from top to the bottom of roles section */
await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
await page.waitForTimeout(400);
await page.screenshot({ path: "docs/screenshots/hero-to-roles-top.png", fullPage: false });

await browser.close();
console.log("done");

import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});

const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(500);

// Align viewport so the FAQ->CTA seam sits in the middle of the frame.
const joinY = await page.evaluate(() => {
  const headings = [...document.querySelectorAll("p,h1,h2,h3,span")];
  const el = headings.find(n => n.textContent?.trim() === "Join the movement");
  return el ? el.getBoundingClientRect().top + window.scrollY : 0;
});
await page.evaluate((y) => window.scrollTo(0, y - 500), joinY);
await page.waitForTimeout(700);
await page.screenshot({ path: `docs/screenshots/transition-faq-cta.png`, fullPage: false });

await ctx.close();
await browser.close();
console.log("done");

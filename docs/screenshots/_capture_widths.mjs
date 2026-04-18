import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const ctx = await browser.newContext({ viewport: { width: 1440, height: 1600 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(500);

// Scroll to Research Projects to show research + cta32 together
const research = page.getByText("Bridging gaps in care").first();
await research.scrollIntoViewIfNeeded();
await page.waitForTimeout(700);
await page.screenshot({ path: "docs/screenshots/widths-research-cta32.png", fullPage: false });

// Also capture FAQ + JoinUs comparison
const faq = page.getByText("Frequently Asked Questions").first();
await faq.scrollIntoViewIfNeeded();
await page.waitForTimeout(700);
await page.screenshot({ path: "docs/screenshots/widths-faq-joinus.png", fullPage: false });

await browser.close();
console.log("done");

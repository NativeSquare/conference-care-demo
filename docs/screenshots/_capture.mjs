import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });

const quoteCard = page.locator("text=We're not a tech company").first();
await quoteCard.evaluate((el) => el.scrollIntoView({ block: 'center' }));
await page.waitForTimeout(700);
await page.screenshot({ path: "docs/screenshots/founders-quote-cards.png" });

await browser.close();
console.log("done");

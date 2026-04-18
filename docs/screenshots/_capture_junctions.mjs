import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(900);

/* Junction 1: hero → roles */
await page.evaluate(() => {
  const sec = [...document.querySelectorAll("section")].find((s) =>
    s.textContent?.includes("I am a..."),
  );
  if (sec) {
    const top = sec.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top - 260, behavior: "instant" });
  }
});
await page.waitForTimeout(600);
await page.screenshot({ path: "docs/screenshots/junction-hero-roles.png", fullPage: false });

/* Junction 2: roles → about28 */
await page.evaluate(() => {
  const sec = [...document.querySelectorAll("section")].find((s) =>
    s.textContent?.includes("I am a..."),
  );
  if (sec) {
    const bottom = sec.getBoundingClientRect().bottom + window.scrollY;
    window.scrollTo({ top: bottom - 600, behavior: "instant" });
  }
});
await page.waitForTimeout(600);
await page.screenshot({ path: "docs/screenshots/junction-roles-about.png", fullPage: false });

/* Full section centered */
await page.evaluate(() => {
  const sec = [...document.querySelectorAll("section")].find((s) =>
    s.textContent?.includes("I am a..."),
  );
  if (sec) sec.scrollIntoView({ block: "center" });
});
await page.waitForTimeout(600);
await page.screenshot({ path: "docs/screenshots/roles-full.png", fullPage: false });

await browser.close();
console.log("done");

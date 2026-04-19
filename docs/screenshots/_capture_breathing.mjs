import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.waitForTimeout(600);

// Cta32 → Compare8 transition (bottom of Cta32 + top of Compare8)
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("a,button")).find((el) =>
    el.textContent?.trim() === "Join Us"
  );
  if (h) {
    const rect = h.getBoundingClientRect();
    const absTop = window.scrollY + rect.top;
    window.scrollTo(0, absTop - 200);
  }
});
await page.waitForTimeout(700);
await page.screenshot({ path: "docs/screenshots/breath-cta32-to-compare8.png", fullPage: false });

// JoinUsSection transition — ResearchProjects → JoinUsSection → Faq7
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("h2")).find((el) =>
    el.textContent?.toLowerCase().includes("transforming healthcare")
  );
  if (h) {
    const rect = h.getBoundingClientRect();
    const absTop = window.scrollY + rect.top;
    window.scrollTo(0, absTop - 400);
  }
});
await page.waitForTimeout(700);
await page.screenshot({ path: "docs/screenshots/breath-joinus.png", fullPage: false });

// Support - verify SVG no longer crops
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("h2")).find((el) =>
    el.textContent?.includes("Clinically-Trained")
  );
  if (h) h.scrollIntoView({ block: "center" });
});
await page.waitForTimeout(600);
await page.screenshot({ path: "docs/screenshots/breath-support.png", fullPage: false });

await browser.close();
console.log("done");

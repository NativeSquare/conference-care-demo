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

// Transition HowItWorksSteps → Cta32
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("h2")).find((el) =>
    el.textContent?.includes("Bridging gaps")
  );
  if (h) {
    const rect = h.getBoundingClientRect();
    const absTop = window.scrollY + rect.top;
    window.scrollTo(0, absTop - 500);
  }
});
await page.waitForTimeout(700);
await page.screenshot({ path: "docs/screenshots/cta32-white-top.png", fullPage: false });

// Bottom of Cta32 → next section (ClinicalSupportTeam now, since Compare8 commented)
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("h2")).find((el) =>
    el.textContent?.includes("Clinically-Trained")
  );
  if (h) {
    const rect = h.getBoundingClientRect();
    const absTop = window.scrollY + rect.top;
    window.scrollTo(0, absTop - 400);
  }
});
await page.waitForTimeout(700);
await page.screenshot({ path: "docs/screenshots/cta32-white-bottom.png", fullPage: false });

await browser.close();
console.log("done");

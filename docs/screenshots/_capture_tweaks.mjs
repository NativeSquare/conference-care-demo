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

// Support section at 1920
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("h2")).find((el) =>
    el.textContent?.includes("Clinically-Trained")
  );
  if (h) h.scrollIntoView({ block: "center" });
});
await page.waitForTimeout(700);
await page.screenshot({ path: "docs/screenshots/tweak-support.png", fullPage: false });

// CTA "Join us" at 1920 — should have way more breathing room at top
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("h2")).find((el) =>
    el.textContent?.toLowerCase().includes("transforming healthcare")
  );
  if (h) {
    const rect = h.getBoundingClientRect();
    const absTop = window.scrollY + rect.top;
    // Scroll so the section above is at top of viewport; CTA below
    window.scrollTo(0, absTop - 380);
  }
});
await page.waitForTimeout(700);
await page.screenshot({ path: "docs/screenshots/tweak-cta-transition.png", fullPage: false });

// Cta32 "Bridging gaps in care" now under HowItWorksSteps
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("h2")).find((el) =>
    el.textContent?.includes("Bridging")
  );
  if (h) h.scrollIntoView({ block: "center" });
});
await page.waitForTimeout(700);
await page.screenshot({ path: "docs/screenshots/tweak-bridging-new-position.png", fullPage: false });

await browser.close();
console.log("done");

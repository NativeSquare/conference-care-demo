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

// Support — reverted to original (text left, image right)
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("h2")).find((el) =>
    el.textContent?.includes("Clinically-Trained")
  );
  if (h) h.scrollIntoView({ block: "center" });
});
await page.waitForTimeout(700);
await page.screenshot({ path: "docs/screenshots/support-original.png", fullPage: false });

// Verify new order: Team8 → Support → Testimonial28
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("span")).find((el) =>
    el.textContent?.trim() === "Support"
  );
  if (h) {
    const rect = h.getBoundingClientRect();
    const absTop = window.scrollY + rect.top;
    window.scrollTo(0, absTop - 400);
  }
});
await page.waitForTimeout(700);
await page.screenshot({ path: "docs/screenshots/support-new-position.png", fullPage: false });

await browser.close();
console.log("done");

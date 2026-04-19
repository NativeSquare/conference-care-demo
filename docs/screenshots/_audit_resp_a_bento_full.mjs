import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});

for (const vp of [{ w: 1024, h: 900, label: "1024" }, { w: 1440, h: 900, label: "1440" }, { w: 768, h: 1024, label: "768" }, { w: 390, h: 900, label: "390tall" }]) {
  const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h } });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(700);

  // Find the ConferenceMadeEasy section root and scroll to its top
  await page.evaluate(() => {
    const h2s = [...document.querySelectorAll("h2")];
    const target = h2s.find(h => /How we make conferencing/i.test(h.textContent || ""));
    if (target) {
      const section = target.closest("section");
      if (section) section.scrollIntoView({ block: "start" });
    }
  });
  await page.waitForTimeout(700);
  // Take a full-section-height shot by setting bigger viewport, or just a tall snap
  await page.screenshot({ path: `docs/screenshots/resp-a-conf-top-${vp.label}.png`, fullPage: false });

  // And one below
  await page.evaluate(() => window.scrollBy(0, 600));
  await page.waitForTimeout(400);
  await page.screenshot({ path: `docs/screenshots/resp-a-conf-mid-${vp.label}.png`, fullPage: false });

  await page.evaluate(() => window.scrollBy(0, 500));
  await page.waitForTimeout(400);
  await page.screenshot({ path: `docs/screenshots/resp-a-conf-low-${vp.label}.png`, fullPage: false });

  await ctx.close();
}
await browser.close();

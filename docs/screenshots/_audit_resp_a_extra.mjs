import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});

for (const vp of [{ w: 390, h: 844, label: "390" }, { w: 768, h: 1024, label: "768" }]) {
  const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h } });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(700);

  // Scroll to bento cards area — look for "Billing handled"
  try {
    const loc = page.getByText("Billing handled", { exact: false }).first();
    await loc.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: `docs/screenshots/resp-a-conf-bento-${vp.label}.png`, fullPage: false });
  } catch (e) { console.log("bento", vp.label, e.message); }

  // Network/specialists card
  try {
    const loc = page.getByText("On-demand specialist", { exact: false }).first();
    await loc.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: `docs/screenshots/resp-a-conf-network-${vp.label}.png`, fullPage: false });
  } catch (e) { console.log("network", vp.label, e.message); }

  // Stats section — full
  try {
    const loc = page.getByText("5000+", { exact: false }).first();
    await loc.scrollIntoViewIfNeeded({ timeout: 5000 }).catch(() => {});
    await page.evaluate(() => window.scrollBy(0, -200));
    await page.waitForTimeout(500);
    await page.screenshot({ path: `docs/screenshots/resp-a-stats-full-${vp.label}.png`, fullPage: false });
  } catch (e) { console.log("stats", vp.label, e.message); }

  await ctx.close();
}
await browser.close();

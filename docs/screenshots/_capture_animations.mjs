import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});

for (const { w, label } of [{ w: 1440, label: "desktop" }, { w: 390, label: "mobile" }]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(500);

  // How it works
  await page.evaluate(() => {
    const heads = [...document.querySelectorAll("h2")];
    const h = heads.find((n) => n.textContent?.trim() === "How it works");
    if (h) h.scrollIntoView({ block: "start" });
  });
  await page.waitForTimeout(1400);
  await page.screenshot({ path: `docs/screenshots/anim-howitworks-${label}.png`, fullPage: false });

  // Research
  await page.evaluate(() => {
    const heads = [...document.querySelectorAll("h2")];
    const h = heads.find((n) => n.textContent?.toLowerCase().includes("evidence"));
    if (h) h.scrollIntoView({ block: "start" });
  });
  await page.waitForTimeout(1400);
  await page.screenshot({ path: `docs/screenshots/anim-research-${label}.png`, fullPage: false });

  await ctx.close();
}

await browser.close();
console.log("done");

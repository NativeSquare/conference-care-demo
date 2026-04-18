import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});

async function capture(viewport, label, interactions = []) {
  const ctx = await browser.newContext({ viewport });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  await page.evaluate(() => {
    const sec = [...document.querySelectorAll("section")].find((s) =>
      s.textContent?.includes("I am a..."),
    );
    if (sec) sec.scrollIntoView({ block: "center" });
  });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `docs/screenshots/roles-${label}-default.png`, fullPage: false });

  for (const [i, sel] of interactions.entries()) {
    await page.hover(sel).catch(() => {});
    await page.waitForTimeout(700);
    await page.screenshot({ path: `docs/screenshots/roles-${label}-hover-${i}.png`, fullPage: false });
  }
  await ctx.close();
}

/* Desktop: capture default + hover on each card */
await capture({ width: 1440, height: 900 }, "desktop", [
  "section:has(h2:text('I am a...')) ul > li:nth-child(1)",
  "section:has(h2:text('I am a...')) ul > li:nth-child(5)",
]);

/* Tablet */
await capture({ width: 900, height: 900 }, "tablet");

/* Mobile */
await capture({ width: 390, height: 844 }, "mobile");

await browser.close();
console.log("done");

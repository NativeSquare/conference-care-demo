import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000/wireframes", { waitUntil: "networkidle" });
await page.waitForTimeout(1000);

await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("h3")).find((el) =>
    el.textContent?.includes("Specialist network")
  );
  if (h) h.scrollIntoView({ block: "center" });
});
await page.waitForTimeout(1500);

const card = await page.$(".specialists-card");
if (!card) {
  console.log("card not found");
  await browser.close();
  process.exit(1);
}
const clip = await card.boundingBox();
const shot = (name) =>
  page.screenshot({ path: `docs/screenshots/${name}.png`, clip });

/* Move mouse far away first to ensure no initial hover */
await page.mouse.move(0, 0);
await page.waitForTimeout(500);
await shot("scroll-a-t0");

/* Wait 10s — scroll should continue */
await page.waitForTimeout(10000);
await shot("scroll-b-t10-no-hover");

/* Use locator.hover() — more reliable than manual mouse.move */
await card.hover();
await page.waitForTimeout(500);
await shot("scroll-c-hover-start");

/* Wait 4s while hovering — scroll MUST be frozen now */
await page.waitForTimeout(4000);
await shot("scroll-d-hover-4s-should-be-frozen");

/* Hover a specific row by targeting the specialists list */
const rows = await page.$$(".specialists-card .specialists-scroll-list li");
console.log("rows found:", rows.length);
if (rows.length > 2) {
  await rows[1].hover();
  await page.waitForTimeout(400);
  await shot("scroll-e-hover-row");
}

await browser.close();
console.log("done");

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

/* Freeze the scroll by stopping the animation via JS, then
   force :hover on a specific row to observe the highlight style. */
await page.evaluate(() => {
  const ul = document.querySelector(".specialists-scroll-list");
  if (ul) ul.style.animationPlayState = "paused";
});
await page.waitForTimeout(500);

const card = await page.$(".specialists-card");
const clip = await card.boundingBox();
const shot = (name) =>
  page.screenshot({ path: `docs/screenshots/${name}.png`, clip });

await shot("row-hover-a-before");

/* Force :hover via Playwright's element.hover on the middle visible row */
const rows = await page.$$(".specialists-scroll-list li");
console.log("rows:", rows.length);
if (rows[2]) {
  const box = await rows[2].boundingBox();
  if (box) {
    await page.mouse.move(box.x + 20, box.y + 20);
    await page.waitForTimeout(200);
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.waitForTimeout(500);
  }
}
await shot("row-hover-b-hovered");

/* Also check that on card hover, animation-play-state is "paused" */
const state = await page.evaluate(() => {
  const ul = document.querySelector(".specialists-scroll-list");
  if (!ul) return null;
  return window.getComputedStyle(ul).animationPlayState;
});
console.log("computed animation-play-state:", state);

await browser.close();
console.log("done");

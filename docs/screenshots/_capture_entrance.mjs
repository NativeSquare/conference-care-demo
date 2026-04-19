import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });

/* Scroll so the "How we make conferencing easy" section is just
   below the fold — animations shouldn't have fired yet. */
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("h2")).find((el) =>
    el.textContent?.includes("How we make conferencing easy")
  );
  if (h) {
    const rect = h.getBoundingClientRect();
    const absTop = window.scrollY + rect.top;
    /* Position section just below viewport bottom (still hidden) */
    window.scrollTo(0, Math.max(0, absTop - window.innerHeight - 80));
  }
});
await page.waitForTimeout(400);

/* Scroll so the bento section is fully in view, wait for entrance
   animation to finish, then screenshot the settled layout. */
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("h2")).find((el) =>
    el.textContent?.includes("How we make conferencing easy")
  );
  if (h) h.scrollIntoView({ block: "start" });
});
await page.waitForTimeout(2500); // wait for stagger to finish
await page.screenshot({
  path: "docs/screenshots/entrance-final-top.png",
  fullPage: false,
});

/* Scroll down so the bottom row (Network + Compliance) is centered */
await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("h3")).find((el) =>
    el.textContent?.includes("Specialist network")
  );
  if (h) h.scrollIntoView({ block: "center" });
});
await page.waitForTimeout(1500);
await page.screenshot({
  path: "docs/screenshots/entrance-final-bottom.png",
  fullPage: false,
});

await browser.close();
console.log("done");

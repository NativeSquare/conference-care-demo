import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.waitForTimeout(400);

await page.evaluate(() => {
  const h = Array.from(document.querySelectorAll("h3")).find((el) =>
    el.textContent?.includes("Billing handled")
  );
  if (h) h.scrollIntoView({ block: "center" });
});
await page.waitForTimeout(600);

const cardHandle = await page.evaluateHandle(() => {
  const h = Array.from(document.querySelectorAll("h3")).find((el) =>
    el.textContent?.includes("Billing handled")
  );
  return h ? h.closest(".rounded-\\[32px\\]") : null;
});
const cardEl = cardHandle.asElement();
const box = await cardEl.boundingBox();

/* Freeze animations at a "settled" moment: use CSS animation-delay
   override to snap to a clean frame. 2s into its 12s cycle = cards
   at slot 3, 2, 1 respectively. */
await page.addStyleTag({
  content: `
    .claim-anim, .claim-anim .claim-front-ping, .claim-anim .claim-check-pop {
      animation-play-state: paused !important;
    }
    .claim-anim-a { animation-delay: -2s !important; }
    .claim-anim-b { animation-delay: -6s !important; }
    .claim-anim-c { animation-delay: -10s !important; }
  `,
});
await page.waitForTimeout(300);
await page.screenshot({
  path: "docs/screenshots/billing-settled.png",
  clip: box,
});

/* Hover */
await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
await page.waitForTimeout(700);
await page.screenshot({
  path: "docs/screenshots/billing-hover.png",
  clip: box,
});

await browser.close();
console.log("done");

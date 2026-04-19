import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});

for (const w of [390, 768, 1024, 1440]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  await page.evaluate(() => {
    const t = [...document.querySelectorAll("h3")].find((n) =>
      n.textContent?.trim().toLowerCase().includes("select a time")
    );
    t?.scrollIntoView({ block: "center" });
  });
  await page.waitForTimeout(400);
  const info = await page.evaluate(() => {
    const wrappers = [...document.querySelectorAll('[style*="72cqw"]')];
    return wrappers
      .filter((w) => w.offsetParent !== null)
      .map((w) => {
        const r = w.getBoundingClientRect();
        const cs = getComputedStyle(w);
        const parent = w.parentElement;
        const pr = parent?.getBoundingClientRect();
        const pcs = getComputedStyle(parent);
        const svg = w.querySelector("svg");
        const sr = svg?.getBoundingClientRect();
        return {
          wrapper: { w: r.width, h: r.height, cw: cs.width, ch: cs.height },
          parent: { w: pr?.width, h: pr?.height, pw: pcs.width, ct: pcs.containerType },
          svg: sr && { w: sr.width, h: sr.height },
        };
      });
  });
  console.log(`w=${w}:`, JSON.stringify(info, null, 2));
  await ctx.close();
}

await browser.close();

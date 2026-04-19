import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});

async function shotSection(page, match, outPath) {
  const y = await page.evaluate((m) => {
    const nodes = [...document.querySelectorAll("h1, h2, h3, p, span")];
    const el = nodes.find((n) => n.textContent?.trim().toLowerCase().includes(m));
    if (!el) return 0;
    el.scrollIntoView({ block: "start" });
    return 1;
  }, match);
  if (!y) console.log("  not found:", match);
  await page.waitForTimeout(800);
  await page.screenshot({ path: outPath, fullPage: false });
}

const widths = [390, 768, 1024, 1440];

for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(400);

  const overflow = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    innerW: window.innerWidth,
  }));
  console.log(`${w}px: scrollWidth=${overflow.scrollW} innerWidth=${overflow.innerW}`);

  await shotSection(page, "case conferencing that", `docs/screenshots/fix-hero-${w}.png`);
  await shotSection(page, "scheduling managed for you", `docs/screenshots/fix-bento-${w}.png`);
  await shotSection(page, "get paid for", `docs/screenshots/fix-medicare-${w}.png`);
  await shotSection(page, "how it works", `docs/screenshots/fix-howitworks-${w}.png`);
  await shotSection(page, "integrates with bp", `docs/screenshots/fix-integrations-${w}.png`);
  await shotSection(page, "clinically-trained support", `docs/screenshots/fix-clinical-${w}.png`);
  await shotSection(page, "building the evidence", `docs/screenshots/fix-research-${w}.png`);
  await shotSection(page, "join us in transforming", `docs/screenshots/fix-joinus-${w}.png`);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(700);
  await page.screenshot({ path: `docs/screenshots/fix-footer-${w}.png`, fullPage: false });

  await ctx.close();
}

await browser.close();
console.log("done");

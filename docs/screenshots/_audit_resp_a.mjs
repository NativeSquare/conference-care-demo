import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});

const viewports = [
  { w: 390, h: 844, label: "390" },
  { w: 768, h: 1024, label: "768" },
  { w: 1024, h: 900, label: "1024" },
  { w: 1440, h: 900, label: "1440" },
];

// Sections to audit. Use a text selector that reliably lives inside each section.
const sections = [
  { key: "hero195", anchorText: "Case Conferencing That" },
  { key: "conference", anchorText: "Conference made easy" },
  { key: "stats12", anchorText: null }, // will target by component — see below
];

const results = [];

for (const vp of viewports) {
  const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h } });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(800);

  // Page-level overflow check
  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    overflowing: document.documentElement.scrollWidth > window.innerWidth,
  }));
  results.push({ vp: vp.label, section: "PAGE", overflow });

  // Hero — top of page
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  await page.screenshot({ path: `docs/screenshots/resp-a-hero195-${vp.label}.png`, fullPage: false });

  // Conference made easy section
  try {
    const c = await page.getByText("How we make conferencing easy", { exact: false }).first();
    await c.scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    await page.screenshot({ path: `docs/screenshots/resp-a-conference-${vp.label}.png`, fullPage: false });
  } catch (e) {
    console.log("conference err", vp.label, e.message);
  }

  // Stats12
  try {
    const s = await page.getByText("Conference participations facilitated", { exact: false }).first();
    await s.scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    await page.screenshot({ path: `docs/screenshots/resp-a-stats12-${vp.label}.png`, fullPage: false });
  } catch (e) {
    console.log("stats err", vp.label, e.message);
  }

  await ctx.close();
}

console.log(JSON.stringify(results, null, 2));
await browser.close();

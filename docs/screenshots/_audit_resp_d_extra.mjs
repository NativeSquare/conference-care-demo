import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});

// Extra deep captures: FAQ expanded at 390/768, footer at 1440 full width
const vps = [
  { w: 390, h: 1800, label: "390" },
  { w: 768, h: 1800, label: "768" },
  { w: 1440, h: 1000, label: "1440" },
];
for (const vp of vps) {
  const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h } });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(600);

  // Scroll to JoinUs and screenshot with larger tall viewport to see FAQ→JoinUs seam
  const joinH = page.getByText("Join us in transforming", { exact: false }).first();
  await joinH.scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, -300));
  await page.waitForTimeout(1200);
  await page.screenshot({
    path: `docs/screenshots/resp-d-seam-${vp.label}.png`,
    fullPage: false,
  });

  // Footer, larger
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1000);
  await page.screenshot({
    path: `docs/screenshots/resp-d-footer-full-${vp.label}.png`,
    fullPage: false,
  });

  await ctx.close();
}
await browser.close();

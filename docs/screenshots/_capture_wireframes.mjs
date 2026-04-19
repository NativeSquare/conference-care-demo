import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});

const sections = [
  { text: "How we make conferencing easy", slug: "made-easy" },
  { text: "Get paid for", slug: "get-paid" },
  { text: "How it works", slug: "how-it-works" },
];

for (const { w, label } of [{ w: 1440, label: "desktop" }, { w: 390, label: "mobile" }]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3000/wireframes", { waitUntil: "networkidle" });
  await page.waitForTimeout(600);

  // Full page for overview
  await page.screenshot({ path: `docs/screenshots/wireframes-full-${label}.png`, fullPage: true });

  // Per-section shots
  for (const s of sections) {
    try {
      const h = page.getByText(s.text, { exact: false }).first();
      await h.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      await page.screenshot({ path: `docs/screenshots/wireframe-${s.slug}-${label}.png`, fullPage: false });
    } catch (e) {
      console.log(`skip ${s.slug}/${label}: ${e.message.slice(0, 80)}`);
    }
  }
  await ctx.close();
}

await browser.close();
console.log("done");

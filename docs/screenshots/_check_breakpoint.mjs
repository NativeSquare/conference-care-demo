import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});

for (const w of [1440, 375]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 800 } });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(500);

  // Check if `sm:hidden` hides elements at 1440 (min-width) or shows at 1440 (max-width)
  const results = await page.evaluate(() => {
    const out = {};
    // Check h1 font size
    const h1 = document.querySelector("h1.sr-only + * , .hero h1") || document.querySelector("h1");
    // Hero's big title uses inline classes
    const title = document.querySelector('h1.text-\\[64px\\]') ||
      [...document.querySelectorAll("h1")].find(h=>h.textContent.includes("Case Conferencing"));
    out.heroTitleFontSize = title ? getComputedStyle(title).fontSize : null;
    // Check top-bar images
    const imgs = document.querySelectorAll('[aria-label="Close banner"] ~ *, header img, div[aria-hidden]');
    const barImgs = document.querySelectorAll('a[href*="contact"] img, .top-bar img, div > a > img');
    out.topbarImageVisibility = [...document.querySelectorAll('img[aria-hidden]')].map(i => ({
      w: i.getBoundingClientRect().width,
      display: getComputedStyle(i).display,
      src: i.currentSrc?.split("/").pop() || i.src?.split("/").pop(),
    }));
    return out;
  });
  console.log("---- viewport:", w, "----");
  console.log(JSON.stringify(results, null, 2));
  await ctx.close();
}

await browser.close();

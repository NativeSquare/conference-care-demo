import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});

const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(800);

// Walk all elements and report those wider than viewport or extending past it
const offenders = await page.evaluate(() => {
  const vw = window.innerWidth;
  const out = [];
  const all = document.querySelectorAll("*");
  for (const el of all) {
    const r = el.getBoundingClientRect();
    if (r.width > vw + 2 || r.right > vw + 2) {
      // Skip tiny transforms / elements not on screen
      if (r.width < 50 && r.right - vw < 30) continue;
      // Only keep the problematic ones: where the element itself causes overflow, not just inherited
      out.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.className && typeof el.className === "string") ? el.className.slice(0, 120) : "",
        id: el.id || "",
        width: Math.round(r.width),
        left: Math.round(r.left),
        right: Math.round(r.right),
      });
    }
  }
  // Dedupe by tag+cls+width — keep top 40
  const seen = new Set();
  const dedup = [];
  for (const o of out) {
    const k = o.tag + "|" + o.cls + "|" + o.width;
    if (seen.has(k)) continue;
    seen.add(k);
    dedup.push(o);
    if (dedup.length > 40) break;
  }
  return dedup;
});

console.log(JSON.stringify(offenders, null, 2));
await browser.close();

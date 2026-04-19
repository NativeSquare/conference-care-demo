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

const offenders = await page.evaluate(() => {
  const vw = window.innerWidth;
  const all = Array.from(document.querySelectorAll("*"));
  const bad = [];
  for (const el of all) {
    const r = el.getBoundingClientRect();
    if (r.right > vw + 0.5 || r.left < -0.5) {
      // skip descendants entirely contained by an already-flagged parent with same right edge
      bad.push({
        tag: el.tagName,
        cls: (el.className && typeof el.className === "string" ? el.className : "").slice(0, 120),
        id: el.id,
        left: Math.round(r.left),
        right: Math.round(r.right),
        width: Math.round(r.width),
        text: (el.textContent || "").trim().slice(0, 40),
      });
    }
  }
  return bad.slice(0, 60);
});

console.log(JSON.stringify(offenders, null, 2));

// Also scroll through whole page, capture offenders at each section
for (const [label, anchor] of [
  ["getpaid", "Get paid for"],
  ["howitworks", "How it works"],
  ["cta32", "Bridging gaps in care"],
]) {
  try {
    const el = page.getByText(anchor, { exact: false }).first();
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    const o2 = await page.evaluate(() => {
      const vw = window.innerWidth;
      const all = Array.from(document.querySelectorAll("*"));
      const bad = [];
      for (const el of all) {
        const r = el.getBoundingClientRect();
        if (r.right > vw + 0.5) {
          bad.push({
            tag: el.tagName,
            cls: (el.className && typeof el.className === "string" ? el.className : "").slice(0, 100),
            left: Math.round(r.left),
            right: Math.round(r.right),
            width: Math.round(r.width),
            text: (el.textContent || "").trim().slice(0, 30),
          });
        }
      }
      return bad.slice(0, 20);
    });
    console.log(`\n=== ${label} ===`);
    console.log(JSON.stringify(o2, null, 2));
  } catch (e) {
    console.log(`err ${label}: ${e.message}`);
  }
}

await browser.close();

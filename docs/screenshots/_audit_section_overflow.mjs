import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});

const viewports = [390, 768, 1024, 1440];
const out = {};

for (const w of viewports) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(800);

  const sections = await page.evaluate((vw) => {
    // Identify sections by matching text content.
    const anchors = [
      { key: "getpaid", text: "Get paid for" },
      { key: "howitworks", text: "How it works" },
      { key: "cta32", text: "Bridging gaps in care" },
    ];
    const results = {};
    for (const a of anchors) {
      // find element containing the text
      const all = Array.from(document.querySelectorAll("h1,h2,h3,h4,p,span,div"));
      const match = all.find((e) => (e.textContent || "").trim().startsWith(a.text));
      if (!match) { results[a.key] = { error: "not found" }; continue; }
      let sec = match;
      while (sec && sec.tagName !== "SECTION") sec = sec.parentElement;
      if (!sec) { results[a.key] = { error: "no section ancestor" }; continue; }
      const secRect = sec.getBoundingClientRect();
      // Find descendants that extend past the viewport
      const desc = sec.querySelectorAll("*");
      const bad = [];
      for (const el of desc) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        if (r.right > vw + 0.5 || r.left < -0.5) {
          bad.push({
            tag: el.tagName,
            cls: (el.className && typeof el.className === "string" ? el.className : "").slice(0, 100),
            left: Math.round(r.left),
            right: Math.round(r.right),
            width: Math.round(r.width),
            text: (el.textContent || "").trim().slice(0, 40),
          });
        }
      }
      results[a.key] = {
        sectionWidth: Math.round(secRect.width),
        sectionRight: Math.round(secRect.right),
        overflowCount: bad.length,
        offenders: bad.slice(0, 12),
      };
    }
    return results;
  }, w);

  out[w] = sections;
  await ctx.close();
}

await browser.close();
console.log(JSON.stringify(out, null, 2));

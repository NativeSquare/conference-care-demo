import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(600);

// For each section on the page, measure its scrollWidth vs viewport
const sections = await page.evaluate(() => {
  const vw = window.innerWidth;
  const secs = Array.from(document.querySelectorAll("main > *, main section, section"));
  return secs.map((s, i) => {
    const r = s.getBoundingClientRect();
    return {
      i,
      tag: s.tagName.toLowerCase(),
      cls: (typeof s.className === "string" ? s.className.slice(0, 80) : ""),
      scrollWidth: s.scrollWidth,
      clientWidth: s.clientWidth,
      right: Math.round(r.right),
      overflowing: s.scrollWidth > vw,
    };
  }).filter(s => s.overflowing).slice(0, 20);
});
console.log(JSON.stringify(sections, null, 2));

// Widest elements by right edge
const widest = await page.evaluate(() => {
  const all = Array.from(document.querySelectorAll("*"));
  const arr = all.map(el => {
    const r = el.getBoundingClientRect();
    return { right: Math.round(r.right), tag: el.tagName.toLowerCase(), cls: (typeof el.className === "string" ? el.className.slice(0, 100) : ""), text: (el.textContent || "").trim().slice(0, 60) };
  }).filter(o => o.right > 390 && o.right < 800).sort((a,b)=>b.right-a.right).slice(0, 15);
  return arr;
});
console.log("widest (>390, <800):", JSON.stringify(widest, null, 2));
await browser.close();

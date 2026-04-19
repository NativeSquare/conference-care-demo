import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});

for (const w of [390, 1440]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  await page.evaluate(() => {
    const all = [...document.querySelectorAll('svg[viewBox="-10 -10 220 230"]')];
    const visible = all.find((s) => {
      let a = s.parentElement;
      while (a) { if (getComputedStyle(a).display === "none") return false; a = a.parentElement; }
      return true;
    });
    visible?.scrollIntoView({ block: "center" });
  });
  await page.waitForTimeout(1500);
  const info = await page.evaluate(() => {
    const all = [...document.querySelectorAll('svg[viewBox="-10 -10 220 230"]')];
    return all.map((s, i) => {
      const r = s.getBoundingClientRect();
      const gRotate = s.querySelector('g[transform*="rotate"]');
      const gr = gRotate?.getBoundingClientRect();
      const holder = s.closest("[style*='containerType']");
      const hs = holder?.getBoundingClientRect();
      // climb to find a display:none ancestor
      let anc = s.parentElement;
      let hiddenBy = null;
      while (anc) {
        const cs = getComputedStyle(anc);
        if (cs.display === "none") { hiddenBy = anc.className; break; }
        anc = anc.parentElement;
      }
      return {
        i,
        hiddenBy,
        svg: { x: r.x, y: r.y, w: r.width, h: r.height },
        holder: hs && { x: hs.x, y: hs.y, w: hs.width, h: hs.height },
        calendarGroup: gr && { x: gr.x, y: gr.y, w: gr.width, h: gr.height },
      };
    });
  });
  console.log(`w=${w}:`, JSON.stringify(info, null, 2));
  await page.screenshot({ path: `docs/screenshots/probe-step1-${w}.png`, fullPage: false });
  await ctx.close();
}

await browser.close();

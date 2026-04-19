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

const results = [];

for (const vp of viewports) {
  const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h } });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(700);

  // Page-level overflow
  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    bodyScrollWidth: document.body.scrollWidth,
    overflowing: document.documentElement.scrollWidth > window.innerWidth,
  }));
  results.push({ vp: vp.label, section: "PAGE", overflow });

  // --- ResearchProjects ---
  try {
    const loc = page.getByText("Building the evidence base", { exact: false }).first();
    await loc.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    const box = await loc.boundingBox();
    // scroll a bit so the whole section is visible
    await page.evaluate((y) => window.scrollBy(0, y), -80);
    await page.waitForTimeout(300);
    await page.screenshot({
      path: `docs/screenshots/resp-d-research-${vp.label}.png`,
      fullPage: false,
    });
    // Capture full section bounding rect info
    const info = await page.evaluate(() => {
      const section = document.querySelector("section.resources");
      if (!section) return null;
      const r = section.getBoundingClientRect();
      const grid = section.querySelector("ul");
      const gr = grid ? grid.getBoundingClientRect() : null;
      const cards = grid ? [...grid.children].map((c) => {
        const cr = c.getBoundingClientRect();
        return { w: cr.width, h: cr.height, x: cr.x };
      }) : [];
      return { section: { w: r.width, x: r.x }, grid: gr ? { w: gr.width, x: gr.x } : null, cards };
    });
    results.push({ vp: vp.label, section: "RESEARCH", info });
  } catch (e) {
    results.push({ vp: vp.label, section: "RESEARCH", err: e.message });
  }

  // --- Faq7 ---
  try {
    const loc = page.getByText("Frequently Asked Questions", { exact: false }).first();
    await loc.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.evaluate((y) => window.scrollBy(0, y), -80);
    await page.waitForTimeout(300);
    await page.screenshot({
      path: `docs/screenshots/resp-d-faq-${vp.label}.png`,
      fullPage: false,
    });
    const info = await page.evaluate(() => {
      // find the <section> whose descendant contains the FAQ heading
      const h = [...document.querySelectorAll("h2")].find((el) =>
        el.textContent?.includes("Frequently Asked")
      );
      if (!h) return null;
      const section = h.closest("section");
      const r = section.getBoundingClientRect();
      const grid = section.querySelector(".grid");
      const gr = grid ? grid.getBoundingClientRect() : null;
      const gridCols = grid ? window.getComputedStyle(grid).gridTemplateColumns : null;
      return {
        section: { w: r.width, x: r.x },
        grid: gr ? { w: gr.width, x: gr.x } : null,
        gridCols,
      };
    });
    results.push({ vp: vp.label, section: "FAQ", info });
  } catch (e) {
    results.push({ vp: vp.label, section: "FAQ", err: e.message });
  }

  // --- JoinUsSection ---
  try {
    const loc = page.getByText("Join us in transforming", { exact: false }).first();
    await loc.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1500); // let arcs render + animate a frame
    await page.screenshot({
      path: `docs/screenshots/resp-d-joinus-${vp.label}.png`,
      fullPage: false,
    });
    const info = await page.evaluate(() => {
      const h = [...document.querySelectorAll("h2")].find((el) =>
        el.textContent?.includes("Join us in transforming")
      );
      if (!h) return null;
      const section = h.closest("section");
      const r = section.getBoundingClientRect();
      const hr = h.getBoundingClientRect();
      return {
        section: { w: r.width, x: r.x, h: r.height },
        heading: { x: hr.x, w: hr.width, cx: hr.x + hr.width / 2, vcenter: window.innerWidth / 2 },
      };
    });
    results.push({ vp: vp.label, section: "JOINUS", info });
  } catch (e) {
    results.push({ vp: vp.label, section: "JOINUS", err: e.message });
  }

  // --- Footer15 ---
  try {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: `docs/screenshots/resp-d-footer-${vp.label}.png`,
      fullPage: false,
    });
    const info = await page.evaluate(() => {
      const footer = document.querySelector("footer");
      if (!footer) return null;
      const r = footer.getBoundingClientRect();
      const nav = footer.querySelector("nav");
      const navInfo = nav
        ? {
            w: nav.getBoundingClientRect().width,
            cols: [...nav.children].map((c) => c.getBoundingClientRect().width),
            flexWrap: window.getComputedStyle(nav).flexWrap,
          }
        : null;
      return { footer: { w: r.width, x: r.x }, nav: navInfo };
    });
    results.push({ vp: vp.label, section: "FOOTER", info });
  } catch (e) {
    results.push({ vp: vp.label, section: "FOOTER", err: e.message });
  }

  await ctx.close();
}

console.log(JSON.stringify(results, null, 2));
await browser.close();

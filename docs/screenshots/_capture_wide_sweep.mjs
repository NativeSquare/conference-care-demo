import pkg from "file:///C:/Users/alexp/OneDrive/Bureau/projects/brain-analytics-platform/node_modules/playwright-core/index.js";
const { chromium } = pkg;

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  channel: "chrome",
});
const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.waitForTimeout(600);

const targets = [
  { name: "wide-support", search: "Clinically-Trained" },
  { name: "wide-team8",   search: "From the founders" },
  { name: "wide-cta32",   search: "ready to transform" },
  { name: "wide-faq",     search: "Frequently asked" },
  { name: "wide-joinus",  search: "Join the team" },
  { name: "wide-testimonial", search: "Alex" },
];

for (const t of targets) {
  const found = await page.evaluate((needle) => {
    const all = document.querySelectorAll("h1,h2,h3,h4,p,span");
    const el = Array.from(all).find((e) =>
      e.textContent && e.textContent.toLowerCase().includes(needle.toLowerCase())
    );
    if (el) el.scrollIntoView({ block: "center" });
    return !!el;
  }, t.search);
  if (!found) { console.log("skip", t.name); continue; }
  await page.waitForTimeout(800);
  await page.screenshot({ path: `docs/screenshots/${t.name}.png`, fullPage: false });
}

await browser.close();
console.log("done");

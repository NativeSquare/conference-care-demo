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

const sections = [
  { key: "getpaid", anchor: "Get paid for" },
  { key: "howitworks", anchor: "How it works" },
  { key: "cta32", anchor: "Bridging gaps in care" },
];

for (const vp of viewports) {
  const ctx = await browser.newContext({
    viewport: { width: vp.w, height: vp.h },
    deviceScaleFactor: 1,
  });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);

  for (const sec of sections) {
    try {
      const sectionHandle = await page.evaluateHandle((txt) => {
        const all = Array.from(document.querySelectorAll("h1,h2,h3,h4,p,span,div"));
        const match = all.find((e) => (e.textContent || "").trim().startsWith(txt));
        if (!match) return null;
        let n = match;
        while (n && n.tagName !== "SECTION") n = n.parentElement;
        return n;
      }, sec.anchor);

      const elHandle = sectionHandle.asElement();
      if (!elHandle) {
        console.log("no section handle", sec.key, vp.label);
        continue;
      }

      await elHandle.scrollIntoViewIfNeeded();
      await page.waitForTimeout(700);

      await elHandle.screenshot({
        path: `docs/screenshots/resp-b-${sec.key}-${vp.label}.png`,
      });
    } catch (e) {
      console.log("err", sec.key, vp.label, e.message);
    }
  }

  await ctx.close();
}

await browser.close();
console.log("done");

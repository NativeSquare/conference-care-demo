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

// Sections to check — identified by a text or selector to scroll to.
const sections = [
  {
    key: "integrations",
    // Heading lives inside IntegrationsGrid
    selectorText: "Integrates with BP Premier",
  },
  {
    key: "team8",
    // Team8 has a distinctive heading; fall back to first heading if unknown
    selectorText: null, // resolved below via data-section or known text
  },
  {
    key: "clinical",
    selectorText: "Health practitioners",
  },
  {
    key: "testimonial",
    selectorText: null, // resolved via component-specific anchor below
  },
];

const results = [];

for (const { w, h, label } of viewports) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(800);

  // Page-level overflow check
  const pageOverflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    overflow: document.documentElement.scrollWidth > window.innerWidth,
  }));
  results.push({ viewport: `${w}x${h}`, section: "page", pageOverflow });

  // Try to identify sections by visible text
  const sectionAnchors = {
    integrations: "Integrates with BP Premier",
    team8: "The team",
    clinical: "Health practitioners",
    testimonial: "Testimonial",
  };

  // For Team8 and Testimonial28 we'll detect anchors more robustly below.
  // Capture each section.
  for (const section of sections) {
    const key = section.key;
    // Resolve anchor
    let text = section.selectorText;
    if (!text) {
      if (key === "team8") text = "team"; // heuristic; refined below
      if (key === "testimonial") text = "ust"; // partial of a testimonial token
    }

    // Locate section by walking up from a matching text node to nearest <section>.
    const handle = await page.evaluateHandle((k) => {
      function nearestSection(el) {
        while (el && el !== document.body) {
          if (el.tagName && el.tagName.toLowerCase() === "section") return el;
          el = el.parentElement;
        }
        return null;
      }
      const bodyText = document.body.innerText || "";
      // Section-specific locators
      if (k === "integrations") {
        const m = [...document.querySelectorAll("h1,h2,h3")].find((e) =>
          e.textContent.includes("Integrates with BP Premier")
        );
        return nearestSection(m);
      }
      if (k === "clinical") {
        const m = [...document.querySelectorAll("h2,h3")].find((e) =>
          /Clinically-Trained Support Team/i.test(e.textContent)
        );
        return nearestSection(m);
      }
      if (k === "team8") {
        // Team8 has a distinctive eyebrow "From the founders"
        const span = [...document.querySelectorAll("span")].find((e) =>
          /From the founders/i.test(e.textContent)
        );
        return nearestSection(span);
      }
      if (k === "testimonial") {
        // Testimonial28: contains a blockquote or author info
        const bq = document.querySelector("blockquote");
        if (bq) return nearestSection(bq);
        // fallback: find a section with an <img> and quotation mark text
        const sects = [...document.querySelectorAll("section")];
        return sects.find((s) => /"/.test(s.innerText) && s.querySelector("img")) || null;
      }
      return null;
    }, key);

    const box = await handle.evaluate((el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        top: r.top + window.scrollY,
        left: r.left + window.scrollX,
        width: r.width,
        height: r.height,
      };
    });

    if (!box) {
      results.push({ viewport: `${w}x${h}`, section: key, error: "not found" });
      continue;
    }

    await page.evaluate((y) => window.scrollTo(0, Math.max(0, y)), box.top - 20);
    await page.waitForTimeout(1200);

    // Section-level overflow check
    const sectionOverflow = await page.evaluate(
      ({ k }) => {
        function nearestSection(el) {
          while (el && el !== document.body) {
            if (el.tagName && el.tagName.toLowerCase() === "section") return el;
            el = el.parentElement;
          }
          return null;
        }
        let section = null;
        if (k === "integrations") {
          const m = [...document.querySelectorAll("h1,h2,h3")].find((e) =>
            e.textContent.includes("Integrates with BP Premier")
          );
          section = nearestSection(m);
        } else if (k === "clinical") {
          const m = [...document.querySelectorAll("h2,h3")].find((e) =>
            /Clinically-Trained Support Team/i.test(e.textContent)
          );
          section = nearestSection(m);
        } else if (k === "team8") {
          const span = [...document.querySelectorAll("span")].find((e) =>
            /From the founders/i.test(e.textContent)
          );
          section = nearestSection(span);
        } else if (k === "testimonial") {
          section = document.querySelector("section.testimonials");
          if (!section) {
            const bq = document.querySelector("blockquote");
            if (bq) section = nearestSection(bq);
          }
        }
        if (!section) return null;
        const sw = section.scrollWidth;
        const cw = section.clientWidth;
        const r = section.getBoundingClientRect();
        const docOverflow =
          document.documentElement.scrollWidth > window.innerWidth;
        return {
          scrollWidth: sw,
          clientWidth: cw,
          overflowInside: sw > cw + 1,
          rect: { width: r.width, height: r.height },
          docOverflow,
          docScrollWidth: document.documentElement.scrollWidth,
          winInner: window.innerWidth,
        };
      },
      { k: key }
    );

    // Screenshot the section's visible area, but also full-page slice of the section.
    const path = `docs/screenshots/resp-c-${key}-${w}.png`;
    // Viewport screenshot aligned to section (clip the visible region to section bounds where possible).
    const visible = await page.evaluate(
      ({ k }) => {
        function nearestSection(el) {
          while (el && el !== document.body) {
            if (el.tagName && el.tagName.toLowerCase() === "section") return el;
            el = el.parentElement;
          }
          return null;
        }
        let section = null;
        if (k === "integrations") {
          const m = [...document.querySelectorAll("h1,h2,h3")].find((e) =>
            e.textContent.includes("Integrates with BP Premier")
          );
          section = nearestSection(m);
        } else if (k === "clinical") {
          const m = [...document.querySelectorAll("h2,h3")].find((e) =>
            /Clinically-Trained Support Team/i.test(e.textContent)
          );
          section = nearestSection(m);
        } else if (k === "team8") {
          const span = [...document.querySelectorAll("span")].find((e) =>
            /From the founders/i.test(e.textContent)
          );
          section = nearestSection(span);
        } else if (k === "testimonial") {
          section = document.querySelector("section.testimonials");
          if (!section) {
            const bq = document.querySelector("blockquote");
            if (bq) section = nearestSection(bq);
          }
        }
        if (!section) return null;
        const r = section.getBoundingClientRect();
        return {
          x: Math.max(0, r.left),
          y: Math.max(0, r.top),
          width: Math.min(window.innerWidth, r.right) - Math.max(0, r.left),
          height: Math.min(window.innerHeight, r.bottom) - Math.max(0, r.top),
        };
      },
      { key }
    );

    if (visible && visible.width > 10 && visible.height > 10) {
      try {
        await page.screenshot({
          path,
          clip: visible,
        });
      } catch {
        await page.screenshot({ path, fullPage: false });
      }
    } else {
      await page.screenshot({ path, fullPage: false });
    }

    results.push({
      viewport: `${w}x${h}`,
      section: key,
      sectionOverflow,
      box,
      shot: path,
    });
  }

  await ctx.close();
}

await browser.close();
console.log(JSON.stringify(results, null, 2));

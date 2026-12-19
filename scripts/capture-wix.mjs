import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const root = process.cwd();
const configPath = path.join(root, "scripts", "wix-urls.json");
const outDir = path.join(root, "ref", "wix");

const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
const baseUrl = config.baseUrl.replace(/\/+$/, "");
const routes = Array.isArray(config.routes) && config.routes.length > 0 ? config.routes : ["/"];

const viewports = [
  { name: "desktop-1440", width: 1440, height: 900 },
  { name: "mobile-390", width: 390, height: 844 },
];

function slugFromRoute(route) {
  if (route === "/" || route === "") return "home";
  return route
    .replace(/^\/+|\/+$/g, "")
    .replace(/[^a-zA-Z0-9-_]+/g, "-")
    .toLowerCase();
}

async function autoScroll(page) {
  await page.evaluate(async () => {
    const step = 600;
    const delay = (ms) => new Promise((r) => setTimeout(r, ms));
    let y = 0;
    let maxHeight = document.body.scrollHeight;

    while (y < maxHeight) {
      y += step;
      window.scrollTo(0, y);
      await delay(250);
      maxHeight = Math.max(maxHeight, document.body.scrollHeight);
    }

    window.scrollTo(0, 0);
    await delay(400);
  });
}

const browser = await chromium.launch({ headless: true });
const manifest = [];

try {
  for (const vp of viewports) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      ignoreHTTPSErrors: true,
    });
    const page = await context.newPage();
    page.setDefaultTimeout(45000);

    for (const route of routes) {
      const normalized = route.startsWith("/") ? route : `/${route}`;
      const url = `${baseUrl}${normalized}`;
      const slug = slugFromRoute(normalized);
      const fileName = `${slug}-${vp.name}.png`;
      const outPath = path.join(outDir, fileName);

      try {
        await page.goto(url, { waitUntil: "domcontentloaded" });
        await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
        await autoScroll(page);

        await page.screenshot({
          path: outPath,
          fullPage: true,
          animations: "disabled",
        });

        const meta = await page.evaluate(() => ({
          title: document.title,
          finalUrl: location.href,
          images: Array.from(document.querySelectorAll("img"))
            .map((img) => img.currentSrc || img.src)
            .filter(Boolean),
        }));

        manifest.push({
          route: normalized,
          viewport: vp.name,
          file: `ref/wix/${fileName}`,
          ok: true,
          ...meta,
        });
        console.log(`OK  ${fileName}`);
      } catch (err) {
        manifest.push({
          route: normalized,
          viewport: vp.name,
          file: `ref/wix/${fileName}`,
          ok: false,
          error: err instanceof Error ? err.message : String(err),
        });
        console.error(`ERR ${fileName}: ${err instanceof Error ? err.message : err}`);
      }
    }

    await context.close();
  }
} finally {
  await browser.close();
}

fs.writeFileSync(path.join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2));
console.log(`Saved manifest with ${manifest.length} entries to ref/wix/manifest.json`);

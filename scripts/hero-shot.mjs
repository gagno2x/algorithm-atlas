// Hero QA: screenshots over time, plus pointer moves, plus FPS estimate.
// Usage: node scripts/hero-shot.mjs <outDir> [baseUrl]
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const out = process.argv[2] ?? "shots";
const base = process.argv[3] ?? "http://localhost:5173";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => (m.type() === "error" || m.type() === "warning") && errors.push(m.type() + ": " + m.text()));
await page.addInitScript(() => localStorage.setItem("atsl-lang", "en"));
await page.goto(base, { waitUntil: "networkidle" });
const fps = await page.evaluate(
  () =>
    new Promise((res) => {
      let n = 0;
      const t0 = performance.now();
      const f = () => {
        n++;
        if (performance.now() - t0 < 2000) requestAnimationFrame(f);
        else res(n / 2);
      };
      requestAnimationFrame(f);
    }),
);
console.log("fps (software GL):", fps);
await page.waitForTimeout(12000);
await page.screenshot({ path: join(out, "hero-t15.png") });
await page.mouse.move(1000, 420, { steps: 8 });
await page.waitForTimeout(2500);
await page.screenshot({ path: join(out, "hero-pointer.png") });
await page.mouse.move(1180, 600, { steps: 8 });
await page.waitForTimeout(2500);
await page.screenshot({ path: join(out, "hero-pointer2.png") });
await page.evaluate(() => window.scrollTo(0, window.innerHeight * 0.5));
await page.waitForTimeout(2500);
await page.screenshot({ path: join(out, "hero-scroll.png") });
console.log(errors.slice(0, 15).join("\n"));
await browser.close();

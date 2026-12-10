// Visual QA: screenshots of each section at desktop and mobile sizes.
// Usage: node scripts/shots.mjs <outDir> [baseUrl] [lang] [only=hero,kidney,...] [mode=watch|try|compare]
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const out = process.argv[2] ?? "shots";
const base = process.argv[3] ?? "http://localhost:5173";
const lang = process.argv[4] ?? "en";
const only = process.argv[5] && process.argv[5] !== "all" ? process.argv[5].split(",") : null;
const mode = process.argv[6] ?? null;
mkdirSync(out, { recursive: true });

const SECTIONS = ["hero", "kidney", "ambulance", "cargo", "vaccine", "quake", "school", "outro"];
const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900, mobile: false },
  { name: "mobile", width: 390, height: 844, mobile: true },
];

const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: vp.mobile ? 2 : 1,
    isMobile: vp.mobile,
    hasTouch: vp.mobile,
  });
  await ctx.addInitScript((l) => localStorage.setItem("atsl-lang", l), lang);
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForTimeout(3200);
  for (const s of SECTIONS) {
    if (only && !only.includes(s)) continue;
    if (s === "hero") {
      await page.evaluate(() => window.scrollTo(0, 0));
    } else if (s === "outro") {
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    } else {
      // Scroll so the sticky lab is fully in view, past the story intro.
      await page.evaluate((id) => {
        const el = document.getElementById(`ch-${id}`);
        if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + (window.innerWidth >= 1024 ? 140 : 0));
      }, s);
      await page.waitForTimeout(600);
      await page
        .locator(`#ch-${s} [role=tab]`)
        .first()
        .waitFor({ timeout: 25000 })
        .catch(() => console.log(`[${vp.name}] ${s}: lab tabs did not appear`));
      await page.waitForTimeout(1500);
      if (vp.mobile) {
        await page.evaluate((id) => {
          const lab = document.querySelector(`#ch-${id} .lab-top`);
          lab?.scrollIntoView({ block: "start" });
          window.scrollBy(0, -70);
        }, s);
        await page.waitForTimeout(1200);
      }
      if (mode) {
        const tab = page.locator(`#ch-${s} [role=tab]`).nth(mode === "watch" ? 0 : mode === "try" ? 1 : 2);
        if (await tab.count()) {
          await tab.click();
          await page.waitForTimeout(900);
        }
      }
    }
    await page.waitForTimeout(600);
    await page.screenshot({ path: join(out, `${vp.name}-${s}${mode ? "-" + mode : ""}.png`) });
  }
  if (errors.length) console.log(`[${vp.name}] errors:\n` + errors.join("\n"));
  await ctx.close();
}
await browser.close();
console.log("done", out);

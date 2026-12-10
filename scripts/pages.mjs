// Visual QA of whole pages. Usage: node scripts/pages.mjs <outDir> <shot,...> [lang] [desktop|mobile|both]
// Shots: home, tracks, alg-<chapter>, alg-<chapter>-try, alg-<chapter>-compare, code-<chapter>, python, python-<id>, sat, sat-practice
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const [out = "shots", list = "home", lang = "en", which = "both"] = process.argv.slice(2);
const base = "http://localhost:5173/";
mkdirSync(out, { recursive: true });
const shots = list.split(",");
const vps = [
  { name: "desktop", width: 1440, height: 900, mobile: false },
  { name: "mobile", width: 390, height: 844, mobile: true },
].filter((v) => which === "both" || v.name === which);

const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
for (const vp of vps) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: vp.mobile ? 2 : 1, isMobile: vp.mobile, hasTouch: vp.mobile });
  await ctx.addInitScript((l) => localStorage.setItem("atsl-lang", l), lang);
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  for (const s of shots) {
    const [kind, ...rest] = s.split("-");
    const arg = rest.join("-");
    if (kind === "home" || kind === "tracks") {
      await page.goto(base + "#/", { waitUntil: "load", timeout: 90000 });
      await page.waitForTimeout(3000);
      if (kind === "tracks") {
        await page.evaluate(() => document.getElementById("tracks")?.scrollIntoView());
        await page.waitForTimeout(1500);
      }
    } else if (kind === "alg" || kind === "code") {
      const [ch, mode] = arg.split("-");
      await page.goto(base + "#/algorithms/" + ch, { waitUntil: "load", timeout: 90000 });
      await page.locator(`#ch-${ch} [role=tab]`).first().waitFor({ timeout: 30000 }).catch(() => console.log("no tabs", ch));
      await page.waitForTimeout(800);
      if (kind === "code") {
        const btn = page.locator(`#ch-${ch} button[aria-expanded]`).first();
        await btn.scrollIntoViewIfNeeded();
        await btn.click();
        await page.waitForTimeout(900);
        await page.evaluate((c) => {
          const el = document.querySelector(`#ch-${c} .code-block`);
          if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 140);
        }, ch);
      } else {
        await page.evaluate((c) => {
          const lab = document.querySelector(`#ch-${c} .lab-top`);
          if (lab) window.scrollTo(0, lab.getBoundingClientRect().top + window.scrollY - (window.innerWidth >= 1024 ? 88 : 70));
        }, ch);
        if (mode) {
          await page.locator(`#ch-${ch} [role=tab]`).nth(mode === "try" ? 1 : 2).click();
        }
      }
      await page.waitForTimeout(1500);
    } else {
      await page.goto(base + "#/" + s.replace("-", "/"), { waitUntil: "load", timeout: 90000 });
      await page.waitForTimeout(6000);
    }
    await page.screenshot({ path: join(out, `${vp.name}-${s}.png`) });
  }
  if (errors.length) console.log(`[${vp.name}] errors:\n` + [...new Set(errors)].slice(0, 12).join("\n"));
  await ctx.close();
}
await browser.close();
console.log("done");

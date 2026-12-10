// Mechanics QA: drive Watch / Try it / Compare in every lab and print what the reader would see.
// Usage: node scripts/mechanics.mjs <outDir> [baseUrl]
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
const [out = "shots/mech", base = "http://localhost:5173/"] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.addInitScript(() => localStorage.setItem("atsl-lang", "en"));
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
const text = (ch) => page.evaluate((c) => document.querySelector(`#ch-${c} .lab-top`).innerText.replace(/\s+/g, " ").slice(0, 600), ch);
const shot = (n) => page.screenshot({ path: join(out, n + ".png"), timeout: 60000 }).catch((e) => console.log("shot failed", n, e.message.split("\n")[0]));
async function open(ch) {
  await page.goto(`${base}#/algorithms/${ch}`, { waitUntil: "load" });
  await page.locator(`#ch-${ch} [role=tab]`).first().waitFor({ timeout: 60000 });
  await page.waitForTimeout(600);
}
const tab = (ch, i) => page.locator(`#ch-${ch} [role=tab]`).nth(i).click().then(() => page.waitForTimeout(700));
async function watchToEnd(ch) {
  await tab(ch, 0);
  const fwd = page.locator(`#ch-${ch} button[aria-label*="+1"], #ch-${ch} button[aria-label*="forward" i]`).first();
  let n = 0;
  while (n < 80 && (await fwd.isEnabled().catch(() => false))) { await fwd.click(); n++; }
  await page.waitForTimeout(500);
  console.log(`[${ch}] watch steps clicked: ${n}`);
  console.log(`[${ch}] watch end: ${await text(ch)}`);
  await shot(`${ch}-watch-end`);
}
async function compare(ch) {
  await tab(ch, 2);
  console.log(`[${ch}] compare: ${await text(ch)}`);
  await shot(`${ch}-compare`);
}

// Ambulance
await open("ambulance"); await watchToEnd("ambulance"); await tab("ambulance", 1);
const map = page.locator("#ch-ambulance svg[role=application]");
const mb = await map.boundingBox();
for (const [fx, fy] of [[0.25, 0.3], [0.6, 0.55], [0.4, 0.8]]) { await page.mouse.click(mb.x + mb.width * fx, mb.y + mb.height * fy); await page.waitForTimeout(250); }
console.log(`[ambulance] try after 3 clicks: ${await text("ambulance")}`); await shot("ambulance-try");
await compare("ambulance");

// Cargo
await open("cargo"); await watchToEnd("cargo"); await tab("cargo", 1);
const loads = page.locator("#ch-cargo button[aria-label^='Load']");
const nLoads = await loads.count();
for (let i = 0; i < nLoads; i++) { const b = page.locator("#ch-cargo button[aria-label^='Load']").first(); if (!(await b.count())) break; await b.click().catch(() => {}); await page.waitForTimeout(200); }
console.log(`[cargo] try after loading all: ${await text("cargo")}`); await shot("cargo-try");
await compare("cargo");

// Vaccine
await open("vaccine"); await watchToEnd("vaccine"); await tab("vaccine", 1);
const sl = page.locator("#ch-vaccine [role=slider]");
await sl.nth(0).focus(); for (let i = 0; i < 12; i++) await page.keyboard.press("ArrowRight");
await sl.nth(1).focus(); for (let i = 0; i < 6; i++) await page.keyboard.press("ArrowLeft");
await page.waitForTimeout(500);
console.log(`[vaccine] try after sliders: ${await text("vaccine")}`); await shot("vaccine-try");
await compare("vaccine");

// Quake
await open("quake"); await watchToEnd("quake"); await tab("quake", 1);
const team = page.locator("#ch-quake [role=button]").first();
await team.focus(); for (let i = 0; i < 8; i++) await page.keyboard.press("ArrowRight");
await page.waitForTimeout(500);
console.log(`[quake] try after moving team 1: ${await text("quake")}`); await shot("quake-try");
await compare("quake");

// Kidney: pairs 1 and 2 swap (A/B and B/A).
await open("kidney"); await watchToEnd("kidney"); await tab("kidney", 1);
await page.locator("#ch-kidney button[aria-label^='Pair 1:']").click();
await page.locator("#ch-kidney button[aria-label^='Pair 2:']").click();
await page.locator("#ch-kidney button", { hasText: "Confirm exchange" }).click();
await page.waitForTimeout(500);
console.log(`[kidney] try after 1<->2: ${await text("kidney")}`); await shot("kidney-try");
await compare("kidney");

// School: place first student into first school.
await open("school"); await watchToEnd("school"); await tab("school", 1);
await page.locator("#ch-school button[aria-label^='Nino']").click();
await page.locator("#ch-school button[aria-label^='School No. 1']").click();
await page.waitForTimeout(500);
console.log(`[school] try after Nino->School 1: ${await text("school")}`); await shot("school-try");
await compare("school");

console.log("errors:", [...new Set(errors)].slice(0, 10));
await browser.close();

// Mechanics QA for the Python and SAT tracks. Usage: node scripts/tracks-mechanics.mjs <outDir> [baseUrl]
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
const [out = "shots/tracks", base = "http://localhost:5173/"] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.addInitScript(() => { if (!sessionStorage.getItem("seeded")) { localStorage.clear(); localStorage.setItem("atsl-lang", "en"); sessionStorage.setItem("seeded", "1"); } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
const shot = (n) => page.screenshot({ path: join(out, n + ".png"), timeout: 60000 }).catch(() => console.log("shot failed", n));
const body = () => page.evaluate(() => document.querySelector("main").innerText.replace(/\s+/g, " "));

// ---- Python
await page.goto(base + "#/python/tick-tock", { waitUntil: "load" });
await page.waitForSelector(".cm-content", { timeout: 60000 });
await page.locator(".btn-run").click();
await page.waitForFunction(() => /Tests passed \d+\/\d+/.test(document.body.innerText), null, { timeout: 120000 });
console.log("[py] starter run:", (await body()).match(/Tests passed \d+\/\d+[^.]{0,80}/)?.[0]);
await page.locator(".btn-hint").click(); await page.waitForTimeout(400);
console.log("[py] hint shown:", await page.locator(".btn-hint").innerText().catch(() => "(no more hint button)"));
await page.locator(".btn-code").click(); await page.waitForTimeout(300);
await page.locator(".btn-warn").click(); await page.waitForTimeout(600);
const sol = await page.evaluate(() => [...document.querySelectorAll("pre code, .cm-content")].map((e) => e.textContent).find((t) => t.includes("def ")));
console.log("[py] solution visible:", !!sol);
await shot("py-solution");
// Paste the model solution into the editor and run it.
const model = await page.evaluate(() => [...document.querySelectorAll("figure pre code, pre code")].map((e) => e.textContent).find((t) => t.includes("def ")));
if (model) {
  await page.click(".cm-content"); await page.keyboard.press("Control+A"); await page.keyboard.press("Delete");
  await page.keyboard.insertText(model);
  await page.locator(".btn-run").click();
  await page.waitForTimeout(1500);
  await page.waitForFunction(() => !document.querySelector(".btn-run[aria-busy=true]"), null, { timeout: 60000 });
  console.log("[py] model solution run:", (await body()).match(/Tests passed \d+\/\d+/)?.[0]);
}
await shot("py-solved");
await page.locator(".pair-btn").nth(1).click(); await page.waitForTimeout(1500);
console.log("[py] next ->", page.url());
await page.goto(base + "#/python", { waitUntil: "load" }); await page.waitForTimeout(1500);
console.log("[py] list:", (await body()).slice(0, 260));
await shot("py-list");

// ---- SAT: 5-question session answering option A or "1".
await page.goto(base + "#/sat", { waitUntil: "load" }); await page.waitForTimeout(2500);
const five = page.locator(".sat-chip", { hasText: /^5$/ });
if (await five.count()) await five.first().click();
await page.locator(".btn-seed", { hasText: "Start practice" }).click();
await page.waitForTimeout(1500);
for (let i = 0; i < 6; i++) {
  const grid = page.locator("main input[inputmode=decimal]");
  if (await grid.count()) await grid.fill("1"); else await page.keyboard.press("1");
  await page.waitForTimeout(250);
  const stamp = page.locator(".btn-stamp");
  if (!(await stamp.count())) break;
  await stamp.click(); // check
  await page.waitForTimeout(900);
  const verdict = await page.locator("[role=status]").first().innerText().catch(() => "");
  console.log(`[sat] q${i + 1}: ${verdict.replace(/\s+/g, " ").slice(0, 90)}`);
  if (i === 1) await shot("sat-checked");
  const cont = page.locator(".btn-stamp");
  if (!(await cont.count())) break;
  const label = await cont.innerText();
  await cont.click(); await page.waitForTimeout(1200);
  if (/results/i.test(label)) break;
}
console.log("[sat] summary:", (await body()).slice(0, 400));
await shot("sat-summary");
await page.goto(base + "#/sat", { waitUntil: "load" }); await page.waitForTimeout(2500);
console.log("[sat] dashboard after:", (await body()).slice(0, 380));
await shot("sat-dashboard");
console.log("errors:", [...new Set(errors)].slice(0, 10));
await browser.close();

// Visual QA of every button role: default and hover crops. Usage: node scripts/buttons.mjs <outDir> [baseUrl]
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
const [out = "shots/buttons", base = "http://localhost:5173/"] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.addInitScript(() => localStorage.setItem("atsl-lang", "en"));
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
async function crop(name, loc, pad = 18) {
  await loc.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  const b = await loc.boundingBox();
  if (!b) return console.log("missing", name);
  const clip = { x: Math.max(0, b.x - pad), y: Math.max(0, b.y - pad), width: b.width + pad * 2, height: b.height + pad * 2 };
  await page.mouse.move(5, 5);
  await page.waitForTimeout(250);
  await page.screenshot({ path: join(out, `${name}.png`), clip });
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  await page.waitForTimeout(700);
  await page.screenshot({ path: join(out, `${name}-hover.png`), clip });
}
await page.goto(base + "#/", { waitUntil: "load", timeout: 90000 });
await page.waitForTimeout(3500);
await crop("lens", page.locator(".btn-lens"));

await page.goto(base + "#/algorithms/ambulance", { waitUntil: "load" });
await page.locator("#ch-ambulance [role=tab]").first().waitFor({ timeout: 60000 });
await page.locator("#ch-ambulance [role=tab]").nth(1).click();
await page.waitForTimeout(800);
const map = page.locator("#ch-ambulance svg").first();
const mb = await map.boundingBox();
await page.mouse.click(mb.x + mb.width * 0.3, mb.y + mb.height * 0.4);
await page.waitForTimeout(500);
await crop("ambulance-row", page.locator("#ch-ambulance .btn-versus").locator("xpath=.."), 12);
await crop("versus", page.locator("#ch-ambulance .btn-versus"));
await crop("erase", page.locator("#ch-ambulance .btn-erase"));
await crop("code", page.locator("#ch-ambulance .btn-code"));

await page.goto(base + "#/algorithms/kidney", { waitUntil: "load" });
await page.locator("#ch-kidney [role=tab]").first().waitFor({ timeout: 60000 });
await page.locator("#ch-kidney [role=tab]").nth(1).click();
await page.waitForTimeout(800);
await crop("shuffle", page.locator("#ch-kidney .btn-shuffle"));
await crop("kidney-actions", page.locator("#ch-kidney .btn-seed").locator("xpath=.."), 12);

await page.goto(base + "#/python/palindrome", { waitUntil: "load" });
await page.waitForSelector(".cm-content", { timeout: 60000 });
await crop("pairnav", page.locator(".pair-nav"));
await crop("run-row", page.locator(".btn-run").locator("xpath=.."), 10);
await crop("run", page.locator(".btn-run"));
await crop("hint", page.locator(".btn-hint"));
await page.locator(".btn-code").click();
await page.waitForTimeout(500);
await crop("warn-row", page.locator(".btn-warn").locator("xpath=.."), 12);

await page.goto(base + "#/sat/practice", { waitUntil: "load" });
await page.locator(".katex").first().waitFor({ timeout: 60000 });
await page.waitForTimeout(800);
await crop("stamp-disabled", page.locator(".btn-stamp"));
await page.keyboard.press("1");
await page.waitForTimeout(300);
await crop("stamp", page.locator(".btn-stamp"));
await page.locator(".btn-toggle").click();
await crop("toggle-on", page.locator(".btn-toggle"));
await page.goto(base + "#/sat", { waitUntil: "load" });
await page.waitForTimeout(2500);
const d = page.locator(".btn-danger");
if (await d.count()) {
  await crop("danger", d);
  await d.click();
  await page.waitForTimeout(400);
  await page.screenshot({ path: join(out, "danger-armed.png"), clip: await d.boundingBox().then((b) => ({ x: b.x - 18, y: b.y - 18, width: b.width + 36, height: b.height + 36 })) });
}
await crop("seed-sat", page.locator(".btn-seed").first());
console.log("errors", errors.slice(0, 5));
await browser.close();

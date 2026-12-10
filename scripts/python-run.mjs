// QA: open a Python problem, run the starter, then a correct solution, then an infinite loop.
import { chromium } from "@playwright/test";
import { join } from "node:path";

const out = process.argv[2] ?? ".";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
await page.addInitScript(() => localStorage.setItem("atsl-lang", "en"));

await page.goto("http://localhost:5173/#/python", { waitUntil: "load", timeout: 90000 });
await page.waitForTimeout(3000);
await page.screenshot({ path: join(out, "py-list.png") });

await page.goto("http://localhost:5173/#/python/palindrome", { waitUntil: "load", timeout: 90000 });
await page.waitForSelector(".cm-content", { timeout: 60000 });
await page.waitForTimeout(1000);
await page.screenshot({ path: join(out, "py-problem.png") });

const run = async (label) => {
  const t0 = Date.now();
  await page.keyboard.press("Control+Enter");
  // wait until results text changes from loading
  await page.waitForFunction(() => /passed|failed|Error|timed out|Timeout|time limit/i.test(document.querySelector("[aria-live]")?.textContent ?? "") || /passed|timed out/i.test(document.body.innerText), null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1200);
  console.log(label, "ms:", Date.now() - t0);
  await page.screenshot({ path: join(out, `py-${label}.png`) });
};

await page.click(".cm-content");
await run("starter");

const setCode = async (code) => {
  await page.click(".cm-content");
  await page.keyboard.press("Control+A");
  await page.keyboard.press("Delete");
  await page.evaluate((c) => navigator.clipboard?.writeText?.(c).catch(() => {}), code).catch(() => {});
  await page.keyboard.insertText(code);
};
await setCode("def is_palindrome(s):\n    t = [c.lower() for c in s if c.isalnum()]\n    return t == t[::-1]\n");
await run("correct");
await setCode("def is_palindrome(s):\n    while True:\n        pass\n");
await run("loop");
console.log(errors.slice(0, 10).join("\n"));
await browser.close();

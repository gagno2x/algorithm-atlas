import { expect, test, type Page } from "@playwright/test";

const CHAPTERS = ["kidney", "ambulance", "cargo", "vaccine", "quake", "school"];

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  return errors;
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    if (!localStorage.getItem("atsl-lang")) localStorage.setItem("atsl-lang", "en");
  });
});

test("home loads, shows three tracks and switches language", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Math and code");
  await expect(page.locator("#tracks a.door")).toHaveCount(3);
  await page.getByRole("button", { name: "ქართული" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "ka");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("მათემატიკა");
  await page.getByRole("button", { name: "Русский" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Математика");
  expect(errors).toEqual([]);
});

test("every algorithm lab mounts with its mode tabs", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/#/algorithms");
  for (const id of CHAPTERS) {
    const section = page.locator(`#ch-${id}`);
    await section.scrollIntoViewIfNeeded();
    await expect(section.getByRole("tab").first()).toBeVisible({ timeout: 20_000 });
    await expect(section.getByRole("tab")).toHaveCount(3);
  }
  expect(errors).toEqual([]);
});

test("a chapter deep link scrolls to the chapter", async ({ page }) => {
  await page.goto("/#/algorithms/school");
  await expect(page.locator("#ch-school")).toBeInViewport({ timeout: 8000 });
});

test("python track lists problems and opens the editor", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/#/python");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Python");
  await page.goto("/#/python/palindrome");
  await expect(page.locator(".cm-content")).toBeVisible({ timeout: 20_000 });
  expect(errors).toEqual([]);
});

test("sat track starts a practice session with a rendered question", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/#/sat");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("SAT");
  await page.goto("/#/sat/practice");
  // Questions are drawn at random and not all contain formulas, so wait for the question itself.
  await expect(page.getByRole("heading", { level: 1, name: /Question 1 of/ })).toBeVisible({ timeout: 20_000 });
  expect(errors).toEqual([]);
});

test("learn hub opens a lesson, checks an answer and shows the tutor honestly", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/#/learn");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.goto("/#/learn/http");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("HTTP");
  const quiz = page.getByRole("radiogroup").first().locator("xpath=..");
  await page.getByRole("radio", { name: "403 Forbidden" }).click();
  await quiz.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText(/\+\d+/).first()).toBeVisible();
  await page.getByRole("button", { name: "CS tutor" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  expect(errors).toEqual([]);
});

test("the hero tree's branches open their area, and the hub shows today's challenge", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/");
  const branches = page.getByRole("navigation", { name: "Fields of study" });
  await expect(branches.getByRole("link")).toHaveCount(6);
  await branches.getByRole("link", { name: "Data structures" }).click();
  await expect(page).toHaveURL(/#\/learn$/);
  await expect(page.getByRole("heading", { name: "Today's challenge" })).toBeAttached({ timeout: 20_000 });
  await expect(page.locator("#area-ds")).toBeInViewport({ timeout: 10_000 });
  await expect(page.getByRole("heading", { name: "Today's challenge" })).toBeAttached();
  expect(errors).toEqual([]);
});

test("projects filter by level, and the progress page is honest about the leaderboard", async ({ page }) => {
  await page.goto("/#/projects");
  await page.getByRole("button", { name: /^Expert/ }).click();
  await expect(page.locator("main a[href^='#/projects/']")).toHaveCount(3);
  await page.goto("/#/progress");
  await expect(page.getByRole("heading", { name: "Leaderboard" })).toBeVisible();
  await expect(page.getByText(/no shared leaderboard/)).toBeVisible();
});

test("a path stage checkpoint marks lessons as known without solving exercises, and it survives a reload", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/#/paths/frontend");
  await expect(page.getByRole("heading", { name: "Frontend developer" })).toBeVisible({ timeout: 20_000 });
  await expect(page.getByRole("heading", { name: "Not sure where to start?" })).toBeVisible();
  const stage = page.locator("#stage-css");
  await stage.getByRole("button", { name: "Start the checkpoint" }).click();
  const questions = stage.locator(".check-q");
  const n = await questions.count();
  expect(n).toBeGreaterThan(1);
  // First pass: submit anything to learn the right answers from the review.
  for (let i = 0; i < n; i++) {
    const q = questions.nth(i);
    if (await q.locator("input").count()) await q.locator("input").fill("?");
    else await q.getByRole("radio").first().click();
  }
  await stage.getByRole("button", { name: "Check my answers" }).click();
  const right: string[] = [];
  for (let i = 0; i < n; i++) {
    const q = questions.nth(i);
    right.push((await q.locator("input").count()) ? ((await q.locator(".check-review .t-small code").nth(1).textContent()) ?? "") : ((await q.locator(".option.is-ok").textContent()) ?? ""));
  }
  await stage.getByRole("button", { name: "Close" }).click();
  await stage.getByRole("button", { name: "Take the checkpoint again" }).click();
  for (let i = 0; i < n; i++) {
    const q = questions.nth(i);
    if (await q.locator("input").count()) await q.locator("input").fill(right[i]);
    else await q.getByRole("radio", { name: right[i].trim(), exact: true }).click();
  }
  await stage.getByRole("button", { name: "Check my answers" }).click();
  await expect(stage.getByText(`${n} of ${n} correct`)).toBeVisible();
  await page.reload();
  await expect(page.locator("#stage-css").getByText("Stage complete")).toBeAttached({ timeout: 20_000 });
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("atlas-learn-v1") ?? "{}"));
  expect(Object.keys(saved.known).sort()).toEqual(["css", "css-layout"]);
  expect(Object.keys(saved.solved)).toHaveLength(0);
  await page.goto("/#/learn/css-layout");
  await expect(page.locator(".state-chip")).toHaveText(/Marked as known/);
  expect(errors).toEqual([]);
});

test("practice serves lesson exercises without the lesson and counts a solve", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/#/practice/topic:strings");
  await expect(page.getByText("Exercise 1 of 4")).toBeVisible({ timeout: 20_000 });
  await page.getByRole("radio", { name: "bil si" }).click();
  await page.getByRole("button", { name: "Check", exact: true }).click();
  await expect(page.getByText(/^Correct/)).toBeVisible();
  await expect(page.getByText("1 of 4 solved")).toBeVisible();
  await page.getByRole("button", { name: /Next/ }).click();
  await expect(page.getByText("Exercise 2 of 4")).toBeVisible();
  expect(errors).toEqual([]);
});

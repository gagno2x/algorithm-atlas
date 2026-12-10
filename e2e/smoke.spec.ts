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

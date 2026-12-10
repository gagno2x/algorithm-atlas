import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { I18nProvider } from "../../i18n/I18n";
import type { Lang } from "../../i18n/strings";
import { TooltipProvider } from "../../ui/Tooltip";
import Page from "./Page";
import { resetProgressCache } from "./progress";
import { newSession, saveSession } from "./session";

afterEach(cleanup);

beforeEach(() => {
  localStorage.clear();
  resetProgressCache();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  globalThis.requestAnimationFrame ??= ((cb: FrameRequestCallback) =>
    setTimeout(() => cb(0), 0)) as unknown as typeof requestAnimationFrame;
});

const tree = (item?: string, lang: Lang = "en") => (
  <I18nProvider lang={lang}>
    <TooltipProvider>
      <Page item={item} />
    </TooltipProvider>
  </I18nProvider>
);

function startSession(ids: string[]) {
  saveSession(newSession({ domain: "all", difficulty: 0, count: 5, timed: false }, ids));
}

describe("SAT track", () => {
  it("renders the dashboard with the mastery map, settings and review", () => {
    render(tree());
    expect(screen.getByRole("heading", { level: 1, name: "SAT Math" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Where you stand" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Start practice" })).toBeEnabled();
    expect(screen.getByRole("heading", { name: "Review mistakes" })).toBeInTheDocument();
    expect(screen.getByText("40 questions match")).toBeInTheDocument();
    // Filters narrow the pool.
    fireEvent.click(screen.getByRole("button", { name: "Geometry and trigonometry" }));
    expect(screen.getByText("10 questions match")).toBeInTheDocument();
    // 40 question links in the mastery index.
    expect(screen.getAllByRole("link", { name: /^Open question/ })).toHaveLength(40);
  });

  it("renders the dashboard in Georgian and Russian", () => {
    render(tree(undefined, "ka"));
    expect(screen.getByRole("button", { name: "ვარჯიშის დაწყება" })).toBeInTheDocument();
    cleanup();
    render(tree(undefined, "ru"));
    expect(screen.getByRole("button", { name: "Начать тренировку" })).toBeInTheDocument();
  });

  it("checks a multiple-choice answer and reveals the worked solution", () => {
    startSession(["a2", "m2"]);
    const { container } = render(tree("practice"));
    expect(screen.getByText("Question 1 of 2")).toBeInTheDocument();
    const check = screen.getByRole("button", { name: "Check answer" });
    expect(check).toBeDisabled();
    fireEvent.click(container.querySelector('[data-choice="B"]')!);
    fireEvent.click(check);
    expect(screen.getByRole("status")).toHaveTextContent("Correct.");
    expect(screen.getByRole("region", { name: "Worked solution" })).toBeInTheDocument();
    expect(screen.getByText("Fast way")).toBeInTheDocument();
    // The attempt is saved.
    const saved = JSON.parse(localStorage.getItem("atlas-sat-progress-v1")!);
    expect(saved.attempts).toHaveLength(1);
    expect(saved.attempts[0]).toMatchObject({ id: "a2", ok: true, given: "B" });
  });

  it("uses the keyboard: a letter chooses, Enter checks, Enter continues", () => {
    startSession(["a6", "a2"]);
    const { container } = render(tree("practice"));
    fireEvent.keyDown(window, { key: "a" });
    expect(container.querySelector('[data-choice="A"]')).toHaveAttribute("aria-pressed", "true");
    fireEvent.keyDown(window, { key: "Enter" });
    expect(screen.getByRole("status")).toHaveTextContent("Not quite. The answer is D.");
    expect(container.querySelector('[data-choice="D"]')).toHaveAttribute("data-state", "correct");
    fireEvent.keyDown(window, { key: "Enter" });
    expect(screen.getByText("Question 2 of 2")).toBeInTheDocument();
  });

  it("validates a grid-in, accepts an equivalent fraction and ends with a summary", () => {
    startSession(["m6"]);
    render(tree("practice"));
    const input = screen.getByLabelText("Your answer");
    fireEvent.change(input, { target: { value: "1..2" } });
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("button", { name: "Check answer" })).toBeDisabled();
    fireEvent.change(input, { target: { value: "17/20" } });
    fireEvent.click(screen.getByRole("button", { name: "Check answer" }));
    expect(screen.getByRole("status")).toHaveTextContent("Correct.");
    expect(screen.getByRole("region", { name: "Worked solution" })).toBeInTheDocument();
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: "See my results" }));
    });
    expect(screen.getByRole("heading", { name: "Round complete" })).toBeInTheDocument();
    expect(screen.getAllByText("1 / 1").length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: /Exponential models/ })).toHaveAttribute("href", "#/sat/m6");
  });

  it("flags a question and lists it on the dashboard; mistakes show up for review", () => {
    startSession(["a6"]);
    const { container, unmount } = render(tree("practice"));
    fireEvent.click(screen.getByRole("button", { name: "Flag for review" }));
    fireEvent.click(container.querySelector('[data-choice="A"]')!);
    fireEvent.click(screen.getByRole("button", { name: "Check answer" }));
    unmount();
    render(tree());
    expect(screen.getAllByRole("link", { name: /^Linear inequalities/ }).length).toBe(2);
    expect(screen.getByRole("button", { name: "Practise my mistakes" })).toBeInTheDocument();
  });

  it("opens a single question in review mode with the solution shown", () => {
    render(tree("g4"));
    expect(screen.getByText("Review mode")).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Worked solution" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Circle with a central angle" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Try it again" }));
    expect(screen.getByRole("button", { name: "Check answer" })).toBeDisabled();
    expect(screen.queryByRole("region", { name: "Worked solution" })).toBeNull();
  });

  it("shows a friendly message for an unknown question", () => {
    render(tree("zz"));
    expect(screen.getByText("There is no question with this number.")).toBeInTheDocument();
  });
});

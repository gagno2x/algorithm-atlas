import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { I18nProvider } from "../../i18n/I18n";
import { TooltipProvider } from "../../ui/Tooltip";
import type { HarnessPayload, TestOutcome } from "./harness";
import Page from "./Page";
import { PROBLEMS } from "./problems";
import { resetProgressForTests } from "./progress";
import { RunnerContext, type Runner, type RunnerPhase, type RunOutcome } from "./runner";

// CodeMirror needs layout APIs jsdom lacks; the editor's behaviour is not under test here.
vi.mock("./CodeEditor", () => ({
  default: ({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) => (
    <textarea aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} />
  ),
}));

/** A runner that returns whatever the test decides, with no Worker and no Python. */
function fakeRunner(decide: (p: HarnessPayload) => boolean[] | { error: string }) {
  const phase: RunnerPhase = "ready";
  const calls: HarnessPayload[] = [];
  const runner: Runner = {
    getPhase: () => phase,
    subscribe: () => () => undefined,
    warm: vi.fn(),
    run: async (p): Promise<RunOutcome> => {
      calls.push(p);
      const d = decide(p);
      if (!Array.isArray(d)) {
        return { kind: "done", ms: 12, stdout: "", stderr: "", tests: [], error: d.error, forbidden: null, missing: null };
      }
      const tests: TestOutcome[] = p.tests.map((t, i) => ({
        args: t.args,
        expected: t.expected,
        pass: d[i],
        actual: d[i] ? t.expected : "None",
        error: null,
      }));
      return { kind: "done", ms: 12, stdout: "hello from print\n", stderr: "", tests, error: null, forbidden: null, missing: null };
    },
  };
  return { runner, calls };
}

const setup = (item: string | undefined, runner?: Runner) =>
  render(
    <I18nProvider lang="en">
      <TooltipProvider>
        <RunnerContext.Provider value={runner ?? fakeRunner(() => []).runner}>
          <Page item={item} />
        </RunnerContext.Provider>
      </TooltipProvider>
    </I18nProvider>,
  );

beforeEach(() => {
  localStorage.clear();
  resetProgressForTests();
});

describe("python track: list", () => {
  it("renders every problem and the progress ring", () => {
    setup(undefined);
    const list = screen.getByRole("region", { name: "Problems" });
    expect(within(list).getAllByRole("link")).toHaveLength(PROBLEMS.length);
    expect(screen.getByRole("img", { name: `0 of ${PROBLEMS.length} solved` })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Python" })).toBeInTheDocument();
  });

  it("filters by topic and by difficulty", () => {
    setup(undefined);
    const list = () => screen.getByRole("region", { name: "Problems" });
    fireEvent.click(screen.getByRole("button", { name: "Graphs" }));
    expect(within(list()).getAllByRole("link")).toHaveLength(PROBLEMS.filter((p) => p.topic === "graphs").length);
    expect(within(list()).getByText("Islands on the map")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Hard" }));
    expect(within(list()).getAllByRole("link")).toHaveLength(PROBLEMS.filter((p) => p.topic === "graphs" && p.difficulty === 3).length);
    expect(within(list()).getByText("Shortest path in a grid")).toBeInTheDocument();
    expect(within(list()).getByText("Where the loop begins")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Dictionaries" }));
    expect(screen.getByText("No problems match these filters.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(within(list()).getAllByRole("link")).toHaveLength(PROBLEMS.length);
  });

  it("shows solved progress from localStorage", () => {
    localStorage.setItem("atlas-python-v1", JSON.stringify({ solved: ["palindrome"], attempted: [], code: {} }));
    resetProgressForTests();
    setup(undefined);
    expect(screen.getByRole("img", { name: `1 of ${PROBLEMS.length} solved` })).toBeInTheDocument();
  });
});

describe("python track: problem page", () => {
  it("renders the statement, examples and a lab link", async () => {
    setup("coin-change");
    expect(await screen.findByRole("heading", { level: 1, name: "Fewest coins" }, { timeout: 8000 })).toBeInTheDocument();
    expect(screen.getByText(/A vending machine must give/)).toBeInTheDocument();
    expect(screen.getByText("min_coins([1, 3, 4], 6)")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "See it animated" })).toBeInTheDocument();
    expect(await screen.findByRole("textbox", { name: "Python code editor" })).toBeInTheDocument();
  });

  it("reveals hints one by one and warns before the solution", async () => {
    setup("palindrome");
    await screen.findByRole("heading", { level: 1 });
    fireEvent.click(screen.getByRole("button", { name: "Show a hint" }));
    expect(screen.getByText("Hint 1")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Show the next hint" }));
    expect(screen.getByText("Hint 2")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Show the solution" }));
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Show it anyway" }));
    expect(await screen.findByText("O(n)")).toBeInTheDocument();
  });

  it("shows failing tests from a mocked runner", async () => {
    const { runner, calls } = fakeRunner((p) => p.tests.map((_, i) => i !== 1));
    setup("tick-tock", runner);
    await screen.findByRole("heading", { level: 1 });
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /Run tests/ }));
    });
    const total = PROBLEMS.find((p) => p.id === "tick-tock")!.tests.length;
    expect(await screen.findByText(`Tests passed ${total - 1}/${total}`)).toBeInTheDocument();
    expect(calls[0].fn).toBe("tick_tock");
    // The first failing test opens by itself, with expected and actual values.
    expect(screen.getByText("Expected")).toBeInTheDocument();
    expect(screen.getByText("Got")).toBeInTheDocument();
    expect(screen.getByText("hello from print")).toBeInTheDocument();
    expect(screen.queryByText("Solved. Every test passes.")).not.toBeInTheDocument();
  });

  it("marks the problem solved when every test passes, and saves it", async () => {
    const { runner } = fakeRunner((p) => p.tests.map(() => true));
    setup("tick-tock", runner);
    await screen.findByRole("heading", { level: 1 });
    await act(async () => {
      fireEvent.keyDown(screen.getByRole("button", { name: /Run tests/ }), { key: "Enter", ctrlKey: true });
    });
    expect(await screen.findByText("Solved. Every test passes.")).toBeInTheDocument();
    await waitFor(() => expect(JSON.parse(localStorage.getItem("atlas-python-v1")!).solved).toContain("tick-tock"));
  });

  it("shows a friendly error with its line number", async () => {
    const { runner } = fakeRunner(() => ({
      error: 'Traceback (most recent call last):\n  File "main.py", line 2, in <module>\nNameError: name \'x\' is not defined',
    }));
    setup("tick-tock", runner);
    await screen.findByRole("heading", { level: 1 });
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /Run tests/ }));
    });
    expect(await screen.findByText("Error on line 2")).toBeInTheDocument();
    expect(screen.getByText("NameError: name 'x' is not defined")).toBeInTheDocument();
  });

  it("handles an unknown problem id", () => {
    setup("does-not-exist");
    expect(screen.getByText("There is no problem with this name.")).toBeInTheDocument();
  });
});

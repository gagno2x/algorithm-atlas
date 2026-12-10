import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { I18nProvider } from "../../i18n/I18n";
import { TooltipProvider } from "../../ui/Tooltip";
import Lab from "./Lab";

afterEach(cleanup);

beforeAll(() => {
  // Radix Slider measures its thumb; jsdom has no ResizeObserver.
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});

const tree = (storyStep: number) => (
  <I18nProvider lang="en">
    <TooltipProvider>
      <Lab storyStep={storyStep} active />
    </TooltipProvider>
  </I18nProvider>
);

describe("quake lab", () => {
  it("steps through k-means from the start to convergence", () => {
    const { rerender } = render(tree(1));
    expect(screen.getByText(/k-means\+\+ picks five starting centres/)).toBeInTheDocument();
    rerender(tree(2));
    expect(screen.getByText(/Iteration 1, assign: every point joins its nearest centre/)).toBeInTheDocument();
    rerender(tree(3));
    expect(screen.getByText(/Lloyd's algorithm has converged/)).toBeInTheDocument();
  });

  it("moves a team with the keyboard and updates the live reach", () => {
    render(tree(4));
    const pin = screen.getByRole("button", { name: /Centre μ3/ });
    const before = pin.getAttribute("transform");
    act(() => {
      fireEvent.keyDown(pin, { key: "ArrowUp", shiftKey: true });
    });
    expect(pin.getAttribute("transform")).not.toBe(before);
    expect(screen.getByText(/^\d+%$/)).toBeInTheDocument();
  });

  it("compares yours, the rule of thumb and k-means", () => {
    render(tree(4));
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: "Compare with k-means" }));
    });
    expect(screen.getByText("Rule of thumb")).toBeInTheDocument();
    expect(screen.getByText("Algorithm")).toBeInTheDocument();
  });
});

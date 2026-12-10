import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { I18nProvider } from "../../i18n/I18n";
import { TooltipProvider } from "../../ui/Tooltip";
import { placeStations } from "../../algorithms/ambulance";
import { city, isRiver } from "./model";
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

const renderLab = (storyStep: number) =>
  render(
    <I18nProvider lang="en">
      <TooltipProvider>
        <Lab storyStep={storyStep} active />
      </TooltipProvider>
    </I18nProvider>,
  );

describe("ambulance lab", () => {
  it("placeStations with step 1 is fast enough to run on mount", () => {
    const t0 = performance.now();
    placeStations(city, 3, 1);
    expect(performance.now() - t0).toBeLessThan(1000);
  });

  it("shows the watch caption and jumps to the result on story step 3", () => {
    const { rerender } = renderLab(0);
    expect(screen.getByRole("tab", { name: "Watch" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText(/Every other vertex starts at d\(v\) = ∞/)).toBeInTheDocument();
    rerender(
      <I18nProvider lang="en">
        <TooltipProvider>
          <Lab storyStep={3} active />
        </TooltipProvider>
      </I18nProvider>,
    );
    expect(screen.getByText(/Every vertex now has its exact distance/)).toBeInTheDocument();
  });

  it("lets the reader place and remove stations in Try it, with a live readout", () => {
    const { container } = renderLab(4);
    expect(screen.getByRole("tab", { name: "Try it" })).toHaveAttribute("aria-selected", "true");
    const cell = [...Array(city.w * city.h).keys()].find((i) => !isRiver(i) && i > city.w * 5)!;
    const block = container.querySelector(`[data-i="${cell}"]`)!;
    act(() => {
      fireEvent.click(block);
    });
    expect(container.querySelectorAll("[data-station]")).toHaveLength(1);
    expect(screen.getAllByText(/%$/).length).toBeGreaterThan(0);
    act(() => {
      fireEvent.click(container.querySelector(`[data-station="${cell}"]`)!);
    });
    expect(container.querySelectorAll("[data-station]")).toHaveLength(0);
  });

  it("compares yours, the rule of thumb and the algorithm", () => {
    const { container } = renderLab(4);
    act(() => {
      fireEvent.click(container.querySelector(`[data-i="${city.w * 6 + 2}"]`)!);
    });
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: "Compare with the algorithm" }));
    });
    expect(screen.getByRole("tab", { name: "Compare" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Rule of thumb")).toBeInTheDocument();
    expect(screen.getByText("Algorithm")).toBeInTheDocument();
  });
});

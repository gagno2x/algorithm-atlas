import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { I18nProvider } from "../../i18n/I18n";
import { TooltipProvider } from "../../ui/Tooltip";
import Lab from "./Lab";

beforeAll(() => {
  // jsdom has no ResizeObserver (Radix Slider needs one).
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});

const setup = () =>
  render(
    <I18nProvider lang="en">
      <TooltipProvider>
        <Lab storyStep={0} active />
      </TooltipProvider>
    </I18nProvider>,
  );

const tab = (name: string) => fireEvent.mouseDown(screen.getByRole("tab", { name }), { button: 0 });

describe("cargo lab", { timeout: 30000 }, () => {
  it("falls back to SVG without WebGL and steps through the DP table", async () => {
    const { container } = setup();
    expect(container.querySelector("canvas")).toBeNull();
    expect(screen.getByRole("img", { name: /^Knapsack:/ })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Dynamic programming table/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Step +1" }));
    expect(await screen.findByText(/Item 1: w = 6, v = 2,400/, {}, { timeout: 10000 })).toBeInTheDocument();
  });

  it("loads crates by hand and blocks an overweight load", () => {
    setup();
    tab("Try it");
    for (const n of ["Item 1", "Item 4", "Item 2"])
      fireEvent.click(screen.getByRole("button", { name: new RegExp(`^Take ${n},`) }));
    expect(screen.getByText("5,900")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^Take Item 5,/ }));
    expect(screen.getByText(/Over capacity/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^Take Item 5,/ })).toHaveAttribute("aria-pressed", "false");
  });

  it("compares you, the rule of thumb and the algorithm", () => {
    setup();
    tab("Compare");
    expect(screen.getByText("8,900")).toBeInTheDocument();
    expect(screen.getByText("8,600")).toBeInTheDocument();
  });
});

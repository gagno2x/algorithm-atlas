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
    expect(screen.getByRole("img", { name: /Cargo hold/ })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Dynamic programming table/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Step +1" }));
    expect(await screen.findByText(/Drinking water: 600 kg, 2,400 people/, {}, { timeout: 10000 })).toBeInTheDocument();
  });

  it("loads crates by hand and blocks an overweight load", () => {
    setup();
    tab("Try it");
    for (const n of ["Drinking water", "Food rations", "Family tents"])
      fireEvent.click(screen.getByRole("button", { name: new RegExp(`^Load ${n},`) }));
    expect(screen.getByText("5,900")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^Load Generator,/ }));
    expect(screen.getByText(/Too heavy/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^Load Generator,/ })).toHaveAttribute("aria-pressed", "false");
  });

  it("compares you, the rule of thumb and the algorithm", () => {
    setup();
    tab("Compare");
    expect(screen.getByText("8,900")).toBeInTheDocument();
    expect(screen.getByText("8,600")).toBeInTheDocument();
  });
});

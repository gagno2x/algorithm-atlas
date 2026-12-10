import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { I18nProvider } from "../../i18n/I18n";
import { TooltipProvider } from "../../ui/Tooltip";
import Lab from "./Lab";
import { MIN_CUT, MF, userFlow } from "./model";

beforeAll(() => {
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

describe("vaccine lab", { timeout: 30000 }, () => {
  it("min cut equals max flow", () => {
    expect(MIN_CUT.reduce((s, e) => s + e.cap, 0)).toBe(MF.total);
  });

  it("clips the reader's split by capacity", () => {
    const r = userFlow({ a: 50, b: 50 });
    expect(r.total).toBeGreaterThan(0);
    expect(r.total).toBeLessThanOrEqual(MF.total);
    expect(r.flow.get("airportA>coldSouth")).toBe(30);
  });

  it("walks the augmenting paths with captions", async () => {
    setup();
    expect(screen.getByRole("img", { name: /Vaccine network/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Step +1" }));
    fireEvent.click(screen.getByRole("button", { name: "Step +1" }));
    expect(await screen.findByText(/Route Factory → Airport A → Cold store N → Region 1 carries 30k more doses\. Total: 30k\./)).toBeInTheDocument();
  });

  it("compares even split, yours and max flow", () => {
    setup();
    fireEvent.mouseDown(screen.getByRole("tab", { name: "Compare" }), { button: 0 });
    expect(screen.getAllByText("135k").length).toBeGreaterThan(0);
    expect(screen.getByText("103k")).toBeInTheDocument();
  });
});

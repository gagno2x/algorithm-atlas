import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { I18nProvider } from "../../i18n/I18n";
import { TooltipProvider } from "../../ui/Tooltip";
import { STRINGS } from "../../i18n/strings";
import { canGive } from "../../algorithms/kidney";
import Lab from "./Lab";
import { buildScenario } from "./model";
import { KIDNEY_TEXT } from "./text";

const en = STRINGS.en;
const tx = KIDNEY_TEXT.en;

function renderLab(storyStep = 4) {
  return render(
    <I18nProvider lang="en">
      <TooltipProvider>
        <Lab storyStep={storyStep} active />
      </TooltipProvider>
    </I18nProvider>,
  );
}

const pairButton = (id: number) => screen.getByRole("button", { name: new RegExp(`^Vertex v${id + 1}(,|$)`) });
const score = () => screen.getByText(tx.score).previousSibling as HTMLElement;

describe("kidney lab", { timeout: 30000 }, () => {
  it("story step 4 opens Try it, and a valid loop increases the score", async () => {
    renderLab(4);
    await screen.findByRole("button", { name: en.labels.confirm }, { timeout: 8000 });
    const sc = buildScenario(0);
    const loop = sc.best[0];
    expect(score()).toHaveTextContent("0");
    for (const id of loop) fireEvent.click(pairButton(id));
    fireEvent.click(screen.getByRole("button", { name: en.labels.confirm }));
    expect(score()).toHaveTextContent(String(loop.length));
  });

  it("an invalid loop is refused with a message", async () => {
    renderLab(4);
    await screen.findByRole("button", { name: en.labels.confirm }, { timeout: 8000 });
    const sc = buildScenario(0);
    // Find two pairs that cannot form a 2-loop.
    let bad: [number, number] | null = null;
    for (const a of sc.pairs)
      for (const b of sc.pairs)
        if (!bad && a.id !== b.id && !(canGive(a, b) && canGive(b, a))) bad = [a.id, b.id];
    expect(bad).not.toBeNull();
    fireEvent.click(pairButton(bad![0]));
    fireEvent.click(pairButton(bad![1]));
    fireEvent.click(screen.getByRole("button", { name: en.labels.confirm }));
    expect(screen.getByText(en.labels.invalid)).toBeInTheDocument();
    expect(score()).toHaveTextContent("0");
  });

  it("Watch mode starts with the intro caption and steps forward", () => {
    renderLab(0);
    const sc = buildScenario(0);
    expect(screen.getByText(tx.intro(sc.pairs.length))).toBeInTheDocument();
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: `${en.controls.step} +1` }));
    });
    const f = sc.frames[0];
    if (f.kind !== "edges") throw new Error("expected an edge frame first");
    expect(screen.getByText(tx.edges(f.from + 1, f.to.map((x) => x + 1)))).toBeInTheDocument();
  });
});

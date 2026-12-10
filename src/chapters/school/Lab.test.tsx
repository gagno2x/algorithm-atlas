import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { I18nProvider } from "../../i18n/I18n";
import { TooltipProvider } from "../../ui/Tooltip";
import { SCHOOL_NAMES, STRINGS } from "../../i18n/strings";
import { blockingPairs } from "../../algorithms/galeShapley";
import Lab from "./Lab";
import { buildSchoolScenario, toMatch } from "./model";
import { SCHOOL_TEXT } from "./text";

const en = STRINGS.en;
const tx = SCHOOL_TEXT.en;

function renderLab(storyStep: number) {
  return render(
    <I18nProvider lang="en">
      <TooltipProvider>
        <Lab storyStep={storyStep} active />
      </TooltipProvider>
    </I18nProvider>,
  );
}

const student = (name: string) => screen.getByRole("button", { name: new RegExp(`^${name}\\.`) });
const school = (id: string) => screen.getByRole("button", { name: new RegExp(`^${SCHOOL_NAMES.en[id]}:`) });
const placedText = () => (screen.getByText(en.labels.matched).previousSibling as HTMLElement).textContent ?? "";

describe("school lab", { timeout: 30000 }, () => {
  it("Try it: assigning a student to a school places them, and clicking again frees the seat", async () => {
    renderLab(4);
    await screen.findByText(tx.hint, undefined, { timeout: 8000 });
    expect(placedText()).toMatch(/^0/);
    fireEvent.click(student("Nino"));
    expect(screen.getByText(tx.picked("Nino"))).toBeInTheDocument();
    fireEvent.click(school("s1"));
    expect(placedText()).toMatch(/^1/);
    fireEvent.click(student("Nino"));
    expect(placedText()).toMatch(/^0/);
  });

  it("Gale–Shapley's own match has no unfair pairs, and the naive one does", () => {
    const sc = buildSchoolScenario(0);
    expect(blockingPairs(sc.market, sc.gsMatch)).toHaveLength(0);
    const seats = Object.fromEntries(
      Object.entries(sc.snaps[sc.steps.length].seat).flatMap(([s, v]) => (v ? [[s, v]] : [])),
    );
    expect(blockingPairs(sc.market, toMatch(sc.market, seats))).toHaveLength(0);
    expect(sc.naiveBlocking.length).toBeGreaterThan(0);
  });

  it("Watch: stepping shows the first application in the caption", () => {
    renderLab(0);
    expect(screen.getByText(tx.intro)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: `${en.controls.step} +1` }));
    const sc = buildSchoolScenario(0);
    const first = sc.steps[0];
    expect(
      screen.getByText(
        tx.propose(first.student, SCHOOL_NAMES.en[first.school], sc.market.studentPrefs[first.student].indexOf(first.school) + 1),
      ),
    ).toBeInTheDocument();
  });
});

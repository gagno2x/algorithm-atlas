import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import CodeEditor from "./CodeEditor";

describe("CodeEditor", () => {
  it("mounts CodeMirror with an accessible label and highlights the error line", () => {
    // jsdom has no layout; CodeMirror only needs these to exist.
    Range.prototype.getClientRects ??= () => ({ length: 0, item: () => null, [Symbol.iterator]: [][Symbol.iterator] }) as unknown as DOMRectList;
    Range.prototype.getBoundingClientRect ??= () => new DOMRect();
    const { container, rerender } = render(
      <CodeEditor value={"def f(x):\n    return y\n"} onChange={vi.fn()} onRun={vi.fn()} errorLine={null} label="Python code editor" />,
    );
    const content = container.querySelector(".cm-content");
    expect(content).toHaveAttribute("aria-label", "Python code editor");
    expect(container.querySelector(".tok-keyword")).not.toBeNull();
    rerender(<CodeEditor value={"def f(x):\n    return y\n"} onChange={vi.fn()} onRun={vi.fn()} errorLine={2} label="Python code editor" />);
    expect(container.querySelector(".cm-py-errorline")?.textContent).toContain("return y");
  });
});

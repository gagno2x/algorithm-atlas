import { Fragment, useMemo, type ReactNode } from "react";
import { highlightCode, classHighlighter } from "@lezer/highlight";
import { pythonLanguage } from "@codemirror/lang-python";
import { cn } from "../../ui/cn";

/** Read-only, syntax-highlighted Python using the same token classes as the editor. */
export default function CodeBlock({ code, className }: { code: string; className?: string }) {
  const nodes = useMemo(() => {
    const out: ReactNode[] = [];
    let k = 0;
    highlightCode(
      code,
      pythonLanguage.parser.parse(code),
      classHighlighter,
      (text, classes) => out.push(classes ? <span key={k++} className={classes}>{text}</span> : <Fragment key={k++}>{text}</Fragment>),
      () => out.push("\n"),
    );
    return out;
  }, [code]);
  return (
    <pre className={cn("py-code overflow-x-auto rounded-2xl bg-ink px-4 py-3.5 text-[0.85rem] leading-6 text-glacier", className)}>
      <code>{nodes}</code>
    </pre>
  );
}


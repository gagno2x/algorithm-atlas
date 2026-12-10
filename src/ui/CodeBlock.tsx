import { useMemo, useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { pythonLanguage } from "@codemirror/lang-python";
import { classHighlighter, highlightTree } from "@lezer/highlight";

/** Static Python highlighting with the same parser the editor uses (no editor instance needed). */
function highlight(code: string): ReactNode[] {
  const tree = pythonLanguage.parser.parse(code);
  const out: ReactNode[] = [];
  let pos = 0;
  highlightTree(tree, classHighlighter, (from, to, classes) => {
    if (from > pos) out.push(code.slice(pos, from));
    out.push(
      <span key={from} className={classes}>
        {code.slice(from, to)}
      </span>,
    );
    pos = to;
  });
  if (pos < code.length) out.push(code.slice(pos));
  return out;
}

/** A glass code panel with syntax colours, line numbers and a copy button. */
export function CodeBlock({ code, label, copyLabel, copiedLabel, footer, plain }: { code: string; label: string; copyLabel: string; copiedLabel: string; footer?: ReactNode; /** Not Python: show without Python highlighting. */ plain?: boolean }) {
  const nodes = useMemo(() => (plain ? [code] : highlight(code)), [code, plain]);
  const lines = code.split("\n").length;
  const [copied, setCopied] = useState(false);
  return (
    <figure className="glass-stack code-block relative overflow-hidden">
      <figcaption className="flex items-center justify-between gap-3 border-b border-glacier/10 px-4 py-2.5">
        <span className="t-small text-mist">{label}</span>
        <button
          type="button"
          className="btn btn-icon size-9"
          aria-label={copied ? copiedLabel : copyLabel}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(code);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1600);
            } catch {
              /* clipboard blocked */
            }
          }}
        >
          {copied ? <Check size={16} /> : <Copy size={16} strokeWidth={1.75} />}
        </button>
      </figcaption>
      <div className="flex max-h-[460px] overflow-auto text-[0.82rem] leading-[1.7]">
        <pre aria-hidden className="code-font shrink-0 py-4 pr-3 pl-4 text-right text-mist/45 select-none">
          {Array.from({ length: lines }, (_, i) => i + 1).join("\n")}
        </pre>
        <pre className="code-font py-4 pr-5 text-glacier/90">
          <code>{nodes}</code>
        </pre>
      </div>
      {footer && <div className="border-t border-glacier/10 px-4 py-2.5">{footer}</div>}
    </figure>
  );
}

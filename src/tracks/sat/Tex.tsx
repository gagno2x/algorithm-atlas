import katex from "katex";
import "katex/dist/katex.min.css";
import { useMemo } from "react";
import type { Lang } from "../../i18n/strings";
import type { Choice } from "./types";
import { cn } from "../../ui/cn";
import { splitMath } from "./mathText";

const cache = new Map<string, string>();

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function math(src: string, display: boolean): string {
  const k = `${display ? "D" : "i"}${src}`;
  let html = cache.get(k);
  if (html === undefined) {
    html = katex.renderToString(src, { displayMode: display, throwOnError: false, output: "htmlAndMathml" });
    cache.set(k, html);
  }
  return html;
}

/** Mixed text with LaTeX. The input is the bank's own trusted constant data. */
export function Tex({ src, className }: { src: string; className?: string }) {
  const html = useMemo(
    () =>
      splitMath(src)
        .map((p) => (p.math ? math(p.text, p.math === "display") : escapeHtml(p.text)))
        .join(""),
    [src],
  );
  return <span className={cn("sat-tex", className)} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** A pure-LaTeX string (shared choices) rendered as inline maths. */
export function MathOnly({ src, className }: { src: string; className?: string }) {
  const html = useMemo(() => math(src, false), [src]);
  return <span className={cn("sat-tex", className)} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Renders a choice: shared LaTeX or localized text. */
export function ChoiceText({ choice, lang }: { choice: Choice; lang: Lang }) {
  return typeof choice === "string" ? <MathOnly src={choice} /> : <Tex src={choice[lang]} />;
}

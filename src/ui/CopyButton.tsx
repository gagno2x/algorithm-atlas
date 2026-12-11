import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { useI18n } from "../i18n/I18n";
import { Button } from "./Button";
import { cn } from "./cn";

const TXT = {
  en: { copy: "Copy", copied: "Copied", failed: "Could not copy" },
  ru: { copy: "Копировать", copied: "Скопировано", failed: "Не удалось скопировать" },
  ka: { copy: "კოპირება", copied: "დაკოპირდა", failed: "კოპირება ვერ მოხერხდა" },
};

/** Copies a revealed answer or solution. Shows a tick and "Copied" for a moment; screen readers hear it too. */
export function CopyButton({ text, className }: { text: string; className?: string }) {
  const { lang } = useI18n();
  const t = TXT[lang];
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    let ok: boolean;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      // Clipboard API blocked (old browser, insecure context): fall back to a hidden textarea.
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;opacity:0;pointer-events:none";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      ta.remove();
    }
    setState(ok ? "copied" : "failed");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 1800);
  };

  return (
    <Button variant="bead" onClick={copy} className={cn("copy-btn", className)} data-copied={state === "copied" || undefined}>
      {state === "copied" ? <Check size={15} strokeWidth={2.6} aria-hidden /> : <Copy size={15} strokeWidth={1.9} aria-hidden />}
      <span aria-live="polite">{state === "copied" ? t.copied : state === "failed" ? t.failed : t.copy}</span>
    </Button>
  );
}

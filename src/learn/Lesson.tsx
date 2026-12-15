import { lazy, Suspense } from "react";
import { AlertTriangle, Lightbulb } from "lucide-react";
import { useI18n } from "../i18n/I18n";
import { CodeBlock } from "../ui/CodeBlock";
import { Rich } from "./Rich";
import { SummaryBlock, TableBlock } from "./LessonParts";
import { UI } from "./ui";
import type { Block } from "./types";

// Visualizations pull in motion-heavy renderers; load them with the first lesson that needs one.
const Viz = lazy(() => import("./viz/registry"));

const CODE_LABEL: Record<string, string> = { python: "Python", js: "JavaScript", ts: "TypeScript", sql: "SQL", bash: "Shell", http: "HTTP", json: "JSON", html: "HTML", css: "CSS", text: "" };

/** Renders a lesson body. Blocks are plain data from content/*.ts. */
export function Lesson({ blocks }: { blocks: Block[] }) {
  const { lang } = useI18n();
  const u = UI[lang];
  return (
    <div className="lesson flex flex-col gap-6">
      {blocks.map((b, i) => {
        switch (b.kind) {
          case "p":
            return (
              <p key={i} className="t-body-l measure text-glacier/90">
                <Rich text={b.text[lang]} />
              </p>
            );
          case "h":
            return (
              <h2 key={i} id={`lesson-h-${i}`} className="t-h3 mt-4 scroll-mt-28 text-glacier">
                {b.text[lang]}
              </h2>
            );
          case "list": {
            const Tag = b.ordered ? "ol" : "ul";
            return (
              <Tag key={i} className={`t-body-l measure flex flex-col gap-2 pl-6 text-glacier/90 ${b.ordered ? "list-decimal" : "list-disc"} marker:text-[var(--accent)]`}>
                {b.items.map((it, j) => (
                  <li key={j} className="pl-1">
                    <Rich text={it[lang]} />
                  </li>
                ))}
              </Tag>
            );
          }
          case "code":
            return (
              <div key={i} className="flex flex-col gap-2">
                <CodeBlock code={b.code} label={CODE_LABEL[b.lang ?? "python"] ?? ""} copyLabel={u.copy} copiedLabel={u.copied} plain={(b.lang ?? "python") !== "python"} />
                {b.caption && <p className="t-small text-mist">{b.caption[lang]}</p>}
              </div>
            );
          case "note": {
            const warn = b.tone === "warn";
            return (
              <aside key={i} className={`measure flex gap-3 rounded-[16px] border px-4 py-3.5 ${warn ? "border-[#FFB23F]/30 bg-[#FFB23F]/[0.06]" : "border-[#5EE6C1]/25 bg-[#5EE6C1]/[0.05]"}`}>
                {warn ? <AlertTriangle size={18} className="mt-1 shrink-0 text-[#FFB23F]" /> : <Lightbulb size={18} className="mt-1 shrink-0 text-[#5EE6C1]" />}
                <p className="t-body text-glacier/90">
                  <Rich text={b.text[lang]} />
                </p>
              </aside>
            );
          }
          case "viz":
            return (
              <div key={i} className="flex flex-col gap-2">
                <Suspense fallback={<div className="viz glass-stack h-[420px] rounded-[26px]" aria-busy="true" />}>
                  <Viz b={b} />
                </Suspense>
                {b.caption && <p className="t-small text-mist">{b.caption[lang]}</p>}
              </div>
            );
          case "complexity":
            return (
              <div key={i} className="overflow-x-auto">
                <table className="w-full min-w-[420px] border-separate border-spacing-0 overflow-hidden rounded-[16px] border border-glacier/10 text-left">
                  <caption className="t-small mb-2 text-left text-mist">{u.complexity}</caption>
                  <thead>
                    <tr className="bg-glacier/[0.04]">
                      <th className="t-small px-4 py-2.5 font-semibold text-mist">{u.case}</th>
                      <th className="t-small px-4 py-2.5 font-semibold text-mist">{u.time}</th>
                      {b.rows.some((r) => r.space) && <th className="t-small px-4 py-2.5 font-semibold text-mist">{u.space}</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j} className="border-t border-glacier/10">
                        <td className="t-body border-t border-glacier/[0.08] px-4 py-2.5 text-glacier/90">{r.label[lang]}</td>
                        <td className="code-font border-t border-glacier/[0.08] px-4 py-2.5 text-[0.9rem] text-[#FFB23F]">{r.time}</td>
                        {b.rows.some((x) => x.space) && <td className="code-font border-t border-glacier/[0.08] px-4 py-2.5 text-[0.9rem] text-[#8fd3ff]">{r.space ?? "—"}</td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "compare":
            return (
              <div key={i} className="overflow-x-auto">
                <table className="w-full min-w-[520px] border-separate border-spacing-0 overflow-hidden rounded-[16px] border border-glacier/10 text-left">
                  <thead>
                    <tr className="bg-glacier/[0.04]">
                      {b.head.map((h, j) => (
                        <th key={j} className="t-small px-4 py-2.5 font-semibold text-mist">
                          {h[lang]}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j}>
                        {r.map((c, k) => (
                          <td key={k} className={`t-body border-t border-glacier/[0.08] px-4 py-2.5 ${k === 0 ? "font-semibold text-glacier" : "text-glacier/85"}`}>
                            <Rich text={c[lang]} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "table":
            return <TableBlock key={i} b={b} />;
          case "summary":
            return <SummaryBlock key={i} b={b} />;
        }
      })}
    </div>
  );
}

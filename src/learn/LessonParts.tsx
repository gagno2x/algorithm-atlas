import { BookMarked, Brain, CircleAlert, Search } from "lucide-react";
import { useI18n } from "../i18n/I18n";
import { Rich } from "./Rich";
import type { Block, L } from "./types";

const TXT = {
  en: { title: "Lesson summary", remember: "Understand and remember", terms: "Words to know", mistakes: "Common mistakes", lookup: "Fine to look up later" },
  ru: { title: "Итоги урока", remember: "Понять и запомнить", terms: "Термины", mistakes: "Частые ошибки", lookup: "Можно подсмотреть позже" },
  ka: { title: "გაკვეთილის შეჯამება", remember: "გაიგეთ და დაიმახსოვრეთ", terms: "ტერმინები", mistakes: "ხშირი შეცდომები", lookup: "შეგიძლიათ მოგვიანებით ჩაიხედოთ" },
};

/** A reference table: first column reads as the row label; string cells are notation and use the code font. */
export function TableBlock({ b }: { b: Extract<Block, { kind: "table" }> }) {
  const { lang } = useI18n();
  return (
    <div className="overflow-x-auto rounded-[18px] border border-glacier/10 bg-ink/30 shadow-[0_1px_0_rgb(238_243_255/0.06)_inset,0_18px_40px_-28px_rgb(0_0_0/0.8)]">
      <table className="w-full min-w-[540px] border-collapse text-left">
        {b.caption && <caption className="t-small px-4 pt-3 pb-1 text-left text-mist">{b.caption[lang]}</caption>}
        <thead>
          <tr className="bg-glacier/[0.05]">
            {b.head.map((h, j) => (
              <th key={j} scope="col" className="t-small px-4 py-2.5 font-semibold whitespace-nowrap text-mist">
                {h[lang]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {b.rows.map((r, j) => (
            <tr key={j} className="border-t border-glacier/[0.08] transition-colors hover:bg-glacier/[0.03]">
              {r.map((c, k) =>
                k === 0 ? (
                  <th key={k} scope="row" className="t-body px-4 py-2.5 align-top font-semibold text-glacier">
                    {typeof c === "string" ? <code className="code-font text-[0.88rem]">{c}</code> : <Rich text={c[lang]} />}
                  </th>
                ) : (
                  <td key={k} className="t-body px-4 py-2.5 align-top text-glacier/85">
                    {typeof c === "string" ? <code className="code-font text-[0.88rem] text-[#FFD27A]">{c}</code> : <Rich text={c[lang]} />}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Group({ icon, title, items, tone }: { icon: React.ReactNode; title: string; items: L[]; tone: string }) {
  const { lang } = useI18n();
  return (
    <div className="flex flex-col gap-2.5">
      <p className="t-small flex items-center gap-2 font-semibold" style={{ color: tone }}>
        {icon}
        {title}
      </p>
      <ul className="flex flex-col gap-2">
        {items.map((it, i) => (
          <li key={i} className="t-body flex gap-2.5 text-glacier/90">
            <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full" style={{ background: tone }} aria-hidden />
            <span>
              <Rich text={it[lang]} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The end-of-lesson summary card. */
export function SummaryBlock({ b }: { b: Extract<Block, { kind: "summary" }> }) {
  const { lang } = useI18n();
  const t = TXT[lang];
  return (
    <section aria-label={t.title} className="glass-stack relative flex flex-col gap-6 overflow-hidden rounded-[24px] p-6 sm:p-7">
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-70" />
      <h2 className="t-h3 flex items-center gap-2.5">
        <BookMarked size={20} className="text-[var(--accent)]" aria-hidden />
        {t.title}
      </h2>
      <Group icon={<Brain size={16} aria-hidden />} title={t.remember} items={b.remember} tone="var(--accent)" />
      {b.terms && b.terms.length > 0 && (
        <div className="flex flex-col gap-2.5">
          <p className="t-small font-semibold text-[#8fd3ff]">{t.terms}</p>
          <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-[max-content_1fr]">
            {b.terms.map(([term, def], i) => (
              <div key={i} className="contents">
                <dt className="t-body font-semibold text-glacier">{term[lang]}</dt>
                <dd className="t-body mb-1 text-glacier/80 sm:mb-0">
                  <Rich text={def[lang]} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      <div className="grid gap-6 md:grid-cols-2">
        {b.mistakes && b.mistakes.length > 0 && <Group icon={<CircleAlert size={16} aria-hidden />} title={t.mistakes} items={b.mistakes} tone="#FFB23F" />}
        {b.lookup && b.lookup.length > 0 && <Group icon={<Search size={16} aria-hidden />} title={t.lookup} items={b.lookup} tone="#A7B3D1" />}
      </div>
    </section>
  );
}

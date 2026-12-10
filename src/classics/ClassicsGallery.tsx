import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "../i18n/I18n";
import { href } from "../router";
import { CLASSICS, CLASSICS_UI } from "./content";
import { Glyph } from "./Glyph";

/** The famous-algorithms shelf at the end of the Algorithms page. */
export function ClassicsGallery() {
  const { lang } = useI18n();
  const u = CLASSICS_UI;
  return (
    <section id="classics" aria-labelledby="classics-h" className="relative mx-auto max-w-[1360px] px-[var(--page-x)] pt-28 pb-8 md:pt-40">
      <div className="flex max-w-[62ch] flex-col gap-4">
        <p className="t-small font-semibold tracking-[0.14em] text-mist uppercase">{u.kicker[lang]}</p>
        <h2 id="classics-h" className="t-h1">
          {u.title[lang]}
        </h2>
        <p className="t-body-l text-mist">{u.body[lang]}</p>
      </div>
      <ol className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {CLASSICS.map((c, i) => (
          <li key={c.id}>
            <a
              href={href("algorithms", c.id)}
              className="classic-card group glass-note relative flex h-full flex-col gap-4 rounded-[22px] p-6"
              style={{ "--accent": c.accent } as CSSProperties}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-[var(--accent)] transition-transform duration-[var(--base)] group-hover:-translate-y-0.5">
                  <Glyph id={c.id} />
                </span>
                <span className="t-data text-[0.8rem] text-mist">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="t-h3 text-glacier">{c.name[lang]}</h3>
                <p className="t-small text-[var(--accent)]">
                  {c.who[lang]} · {c.when[lang]}
                </p>
              </div>
              <p className="t-body text-mist">{c.tagline[lang]}</p>
              <span className="t-small mt-auto inline-flex items-center gap-1.5 text-glacier/90">
                {u.open[lang]}
                <ArrowUpRight size={15} aria-hidden className="transition-transform duration-[var(--base)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}

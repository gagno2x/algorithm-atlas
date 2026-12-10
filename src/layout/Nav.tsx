import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Trophy } from "lucide-react";
import { LANGS } from "../i18n/strings";
import { useI18n } from "../i18n/I18n";
import { SITE } from "../i18n/site";
import { SPRING } from "../motion/tokens";
import { CHAPTERS } from "../chapters/registry";
import { href, type Section } from "../router";
import { Tooltip } from "../ui/Tooltip";
import { cn } from "../ui/cn";

const SECTIONS: Exclude<Section, "home">[] = ["learn", "practice", "paths", "projects", "algorithms", "python", "sat"];
/** Sections that light up a nav item other than their own. */
const ALIAS: Partial<Record<Section, Section>> = { progress: "learn", explore: "learn" };

/** T1 Veil navigation: brand, the three tracks, language switch. On the algorithms page, a chapter progress line on mobile. */
export function Nav({ section, chapter }: { section: Section; chapter: number }) {
  const { t, lang, setLang } = useI18n();
  const s = SITE[lang];
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        scrolled || section !== "home" ? "glass-veil" : "bg-transparent",
      )}
    >
      <a href="#main" className="sr-only-focusable btn btn-bead absolute top-2 left-2 z-50">
        {t.skipIntro}
      </a>
      <nav aria-label={s.brand} className="mx-auto flex max-w-[1360px] flex-wrap items-center gap-x-3 md:flex-nowrap px-[var(--page-x)] max-md:pt-2.5 max-md:pb-1.5 md:h-[var(--nav-h)]">
        <a href={href("home")} className="flex shrink-0 items-center gap-3 rounded-xl" aria-label={s.nav.home}>
          <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width={32} height={32} className="rounded-[10px]" />
          <span className="text-[0.98rem] leading-tight font-bold max-xl:hidden">{s.brand}</span>
        </a>

        <ul className="no-scrollbar order-last -mx-1 flex w-full min-w-0 items-center gap-1 overflow-x-auto pt-1.5 md:order-none md:mx-auto md:w-auto md:pt-0">
          {SECTIONS.map((id) => {
            const on = (ALIAS[section] ?? section) === id;
            return (
              <li key={id}>
                <a
                  href={href(id)}
                  aria-current={on ? "page" : undefined}
                  className={cn(
                    "relative flex h-9 items-center rounded-full px-2.5 text-[0.84rem] font-semibold whitespace-nowrap transition-colors duration-150 xl:px-3.5 xl:text-[0.9rem]",
                    on ? "text-glacier" : "text-mist hover:text-glacier",
                  )}
                >
                  {on && (
                    <motion.span
                      layoutId="nav-lozenge"
                      transition={SPRING}
                      className="absolute inset-0 rounded-full border border-glacier/15 bg-glacier/10"
                    />
                  )}
                  <span className="relative">{s.nav[id]}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <a
          href={href("progress")}
          aria-label={s.nav.progress}
          aria-current={section === "progress" ? "page" : undefined}
          className={cn("btn btn-icon ml-auto size-10 shrink-0 md:ml-0", section === "progress" && "text-[#FFB23F]")}
        >
          <Trophy size={18} strokeWidth={1.9} />
        </a>
        <div role="group" aria-label="Language" className="glass-bench flex shrink-0 gap-0.5 p-1">
          {LANGS.map((l) => (
            <Tooltip key={l.id} content={l.name} side="bottom">
              <button
                type="button"
                onClick={() => setLang(l.id)}
                aria-pressed={lang === l.id}
                aria-label={l.name}
                lang={l.id}
                className={cn(
                  "relative h-8 min-w-9 rounded-full px-2 text-[0.82rem] font-semibold transition-colors duration-150 sm:min-w-11 sm:px-2.5",
                  lang === l.id ? "text-glacier" : "text-mist hover:text-glacier",
                )}
              >
                {lang === l.id && (
                  <motion.span
                    layoutId="lang-lozenge"
                    transition={SPRING}
                    className="absolute inset-0 rounded-full border border-glacier/20 bg-glacier/12"
                  />
                )}
                <span className="relative">{l.label}</span>
              </button>
            </Tooltip>
          ))}
        </div>
      </nav>
      {section === "algorithms" && (
        <div className="flex h-[3px] gap-1 px-[var(--page-x)] lg:hidden" aria-hidden>
          {CHAPTERS.map((c, i) => (
            <span
              key={c.id}
              className="h-full flex-1 rounded-full transition-opacity duration-300"
              style={{ background: c.accent, opacity: i <= chapter ? 0.9 : 0.15 }}
            />
          ))}
        </div>
      )}
    </header>
  );
}

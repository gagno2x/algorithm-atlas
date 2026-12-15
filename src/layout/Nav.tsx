import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Menu, Trophy, X } from "lucide-react";
import { LANGS } from "../i18n/strings";
import { useI18n } from "../i18n/I18n";
import { SITE } from "../i18n/site";
import { SPRING } from "../motion/tokens";
import { CHAPTERS } from "../chapters/registry";
import { href, type Section } from "../router";
import { Tooltip } from "../ui/Tooltip";
import { cn } from "../ui/cn";

type NavId = Exclude<Section, "home">;
/** Two groups: where you learn, and the tools you practise with. Progress sits apart, as the trophy. */
const GROUPS: { id: "learn" | "tools"; items: NavId[] }[] = [
  { id: "learn", items: ["learn", "practice", "paths", "projects"] },
  { id: "tools", items: ["algorithms", "python", "sat"] },
];
/** Sections that light up a nav item other than their own. */
const ALIAS: Partial<Record<Section, Section>> = { explore: "learn" };

/** T1 Veil navigation: brand, the three tracks, language switch. On the algorithms page, a chapter progress line on mobile. */
export function Nav({ section, chapter }: { section: Section; chapter: number }) {
  const { t, lang, setLang } = useI18n();
  const s = SITE[lang];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const sheet = useRef<HTMLDivElement>(null);
  // The menu closes on navigation, on Escape and on a click outside it.
  useEffect(() => setOpen(false), [section]);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const down = (e: PointerEvent) => {
      const el = e.target as Element;
      if (!sheet.current?.contains(el) && !el.closest(".nav-menu-btn")) setOpen(false);
    };
    window.addEventListener("keydown", key);
    window.addEventListener("pointerdown", down);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("pointerdown", down);
    };
  }, [open]);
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
      <nav aria-label={s.brand} className="relative mx-auto flex h-[var(--nav-h)] max-w-[1360px] items-center gap-x-3 px-[var(--page-x)]">
        <a href={href("home")} className="flex shrink-0 items-center gap-3 rounded-xl" aria-label={s.nav.home}>
          <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width={32} height={32} className="rounded-[10px]" />
          <span className="text-[0.98rem] leading-tight font-bold max-xl:hidden">{s.brand}</span>
        </a>

        <div className="nav-groups mx-auto">
          {GROUPS.map((g, gi) => (
            <div key={g.id} className="flex items-center">
              {gi > 0 && <span className="nav-sep" aria-hidden />}
              <ul aria-label={s.groups[g.id]} className="flex items-center gap-1">
                {g.items.map((id) => {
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
            </div>
          ))}
        </div>

        <a
          href={href("progress")}
          aria-label={s.nav.progress}
          aria-current={section === "progress" ? "page" : undefined}
          className={cn("btn btn-icon ml-auto size-10 shrink-0 lg:ml-0", section === "progress" && "text-[var(--warn)]")}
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
        <button
          type="button"
          className="nav-menu-btn btn btn-icon size-10 shrink-0"
          aria-expanded={open}
          aria-controls="nav-sheet"
          aria-label={s.menu}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
        {open && (
          <div ref={sheet} id="nav-sheet" className="nav-sheet lg:hidden">
            {GROUPS.map((g) => (
              <section key={g.id} aria-label={s.groups[g.id]}>
                <h2>{s.groups[g.id]}</h2>
                <ul>
                  {g.items.map((id) => (
                    <li key={id}>
                      <a href={href(id)} aria-current={(ALIAS[section] ?? section) === id ? "page" : undefined}>
                        {s.nav[id]}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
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

import { MotionConfig } from "motion/react";
import { useEffect, type CSSProperties } from "react";
import { useI18n } from "../../i18n/I18n";
import { Dashboard } from "./Dashboard";
import { Practice } from "./Practice";
import { SingleView } from "./SingleView";
import { SAT_TEXT } from "./text";
import "./sat.css";

/** Track accent: warm gold, about 11:1 on Ink. */
const ACCENT = "#F2C14E";

/**
 * SAT Math track.
 * `#/sat` dashboard, `#/sat/practice` a practice round, `#/sat/<id>` one question in review mode.
 */
export default function Page({ item }: { item?: string }) {
  const { lang } = useI18n();
  const T = SAT_TEXT[lang];

  useEffect(() => {
    if (typeof window.scrollTo === "function") {
      try {
        window.scrollTo({ top: 0 });
      } catch {
        /* jsdom */
      }
    }
  }, [item]);

  return (
    <div
      className="sat-root mx-auto w-full max-w-[1240px] px-[var(--page-x)] pt-[112px] pb-24"
      style={{ "--accent": ACCENT } as CSSProperties}
    >
      <MotionConfig reducedMotion="user">
        {item === undefined ? (
          <Dashboard lang={lang} T={T} />
        ) : item === "practice" ? (
          <Practice lang={lang} T={T} />
        ) : (
          <SingleView key={item} id={item} lang={lang} T={T} />
        )}
      </MotionConfig>
    </div>
  );
}

import { useMemo } from "react";
import { motion } from "motion/react";
import { Users } from "lucide-react";
import { fmt } from "../../i18n/I18n";
import { CARGO_NAMES, type Lang } from "../../i18n/strings";
import { DUR, EASE } from "../../motion/tokens";
import { cn } from "../../ui/cn";
import { item, layoutLabels, type CrateView, type View } from "./model";

/** Rough text width at 11px, enough for the label dodge (Georgian glyphs run wider). */
const CHAR = { en: 6.2, ru: 6.5, ka: 7.1 } as const;

/**
 * One small label per crate (name and people helped), placed as an HTML overlay with the same projection
 * as the scene, so it works identically over WebGL and SVG. Leader lines tie each label to its crate.
 */
export function CrateLabels({
  crates,
  view,
  lang,
  compact,
  reduced,
}: {
  crates: CrateView[];
  view: View;
  lang: Lang;
  compact: boolean;
  reduced: boolean;
}) {
  const names = CARGO_NAMES[lang];
  const labels = useMemo(() => {
    const width = (id: string) => {
      const v = fmt(lang, item(id).value);
      return Math.ceil((compact ? 0 : names[id].length * CHAR[lang] + 6) + v.length * 6.7 + 14 + 16);
    };
    return layoutLabels(crates, view, width);
  }, [crates, view, lang, compact, names]);
  const byId = new Map(crates.map((c) => [c.id, c]));
  const t = { duration: reduced ? 0 : DUR.slow, ease: EASE.out };

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <svg width={view.w} height={view.h} className="absolute inset-0 overflow-visible">
        {labels.map((l) => (
          <motion.line
            key={l.id}
            initial={false}
            animate={{ x1: l.ax, y1: l.ay, x2: l.lx, y2: l.ly }}
            transition={t}
            stroke="#EEF3FF"
            strokeOpacity={0.22}
            strokeWidth={1}
          />
        ))}
        {labels.map((l) => (
          <motion.circle key={l.id} initial={false} animate={{ cx: l.ax, cy: l.ay }} transition={t} r={1.8} fill="#EEF3FF" fillOpacity={0.55} />
        ))}
      </svg>
      {labels.map((l) => {
        const c = byId.get(l.id)!;
        return (
          <motion.div
            key={l.id}
            initial={false}
            animate={{ x: l.x, y: l.y }}
            transition={t}
            style={{ width: l.w }}
            className={cn(
              "absolute top-0 left-0 flex h-[18px] items-center justify-center gap-1.5 rounded-md border px-2 text-[11px] leading-none whitespace-nowrap",
              "bg-ink/85 transition-colors duration-[var(--base)]",
              c.focus ? "border-[var(--accent)]" : c.dashed ? "border-glacier/50 border-dashed" : "border-glacier/12",
            )}
          >
            {!compact && <span className={c.slot.where === "hold" ? "text-glacier" : "text-mist"}>{names[l.id]}</span>}
            <span
              className={cn(
                "t-data inline-flex items-center gap-1",
                c.tone === "over" ? "text-pom" : c.tone === "loaded" ? "text-[var(--accent)]" : "text-glacier/80",
              )}
            >
              <Users size={10} strokeWidth={2} aria-hidden />
              {fmt(lang, item(l.id).value)}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}

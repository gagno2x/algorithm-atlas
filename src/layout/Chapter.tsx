import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties } from "react";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useI18n } from "../i18n/I18n";
import { useInView, useNearViewport } from "../motion/hooks";
import { DUR, EASE } from "../motion/tokens";
import { chapterDomId, type ChapterDef } from "../chapters/registry";
import { RevealHeading, RevealNote } from "./Reveal";
import { cn } from "../ui/cn";
import { SITE } from "../i18n/site";
import { CodeDisclosure } from "../ui/CodeDisclosure";

const ChapterCode = lazy(() => import("../chapters/ChapterCode"));

gsap.registerPlugin(ScrollTrigger);

/**
 * One chapter: story column on the left, sticky glass lab on the right (DESIGN.md §7).
 * Story blocks are discrete ScrollTrigger steps that set `storyStep` for the lab. Algorithm state is never scrubbed.
 */
export function Chapter({ def, index, total }: { def: ChapterDef; index: number; total: number }) {
  const { t, lang } = useI18n();
  const c = t.ch[def.id];
  const site = SITE[lang];
  const [codeOpen, setCodeOpen] = useState(false);
  const [storyStep, setStoryStep] = useState(0);
  const storyRef = useRef<HTMLDivElement>(null);
  const [labRef, near] = useNearViewport<HTMLDivElement>("800px");
  const [sectionRef, active] = useInView<HTMLElement>(0.05);
  const Lab = def.Lab;

  useEffect(() => {
    const root = storyRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      root.querySelectorAll<HTMLElement>("[data-step]").forEach((el) => {
        const n = Number(el.dataset.step);
        ScrollTrigger.create({
          trigger: el,
          start: "top 62%",
          end: "bottom 62%",
          onEnter: () => setStoryStep(n),
          onEnterBack: () => setStoryStep(n),
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id={chapterDomId(def.id)}
      ref={sectionRef}
      aria-labelledby={`${def.id}-title`}
      className="relative mx-auto max-w-[1360px] px-[var(--page-x)] py-24 md:py-36"
      style={{ "--accent": def.accent } as CSSProperties}
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
        {/* Story column */}
        <div ref={storyRef} className="flex flex-col gap-10 lg:col-span-5 lg:pr-8">
          <header data-step={0} className="flex flex-col gap-5">
            <span className="t-small flex items-center gap-3 text-mist">
              <span className="inline-block size-2.5 rounded-full bg-[var(--accent)] shadow-[0_0_14px_var(--accent)]" />
              {t.chapterOf(index + 1, total)}
            </span>
            <RevealHeading as="h2" className="t-h1">
              <span id={`${def.id}-title`}>{c.title}</span>
            </RevealHeading>
            <p className="t-body-l measure text-glacier">{c.problem}</p>
            {c.story.map((p) => (
              <p key={p} className="measure text-mist">
                {p}
              </p>
            ))}
          </header>

          <RevealNote className="glass-note glass-sheen flex items-baseline gap-4 self-start px-5 py-4">
            <span className="font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--accent)] tabular-nums">
              {c.fact.value}
            </span>
            <span className="t-small max-w-[22ch] text-glacier">{c.fact.label}</span>
          </RevealNote>

          <div className="flex flex-col gap-5">
            <h3 className="t-h3">{t.howTitle}</h3>
            <p className="t-small text-[var(--accent)]">{c.algorithm}</p>
            <ol className="flex flex-col gap-1">
              {c.how.map((h, i) => (
                <li
                  key={h}
                  data-step={i + 1}
                  className={cn(
                    "relative flex gap-4 rounded-2xl py-4 pr-3 pl-1 transition-colors duration-300 lg:min-h-[22vh]",
                    storyStep === i + 1 ? "text-glacier" : "text-mist",
                  )}
                >
                  <span
                    className={cn(
                      "t-data grid size-8 shrink-0 place-items-center rounded-full border text-sm transition-all duration-300",
                      storyStep === i + 1
                        ? "border-[var(--accent)] bg-[var(--accent)] text-ink"
                        : "border-glacier/20 text-mist",
                    )}
                  >
                    {i + 1}
                  </span>
                  <span className="measure pt-0.5">{h}</span>
                </li>
              ))}
            </ol>
          </div>

          <div data-step={4} className="flex flex-col gap-6">
            <p className="t-body-l measure font-semibold text-glacier">{c.try}</p>
            <RevealNote className="glass-note glass-sheen px-5 py-4">
              <p className="t-small measure text-mist">{c.realWorld}</p>
            </RevealNote>
            <CodeDisclosure
              open={codeOpen}
              onToggle={() => setCodeOpen((o) => !o)}
              showLabel={site.showCode}
              hideLabel={site.hideCode}
            >
              <Suspense fallback={<div className="glass-stack h-40 animate-pulse" />}>
                <ChapterCode id={def.id} label={`${site.pythonCode}: ${c.algorithm}`} copyLabel={site.copy} copiedLabel={site.copied} />
              </Suspense>
            </CodeDisclosure>
          </div>
        </div>

        {/* Lab */}
        <div className="lg:col-span-7">
          <motion.div
            ref={labRef}
            className="lab-top relative overflow-hidden lg:sticky lg:top-[calc(var(--nav-h)+24px)] lg:h-[calc(100svh-var(--nav-h)-48px)] lg:min-h-[560px]"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0 round 28px)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0 0 0% 0 round 28px)" }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: DUR.cinematic, ease: EASE.out }}
          >
            {near ? (
              <Suspense fallback={<LabSkeleton />}>
                <Lab storyStep={storyStep} active={active} />
              </Suspense>
            ) : (
              <LabSkeleton />
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function LabSkeleton() {
  return (
    <div className="grid h-full min-h-[420px] place-items-center">
      <span className="size-10 animate-spin rounded-full border-2 border-glacier/15 border-t-[var(--accent)]" />
    </div>
  );
}

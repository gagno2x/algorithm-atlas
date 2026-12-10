import { lazy, Suspense, useEffect, useState } from "react";
import { useI18n } from "../i18n/I18n";
import { SITE } from "../i18n/site";
import { CHAPTERS, chapterDomId } from "../chapters/registry";
import { Chapter } from "../layout/Chapter";
import { ProgressChain } from "../layout/ProgressChain";
import { RevealHeading } from "../layout/Reveal";
import { jumpToId } from "../motion/SmoothScroll";
import type { ChapterId } from "../i18n/strings";
import { ClassicsGallery } from "../classics/ClassicsGallery";
import { CLASSICS_UI, classicById } from "../classics/content";

const ClassicPage = lazy(() => import("../classics/ClassicPage"));

/** Tracks which chapter is around the middle of the screen. */
function useCurrentChapter() {
  const [current, setCurrent] = useState(-1);
  const [visited, setVisited] = useState<Set<number>>(new Set());
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const i = CHAPTERS.findIndex((c) => chapterDomId(c.id) === e.target.id);
          if (i < 0) {
            setCurrent(-1);
            continue;
          }
          setCurrent(i);
          setVisited((v) => (v.has(i) ? v : new Set(v).add(i)));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    CHAPTERS.forEach((c) => {
      const el = document.getElementById(chapterDomId(c.id));
      if (el) io.observe(el);
    });
    const intro = document.getElementById("algorithms-intro");
    if (intro) io.observe(intro);
    return () => io.disconnect();
  }, []);
  return { current, visited };
}

export function AlgorithmsPage({ item, onChapter }: { item?: string; onChapter?: (i: number) => void }) {
  const { lang } = useI18n();
  const s = SITE[lang];
  const { current, visited } = useCurrentChapter();

  useEffect(() => onChapter?.(current), [current, onChapter]);

  // Deep link: #/algorithms/<chapter> lands on the chapter and stays anchored to it while the labs
  // above it load and change height, until the reader scrolls themselves (or 3 s pass).
  useEffect(() => {
    if (!item || !(item === "classics" || CHAPTERS.some((c) => c.id === item))) return;
    const id = item === "classics" ? "classics" : chapterDomId(item as ChapterId);
    const main = document.getElementById("main");
    let done = false;
    const stop = () => {
      done = true;
      ro?.disconnect();
      window.clearTimeout(t);
      for (const ev of ["wheel", "touchstart", "keydown", "pointerdown"]) window.removeEventListener(ev, stop);
    };
    const anchor = () => !done && jumpToId(id);
    const ro = main ? new ResizeObserver(anchor) : null;
    if (main) ro!.observe(main);
    requestAnimationFrame(anchor);
    const t = window.setTimeout(stop, 3000);
    for (const ev of ["wheel", "touchstart", "keydown", "pointerdown"]) window.addEventListener(ev, stop, { passive: true });
    return stop;
  }, [item]);

  const classic = item ? classicById(item) : undefined;
  if (classic)
    return (
      <Suspense fallback={<div className="min-h-screen" />}>
        <ClassicPage c={classic} />
      </Suspense>
    );

  return (
    <>
      <ProgressChain current={current} visited={visited} />
      <header id="algorithms-intro" className="relative mx-auto max-w-[1360px] px-[var(--page-x)] pt-36 pb-4 md:pt-44">
        <div className="flex max-w-[62ch] flex-col gap-5">
          <RevealHeading as="h1" className="t-display">
            {s.algorithmsIntro.title}
          </RevealHeading>
          <p className="t-body-l text-mist">{s.algorithmsIntro.body}</p>
          <a href="#/algorithms/classics" className="t-small w-fit text-glacier/90 underline decoration-mist/50 underline-offset-[6px] hover:decoration-pom">
            {CLASSICS_UI.jump[lang]}
          </a>
        </div>
      </header>
      {CHAPTERS.map((c, i) => (
        <Chapter key={c.id} def={c} index={i} total={CHAPTERS.length} />
      ))}
      <ClassicsGallery />
    </>
  );
}

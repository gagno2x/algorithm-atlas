import { lazy, Suspense, useEffect, useState } from "react";
import { I18nProvider, useI18n } from "./i18n/I18n";
import { SITE } from "./i18n/site";
import { PointerFx } from "./motion/PointerFx";
import { SmoothScroll } from "./motion/SmoothScroll";
import { TooltipProvider } from "./ui/Tooltip";
import { Nav } from "./layout/Nav";
import { Outro } from "./layout/Outro";
import { PageBoundary, PageLoading } from "./layout/PageState";
import { Home } from "./pages/Home";
import { useRoute } from "./router";
import { setPageContext } from "./learn/tutor/bus";
import { TutorPanel } from "./learn/tutor/TutorPanel";

const AlgorithmsPage = lazy(() => import("./pages/AlgorithmsPage").then((m) => ({ default: m.AlgorithmsPage })));
const PythonPage = lazy(() => import("./tracks/python/Page"));
const SatPage = lazy(() => import("./tracks/sat/Page"));
const LearnApp = lazy(() => import("./learn/LearnApp"));
const LEARN = ["learn", "practice", "paths", "projects", "progress", "explore"] as const;
type LearnSection = (typeof LEARN)[number];
const isLearn = (s: string): s is LearnSection => (LEARN as readonly string[]).includes(s);

function Page() {
  const route = useRoute();
  const { lang } = useI18n();
  const [chapter, setChapter] = useState(-1);

  // New section or problem: start at the top (chapter deep links scroll themselves).
  useEffect(() => {
    if (route.section !== "algorithms" || !route.item) window.scrollTo(0, 0);
  }, [route.section, route.item]);

  useEffect(() => {
    const s = SITE[lang];
    const name = route.section === "home" ? "" : s.nav[route.section];
    document.title = name ? `${name} · ${s.brand}` : s.brand;
    // Learn pages describe themselves to the tutor; elsewhere the section name is the context.
    if (!isLearn(route.section)) setPageContext({ topic: name || s.brand });
  }, [route.section, lang]);

  // Background intensity: livelier on the home page, calm on catalogs, almost none in editors and lessons.
  const tone =
    route.section === "home" ? "home" : route.item && ["learn", "python", "sat", "algorithms"].includes(route.section) ? "quiet" : "catalog";

  return (
    <>
      <div className="atlas-field" data-tone={tone} aria-hidden />
      <SmoothScroll />
      <PointerFx />
      <Nav section={route.section} chapter={chapter} />
      <main id="main">
        {route.section === "home" && <Home />}
        <PageBoundary resetKey={route.section}>
        <Suspense fallback={<PageLoading />}>
          {route.section === "algorithms" && <AlgorithmsPage item={route.item} onChapter={setChapter} />}
          {route.section === "python" && <PythonPage item={route.item} />}
          {route.section === "sat" && <SatPage item={route.item} />}
          {isLearn(route.section) && <LearnApp section={route.section} item={route.item} />}
        </Suspense>
        </PageBoundary>
      </main>
      <Outro />
      <TutorPanel />
    </>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <TooltipProvider>
        <Page />
      </TooltipProvider>
    </I18nProvider>
  );
}

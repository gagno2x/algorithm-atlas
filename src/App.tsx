import { lazy, Suspense, useEffect, useState } from "react";
import { I18nProvider, useI18n } from "./i18n/I18n";
import { SITE } from "./i18n/site";
import { SmoothScroll } from "./motion/SmoothScroll";
import { TooltipProvider } from "./ui/Tooltip";
import { Nav } from "./layout/Nav";
import { Outro } from "./layout/Outro";
import { Home } from "./pages/Home";
import { useRoute } from "./router";

const AlgorithmsPage = lazy(() => import("./pages/AlgorithmsPage").then((m) => ({ default: m.AlgorithmsPage })));
const PythonPage = lazy(() => import("./tracks/python/Page"));
const SatPage = lazy(() => import("./tracks/sat/Page"));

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
  }, [route.section, lang]);

  return (
    <>
      <SmoothScroll />
      <Nav section={route.section} chapter={chapter} />
      <main id="main">
        {route.section === "home" && <Home />}
        <Suspense fallback={<div className="min-h-[100svh]" />}>
          {route.section === "algorithms" && <AlgorithmsPage item={route.item} onChapter={setChapter} />}
          {route.section === "python" && <PythonPage item={route.item} />}
          {route.section === "sat" && <SatPage item={route.item} />}
        </Suspense>
      </main>
      <Outro />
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

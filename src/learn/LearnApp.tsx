import { useEffect, type CSSProperties } from "react";
import { useI18n } from "../i18n/I18n";
import { href, type Section } from "../router";
import { PATH_BY_ID, PROJECT_BY_ID, TOPIC_BY_ID } from "./content";
import { ExplorePage } from "./pages/ExplorePage";
import { Hub } from "./pages/Hub";
import { PracticePage } from "./pages/PracticePage";
import { PathsList, PathView, ProjectsList, ProjectView } from "./pages/PathsProjects";
import { ProgressPage } from "./pages/ProgressPage";
import { TopicPage } from "./pages/TopicPage";
import { setPageContext } from "./tutor/bus";
import { UI } from "./ui";

type LearnSection = Extract<Section, "learn" | "practice" | "paths" | "projects" | "progress" | "explore">;

/** Everything under #/learn, #/paths, #/projects, #/progress and #/explore. Loaded lazily with its content. */
export default function LearnApp({ section, item }: { section: LearnSection; item?: string }) {
  const { lang } = useI18n();
  const u = UI[lang];
  useEffect(() => {
    if (section === "learn" && !item) setPageContext({ topic: u.hubTitle });
  }, [section, item, u]);

  let page: React.ReactNode = null;
  let missing = false;
  if (section === "learn") {
    if (!item) page = <Hub />;
    else if (TOPIC_BY_ID[item]) page = <TopicPage key={item} topic={TOPIC_BY_ID[item]} />;
    else missing = true;
  } else if (section === "paths") {
    if (!item) page = <PathsList />;
    else if (PATH_BY_ID[item]) page = <PathView path={PATH_BY_ID[item]} />;
    else missing = true;
  } else if (section === "projects") {
    if (!item) page = <ProjectsList />;
    else if (PROJECT_BY_ID[item]) page = <ProjectView project={PROJECT_BY_ID[item]} />;
    else missing = true;
  } else if (section === "progress") page = <ProgressPage />;
  else if (section === "explore") page = <ExplorePage />;
  else if (section === "practice") page = <PracticePage item={item} />;

  if (missing)
    page = (
      <div className="mx-auto flex max-w-[1040px] flex-col items-start gap-4 px-[var(--page-x)] pt-[140px] pb-28">
        <p className="t-body-l text-mist">{u.noResults}</p>
        <a className="btn btn-ghost" href={href(section)}>
          {u.backToAtlas}
        </a>
      </div>
    );
  return <div style={{ "--accent": "#6A5CFF" } as CSSProperties}>{page}</div>;
}

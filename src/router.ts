import { useEffect, useState } from "react";

/**
 * Tiny hash router (works on any static host, including GitHub Pages).
 * Routes: #/  #/algorithms[/<chapter>]  #/python[/<problem>]  #/sat[/<problem>]
 *         #/learn[/<topic>]  #/paths[/<path>]  #/projects[/<project>]  #/progress  #/explore  #/practice[/path:<id>|topic:<id>]
 */
export type Section = "home" | "algorithms" | "python" | "sat" | "learn" | "paths" | "projects" | "progress" | "explore" | "practice";
const SECTIONS: Section[] = ["algorithms", "python", "sat", "learn", "paths", "projects", "progress", "explore", "practice"];
export interface Route {
  section: Section;
  /** chapter id, problem id, or undefined */
  item?: string;
}

export function parseHash(hash: string): Route {
  const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const [s, item] = parts;
  if (SECTIONS.includes(s as Section)) return { section: s as Section, item: item ? decodeURIComponent(item) : undefined };
  return { section: "home" };
}

export function href(section: Section, item?: string): string {
  if (section === "home") return "#/";
  return item ? `#/${section}/${encodeURIComponent(item)}` : `#/${section}`;
}

export function navigate(section: Section, item?: string) {
  const h = href(section, item);
  if (window.location.hash !== h) window.location.hash = h;
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(typeof window === "undefined" ? "" : window.location.hash));
  useEffect(() => {
    const on = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}

/**
 * Open the Learn hub scrolled to an element (an area, today's challenge). The hash router has no
 * anchors, so the target waits in sessionStorage until the hub has rendered and takes it.
 */
const AREA_KEY = "atlas-area-jump";
export function openLearnAt(elementId: string) {
  try {
    sessionStorage.setItem(AREA_KEY, elementId);
  } catch {
    /* storage blocked: the hub simply opens at the top */
  }
  navigate("learn");
}
export function peekLearnArea(): string | null {
  try {
    return sessionStorage.getItem(AREA_KEY);
  } catch {
    return null;
  }
}
export function clearLearnArea() {
  try {
    sessionStorage.removeItem(AREA_KEY);
  } catch {
    /* ignore */
  }
}

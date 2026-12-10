import { useEffect, useState } from "react";

/**
 * Tiny hash router (works on any static host, including GitHub Pages).
 * Routes: #/  #/algorithms  #/algorithms/<chapter>  #/python  #/python/<problem>  #/sat  #/sat/<problem>
 */
export type Section = "home" | "algorithms" | "python" | "sat";
export interface Route {
  section: Section;
  /** chapter id, problem id, or undefined */
  item?: string;
}

export function parseHash(hash: string): Route {
  const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const [s, item] = parts;
  if (s === "algorithms" || s === "python" || s === "sat") return { section: s, item: item ? decodeURIComponent(item) : undefined };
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

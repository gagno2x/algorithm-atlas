import { lazy, type ComponentType, type LazyExoticComponent } from "react";
import { navigate } from "../router";
import type { ChapterId } from "../i18n/strings";

/** Props every chapter lab receives. */
export interface LabProps {
  /** Which story block the reader is on (0 intro, 1..3 "how it works" steps, 4 try it). Labs may react to it. */
  storyStep: number;
  /** True while the chapter is on screen. Labs should pause timers and render loops when false. */
  active: boolean;
}

export interface ChapterDef {
  id: ChapterId;
  accent: string;
  Lab: LazyExoticComponent<ComponentType<LabProps>>;
}

export const CHAPTERS: ChapterDef[] = [
  { id: "kidney", accent: "#FF8FB1", Lab: lazy(() => import("./kidney/Lab")) },
  { id: "ambulance", accent: "#FFB23F", Lab: lazy(() => import("./ambulance/Lab")) },
  { id: "cargo", accent: "#4F9DFF", Lab: lazy(() => import("./cargo/Lab")) },
  { id: "vaccine", accent: "#48E5D9", Lab: lazy(() => import("./vaccine/Lab")) },
  { id: "quake", accent: "#FF7A45", Lab: lazy(() => import("./quake/Lab")) },
  { id: "school", accent: "#C3A6FF", Lab: lazy(() => import("./school/Lab")) },
];

export const chapterDomId = (id: ChapterId) => `ch-${id}`;

/** Opens a chapter of the Algorithms track from anywhere (the algorithms page scrolls to it). */
export function openChapter(id: ChapterId) {
  navigate("algorithms", id);
}

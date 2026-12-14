import type { Lang } from "../i18n/strings";

/** Words inside the knowledge graph. */
export interface GraphText {
  tab: string;
  search: string;
  clear: string;
  filter: string;
  fields: string;
  zoomIn: string;
  zoomOut: string;
  reset: string;
  notes: string;
  links: string;
  done: string;
  min: string;
  tasks: string;
  hint: string;
  clickToOpen: string;
  tapAgain: string;
}

interface HeroText {
  sceneLabel: string;
  tracksLabel: string;
  branchesLabel: string;
  pathsCta: string;
  graph: GraphText;
}

/** Hero-only UI words. */
export const HERO_TEXT: Record<Lang, HeroText> = {
  en: {
    sceneLabel: "Knowledge graph: every lesson on the site is a point, every prerequisite a line between two of them, gathered around the fields of computer science.",
    tracksLabel: "Tracks",
    branchesLabel: "Fields of study",
    pathsCta: "Explore learning paths",
    graph: {
      tab: "Knowledge graph",
      search: "Search lessons",
      clear: "Clear search",
      filter: "Show or hide a field",
      fields: "Fields",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      reset: "Fit the whole graph",
      notes: "lessons",
      links: "links",
      done: "done",
      min: "min",
      tasks: "tasks",
      hint: "drag · Ctrl + scroll to zoom",
      clickToOpen: "Click to open",
      tapAgain: "Tap again to open",
    },
  },
  ru: {
    sceneLabel: "Граф знаний: каждый урок сайта — точка, каждая зависимость между уроками — линия; всё собрано вокруг областей информатики.",
    tracksLabel: "Разделы",
    branchesLabel: "Области знаний",
    pathsCta: "Учебные пути",
    graph: {
      tab: "Граф знаний",
      search: "Поиск уроков",
      clear: "Очистить поиск",
      filter: "Показать или скрыть область",
      fields: "Области",
      zoomIn: "Приблизить",
      zoomOut: "Отдалить",
      reset: "Показать весь граф",
      notes: "уроков",
      links: "связей",
      done: "пройдено",
      min: "мин",
      tasks: "задач",
      hint: "перетаскивайте · Ctrl + колесо — масштаб",
      clickToOpen: "Нажмите, чтобы открыть",
      tapAgain: "Нажмите ещё раз, чтобы открыть",
    },
  },
  ka: {
    sceneLabel: "ცოდნის გრაფი: საიტის ყოველი გაკვეთილი წერტილია, ყოველი წინაპირობა — ხაზი მათ შორის, შეკრებილი კომპიუტერული მეცნიერების სფეროების ირგვლივ.",
    tracksLabel: "განყოფილებები",
    branchesLabel: "სასწავლო სფეროები",
    pathsCta: "სასწავლო გზები",
    graph: {
      tab: "ცოდნის გრაფი",
      search: "გაკვეთილების ძებნა",
      clear: "ძებნის გასუფთავება",
      filter: "სფეროს ჩვენება ან დამალვა",
      fields: "სფეროები",
      zoomIn: "გადიდება",
      zoomOut: "დაპატარავება",
      reset: "მთელი გრაფის ჩვენება",
      notes: "გაკვეთილი",
      links: "კავშირი",
      done: "დასრულებული",
      min: "წთ",
      tasks: "ამოცანა",
      hint: "გადაათრიეთ · Ctrl + ბორბალი — მასშტაბი",
      clickToOpen: "დააჭირეთ გასახსნელად",
      tapAgain: "გასახსნელად კიდევ ერთხელ შეეხეთ",
    },
  },
};

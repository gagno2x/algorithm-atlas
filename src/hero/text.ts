import type { Lang } from "../i18n/strings";
import type { Level } from "../learn/types";

/** Words inside the knowledge graph. */
export interface GraphText {
  tab: string;
  search: string;
  clear: string;
  noResults: string;
  filter: string;
  fields: string;
  all: string;
  zoomIn: string;
  zoomOut: string;
  fit: string;
  focus: string;
  labels: string;
  particles: string;
  intensity: string;
  mode3d: string;
  mode2d: string;
  fullscreen: string;
  close: string;
  notes: string;
  links: string;
  done: string;
  min: string;
  tasks: string;
  incoming: string;
  outgoing: string;
  total: string;
  progress: string;
  related: string;
  showMore: string;
  open: string;
  path: string;
  pathPick: string;
  pathSteps: (n: number) => string;
  pathNone: string;
  hint3d: string;
  hint2d: string;
  clickToSelect: string;
  levels: Record<Level, string>;
}

interface HeroText {
  sceneLabel: string;
  tracksLabel: string;
  branchesLabel: string;
  pathsCta: string;
  startCta: string;
  continueCta: string;
  mapCta: string;
  stats: { topics: string; exercises: string; projects: string; python: string; sat: string };
  graph: GraphText;
}

/** Hero-only UI words. */
export const HERO_TEXT: Record<Lang, HeroText> = {
  en: {
    sceneLabel: "Knowledge graph: every lesson on the site is a point, every prerequisite a line between two of them, gathered around the fields of computer science.",
    tracksLabel: "Tracks",
    branchesLabel: "Fields of study",
    pathsCta: "Learning paths",
    startCta: "Start with the basics",
    continueCta: "Continue",
    mapCta: "Explore the map",
    stats: { topics: "topics", exercises: "exercises", projects: "projects", python: "Python problems", sat: "SAT questions" },
    graph: {
      tab: "Knowledge graph",
      search: "Search lessons",
      clear: "Clear search",
      noResults: "Nothing found",
      filter: "Filter fields",
      fields: "Fields",
      all: "All",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      fit: "Fit view",
      focus: "Focus",
      labels: "Labels",
      particles: "Flow",
      intensity: "Glow",
      mode3d: "3D",
      mode2d: "2D",
      fullscreen: "Full screen",
      close: "Close",
      notes: "lessons",
      links: "links",
      done: "done",
      min: "min",
      tasks: "tasks",
      incoming: "Builds on",
      outgoing: "Leads to",
      total: "Connections",
      progress: "Progress",
      related: "Connected lessons",
      showMore: "Show more",
      open: "Open lesson",
      path: "Path to…",
      pathPick: "Pick a second lesson to trace the shortest path",
      pathSteps: (n) => `${n} ${n === 1 ? "step" : "steps"}`,
      pathNone: "These two are not connected",
      hint3d: "drag to orbit · shift + drag to pan · Ctrl + scroll to zoom",
      hint2d: "drag notes · drag to pan · Ctrl + scroll to zoom",
      clickToSelect: "Click for details",
      levels: { beginner: "beginner", intermediate: "intermediate", advanced: "advanced", expert: "expert" },
    },
  },
  ru: {
    sceneLabel: "Граф знаний: каждый урок сайта — точка, каждая зависимость между уроками — линия; всё собрано вокруг областей информатики.",
    tracksLabel: "Разделы",
    branchesLabel: "Области знаний",
    pathsCta: "Учебные пути",
    startCta: "Начать с основ",
    continueCta: "Продолжить",
    mapCta: "Изучить карту",
    stats: { topics: "тем", exercises: "упражнений", projects: "проектов", python: "задач на Python", sat: "вопросов SAT" },
    graph: {
      tab: "Граф знаний",
      search: "Поиск уроков",
      clear: "Очистить поиск",
      noResults: "Ничего не найдено",
      filter: "Фильтр областей",
      fields: "Области",
      all: "Все",
      zoomIn: "Приблизить",
      zoomOut: "Отдалить",
      fit: "Весь граф",
      focus: "Фокус",
      labels: "Подписи",
      particles: "Поток",
      intensity: "Свечение",
      mode3d: "3D",
      mode2d: "2D",
      fullscreen: "Во весь экран",
      close: "Закрыть",
      notes: "уроков",
      links: "связей",
      done: "пройдено",
      min: "мин",
      tasks: "задач",
      incoming: "Опирается на",
      outgoing: "Ведёт к",
      total: "Связей всего",
      progress: "Прогресс",
      related: "Связанные уроки",
      showMore: "Показать ещё",
      open: "Открыть урок",
      path: "Путь до…",
      pathPick: "Выберите второй урок — покажу кратчайший путь",
      pathSteps: (n) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? "шаг" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "шага" : "шагов"}`,
      pathNone: "Эти уроки не связаны",
      hint3d: "тяните — вращение · Shift + тянуть — сдвиг · Ctrl + колесо — масштаб",
      hint2d: "тяните точки · тяните фон — сдвиг · Ctrl + колесо — масштаб",
      clickToSelect: "Нажмите для подробностей",
      levels: { beginner: "начальный", intermediate: "средний", advanced: "продвинутый", expert: "эксперт" },
    },
  },
  ka: {
    sceneLabel: "ცოდნის გრაფი: საიტის ყოველი გაკვეთილი წერტილია, ყოველი წინაპირობა — ხაზი მათ შორის, შეკრებილი კომპიუტერული მეცნიერების სფეროების ირგვლივ.",
    tracksLabel: "განყოფილებები",
    branchesLabel: "სასწავლო სფეროები",
    pathsCta: "სასწავლო გზები",
    startCta: "საფუძვლებით დაწყება",
    continueCta: "გაგრძელება",
    mapCta: "რუკის დათვალიერება",
    stats: { topics: "თემა", exercises: "სავარჯიშო", projects: "პროექტი", python: "Python ამოცანა", sat: "SAT კითხვა" },
    graph: {
      tab: "ცოდნის გრაფი",
      search: "გაკვეთილების ძებნა",
      clear: "ძებნის გასუფთავება",
      noResults: "ვერაფერი მოიძებნა",
      filter: "სფეროების ფილტრი",
      fields: "სფეროები",
      all: "ყველა",
      zoomIn: "გადიდება",
      zoomOut: "დაპატარავება",
      fit: "მთელი გრაფი",
      focus: "ფოკუსი",
      labels: "წარწერები",
      particles: "ნაკადი",
      intensity: "ნათება",
      mode3d: "3D",
      mode2d: "2D",
      fullscreen: "მთელ ეკრანზე",
      close: "დახურვა",
      notes: "გაკვეთილი",
      links: "კავშირი",
      done: "დასრულებული",
      min: "წთ",
      tasks: "ამოცანა",
      incoming: "ეყრდნობა",
      outgoing: "მიდის",
      total: "კავშირები",
      progress: "პროგრესი",
      related: "დაკავშირებული გაკვეთილები",
      showMore: "მეტის ჩვენება",
      open: "გაკვეთილის გახსნა",
      path: "გზა…",
      pathPick: "აირჩიეთ მეორე გაკვეთილი — ვაჩვენებ უმოკლეს გზას",
      pathSteps: (n) => `${n} ნაბიჯი`,
      pathNone: "ეს გაკვეთილები არ არის დაკავშირებული",
      hint3d: "გადაათრიეთ — ბრუნვა · Shift + გადათრევა — წანაცვლება · Ctrl + ბორბალი — მასშტაბი",
      hint2d: "გადაათრიეთ წერტილები · ფონი — წანაცვლება · Ctrl + ბორბალი — მასშტაბი",
      clickToSelect: "დააჭირეთ დეტალებისთვის",
      levels: { beginner: "დამწყები", intermediate: "საშუალო", advanced: "მოწინავე", expert: "ექსპერტი" },
    },
  },
};

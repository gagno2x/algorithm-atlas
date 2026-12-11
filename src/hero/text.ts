import type { Lang } from "../i18n/strings";

interface HeroText {
  sceneLabel: string;
  tracksLabel: string;
  /** Short names of the six learning areas, in tree order (see treeShape.AREA_IDS). */
  areas: [string, string, string, string, string, string];
  open: string;
  treeHint: string;
  branchesLabel: string;
  pathsCta: string;
}

/** Hero-only UI words. */
export const HERO_TEXT: Record<Lang, HeroText> = {
  en: {
    sceneLabel: "The Living Algorithm Tree: glass filaments grow from one root and split in two at every junction, ending in six glowing nodes, one for each field of computer science.",
    tracksLabel: "Tracks",
    areas: ["Fundamentals", "Object-oriented programming", "Data structures", "Algorithms", "Software engineering", "Technologies"],
    open: "Open",
    treeHint: "Six branches, one per field. Point at a node, then open it.",
    branchesLabel: "Fields of study",
    pathsCta: "Explore learning paths",
  },
  ru: {
    sceneLabel: "Живое дерево алгоритмов: стеклянные нити растут из одного корня, делятся надвое в каждой развилке и заканчиваются шестью светящимися узлами — по одному на каждую область информатики.",
    tracksLabel: "Разделы",
    areas: ["Основы", "ООП", "Структуры данных", "Алгоритмы", "Разработка ПО", "Технологии"],
    open: "Открыть",
    treeHint: "Шесть ветвей — шесть областей. Наведите на узел и откройте его.",
    branchesLabel: "Области знаний",
    pathsCta: "Учебные пути",
  },
  ka: {
    sceneLabel: "ალგორითმების ცოცხალი ხე: მინის ძაფები ერთი ფესვიდან იზრდება, ყოველ განშტოებაზე ორად იყოფა და ექვსი მანათობელი კვანძით მთავრდება — თითო კომპიუტერული მეცნიერების თითოეული სფეროსთვის.",
    tracksLabel: "განყოფილებები",
    areas: ["საფუძვლები", "ობიექტზე ორიენტირებული პროგრამირება", "მონაცემთა სტრუქტურები", "ალგორითმები", "პროგრამული ინჟინერია", "ტექნოლოგიები"],
    open: "გახსნა",
    treeHint: "ექვსი ტოტი — ექვსი სფერო. მიიტანეთ კურსორი კვანძთან და გახსენით.",
    branchesLabel: "სასწავლო სფეროები",
    pathsCta: "სასწავლო გზები",
  },
};

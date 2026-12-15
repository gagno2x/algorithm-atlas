import type { Lang } from "../i18n/strings";

/** Copy for the practice page and the links that lead to it. */
export interface PracticeUI {
  kicker: string;
  title: string;
  sub: string;
  from: string;
  everything: string;
  pickLesson: string;
  level: string;
  kind: string;
  anyLevel: string;
  anyKind: string;
  onlyNew: string;
  shuffle: string;
  reshuffle: string;
  position: (i: number, n: number) => string;
  solvedOf: (s: number, n: number) => string;
  prev: string;
  next: string;
  fromLesson: string;
  readLesson: string;
  empty: string;
  allSolved: string;
  reset: string;
  thisPath: string;
  toExercises: string;
  toUnsolved: string;
  contents: string;
  hubTitle: string;
  hubSub: (n: number) => string;
}

export const UIP: Record<Lang, PracticeUI> = {
  en: {
    kicker: "Practice",
    title: "Solve exercises straight away",
    sub: "Every exercise from the lessons, without the reading first. Choose where they come from, the level and the kind, and start. Solving here counts exactly as it does in the lesson.",
    from: "From",
    everything: "All lessons",
    pickLesson: "One lesson…",
    level: "Level",
    kind: "Kind",
    anyLevel: "Any level",
    anyKind: "Any kind",
    onlyNew: "Only unsolved",
    shuffle: "Shuffle",
    reshuffle: "Shuffle again",
    position: (i, n) => `Exercise ${i} of ${n}`,
    solvedOf: (s, n) => `${s} of ${n} solved`,
    prev: "Previous",
    next: "Next",
    fromLesson: "From the lesson",
    readLesson: "Read the lesson",
    empty: "No exercises match these filters.",
    allSolved: "Everything here is solved. Turn off “Only unsolved” to go over it again.",
    reset: "Reset filters",
    thisPath: "Practise this path",
    toExercises: "Go to the exercises",
    toUnsolved: "Next unsolved exercise",
    contents: "Contents",
    hubTitle: "Just practise",
    hubSub: (n) => `${n} exercises from every lesson, by level and kind`,
  },
  ru: {
    kicker: "Практика",
    title: "Сразу решать задачи",
    sub: "Все упражнения из уроков — без чтения теории. Выберите, откуда брать задачи, уровень и вид, и начинайте. Решение здесь засчитывается так же, как в уроке.",
    from: "Откуда",
    everything: "Все уроки",
    pickLesson: "Один урок…",
    level: "Уровень",
    kind: "Вид",
    anyLevel: "Любой уровень",
    anyKind: "Любой вид",
    onlyNew: "Только нерешённые",
    shuffle: "Вперемешку",
    reshuffle: "Перемешать ещё раз",
    position: (i, n) => `Задача ${i} из ${n}`,
    solvedOf: (s, n) => `решено ${s} из ${n}`,
    prev: "Назад",
    next: "Дальше",
    fromLesson: "Из урока",
    readLesson: "Прочитать урок",
    empty: "Под эти фильтры задач нет.",
    allSolved: "Здесь всё решено. Выключите «Только нерешённые», чтобы пройти задачи ещё раз.",
    reset: "Сбросить фильтры",
    thisPath: "Практика по этому пути",
    toExercises: "Сразу к упражнениям",
    toUnsolved: "К нерешённому упражнению",
    contents: "Содержание",
    hubTitle: "Просто порешать",
    hubSub: (n) => `${n} задач из всех уроков, по уровню и виду`,
  },
  ka: {
    kicker: "პრაქტიკა",
    title: "ამოცანების პირდაპირ ამოხსნა",
    sub: "გაკვეთილების ყველა სავარჯიშო — თეორიის კითხვის გარეშე. აირჩიეთ, საიდან აიღოთ ამოცანები, დონე და სახე, და დაიწყეთ. აქ ამოხსნა ისევე ითვლება, როგორც გაკვეთილში.",
    from: "საიდან",
    everything: "ყველა გაკვეთილი",
    pickLesson: "ერთი გაკვეთილი…",
    level: "დონე",
    kind: "სახე",
    anyLevel: "ნებისმიერი დონე",
    anyKind: "ნებისმიერი სახე",
    onlyNew: "მხოლოდ ამოუხსნელი",
    shuffle: "არეულად",
    reshuffle: "კიდევ არევა",
    position: (i, n) => `ამოცანა ${i} / ${n}`,
    solvedOf: (s, n) => `ამოხსნილია ${s} / ${n}`,
    prev: "უკან",
    next: "შემდეგი",
    fromLesson: "გაკვეთილიდან",
    readLesson: "გაკვეთილის წაკითხვა",
    empty: "ამ ფილტრებით ამოცანები არ მოიძებნა.",
    allSolved: "აქ ყველაფერი ამოხსნილია. გამორთეთ „მხოლოდ ამოუხსნელი“, რომ ხელახლა გაიაროთ.",
    reset: "ფილტრების გასუფთავება",
    thisPath: "ამ გზის პრაქტიკა",
    toExercises: "პირდაპირ სავარჯიშოებზე",
    toUnsolved: "შემდეგი ამოუხსნელი სავარჯიშო",
    contents: "შინაარსი",
    hubTitle: "უბრალოდ ამოხსნა",
    hubSub: (n) => `${n} ამოცანა ყველა გაკვეთილიდან, დონისა და სახის მიხედვით`,
  },
};

import type { Lang } from "../i18n/strings";

/** Strings for the Learn hub (src/learn/pages/Hub.tsx). */
export interface HubStrings {
  startKicker: string;
  startNewTitle: string;
  startNewBody: string;
  startNewCta: string;
  startKnownTitle: string;
  startKnownBody: string;
  startKnownCta: string;
  continueKicker: string;
  lastLesson: string;
  exercisesSolved: (s: number, t: number) => string;
  noExercises: string;
  yourPath: string;
  pathCovered: (c: number, t: number) => string;
  continueLesson: string;
  continueNext: string;
  nextUp: string;
  viewProgress: string;
  flowTitle: string;
  levelsTitle: string;
  levelsSub: string;
  levelNames: [string, string, string, string, string];
  levelBlurbs: [string, string, string, string, string];
  levelDone: (d: number, t: number) => string;
  flow: { learn: [string, string]; see: [string, string]; practise: [string, string]; build: [string, string] };
  flowExtra: { classics: string; python: string };
  recTitle: string;
  recSub: string;
  rec: {
    path: (path: string) => string;
    pathBody: (item: string) => string;
    prereq: string;
    prereqBody: (forTopic: string, topic: string) => string;
    practice: string;
    practiceBody: (topic: string, s: number, t: number) => string;
    revisit: string;
    revisitBody: (topic: string, peeked: boolean) => string;
    project: string;
    projectBody: (project: string) => string;
  };
  pathMeta: (stages: number, lessons: number, projects: number) => string;
  pathStart: string;
  pathContinue: string;
  pathDone: string;
  catalogTitle: string;
  catalogSub: string;
  search: string;
  areaFilter: string;
  allAreas: string;
  statusFilter: string;
  status: { all: string; new: string; started: string; done: string };
  lessonsCount: (n: number) => string;
  projectsCount: (n: number) => string;
  showAll: (n: number) => string;
  showFewer: string;
  needs: string;
  foundLessons: string;
  foundPaths: string;
  foundProjects: string;
  clear: string;
  dailyKicker: string;
}

const plural = (n: number, one: string, few: string, many: string) => {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
};

export const UIH: Record<Lang, HubStrings> = {
  en: {
    startKicker: "Where to start",
    startNewTitle: "New to programming",
    startNewBody: "Follow the Python path from its first lesson: values, decisions, loops and functions, one short lesson at a time.",
    startNewCta: "Start the first lesson",
    startKnownTitle: "Already write some code?",
    startKnownBody: "Open a path and take its short placement check. It suggests the stage to start from, so you skip what you know.",
    startKnownCta: "Choose a path",
    continueKicker: "Continue learning",
    lastLesson: "Last opened lesson",
    exercisesSolved: (s, t) => `${s} of ${t} exercises solved`,
    noExercises: "No exercises in this lesson",
    yourPath: "Your path",
    pathCovered: (c, t) => `${c} of ${t} steps covered`,
    continueLesson: "Continue the lesson",
    continueNext: "Go to the next step",
    nextUp: "Next",
    viewProgress: "Your progress",
    flowTitle: "Learn, see, practise, build",
    levelsTitle: "Curriculum levels",
    levelsSub: "Five levels, each built on the one before. Start at the first if you have never programmed; jump ahead if you already know it.",
    levelNames: ["Computer science from zero", "Programming in Python", "Data structures", "Algorithms", "Engineering and technologies"],
    levelBlurbs: ["Algorithms, binary, logic, how computers run code", "Syntax, functions, collections, files, objects", "How data is stored and what each operation costs", "Searching, sorting, graphs, DP, strings, numbers", "Git, testing, web, databases, frameworks"],
    levelDone: (d, t) => `${d} of ${t} finished`,
    flow: {
      learn: ["Learn", "Short lessons with a worked example and a diagram you can play."],
      see: ["See it run", "Step through your own Python, or watch famous algorithms work."],
      practise: ["Practise", "Exercises from every lesson, mixed by path or topic."],
      build: ["Build", "Projects that put several lessons to work."],
    },
    flowExtra: { classics: "Famous algorithms", python: "Python problems" },
    recTitle: "Next for you",
    recSub: "Picked from the lessons you opened and the exercises you solved in this browser.",
    rec: {
      path: (path) => `Continue · ${path}`,
      pathBody: (item) => `Next step: ${item}.`,
      prereq: "Review a prerequisite",
      prereqBody: (f, t) => `${f} relies on ${t}, which you have not covered yet.`,
      practice: "Practise",
      practiceBody: (t, s, n) => `${t}: ${s} of ${n} exercises solved.`,
      revisit: "Worth a second look",
      revisitBody: (t, peeked) => (peeked ? `${t}: you looked at a solution before solving.` : `${t}: you needed hints there.`),
      project: "Apply it",
      projectBody: (p) => `${p}: you have covered every lesson it builds on.`,
    },
    pathMeta: (s, l, p) => `${s} stages · ${l} lessons${p ? ` · ${p} project${p === 1 ? "" : "s"}` : ""}`,
    pathStart: "Start",
    pathContinue: "Continue",
    pathDone: "Completed",
    catalogTitle: "All lessons",
    catalogSub: "Grouped by area. Each lesson lists what it builds on, so you can see what to read first.",
    search: "Search lessons, paths and projects",
    areaFilter: "Area",
    allAreas: "All areas",
    statusFilter: "Status",
    status: { all: "Any status", new: "Not started", started: "In progress", done: "Completed" },
    lessonsCount: (n) => `${n} lesson${n === 1 ? "" : "s"}`,
    projectsCount: (n) => `${n} project${n === 1 ? "" : "s"}`,
    showAll: (n) => `Show all ${n} lessons`,
    showFewer: "Show fewer",
    needs: "Needs",
    foundLessons: "Lessons",
    foundPaths: "Paths",
    foundProjects: "Projects",
    clear: "Clear search and filters",
    dailyKicker: "A short exercise every day",
  },
  ru: {
    startKicker: "С чего начать",
    startNewTitle: "Впервые программируете",
    startNewBody: "Идите по маршруту Python с первого урока: значения, условия, циклы и функции — короткими уроками по одному.",
    startNewCta: "Открыть первый урок",
    startKnownTitle: "Уже немного пишете код?",
    startKnownBody: "Откройте маршрут и пройдите короткую проверку уровня. Она подскажет, с какого этапа начать, чтобы пропустить знакомое.",
    startKnownCta: "Выбрать маршрут",
    continueKicker: "Продолжить обучение",
    lastLesson: "Последний открытый урок",
    exercisesSolved: (s, t) => `Решено ${s} из ${t} ${plural(t, "упражнения", "упражнений", "упражнений")}`,
    noExercises: "В этом уроке нет упражнений",
    yourPath: "Ваш маршрут",
    pathCovered: (c, t) => `Пройдено ${c} из ${t} ${plural(t, "шага", "шагов", "шагов")}`,
    continueLesson: "Продолжить урок",
    continueNext: "К следующему шагу",
    nextUp: "Дальше",
    viewProgress: "Ваш прогресс",
    flowTitle: "Изучить, увидеть, потренироваться, применить",
    levelsTitle: "Уровни программы",
    levelsSub: "Пять уровней, каждый опирается на предыдущий. Если вы никогда не программировали, начните с первого; если что-то уже знаете — переходите дальше.",
    levelNames: ["Информатика с нуля", "Программирование на Python", "Структуры данных", "Алгоритмы", "Разработка и технологии"],
    levelBlurbs: ["Алгоритмы, двоичная система, логика, как компьютер выполняет код", "Синтаксис, функции, коллекции, файлы, объекты", "Как хранятся данные и сколько стоит каждая операция", "Поиск, сортировка, графы, DP, строки, числа", "Git, тестирование, веб, базы данных, фреймворки"],
    levelDone: (d, t) => `Пройдено ${d} из ${t}`,
    flow: {
      learn: ["Изучить", "Короткие уроки с разобранным примером и интерактивной схемой."],
      see: ["Увидеть в работе", "Пройдите по шагам свой код на Python или посмотрите, как работают известные алгоритмы."],
      practise: ["Потренироваться", "Упражнения из всех уроков вперемешку — по маршруту или по теме."],
      build: ["Применить", "Проекты, в которых работают сразу несколько уроков."],
    },
    flowExtra: { classics: "Известные алгоритмы", python: "Задачи на Python" },
    recTitle: "Что дальше",
    recSub: "Подобрано по урокам, которые вы открывали, и упражнениям, которые решили в этом браузере.",
    rec: {
      path: (path) => `Продолжить · ${path}`,
      pathBody: (item) => `Следующий шаг: ${item}.`,
      prereq: "Повторить основу",
      prereqBody: (f, t) => `Урок «${f}» опирается на «${t}», а его вы ещё не прошли.`,
      practice: "Потренироваться",
      practiceBody: (t, s, n) => `«${t}»: решено ${s} из ${n}.`,
      revisit: "Стоит вернуться",
      revisitBody: (t, peeked) => (peeked ? `«${t}»: вы смотрели решение до того, как решили.` : `«${t}»: там понадобились подсказки.`),
      project: "Применить на практике",
      projectBody: (p) => `«${p}»: вы прошли все уроки, на которых он строится.`,
    },
    pathMeta: (s, l, p) =>
      `${s} ${plural(s, "этап", "этапа", "этапов")} · ${l} ${plural(l, "урок", "урока", "уроков")}${p ? ` · ${p} ${plural(p, "проект", "проекта", "проектов")}` : ""}`,
    pathStart: "Начать",
    pathContinue: "Продолжить",
    pathDone: "Пройден",
    catalogTitle: "Все уроки",
    catalogSub: "Сгруппированы по разделам. У каждого урока указано, на что он опирается, — видно, что прочитать сначала.",
    search: "Поиск по урокам, маршрутам и проектам",
    areaFilter: "Раздел",
    allAreas: "Все разделы",
    statusFilter: "Статус",
    status: { all: "Любой статус", new: "Не начаты", started: "В процессе", done: "Пройдены" },
    lessonsCount: (n) => `${n} ${plural(n, "урок", "урока", "уроков")}`,
    projectsCount: (n) => `${n} ${plural(n, "проект", "проекта", "проектов")}`,
    showAll: (n) => `Показать все ${n} ${plural(n, "урок", "урока", "уроков")}`,
    showFewer: "Свернуть",
    needs: "Нужно знать",
    foundLessons: "Уроки",
    foundPaths: "Маршруты",
    foundProjects: "Проекты",
    clear: "Сбросить поиск и фильтры",
    dailyKicker: "Короткое упражнение каждый день",
  },
  ka: {
    startKicker: "საიდან დავიწყოთ",
    startNewTitle: "პირველად პროგრამირებთ",
    startNewBody: "გაიარეთ Python-ის მარშრუტი პირველი გაკვეთილიდან: მნიშვნელობები, პირობები, ციკლები და ფუნქციები — მოკლე გაკვეთილებით, სათითაოდ.",
    startNewCta: "პირველი გაკვეთილის გახსნა",
    startKnownTitle: "უკვე წერთ ცოტა კოდს?",
    startKnownBody: "გახსენით მარშრუტი და გაიარეთ დონის მოკლე შემოწმება. ის გირჩევთ, რომელი ეტაპიდან დაიწყოთ, რომ ნაცნობი გამოტოვოთ.",
    startKnownCta: "მარშრუტის არჩევა",
    continueKicker: "სწავლის გაგრძელება",
    lastLesson: "ბოლოს გახსნილი გაკვეთილი",
    exercisesSolved: (s, t) => `ამოხსნილია ${s} / ${t} სავარჯიშო`,
    noExercises: "ამ გაკვეთილში სავარჯიშოები არ არის",
    yourPath: "თქვენი მარშრუტი",
    pathCovered: (c, t) => `გავლილია ${c} / ${t} ნაბიჯი`,
    continueLesson: "გაკვეთილის გაგრძელება",
    continueNext: "შემდეგ ნაბიჯზე",
    nextUp: "შემდეგი",
    viewProgress: "თქვენი პროგრესი",
    flowTitle: "ისწავლეთ, ნახეთ, ივარჯიშეთ, გამოიყენეთ",
    levelsTitle: "პროგრამის დონეები",
    levelsSub: "ხუთი დონე, თითოეული წინაზე დაფუძნებული. თუ არასოდეს გიპროგრამირებიათ, პირველით დაიწყეთ; თუ რამე უკვე იცით — გადადით წინ.",
    levelNames: ["კომპიუტერული მეცნიერება ნულიდან", "პროგრამირება Python-ზე", "მონაცემთა სტრუქტურები", "ალგორითმები", "ინჟინერია და ტექნოლოგიები"],
    levelBlurbs: ["ალგორითმები, ორობითი სისტემა, ლოგიკა, როგორ ასრულებს კომპიუტერი კოდს", "სინტაქსი, ფუნქციები, კოლექციები, ფაილები, ობიექტები", "როგორ ინახება მონაცემები და რა ღირს თითოეული ოპერაცია", "ძებნა, დალაგება, გრაფები, DP, სტრიქონები, რიცხვები", "Git, ტესტირება, ვები, მონაცემთა ბაზები, ფრეიმვორკები"],
    levelDone: (d, t) => `დასრულდა ${d} / ${t}`,
    flow: {
      learn: ["ისწავლეთ", "მოკლე გაკვეთილები გარჩეული მაგალითითა და ინტერაქტიული სქემით."],
      see: ["ნახეთ მუშაობაში", "ნაბიჯ-ნაბიჯ გაიარეთ თქვენი Python-კოდი ან ნახეთ, როგორ მუშაობს ცნობილი ალგორითმები."],
      practise: ["ივარჯიშეთ", "ყველა გაკვეთილის სავარჯიშოები შერეულად — მარშრუტით ან თემით."],
      build: ["გამოიყენეთ", "პროექტები, სადაც რამდენიმე გაკვეთილი ერთად მუშაობს."],
    },
    flowExtra: { classics: "ცნობილი ალგორითმები", python: "ამოცანები Python-ზე" },
    recTitle: "რა არის შემდეგი",
    recSub: "შერჩეულია გაკვეთილებით, რომლებიც გახსენით, და სავარჯიშოებით, რომლებიც ამ ბრაუზერში ამოხსენით.",
    rec: {
      path: (path) => `გაგრძელება · ${path}`,
      pathBody: (item) => `შემდეგი ნაბიჯი: ${item}.`,
      prereq: "საფუძვლის გამეორება",
      prereqBody: (f, t) => `გაკვეთილი „${f}“ ეყრდნობა „${t}“-ს, რომელიც ჯერ არ გაგივლიათ.`,
      practice: "ივარჯიშეთ",
      practiceBody: (t, s, n) => `„${t}“: ამოხსნილია ${s} / ${n}.`,
      revisit: "ღირს დაბრუნება",
      revisitBody: (t, peeked) => (peeked ? `„${t}“: ამოხსნამდე ამონახსნი ნახეთ.` : `„${t}“: იქ მინიშნებები დაგჭირდათ.`),
      project: "გამოიყენეთ პრაქტიკაში",
      projectBody: (p) => `„${p}“: გავლილი გაქვთ ყველა გაკვეთილი, რომელსაც ის ეყრდნობა.`,
    },
    pathMeta: (s, l, p) => `${s} ეტაპი · ${l} გაკვეთილი${p ? ` · ${p} პროექტი` : ""}`,
    pathStart: "დაწყება",
    pathContinue: "გაგრძელება",
    pathDone: "გავლილია",
    catalogTitle: "ყველა გაკვეთილი",
    catalogSub: "დაჯგუფებულია განყოფილებებით. ყოველ გაკვეთილზე მითითებულია, რას ეყრდნობა, — ჩანს, რა წავიკითხოთ ჯერ.",
    search: "ძებნა გაკვეთილებში, მარშრუტებსა და პროექტებში",
    areaFilter: "განყოფილება",
    allAreas: "ყველა განყოფილება",
    statusFilter: "სტატუსი",
    status: { all: "ნებისმიერი სტატუსი", new: "დაუწყებელი", started: "მიმდინარე", done: "გავლილი" },
    lessonsCount: (n) => `${n} გაკვეთილი`,
    projectsCount: (n) => `${n} პროექტი`,
    showAll: (n) => `ყველა ${n} გაკვეთილის ჩვენება`,
    showFewer: "აკეცვა",
    needs: "საჭიროა",
    foundLessons: "გაკვეთილები",
    foundPaths: "მარშრუტები",
    foundProjects: "პროექტები",
    clear: "ძებნისა და ფილტრების გასუფთავება",
    dailyKicker: "მოკლე სავარჯიშო ყოველდღე",
  },
};

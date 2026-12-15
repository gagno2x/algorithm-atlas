import type { Lang } from "../i18n/strings";
import type { DailyKind } from "./daily";

/** Interface copy for the daily challenge, personal records, path and project details, and the map panel. */
export interface LearnUIMore {
  dailyTitle: string;
  dailySub: string;
  dailyKinds: Record<DailyKind, string>;
  about: (min: number) => string;
  fromLesson: string;
  status: { open: string; today: string; onDay: string; later: string };
  historyTitle: string;
  historyNote: string;
  dailyStreak: (n: number) => string;
  openDaily: string;
  weekday: (date: string) => string;

  recordsTitle: string;
  recordsSub: string;
  bestStreak: string;
  bestDay: string;
  activeDays: string;
  firstSolve: string;
  days: (n: number) => string;
  never: string;

  lessons: (n: number) => string;
  duration: (min: number) => string;
  stages: (n: number) => string;
  levelSpan: string;
  facts: { lessons: string; stages: string; time: string; done: string };
  startPath: string;
  continuePath: string;
  pathDone: string;
  stageDone: string;

  allLevels: string;
  stepsCount: (n: number) => string;
  basedOn: (n: number) => string;
  beforeYouStart: string;
  whatYouLearn: string;
  completion: string;
  completionBody: string;
  problem: string;
  result: string;
  stageResult: string;
  testing: string;
  criteria: string;
  hours: (n: number) => string;
  status2: { built: string; notBuilt: string };
  nothingAtLevel: string;

  inPaths: string;
  inProjects: string;
  mapLegendDone: string;
  mapLegendNeeds: string;
  mapLegendOpens: string;
}

const DATE_LOCALE: Record<Lang, string> = { en: "en-GB", ru: "ru-RU", ka: "ka-GE" };
const weekday = (lang: Lang) => (date: string) => {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(DATE_LOCALE[lang], { weekday: "short", day: "numeric", month: "short" });
};

const ru = (n: number, one: string, few: string, many: string) => {
  const a = n % 10;
  const b = n % 100;
  return a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many;
};
const hm = (min: number, h: string, m: string) => {
  const hh = Math.floor(min / 60);
  const mm = min % 60;
  return hh ? `${hh} ${h}${mm ? ` ${mm} ${m}` : ""}` : `${mm} ${m}`;
};

export const UIX: Record<Lang, LearnUIMore> = {
  en: {
    dailyTitle: "Today's challenge",
    dailySub: "One exercise a day, picked from the whole bank. The kind changes every day, so each skill gets its turn.",
    dailyKinds: { predict: "Predict the output", bug: "Find the bug", complexity: "Complexity", fill: "Fill the gap", structure: "Choose the data structure", order: "Put the steps in order", code: "Small problem", concept: "Explain the idea" },
    about: (m) => `about ${m} min`,
    fromLesson: "From the lesson",
    status: { open: "Not solved yet", today: "Solved today", onDay: "Solved on the day", later: "Solved later" },
    historyTitle: "The last seven days",
    historyNote: "Read from your own answers in this browser. Past challenges can still be solved from their lessons.",
    dailyStreak: (n) => (n === 1 ? "1 day in a row" : `${n} days in a row`),
    openDaily: "Open today's challenge",
    weekday: weekday("en"),

    recordsTitle: "Leaderboard",
    recordsSub: "There is no shared leaderboard: your progress stays in this browser and there are no accounts, so there is nobody we could rank honestly. These are your own records instead.",
    bestStreak: "Longest streak",
    bestDay: "Best day",
    activeDays: "Days with a solve",
    firstSolve: "First solve",
    days: (n) => (n === 1 ? "1 day" : `${n} days`),
    never: "Not yet",

    lessons: (n) => (n === 1 ? "1 lesson" : `${n} lessons`),
    duration: (m) => hm(m, "h", "min"),
    stages: (n) => (n === 1 ? "1 stage" : `${n} stages`),
    levelSpan: "Exercise levels",
    facts: { lessons: "Lessons", stages: "Stages", time: "Time", done: "Completed" },
    startPath: "Start the path",
    continuePath: "Continue",
    pathDone: "Path complete",
    stageDone: "Stage complete",

    allLevels: "All levels",
    stepsCount: (n) => (n === 1 ? "1 step" : `${n} steps`),
    basedOn: (n) => (n === 1 ? "builds on 1 lesson" : `builds on ${n} lessons`),
    beforeYouStart: "Before you start",
    whatYouLearn: "What you will learn",
    completion: "When is it done?",
    completionBody: "When every requirement above works and you can explain each design choice. Then mark it as built: this site cannot check your code, so the mark is your word.",
    problem: "The problem",
    result: "What you will have at the end",
    stageResult: "Works when",
    testing: "How to test it",
    criteria: "Done when",
    hours: (n) => `about ${n} h`,
    status2: { built: "You marked it built", notBuilt: "Plan available" },
    nothingAtLevel: "No projects at this level yet.",

    inPaths: "In learning paths",
    inProjects: "Used in projects",
    mapLegendDone: "Completed",
    mapLegendNeeds: "Needed first",
    mapLegendOpens: "Opens next",
  },
  ru: {
    dailyTitle: "Задача дня",
    dailySub: "Одно упражнение в день из всего банка. Тип меняется каждый день, так что очередь доходит до каждого навыка.",
    dailyKinds: { predict: "Предскажите вывод", bug: "Найдите ошибку", complexity: "Сложность", fill: "Заполните пропуск", structure: "Выберите структуру данных", order: "Расставьте шаги", code: "Небольшая задача", concept: "Объясните идею" },
    about: (m) => `около ${m} мин`,
    fromLesson: "Из урока",
    status: { open: "Ещё не решена", today: "Решена сегодня", onDay: "Решена в тот же день", later: "Решена позже" },
    historyTitle: "Последние семь дней",
    historyNote: "Берётся из ваших собственных ответов в этом браузере. Прошлые задачи можно решить в их уроках.",
    dailyStreak: (n) => `${n} ${ru(n, "день", "дня", "дней")} подряд`,
    openDaily: "Открыть задачу дня",
    weekday: weekday("ru"),

    recordsTitle: "Таблица лидеров",
    recordsSub: "Общей таблицы лидеров нет: прогресс хранится только в этом браузере, аккаунтов нет, и честно сравнивать просто не с кем. Вместо неё — ваши личные рекорды.",
    bestStreak: "Самая длинная серия",
    bestDay: "Лучший день",
    activeDays: "Дней с решениями",
    firstSolve: "Первое решение",
    days: (n) => `${n} ${ru(n, "день", "дня", "дней")}`,
    never: "Пока нет",

    lessons: (n) => `${n} ${ru(n, "урок", "урока", "уроков")}`,
    duration: (m) => hm(m, "ч", "мин"),
    stages: (n) => `${n} ${ru(n, "этап", "этапа", "этапов")}`,
    levelSpan: "Уровни упражнений",
    facts: { lessons: "Уроки", stages: "Этапы", time: "Время", done: "Пройдено" },
    startPath: "Начать путь",
    continuePath: "Продолжить",
    pathDone: "Путь пройден",
    stageDone: "Этап пройден",

    allLevels: "Все уровни",
    stepsCount: (n) => `${n} ${ru(n, "шаг", "шага", "шагов")}`,
    basedOn: (n) => `опирается на ${n} ${ru(n, "урок", "урока", "уроков")}`,
    beforeYouStart: "Перед началом",
    whatYouLearn: "Чему вы научитесь",
    completion: "Когда проект готов?",
    completionBody: "Когда работает каждое требование выше и вы можете объяснить каждое решение. Тогда отметьте его как собранный: сайт не может проверить ваш код, поэтому отметка — ваше слово.",
    problem: "Задача",
    result: "Что получится в итоге",
    stageResult: "Готово, когда",
    testing: "Как проверить",
    criteria: "Проект готов, когда",
    hours: (n) => `около ${n} ч`,
    status2: { built: "Отмечен как собранный", notBuilt: "План доступен" },
    nothingAtLevel: "Проектов этого уровня пока нет.",

    inPaths: "В учебных путях",
    inProjects: "Используется в проектах",
    mapLegendDone: "Пройдено",
    mapLegendNeeds: "Нужно сначала",
    mapLegendOpens: "Открывает",
  },
  ka: {
    dailyTitle: "დღის ამოცანა",
    dailySub: "დღეში ერთი სავარჯიშო მთელი ბანკიდან. ტიპი ყოველდღე იცვლება, ასე რომ, ყველა უნარს თავისი რიგი მოუწევს.",
    dailyKinds: { predict: "გამოიცანით გამონატანი", bug: "იპოვეთ შეცდომა", complexity: "სირთულე", fill: "შეავსეთ გამოტოვებული", structure: "აირჩიეთ მონაცემთა სტრუქტურა", order: "დაალაგეთ ნაბიჯები", code: "პატარა ამოცანა", concept: "ახსენით იდეა" },
    about: (m) => `დაახლოებით ${m} წთ`,
    fromLesson: "გაკვეთილიდან",
    status: { open: "ჯერ არ არის ამოხსნილი", today: "ამოხსნილია დღეს", onDay: "ამოხსნილია იმავე დღეს", later: "ამოხსნილია მოგვიანებით" },
    historyTitle: "ბოლო შვიდი დღე",
    historyNote: "აღებულია თქვენივე პასუხებიდან ამ ბრაუზერში. წინა ამოცანების ამოხსნა მათ გაკვეთილებშიც შეიძლება.",
    dailyStreak: (n) => `${n} დღე ზედიზედ`,
    openDaily: "დღის ამოცანის გახსნა",
    weekday: weekday("ka"),

    recordsTitle: "ლიდერების დაფა",
    recordsSub: "საერთო ლიდერების დაფა არ არსებობს: პროგრესი მხოლოდ ამ ბრაუზერში ინახება და ანგარიშები არ არის, ამიტომ პატიოსნად შესადარებელი არავინაა. მის ნაცვლად — თქვენი პირადი რეკორდები.",
    bestStreak: "ყველაზე გრძელი სერია",
    bestDay: "საუკეთესო დღე",
    activeDays: "დღეები ამოხსნით",
    firstSolve: "პირველი ამოხსნა",
    days: (n) => `${n} დღე`,
    never: "ჯერ არა",

    lessons: (n) => `${n} გაკვეთილი`,
    duration: (m) => hm(m, "სთ", "წთ"),
    stages: (n) => `${n} ეტაპი`,
    levelSpan: "სავარჯიშოების დონეები",
    facts: { lessons: "გაკვეთილები", stages: "ეტაპები", time: "დრო", done: "გავლილია" },
    startPath: "გზის დაწყება",
    continuePath: "გაგრძელება",
    pathDone: "გზა გავლილია",
    stageDone: "ეტაპი გავლილია",

    allLevels: "ყველა დონე",
    stepsCount: (n) => `${n} ნაბიჯი`,
    basedOn: (n) => `ეყრდნობა ${n} გაკვეთილს`,
    beforeYouStart: "დაწყებამდე",
    whatYouLearn: "რას ისწავლით",
    completion: "როდის არის მზად?",
    completionBody: "როცა ზემოთ ჩამოთვლილი ყველა მოთხოვნა მუშაობს და თითოეული გადაწყვეტილების ახსნა შეგიძლიათ. მაშინ მონიშნეთ, როგორც აწყობილი: საიტი თქვენს კოდს ვერ ამოწმებს, ამიტომ მონიშვნა თქვენი სიტყვაა.",
    problem: "ამოცანა",
    result: "რა გექნებათ ბოლოს",
    stageResult: "მზადაა, როცა",
    testing: "როგორ შევამოწმოთ",
    criteria: "პროექტი მზადაა, როცა",
    hours: (n) => `დაახლოებით ${n} სთ`,
    status2: { built: "აწყობილად მონიშნული", notBuilt: "გეგმა ხელმისაწვდომია" },
    nothingAtLevel: "ამ დონის პროექტები ჯერ არ არის.",

    inPaths: "სასწავლო გზებში",
    inProjects: "გამოიყენება პროექტებში",
    mapLegendDone: "გავლილია",
    mapLegendNeeds: "ჯერ საჭიროა",
    mapLegendOpens: "ხსნის",
  },
};

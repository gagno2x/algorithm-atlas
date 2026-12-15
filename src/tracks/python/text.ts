import type { Lang } from "../../i18n/strings";
import type { Topic } from "./types";

export interface PyText {
  eyebrow: string;
  topics: Record<Topic, string>;
  allTopics: string;
  topicFilter: string;
  difficulty: string;
  levels: [string, string, string, string];
  difficultyAria: (n: number) => string;
  solvedOf: (a: number, b: number) => string;
  solvedWord: string;
  status: { solved: string; attempted: string; new: string };
  listLabel: string;
  noMatch: string;
  clearFilters: string;
  problemOf: (a: number, b: number) => string;
  backToList: string;
  paneTask: string;
  paneCode: string;
  paneSwitch: string;
  examples: string;
  hints: string;
  hintN: (n: number) => string;
  showHint: string;
  showNextHint: string;
  noMoreHints: string;
  solution: string;
  solutionWarn: string;
  revealAnyway: string;
  notYet: string;
  showSolution: string;
  hideSolution: string;
  runningTime: string;
  run: string;
  reset: string;
  prev: string;
  next: string;
  shortcut: (mac: boolean) => string;
  editorLabel: string;
  escHint: string;
  console: string;
  consoleEmpty: string;
  stage: { idle: string; download: string; boot: string; ready: string; running: string; error: string };
  loadError: string;
  retry: string;
  testsPassed: (a: number, b: number) => string;
  testN: (n: number) => string;
  call: string;
  expected: string;
  got: string;
  passed: string;
  failed: string;
  raised: string;
  notRun: (n: number) => string;
  timeout: string;
  errorAt: (line: number) => string;
  errorTitle: string;
  fullTraceback: string;
  missing: (fn: string) => string;
  forbidden: (name: string, line: number) => string;
  solvedMoment: string;
  seeAnimated: string;
  notFound: string;
  ms: (n: string) => string;
  loadingEditor: string;
}

const en: PyText = {
  eyebrow: "Track 2 of 3",
  topics: {
    basics: "Basics",
    strings: "Strings",
    lists: "Lists",
    dicts: "Dictionaries",
    recursion: "Recursion",
    sorting: "Sorting",
    searching: "Searching",
    dp: "Dynamic programming",
    graphs: "Graphs",
  },
  allTopics: "All topics",
  topicFilter: "Filter by topic",
  difficulty: "Difficulty",
  levels: ["Any", "Easy", "Medium", "Hard"],
  difficultyAria: (n) => `Difficulty ${n} of 3`,
  solvedOf: (a, b) => `${a} of ${b} solved`,
  solvedWord: "solved",
  status: { solved: "Solved", attempted: "Attempted", new: "Not started" },
  listLabel: "Problems",
  noMatch: "No problems match these filters.",
  clearFilters: "Clear filters",
  problemOf: (a, b) => `Problem ${a} of ${b}`,
  backToList: "All problems",
  paneTask: "Task",
  paneCode: "Code",
  paneSwitch: "Show the task or the editor",
  examples: "Examples",
  hints: "Hints",
  hintN: (n) => `Hint ${n}`,
  showHint: "Show a hint",
  showNextHint: "Show the next hint",
  noMoreHints: "That is every hint. The solution is below if you need it.",
  solution: "Model solution",
  solutionWarn: "This shows the full answer. You will learn more if you try the hints first.",
  revealAnyway: "Show it anyway",
  notYet: "Not yet",
  showSolution: "Show the solution",
  hideSolution: "Hide the solution",
  runningTime: "Running time",
  run: "Run tests",
  reset: "Reset code",
  prev: "Previous",
  next: "Next",
  shortcut: (mac) => (mac ? "⌘ + Enter runs the tests" : "Ctrl + Enter runs the tests"),
  editorLabel: "Python code editor",
  escHint: "Press Esc, then Tab, to leave the editor",
  console: "Console",
  consoleEmpty: "Anything you print() shows up here.",
  stage: {
    idle: "Python sleeps until you need it",
    download: "Downloading Python, about 10 MB, only the first time",
    boot: "Starting the interpreter",
    ready: "Python is ready",
    running: "Running your code",
    error: "Python could not load",
  },
  loadError: "Python could not load. Check your connection, then try again.",
  retry: "Try again",
  testsPassed: (a, b) => `Tests passed ${a}/${b}`,
  testN: (n) => `Test ${n}`,
  call: "Call",
  expected: "Expected",
  got: "Got",
  passed: "passed",
  failed: "failed",
  raised: "Raised",
  notRun: (n) => `Run your code against ${n} hidden tests. Nothing leaves your browser.`,
  timeout: "Stopped after 5 seconds. Is there a loop that never ends, or one that is far too slow?",
  errorAt: (line) => `Error on line ${line}`,
  errorTitle: "Your code raised an error",
  fullTraceback: "Full traceback",
  missing: (fn) => `Define a function called ${fn}, so the tests can call it.`,
  forbidden: (name, line) => `${name} is switched off in this problem (line ${line}). Write that part yourself.`,
  solvedMoment: "Solved. Every test passes.",
  seeAnimated: "See it animated",
  notFound: "There is no problem with this name.",
  ms: (n) => `${n} ms`,
  loadingEditor: "Loading the editor",
};

const ru: PyText = {
  eyebrow: "Раздел 2 из 3",
  topics: {
    basics: "Основы",
    strings: "Строки",
    lists: "Списки",
    dicts: "Словари",
    recursion: "Рекурсия",
    sorting: "Сортировка",
    searching: "Поиск",
    dp: "Динамическое программирование",
    graphs: "Графы",
  },
  allTopics: "Все темы",
  topicFilter: "Фильтр по теме",
  difficulty: "Сложность",
  levels: ["Любая", "Лёгкая", "Средняя", "Трудная"],
  difficultyAria: (n) => `Сложность ${n} из 3`,
  solvedOf: (a, b) => `Решено ${a} из ${b}`,
  solvedWord: "решено",
  status: { solved: "Решено", attempted: "Начато", new: "Не начато" },
  listLabel: "Задачи",
  noMatch: "Нет задач с такими фильтрами.",
  clearFilters: "Сбросить фильтры",
  problemOf: (a, b) => `Задача ${a} из ${b}`,
  backToList: "Все задачи",
  paneTask: "Задание",
  paneCode: "Код",
  paneSwitch: "Показать задание или редактор",
  examples: "Примеры",
  hints: "Подсказки",
  hintN: (n) => `Подсказка ${n}`,
  showHint: "Показать подсказку",
  showNextHint: "Следующая подсказка",
  noMoreHints: "Это все подсказки. Если нужно, решение ниже.",
  solution: "Эталонное решение",
  solutionWarn: "Здесь полный ответ. Вы узнаете больше, если сначала попробуете подсказки.",
  revealAnyway: "Всё равно показать",
  notYet: "Пока нет",
  showSolution: "Показать решение",
  hideSolution: "Скрыть решение",
  runningTime: "Время работы",
  run: "Запустить тесты",
  reset: "Сбросить код",
  prev: "Предыдущая",
  next: "Следующая",
  shortcut: (mac) => (mac ? "⌘ + Enter запускает тесты" : "Ctrl + Enter запускает тесты"),
  editorLabel: "Редактор кода Python",
  escHint: "Нажмите Esc, затем Tab, чтобы выйти из редактора",
  console: "Консоль",
  consoleEmpty: "Здесь появится всё, что вы выведете через print().",
  stage: {
    idle: "Python спит, пока он не нужен",
    download: "Загружаем Python, около 10 МБ, только в первый раз",
    boot: "Запускаем интерпретатор",
    ready: "Python готов",
    running: "Выполняем ваш код",
    error: "Не удалось загрузить Python",
  },
  loadError: "Не удалось загрузить Python. Проверьте подключение и попробуйте снова.",
  retry: "Попробовать снова",
  testsPassed: (a, b) => `Пройдено тестов ${a}/${b}`,
  testN: (n) => `Тест ${n}`,
  call: "Вызов",
  expected: "Ожидалось",
  got: "Получено",
  passed: "пройден",
  failed: "не пройден",
  raised: "Ошибка",
  notRun: (n) => `Проверьте код на ${n} скрытых тестах. Всё выполняется в вашем браузере.`,
  timeout: "Остановлено через 5 секунд. Нет ли цикла, который никогда не заканчивается, или слишком медленного цикла?",
  errorAt: (line) => `Ошибка в строке ${line}`,
  errorTitle: "Код завершился с ошибкой",
  fullTraceback: "Полный traceback",
  missing: (fn) => `Определите функцию ${fn}, чтобы тесты могли её вызвать.`,
  forbidden: (name, line) => `${name} в этой задаче отключён (строка ${line}). Напишите эту часть сами.`,
  solvedMoment: "Решено. Все тесты пройдены.",
  seeAnimated: "Посмотреть анимацию",
  notFound: "Задачи с таким именем нет.",
  ms: (n) => `${n} мс`,
  loadingEditor: "Загружаем редактор",
};

const ka: PyText = {
  eyebrow: "განყოფილება 2 / 3",
  topics: {
    basics: "საფუძვლები",
    strings: "სტრიქონები",
    lists: "სიები",
    dicts: "ლექსიკონები",
    recursion: "რეკურსია",
    sorting: "დალაგება",
    searching: "ძებნა",
    dp: "დინამიური პროგრამირება",
    graphs: "გრაფები",
  },
  allTopics: "ყველა თემა",
  topicFilter: "თემის მიხედვით გაფილტვრა",
  difficulty: "სირთულე",
  levels: ["ნებისმიერი", "მარტივი", "საშუალო", "რთული"],
  difficultyAria: (n) => `სირთულე: ${n} / 3`,
  solvedOf: (a, b) => `ამოხსნილია ${a}, სულ ${b}`,
  solvedWord: "ამოხსნილი",
  status: { solved: "ამოხსნილია", attempted: "დაწყებულია", new: "დაუწყებელია" },
  listLabel: "ამოცანები",
  noMatch: "ამ ფილტრებით ამოცანა ვერ მოიძებნა.",
  clearFilters: "ფილტრების გასუფთავება",
  problemOf: (a, b) => `ამოცანა ${a}, სულ ${b}`,
  backToList: "ყველა ამოცანა",
  paneTask: "დავალება",
  paneCode: "კოდი",
  paneSwitch: "დავალების ან რედაქტორის ჩვენება",
  examples: "მაგალითები",
  hints: "მინიშნებები",
  hintN: (n) => `მინიშნება ${n}`,
  showHint: "მინიშნების ჩვენება",
  showNextHint: "შემდეგი მინიშნება",
  noMoreHints: "ეს ყველა მინიშნებაა. საჭიროების შემთხვევაში ამოხსნა ქვემოთაა.",
  solution: "სანიმუშო ამოხსნა",
  solutionWarn: "აქ სრული პასუხია. მეტს ისწავლით, თუ ჯერ მინიშნებებს სცდით.",
  revealAnyway: "მაინც მაჩვენე",
  notYet: "ჯერ არა",
  showSolution: "ამოხსნის ჩვენება",
  hideSolution: "ამოხსნის დამალვა",
  runningTime: "მუშაობის დრო",
  run: "ტესტების გაშვება",
  reset: "კოდის თავიდან დაწყება",
  prev: "წინა",
  next: "შემდეგი",
  shortcut: (mac) => (mac ? "⌘ + Enter ტესტებს უშვებს" : "Ctrl + Enter ტესტებს უშვებს"),
  editorLabel: "Python-ის კოდის რედაქტორი",
  escHint: "რედაქტორიდან გასასვლელად დააჭირეთ Esc-ს, შემდეგ Tab-ს",
  console: "კონსოლი",
  consoleEmpty: "აქ გამოჩნდება ყველაფერი, რასაც print()-ით გამოიტანთ.",
  stage: {
    idle: "Python სძინავს, სანამ არ დაგჭირდებათ",
    download: "Python იტვირთება, დაახლოებით 10 მბ, მხოლოდ პირველად",
    boot: "ინტერპრეტატორი ეშვება",
    ready: "Python მზადაა",
    running: "თქვენი კოდი სრულდება",
    error: "Python ვერ ჩაიტვირთა",
  },
  loadError: "Python ვერ ჩაიტვირთა. შეამოწმეთ ინტერნეტი და სცადეთ თავიდან.",
  retry: "თავიდან ცდა",
  testsPassed: (a, b) => `გავლილი ტესტები ${a}/${b}`,
  testN: (n) => `ტესტი ${n}`,
  call: "გამოძახება",
  expected: "მოსალოდნელი",
  got: "მიღებული",
  passed: "გავლილია",
  failed: "ვერ გაიარა",
  raised: "შეცდომა",
  notRun: (n) => `შეამოწმეთ კოდი ${n} ფარულ ტესტზე. ყველაფერი თქვენს ბრაუზერში სრულდება.`,
  timeout: "გაჩერდა 5 წამის შემდეგ. ხომ არ გაქვთ ციკლი, რომელიც არასდროს მთავრდება, ან ძალიან ნელი ციკლი?",
  errorAt: (line) => `შეცდომა ${line}-ე სტრიქონზე`,
  errorTitle: "კოდმა შეცდომა გამოიწვია",
  fullTraceback: "სრული traceback",
  missing: (fn) => `განსაზღვრეთ ფუნქცია ${fn}, რომ ტესტებმა მისი გამოძახება შეძლონ.`,
  forbidden: (name, line) => `${name} ამ ამოცანაში გამორთულია (${line}-ე სტრიქონი). ეს ნაწილი თავად დაწერეთ.`,
  solvedMoment: "ამოხსნილია. ყველა ტესტი გავლილია.",
  seeAnimated: "ანიმაციით ნახვა",
  notFound: "ამ სახელით ამოცანა არ არსებობს.",
  ms: (n) => `${n} მწმ`,
  loadingEditor: "რედაქტორი იტვირთება",
};

export const PY_TEXT: Record<Lang, PyText> = { en, ru, ka };

/** Python track accent (matches the Home door): a cool green-cyan, about 11:1 on Ink. */
export const PY_ACCENT = "#5EE6C1";

/** One colour per topic, drawn from the site's accent family. All at least 6:1 on Ink. */
export const TOPIC_COLOR: Record<Topic, string> = {
  basics: "#ededef",
  strings: "#ff9f6e",
  lists: "#4F9DFF",
  dicts: "#FFB23F",
  recursion: "#a3e635",
  sorting: "#FF7A45",
  searching: "#48E5D9",
  dp: "#B6E36A",
  graphs: "#8FA2FF",
};

export const TOPICS: Topic[] = ["basics", "strings", "lists", "dicts", "recursion", "sorting", "searching", "dp", "graphs"];

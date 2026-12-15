import type { Lang } from "../i18n/strings";
import type { Level } from "./types";

/** Interface copy for the Learn platform (lessons, practice, progress, paths, projects, tutor, explorer). */
export interface LearnUI {
  vizLabel: string;
  randomInput: string;
  resetInput: string;
  badInput: string;
  badGraph: string;
  arrayInput: string;
  arrayInputSmall: string;
  target: string;
  edges: string;
  edgesWeighted: string;
  source: string;
  targetNode: string;
  dijkstraNegative: string;
  knapsackItems: string;
  capacity: string;
  string1: string;
  string2: string;
  coins: string;
  amount: string;
  gridRows: string;
  boardSize: string;
  sudokuInput: string;
  mazeInput: string;
  permItems: string;
  intervals: string;
  huffmanText: string;

  // Hub
  hubKicker: string;
  hubTitle: string;
  hubSub: string;
  topicsCount: (n: number) => string;
  exercisesCount: (n: number) => string;
  minutes: (n: number) => string;
  mapTitle: string;
  mapSub: string;
  mapHint: string;
  mapNeeds: string;
  mapUnlocks: string;
  mapOpen: string;
  pathsTitle: string;
  pathsSub: string;
  continueTitle: string;
  startHere: string;
  searchTopics: string;
  noResults: string;
  allAreas: string;

  // Topic
  backToAtlas: string;
  prereqs: string;
  noPrereqs: string;
  practice: string;
  practiceSub: string;
  nextUp: string;
  completed: string;
  topicDone: string;
  levels: Record<Level, string>;
  complexity: string;
  case: string;
  time: string;
  space: string;
  askTutor: string;
  copy: string;
  copied: string;

  // Exercises
  exTypes: Record<"choice" | "predict" | "order" | "bug" | "fill" | "code", string>;
  check: string;
  tryAgain: string;
  correct: string;
  notQuite: string;
  hint: string;
  hintOf: (a: number, b: number) => string;
  showSolution: string;
  solutionWarn: string;
  solutionConfirm: string;
  solution: string;
  explanation: string;
  pointsEarned: (n: number) => string;
  pointsNoHint: string;
  alreadySolved: string;
  orderHelp: string;
  moveUp: string;
  moveDown: string;
  bugHelp: string;
  fillHelp: string;
  fillPlaceholder: string;
  runTests: string;
  running: string;
  loadingPython: string;
  testsPassed: (a: number, b: number) => string;
  expected: string;
  got: string;
  error: string;
  resetCode: string;
  wrongLine: string;
  selected: string;

  // Progress
  progressTitle: string;
  progressSub: string;
  totalPoints: string;
  streak: (n: number) => string;
  solvedExercises: string;
  topicsDone: string;
  badgesTitle: string;
  milestonesTitle: string;
  byArea: string;
  localNote: string;
  resetProgress: string;
  resetConfirm: string;
  resetWarn: string;
  resetCancel: string;
  progressEmpty: string;
  progressEmptyCta: string;
  recent: string;
  nothingYet: string;
  pointsRule: string;

  // Paths and projects
  stage: (n: number) => string;
  pathProgress: (a: number, b: number) => string;
  nextStep: string;
  projectsTitle: string;
  projectsSub: string;
  goal: string;
  requirements: string;
  technologies: string;
  steps: string;
  challenges: string;
  extensions: string;
  skills: string;
  builtOn: string;
  markProjectDone: string;
  projectDone: string;

  // Tutor
  tutor: string;
  tutorTitle: string;
  tutorContext: (topic: string) => string;
  tutorPlaceholder: string;
  tutorSend: string;
  tutorOffline: string;
  tutorOfflineBody: string;
  tutorError: string;
  tutorRate: string;
  tutorSuggestions: string[];
  tutorClose: string;
  tutorThinking: string;
  tutorDisclaimer: string;

  // Explorer
  explorerTitle: string;
  explorerSub: string;
  explorerRun: string;
  explorerStructure: string;
  explorerSteps: string;
  explorerVars: string;
  explorerOutput: string;
  explorerLine: (n: number) => string;
  explorerAsk: string;
  explorerLimit: string;
  explorerEmpty: string;
  explorerExamples: string;
}

const LEVELS = {
  en: { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced", expert: "Expert" },
  ru: { beginner: "Начальный", intermediate: "Средний", advanced: "Продвинутый", expert: "Эксперт" },
  ka: { beginner: "დამწყები", intermediate: "საშუალო", advanced: "მოწინავე", expert: "ექსპერტი" },
};

const en: LearnUI = {
  vizLabel: "Step-by-step visualization",
  randomInput: "Random input",
  resetInput: "Reset example",
  badInput: "Type whole numbers separated by commas.",
  badGraph: "Write edges like “A B 4, B C 2”.",
  arrayInput: "Array (comma-separated)",
  arrayInputSmall: "Array of 0–20",
  target: "Target",
  edges: "Edges (A B, …)",
  edgesWeighted: "Edges with weights (A B 4, …)",
  source: "Start",
  targetNode: "Destination",
  dijkstraNegative: "Negative weights break Dijkstra — compare with Bellman–Ford.",
  knapsackItems: "Items weight:value",
  capacity: "Capacity",
  string1: "String A",
  string2: "String B",
  coins: "Coins",
  amount: "Amount",
  gridRows: "Grid rows (. open, # blocked)",
  boardSize: "Board n (4–8)",
  sudokuInput: "4×4 puzzle (0 = empty)",
  mazeInput: "Maze rows (. open, # wall)",
  permItems: "Items (up to 4)",
  intervals: "Intervals start-end",
  huffmanText: "Text to encode",

  hubKicker: "Computer Science Atlas",
  hubTitle: "Learn how computing really works.",
  hubSub: "From your first variable to graph algorithms, object-oriented design and the frameworks behind real products. Every lesson has a working example, an interactive picture and exercises that check your answer.",
  topicsCount: (n) => `${n} topics`,
  exercisesCount: (n) => `${n} exercises`,
  minutes: (n) => `${n} min`,
  mapTitle: "Knowledge map",
  mapSub: "Every topic and what it builds on. Pick one to see what you need first and what it opens up.",
  mapHint: "Select a topic",
  mapNeeds: "Needs",
  mapUnlocks: "Opens",
  mapOpen: "Open lesson",
  pathsTitle: "Learning paths",
  pathsSub: "A recommended order through the atlas, with prerequisites already sorted out.",
  continueTitle: "Pick up where you left off",
  startHere: "Start here",
  searchTopics: "Search topics",
  noResults: "No topic matches that search.",
  allAreas: "All areas",

  backToAtlas: "All topics",
  prereqs: "Before this",
  noPrereqs: "No prerequisites",
  practice: "Practice",
  practiceSub: "Try first. Hints cost nothing but halve the bonus; the solution is always one click away.",
  nextUp: "Where this leads",
  completed: "Completed",
  topicDone: "Topic complete",
  levels: LEVELS.en,
  complexity: "Complexity",
  case: "Case",
  time: "Time",
  space: "Space",
  askTutor: "Ask the tutor",
  copy: "Copy",
  copied: "Copied",

  exTypes: { choice: "Multiple choice", predict: "Predict the output", order: "Put in order", bug: "Find the bug", fill: "Complete the code", code: "Write code" },
  check: "Check",
  tryAgain: "Try again",
  correct: "Correct.",
  notQuite: "Not quite.",
  hint: "Hint",
  hintOf: (a, b) => `Hint ${a} of ${b}`,
  showSolution: "Show solution",
  solutionWarn: "Seeing the solution marks this exercise as studied, not solved. You can still solve it later for points.",
  solutionConfirm: "Show it",
  solution: "Solution",
  explanation: "Why",
  pointsEarned: (n) => `+${n} points`,
  pointsNoHint: "no-hint bonus",
  alreadySolved: "Solved earlier",
  orderHelp: "Use the arrows (or drag) to put the steps in the right order.",
  moveUp: "Move up",
  moveDown: "Move down",
  bugHelp: "Click the line that contains the bug.",
  fillHelp: "Type what belongs in the blank.",
  fillPlaceholder: "your answer",
  runTests: "Run tests",
  running: "Running…",
  loadingPython: "Loading Python (first time only)…",
  testsPassed: (a, b) => `Tests passed ${a}/${b}`,
  expected: "expected",
  got: "got",
  error: "error",
  resetCode: "Reset code",
  wrongLine: "That line is fine. Look again at what each line assumes.",
  selected: "Selected",

  progressTitle: "Your progress",
  progressSub: "Points mark what you have learned, not how long you stayed. Nothing here is compared with anyone else.",
  totalPoints: "Points",
  streak: (n) => (n === 1 ? "1 day" : `${n} days`),
  solvedExercises: "Exercises solved",
  topicsDone: "Topics completed",
  badgesTitle: "Badges",
  milestonesTitle: "Milestones",
  byArea: "By area",
  localNote: "Progress is stored only in this browser (localStorage). Clearing site data, private windows or another device start from zero. There are no accounts, so nothing leaves your computer.",
  resetProgress: "Erase all progress",
  resetConfirm: "Yes, erase everything",
  resetWarn: "This deletes every lesson, exercise, point, streak and project mark saved in this browser. It cannot be undone.",
  resetCancel: "Keep my progress",
  progressEmpty: "Nothing is saved in this browser yet. Solve one exercise and your points, streak and finished lessons will show up here.",
  progressEmptyCta: "Start with the basics",
  recent: "Recently solved",
  nothingYet: "Nothing solved yet. Your first exercise is a few minutes away.",
  pointsRule: "Beginner 10 · Intermediate 20 · Advanced 35 · Expert 50 points per first solve, +50% without hints. Re-solving earns nothing.",

  stage: (n) => `Stage ${n}`,
  pathProgress: (a, b) => `${a} of ${b} done`,
  nextStep: "Next step",
  projectsTitle: "Projects",
  projectsSub: "Bigger builds that combine several topics. Each one is a plan you follow on your own machine, step by step.",
  goal: "Goal",
  requirements: "Requirements",
  technologies: "Technologies",
  steps: "Step by step",
  challenges: "Where people get stuck",
  extensions: "Take it further",
  skills: "Skills you practise",
  builtOn: "Lessons it builds on",
  markProjectDone: "I built it",
  projectDone: "Built",

  tutor: "Tutor",
  tutorTitle: "CS tutor",
  tutorContext: (t) => `Context: ${t}`,
  tutorPlaceholder: "Ask about this lesson, paste code, or describe where you are stuck…",
  tutorSend: "Send",
  tutorOffline: "The AI tutor is not connected on this copy of the site.",
  tutorOfflineBody: "AI answers need a small server that keeps the API key secret, and this static site has none configured. Nothing you type is sent anywhere. Meanwhile, the code explorer can run your Python line by line and show every variable.",
  tutorError: "The tutor could not answer. Check your connection and try again.",
  tutorRate: "Too many questions in a short time. Wait a minute and ask again.",
  tutorSuggestions: ["Explain this topic simply", "Give me a hint, not the answer", "What is the time complexity and why?", "What should I learn next?"],
  tutorClose: "Close tutor",
  tutorThinking: "Thinking…",
  tutorDisclaimer: "The tutor can be wrong. Check its claims against the lesson and by running code.",

  explorerTitle: "Code explorer",
  explorerSub: "Paste Python and watch it run one line at a time: which line executes, what every variable holds, what gets printed, and how functions call each other.",
  explorerRun: "Trace it",
  explorerStructure: "Structure",
  explorerSteps: "Execution",
  explorerVars: "Variables",
  explorerOutput: "Output",
  explorerLine: (n) => `line ${n}`,
  explorerAsk: "Ask the tutor about this code",
  explorerLimit: "Stopped after 400 steps to keep things readable.",
  explorerEmpty: "Write or paste some Python first.",
  explorerExamples: "Examples",
};

const ru: LearnUI = {
  vizLabel: "Пошаговая визуализация",
  randomInput: "Случайные данные",
  resetInput: "Вернуть пример",
  badInput: "Введите целые числа через запятую.",
  badGraph: "Запишите рёбра так: «A B 4, B C 2».",
  arrayInput: "Массив (через запятую)",
  arrayInputSmall: "Массив из чисел 0–20",
  target: "Искомое",
  edges: "Рёбра (A B, …)",
  edgesWeighted: "Рёбра с весами (A B 4, …)",
  source: "Начало",
  targetNode: "Цель",
  dijkstraNegative: "Отрицательные веса ломают Дейкстру — сравните с Беллманом–Фордом.",
  knapsackItems: "Предметы вес:ценность",
  capacity: "Вместимость",
  string1: "Строка A",
  string2: "Строка B",
  coins: "Монеты",
  amount: "Сумма",
  gridRows: "Строки сетки (. свободно, # закрыто)",
  boardSize: "Доска n (4–8)",
  sudokuInput: "Судоку 4×4 (0 = пусто)",
  mazeInput: "Строки лабиринта (. проход, # стена)",
  permItems: "Элементы (до 4)",
  intervals: "Интервалы начало-конец",
  huffmanText: "Текст для кодирования",

  hubKicker: "Атлас информатики",
  hubTitle: "Поймите, как на самом деле работают вычисления.",
  hubSub: "От первой переменной до алгоритмов на графах, объектно-ориентированного проектирования и фреймворков, на которых построены реальные продукты. В каждом уроке — рабочий пример, интерактивная схема и упражнения с проверкой ответа.",
  topicsCount: (n) => `${n} ${plural(n, "тема", "темы", "тем")}`,
  exercisesCount: (n) => `${n} ${plural(n, "упражнение", "упражнения", "упражнений")}`,
  minutes: (n) => `${n} мин`,
  mapTitle: "Карта знаний",
  mapSub: "Все темы и то, на чём они строятся. Выберите тему, чтобы увидеть, что нужно знать до неё и что она открывает.",
  mapHint: "Выберите тему",
  mapNeeds: "Нужно знать",
  mapUnlocks: "Открывает",
  mapOpen: "Открыть урок",
  pathsTitle: "Учебные маршруты",
  pathsSub: "Рекомендуемый порядок прохождения атласа с уже учтёнными зависимостями.",
  continueTitle: "Продолжить с того места, где остановились",
  startHere: "Начать отсюда",
  searchTopics: "Поиск по темам",
  noResults: "По этому запросу тем нет.",
  allAreas: "Все разделы",

  backToAtlas: "Все темы",
  prereqs: "Перед этим",
  noPrereqs: "Без предварительных тем",
  practice: "Практика",
  practiceSub: "Сначала попробуйте сами. Подсказки бесплатны, но уменьшают бонус вдвое; решение всегда доступно.",
  nextUp: "Куда это ведёт",
  completed: "Пройдено",
  topicDone: "Тема пройдена",
  levels: LEVELS.ru,
  complexity: "Сложность",
  case: "Случай",
  time: "Время",
  space: "Память",
  askTutor: "Спросить наставника",
  copy: "Копировать",
  copied: "Скопировано",

  exTypes: { choice: "Выбор ответа", predict: "Предскажите вывод", order: "Расставьте по порядку", bug: "Найдите ошибку", fill: "Допишите код", code: "Напишите код" },
  check: "Проверить",
  tryAgain: "Ещё раз",
  correct: "Верно.",
  notQuite: "Не совсем.",
  hint: "Подсказка",
  hintOf: (a, b) => `Подсказка ${a} из ${b}`,
  showSolution: "Показать решение",
  solutionWarn: "Если посмотреть решение, упражнение будет отмечено как изученное, а не решённое. Решить его ради очков можно и позже.",
  solutionConfirm: "Показать",
  solution: "Решение",
  explanation: "Почему",
  pointsEarned: (n) => `+${n} ${plural(n, "очко", "очка", "очков")}`,
  pointsNoHint: "бонус без подсказок",
  alreadySolved: "Уже решено",
  orderHelp: "Стрелками (или перетаскиванием) расставьте шаги в правильном порядке.",
  moveUp: "Выше",
  moveDown: "Ниже",
  bugHelp: "Нажмите на строку, в которой ошибка.",
  fillHelp: "Впишите, что должно стоять на месте пропуска.",
  fillPlaceholder: "ваш ответ",
  runTests: "Запустить тесты",
  running: "Выполняется…",
  loadingPython: "Загружаем Python (только в первый раз)…",
  testsPassed: (a, b) => `Пройдено тестов ${a}/${b}`,
  expected: "ожидалось",
  got: "получено",
  error: "ошибка",
  resetCode: "Сбросить код",
  wrongLine: "Эта строка в порядке. Посмотрите ещё раз, что предполагает каждая строка.",
  selected: "Выбрано",

  progressTitle: "Ваш прогресс",
  progressSub: "Очки отмечают то, чему вы научились, а не время на сайте. Здесь никто ни с кем не сравнивается.",
  totalPoints: "Очки",
  streak: (n) => `${n} ${plural(n, "день", "дня", "дней")}`,
  solvedExercises: "Решено упражнений",
  topicsDone: "Пройдено тем",
  badgesTitle: "Значки",
  milestonesTitle: "Этапы",
  byArea: "По разделам",
  localNote: "Прогресс хранится только в этом браузере (localStorage). Очистка данных сайта, приватное окно или другое устройство начинают с нуля. Аккаунтов нет, поэтому ничего не покидает ваш компьютер.",
  resetProgress: "Стереть весь прогресс",
  resetConfirm: "Да, стереть всё",
  resetWarn: "Будут удалены все уроки, упражнения, очки, серия дней и отметки проектов, сохранённые в этом браузере. Отменить это нельзя.",
  resetCancel: "Оставить прогресс",
  progressEmpty: "В этом браузере пока ничего не сохранено. Реши одно упражнение — и здесь появятся очки, серия и пройденные уроки.",
  progressEmptyCta: "Начать с основ",
  recent: "Недавно решено",
  nothingYet: "Пока ничего не решено. До первого упражнения — пара минут.",
  pointsRule: "Начальный 10 · Средний 20 · Продвинутый 35 · Эксперт 50 очков за первое решение, +50% без подсказок. Повторное решение очков не даёт.",

  stage: (n) => `Этап ${n}`,
  pathProgress: (a, b) => `Пройдено ${a} из ${b}`,
  nextStep: "Следующий шаг",
  projectsTitle: "Проекты",
  projectsSub: "Крупные задачи, объединяющие несколько тем. Каждая — пошаговый план, который вы выполняете на своём компьютере.",
  goal: "Цель",
  requirements: "Требования",
  technologies: "Технологии",
  steps: "Шаг за шагом",
  challenges: "Где обычно застревают",
  extensions: "Что добавить дальше",
  skills: "Какие навыки тренируются",
  builtOn: "На каких уроках основан",
  markProjectDone: "Я это сделал",
  projectDone: "Сделано",

  tutor: "Наставник",
  tutorTitle: "Наставник по информатике",
  tutorContext: (t) => `Контекст: ${t}`,
  tutorPlaceholder: "Спросите об уроке, вставьте код или опишите, где застряли…",
  tutorSend: "Отправить",
  tutorOffline: "ИИ-наставник не подключён в этой копии сайта.",
  tutorOfflineBody: "Для ответов ИИ нужен небольшой сервер, который хранит API-ключ в секрете, а у этого статического сайта он не настроен. Ничего из введённого никуда не отправляется. А пока «Разбор кода» может выполнить ваш Python построчно и показать все переменные.",
  tutorError: "Наставник не смог ответить. Проверьте соединение и попробуйте снова.",
  tutorRate: "Слишком много вопросов за короткое время. Подождите минуту.",
  tutorSuggestions: ["Объясни эту тему простыми словами", "Дай подсказку, а не ответ", "Какая здесь временная сложность и почему?", "Что изучать дальше?"],
  tutorClose: "Закрыть наставника",
  tutorThinking: "Думаю…",
  tutorDisclaimer: "Наставник может ошибаться. Сверяйтесь с уроком и проверяйте утверждения запуском кода.",

  explorerTitle: "Разбор кода",
  explorerSub: "Вставьте Python и смотрите, как он выполняется по одной строке: какая строка работает, что лежит в каждой переменной, что печатается и как функции вызывают друг друга.",
  explorerRun: "Проследить",
  explorerStructure: "Структура",
  explorerSteps: "Выполнение",
  explorerVars: "Переменные",
  explorerOutput: "Вывод",
  explorerLine: (n) => `строка ${n}`,
  explorerAsk: "Спросить наставника об этом коде",
  explorerLimit: "Остановлено после 400 шагов, чтобы не потеряться.",
  explorerEmpty: "Сначала напишите или вставьте код на Python.",
  explorerExamples: "Примеры",
};

const ka: LearnUI = {
  vizLabel: "ნაბიჯ-ნაბიჯ ვიზუალიზაცია",
  randomInput: "შემთხვევითი მონაცემები",
  resetInput: "მაგალითის დაბრუნება",
  badInput: "ჩაწერეთ მთელი რიცხვები მძიმით.",
  badGraph: "წიბოები ასე ჩაწერეთ: „A B 4, B C 2“.",
  arrayInput: "მასივი (მძიმით)",
  arrayInputSmall: "მასივი 0–20 რიცხვებით",
  target: "საძიებელი",
  edges: "წიბოები (A B, …)",
  edgesWeighted: "წიბოები წონებით (A B 4, …)",
  source: "საწყისი",
  targetNode: "დანიშნულება",
  dijkstraNegative: "უარყოფითი წონები დეიქსტრას არღვევს — შეადარეთ ბელმან–ფორდს.",
  knapsackItems: "ნივთები წონა:ღირებულება",
  capacity: "ტევადობა",
  string1: "სტრიქონი A",
  string2: "სტრიქონი B",
  coins: "მონეტები",
  amount: "თანხა",
  gridRows: "ბადის სტრიქონები (. ღია, # დაკეტილი)",
  boardSize: "დაფა n (4–8)",
  sudokuInput: "4×4 სუდოკუ (0 = ცარიელი)",
  mazeInput: "ლაბირინთის სტრიქონები (. გასასვლელი, # კედელი)",
  permItems: "ელემენტები (4-მდე)",
  intervals: "ინტერვალები დასაწყისი-დასასრული",
  huffmanText: "დასაშიფრი ტექსტი",

  hubKicker: "კომპიუტერული მეცნიერების ატლასი",
  hubTitle: "გაიგეთ, როგორ მუშაობს გამოთვლები სინამდვილეში.",
  hubSub: "პირველი ცვლადიდან გრაფის ალგორითმებამდე, ობიექტზე ორიენტირებულ დიზაინამდე და იმ ფრეიმვორკებამდე, რომლებზეც რეალური პროდუქტებია აგებული. ყოველ გაკვეთილში არის მომუშავე მაგალითი, ინტერაქტიული სქემა და სავარჯიშოები პასუხის შემოწმებით.",
  topicsCount: (n) => `${n} თემა`,
  exercisesCount: (n) => `${n} სავარჯიშო`,
  minutes: (n) => `${n} წთ`,
  mapTitle: "ცოდნის რუკა",
  mapSub: "ყველა თემა და ის, რაზეც ისინი დგას. აირჩიეთ თემა, რომ ნახოთ, რა უნდა იცოდეთ მანამდე და რას ხსნის ის.",
  mapHint: "აირჩიეთ თემა",
  mapNeeds: "საჭიროა",
  mapUnlocks: "ხსნის",
  mapOpen: "გაკვეთილის გახსნა",
  pathsTitle: "სასწავლო გზები",
  pathsSub: "ატლასის გავლის რეკომენდებული რიგი, დამოკიდებულებები უკვე გათვალისწინებულია.",
  continueTitle: "განაგრძეთ იქიდან, სადაც გაჩერდით",
  startHere: "დაიწყეთ აქედან",
  searchTopics: "თემების ძიება",
  noResults: "ამ ძიებას არცერთი თემა არ ემთხვევა.",
  allAreas: "ყველა განყოფილება",

  backToAtlas: "ყველა თემა",
  prereqs: "მანამდე",
  noPrereqs: "წინაპირობის გარეშე",
  practice: "პრაქტიკა",
  practiceSub: "ჯერ თავად სცადეთ. მინიშნებები უფასოა, მაგრამ ბონუსს ორჯერ ამცირებს; ამოხსნა ყოველთვის ხელმისაწვდომია.",
  nextUp: "სად მიგიყვანთ",
  completed: "გავლილია",
  topicDone: "თემა გავლილია",
  levels: LEVELS.ka,
  complexity: "სირთულე",
  case: "შემთხვევა",
  time: "დრო",
  space: "მეხსიერება",
  askTutor: "ჰკითხეთ დამრიგებელს",
  copy: "კოპირება",
  copied: "დაკოპირდა",

  exTypes: { choice: "არჩევითი პასუხი", predict: "გამოიცანით გამონატანი", order: "დაალაგეთ რიგით", bug: "იპოვეთ შეცდომა", fill: "დაასრულეთ კოდი", code: "დაწერეთ კოდი" },
  check: "შემოწმება",
  tryAgain: "კიდევ სცადეთ",
  correct: "სწორია.",
  notQuite: "ზუსტად არა.",
  hint: "მინიშნება",
  hintOf: (a, b) => `მინიშნება ${a} / ${b}`,
  showSolution: "ამოხსნის ჩვენება",
  solutionWarn: "ამოხსნის ნახვის შემდეგ სავარჯიშო შესწავლილად აღინიშნება და არა ამოხსნილად. ქულებისთვის მისი ამოხსნა მოგვიანებითაც შეგიძლიათ.",
  solutionConfirm: "ჩვენება",
  solution: "ამოხსნა",
  explanation: "რატომ",
  pointsEarned: (n) => `+${n} ქულა`,
  pointsNoHint: "ბონუსი მინიშნებების გარეშე",
  alreadySolved: "ადრე ამოხსნილი",
  orderHelp: "ისრებით (ან გადათრევით) დაალაგეთ ნაბიჯები სწორი რიგით.",
  moveUp: "ზემოთ",
  moveDown: "ქვემოთ",
  bugHelp: "დააჭირეთ სტრიქონს, რომელშიც შეცდომაა.",
  fillHelp: "ჩაწერეთ, რა უნდა იდგეს გამოტოვებულ ადგილას.",
  fillPlaceholder: "თქვენი პასუხი",
  runTests: "ტესტების გაშვება",
  running: "სრულდება…",
  loadingPython: "Python იტვირთება (მხოლოდ პირველად)…",
  testsPassed: (a, b) => `გავლილი ტესტები ${a}/${b}`,
  expected: "მოსალოდნელი",
  got: "მიღებული",
  error: "შეცდომა",
  resetCode: "კოდის აღდგენა",
  wrongLine: "ეს სტრიქონი რიგზეა. კიდევ ერთხელ ნახეთ, რას ვარაუდობს თითოეული სტრიქონი.",
  selected: "არჩეულია",

  progressTitle: "თქვენი პროგრესი",
  progressSub: "ქულები აღნიშნავს იმას, რაც ისწავლეთ, და არა საიტზე გატარებულ დროს. აქ არავის ვადარებთ არავის.",
  totalPoints: "ქულები",
  streak: (n) => `${n} დღე`,
  solvedExercises: "ამოხსნილი სავარჯიშოები",
  topicsDone: "გავლილი თემები",
  badgesTitle: "სამკერდე ნიშნები",
  milestonesTitle: "ეტაპები",
  byArea: "განყოფილებების მიხედვით",
  localNote: "პროგრესი მხოლოდ ამ ბრაუზერში ინახება (localStorage). საიტის მონაცემების წაშლა, პირადი ფანჯარა ან სხვა მოწყობილობა ნულიდან იწყება. ანგარიშები არ არის, ამიტომ თქვენი კომპიუტერიდან არაფერი გადის.",
  resetProgress: "მთელი პროგრესის წაშლა",
  resetConfirm: "დიახ, ყველაფრის წაშლა",
  resetWarn: "წაიშლება ამ ბრაუზერში შენახული ყველა გაკვეთილი, სავარჯიშო, ქულა, სერია და პროექტის ნიშანი. ამის გაუქმება შეუძლებელია.",
  resetCancel: "პროგრესის დატოვება",
  progressEmpty: "ამ ბრაუზერში ჯერ არაფერია შენახული. ამოხსენი ერთი სავარჯიშო და აქ გამოჩნდება ქულები, სერია და დასრულებული გაკვეთილები.",
  progressEmptyCta: "საფუძვლებით დაწყება",
  recent: "ბოლოს ამოხსნილი",
  nothingYet: "ჯერ არაფერია ამოხსნილი. პირველ სავარჯიშომდე რამდენიმე წუთია.",
  pointsRule: "დამწყები 10 · საშუალო 20 · მოწინავე 35 · ექსპერტი 50 ქულა პირველ ამოხსნაზე, +50% მინიშნებების გარეშე. განმეორებითი ამოხსნა ქულას არ იძლევა.",

  stage: (n) => `ეტაპი ${n}`,
  pathProgress: (a, b) => `გავლილია ${a} / ${b}`,
  nextStep: "შემდეგი ნაბიჯი",
  projectsTitle: "პროექტები",
  projectsSub: "უფრო დიდი ამოცანები, რომლებიც რამდენიმე თემას აერთიანებს. თითოეული ნაბიჯ-ნაბიჯ გეგმაა, რომელსაც საკუთარ კომპიუტერზე ასრულებთ.",
  goal: "მიზანი",
  requirements: "მოთხოვნები",
  technologies: "ტექნოლოგიები",
  steps: "ნაბიჯ-ნაბიჯ",
  challenges: "სად იჭედებიან ხოლმე",
  extensions: "რა დავამატოთ შემდეგ",
  skills: "რა უნარებს ავარჯიშებთ",
  builtOn: "რომელ გაკვეთილებს ეყრდნობა",
  markProjectDone: "ავაწყვე",
  projectDone: "აწყობილია",

  tutor: "დამრიგებელი",
  tutorTitle: "კომპიუტერული მეცნიერების დამრიგებელი",
  tutorContext: (t) => `კონტექსტი: ${t}`,
  tutorPlaceholder: "იკითხეთ გაკვეთილზე, ჩასვით კოდი ან აღწერეთ, სად გაიჭედეთ…",
  tutorSend: "გაგზავნა",
  tutorOffline: "AI დამრიგებელი საიტის ამ ასლზე დაკავშირებული არ არის.",
  tutorOfflineBody: "AI პასუხებს სჭირდება პატარა სერვერი, რომელიც API გასაღებს საიდუმლოდ ინახავს, ამ სტატიკურ საიტზე კი ის არ არის მორგებული. აკრეფილი არაფერი იგზავნება. მანამდე „კოდის მიმომხილველს“ შეუძლია თქვენი Python სტრიქონ-სტრიქონ შეასრულოს და ყველა ცვლადი აჩვენოს.",
  tutorError: "დამრიგებელმა ვერ უპასუხა. შეამოწმეთ კავშირი და სცადეთ თავიდან.",
  tutorRate: "მოკლე დროში მეტისმეტად ბევრი კითხვაა. დაელოდეთ ერთ წუთს.",
  tutorSuggestions: ["ეს თემა მარტივად ამიხსენი", "მინიშნება მომეცი და არა პასუხი", "რა დროითი სირთულეა და რატომ?", "რა ვისწავლო შემდეგ?"],
  tutorClose: "დამრიგებლის დახურვა",
  tutorThinking: "ვფიქრობ…",
  tutorDisclaimer: "დამრიგებელი შეიძლება შეცდეს. მისი მტკიცებები გაკვეთილს შეადარეთ და კოდის გაშვებით შეამოწმეთ.",

  explorerTitle: "კოდის მიმომხილველი",
  explorerSub: "ჩასვით Python და უყურეთ, როგორ სრულდება სტრიქონ-სტრიქონ: რომელი სტრიქონი მუშაობს, რა დევს თითოეულ ცვლადში, რა იბეჭდება და როგორ იძახებენ ფუნქციები ერთმანეთს.",
  explorerRun: "მიკვლევა",
  explorerStructure: "სტრუქტურა",
  explorerSteps: "შესრულება",
  explorerVars: "ცვლადები",
  explorerOutput: "გამონატანი",
  explorerLine: (n) => `სტრიქონი ${n}`,
  explorerAsk: "ამ კოდზე დამრიგებელს ჰკითხეთ",
  explorerLimit: "400 ნაბიჯის შემდეგ შეჩერდა, რომ არ დაიკარგოთ.",
  explorerEmpty: "ჯერ დაწერეთ ან ჩასვით Python კოდი.",
  explorerExamples: "მაგალითები",
};

function plural(n: number, one: string, few: string, many: string) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

export const UI: Record<Lang, LearnUI> = { en, ru, ka };

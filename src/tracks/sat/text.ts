import type { Lang } from "../../i18n/strings";
import type { Domain } from "./types";

export interface SatText {
  eyebrow: string;
  intro: string;
  domains: Record<Domain, string>;
  domainBlurb: Record<Domain, string>;
  stats: { answered: string; accuracy: string; flagged: string };
  mastery: {
    title: string;
    sub: string;
    overall: string;
    none: string;
    tried: (a: number, b: number) => string;
    practise: string;
    mapLabel: string;
    open: (n: string) => string;
  };
  setup: {
    title: string;
    sub: string;
    domain: string;
    all: string;
    difficulty: string;
    diff: [string, string, string, string];
    count: string;
    timed: string;
    timedHint: (min: number) => string;
    untimedHint: string;
    available: (n: number) => string;
    none: string;
    start: string;
  };
  review: {
    title: string;
    sub: string;
    empty: string;
    flaggedTitle: string;
    flaggedEmpty: string;
    open: string;
    practise: string;
    clear: string;
    clearConfirm: string;
  };
  q: {
    of: (a: number, b: number) => string;
    difficulty: (d: number) => string;
    choices: string;
    check: string;
    next: string;
    finish: string;
    correct: string;
    incorrect: string;
    answerIs: (a: string) => string;
    solution: string;
    fast: string;
    flag: string;
    unflag: string;
    gridLabel: string;
    gridHint: string;
    gridInvalid: string;
    keys: string;
    figure: string;
    figureKinds: Record<"plot" | "scatter" | "triangle" | "circle" | "dots" | "table", string>;
  };
  session: {
    exit: string;
    pause: string;
    resume: string;
    paused: string;
    timeLeft: string;
    elapsed: string;
    timeUp: string;
    progress: string;
  };
  summary: {
    title: string;
    score: string;
    accuracy: string;
    totalTime: string;
    avg: string;
    timePer: string;
    pace: string;
    byDomain: string;
    each: string;
    again: string;
    dashboard: string;
    skipped: string;
    chartLabel: string;
  };
  single: {
    mode: string;
    yourLast: (a: string) => string;
    notTried: string;
    retry: string;
    prev: string;
    next: string;
    missing: string;
    back: string;
  };
}

const en: SatText = {
  eyebrow: "Track 3 of 3",
  intro:
    "Forty questions I wrote myself in the style of the digital SAT. Each one has a worked solution, and the faster way when there is one.",
  domains: {
    algebra: "Algebra",
    advanced: "Advanced math",
    psda: "Problem-solving and data analysis",
    geometry: "Geometry and trigonometry",
  },
  domainBlurb: {
    algebra: "Linear equations, inequalities, systems and lines",
    advanced: "Quadratics, exponentials, polynomials and functions",
    psda: "Ratios, percentages, statistics and probability",
    geometry: "Triangles, trigonometry, circles and volume",
  },
  stats: { answered: "Answers checked", accuracy: "Overall accuracy", flagged: "Flagged" },
  mastery: {
    title: "Where you stand",
    sub: "Each ring is one domain. It fills with your accuracy across every answer you have checked.",
    overall: "overall",
    none: "No answers yet",
    tried: (a, b) => `${a} of ${b} questions tried`,
    practise: "Practise this domain",
    mapLabel: "Accuracy by domain",
    open: (n) => `Open question ${n}`,
  },
  setup: {
    title: "Set up a practice round",
    sub: "Pick what to practise. Questions come in random order.",
    domain: "Domain",
    all: "All domains",
    difficulty: "Difficulty",
    diff: ["Any", "Easy", "Medium", "Hard"],
    count: "Questions",
    timed: "Timed, at SAT pace",
    timedHint: (m) => `About 95 seconds per question, ${m} minutes in total.`,
    untimedHint: "No clock. Your time per question is still recorded.",
    available: (n) => (n === 1 ? "1 question matches" : `${n} questions match`),
    none: "No questions match. Widen the filters.",
    start: "Start practice",
  },
  review: {
    title: "Review mistakes",
    sub: "Questions whose last answer was wrong.",
    empty: "Nothing to review yet. Wrong answers collect here so you can come back to them.",
    flaggedTitle: "Flagged for review",
    flaggedEmpty: "Flag a question during practice and it appears here.",
    open: "Review",
    practise: "Practise my mistakes",
    clear: "Clear my progress",
    clearConfirm: "Press again to clear everything",
  },
  q: {
    of: (a, b) => `Question ${a} of ${b}`,
    difficulty: (d) => `Difficulty ${d} of 3`,
    choices: "Answer choices",
    check: "Check answer",
    next: "Next question",
    finish: "See my results",
    correct: "Correct.",
    incorrect: "Not quite.",
    answerIs: (a) => `The answer is ${a}.`,
    solution: "Worked solution",
    fast: "Fast way",
    flag: "Flag for review",
    unflag: "Flagged",
    gridLabel: "Your answer",
    gridHint: "Enter an integer, a decimal or a fraction such as 7/2.",
    gridInvalid: "Use digits with one decimal point or one fraction bar, for example -3.5 or 7/2.",
    keys: "Keys: A to D or 1 to 4 to choose, Enter to check and continue.",
    figure: "Figure",
    figureKinds: {
      plot: "Graph in the xy-plane",
      scatter: "Scatterplot with a line of best fit",
      triangle: "Right triangle with labelled sides",
      circle: "Circle with a central angle",
      dots: "Dot plot of the data",
      table: "Two-way table",
    },
  },
  session: {
    exit: "End session",
    pause: "Pause",
    resume: "Resume",
    paused: "Paused. The question is hidden while the clock is stopped.",
    timeLeft: "Time left",
    elapsed: "On this question",
    timeUp: "Time is up. Here is how the round went.",
    progress: "Progress through the round",
  },
  summary: {
    title: "Round complete",
    score: "Score",
    accuracy: "Accuracy",
    totalTime: "Total time",
    avg: "Average per question",
    timePer: "Time per question",
    pace: "SAT pace, 95 s",
    byDomain: "Accuracy by domain",
    each: "Review each question",
    again: "Practise again",
    dashboard: "Back to the dashboard",
    skipped: "Not answered",
    chartLabel: "Seconds spent on each question, with the 95 second SAT pace marked",
  },
  single: {
    mode: "Review mode",
    yourLast: (a) => `Your last answer: ${a}`,
    notTried: "You have not answered this one yet.",
    retry: "Try it again",
    prev: "Previous question",
    next: "Next question",
    missing: "There is no question with this number.",
    back: "SAT dashboard",
  },
};

const ru: SatText = {
  eyebrow: "Раздел 3 из 3",
  intro:
    "Сорок задач, которые я написал сам в стиле цифрового SAT. У каждой есть подробное решение, а где можно — и быстрый способ.",
  domains: {
    algebra: "Алгебра",
    advanced: "Продвинутая математика",
    psda: "Задачи и анализ данных",
    geometry: "Геометрия и тригонометрия",
  },
  domainBlurb: {
    algebra: "Линейные уравнения, неравенства, системы и прямые",
    advanced: "Квадратные и показательные функции, многочлены",
    psda: "Отношения, проценты, статистика и вероятность",
    geometry: "Треугольники, тригонометрия, окружности и объём",
  },
  stats: { answered: "Проверено ответов", accuracy: "Общая точность", flagged: "Отмечено" },
  mastery: {
    title: "Где вы сейчас",
    sub: "Каждое кольцо — один раздел. Оно заполняется вашей точностью по всем проверенным ответам.",
    overall: "в среднем",
    none: "Ответов пока нет",
    tried: (a, b) => `Решено ${a} из ${b}`,
    practise: "Тренировать раздел",
    mapLabel: "Точность по разделам",
    open: (n) => `Открыть задачу ${n}`,
  },
  setup: {
    title: "Настройте тренировку",
    sub: "Выберите, что тренировать. Задачи идут в случайном порядке.",
    domain: "Раздел",
    all: "Все разделы",
    difficulty: "Сложность",
    diff: ["Любая", "Лёгкая", "Средняя", "Трудная"],
    count: "Задач",
    timed: "На время, в темпе SAT",
    timedHint: (m) => `Около 95 секунд на задачу, всего ${m} мин.`,
    untimedHint: "Без таймера. Время на каждую задачу всё равно записывается.",
    available: (n) => `Подходящих задач: ${n}`,
    none: "Ни одна задача не подходит. Ослабьте фильтры.",
    start: "Начать тренировку",
  },
  review: {
    title: "Работа над ошибками",
    sub: "Задачи, в которых последний ответ был неверным.",
    empty: "Пока нечего разбирать. Неверные ответы собираются здесь, чтобы к ним можно было вернуться.",
    flaggedTitle: "Отмеченные",
    flaggedEmpty: "Отметьте задачу во время тренировки, и она появится здесь.",
    open: "Разобрать",
    practise: "Прорешать ошибки",
    clear: "Сбросить прогресс",
    clearConfirm: "Нажмите ещё раз, чтобы всё удалить",
  },
  q: {
    of: (a, b) => `Задача ${a} из ${b}`,
    difficulty: (d) => `Сложность ${d} из 3`,
    choices: "Варианты ответа",
    check: "Проверить",
    next: "Следующая задача",
    finish: "Посмотреть результат",
    correct: "Верно.",
    incorrect: "Не совсем.",
    answerIs: (a) => `Правильный ответ: ${a}.`,
    solution: "Решение",
    fast: "Быстрый способ",
    flag: "Отметить",
    unflag: "Отмечено",
    gridLabel: "Ваш ответ",
    gridHint: "Введите целое число, десятичную дробь или дробь вида 7/2.",
    gridInvalid: "Используйте цифры и одну запятую или одну черту дроби, например -3,5 или 7/2.",
    keys: "Клавиши: A–D или 1–4 — выбор, Enter — проверить и дальше.",
    figure: "Рисунок",
    figureKinds: {
      plot: "График на координатной плоскости",
      scatter: "Диаграмма рассеяния с линией тренда",
      triangle: "Прямоугольный треугольник с подписанными сторонами",
      circle: "Окружность с центральным углом",
      dots: "Точечная диаграмма данных",
      table: "Таблица сопряжённости",
    },
  },
  session: {
    exit: "Завершить",
    pause: "Пауза",
    resume: "Продолжить",
    paused: "Пауза. Пока таймер стоит, задача скрыта.",
    timeLeft: "Осталось",
    elapsed: "На этой задаче",
    timeUp: "Время вышло. Вот как прошла тренировка.",
    progress: "Прогресс тренировки",
  },
  summary: {
    title: "Тренировка завершена",
    score: "Результат",
    accuracy: "Точность",
    totalTime: "Общее время",
    avg: "В среднем на задачу",
    timePer: "Время на каждую задачу",
    pace: "Темп SAT, 95 с",
    byDomain: "Точность по разделам",
    each: "Разбор каждой задачи",
    again: "Ещё раз",
    dashboard: "Вернуться к разделу",
    skipped: "Без ответа",
    chartLabel: "Секунды на каждую задачу, отмечен темп SAT 95 секунд",
  },
  single: {
    mode: "Режим разбора",
    yourLast: (a) => `Ваш последний ответ: ${a}`,
    notTried: "Вы ещё не отвечали на эту задачу.",
    retry: "Решить заново",
    prev: "Предыдущая задача",
    next: "Следующая задача",
    missing: "Задачи с таким номером нет.",
    back: "К разделу SAT",
  },
};

const ka: SatText = {
  eyebrow: "განყოფილება 3 / 3",
  intro:
    "ორმოცი ამოცანა, რომლებიც თავად დავწერე ციფრული SAT-ის სტილში. თითოეულს აქვს დეტალური ამოხსნა, ხოლო სადაც შესაძლებელია, სწრაფი გზაც.",
  domains: {
    algebra: "ალგებრა",
    advanced: "რთული მათემატიკა",
    psda: "ამოცანები და მონაცემთა ანალიზი",
    geometry: "გეომეტრია და ტრიგონომეტრია",
  },
  domainBlurb: {
    algebra: "წრფივი განტოლებები, უტოლობები, სისტემები და წრფეები",
    advanced: "კვადრატული და მაჩვენებლიანი ფუნქციები, მრავალწევრები",
    psda: "შეფარდებები, პროცენტები, სტატისტიკა და ალბათობა",
    geometry: "სამკუთხედები, ტრიგონომეტრია, წრეწირები და მოცულობა",
  },
  stats: { answered: "შემოწმებული პასუხები", accuracy: "საერთო სიზუსტე", flagged: "მონიშნული" },
  mastery: {
    title: "სად ხართ ახლა",
    sub: "ყოველი რგოლი ერთი განყოფილებაა. ის ივსება თქვენი სიზუსტით ყველა შემოწმებულ პასუხზე.",
    overall: "საშუალოდ",
    none: "პასუხები ჯერ არ არის",
    tried: (a, b) => `ნაცადია ${a} / ${b}`,
    practise: "ამ განყოფილების ვარჯიში",
    mapLabel: "სიზუსტე განყოფილებების მიხედვით",
    open: (n) => `ამოცანა ${n}-ის გახსნა`,
  },
  setup: {
    title: "ვარჯიშის მომზადება",
    sub: "აირჩიეთ, რისი ვარჯიში გსურთ. ამოცანები შემთხვევითი რიგით მოდის.",
    domain: "განყოფილება",
    all: "ყველა განყოფილება",
    difficulty: "სირთულე",
    diff: ["ნებისმიერი", "მარტივი", "საშუალო", "რთული"],
    count: "ამოცანები",
    timed: "დროზე, SAT-ის ტემპით",
    timedHint: (m) => `დაახლოებით 95 წამი თითო ამოცანაზე, სულ ${m} წუთი.`,
    untimedHint: "ტაიმერის გარეშე. თითო ამოცანაზე დახარჯული დრო მაინც ინახება.",
    available: (n) => `შესაფერისი ამოცანები: ${n}`,
    none: "არცერთი ამოცანა არ შეესაბამება. შეარბილეთ ფილტრები.",
    start: "ვარჯიშის დაწყება",
  },
  review: {
    title: "შეცდომებზე მუშაობა",
    sub: "ამოცანები, რომლებზეც ბოლო პასუხი მცდარი იყო.",
    empty: "განსახილველი ჯერ არაფერია. მცდარი პასუხები აქ გროვდება, რომ მათ დაუბრუნდეთ.",
    flaggedTitle: "მონიშნული ამოცანები",
    flaggedEmpty: "ვარჯიშისას მონიშნეთ ამოცანა და ის აქ გამოჩნდება.",
    open: "განხილვა",
    practise: "შეცდომების ხელახლა ამოხსნა",
    clear: "პროგრესის წაშლა",
    clearConfirm: "ყველაფრის წასაშლელად კიდევ ერთხელ დააჭირეთ",
  },
  q: {
    of: (a, b) => `ამოცანა ${a} / ${b}`,
    difficulty: (d) => `სირთულე ${d} / 3`,
    choices: "სავარაუდო პასუხები",
    check: "შემოწმება",
    next: "შემდეგი ამოცანა",
    finish: "შედეგების ნახვა",
    correct: "სწორია.",
    incorrect: "არც ისე.",
    answerIs: (a) => `სწორი პასუხია ${a}.`,
    solution: "ამოხსნა",
    fast: "სწრაფი გზა",
    flag: "მონიშვნა",
    unflag: "მონიშნულია",
    gridLabel: "თქვენი პასუხი",
    gridHint: "შეიყვანეთ მთელი რიცხვი, ათწილადი ან წილადი, მაგალითად 7/2.",
    gridInvalid: "გამოიყენეთ ციფრები და ერთი მძიმე ან ერთი წილადის ხაზი, მაგალითად -3,5 ან 7/2.",
    keys: "კლავიშები: A–D ან 1–4 არჩევისთვის, Enter შემოწმებისა და გაგრძელებისთვის.",
    figure: "ნახაზი",
    figureKinds: {
      plot: "გრაფიკი საკოორდინატო სიბრტყეზე",
      scatter: "გაფანტვის დიაგრამა საუკეთესო მიახლოების წრფით",
      triangle: "მართკუთხა სამკუთხედი მონიშნული გვერდებით",
      circle: "წრეწირი ცენტრალური კუთხით",
      dots: "მონაცემების წერტილოვანი დიაგრამა",
      table: "ორმხრივი ცხრილი",
    },
  },
  session: {
    exit: "დასრულება",
    pause: "პაუზა",
    resume: "გაგრძელება",
    paused: "პაუზა. სანამ ტაიმერი გაჩერებულია, ამოცანა დამალულია.",
    timeLeft: "დარჩა",
    elapsed: "ამ ამოცანაზე",
    timeUp: "დრო ამოიწურა. აი, როგორ ჩაიარა ვარჯიშმა.",
    progress: "ვარჯიშის პროგრესი",
  },
  summary: {
    title: "ვარჯიში დასრულდა",
    score: "შედეგი",
    accuracy: "სიზუსტე",
    totalTime: "სულ დრო",
    avg: "საშუალოდ ამოცანაზე",
    timePer: "დრო თითო ამოცანაზე",
    pace: "SAT-ის ტემპი, 95 წმ",
    byDomain: "სიზუსტე განყოფილებების მიხედვით",
    each: "თითოეული ამოცანის განხილვა",
    again: "კიდევ ერთხელ",
    dashboard: "განყოფილებაში დაბრუნება",
    skipped: "უპასუხოდ",
    chartLabel: "თითო ამოცანაზე დახარჯული წამები, მონიშნულია SAT-ის 95-წამიანი ტემპი",
  },
  single: {
    mode: "განხილვის რეჟიმი",
    yourLast: (a) => `თქვენი ბოლო პასუხი: ${a}`,
    notTried: "ამ ამოცანაზე ჯერ არ გიპასუხიათ.",
    retry: "ხელახლა ცდა",
    prev: "წინა ამოცანა",
    next: "შემდეგი ამოცანა",
    missing: "ამ ნომრით ამოცანა არ არსებობს.",
    back: "SAT-ის განყოფილება",
  },
};

export const SAT_TEXT: Record<Lang, SatText> = { en, ru, ka };

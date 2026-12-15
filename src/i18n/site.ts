import type { Lang } from "./strings";

/** Site-level copy for the three tracks (home, navigation, track intros). */
export interface SiteText {
  brand: string;
  loading: string;
  loadFailed: string;
  retry: string;
  menu: string;
  groups: { learn: string; tools: string };
  heroTitle: string;
  heroSub: string;
  heroCta: string;
  by: string;
  nav: { home: string; algorithms: string; python: string; sat: string; learn: string; paths: string; projects: string; progress: string; explore: string; practice: string };
  tracksTitle: string;
  tracksSub: string;
  tracks: Record<
    "algorithms" | "python" | "sat",
    { title: string; body: string; meta: string; cta: string }
  >;
  algorithmsIntro: { title: string; body: string };
  pythonCode: string;
  showCode: string;
  hideCode: string;
  copy: string;
  copied: string;
  why: { title: string; body: string };
}

const en: SiteText = {
  brand: "Algorithm Atlas",
  loading: "Loading…", loadFailed: "This page did not load. Check the connection and try again.", retry: "Try again", menu: "Menu", groups: { learn: "Learn", tools: "Tools" },
  heroTitle: "Math and code, one algorithm at a time.",
  heroSub:
    "SAT math practice, Python problems that run right in your browser, and interactive algorithms you can watch, play and try to beat. Made by a high-school student in Tbilisi.",
  heroCta: "Choose a track",
  by: "A project by David Gagnidze, Tbilisi",
  nav: { home: "Home", algorithms: "Algorithms", python: "Python", sat: "SAT Math", learn: "Learn", paths: "Paths", projects: "Projects", progress: "Progress", explore: "Code explorer", practice: "Practice" },
  tracksTitle: "Three ways in",
  tracksSub: "Each track stands on its own. Progress is saved in your browser, no account needed.",
  tracks: {
    algorithms: {
      title: "Algorithms",
      body: "Six classic algorithms, each stated precisely: graphs, shortest paths, dynamic programming, flows, clustering and matching. Watch every step, then try to beat it.",
      meta: "6 algorithms with interactive models and Python code",
      cta: "Open the algorithms",
    },
    python: {
      title: "Python",
      body: "Write real Python in the browser. Each problem has hidden tests, hints and a model solution with an explanation of its complexity.",
      meta: "Problems from first loops to graphs",
      cta: "Start coding",
    },
    sat: {
      title: "SAT Math",
      body: "Original practice questions across the four SAT math domains, with worked solutions, a timer and a record of what you get wrong.",
      meta: "Algebra, advanced math, data, geometry",
      cta: "Practise SAT",
    },
  },
  algorithmsIntro: {
    title: "Algorithms you can touch",
    body: "Each algorithm starts with a precise problem statement, then lets you watch it step by step, solve the instance by hand, and compare. The Python code is under each one.",
  },
  pythonCode: "Python code",
  showCode: "Show the Python code",
  hideCode: "Hide the code",
  copy: "Copy",
  copied: "Copied",
  why: {
    title: "Why this exists",
    body: "Textbooks show algorithms as finished code. I wanted a place where you can see each step, break things, and connect the math to problems that matter.",
  },
};

const ru: SiteText = {
  brand: "Algorithm Atlas",
  loading: "Загрузка…", loadFailed: "Страница не загрузилась. Проверьте соединение и попробуйте ещё раз.", retry: "Попробовать снова", menu: "Меню", groups: { learn: "Учиться", tools: "Инструменты" },
  heroTitle: "Математика и код: один алгоритм за раз.",
  heroSub:
    "Тренажёр математики SAT, задачи на Python, которые запускаются прямо в браузере, и интерактивные алгоритмы, которые можно смотреть, трогать и пытаться обыграть. Сделал школьник из Тбилиси.",
  heroCta: "Выбрать раздел",
  by: "Проект Давида Гагнидзе, Тбилиси",
  nav: { home: "Главная", algorithms: "Алгоритмы", python: "Python", sat: "SAT Math", learn: "Учёба", paths: "Пути", projects: "Проекты", progress: "Прогресс", explore: "Разбор кода", practice: "Практика" },
  tracksTitle: "Три раздела",
  tracksSub: "Каждый раздел самостоятельный. Прогресс сохраняется в браузере, аккаунт не нужен.",
  tracks: {
    algorithms: {
      title: "Алгоритмы",
      body: "Шесть классических алгоритмов с точной постановкой: графы, кратчайшие пути, динамическое программирование, потоки, кластеризация и паросочетания. Смотрите каждый шаг и пытайтесь обыграть.",
      meta: "6 алгоритмов с интерактивными моделями и кодом на Python",
      cta: "Открыть алгоритмы",
    },
    python: {
      title: "Python",
      body: "Пишите настоящий Python прямо в браузере. У каждой задачи есть скрытые тесты, подсказки и эталонное решение с разбором сложности.",
      meta: "Задачи от первых циклов до графов",
      cta: "Начать писать код",
    },
    sat: {
      title: "SAT Math",
      body: "Оригинальные задачи по четырём разделам математики SAT с подробными решениями, таймером и списком ошибок.",
      meta: "Алгебра, продвинутая математика, данные, геометрия",
      cta: "Тренировать SAT",
    },
  },
  algorithmsIntro: {
    title: "Алгоритмы, которые можно потрогать",
    body: "Каждый алгоритм начинается с точной постановки задачи: смотрите его по шагам, решайте пример сами и сравнивайте. Код на Python — под каждым.",
  },
  pythonCode: "Код на Python",
  showCode: "Показать код на Python",
  hideCode: "Скрыть код",
  copy: "Копировать",
  copied: "Скопировано",
  why: {
    title: "Зачем это всё",
    body: "В учебниках алгоритмы показаны готовым кодом. Я хотел место, где видно каждый шаг, можно всё сломать и связать математику с задачами, которые важны.",
  },
};

const ka: SiteText = {
  brand: "Algorithm Atlas",
  loading: "იტვირთება…", loadFailed: "გვერდი ვერ ჩაიტვირთა. შეამოწმეთ კავშირი და სცადეთ თავიდან.", retry: "თავიდან ცდა", menu: "მენიუ", groups: { learn: "სწავლა", tools: "ხელსაწყოები" },
  heroTitle: "მათემატიკა და კოდი, ალგორითმი ალგორითმის მიყოლებით.",
  heroSub:
    "SAT-ის მათემატიკის სავარჯიშოები, Python-ის ამოცანები, რომლებიც პირდაპირ ბრაუზერში ეშვება, და ინტერაქტიული ალგორითმები, რომელთა ნახვა, შეხება და დამარცხების ცდაც შეგიძლიათ. შექმნა თბილისელმა მოსწავლემ.",
  heroCta: "აირჩიეთ განყოფილება",
  by: "დავით გაგნიძის პროექტი, თბილისი",
  nav: { home: "მთავარი", algorithms: "ალგორითმები", python: "Python", sat: "SAT Math", learn: "სწავლა", paths: "გზები", projects: "პროექტები", progress: "პროგრესი", explore: "კოდის მიმომხილველი", practice: "პრაქტიკა" },
  tracksTitle: "სამი განყოფილება",
  tracksSub: "ყოველი განყოფილება დამოუკიდებელია. პროგრესი ბრაუზერში ინახება, ანგარიში საჭირო არ არის.",
  tracks: {
    algorithms: {
      title: "ალგორითმები",
      body: "ექვსი კლასიკური ალგორითმი ზუსტი დასმით: გრაფები, უმოკლესი გზები, დინამიური პროგრამირება, ნაკადები, კლასტერიზაცია და წყვილების შედგენა. უყურეთ ყოველ ნაბიჯს და სცადეთ აჯობოთ.",
      meta: "6 ალგორითმი ინტერაქტიული მოდელებით და Python-ის კოდით",
      cta: "ალგორითმების გახსნა",
    },
    python: {
      title: "Python",
      body: "დაწერეთ ნამდვილი Python პირდაპირ ბრაუზერში. ყოველ ამოცანას აქვს ფარული ტესტები, მინიშნებები და სანიმუშო ამოხსნა სირთულის ახსნით.",
      meta: "ამოცანები პირველი ციკლებიდან გრაფებამდე",
      cta: "კოდის წერის დაწყება",
    },
    sat: {
      title: "SAT Math",
      body: "ორიგინალური ამოცანები SAT-ის მათემატიკის ოთხივე განყოფილებიდან, დეტალური ამოხსნებით, ტაიმერით და შეცდომების სიით.",
      meta: "ალგებრა, რთული მათემატიკა, მონაცემები, გეომეტრია",
      cta: "SAT-ის ვარჯიში",
    },
  },
  algorithmsIntro: {
    title: "ალგორითმები, რომლებსაც შეეხებით",
    body: "ყოველი ალგორითმი ამოცანის ზუსტი დასმით იწყება: უყურეთ მას ნაბიჯ-ნაბიჯ, ამოხსენით მაგალითი თავად და შეადარეთ. Python-ის კოდი თითოეულის ქვემოთაა.",
  },
  pythonCode: "Python-ის კოდი",
  showCode: "Python-ის კოდის ჩვენება",
  hideCode: "კოდის დამალვა",
  copy: "კოპირება",
  copied: "დაკოპირდა",
  why: {
    title: "რატომ შევქმენი",
    body: "სახელმძღვანელოებში ალგორითმები მზა კოდად არის ნაჩვენები. მინდოდა ადგილი, სადაც ყოველი ნაბიჯი ჩანს, შეიძლება ყველაფრის გატეხვა და მათემატიკის დაკავშირება მნიშვნელოვან ამოცანებთან.",
  },
};

export const SITE: Record<Lang, SiteText> = { en, ru, ka };

import type { Lang } from "./strings";

/** Site-level copy for the three tracks (home, navigation, track intros). */
export interface SiteText {
  brand: string;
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
  heroTitle: "Math and code, one real problem at a time.",
  heroSub:
    "SAT math practice, Python problems that run right in your browser, and interactive algorithms you can watch, play and try to beat. Made by a high-school student in Tbilisi.",
  heroCta: "Choose a track",
  by: "A project by David Gagnidze, Tbilisi",
  nav: { home: "Home", algorithms: "Labs", python: "Python", sat: "SAT Math", learn: "Learn", paths: "Paths", projects: "Projects", progress: "Progress", explore: "Code explorer", practice: "Practice" },
  tracksTitle: "Three ways in",
  tracksSub: "Each track stands on its own. Progress is saved in your browser, no account needed.",
  tracks: {
    algorithms: {
      title: "Algorithms",
      body: "Six classic algorithms, each on a real problem: graphs, shortest paths, dynamic programming, flows, clustering and matching. Watch every step, then try to beat it.",
      meta: "6 interactive labs with Python code",
      cta: "Open the labs",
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
    body: "Every lab starts with a real problem, then lets you watch the algorithm, solve it by hand, and compare. The Python code is under each story.",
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
  heroTitle: "Математика и код: одна настоящая задача за раз.",
  heroSub:
    "Тренажёр математики SAT, задачи на Python, которые запускаются прямо в браузере, и интерактивные алгоритмы, которые можно смотреть, трогать и пытаться обыграть. Сделал школьник из Тбилиси.",
  heroCta: "Выбрать раздел",
  by: "Проект Давида Гагнидзе, Тбилиси",
  nav: { home: "Главная", algorithms: "Лаборатории", python: "Python", sat: "SAT Math", learn: "Учёба", paths: "Пути", projects: "Проекты", progress: "Прогресс", explore: "Разбор кода", practice: "Практика" },
  tracksTitle: "Три раздела",
  tracksSub: "Каждый раздел самостоятельный. Прогресс сохраняется в браузере, аккаунт не нужен.",
  tracks: {
    algorithms: {
      title: "Алгоритмы",
      body: "Шесть классических алгоритмов, каждый на реальной задаче: графы, кратчайшие пути, динамическое программирование, потоки, кластеризация и паросочетания. Смотрите каждый шаг и пытайтесь обыграть.",
      meta: "6 интерактивных лабораторий с кодом на Python",
      cta: "Открыть лаборатории",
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
    body: "Каждая лаборатория начинается с реальной задачи: смотрите, как работает алгоритм, решайте сами и сравнивайте. Код на Python — под каждой историей.",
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
  heroTitle: "მათემატიკა და კოდი, ერთი რეალური ამოცანით.",
  heroSub:
    "SAT-ის მათემატიკის სავარჯიშოები, Python-ის ამოცანები, რომლებიც პირდაპირ ბრაუზერში ეშვება, და ინტერაქტიული ალგორითმები, რომელთა ნახვა, შეხება და დამარცხების ცდაც შეგიძლიათ. შექმნა თბილისელმა მოსწავლემ.",
  heroCta: "აირჩიეთ განყოფილება",
  by: "დავით გაგნიძის პროექტი, თბილისი",
  nav: { home: "მთავარი", algorithms: "ლაბორატორიები", python: "Python", sat: "SAT Math", learn: "სწავლა", paths: "გზები", projects: "პროექტები", progress: "პროგრესი", explore: "კოდის მიმომხილველი", practice: "პრაქტიკა" },
  tracksTitle: "სამი განყოფილება",
  tracksSub: "ყოველი განყოფილება დამოუკიდებელია. პროგრესი ბრაუზერში ინახება, ანგარიში საჭირო არ არის.",
  tracks: {
    algorithms: {
      title: "ალგორითმები",
      body: "ექვსი კლასიკური ალგორითმი, თითოეული რეალურ ამოცანაზე: გრაფები, უმოკლესი გზები, დინამიური პროგრამირება, ნაკადები, კლასტერიზაცია და წყვილების შედგენა. უყურეთ ყოველ ნაბიჯს და სცადეთ აჯობოთ.",
      meta: "6 ინტერაქტიული ლაბორატორია Python-ის კოდით",
      cta: "ლაბორატორიების გახსნა",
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
    body: "ყოველი ლაბორატორია რეალური ამოცანით იწყება: უყურეთ ალგორითმს, ამოხსენით თავად და შეადარეთ. Python-ის კოდი ყოველი ისტორიის ქვემოთაა.",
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

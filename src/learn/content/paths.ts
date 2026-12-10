import type { LearningPath } from "../types";
import { tr } from "../viz/core";

/** Recommended orders through the atlas. Every id must exist (checked by content.test.ts). */
export const PATHS: LearningPath[] = [
  {
    id: "python",
    title: tr("Python developer", "Python-разработчик", "Python-დეველოპერი"),
    blurb: tr("From the first line of Python to a tested web API you can deploy.", "От первой строки на Python до протестированного веб-API, готового к развёртыванию.", "Python-ის პირველი სტრიქონიდან გატესტილ ვებ-API-მდე, რომლის გაშვებაც შეგიძლიათ."),
    accent: "#5EE6C1",
    stages: [
      { title: tr("Write programs", "Пишем программы", "პროგრამების წერა"), items: ["variables", "operators", "conditions", "loops", "functions", "io"] },
      { title: tr("Write them well", "Пишем хорошо", "კარგად წერა"), items: ["scope", "errors", "debugging", "recursion"] },
      { title: tr("Organise with objects", "Организуем через объекты", "ობიექტებით ორგანიზება"), items: ["classes", "methods", "constructors", "encapsulation", "inheritance", "polymorphism", "composition"] },
      { title: tr("Pick the right structure", "Выбираем структуру", "სწორი სტრუქტურის არჩევა"), items: ["complexity", "arrays", "hash-tables", "sets", "stacks", "queues", "binary-search", "merge-sort"] },
      { title: tr("Work like a professional", "Работаем профессионально", "პროფესიონალივით მუშაობა"), items: ["git", "testing", "clean-code", "json", "http", "apis"] },
      { title: tr("Ship a backend", "Выпускаем бэкенд", "ბექენდის გაშვება"), items: ["databases", "sql", "fastapi", "project:task-api", "project:fastapi-api"] },
    ],
  },
  {
    id: "cs",
    title: tr("Computer science fundamentals", "Основы информатики", "კომპიუტერული მეცნიერების საფუძვლები"),
    blurb: tr("The ideas that outlast every framework: complexity, data structures, algorithms and the machine underneath.", "Идеи, которые переживут любой фреймворк: сложность, структуры данных, алгоритмы и машина под ними.", "იდეები, რომლებიც ნებისმიერ ფრეიმვორკს გადაურჩება: სირთულე, მონაცემთა სტრუქტურები, ალგორითმები და მათ ქვეშ არსებული მანქანა."),
    accent: "#4F9DFF",
    stages: [
      { title: tr("Programming core", "Ядро программирования", "პროგრამირების ბირთვი"), items: ["variables", "loops", "functions", "recursion"] },
      { title: tr("Measuring cost", "Измеряем стоимость", "ღირებულების გაზომვა"), items: ["complexity", "linear-search", "binary-search"] },
      { title: tr("Linear structures", "Линейные структуры", "წრფივი სტრუქტურები"), items: ["arrays", "dynamic-arrays", "linked-lists", "stacks", "queues", "hash-tables", "sets"] },
      { title: tr("Sorting", "Сортировка", "დალაგება"), items: ["bubble-sort", "selection-sort", "insertion-sort", "merge-sort", "quick-sort", "heap-sort", "counting-sort"] },
      { title: tr("Trees and graphs", "Деревья и графы", "ხეები და გრაფები"), items: ["trees", "bst", "heaps", "priority-queues", "tries", "graphs", "union-find", "bfs", "dfs", "dijkstra", "bellman-ford", "floyd-warshall", "kruskal", "prim", "topological-sort", "cycle-detection"] },
      { title: tr("Algorithm design", "Проектирование алгоритмов", "ალგორითმების დაპროექტება"), items: ["fibonacci", "knapsack", "lcs", "coin-change", "grid-paths", "activity-selection", "interval-scheduling", "huffman", "n-queens", "sudoku", "maze", "permutations"] },
      { title: tr("The machine and the network", "Машина и сеть", "მანქანა და ქსელი"), items: ["os", "networking", "project:pathfinding-visualizer", "project:sorting-visualizer"] },
    ],
  },
  {
    id: "frontend",
    title: tr("Frontend developer", "Фронтенд-разработчик", "ფრონტენდ-დეველოპერი"),
    blurb: tr("Building interfaces people can use: the web platform, JavaScript and TypeScript, React and talking to APIs.", "Интерфейсы, которыми удобно пользоваться: веб-платформа, JavaScript и TypeScript, React и работа с API.", "ინტერფეისები, რომლებითაც ადამიანები მოხერხებულად სარგებლობენ: ვებ-პლატფორმა, JavaScript და TypeScript, React და API-სთან მუშაობა."),
    accent: "#C3A6FF",
    stages: [
      { title: tr("The web platform", "Веб-платформа", "ვებ-პლატფორმა"), items: ["html", "css", "http"] },
      { title: tr("Programming the browser", "Программируем браузер", "ბრაუზერის პროგრამირება"), items: ["variables", "functions", "javascript", "typescript", "json"] },
      { title: tr("Components and state", "Компоненты и состояние", "კომპონენტები და მდგომარეობა"), items: ["react", "state-management", "frontend-architecture"] },
      { title: tr("Data from servers", "Данные с сервера", "მონაცემები სერვერიდან"), items: ["apis", "auth", "nextjs"] },
      { title: tr("Quality", "Качество", "ხარისხი"), items: ["testing", "clean-code", "git", "project:sorting-visualizer", "project:pathfinding-visualizer"] },
    ],
  },
  {
    id: "backend",
    title: tr("Backend developer", "Бэкенд-разработчик", "ბექენდ-დეველოპერი"),
    blurb: tr("Servers, data and the contracts between systems: HTTP, databases, authentication, architecture and deployment.", "Серверы, данные и договорённости между системами: HTTP, базы данных, аутентификация, архитектура и развёртывание.", "სერვერები, მონაცემები და სისტემებს შორის შეთანხმებები: HTTP, მონაცემთა ბაზები, ავთენტიფიკაცია, არქიტექტურა და განთავსება."),
    accent: "#FFB23F",
    stages: [
      { title: tr("How the web talks", "Как общается веб", "როგორ საუბრობს ვები"), items: ["networking", "http", "json", "apis"] },
      { title: tr("Storing data", "Храним данные", "მონაცემების შენახვა"), items: ["databases", "relational", "sql", "postgresql", "redis"] },
      { title: tr("Frameworks", "Фреймворки", "ფრეიმვორკები"), items: ["fastapi", "flask", "django", "nodejs", "express"] },
      { title: tr("Secure and reliable", "Безопасно и надёжно", "უსაფრთხოდ და საიმედოდ"), items: ["auth", "testing", "design-principles", "backend-architecture"] },
      { title: tr("Ship it", "Выпускаем", "გაშვება"), items: ["docker", "git", "project:task-api", "project:auth-system", "project:db-app", "project:url-shortener", "project:social-network"] },
    ],
  },
];

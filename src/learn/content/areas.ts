import type { Area } from "../types";
import { tr } from "../viz/core";

export const AREAS: Area[] = [
  {
    id: "fundamentals",
    title: tr("Programming fundamentals", "Основы программирования", "პროგრამირების საფუძვლები"),
    blurb: tr("Values, decisions, repetition and functions: the grammar every program is written in.", "Значения, условия, повторение и функции — грамматика, на которой написана любая программа.", "მნიშვნელობები, პირობები, გამეორება და ფუნქციები — გრამატიკა, რომლითაც ნებისმიერი პროგრამა იწერება."),
    accent: "#5EE6C1",
  },
  {
    id: "oop",
    title: tr("Object-oriented programming", "Объектно-ориентированное программирование", "ობიექტზე ორიენტირებული პროგრამირება"),
    blurb: tr("Modelling a program as objects that own their data and behaviour — and designing them so change stays cheap.", "Программа как набор объектов, владеющих своими данными и поведением, и проектирование, при котором изменения обходятся дёшево.", "პროგრამა, როგორც ობიექტები, რომლებიც საკუთარ მონაცემებსა და ქცევას ფლობენ — და ისეთი დიზაინი, რომ ცვლილება იაფი დარჩეს."),
    accent: "#C3A6FF",
  },
  {
    id: "ds",
    title: tr("Data structures", "Структуры данных", "მონაცემთა სტრუქტურები"),
    blurb: tr("How data is laid out in memory decides which operations are fast. Insert, remove and search inside each one.", "От того, как данные лежат в памяти, зависит, какие операции быстрые. Вставляйте, удаляйте и ищите в каждой структуре.", "იმაზე, თუ როგორ დევს მონაცემები მეხსიერებაში, დამოკიდებულია, რომელი ოპერაციებია სწრაფი. ჩასვით, წაშალეთ და მოძებნეთ თითოეულში."),
    accent: "#4F9DFF",
  },
  {
    id: "algorithms",
    title: tr("Algorithms", "Алгоритмы", "ალგორითმები"),
    blurb: tr("Sorting, searching, graphs, dynamic programming, greedy choices and backtracking — each traced step by step on your own input.", "Сортировка, поиск, графы, динамическое программирование, жадные алгоритмы и перебор с возвратом — пошагово на ваших данных.", "დალაგება, ძებნა, გრაფები, დინამიკური პროგრამირება, ხარბი არჩევანი და უკუსვლით ძებნა — ნაბიჯ-ნაბიჯ თქვენს მონაცემებზე."),
    accent: "#F24E6E",
    groups: [
      { id: "basics", title: tr("Analysis", "Анализ", "ანალიზი") },
      { id: "sorting", title: tr("Sorting", "Сортировка", "დალაგება") },
      { id: "searching", title: tr("Searching", "Поиск", "ძებნა") },
      { id: "graphs", title: tr("Graph algorithms", "Алгоритмы на графах", "გრაფის ალგორითმები") },
      { id: "dp", title: tr("Dynamic programming", "Динамическое программирование", "დინამიკური პროგრამირება") },
      { id: "greedy", title: tr("Greedy algorithms", "Жадные алгоритмы", "ხარბი ალგორითმები") },
      { id: "backtracking", title: tr("Backtracking", "Перебор с возвратом", "უკუსვლით ძებნა") },
    ],
  },
  {
    id: "engineering",
    title: tr("Software engineering", "Разработка ПО", "პროგრამული ინჟინერია"),
    blurb: tr("Version control, the web's protocols, data storage, testing and the habits that keep real codebases healthy.", "Контроль версий, протоколы веба, хранение данных, тестирование и привычки, которые сохраняют реальный код здоровым.", "ვერსიების კონტროლი, ვების პროტოკოლები, მონაცემთა შენახვა, ტესტირება და ჩვევები, რომლებიც რეალურ კოდს ჯანსაღად ინარჩუნებს."),
    accent: "#FFB23F",
  },
  {
    id: "tech",
    title: tr("Frameworks and technologies", "Фреймворки и технологии", "ფრეიმვორკები და ტექნოლოგიები"),
    blurb: tr("What FastAPI, Django, React, PostgreSQL, Docker and friends actually do inside, and how they fit together.", "Что на самом деле делают внутри FastAPI, Django, React, PostgreSQL, Docker и другие — и как они сочетаются.", "რას აკეთებენ სინამდვილეში შიგნით FastAPI, Django, React, PostgreSQL, Docker და სხვები — და როგორ ერგებიან ერთმანეთს."),
    accent: "#48E5D9",
  },
];

export const AREA_BY_ID = Object.fromEntries(AREAS.map((a) => [a.id, a]));

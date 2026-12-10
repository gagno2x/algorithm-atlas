import type { Lang } from "../../i18n/strings";
import { joinList } from "./kit";

/** Extra words for the kidney lab, written natively in each language. */
export interface KidneyText {
  pair: (n: number) => string;
  node: (n: number) => string;
  selected: (order: number) => string;
  inLoop: string;
  intro: (pairs: number) => string;
  edges: (from: number, to: number[]) => string;
  cycle: (c: number[]) => string;
  select: (loops: number, transplants: number) => string;
  selectNone: string;
  score: string;
  undo: string;
  pick: (n: number) => string;
  compareTitle: string;
  honest: string;
  matched: string;
  graph: (pairs: number, arrows: number) => string;
  antibodies: string;
}

const ruPlural = (n: number, one: string, few: string, many: string) => {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
};


export const KIDNEY_TEXT: Record<Lang, KidneyText> = {
  en: {
    pair: (n) => `v${n}`,
    node: (n) => `Vertex v${n}`,
    selected: (o) => `selected, number ${o}`,
    inLoop: "in one of your cycles",
    intro: (n) => `A directed graph on ${n} vertices. No vertex has an arc to itself.`,
    edges: (a, bs) =>
      bs.length === 1
        ? `Arc v${a} → v${bs[0]}.`
        : `Arcs from v${a} to ${joinList(bs.map((b) => `v${b}`), "and")}.`,
    cycle: (c) =>
      c.length === 2
        ? `Cycle found: v${c[0]} → v${c[1]} → v${c[0]}. Length 2.`
        : `Cycle found: ${c.map((v) => `v${v}`).join(" → ")} → v${c[0]}. Length ${c.length}.`,
    select: (k, n) => `The optimum keeps ${k} vertex-disjoint ${k === 1 ? "cycle" : "cycles"}, covering ${n} vertices.`,
    selectNone: "This graph has no cycle of length 2 or 3.",
    score: "covered vertices",
    undo: "Tap a vertex of a confirmed cycle to remove that cycle.",
    pick: (n) => (n === 1 ? "Now pick a vertex this one has an arc to." : "Pick one more vertex, or confirm the cycle."),
    compareTitle: "Covered vertices",
    honest:
      "Taking cycles one by one, in the order they are found, often blocks a better combination: one cycle can use the vertex two others need.",
    matched: "You found an optimal set of cycles.",
    graph: (p, a) => `Directed graph: ${p} vertices, ${a} arcs.`,
    antibodies: "",
  },
  ru: {
    pair: (n) => `v${n}`,
    node: (n) => `Вершина v${n}`,
    selected: (o) => `выбрана, №${o}`,
    inLoop: "уже в одном из ваших циклов",
    intro: (n) => `Ориентированный граф на ${n} ${ruPlural(n, "вершине", "вершинах", "вершинах")}. Петель (дуг из вершины в себя) нет.`,
    edges: (a, bs) =>
      bs.length === 1
        ? `Дуга v${a} → v${bs[0]}.`
        : `Дуги из v${a} в ${joinList(bs.map((b) => `v${b}`), "и")}.`,
    cycle: (c) =>
      c.length === 2
        ? `Найден цикл: v${c[0]} → v${c[1]} → v${c[0]}. Длина 2.`
        : `Найден цикл: ${c.map((v) => `v${v}`).join(" → ")} → v${c[0]}. Длина ${c.length}.`,
    select: (k, n) =>
      `Оптимум оставляет ${k} ${ruPlural(k, "цикл", "цикла", "циклов")} без общих вершин, покрывая ${n} ${ruPlural(n, "вершину", "вершины", "вершин")}.`,
    selectNone: "В этом графе нет циклов длины 2 или 3.",
    score: "покрыто вершин",
    undo: "Чтобы убрать цикл, нажмите на любую его вершину.",
    pick: (n) => (n === 1 ? "Теперь выберите вершину, в которую из этой идёт дуга." : "Добавьте ещё одну вершину или подтвердите цикл."),
    compareTitle: "Покрыто вершин",
    honest:
      "Если брать циклы по одному в порядке нахождения, часто закрывается лучшая комбинация: один цикл может занять вершину, нужную двум другим.",
    matched: "Вы нашли оптимальный набор циклов.",
    graph: (p, a) => `Ориентированный граф: вершин — ${p}, дуг — ${a}.`,
    antibodies: "",
  },
  ka: {
    pair: (n) => `v${n}`,
    node: (n) => `წვერო v${n}`,
    selected: (o) => `არჩეულია, №${o}`,
    inLoop: "უკვე თქვენს ერთ-ერთ ციკლშია",
    intro: (n) => `ორიენტირებული გრაფი ${n} წვეროზე. წვეროდან საკუთარ თავში რკალი არ არის.`,
    edges: (a, bs) =>
      bs.length === 1
        ? `რკალი v${a} → v${bs[0]}.`
        : `რკალები v${a}-დან ${joinList(bs.map((b) => `v${b}`), "და")}-ში.`,
    cycle: (c) =>
      c.length === 2
        ? `ნაპოვნია ციკლი: v${c[0]} → v${c[1]} → v${c[0]}. სიგრძე 2.`
        : `ნაპოვნია ციკლი: ${c.map((v) => `v${v}`).join(" → ")} → v${c[0]}. სიგრძე ${c.length}.`,
    select: (k, n) => `ოპტიმუმი ტოვებს ${k} თანაუკვეთ ციკლს, რომლებიც ${n} წვეროს ფარავს.`,
    selectNone: "ამ გრაფში 2 ან 3 სიგრძის ციკლი არ არის.",
    score: "დაფარული წვერო",
    undo: "ციკლის მოსაშორებლად დააჭირეთ მის რომელიმე წვეროს.",
    pick: (n) => (n === 1 ? "ახლა აირჩიეთ წვერო, რომელშიც ამ წვეროდან რკალი მიდის." : "დაამატეთ კიდევ ერთი წვერო ან დაადასტურეთ ციკლი."),
    compareTitle: "დაფარული წვეროები",
    honest:
      "თუ ციკლებს ნაპოვნის თანმიმდევრობით სათითაოდ ავიღებთ, ხშირად უკეთესი კომბინაცია იბლოკება: ერთმა ციკლმა შეიძლება დაიკავოს წვერო, რომელიც ორ სხვას სჭირდება.",
    matched: "თქვენ ოპტიმალური ციკლები იპოვეთ.",
    graph: (p, a) => `ორიენტირებული გრაფი: ${p} წვერო, ${a} რკალი.`,
    antibodies: "",
  },
};

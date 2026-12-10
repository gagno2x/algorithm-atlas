import type { Lang } from "../../i18n/strings";

type S = string;

export interface CargoText {
  kg: (n: S) => S;
  people: (n: S) => S;
  intro: (cap: S) => S;
  rowTake: (name: S, kg: S, ppl: S, from: S) => S;
  rowNever: (name: S, kg: S, ppl: S) => S;
  traceTake: (name: S, left: S) => S;
  traceSkip: (name: S) => S;
  done: (ppl: S, used: S, cap: S) => S;
  tableTitle: S;
  axis: S;
  maxLine: (cap: S) => S;
  holdAria: (n: number, used: S, cap: S) => S;
  tableAria: S;
  load: (name: S) => S;
  unload: (name: S) => S;
  overHint: S;
  greedyNote: S;
  greedySame: S;
  legendHold: S;
  legendYours: S;
  matched: S;
  editLoad: S;
  supplies: S;
  emptyCompare: S;
}

export const CARGO_TEXT: Record<Lang, CargoText> = {
  en: {
    kg: (n) => `w = ${n}`,
    people: (n) => `v = ${n}`,
    intro: (cap) =>
      `Column c is the capacity, from 0 to ${cap}. Row i adds item i. Press play to fill T[i][c].`,
    rowTake: (name, kg, ppl, from) => `${name}: ${kg}, ${ppl}. Taking it is better than leaving it for every c ≥ ${from}.`,
    rowNever: (name, kg, ppl) =>
      `${name}: ${kg}, ${ppl}. T[i][c] = T[i−1][c] in every column, so this row changes nothing.`,
    traceTake: (name, left) => `${name}: T[i][c] > T[i−1][c], so the item is taken. Remaining capacity ${left}.`,
    traceSkip: (name) => `${name}: T[i][c] = T[i−1][c], so the item is not taken.`,
    done: (ppl, used, cap) => `Optimum T[n][W]: ${ppl}, total weight ${used} of ${cap}.`,
    tableTitle: "T[i][c]: best value with the first i items and capacity c",
    axis: "capacity c",
    maxLine: (cap) => `W = ${cap}`,
    holdAria: (n, used, cap) => `Knapsack: ${n} items chosen, weight ${used} of ${cap}.`,
    tableAria: "Dynamic programming table. Brighter cells have a larger value.",
    load: (name) => `Take ${name}`,
    unload: (name) => `Remove ${name}`,
    overHint: "Remove an item to get back under W.",
    greedyNote:
      "Greedy takes items by value per unit of weight. Small efficient items fill the knapsack, and a large valuable item no longer fits.",
    greedySame: "At this capacity greedy happens to be optimal. Change W and watch it fall behind.",
    legendHold: "Solid: the optimal set",
    legendYours: "Dashed: your set",
    matched: "You found an optimal set.",
    editLoad: "Change my set",
    supplies: "Items",
    emptyCompare: "You have not chosen anything yet. Pick items in Try it.",
  },
  ru: {
    kg: (n) => `w = ${n}`,
    people: (n) => `v = ${n}`,
    intro: (cap) =>
      `Столбец c — вместимость, от 0 до ${cap}. Строка i добавляет предмет i. Нажмите «Запустить», чтобы заполнить T[i][c].`,
    rowTake: (name, kg, ppl, from) => `${name}: ${kg}, ${ppl}. При любом c ≥ ${from} взять его выгоднее, чем оставить.`,
    rowNever: (name, kg, ppl) =>
      `${name}: ${kg}, ${ppl}. T[i][c] = T[i−1][c] во всех столбцах, так что строка ничего не меняет.`,
    traceTake: (name, left) => `${name}: T[i][c] > T[i−1][c], значит, предмет взят. Осталось вместимости: ${left}.`,
    traceSkip: (name) => `${name}: T[i][c] = T[i−1][c], значит, предмет не взят.`,
    done: (ppl, used, cap) => `Оптимум T[n][W]: ${ppl}, суммарный вес ${used} из ${cap}.`,
    tableTitle: "T[i][c]: лучшая ценность из первых i предметов при вместимости c",
    axis: "вместимость c",
    maxLine: (cap) => `W = ${cap}`,
    holdAria: (n, used, cap) => `Рюкзак: выбрано предметов — ${n}, вес ${used} из ${cap}.`,
    tableAria: "Таблица динамического программирования. Чем ярче клетка, тем больше значение.",
    load: (name) => `Взять: ${name}`,
    unload: (name) => `Убрать: ${name}`,
    overHint: "Уберите предмет, чтобы вернуться в пределы W.",
    greedyNote:
      "Жадный выбор берёт предметы по ценности на единицу веса. Маленькие выгодные предметы заполняют рюкзак, и крупный ценный уже не влезает.",
    greedySame: "При этой вместимости жадный выбор случайно оптимален. Измените W и посмотрите, как он отстанет.",
    legendHold: "Сплошные: оптимальный набор",
    legendYours: "Пунктир: ваш набор",
    matched: "Вы нашли оптимальный набор.",
    editLoad: "Изменить мой набор",
    supplies: "Предметы",
    emptyCompare: "Вы ещё ничего не выбрали. Выберите предметы во вкладке «Попробовать».",
  },
  ka: {
    kg: (n) => `w = ${n}`,
    people: (n) => `v = ${n}`,
    intro: (cap) =>
      `c სვეტი ტევადობაა, 0-დან ${cap}-მდე. i სტრიქონი i საგანს ამატებს. დააჭირეთ გაშვებას, რომ T[i][c] შეივსოს.`,
    rowTake: (name, kg, ppl, from) => `${name}: ${kg}, ${ppl}. ყოველი c ≥ ${from}-ისთვის მისი აღება დატოვებაზე უკეთესია.`,
    rowNever: (name, kg, ppl) =>
      `${name}: ${kg}, ${ppl}. ყველა სვეტში T[i][c] = T[i−1][c], ამიტომ ეს სტრიქონი არაფერს ცვლის.`,
    traceTake: (name, left) => `${name}: T[i][c] > T[i−1][c], ანუ საგანი აღებულია. დარჩენილი ტევადობა: ${left}.`,
    traceSkip: (name) => `${name}: T[i][c] = T[i−1][c], ანუ საგანი არ არის აღებული.`,
    done: (ppl, used, cap) => `ოპტიმუმი T[n][W]: ${ppl}, ჯამური წონა ${used} / ${cap}.`,
    tableTitle: "T[i][c]: საუკეთესო ღირებულება პირველი i საგნით და c ტევადობით",
    axis: "ტევადობა c",
    maxLine: (cap) => `W = ${cap}`,
    holdAria: (n, used, cap) => `ზურგჩანთა: არჩეულია ${n} საგანი, წონა ${used} / ${cap}.`,
    tableAria: "დინამიკური დაპროგრამების ცხრილი. რაც უფრო კაშკაშაა უჯრა, მით მეტია მნიშვნელობა.",
    load: (name) => `აღება: ${name}`,
    unload: (name) => `მოშორება: ${name}`,
    overHint: "მოაშორეთ საგანი, რომ W-ს ფარგლებში დაბრუნდეთ.",
    greedyNote:
      "ხარბი არჩევანი საგნებს წონის ერთეულზე ღირებულებით იღებს. პატარა მომგებიანი საგნები ზურგჩანთას ავსებს და დიდი ძვირფასი აღარ ეტევა.",
    greedySame: "ამ ტევადობისას ხარბი არჩევანი შემთხვევით ოპტიმალურია. შეცვალეთ W და ნახეთ, როგორ ჩამორჩება.",
    legendHold: "მთლიანი: ოპტიმალური ნაკრები",
    legendYours: "პუნქტირი: თქვენი ნაკრები",
    matched: "ოპტიმალური ნაკრები იპოვეთ.",
    editLoad: "ჩემი ნაკრების შეცვლა",
    supplies: "საგნები",
    emptyCompare: "ჯერ არაფერი აგირჩევიათ. აირჩიეთ საგნები ჩანართში „სცადეთ“.",
  },
};

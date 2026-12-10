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
    kg: (n) => `${n} kg`,
    people: (n) => `${n} people`,
    intro: (cap) =>
      `Each column is space on the plane, from 0 to ${cap}. Each row adds one more supply. Press play to fill the table.`,
    rowTake: (name, kg, ppl, from) => `${name}: ${kg}, ${ppl}. Taking it beats leaving it from ${from} of space upward.`,
    rowNever: (name, kg, ppl) =>
      `${name}: ${kg}, ${ppl}. Other supplies already use the space better, so this row changes nothing.`,
    traceTake: (name, left) => `${name} raises the best value in its row, so it goes on the plane. ${left} of space left.`,
    traceSkip: (name) => `${name}: the row above has the same value, so it stays on the ground.`,
    done: (ppl, used, cap) => `Best load: ${ppl} helped, using ${used} of ${cap}.`,
    tableTitle: "Most people helped, by supply and space",
    axis: "space on board, × 100 kg",
    maxLine: (cap) => `Max ${cap}`,
    holdAria: (n, used, cap) => `Cargo hold: ${n} supplies loaded, ${used} of ${cap}.`,
    tableAria: "Dynamic programming table. Brighter cells help more people.",
    load: (name) => `Load ${name}`,
    unload: (name) => `Unload ${name}`,
    overHint: "Unload something to make room.",
    greedyNote:
      "The rule of thumb packs the most people per kilo first. Small, efficient items fill the plane, and a big useful crate no longer fits.",
    greedySame: "At this capacity the rule of thumb happens to match. Change the capacity and watch it fall behind.",
    legendHold: "In the hold: the algorithm's load",
    legendYours: "Dashed: your load",
    matched: "You found the best possible load.",
    editLoad: "Change my load",
    supplies: "Supplies",
    emptyCompare: "You have not loaded anything yet. Load the plane in Try it.",
  },
  ru: {
    kg: (n) => `${n} кг`,
    people: (n) => `${n} человек`,
    intro: (cap) =>
      `Столбцы — это место в самолёте, от 0 до ${cap}. Каждая строка добавляет ещё один груз. Нажмите «Запустить», чтобы заполнить таблицу.`,
    rowTake: (name, kg, ppl, from) =>
      `${name}: ${kg}, ${ppl}. Если места ${from} или больше, брать этот груз выгоднее, чем оставить.`,
    rowNever: (name, kg, ppl) =>
      `${name}: ${kg}, ${ppl}. Другие грузы уже используют место лучше, так что эта строка ничего не меняет.`,
    traceTake: (name, left) => `${name}: лучшее значение в строке выросло, значит, груз летит. Остаётся ${left} места.`,
    traceSkip: (name) => `${name}: в строке выше то же значение, значит, груз остаётся на земле.`,
    done: (ppl, used, cap) => `Лучшая загрузка: помощь получат ${ppl}, занято ${used} из ${cap}.`,
    tableTitle: "Сколько людей получат помощь: по грузам и месту",
    axis: "место на борту, × 100 кг",
    maxLine: (cap) => `Макс. ${cap}`,
    holdAria: (n, used, cap) => `Грузовой отсек. Грузов на борту: ${n}, занято ${used} из ${cap}.`,
    tableAria: "Таблица динамического программирования. Чем ярче клетка, тем больше людей получат помощь.",
    load: (name) => `Загрузить: ${name}`,
    unload: (name) => `Выгрузить: ${name}`,
    overHint: "Выгрузите что-нибудь, чтобы освободить место.",
    greedyNote:
      "Правило «на глаз» сначала берёт то, что помогает больше всего людям на килограмм. Мелкие выгодные грузы занимают место, и крупный полезный ящик уже не влезает.",
    greedySame:
      "При этой грузоподъёмности правило «на глаз» случайно совпадает с алгоритмом. Измените её и посмотрите, как оно отстанет.",
    legendHold: "В отсеке: загрузка алгоритма",
    legendYours: "Пунктир: ваша загрузка",
    matched: "Вы нашли лучшую возможную загрузку.",
    editLoad: "Изменить мою загрузку",
    supplies: "Грузы",
    emptyCompare: "Вы ещё ничего не загрузили. Загрузите самолёт во вкладке «Попробовать».",
  },
  ka: {
    kg: (n) => `${n} კგ`,
    people: (n) => `${n} ადამიანი`,
    intro: (cap) =>
      `სვეტები თვითმფრინავში ადგილია, 0-დან ${cap}-მდე. ყოველი სტრიქონი კიდევ ერთ ტვირთს ამატებს. დააჭირეთ „გაშვებას“ ცხრილის შესავსებად.`,
    rowTake: (name, kg, ppl, from) =>
      `${name}: ${kg}, ${ppl}. როცა ადგილი ${from} ან მეტია, მისი წაღება დატოვებას სჯობს.`,
    rowNever: (name, kg, ppl) =>
      `${name}: ${kg}, ${ppl}. სხვა ტვირთები ადგილს უკვე უკეთ იყენებს, ამიტომ ეს სტრიქონი არაფერს ცვლის.`,
    traceTake: (name, left) =>
      `${name}: სტრიქონში საუკეთესო მნიშვნელობა გაიზარდა, ამიტომ ტვირთი თვითმფრინავში მიდის. რჩება ${left} ადგილი.`,
    traceSkip: (name) => `${name}: ზედა სტრიქონში იგივე მნიშვნელობაა, ამიტომ ტვირთი მიწაზე რჩება.`,
    done: (ppl, used, cap) => `საუკეთესო დატვირთვა: დახმარებას მიიღებს ${ppl}, დაკავებულია ${used} / ${cap}.`,
    tableTitle: "დახმარებული ადამიანები ტვირთისა და ადგილის მიხედვით",
    axis: "ადგილი ბორტზე, × 100 კგ",
    maxLine: (cap) => `მაქს. ${cap}`,
    holdAria: (n, used, cap) => `სატვირთო განყოფილება: ჩატვირთულია ${n} ტვირთი, ${used} / ${cap}.`,
    tableAria: "დინამიური პროგრამირების ცხრილი. რაც უფრო ნათელია უჯრა, მით მეტ ადამიანს ეხმარება.",
    load: (name) => `ჩატვირთვა: ${name}`,
    unload: (name) => `გადმოტვირთვა: ${name}`,
    overHint: "გადმოტვირთეთ რამე, რომ ადგილი გათავისუფლდეს.",
    greedyNote:
      "„თვალით“ წესი ჯერ იმას იღებს, რაც კილოგრამზე ყველაზე მეტ ადამიანს ეხმარება. პატარა ტვირთები ადგილს იკავებს და დიდი სასარგებლო ყუთი აღარ ეტევა.",
    greedySame: "ამ ტვირთამწეობისას „თვალით“ წესი შემთხვევით ემთხვევა ალგორითმს. შეცვალეთ ის და ნახეთ, როგორ ჩამორჩება.",
    legendHold: "განყოფილებაში: ალგორითმის დატვირთვა",
    legendYours: "წყვეტილი ხაზი: თქვენი დატვირთვა",
    matched: "თქვენ იპოვეთ საუკეთესო შესაძლო დატვირთვა.",
    editLoad: "ჩემი დატვირთვის შეცვლა",
    supplies: "ტვირთები",
    emptyCompare: "ჯერ არაფერი ჩაგიტვირთავთ. ჩატვირთეთ თვითმფრინავი „სცადეთ“ ჩანართში.",
  },
};

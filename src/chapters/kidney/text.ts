import type { Lang } from "../../i18n/strings";
import { joinList } from "./kit";

/** Extra words for the kidney lab, written natively in each language. */
export interface KidneyText {
  pair: (n: number) => string;
  node: (n: number, patient: string, donor: string) => string;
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

/** Georgian ordinal: 1-ლი, მე-2, მე-3 ... */
const kaOrd = (n: number) => (n === 1 ? "1-ლი" : `მე-${n}`);

export const KIDNEY_TEXT: Record<Lang, KidneyText> = {
  en: {
    pair: (n) => `Pair ${n}`,
    node: (n, p, d) => `Pair ${n}: patient ${p}, donor ${d}`,
    selected: (o) => `selected, number ${o}`,
    inLoop: "in one of your exchanges",
    intro: (n) => `${n} pairs. In each one, the donor cannot give to their own patient: the blood types clash, or the patient's antibodies reject the donor's tissue.`,
    edges: (a, bs) =>
      bs.length === 1
        ? `Pair ${a}'s donor matches pair ${bs[0]}'s patient.`
        : `Pair ${a}'s donor matches the patients of pairs ${joinList(bs.map(String), "and")}.`,
    cycle: (c) =>
      c.length === 2
        ? `Loop found: pairs ${c[0]} and ${c[1]} can swap donors. 2 transplants.`
        : `Loop found: ${c.join(" → ")} → ${c[0]}. ${c.length} transplants.`,
    select: (k, n) => `The algorithm keeps ${k} ${k === 1 ? "loop" : "loops"} that share no pair: ${n} transplants.`,
    selectNone: "No loops are possible in this scenario.",
    score: "transplants",
    undo: "Tap a pair in a confirmed loop to undo that exchange.",
    pick: (n) => (n === 1 ? "Now pick the pair whose patient this donor can help." : "Pick one more pair, or confirm the loop."),
    compareTitle: "Transplants",
    honest:
      "Pairs marked with a red diamond have antibodies, so even a matching blood type can be refused. Taking loops one by one, in order, often blocks a better combination.",
    matched: "You found the best set of loops.",
    graph: (p, a) => `Compatibility graph: ${p} patient–donor pairs, ${a} arrows.`,
    antibodies: "antibodies",
  },
  ru: {
    pair: (n) => `Пара ${n}`,
    node: (n, p, d) => `Пара ${n}: пациент ${p}, донор ${d}`,
    selected: (o) => `выбрана, №${o}`,
    inLoop: "уже в одном из ваших обменов",
    intro: (n) => `${n} ${ruPlural(n, "пара", "пары", "пар")}. В каждой донор не может отдать почку своему пациенту: не совпадает группа крови или антитела пациента отторгают ткань донора.`,
    edges: (a, bs) =>
      bs.length === 1
        ? `Донор пары ${a} подходит пациенту пары ${bs[0]}.`
        : `Донор пары ${a} подходит пациентам пар ${joinList(bs.map(String), "и")}.`,
    cycle: (c) =>
      c.length === 2
        ? `Найдена петля: пары ${c[0]} и ${c[1]} могут обменяться донорами. 2 пересадки.`
        : `Найдена петля: ${c.join(" → ")} → ${c[0]}. ${c.length} ${ruPlural(c.length, "пересадка", "пересадки", "пересадок")}.`,
    select: (k, n) =>
      `Алгоритм оставляет ${k} ${ruPlural(k, "петлю", "петли", "петель")} без общих пар: ${n} ${ruPlural(n, "пересадка", "пересадки", "пересадок")}.`,
    selectNone: "В этом сценарии петель нет.",
    score: "пересадок",
    undo: "Чтобы отменить обмен, нажмите на любую его пару.",
    pick: (n) =>
      n === 1 ? "Теперь выберите пару, чьему пациенту подходит этот донор." : "Добавьте ещё одну пару или подтвердите петлю.",
    compareTitle: "Пересадки",
    honest:
      "У пар с красным ромбом есть антитела: им могут отказать даже при подходящей группе крови. Если брать петли по очереди, одна за другой, они часто перекрывают лучшую комбинацию.",
    matched: "Вы нашли лучший набор петель.",
    graph: (p, a) => `Граф совместимости: пар — ${p}, стрелок — ${a}.`,
    antibodies: "антитела",
  },
  ka: {
    pair: (n) => `წყვილი ${n}`,
    node: (n, p, d) => `წყვილი ${n}: პაციენტი ${p}, დონორი ${d}`,
    selected: (o) => `არჩეულია, №${o}`,
    inLoop: "უკვე თქვენს ერთ-ერთ გაცვლაშია",
    intro: (n) => `${n} წყვილი. თითოეულში დონორი საკუთარ პაციენტს ვერ ეხმარება: სისხლის ჯგუფი არ ემთხვევა, ან პაციენტის ანტისხეულები დონორის ქსოვილს უარყოფს.`,
    edges: (a, bs) =>
      bs.length === 1
        ? `${kaOrd(a)} წყვილის დონორი შეესაბამება ${kaOrd(bs[0])} წყვილის პაციენტს.`
        : `${kaOrd(a)} წყვილის დონორი შეესაბამება ${joinList(bs.map(kaOrd), "და")} წყვილების პაციენტებს.`,
    cycle: (c) =>
      c.length === 2
        ? `ნაპოვნია წრე: ${kaOrd(c[0])} და ${kaOrd(c[1])} წყვილებს დონორების გაცვლა შეუძლიათ. 2 გადანერგვა.`
        : `ნაპოვნია წრე: ${c.join(" → ")} → ${c[0]}. ${c.length} გადანერგვა.`,
    select: (k, n) => `ალგორითმი ტოვებს ${k} წრეს, რომლებსაც საერთო წყვილი არ აქვთ: ${n} გადანერგვა.`,
    selectNone: "ამ სცენარში წრე შეუძლებელია.",
    score: "გადანერგვა",
    undo: "გაცვლის გასაუქმებლად დააჭირეთ დადასტურებული წრის რომელიმე წყვილს.",
    pick: (n) =>
      n === 1
        ? "ახლა აირჩიეთ წყვილი, რომლის პაციენტსაც ეს დონორი შეესაბამება."
        : "დაამატეთ კიდევ ერთი წყვილი ან დაადასტურეთ წრე.",
    compareTitle: "გადანერგვები",
    honest:
      "წითელი რომბით მონიშნულ წყვილებს ანტისხეულები აქვთ, ამიტომ შესაფერისი სისხლის ჯგუფის დროსაც შეიძლება უარი მიიღონ. თუ წრეებს რიგ-რიგობით ვიღებთ, ისინი ხშირად უკეთეს კომბინაციას ბლოკავს.",
    matched: "თქვენ საუკეთესო წრეები იპოვეთ.",
    graph: (p, a) => `თავსებადობის გრაფი: ${p} წყვილი, ${a} ისარი.`,
    antibodies: "ანტისხეულები",
  },
};

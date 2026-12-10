import type { Lang } from "../../i18n/strings";

type S = string;

export interface VaccineText {
  k: (n: S) => S;
  intro: S;
  found: (route: S, amt: S) => S;
  added: (route: S, amt: S, total: S) => S;
  undo: (a: S, b: S) => S;
  final: (total: S) => S;
  cut: (total: S) => S;
  split: (airport: S, s1: S, s2: S) => S;
  tryNote: S;
  stuck: (n: S) => S;
  legendMax: S;
  legendYours: S;
  even: S;
  matched: S;
  compareNote: S;
  svgAria: (total: S) => S;
  region: (name: S, got: S, need: S) => S;
}

export const VACCINE_TEXT: Record<Lang, VaccineText> = {
  en: {
    k: (n) => `${n}`,
    intro: "f = 0 on every edge. The algorithm searches the residual graph for a shortest s–t path with spare capacity.",
    found: (route, amt) => `Augmenting path ${route}, bottleneck ${amt}.`,
    added: (route, amt, total) => `Push ${amt} along ${route}. |f| = ${total}.`,
    undo: (a, b) => ` It uses the backward edge and cancels part of the flow on ${a} → ${b}.`,
    final: (total) =>
      `No augmenting path is left. The dashed cut crosses only saturated edges, and their capacities sum to ${total} = |f|: by the max-flow min-cut theorem the flow is maximum.`,
    cut: (total) => `Min cut: ${total}`,
    split: (airport, s1, s2) => `${airport}: ${s1} / ${s2}`,
    tryNote:
      "Vertices a and b receive their full capacity from s and split it between their two out-edges. Flow above an edge's capacity is lost. c, d and e split evenly, and each vᵢ passes on at most what its edge to t allows.",
    stuck: (n) => `${n} lost`,
    legendMax: "Solid: maximum flow",
    legendYours: "Dashed: your split",
    even: "Even split",
    matched: "You matched the maximum flow.",
    compareNote:
      "An even split saturates some edges and leaves others half empty. Augmenting paths route flow wherever residual capacity remains.",
    svgAria: (total) => `Flow network from s to t with 12 vertices. Flow value ${total}.`,
    region: (name, got, need) => `${name}: ${got} of ${need}`,
  },
  ru: {
    k: (n) => `${n}`,
    intro: "f = 0 на каждом ребре. Алгоритм ищет в остаточной сети кратчайший путь из s в t со свободной пропускной способностью.",
    found: (route, amt) => `Увеличивающий путь ${route}, узкое место ${amt}.`,
    added: (route, amt, total) => `Пускаем ${amt} по ${route}. |f| = ${total}.`,
    undo: (a, b) => ` Путь идёт по обратному ребру и отменяет часть потока на ${a} → ${b}.`,
    final: (total) =>
      `Увеличивающих путей больше нет. Пунктирный разрез пересекает только насыщенные рёбра, их пропускные способности в сумме дают ${total} = |f|: по теореме о максимальном потоке и минимальном разрезе поток максимален.`,
    cut: (total) => `Мин. разрез: ${total}`,
    split: (airport, s1, s2) => `${airport}: ${s1} / ${s2}`,
    tryNote:
      "Вершины a и b получают из s полную пропускную способность и делят её между двумя исходящими рёбрами. Всё сверх пропускной способности ребра теряется. c, d и e делят поровну, а каждая vᵢ передаёт не больше, чем позволяет её ребро в t.",
    stuck: (n) => `потеряно ${n}`,
    legendMax: "Сплошные: максимальный поток",
    legendYours: "Пунктир: ваше деление",
    even: "Поровну",
    matched: "Вы сравнялись с максимальным потоком.",
    compareNote:
      "Деление поровну насыщает одни рёбра и оставляет другие полупустыми. Увеличивающие пути направляют поток туда, где осталась остаточная пропускная способность.",
    svgAria: (total) => `Сеть из s в t с 12 вершинами. Величина потока ${total}.`,
    region: (name, got, need) => `${name}: ${got} из ${need}`,
  },
  ka: {
    k: (n) => `${n}`,
    intro: "ყოველ წიბოზე f = 0. ალგორითმი ნარჩენ ქსელში ეძებს უმოკლეს s–t გზას თავისუფალი გამტარუნარიანობით.",
    found: (route, amt) => `გამადიდებელი გზა ${route}, ვიწრო ადგილი ${amt}.`,
    added: (route, amt, total) => `${route}-ზე ვატარებთ ${amt}-ს. |f| = ${total}.`,
    undo: (a, b) => ` გზა უკუწიბოს იყენებს და ${a} → ${b}-ზე ნაკადის ნაწილს აუქმებს.`,
    final: (total) =>
      `გამადიდებელი გზა აღარ დარჩა. პუნქტირიანი ჭრილი მხოლოდ გაჯერებულ წიბოებს კვეთს, მათი გამტარუნარიანობების ჯამია ${total} = |f|: მაქსიმალური ნაკადისა და მინიმალური ჭრილის თეორემით ნაკადი მაქსიმალურია.`,
    cut: (total) => `მინ. ჭრილი: ${total}`,
    split: (airport, s1, s2) => `${airport}: ${s1} / ${s2}`,
    tryNote:
      "a და b წვეროები s-დან სრულ გამტარუნარიანობას იღებენ და ორ გამავალ წიბოს შორის ყოფენ. წიბოს გამტარუნარიანობაზე მეტი იკარგება. c, d და e თანაბრად ყოფენ, ხოლო ყოველი vᵢ გადასცემს არაუმეტეს იმისა, რასაც მისი წიბო t-მდე უშვებს.",
    stuck: (n) => `დაიკარგა ${n}`,
    legendMax: "მთლიანი: მაქსიმალური ნაკადი",
    legendYours: "პუნქტირი: თქვენი გაყოფა",
    even: "თანაბრად",
    matched: "მაქსიმალურ ნაკადს გაუტოლდით.",
    compareNote:
      "თანაბარი გაყოფა ზოგ წიბოს აჯერებს და ზოგს ნახევრად ცარიელს ტოვებს. გამადიდებელი გზები ნაკადს იქ მიმართავს, სადაც ნარჩენი გამტარუნარიანობა დარჩა.",
    svgAria: (total) => `ქსელი s-დან t-მდე 12 წვეროთი. ნაკადის სიდიდე ${total}.`,
    region: (name, got, need) => `${name}: ${got} / ${need}`,
  },
};

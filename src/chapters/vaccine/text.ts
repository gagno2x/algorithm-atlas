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
    k: (n) => `${n}k`,
    intro: "Every pipe is empty. The algorithm looks for any route from the factory to a region that still has room.",
    found: (route, amt) => `Route ${route} has room for ${amt} more doses.`,
    added: (route, amt, total) => `Route ${route} carries ${amt} more doses. Total: ${total}.`,
    undo: (a, b) => ` It also takes back part of an earlier delivery on the ${a} → ${b} pipe.`,
    final: (total) =>
      `No route has room left. The dashed blade crosses only full pipes, and together they carry ${total} doses: nothing more can get through.`,
    cut: (total) => `Bottleneck: ${total}`,
    split: (airport, s1, s2) => `${airport}: ${s1} / ${s2}`,
    tryNote:
      "Each airport gets a full load and splits it between two cold stores. Anything above a pipe's limit gets stuck. Cold stores split evenly between their regions, and a region takes only what it needs.",
    stuck: (n) => `${n} stuck`,
    legendMax: "Solid: maximum flow",
    legendYours: "Dashed: your split",
    even: "Even split",
    matched: "You matched the maximum flow.",
    compareNote:
      "Splitting evenly overflows some pipes and leaves others half empty. Maximum flow sends each dose where there is room.",
    svgAria: (total) =>
      `Vaccine network: a factory, two airports, three cold stores and five regions. ${total} doses delivered per day.`,
    region: (name, got, need) => `${name}: ${got} of ${need}`,
  },
  ru: {
    k: (n) => `${n} тыс.`,
    intro: "Все трубы пусты. Алгоритм ищет любой маршрут от завода до региона, где ещё есть место.",
    found: (route, amt) => `Маршрут ${route}: есть место ещё для ${amt} доз.`,
    added: (route, amt, total) => `Маршрут ${route} везёт ещё ${amt} доз. Всего: ${total}.`,
    undo: (a, b) => ` Заодно он отменяет часть прошлой поставки по трубе ${a} → ${b}.`,
    final: (total) =>
      `Свободных маршрутов не осталось. Пунктирное лезвие пересекает только полные трубы, и вместе они пропускают ${total} доз: больше пройти не может.`,
    cut: (total) => `Узкое место: ${total}`,
    split: (airport, s1, s2) => `${airport}: ${s1} / ${s2}`,
    tryNote:
      "Каждый аэропорт получает полную партию и делит её между двумя складами. Всё, что выше предела трубы, застревает. Склады делят дозы поровну между своими регионами, а регион берёт не больше, чем нужно.",
    stuck: (n) => `${n} застряло`,
    legendMax: "Сплошные: максимальный поток",
    legendYours: "Пунктир: ваше деление",
    even: "Поровну",
    matched: "Вы догнали максимальный поток.",
    compareNote:
      "При делении поровну одни трубы переполнены, а другие наполовину пусты. Максимальный поток отправляет каждую дозу туда, где есть место.",
    svgAria: (total) =>
      `Сеть поставок вакцин: завод, два аэропорта, три склада и пять регионов. Доставлено в день: ${total}.`,
    region: (name, got, need) => `${name}: ${got} из ${need}`,
  },
  ka: {
    k: (n) => `${n} ათ.`,
    intro: "ყველა მილი ცარიელია. ალგორითმი ეძებს ნებისმიერ გზას ქარხნიდან რეგიონამდე, სადაც ჯერ კიდევ არის ადგილი.",
    found: (route, amt) => `გზაზე ${route} კიდევ ${amt} დოზის ადგილია.`,
    added: (route, amt, total) => `გზა ${route} კიდევ ${amt} დოზას ატარებს. სულ: ${total}.`,
    undo: (a, b) => ` ამავდროულად ის აუქმებს ადრინდელი მიწოდების ნაწილს მილზე ${a} → ${b}.`,
    final: (total) =>
      `თავისუფალი გზა აღარ დარჩა. წყვეტილი ხაზი მხოლოდ სავსე მილებს კვეთს და ერთად ისინი სულ ${total} დოზას ატარებს: მეტი ვეღარ გაივლის.`,
    cut: (total) => `ვიწრო ადგილი: ${total}`,
    split: (airport, s1, s2) => `${airport}: ${s1} / ${s2}`,
    tryNote:
      "ყოველი აეროპორტი სრულ პარტიას იღებს და ორ საწყობს შორის ყოფს. რაც მილის ზღვარს აღემატება, იჭედება. საწყობები დოზებს თანაბრად უნაწილებენ თავიანთ რეგიონებს, რეგიონი კი მხოლოდ საჭირო რაოდენობას იღებს.",
    stuck: (n) => `${n} გაიჭედა`,
    legendMax: "მთლიანი ხაზი: მაქსიმალური ნაკადი",
    legendYours: "წყვეტილი ხაზი: თქვენი განაწილება",
    even: "თანაბრად",
    matched: "თქვენ მაქსიმალურ ნაკადს დაეწიეთ.",
    compareNote:
      "თანაბარი გაყოფისას ზოგი მილი გადავსებულია, ზოგი კი ნახევრად ცარიელი. მაქსიმალური ნაკადი ყოველ დოზას იქ აგზავნის, სადაც ადგილია.",
    svgAria: (total) =>
      `ვაქცინების ქსელი: ქარხანა, ორი აეროპორტი, სამი საწყობი და ხუთი რეგიონი. დღეში მიწოდებულია ${total}.`,
    region: (name, got, need) => `${name}: ${got} / ${need}`,
  },
};

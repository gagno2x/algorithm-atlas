import type { Lang } from "../../i18n/strings";

interface AmbulanceText {
  legend: string;
  capStart: string;
  capWave: (n: number, total: number, m: string) => string;
  capRoute: (m: string) => string;
  tryEmpty: string;
  tryFull: string;
  compareCta: string;
  ruleNote: string;
  noYours: string;
  matched: string;
  beat: string;
  barNote: string;
  mapLabel: string;
  mapKeys: string;
  station: string;
  yourStation: string;
  route: string;
}

export const TEXT: Record<Lang, AmbulanceText> = {
  en: {
    legend: "Distance d(v)",
    capStart: "The algorithm's three centres. Every other vertex starts at d(v) = ∞.",
    capWave: (n, total, m) =>
      `Dijkstra has settled ${n} of ${total} vertices, always the one with the smallest tentative distance. Largest so far: ${m}.`,
    capRoute: (m) =>
      `Every vertex now has its exact distance. The farthest is at ${m}, and its shortest path must use a crossing.`,
    tryEmpty: "No centres yet.",
    tryFull: "Three centres placed. Tap one to remove it.",
    compareCta: "Compare with the algorithm",
    ruleNote: "Rule of thumb: three centres evenly spaced along the middle row.",
    noYours: "Place your own centres first.",
    matched: "You matched the algorithm.",
    beat: "You beat the greedy placement. k-median is NP-hard: greedy with swaps is a heuristic, not a guarantee.",
    barNote: "Bars show the share of vertices within distance 8.",
    mapLabel: "Weighted grid graph. Each cell is coloured by its shortest-path distance to the nearest centre.",
    mapKeys: "Arrow keys move the cursor. Enter places or removes a centre.",
    station: "Centre",
    yourStation: "Your centre",
    route: "Shortest path to the farthest vertex",
  },
  ru: {
    legend: "Расстояние d(v)",
    capStart: "Три центра, выбранные алгоритмом. У остальных вершин пока d(v) = ∞.",
    capWave: (n, total, m) =>
      `Дейкстра зафиксировал ${n} из ${total} вершин, всегда с наименьшим предварительным расстоянием. Наибольшее пока: ${m}.`,
    capRoute: (m) =>
      `У каждой вершины теперь точное расстояние. Самая дальняя — на расстоянии ${m}, и её кратчайший путь проходит через переход.`,
    tryEmpty: "Центров пока нет.",
    tryFull: "Три центра на месте. Нажмите на центр, чтобы убрать его.",
    compareCta: "Сравнить с алгоритмом",
    ruleNote: "Правило на глаз: три центра на равном расстоянии вдоль средней строки.",
    noYours: "Сначала расставьте свои центры.",
    matched: "Вы сравнялись с алгоритмом.",
    beat: "Вы обошли жадную расстановку. Задача k-медианы NP-трудна: жадный выбор с обменами — эвристика, а не гарантия.",
    barNote: "Полосы показывают долю вершин в пределах расстояния 8.",
    mapLabel: "Взвешенный граф-сетка. Цвет клетки показывает кратчайшее расстояние до ближайшего центра.",
    mapKeys: "Стрелки двигают курсор. Enter ставит или убирает центр.",
    station: "Центр",
    yourStation: "Ваш центр",
    route: "Кратчайший путь к самой дальней вершине",
  },
  ka: {
    legend: "მანძილი d(v)",
    capStart: "ალგორითმის მიერ არჩეული სამი ცენტრი. დანარჩენ წვეროებს ჯერ d(v) = ∞ აქვს.",
    capWave: (n, total, m) =>
      `დეიქსტრამ ${total} წვეროდან ${n} დააფიქსირა, ყოველთვის უმცირესი წინასწარი მანძილით. ჯერჯერობით უდიდესი: ${m}.`,
    capRoute: (m) =>
      `ახლა ყოველ წვეროს ზუსტი მანძილი აქვს. ყველაზე შორეული ${m} მანძილზეა და მისი უმოკლესი გზა გადასასვლელზე გადის.`,
    tryEmpty: "ცენტრები ჯერ არ არის.",
    tryFull: "სამივე ცენტრი განთავსებულია. შეეხეთ ცენტრს, რომ მოაშოროთ.",
    compareCta: "ალგორითმთან შედარება",
    ruleNote: "მარტივი წესი: სამი ცენტრი თანაბარი დაშორებით, შუა რიგის გასწვრივ.",
    noYours: "ჯერ საკუთარი ცენტრები განათავსეთ.",
    matched: "ალგორითმის შედეგს გაუტოლდით.",
    beat: "ხარბ განლაგებას აჯობეთ. k-მედიანა NP-რთულია: ხარბი არჩევანი გაცვლებით ევრისტიკაა და არა გარანტია.",
    barNote: "ზოლები აჩვენებს წვეროების წილს მანძილით ≤ 8.",
    mapLabel: "წონიანი ბადე-გრაფი. უჯრის ფერი აჩვენებს უმოკლეს მანძილს უახლოეს ცენტრამდე.",
    mapKeys: "ისრები კურსორს ამოძრავებს. Enter ცენტრს დგამს ან აშორებს.",
    station: "ცენტრი",
    yourStation: "თქვენი ცენტრი",
    route: "უმოკლესი გზა ყველაზე შორეულ წვერომდე",
  },
};

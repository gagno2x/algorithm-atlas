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
    legend: "Driving time",
    capStart: "The algorithm's three stations. No block knows its driving time yet.",
    capWave: (n, total, m) =>
      `The wave has settled ${n} of ${total} blocks, always the closest one first. The farthest so far: ${m} min.`,
    capRoute: (m) =>
      `Every block now has a true driving time. The slowest is ${m} min away, and its route follows the streets and bridges.`,
    tryEmpty: "No stations yet.",
    tryFull: "Three stations placed. Tap one to remove it.",
    compareCta: "Compare with the algorithm",
    ruleNote: "Rule of thumb: three stations spaced evenly along the middle street.",
    noYours: "Place your own stations first.",
    matched: "You matched the algorithm.",
    beat: "You beat the greedy algorithm. Greedy is a good guess, not a guarantee.",
    barNote: "Bars show the people reached within 8 min.",
    mapLabel: "City map. Each block is coloured by the driving time from the nearest station.",
    mapKeys: "Arrow keys move the cursor. Enter places or removes a station.",
    station: "Station",
    yourStation: "Your station",
    route: "Route to the slowest block",
  },
  ru: {
    legend: "Время в пути",
    capStart: "Три станции, выбранные алгоритмом. Время в пути пока не известно ни для одного квартала.",
    capWave: (n, total, m) =>
      `Волна охватила ${n} из ${total} кварталов, всегда начиная с ближайшего. Самый дальний пока: ${m} мин.`,
    capRoute: (m) =>
      `Теперь у каждого квартала есть настоящее время в пути. Самый дальний — в ${m} мин, и маршрут к нему идёт по улицам и мостам.`,
    tryEmpty: "Станций пока нет.",
    tryFull: "Три станции на месте. Нажмите на станцию, чтобы убрать её.",
    compareCta: "Сравнить с алгоритмом",
    ruleNote: "Правило на глаз: три станции на равном расстоянии вдоль средней улицы.",
    noYours: "Сначала расставьте свои станции.",
    matched: "Вы сравнялись с алгоритмом.",
    beat: "Вы обошли жадный алгоритм. Жадный выбор — хорошая догадка, а не гарантия.",
    barNote: "Полосы показывают, до скольких людей доедут за 8 мин.",
    mapLabel: "Карта города. Цвет квартала показывает время в пути от ближайшей станции.",
    mapKeys: "Стрелки двигают курсор. Enter ставит или убирает станцию.",
    station: "Станция",
    yourStation: "Ваша станция",
    route: "Маршрут к самому дальнему кварталу",
  },
  ka: {
    legend: "მგზავრობის დრო",
    capStart: "ალგორითმის მიერ არჩეული სამი სადგური. ჯერ არც ერთი კვარტლის მგზავრობის დრო არ ვიცით.",
    capWave: (n, total, m) =>
      `ტალღამ ${total} კვარტლიდან ${n} მოიცვა, ყოველთვის უახლოესიდან იწყებს. ჯერჯერობით ყველაზე შორეული: ${m} წთ.`,
    capRoute: (m) =>
      `ახლა ყველა კვარტალს ნამდვილი მგზავრობის დრო აქვს. ყველაზე შორეული ${m} წუთის სავალზეა, მარშრუტი კი ქუჩებსა და ხიდებზე გადის.`,
    tryEmpty: "სადგურები ჯერ არ არის.",
    tryFull: "სამივე სადგური განთავსებულია. შეეხეთ სადგურს, რომ მოაშოროთ.",
    compareCta: "ალგორითმთან შედარება",
    ruleNote: "მარტივი წესი: სამი სადგური თანაბარი დაშორებით, შუა ქუჩის გასწვრივ.",
    noYours: "ჯერ საკუთარი სადგურები განათავსეთ.",
    matched: "ალგორითმის შედეგს გაუტოლდით.",
    beat: "ხარბ ალგორითმს აჯობეთ. ხარბი არჩევანი კარგი ვარაუდია და არა გარანტია.",
    barNote: "ზოლები აჩვენებს, რამდენ ადამიანთან მივა სასწრაფო 8 წუთში.",
    mapLabel: "ქალაქის რუკა. კვარტლის ფერი აჩვენებს მგზავრობის დროს უახლოესი სადგურიდან.",
    mapKeys: "ისრები კურსორს ამოძრავებს. Enter სადგურს დგამს ან აშორებს.",
    station: "სადგური",
    yourStation: "თქვენი სადგური",
    route: "მარშრუტი ყველაზე შორეულ კვარტლამდე",
  },
};

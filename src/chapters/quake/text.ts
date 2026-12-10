import type { Lang } from "../../i18n/strings";

interface QuakeText {
  capInit: string;
  capAssign: (n: number) => string;
  capMove: (n: number) => string;
  capDone: (n: number) => string;
  spread: string;
  team: (n: number) => string;
  pinAria: (n: number) => string;
  ruleNote: string;
  matched: string;
  beat: string;
  compareCta: string;
  mapLabel: string;
  reachNote: string;
  restart: string;
}

export const TEXT: Record<Lang, QuakeText> = {
  en: {
    capInit: "Five teams start on signals far apart from each other, picked by k-means++.",
    capAssign: (n) => `Round ${n}: every signal joins its nearest team.`,
    capMove: (n) => `Round ${n}: each team walks to the centre of its signals.`,
    capDone: (n) => `In round ${n} nobody switched teams. The search zones are settled.`,
    spread: "Spread, lower is tighter",
    team: (n) => `Team ${n}`,
    pinAria: (n) => `Team ${n}. Use the arrow keys to move it.`,
    ruleNote: "Rule of thumb: one team in the centre, four around it.",
    matched: "You matched k-means.",
    beat: "You beat k-means. It looks for tight clusters, not for the widest reach.",
    compareCta: "Compare with k-means",
    mapLabel: "Map of distress signals with five rescue teams and their search zones.",
    reachNote: "Each circle is the area a team can search in time.",
    restart: "Back to the start line",
  },
  ru: {
    capInit: "Пять групп стартуют с сигналов, далёких друг от друга. Их выбирает k-means++.",
    capAssign: (n) => `Раунд ${n}: каждый сигнал присоединяется к ближайшей группе.`,
    capMove: (n) => `Раунд ${n}: каждая группа переходит в центр своих сигналов.`,
    capDone: (n) => `В раунде ${n} никто не сменил группу. Зоны поиска найдены.`,
    spread: "Разброс, чем меньше, тем плотнее",
    team: (n) => `Группа ${n}`,
    pinAria: (n) => `Группа ${n}. Двигайте её стрелками.`,
    ruleNote: "Правило на глаз: одна группа в центре, четыре вокруг.",
    matched: "Вы сравнялись с k-means.",
    beat: "Вы обошли k-means. Он ищет плотные скопления, а не максимальный охват.",
    compareCta: "Сравнить с k-means",
    mapLabel: "Карта сигналов бедствия с пятью спасательными группами и их зонами поиска.",
    reachNote: "Круг — территория, которую группа успеет обыскать.",
    restart: "Вернуть на линию старта",
  },
  ka: {
    capInit: "ხუთი ჯგუფი ერთმანეთისგან შორს მდებარე სიგნალებიდან იწყებს. მათ k-means++ ირჩევს.",
    capAssign: (n) => `რაუნდი ${n}: ყოველი სიგნალი უახლოეს ჯგუფს უერთდება.`,
    capMove: (n) => `რაუნდი ${n}: ყოველი ჯგუფი თავისი სიგნალების ცენტრში გადადის.`,
    capDone: (n) => `რაუნდ ${n}-ში ჯგუფი არავის შეუცვლია. საძიებო ზონები დადგენილია.`,
    spread: "გაფანტულობა, რაც ნაკლებია, მით უფრო მჭიდროა",
    team: (n) => `ჯგუფი ${n}`,
    pinAria: (n) => `ჯგუფი ${n}. გადაადგილეთ ისრიანი ღილაკებით.`,
    ruleNote: "მარტივი წესი: ერთი ჯგუფი ცენტრში, ოთხი მის გარშემო.",
    matched: "k-means-ის შედეგს გაუტოლდით.",
    beat: "k-means-ს აჯობეთ. ის მჭიდრო გროვებს ეძებს და არა ყველაზე ფართო დაფარვას.",
    compareCta: "k-means-თან შედარება",
    mapLabel: "დახმარების სიგნალების რუკა ხუთი სამაშველო ჯგუფითა და მათი საძიებო ზონებით.",
    reachNote: "წრე ის ტერიტორიაა, რომლის დათვალიერებასაც ჯგუფი დროულად ასწრებს.",
    restart: "სასტარტო ხაზზე დაბრუნება",
  },
};

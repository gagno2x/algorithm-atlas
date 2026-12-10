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
    capInit: "k-means++ picks five starting centres, each far from the ones already chosen.",
    capAssign: (n) => `Iteration ${n}, assign: every point joins its nearest centre.`,
    capMove: (n) => `Iteration ${n}, update: each centre moves to the mean of its points.`,
    capDone: (n) => `In iteration ${n} no point changed cluster. Lloyd's algorithm has converged.`,
    spread: "Sum of squared distances, lower is better",
    team: (n) => `μ${n}`,
    pinAria: (n) => `Centre μ${n}. Use the arrow keys to move it.`,
    ruleNote: "Rule of thumb: one centre in the middle, four around it.",
    matched: "You matched k-means.",
    beat: "You beat k-means on coverage. k-means minimises squared distances, not the number of points within r.",
    compareCta: "Compare with k-means",
    mapLabel: "Points in the plane with five centres and a circle of radius r around each.",
    reachNote: "Each circle has radius r around its centre.",
    restart: "Back to the start",
  },
  ru: {
    capInit: "k-means++ выбирает пять стартовых центров, каждый подальше от уже выбранных.",
    capAssign: (n) => `Итерация ${n}, назначение: каждая точка относится к ближайшему центру.`,
    capMove: (n) => `Итерация ${n}, обновление: каждый центр переходит в среднее своих точек.`,
    capDone: (n) => `На итерации ${n} ни одна точка не сменила кластер. Алгоритм Ллойда сошёлся.`,
    spread: "Сумма квадратов расстояний, чем меньше, тем лучше",
    team: (n) => `μ${n}`,
    pinAria: (n) => `Центр μ${n}. Двигайте его стрелками.`,
    ruleNote: "Правило на глаз: один центр в середине, четыре вокруг.",
    matched: "Вы сравнялись с k-means.",
    beat: "Вы обошли k-means по охвату. k-means минимизирует квадраты расстояний, а не число точек в радиусе r.",
    compareCta: "Сравнить с k-means",
    mapLabel: "Точки на плоскости, пять центров и круг радиуса r вокруг каждого.",
    reachNote: "Каждый круг — радиус r вокруг своего центра.",
    restart: "Вернуть в начало",
  },
  ka: {
    capInit: "k-means++ ირჩევს ხუთ საწყის ცენტრს, თითოეულს უკვე არჩეულებისგან შორს.",
    capAssign: (n) => `იტერაცია ${n}, მიკუთვნება: ყოველი წერტილი უახლოეს ცენტრს უერთდება.`,
    capMove: (n) => `იტერაცია ${n}, განახლება: ყოველი ცენტრი თავისი წერტილების საშუალოში გადადის.`,
    capDone: (n) => `იტერაცია ${n}-ში არცერთ წერტილს კლასტერი არ შეუცვლია. ლოიდის ალგორითმი დაკრებადდა.`,
    spread: "მანძილების კვადრატების ჯამი, რაც ნაკლები, მით უკეთესი",
    team: (n) => `μ${n}`,
    pinAria: (n) => `ცენტრი μ${n}. გადაადგილეთ ისრიანი ღილაკებით.`,
    ruleNote: "მარტივი წესი: ერთი ცენტრი შუაში, ოთხი მის გარშემო.",
    matched: "k-means-ის შედეგს გაუტოლდით.",
    beat: "დაფარვით k-means-ს აჯობეთ. k-means მანძილების კვადრატებს ამინიმუმებს და არა r რადიუსში წერტილების რაოდენობას.",
    compareCta: "k-means-თან შედარება",
    mapLabel: "წერტილები სიბრტყეზე, ხუთი ცენტრი და r რადიუსის წრე თითოეულის გარშემო.",
    reachNote: "ყოველი წრე r რადიუსისაა თავისი ცენტრის გარშემო.",
    restart: "დასაწყისში დაბრუნება",
  },
};

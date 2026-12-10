import type { Lang } from "../../i18n/strings";

/** Student names as each language writes them. The data uses the Latin spelling as the key. */
/** Elements of A as each language writes them. The data uses the original keys. */
export const STUDENT_NAMES: Record<Lang, Record<string, string>> = {
  en: {
    Nino: "a₁",
    Luka: "a₂",
    Mariam: "a₃",
    Giorgi: "a₄",
    Ana: "a₅",
    Saba: "a₆",
    Elene: "a₇",
    Davit: "a₈",
    Tamar: "a₉",
    Nika: "a₁₀",
    Salome: "a₁₁",
    Levan: "a₁₂",
  },
  ru: {
    Nino: "a₁",
    Luka: "a₂",
    Mariam: "a₃",
    Giorgi: "a₄",
    Ana: "a₅",
    Saba: "a₆",
    Elene: "a₇",
    Davit: "a₈",
    Tamar: "a₉",
    Nika: "a₁₀",
    Salome: "a₁₁",
    Levan: "a₁₂",
  },
  ka: {
    Nino: "a₁",
    Luka: "a₂",
    Mariam: "a₃",
    Giorgi: "a₄",
    Ana: "a₅",
    Saba: "a₆",
    Elene: "a₇",
    Davit: "a₈",
    Tamar: "a₉",
    Nika: "a₁₀",
    Salome: "a₁₁",
    Levan: "a₁₂",
  },
};

export interface SchoolText {
  intro: string;
  propose: (s: string, sc: string, rank: number) => string;
  accept: (s: string, sc: string) => string;
  reject: (s: string, sc: string) => string;
  bump: (s: string, sc: string, by: string) => string;
  done: string;
  hint: string;
  picked: (s: string) => string;
  full: (sc: string) => string;
  student: (s: string, prefs: string[], placedAt: string | null) => string;
  school: (sc: string, free: number, seats: number) => string;
  naive: string;
  compareTitle: string;
  gsValue: string;
  none: string;
  nobel: string;
  legendGs: string;
  legendUnfair: string;
  matched: string;
  /** Shown until every student has a seat: fairness is only checked on a full match. */
  finishFirst: (left: number) => string;
  diagram: (students: number, schools: number) => string;
}

export const SCHOOL_TEXT: Record<Lang, SchoolText> = {
  en: {
    intro: "No proposals yet. Each a ∈ A starts with the first b on its list.",
    propose: (s, sc, k) => `${s} proposes to ${sc}, its choice ${k}.`,
    accept: (s, sc) => `${sc} has a free place, so it holds ${s} for now.`,
    reject: (s, sc) => `${sc} is full and prefers everyone it holds, so it rejects ${s}.`,
    bump: (s, sc, by) => `${sc} is full but prefers ${by} to ${s}, so ${s} is released and proposes to its next choice.`,
    done: "A round with no rejection: the matching is final and stable.",
    hint: "Tap an element of A, then an element of B with a free place. Tap a matched element of A to free its place.",
    picked: (s) => `${s} is selected. Now pick an element of B.`,
    full: (sc) => `${sc} has no free place.`,
    student: (s, prefs, at) => `${s}. Preferences: ${prefs.join(", ")}. ${at ? `Matched to ${at}.` : "Unmatched."}`,
    school: (sc, free, seats) => `${sc}: ${free} of ${seats} places free`,
    naive: "First come, first served",
    compareTitle: "Blocking pairs, fewer is better",
    gsValue: "0, stable",
    none: "–",
    nobel:
      "Deferred acceptance always terminates with a stable matching, and every element of A gets the best partner it can have in any stable matching (Gale and Shapley, 1962).",
    legendGs: "Algorithm's matching",
    legendUnfair: "Blocking pair: both prefer each other",
    matched: "Your matching is stable too: it has no blocking pair.",
    finishFirst: (n) => (n === 1 ? "Match 1 more element of A, then I check for blocking pairs." : `Match ${n} more elements of A, then I check for blocking pairs.`),
    diagram: (a, b) => `${a} elements of A on the left, ${b} elements of B on the right, joined by proposal edges.`,
  },
  ru: {
    intro: "Предложений ещё нет. Каждый a ∈ A начинает с первого b в своём списке.",
    propose: (s, sc, k) => `${s} делает предложение ${sc}, выбор №${k}.`,
    accept: (s, sc) => `У ${sc} есть свободное место, ${sc} пока принимает ${s}.`,
    reject: (s, sc) => `У ${sc} мест нет, и все принятые стоят в его списке выше. ${sc} отказывает ${s}.`,
    bump: (s, sc, by) => `У ${sc} мест нет, но ${by} в его списке выше, чем ${s}. ${s} освобождается и делает предложение следующему.`,
    done: "Раунд без отказов: паросочетание окончательное и устойчивое.",
    hint: "Выберите элемент A, затем элемент B со свободным местом. Нажмите на сопоставленный элемент A, чтобы освободить место.",
    picked: (s) => `Выбран ${s}. Теперь выберите элемент B.`,
    full: (sc) => `У ${sc} нет свободных мест.`,
    student: (s, prefs, at) => `${s}. Предпочтения: ${prefs.join(", ")}. ${at ? `Пара: ${at}.` : "Без пары."}`,
    school: (sc, free, seats) => `${sc}: свободно ${free} из ${seats}`,
    naive: "Кто первый, того и место",
    compareTitle: "Блокирующие пары, чем меньше, тем лучше",
    gsValue: "0, устойчиво",
    none: "–",
    nobel:
      "Отложенное принятие всегда завершается устойчивым паросочетанием, и каждый элемент A получает лучшего партнёра, возможного в каком-либо устойчивом паросочетании (Гейл и Шепли, 1962).",
    legendGs: "Паросочетание алгоритма",
    legendUnfair: "Блокирующая пара: оба предпочитают друг друга",
    matched: "Ваше паросочетание тоже устойчиво: блокирующих пар нет.",
    finishFirst: (n) => `Сопоставьте ещё ${n} из A, и я проверю блокирующие пары.`,
    diagram: (a, b) => `Слева ${a} элементов A, справа ${b} элемента B, их соединяют рёбра предложений.`,
  },
  ka: {
    intro: "შეთავაზებები ჯერ არ არის. ყოველი a ∈ A თავისი სიის პირველი b-ით იწყებს.",
    propose: (s, sc, k) => `${s} სთავაზობს ${sc}-ს, არჩევანი №${k}.`,
    accept: (s, sc) => `${sc}-ს თავისუფალი ადგილი აქვს და ${s}-ს დროებით იღებს.`,
    reject: (s, sc) => `${sc}-ს ადგილი აღარ აქვს და ყველა მიღებული მის სიაში უფრო მაღლაა. ${sc} უარს ეუბნება ${s}-ს.`,
    bump: (s, sc, by) => `${sc}-ს ადგილი აღარ აქვს, მაგრამ მის სიაში ${by} უფრო მაღლაა, ვიდრე ${s}. ${s} თავისუფლდება და შემდეგს სთავაზობს.`,
    done: "რაუნდი უარის გარეშე: წყვილება საბოლოო და მდგრადია.",
    hint: "აირჩიეთ A-ს ელემენტი, შემდეგ B-ს ელემენტი თავისუფალი ადგილით. ადგილის გასათავისუფლებლად დააჭირეთ დაწყვილებულ A-ს ელემენტს.",
    picked: (s) => `არჩეულია ${s}. ახლა აირჩიეთ B-ს ელემენტი.`,
    full: (sc) => `${sc}-ს თავისუფალი ადგილი არ აქვს.`,
    student: (s, prefs, at) => `${s}. პრიორიტეტები: ${prefs.join(", ")}. ${at ? `წყვილი: ${at}.` : "წყვილის გარეშე."}`,
    school: (sc, free, seats) => `${sc}: თავისუფალია ${free} / ${seats}`,
    naive: "ვინც პირველი, ის იღებს",
    compareTitle: "მბლოკავი წყვილები, რაც ნაკლები, მით უკეთესი",
    gsValue: "0, მდგრადი",
    none: "–",
    nobel:
      "გადადებული მიღება ყოველთვის მდგრადი წყვილებით სრულდება და A-ს ყოველი ელემენტი იღებს საუკეთესო პარტნიორს, რომელიც მას რომელიმე მდგრად წყვილებაში შეიძლება ჰყავდეს (გეილი და შეპლი, 1962).",
    legendGs: "ალგორითმის წყვილება",
    legendUnfair: "მბლოკავი წყვილი: ორივეს ერთმანეთი ურჩევნია",
    matched: "თქვენი წყვილებაც მდგრადია: მბლოკავი წყვილი არ არის.",
    finishFirst: (n) => `დააწყვილეთ A-დან კიდევ ${n} და შემდეგ მბლოკავ წყვილებს შევამოწმებ.`,
    diagram: (a, b) => `მარცხნივ A-ს ${a} ელემენტია, მარჯვნივ B-ს ${b} ელემენტი, მათ შეთავაზებების წიბოები აკავშირებს.`,
  },
};

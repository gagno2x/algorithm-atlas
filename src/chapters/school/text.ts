import type { Lang } from "../../i18n/strings";

/** Student names as each language writes them. The data uses the Latin spelling as the key. */
export const STUDENT_NAMES: Record<Lang, Record<string, string>> = {
  en: {},
  ru: {
    Nino: "Нино",
    Luka: "Лука",
    Mariam: "Мариам",
    Giorgi: "Гиорги",
    Ana: "Ана",
    Saba: "Саба",
    Elene: "Элене",
    Davit: "Давит",
    Tamar: "Тамар",
    Nika: "Ника",
    Salome: "Саломе",
    Levan: "Леван",
  },
  ka: {
    Nino: "ნინო",
    Luka: "ლუკა",
    Mariam: "მარიამი",
    Giorgi: "გიორგი",
    Ana: "ანა",
    Saba: "საბა",
    Elene: "ელენე",
    Davit: "დავითი",
    Tamar: "თამარი",
    Nika: "ნიკა",
    Salome: "სალომე",
    Levan: "ლევანი",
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
    intro: "Nobody has applied yet. Each student starts with their favourite school.",
    propose: (s, sc, k) => `${s} applies to ${sc}, choice ${k}.`,
    accept: (s, sc) => `${sc} has a free seat, so ${s} holds it for now.`,
    reject: (s, sc) => `${sc} is full and prefers everyone it holds, so ${s} is turned away.`,
    bump: (s, sc, by) => `${sc} is full but prefers ${by} to ${s}, so ${s} is bumped and tries the next choice.`,
    done: "Nobody is rejected any more, so every seat is now final.",
    hint: "Tap a student, then a school with a free seat. Tap a placed student to free the seat.",
    picked: (s) => `${s} is selected. Now pick a school.`,
    full: (sc) => `${sc} has no free seat.`,
    student: (s, prefs, at) => `${s}. Choices: ${prefs.join(", ")}. ${at ? `Placed at ${at}.` : "Not placed."}`,
    school: (sc, free, seats) => `${sc}: ${free} of ${seats} seats free`,
    naive: "First come, first served",
    compareTitle: "Unfair pairs, fewer is better",
    gsValue: "0, stable",
    none: "–",
    nobel:
      "Lloyd Shapley and Alvin Roth shared the 2012 Nobel Prize in Economics for the theory of stable matching and for putting it to work.",
    legendGs: "Algorithm's match",
    legendUnfair: "Unfair pair: both would rather switch",
    matched: "Your match is stable too. Nobody has a reason to appeal.",
    finishFirst: (n) => (n === 1 ? "Place 1 more student, then I check for unfair pairs." : `Place ${n} more students, then I check for unfair pairs.`),
    diagram: (a, b) => `${a} students on the left, ${b} schools on the right, joined by application ribbons.`,
  },
  ru: {
    intro: "Заявок ещё нет. Каждый ученик начинает с любимой школы.",
    propose: (s, sc, k) => `${s} подаёт заявку: ${sc}, выбор №${k}.`,
    accept: (s, sc) => `${sc}: есть свободное место, ${s} пока занимает его.`,
    reject: (s, sc) => `${sc}: мест нет, и все принятые стоят в списке выше. ${s} получает отказ.`,
    bump: (s, sc, by) =>
      `${sc}: мест нет, но ${by} стоит в списке выше, чем ${s}. ${s} теряет место и пробует следующий выбор.`,
    done: "Отказов больше нет, поэтому все места теперь окончательные.",
    hint: "Выберите ученика, затем школу со свободным местом. Нажмите на распределённого ученика, чтобы освободить место.",
    picked: (s) => `Выбран ученик: ${s}. Теперь выберите школу.`,
    full: (sc) => `${sc}: свободных мест нет.`,
    student: (s, prefs, at) => `${s}. Выбор: ${prefs.join(", ")}. ${at ? `Место: ${at}.` : "Без места."}`,
    school: (sc, free, seats) => `${sc}: свободно ${free} из ${seats}`,
    naive: "Кто первый, того и место",
    compareTitle: "Нечестные пары, чем меньше, тем лучше",
    gsValue: "0, стабильно",
    none: "–",
    nobel:
      "Ллойд Шепли и Элвин Рот получили Нобелевскую премию по экономике 2012 года за теорию стабильных распределений и её применение на практике.",
    legendGs: "Распределение алгоритма",
    legendUnfair: "Нечестная пара: оба хотели бы поменяться",
    matched: "Ваше распределение тоже стабильно. Ни у кого нет причин для апелляции.",
    finishFirst: (n) => {
      const w = n % 10 === 1 && n % 100 !== 11 ? "ученика" : "учеников";
      return `Распределите ещё ${n} ${w}, и я проверю нечестные пары.`;
    },
    diagram: (a, b) => `Слева ${a} учеников, справа ${b} школы, их соединяют ленты заявок.`,
  },
  ka: {
    intro: "განაცხადი ჯერ არავის გაუგზავნია. ყოველი მოსწავლე საყვარელი სკოლით იწყებს.",
    propose: (s, sc, k) => `${s} განაცხადს აგზავნის: ${sc}, არჩევანი №${k}.`,
    accept: (s, sc) => `${sc}: თავისუფალი ადგილია და ${s} მას დროებით იკავებს.`,
    reject: (s, sc) => `${sc}: ადგილი აღარ არის და ყველა მიღებული სიაში უფრო მაღლაა. ${s} უარს იღებს.`,
    bump: (s, sc, by) =>
      `${sc}: ადგილი აღარ არის, მაგრამ სიაში ${by} უფრო მაღლაა, ვიდრე ${s}. ${s} ადგილს კარგავს და შემდეგ არჩევანს ცდის.`,
    done: "უარი აღარავის ეუბნებიან, ამიტომ ყველა ადგილი ახლა საბოლოოა.",
    hint: "აირჩიეთ მოსწავლე, შემდეგ სკოლა თავისუფალი ადგილით. ადგილის გასათავისუფლებლად დააჭირეთ განაწილებულ მოსწავლეს.",
    picked: (s) => `არჩეულია: ${s}. ახლა აირჩიეთ სკოლა.`,
    full: (sc) => `${sc}: თავისუფალი ადგილი არ არის.`,
    student: (s, prefs, at) => `${s}. არჩევანი: ${prefs.join(", ")}. ${at ? `ადგილი: ${at}.` : "ადგილის გარეშე."}`,
    school: (sc, free, seats) => `${sc}: თავისუფალია ${free} / ${seats}`,
    naive: "ვინც პირველი, ის იღებს",
    compareTitle: "უსამართლო წყვილები, რაც ნაკლები, მით უკეთესი",
    gsValue: "0, სტაბილური",
    none: "–",
    nobel:
      "ლოიდ შეპლიმ და ელვინ როთმა 2012 წლის ნობელის პრემია ეკონომიკაში სტაბილური განაწილების თეორიისა და მისი პრაქტიკაში გამოყენებისთვის გაიყვეს.",
    legendGs: "ალგორითმის განაწილება",
    legendUnfair: "უსამართლო წყვილი: ორივეს ურჩევნია გაცვლა",
    matched: "თქვენი განაწილებაც სტაბილურია. გასაჩივრების მიზეზი არავის აქვს.",
    finishFirst: (n) => `განაწილეთ კიდევ ${n} მოსწავლე და შემდეგ უსამართლო წყვილებს შევამოწმებ.`,
    diagram: (a, b) => `მარცხნივ ${a} მოსწავლეა, მარჯვნივ ${b} სკოლა, მათ განაცხადების ლენტები აკავშირებს.`,
  },
};

import type { Lang } from "../i18n/strings";
import type { LessonState } from "./journey";

/** Copy for stages, checkpoints, the starting check, lesson status and revisiting. */
export interface JourneyUI {
  states: Record<LessonState, string>;
  stateHelp: Record<LessonState, string>;
  orderNote: string;
  goalsTitle: string;
  core: string;
  optional: string;
  optionalNote: string;
  stageOf: (i: number, n: number) => string;
  continueLast: string;
  nextUp: string;

  placeTitle: string;
  placeBody: (n: number) => string;
  placeStart: string;
  placeResult: (stage: number, title: string) => string;
  placeAllRight: string;
  placeGo: string;
  placeRetake: string;
  placeFrom: (stage: number) => string;

  checkTitle: string;
  checkBody: (n: number) => string;
  checkStart: string;
  checkRetake: string;
  checkBest: (best: number, total: number) => string;
  question: (i: number, n: number) => string;
  answerPlaceholder: string;
  submit: string;
  cancel: string;
  close: string;
  score: (s: number, n: number) => string;
  passed: string;
  notPassed: string;
  markedKnown: string;
  toReview: string;
  untested: string;
  yourAnswer: string;
  correctAnswer: string;
  noAnswer: string;
  correct: string;
  wrong: string;
  noPoints: string;

  inThisLesson: string;
  exercisesLine: (n: number) => string;
  mistakesLine: string;
  required: string;
  helpful: string;
  prereqNote: string;
  save: string;
  saved: string;
  inPathsTitle: string;
  stageLabel: (i: number, title: string) => string;
  optionalTag: string;
  nextInPath: string;
  undoKnown: string;
  related: string;

  savedTitle: string;
  savedEmpty: string;
  revisitTitle: string;
  revisitSub: string;
  revisitReason: { peeked: string; hints: string };
  revisitEmpty: string;
}

const ruN = (n: number, one: string, few: string, many: string) => {
  const a = n % 10;
  const b = n % 100;
  return a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many;
};

export const UIJ: Record<Lang, JourneyUI> = {
  en: {
    states: { new: "Not started", started: "In progress", known: "Marked as known", done: "Completed" },
    stateHelp: {
      new: "You have not opened this lesson yet.",
      started: "Opened, but not every exercise is solved yet. A lesson is completed when all its exercises are solved.",
      known: "You answered this lesson's questions correctly in a checkpoint, so it counts as covered. Its exercises are still here if you want to practise or earn points.",
      done: "Every exercise in this lesson is solved.",
    },
    orderNote: "The order is a recommendation, not a lock: every lesson is open. If you already know a stage, take its checkpoint and move on.",
    goalsTitle: "After this stage you can",
    core: "Core lessons",
    optional: "Go deeper (optional)",
    optionalNote: "Not needed to finish the stage.",
    stageOf: (i, n) => `Stage ${i} of ${n}`,
    continueLast: "Last opened",
    nextUp: "Next",

    placeTitle: "Not sure where to start?",
    placeBody: (n) => `Answer ${n} short questions taken from the stages of this path. The result suggests a stage to start from. It is a rough guide from a few questions, not a measurement of your level, and it does not mark anything as known.`,
    placeStart: "Take the starting check",
    placeResult: (s, t) => `Suggested start: stage ${s}, ${t}`,
    placeAllRight: "You answered every question correctly. Use the stage checkpoints to skip what you know, starting from the first stage.",
    placeGo: "Go to that stage",
    placeRetake: "Take it again",
    placeFrom: (s) => `Your starting check suggested stage ${s}.`,

    checkTitle: "Stage checkpoint",
    checkBody: (n) => `${n} questions from this stage's lessons. Lessons where you answer every question correctly are marked as known, so you can skip them. Nothing is locked either way, and checkpoints do not award points.`,
    checkStart: "Start the checkpoint",
    checkRetake: "Take the checkpoint again",
    checkBest: (b, n) => `Best result: ${b} of ${n}`,
    question: (i, n) => `Question ${i} of ${n}`,
    answerPlaceholder: "Type the missing part",
    submit: "Check my answers",
    cancel: "Cancel",
    close: "Close",
    score: (s, n) => `${s} of ${n} correct`,
    passed: "Checkpoint passed.",
    notPassed: "Some answers need another look. The explanations below say why.",
    markedKnown: "Marked as known",
    toReview: "Worth reviewing",
    untested: "No quick questions exist for these yet; open them to check yourself:",
    yourAnswer: "Your answer",
    correctAnswer: "Correct answer",
    noAnswer: "No answer",
    correct: "Correct",
    wrong: "Not quite",
    noPoints: "Checkpoint answers are kept apart from exercises: they do not solve exercises or add points.",

    inThisLesson: "In this lesson",
    exercisesLine: (n) => `${n} exercise${n === 1 ? "" : "s"} to check yourself`,
    mistakesLine: "Common mistakes",
    required: "Needed first",
    helpful: "Helpful, not required",
    prereqNote: "Nothing is locked. If a lesson marked “needed first” is new to you, this one may be hard to follow.",
    save: "Save for later",
    saved: "Saved",
    inPathsTitle: "In the learning paths",
    stageLabel: (i, t) => `Stage ${i}: ${t}`,
    optionalTag: "optional",
    nextInPath: "Next in this path",
    undoKnown: "Undo “known”",
    related: "Related lessons",

    savedTitle: "Saved for later",
    savedEmpty: "Nothing saved yet. Use “Save for later” on any lesson.",
    revisitTitle: "Worth revisiting",
    revisitSub: "Lessons where you needed hints or revealed a solution. Read from your own answers in this browser.",
    revisitReason: { peeked: "solution revealed", hints: "needed hints" },
    revisitEmpty: "Nothing yet: lessons appear here when you use hints or reveal a solution.",
  },
  ru: {
    states: { new: "Не начат", started: "В процессе", known: "Отмечен как известный", done: "Пройден" },
    stateHelp: {
      new: "Вы ещё не открывали этот урок.",
      started: "Урок открыт, но решены не все упражнения. Урок считается пройденным, когда решены все его упражнения.",
      known: "Вы правильно ответили на вопросы этого урока в контрольной проверке, поэтому он засчитан. Упражнения остаются доступными — для практики или очков.",
      done: "Все упражнения урока решены.",
    },
    orderNote: "Порядок — это рекомендация, а не замок: все уроки открыты. Если этап вам уже знаком, пройдите его контрольную проверку и двигайтесь дальше.",
    goalsTitle: "После этапа вы сможете",
    core: "Основные уроки",
    optional: "Глубже (по желанию)",
    optionalNote: "Не нужно для завершения этапа.",
    stageOf: (i, n) => `Этап ${i} из ${n}`,
    continueLast: "Последний открытый",
    nextUp: "Дальше",

    placeTitle: "Не знаете, с чего начать?",
    placeBody: (n) => `Ответьте на ${n} ${ruN(n, "короткий вопрос", "коротких вопроса", "коротких вопросов")} из этапов этого пути. Результат подскажет, с какого этапа начать. Это примерный ориентир по нескольким вопросам, а не измерение уровня, и он ничего не отмечает как известное.`,
    placeStart: "Пройти стартовую проверку",
    placeResult: (s, t) => `Рекомендуем начать с этапа ${s}: ${t}`,
    placeAllRight: "Все ответы верны. Пропускайте знакомое с помощью контрольных проверок этапов, начиная с первого.",
    placeGo: "К этому этапу",
    placeRetake: "Пройти заново",
    placeFrom: (s) => `Стартовая проверка предложила этап ${s}.`,

    checkTitle: "Контрольная проверка этапа",
    checkBody: (n) => `${n} ${ruN(n, "вопрос", "вопроса", "вопросов")} по урокам этапа. Уроки, на все вопросы которых вы ответили верно, отмечаются как известные, и их можно пропустить. В любом случае ничего не блокируется, а за проверки очки не начисляются.`,
    checkStart: "Начать проверку",
    checkRetake: "Пройти проверку заново",
    checkBest: (b, n) => `Лучший результат: ${b} из ${n}`,
    question: (i, n) => `Вопрос ${i} из ${n}`,
    answerPlaceholder: "Впишите недостающую часть",
    submit: "Проверить ответы",
    cancel: "Отмена",
    close: "Закрыть",
    score: (s, n) => `Верно: ${s} из ${n}`,
    passed: "Проверка пройдена.",
    notPassed: "Некоторые ответы стоит пересмотреть. Ниже объяснено почему.",
    markedKnown: "Отмечены как известные",
    toReview: "Стоит повторить",
    untested: "Для этих уроков пока нет быстрых вопросов — откройте их, чтобы проверить себя:",
    yourAnswer: "Ваш ответ",
    correctAnswer: "Верный ответ",
    noAnswer: "Нет ответа",
    correct: "Верно",
    wrong: "Не совсем",
    noPoints: "Ответы проверки хранятся отдельно от упражнений: они не решают упражнения и не дают очков.",

    inThisLesson: "В этом уроке",
    exercisesLine: (n) => `${n} ${ruN(n, "упражнение", "упражнения", "упражнений")} для самопроверки`,
    mistakesLine: "Частые ошибки",
    required: "Нужно заранее",
    helpful: "Полезно, но не обязательно",
    prereqNote: "Ничего не заблокировано. Если урок из списка «нужно заранее» вам незнаком, этот может оказаться трудным.",
    save: "Сохранить на потом",
    saved: "Сохранено",
    inPathsTitle: "В учебных путях",
    stageLabel: (i, t) => `Этап ${i}: ${t}`,
    optionalTag: "по желанию",
    nextInPath: "Дальше по пути",
    undoKnown: "Снять отметку «известно»",
    related: "Связанные уроки",

    savedTitle: "Сохранено на потом",
    savedEmpty: "Пока ничего. Нажмите «Сохранить на потом» на любом уроке.",
    revisitTitle: "Стоит вернуться",
    revisitSub: "Уроки, где понадобились подсказки или было открыто решение. По вашим ответам в этом браузере.",
    revisitReason: { peeked: "открыто решение", hints: "нужны были подсказки" },
    revisitEmpty: "Пока пусто: уроки появятся здесь, если вы воспользуетесь подсказкой или откроете решение.",
  },
  ka: {
    states: { new: "დაუწყებელი", started: "მიმდინარე", known: "მონიშნულია ცნობილად", done: "გავლილი" },
    stateHelp: {
      new: "ეს გაკვეთილი ჯერ არ გაგიხსნიათ.",
      started: "გაკვეთილი გახსნილია, მაგრამ ყველა სავარჯიშო ჯერ არ არის ამოხსნილი. გაკვეთილი გავლილად ითვლება, როცა მისი ყველა სავარჯიშო ამოხსნილია.",
      known: "საკონტროლო შემოწმებაში ამ გაკვეთილის კითხვებს სწორად უპასუხეთ, ამიტომ ის ჩაითვალა. სავარჯიშოები ხელმისაწვდომი რჩება — პრაქტიკისთვის ან ქულებისთვის.",
      done: "გაკვეთილის ყველა სავარჯიშო ამოხსნილია.",
    },
    orderNote: "თანმიმდევრობა რეკომენდაციაა და არა საკეტი: ყველა გაკვეთილი ღიაა. თუ ეტაპი უკვე იცით, გაიარეთ მისი საკონტროლო შემოწმება და გააგრძელეთ.",
    goalsTitle: "ეტაპის შემდეგ შეძლებთ",
    core: "ძირითადი გაკვეთილები",
    optional: "უფრო ღრმად (სურვილისამებრ)",
    optionalNote: "ეტაპის დასასრულებლად საჭირო არ არის.",
    stageOf: (i, n) => `ეტაპი ${i} / ${n}`,
    continueLast: "ბოლოს გახსნილი",
    nextUp: "შემდეგი",

    placeTitle: "არ იცით, საიდან დაიწყოთ?",
    placeBody: (n) => `უპასუხეთ ${n} მოკლე კითხვას ამ გზის ეტაპებიდან. შედეგი გირჩევთ, რომელი ეტაპიდან დაიწყოთ. ეს რამდენიმე კითხვაზე დაფუძნებული მიახლოებითი ორიენტირია და არა დონის გაზომვა; ის არაფერს მონიშნავს ცნობილად.`,
    placeStart: "საწყისი შემოწმების გავლა",
    placeResult: (s, t) => `გირჩევთ, დაიწყოთ ეტაპით ${s}: ${t}`,
    placeAllRight: "ყველა პასუხი სწორია. ნაცნობი მასალა ეტაპების საკონტროლო შემოწმებებით გამოტოვეთ, პირველიდან დაწყებით.",
    placeGo: "ამ ეტაპზე გადასვლა",
    placeRetake: "თავიდან გავლა",
    placeFrom: (s) => `საწყისმა შემოწმებამ ეტაპი ${s} შემოგთავაზათ.`,

    checkTitle: "ეტაპის საკონტროლო შემოწმება",
    checkBody: (n) => `${n} კითხვა ეტაპის გაკვეთილებიდან. გაკვეთილები, რომელთა ყველა კითხვას სწორად უპასუხებთ, ცნობილად მოინიშნება და მათი გამოტოვება შეიძლება. ნებისმიერ შემთხვევაში არაფერი იკეტება, შემოწმებებისთვის კი ქულები არ ერიცხება.`,
    checkStart: "შემოწმების დაწყება",
    checkRetake: "შემოწმების თავიდან გავლა",
    checkBest: (b, n) => `საუკეთესო შედეგი: ${b} / ${n}`,
    question: (i, n) => `კითხვა ${i} / ${n}`,
    answerPlaceholder: "ჩაწერეთ გამოტოვებული ნაწილი",
    submit: "პასუხების შემოწმება",
    cancel: "გაუქმება",
    close: "დახურვა",
    score: (s, n) => `სწორია: ${s} / ${n}`,
    passed: "შემოწმება გავლილია.",
    notPassed: "ზოგიერთ პასუხს ხელახლა გადახედვა სჭირდება. ქვემოთ ახსნილია, რატომ.",
    markedKnown: "მოინიშნა ცნობილად",
    toReview: "ღირს გამეორება",
    untested: "ამ გაკვეთილებისთვის სწრაფი კითხვები ჯერ არ არის — თავის შესამოწმებლად გახსენით:",
    yourAnswer: "თქვენი პასუხი",
    correctAnswer: "სწორი პასუხი",
    noAnswer: "პასუხი არ არის",
    correct: "სწორია",
    wrong: "არც ისე",
    noPoints: "შემოწმების პასუხები სავარჯიშოებისგან ცალკე ინახება: ისინი სავარჯიშოებს არ ხსნის და ქულებს არ მატებს.",

    inThisLesson: "ამ გაკვეთილში",
    exercisesLine: (n) => `${n} სავარჯიშო თვითშემოწმებისთვის`,
    mistakesLine: "ხშირი შეცდომები",
    required: "ჯერ საჭიროა",
    helpful: "სასარგებლოა, მაგრამ არა სავალდებულო",
    prereqNote: "არაფერია დაკეტილი. თუ „ჯერ საჭიროა“ სიის გაკვეთილი თქვენთვის ახალია, ეს შეიძლება რთული აღმოჩნდეს.",
    save: "მოგვიანებისთვის შენახვა",
    saved: "შენახულია",
    inPathsTitle: "სასწავლო გზებში",
    stageLabel: (i, t) => `ეტაპი ${i}: ${t}`,
    optionalTag: "სურვილისამებრ",
    nextInPath: "შემდეგი ამ გზაზე",
    undoKnown: "„ცნობილის“ მოხსნა",
    related: "დაკავშირებული გაკვეთილები",

    savedTitle: "შენახული მოგვიანებისთვის",
    savedEmpty: "ჯერ არაფერია. ნებისმიერ გაკვეთილზე დააჭირეთ „მოგვიანებისთვის შენახვას“.",
    revisitTitle: "ღირს დაბრუნება",
    revisitSub: "გაკვეთილები, სადაც მინიშნებები დაგჭირდათ ან ამოხსნა გახსენით. თქვენი პასუხების მიხედვით ამ ბრაუზერში.",
    revisitReason: { peeked: "ამოხსნა გახსნილია", hints: "მინიშნებები დასჭირდა" },
    revisitEmpty: "ჯერ ცარიელია: გაკვეთილები აქ გამოჩნდება, თუ მინიშნებას გამოიყენებთ ან ამოხსნას გახსნით.",
  },
};

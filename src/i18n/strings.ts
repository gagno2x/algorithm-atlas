export type Lang = "en" | "ka" | "ru";
export const LANGS: { id: Lang; label: string; name: string }[] = [
  { id: "en", label: "En", name: "English" },
  { id: "ru", label: "Ру", name: "Русский" },
  { id: "ka", label: "ქა", name: "ქართული" },
];

export type ChapterId = "kidney" | "ambulance" | "cargo" | "vaccine" | "quake" | "school";

interface ChapterText {
  nav: string;
  title: string;
  problem: string;
  story: string[];
  fact: { value: string; label: string };
  algorithm: string;
  how: string[];
  try: string;
  realWorld: string;
}

export interface Strings {
  brand: string;
  heroTitle: string;
  heroSub: string;
  heroCta: string;
  heroScroll: string;
  chapters: string;
  by: string;
  controls: {
    play: string;
    pause: string;
    step: string;
    reset: string;
    speed: string;
    optimal: string;
    yours: string;
    greedy: string;
    run: string;
    random: string;
    clear: string;
    stepOf: (a: number, b: number) => string;
    watch: string;
    tryIt: string;
    compare: string;
    modes: string;
  };
  howTitle: string;
  chapterOf: (a: number, b: number) => string;
  skipIntro: string;
  labels: Record<string, string>;
  ch: Record<ChapterId, ChapterText>;
  outro: { title: string; body: string; source: string; code: string };
  reduced: string;
}

const en: Strings = {
  brand: "Algorithms That Save Lives",
  heroTitle: "Who gets the kidney, and where should the ambulance wait?",
  heroSub:
    "I'm a high-school student in Tbilisi. These are six real problems where a few lines of computer science decide what happens to people. Play with each one, then try to beat the algorithm.",
  heroCta: "Start with kidneys",
  heroScroll: "Scroll to begin",
  chapters: "Chapters",
  by: "A project by David Gagnidze, Tbilisi",
  controls: {
    play: "Play",
    pause: "Pause",
    step: "Step",
    reset: "Reset",
    speed: "Speed",
    optimal: "Algorithm",
    yours: "You",
    greedy: "Rule of thumb",
    run: "Run the algorithm",
    random: "New scenario",
    clear: "Clear",
    stepOf: (a, b) => `Step ${a} of ${b}`,
    watch: "Watch",
    tryIt: "Try it",
    compare: "Compare",
    modes: "Lab mode",
  },
  howTitle: "How the algorithm works",
  chapterOf: (a, b) => `Chapter ${a} of ${b}`,
  skipIntro: "Skip to the chapters",
  labels: {
    transplants: "transplants",
    pairs: "patient–donor pairs",
    cycles: "possible exchanges",
    minutes: "min",
    meanTime: "average response",
    worstTime: "slowest district",
    within8: "reached within 8 min",
    stations: "stations",
    placeHint: "Click the map to place up to 3 stations.",
    capacity: "plane capacity",
    people: "people helped",
    weight: "load",
    doses: "thousand doses / day",
    delivered: "delivered per day",
    teams: "rescue teams",
    reach: "signals within reach",
    iteration: "iteration",
    blocking: "unfair pairs",
    matched: "students placed",
    stable: "Stable: nobody has a reason to appeal.",
    unstable: "Unstable: some students and schools would both rather switch.",
    kidneyHint: "Tap two or three pairs that form a loop, then confirm the exchange.",
    confirm: "Confirm exchange",
    invalid: "That is not a loop: each donor must match the next patient.",
    cargoHint: "Tap supplies to load the plane.",
    over: "Too heavy",
    quakeHint: "Drag a team to move it. Teams cover the glowing radius.",
    source: "Source",
    patient: "patient",
    donor: "donor",
    first: "1st choice",
    choice: "choice",
    noSchool: "no school",
  },
  ch: {
    kidney: {
      nav: "Kidneys",
      title: "Kidney exchange",
      problem: "A mother wants to give her son a kidney. Their blood types do not match.",
      story: [
        "Somewhere else, another family has the same problem, but in reverse. If the two donors swap, both patients get a kidney.",
        "With hundreds of pairs, the number of possible swaps explodes. Finding the best set of loops by hand is impossible.",
      ],
      fact: { value: "90,000", label: "people wait for a kidney in the US alone" },
      algorithm: "Cycle search in a compatibility graph",
      how: [
        "Each pair is a node. An arrow from A to B means A's donor can give to B's patient: the blood types fit and the tissue test is negative.",
        "Every loop of arrows is a possible exchange: everyone in it gives and receives.",
        "The algorithm picks loops that never share a pair and save the most people.",
      ],
      try: "Build exchanges yourself, then compare with the algorithm.",
      realWorld:
        "Alvin Roth's work on kidney exchange shared the 2012 Nobel Prize in Economics. National programmes in the US, UK and the Netherlands run this kind of search.",
    },
    ambulance: {
      nav: "Ambulances",
      title: "Where to put the ambulances",
      problem: "In a cardiac arrest, every minute without help costs about 10% of the chance to survive.",
      story: [
        "A city can afford three stations. Put them in the wrong places and whole districts wait twice as long.",
        "Traffic, hills and a river make straight-line distance useless. What matters is driving time.",
      ],
      fact: { value: "≈10%", label: "lower survival for each minute of delay" },
      algorithm: "Dijkstra's shortest paths, then greedy placement with swaps",
      how: [
        "Dijkstra spreads out from each station like a wave, always settling the closest street first.",
        "That gives the true driving time from the nearest station to every block.",
        "Placement adds the station that cuts the average time most, then keeps moving stations while that still helps.",
      ],
      try: "Place three stations, then let the algorithm try.",
      realWorld:
        "Emergency services in many cities use this kind of model to plan stations and to decide where idle ambulances should wait.",
    },
    cargo: {
      nav: "Aid flights",
      title: "One plane, after a disaster",
      problem: "The airport can take one more flight today. What goes on it?",
      story: [
        "Water, food, medicine, tents: everything is urgent and everything is heavy.",
        "Packing the most useful items first sounds right, but it can leave the plane half wasted.",
      ],
      fact: { value: "72 h", label: "the window when aid saves the most lives" },
      algorithm: "Dynamic programming for the 0/1 knapsack problem",
      how: [
        "Build a table: the best result for the first few items with each possible amount of space.",
        "Each cell asks one question: is this item worth the space it takes?",
        "The last cell holds the best possible load. Walking back through the table shows what to pack.",
      ],
      try: "Load the plane yourself. Can you match the algorithm?",
      realWorld:
        "Humanitarian logistics teams use optimisation models like this to plan airlifts and warehouse stock.",
    },
    vaccine: {
      nav: "Vaccines",
      title: "Getting vaccines to every region",
      problem: "There are enough doses. They are just in the wrong places.",
      story: [
        "Doses travel from a factory through airports and cold-storage warehouses. Every link has a limit.",
        "Splitting supplies evenly looks fair, but some roads overflow while others sit empty.",
      ],
      fact: { value: "2 billion", label: "doses delivered by COVAX to 146 countries" },
      algorithm: "Maximum flow (Edmonds–Karp)",
      how: [
        "The network is a graph of pipes, each with a capacity.",
        "The algorithm finds a route with spare capacity, sends as much as fits, and repeats.",
        "It may even undo earlier choices. When no route is left, nothing more can get through.",
      ],
      try: "Compare an even split with the maximum flow.",
      realWorld:
        "Flow algorithms plan supply chains, power grids and the routing of internet traffic.",
    },
    quake: {
      nav: "Earthquakes",
      title: "Where to send rescue teams",
      problem: "After an earthquake, phones keep sending signals from under the rubble.",
      story: [
        "There are thousands of signals and only five teams. Sending a team to every dot is impossible.",
        "The teams need to stand where the signals are densest.",
      ],
      fact: { value: "5", label: "teams for a whole city" },
      algorithm: "K-means clustering",
      how: [
        "Put the teams somewhere to start.",
        "Every signal joins its nearest team.",
        "Each team moves to the centre of its signals. Repeat until nobody moves.",
      ],
      try: "Drag the teams yourself, then let k-means take over.",
      realWorld:
        "Clustering of mobile data and satellite images helps responders choose search zones after disasters.",
    },
    school: {
      nav: "Schools",
      title: "Fair school places",
      problem: "Every student ranks schools. Every school ranks students. Seats are limited.",
      story: [
        "Old systems let some students game the process, and many families felt cheated.",
        "A fair system should leave no student and school that would both rather be together.",
      ],
      fact: { value: "1962", label: "year the algorithm was published" },
      algorithm: "Gale–Shapley deferred acceptance",
      how: [
        "Each student applies to their favourite school that has not rejected them yet.",
        "Each school keeps its best applicants so far and rejects the rest. Nothing is final yet.",
        "Rejected students apply to their next choice. When nobody is rejected, the match is stable.",
      ],
      try: "Compare first-come-first-served with deferred acceptance.",
      realWorld:
        "New York City and Boston assign school places this way. It is also how US doctors are matched to hospitals.",
    },
  },
  outro: {
    title: "Code is a choice about people.",
    body: "Every algorithm here is taught in a first-year computer science course. The hard part is noticing where it matters.",
    source: "Facts and sources",
    code: "Source code",
  },
  reduced: "Animations are reduced to respect your system settings.",
};

const ru: Strings = {
  brand: "Алгоритмы, которые спасают жизни",
  heroTitle: "Кому достанется почка и где должна ждать скорая?",
  heroSub:
    "Я школьник из Тбилиси. Вот шесть реальных задач, где несколько строк информатики решают судьбы людей. Попробуйте каждую, а потом обыграйте алгоритм.",
  heroCta: "Начать с почек",
  heroScroll: "Листайте вниз",
  chapters: "Главы",
  by: "Проект Давида Гагнидзе, Тбилиси",
  controls: {
    play: "Запустить",
    pause: "Пауза",
    step: "Шаг",
    reset: "Сброс",
    speed: "Скорость",
    optimal: "Алгоритм",
    yours: "Вы",
    greedy: "На глаз",
    run: "Запустить алгоритм",
    random: "Новый сценарий",
    clear: "Очистить",
    stepOf: (a, b) => `Шаг ${a} из ${b}`,
    watch: "Смотреть",
    tryIt: "Попробовать",
    compare: "Сравнить",
    modes: "Режим лаборатории",
  },
  howTitle: "Как работает алгоритм",
  chapterOf: (a, b) => `Глава ${a} из ${b}`,
  skipIntro: "Сразу к главам",
  labels: {
    transplants: "пересадок",
    pairs: "пар пациент–донор",
    cycles: "возможных обменов",
    minutes: "мин",
    meanTime: "среднее время",
    worstTime: "самый дальний район",
    within8: "доезд до 8 мин",
    stations: "станции",
    placeHint: "Нажмите на карту, чтобы поставить до 3 станций.",
    capacity: "грузоподъёмность",
    people: "людей получат помощь",
    weight: "загрузка",
    doses: "тыс. доз в день",
    delivered: "доставлено в день",
    teams: "спасательные группы",
    reach: "сигналов в зоне",
    iteration: "итерация",
    blocking: "нечестных пар",
    matched: "учеников распределено",
    stable: "Стабильно: ни у кого нет причин для апелляции.",
    unstable: "Нестабильно: есть ученики и школы, которые оба хотели бы поменяться.",
    kidneyHint: "Выберите две-три пары, образующие петлю, и подтвердите обмен.",
    confirm: "Подтвердить обмен",
    invalid: "Это не петля: каждый донор должен подходить следующему пациенту.",
    cargoHint: "Нажимайте на грузы, чтобы загрузить самолёт.",
    over: "Перегруз",
    quakeHint: "Перетаскивайте группы. Каждая покрывает светящийся круг.",
    source: "Источник",
    patient: "пациент",
    donor: "донор",
    first: "1-й выбор",
    choice: "выбор",
    noSchool: "без школы",
  },
  ch: {
    kidney: {
      nav: "Почки",
      title: "Обмен почками",
      problem: "Мама хочет отдать сыну почку. Но группы крови не совпадают.",
      story: [
        "Где-то есть другая семья с той же проблемой, только наоборот. Если доноры поменяются, оба пациента получат почку.",
        "Когда пар сотни, вариантов обмена становится астрономически много. Найти лучший набор вручную невозможно.",
      ],
      fact: { value: "90 000", label: "человек ждут почку только в США" },
      algorithm: "Поиск циклов в графе совместимости",
      how: [
        "Каждая пара — вершина. Стрелка от A к B значит: донор A подходит пациенту B — совпадает группа крови и тканевая проба отрицательная.",
        "Каждая петля из стрелок — возможный обмен: все в ней и отдают, и получают.",
        "Алгоритм выбирает петли без общих пар, которые спасают больше всего людей.",
      ],
      try: "Соберите обмены сами, а потом сравните с алгоритмом.",
      realWorld:
        "За работу по обмену почками Элвин Рот разделил Нобелевскую премию по экономике 2012 года. Такой поиск используют национальные программы в США, Великобритании и Нидерландах.",
    },
    ambulance: {
      nav: "Скорая",
      title: "Где поставить скорую помощь",
      problem: "При остановке сердца каждая минута без помощи отнимает около 10% шанса выжить.",
      story: [
        "Город может позволить себе три станции. Поставьте их неудачно, и целые районы будут ждать вдвое дольше.",
        "Пробки, холмы и река делают расстояние по прямой бесполезным. Важно только время в пути.",
      ],
      fact: { value: "≈10%", label: "шанса теряется с каждой минутой" },
      algorithm: "Кратчайшие пути Дейкстры и жадная расстановка",
      how: [
        "Дейкстра расходится от станции волной и всегда сначала обрабатывает ближайшую улицу.",
        "Так получается настоящее время в пути от ближайшей станции до каждого квартала.",
        "Затем алгоритм ставит станцию туда, где она сильнее всего сокращает среднее время, и двигает станции, пока это помогает.",
      ],
      try: "Поставьте три станции, а потом дайте попробовать алгоритму.",
      realWorld:
        "Службы скорой помощи во многих городах используют такие модели, чтобы планировать станции и решать, где ждать свободным машинам.",
    },
    cargo: {
      nav: "Гуманитарный рейс",
      title: "Один самолёт после катастрофы",
      problem: "Аэропорт может принять ещё один рейс сегодня. Что в него погрузить?",
      story: [
        "Вода, еда, лекарства, палатки: всё срочно и всё тяжёлое.",
        "Грузить сначала самое полезное кажется логичным, но так самолёт может уйти полупустым.",
      ],
      fact: { value: "72 ч", label: "время, когда помощь спасает больше всего жизней" },
      algorithm: "Динамическое программирование, задача о рюкзаке",
      how: [
        "Строим таблицу: лучший результат для первых нескольких грузов при каждом объёме места.",
        "Каждая клетка отвечает на один вопрос: стоит ли этот груз места, которое он занимает?",
        "В последней клетке — лучшая загрузка. Пройдя таблицу назад, узнаём, что именно грузить.",
      ],
      try: "Загрузите самолёт сами. Получится догнать алгоритм?",
      realWorld:
        "Гуманитарные логисты используют такие модели оптимизации для планирования авиамостов и складов.",
    },
    vaccine: {
      nav: "Вакцины",
      title: "Вакцины в каждый регион",
      problem: "Доз хватает. Просто они не там, где нужно.",
      story: [
        "Дозы идут с завода через аэропорты и холодильные склады. У каждого звена свой предел.",
        "Делить всё поровну кажется честным, но одни дороги переполнены, а другие пустуют.",
      ],
      fact: { value: "2 млрд", label: "доз COVAX доставил в 146 стран" },
      algorithm: "Максимальный поток (Эдмондс–Карп)",
      how: [
        "Сеть — это граф труб, у каждой своя пропускная способность.",
        "Алгоритм находит путь со свободным местом, пускает по нему сколько влезет и повторяет.",
        "Он может даже отменить прошлые решения. Когда путей не осталось, больше пропустить нельзя.",
      ],
      try: "Сравните деление поровну с максимальным потоком.",
      realWorld: "Потоковые алгоритмы планируют цепочки поставок, энергосети и маршруты интернет-трафика.",
    },
    quake: {
      nav: "Землетрясение",
      title: "Куда отправить спасателей",
      problem: "После землетрясения телефоны продолжают посылать сигналы из-под завалов.",
      story: [
        "Сигналов тысячи, а групп всего пять. Отправить группу к каждой точке невозможно.",
        "Группы должны встать там, где сигналов больше всего.",
      ],
      fact: { value: "5", label: "групп на весь город" },
      algorithm: "Кластеризация k-средних",
      how: [
        "Ставим группы куда-нибудь для начала.",
        "Каждый сигнал присоединяется к ближайшей группе.",
        "Каждая группа переходит в центр своих сигналов. Повторяем, пока никто не сдвинется.",
      ],
      try: "Расставьте группы сами, а потом включите k-средних.",
      realWorld:
        "Кластеризация мобильных данных и спутниковых снимков помогает выбирать зоны поиска после катастроф.",
    },
    school: {
      nav: "Школы",
      title: "Честные места в школах",
      problem: "Каждый ученик ранжирует школы. Каждая школа — учеников. Мест мало.",
      story: [
        "Старые системы позволяли хитрить, и многие семьи чувствовали себя обманутыми.",
        "Честная система не должна оставлять ученика и школу, которые оба предпочли бы друг друга.",
      ],
      fact: { value: "1962", label: "год публикации алгоритма" },
      algorithm: "Отложенное принятие Гейла–Шепли",
      how: [
        "Каждый ученик подаёт заявку в любимую школу, которая ему ещё не отказала.",
        "Школа оставляет лучших из подавших и отказывает остальным. Пока ничего не окончательно.",
        "Отказанные подают в следующую школу. Когда отказов нет, распределение стабильно.",
      ],
      try: "Сравните «кто первый — того и место» с отложенным принятием.",
      realWorld:
        "Так распределяют места в школах Нью-Йорка и Бостона. Так же в США распределяют молодых врачей по больницам.",
    },
  },
  outro: {
    title: "Код — это выбор, который касается людей.",
    body: "Все алгоритмы здесь проходят на первом курсе информатики. Сложнее всего заметить, где они важны.",
    source: "Факты и источники",
    code: "Исходный код",
  },
  reduced: "Анимации упрощены по настройкам вашей системы.",
};

const ka: Strings = {
  brand: "ალგორითმები, რომლებიც სიცოცხლეს იხსნის",
  heroTitle: "ვინ მიიღებს თირკმელს და სად უნდა ელოდოს სასწრაფო?",
  heroSub:
    "მე თბილისელი მოსწავლე ვარ. აქ ექვსი რეალური ამოცანაა, სადაც ინფორმატიკის რამდენიმე ხაზი ადამიანების ბედს წყვეტს. სცადეთ თითოეული, შემდეგ კი აჯობეთ ალგორითმს.",
  heroCta: "დავიწყოთ თირკმლით",
  heroScroll: "ჩამოსქროლეთ",
  chapters: "თავები",
  by: "დავით გაგნიძის პროექტი, თბილისი",
  controls: {
    play: "გაშვება",
    pause: "პაუზა",
    step: "ნაბიჯი",
    reset: "თავიდან",
    speed: "სიჩქარე",
    optimal: "ალგორითმი",
    yours: "თქვენ",
    greedy: "თვალით",
    run: "ალგორითმის გაშვება",
    random: "ახალი სცენარი",
    clear: "გასუფთავება",
    stepOf: (a, b) => `ნაბიჯი ${a} / ${b}`,
    watch: "ნახვა",
    tryIt: "სცადეთ",
    compare: "შედარება",
    modes: "ლაბორატორიის რეჟიმი",
  },
  howTitle: "როგორ მუშაობს ალგორითმი",
  chapterOf: (a, b) => `თავი ${a} / ${b}`,
  skipIntro: "პირდაპირ თავებზე",
  labels: {
    transplants: "გადანერგვა",
    pairs: "პაციენტი–დონორის წყვილი",
    cycles: "შესაძლო გაცვლა",
    minutes: "წთ",
    meanTime: "საშუალო დრო",
    worstTime: "ყველაზე შორეული უბანი",
    within8: "8 წუთში მისვლა",
    stations: "სადგური",
    placeHint: "დააჭირეთ რუკას და დადგით 3-მდე სადგური.",
    capacity: "ტვირთამწეობა",
    people: "ადამიანი მიიღებს დახმარებას",
    weight: "დატვირთვა",
    doses: "ათასი დოზა დღეში",
    delivered: "მიწოდებული დღეში",
    teams: "სამაშველო ჯგუფი",
    reach: "სიგნალი ზონაში",
    iteration: "იტერაცია",
    blocking: "უსამართლო წყვილი",
    matched: "განაწილებული მოსწავლე",
    stable: "სტაბილურია: არავის აქვს გასაჩივრების მიზეზი.",
    unstable: "არასტაბილურია: ზოგ მოსწავლეს და სკოლას ორივეს ურჩევნია გაცვლა.",
    kidneyHint: "აირჩიეთ ორი ან სამი წყვილი, რომლებიც წრეს ქმნის, და დაადასტურეთ გაცვლა.",
    confirm: "გაცვლის დადასტურება",
    invalid: "ეს წრე არ არის: ყოველი დონორი შემდეგ პაციენტს უნდა შეესაბამებოდეს.",
    cargoHint: "დააჭირეთ ტვირთებს თვითმფრინავის ჩასატვირთად.",
    over: "გადატვირთულია",
    quakeHint: "გადაათრიეთ ჯგუფები. თითოეული ანათებულ წრეს ფარავს.",
    source: "წყარო",
    patient: "პაციენტი",
    donor: "დონორი",
    first: "1-ლი არჩევანი",
    choice: "არჩევანი",
    noSchool: "სკოლის გარეშე",
  },
  ch: {
    kidney: {
      nav: "თირკმელი",
      title: "თირკმლის გაცვლა",
      problem: "დედას სურს შვილს თირკმელი გადასცეს. მაგრამ სისხლის ჯგუფები არ ემთხვევა.",
      story: [
        "სადღაც სხვა ოჯახსაც იგივე პრობლემა აქვს, ოღონდ პირიქით. თუ დონორები გაცვლიან, ორივე პაციენტი მიიღებს თირკმელს.",
        "როცა ასობით წყვილია, გაცვლის ვარიანტების რიცხვი უზარმაზარი ხდება. საუკეთესოს ხელით პოვნა შეუძლებელია.",
      ],
      fact: { value: "90 000", label: "ადამიანი ელოდება თირკმელს მხოლოდ აშშ-ში" },
      algorithm: "ციკლების ძებნა თავსებადობის გრაფში",
      how: [
        "ყოველი წყვილი წვეროა. ისარი A-დან B-მდე ნიშნავს: A-ს დონორი B-ს პაციენტს შეესაბამება — სისხლის ჯგუფი ემთხვევა და ქსოვილის ტესტი უარყოფითია.",
        "ისრების ყოველი წრე შესაძლო გაცვლაა: მასში ყველა გასცემს და იღებს.",
        "ალგორითმი ირჩევს წრეებს, რომლებსაც საერთო წყვილი არ აქვთ და ყველაზე მეტ ადამიანს იხსნის.",
      ],
      try: "ააწყვეთ გაცვლები თავად, შემდეგ შეადარეთ ალგორითმს.",
      realWorld:
        "თირკმლის გაცვლაზე მუშაობისთვის ელვინ როთმა 2012 წლის ნობელის პრემია ეკონომიკაში გაიყო. ასეთ ძებნას იყენებენ აშშ-ის, დიდი ბრიტანეთისა და ნიდერლანდების ეროვნული პროგრამები.",
    },
    ambulance: {
      nav: "სასწრაფო",
      title: "სად დავდგათ სასწრაფო",
      problem: "გულის გაჩერებისას დახმარების გარეშე გასული ყოველი წუთი გადარჩენის შანსს დაახლოებით 10%-ით ამცირებს.",
      story: [
        "ქალაქს სამი სადგურის შენახვა შეუძლია. ცუდად დადგმისას მთელი უბნები ორჯერ მეტხანს ელოდება.",
        "საცობები, აღმართები და მდინარე პირდაპირ მანძილს უსარგებლოს ხდის. მნიშვნელოვანია მხოლოდ გზაში დახარჯული დრო.",
      ],
      fact: { value: "≈10%", label: "შანსი იკარგება ყოველ წუთში" },
      algorithm: "დეიქსტრას უმოკლესი გზები და ხარბი განლაგება",
      how: [
        "დეიქსტრა სადგურიდან ტალღასავით ვრცელდება და ყოველთვის ჯერ უახლოეს ქუჩას ამუშავებს.",
        "ასე ვიღებთ ნამდვილ დროს უახლოესი სადგურიდან ყოველ კვარტლამდე.",
        "შემდეგ ალგორითმი სადგურს იქ დგამს, სადაც ის საშუალო დროს ყველაზე მეტად ამცირებს, და სადგურებს მანამ გადაადგილებს, სანამ ეს შედეგს აუმჯობესებს.",
      ],
      try: "დადგით სამი სადგური, შემდეგ ალგორითმს მიეცით საშუალება.",
      realWorld:
        "ბევრ ქალაქში სასწრაფო დახმარების სამსახურები ასეთ მოდელებს იყენებენ სადგურების დასაგეგმად.",
    },
    cargo: {
      nav: "ჰუმანიტარული რეისი",
      title: "ერთი თვითმფრინავი კატასტროფის შემდეგ",
      problem: "აეროპორტს დღეს კიდევ ერთი რეისის მიღება შეუძლია. რა ჩავტვირთოთ?",
      story: [
        "წყალი, საკვები, წამლები, კარვები: ყველაფერი სასწრაფოა და ყველაფერი მძიმეა.",
        "ჯერ ყველაზე სასარგებლოს ჩატვირთვა ლოგიკურად ჟღერს, მაგრამ თვითმფრინავი შეიძლება ნახევრად ცარიელი წავიდეს.",
      ],
      fact: { value: "72 სთ", label: "დრო, როცა დახმარება ყველაზე მეტ სიცოცხლეს იხსნის" },
      algorithm: "დინამიური პროგრამირება, ზურგჩანთის ამოცანა",
      how: [
        "ვაგებთ ცხრილს: საუკეთესო შედეგი პირველი რამდენიმე ტვირთისთვის ადგილის ყოველი მოცულობისას.",
        "ყოველი უჯრა ერთ კითხვას სვამს: ღირს თუ არა ეს ტვირთი იმ ადგილად, რომელსაც იკავებს?",
        "ბოლო უჯრაში საუკეთესო დატვირთვაა. ცხრილის უკან გავლით ვიგებთ, რა ჩავტვირთოთ.",
      ],
      try: "ჩატვირთეთ თვითმფრინავი თავად. შეძლებთ ალგორითმის დაწევას?",
      realWorld: "ჰუმანიტარული ლოჯისტიკოსები ასეთ მოდელებს იყენებენ საჰაერო ხიდებისა და საწყობების დასაგეგმად.",
    },
    vaccine: {
      nav: "ვაქცინები",
      title: "ვაქცინა ყველა რეგიონში",
      problem: "დოზები საკმარისია. უბრალოდ, არასწორ ადგილას არიან.",
      story: [
        "დოზები ქარხნიდან აეროპორტებისა და მაცივარი საწყობების გავლით მიდის. ყოველ რგოლს თავისი ზღვარი აქვს.",
        "თანაბრად გაყოფა სამართლიანად გამოიყურება, მაგრამ ზოგი გზა გადავსებულია, ზოგი კი ცარიელი.",
      ],
      fact: { value: "2 მლრდ", label: "დოზა მიიტანა COVAX-მა 146 ქვეყანაში" },
      algorithm: "მაქსიმალური ნაკადი (ედმონდს–კარპი)",
      how: [
        "ქსელი მილების გრაფია, თითოეულს თავისი გამტარუნარიანობა აქვს.",
        "ალგორითმი პოულობს გზას თავისუფალი ადგილით, უშვებს რამდენიც ეტევა და იმეორებს.",
        "მას შეუძლია წინა გადაწყვეტილებების გაუქმებაც. როცა გზა აღარ რჩება, მეტის გატარება შეუძლებელია.",
      ],
      try: "შეადარეთ თანაბარი გაყოფა მაქსიმალურ ნაკადს.",
      realWorld: "ნაკადის ალგორითმები გეგმავს მიწოდების ჯაჭვებს, ენერგოქსელებს და ინტერნეტ-ტრაფიკს.",
    },
    quake: {
      nav: "მიწისძვრა",
      title: "სად გავგზავნოთ მაშველები",
      problem: "მიწისძვრის შემდეგ ტელეფონები ნანგრევების ქვემოდან სიგნალებს აგზავნის.",
      story: [
        "სიგნალი ათასობითაა, ჯგუფი კი მხოლოდ ხუთი. ყოველ წერტილთან ჯგუფის გაგზავნა შეუძლებელია.",
        "ჯგუფები იქ უნდა დადგნენ, სადაც სიგნალები ყველაზე მჭიდროდაა.",
      ],
      fact: { value: "5", label: "ჯგუფი მთელ ქალაქზე" },
      algorithm: "k-საშუალოთი კლასტერიზაცია",
      how: [
        "ჯერ ჯგუფებს სადმე ვაყენებთ.",
        "ყოველი სიგნალი უახლოეს ჯგუფს უერთდება.",
        "ყოველი ჯგუფი თავისი სიგნალების ცენტრში გადადის. ვიმეორებთ, სანამ არავინ გადაადგილდება.",
      ],
      try: "დააყენეთ ჯგუფები თავად, შემდეგ ჩართეთ k-საშუალო.",
      realWorld: "მობილური მონაცემებისა და სატელიტური სურათების კლასტერიზაცია ეხმარება მაშველებს ძებნის ზონების არჩევაში.",
    },
    school: {
      nav: "სკოლები",
      title: "სამართლიანი ადგილები სკოლებში",
      problem: "ყოველი მოსწავლე სკოლებს ალაგებს. ყოველი სკოლა — მოსწავლეებს. ადგილი ცოტაა.",
      story: [
        "ძველი სისტემები ეშმაკობის საშუალებას იძლეოდა და ბევრ ოჯახს მოტყუებულად ეგონა თავი.",
        "სამართლიანმა სისტემამ არ უნდა დატოვოს მოსწავლე და სკოლა, რომლებსაც ორივეს ერთმანეთი ურჩევნიათ.",
      ],
      fact: { value: "1962", label: "ალგორითმის გამოქვეყნების წელი" },
      algorithm: "გეილ–შეპლის გადადებული მიღება",
      how: [
        "ყოველი მოსწავლე განაცხადს აგზავნის საყვარელ სკოლაში, რომელმაც ჯერ უარი არ უთხრა.",
        "სკოლა იტოვებს საუკეთესო განმცხადებლებს და დანარჩენებს უარს ეუბნება. ჯერ არაფერია საბოლოო.",
        "უარმიღებულები შემდეგ სკოლაში აგზავნიან. როცა უარი აღარავის ეუბნებიან, განაწილება სტაბილურია.",
      ],
      try: "შეადარეთ „ვინც პირველი, ის იღებს“ გადადებულ მიღებას.",
      realWorld: "ასე ანაწილებენ ადგილებს ნიუ-იორკისა და ბოსტონის სკოლებში და ასევე ახალგაზრდა ექიმებს აშშ-ის საავადმყოფოებში.",
    },
  },
  outro: {
    title: "კოდი არჩევანია, რომელიც ადამიანებს ეხება.",
    body: "აქ ყველა ალგორითმს ინფორმატიკის პირველ კურსზე ასწავლიან. ყველაზე რთული იმის შემჩნევაა, სად არის ისინი მნიშვნელოვანი.",
    source: "ფაქტები და წყაროები",
    code: "საწყისი კოდი",
  },
  reduced: "ანიმაციები შემცირებულია თქვენი სისტემის პარამეტრების მიხედვით.",
};

export const STRINGS: Record<Lang, Strings> = { en, ka, ru };

export const CARGO_NAMES: Record<Lang, Record<string, string>> = {
  en: {
    water: "Drinking water",
    tents: "Family tents",
    medkits: "First-aid kits",
    food: "Food rations",
    generator: "Generator",
    blankets: "Thermal blankets",
    vaccines: "Vaccines (cold box)",
    purifiers: "Water purifiers",
    surgery: "Field surgery kit",
    formula: "Baby formula",
  },
  ru: {
    water: "Питьевая вода",
    tents: "Семейные палатки",
    medkits: "Аптечки",
    food: "Пайки",
    generator: "Генератор",
    blankets: "Термоодеяла",
    vaccines: "Вакцины (термобокс)",
    purifiers: "Очистители воды",
    surgery: "Полевая хирургия",
    formula: "Детская смесь",
  },
  ka: {
    water: "სასმელი წყალი",
    tents: "საოჯახო კარვები",
    medkits: "პირველადი დახმარება",
    food: "საკვები ულუფები",
    generator: "გენერატორი",
    blankets: "თერმო საბნები",
    vaccines: "ვაქცინები (მაცივარი)",
    purifiers: "წყლის ფილტრები",
    surgery: "საველე ქირურგია",
    formula: "ბავშვის საკვები",
  },
};

export const NODE_NAMES: Record<Lang, Record<string, string>> = {
  en: {
    factory: "Factory",
    airportA: "Airport A",
    airportB: "Airport B",
    coldNorth: "Cold store N",
    coldSouth: "Cold store S",
    coldEast: "Cold store E",
    r1: "Region 1",
    r2: "Region 2",
    r3: "Region 3",
    r4: "Region 4",
    r5: "Region 5",
    people: "People",
  },
  ru: {
    factory: "Завод",
    airportA: "Аэропорт A",
    airportB: "Аэропорт B",
    coldNorth: "Склад С",
    coldSouth: "Склад Ю",
    coldEast: "Склад В",
    r1: "Регион 1",
    r2: "Регион 2",
    r3: "Регион 3",
    r4: "Регион 4",
    r5: "Регион 5",
    people: "Люди",
  },
  ka: {
    factory: "ქარხანა",
    airportA: "აეროპორტი A",
    airportB: "აეროპორტი B",
    coldNorth: "საწყობი ჩ",
    coldSouth: "საწყობი ს",
    coldEast: "საწყობი ა",
    r1: "რეგიონი 1",
    r2: "რეგიონი 2",
    r3: "რეგიონი 3",
    r4: "რეგიონი 4",
    r5: "რეგიონი 5",
    people: "ხალხი",
  },
};

export const SCHOOL_NAMES: Record<Lang, Record<string, string>> = {
  en: { s1: "School No. 1", s2: "Lyceum", s3: "School No. 3", s4: "Arts school" },
  ru: { s1: "Школа №1", s2: "Лицей", s3: "Школа №3", s4: "Школа искусств" },
  ka: { s1: "სკოლა №1", s2: "ლიცეუმი", s3: "სკოლა №3", s4: "ხელოვნების სკოლა" },
};

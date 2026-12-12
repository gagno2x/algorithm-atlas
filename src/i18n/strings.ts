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
  brand: "Algorithm Atlas",
  heroTitle: "Six classic algorithms, stated precisely and run step by step.",
  heroSub:
    "Graphs, shortest paths, dynamic programming, flows, clustering and matching: the problem, the algorithm, its running time, and an interactive model where you can try to beat it.",
  heroCta: "Start with cycles",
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
    modes: "Mode",
  },
  howTitle: "How the algorithm works",
  chapterOf: (a, b) => `Chapter ${a} of ${b}`,
  skipIntro: "Skip to the chapters",
  labels: {
    transplants: "covered vertices",
    pairs: "vertices",
    cycles: "cycles of length ≤ 3",
    minutes: "",
    meanTime: "mean distance",
    worstTime: "max distance",
    within8: "within distance 8",
    stations: "centres",
    placeHint: "Click the grid to place up to 3 centres.",
    capacity: "capacity W",
    people: "total value",
    weight: "total weight",
    doses: "units of flow",
    delivered: "flow value",
    teams: "centres",
    reach: "points within radius r",
    iteration: "iteration",
    blocking: "blocking pairs",
    matched: "matched in A",
    stable: "Stable: no blocking pair.",
    unstable: "Unstable: some a ∈ A and b ∈ B both prefer each other to what they have.",
    kidneyHint: "Select two or three vertices that form a directed cycle, then confirm it.",
    confirm: "Confirm cycle",
    invalid: "That is not a directed cycle: each vertex needs an arc to the next one.",
    cargoHint: "Tap items to put them in the knapsack.",
    over: "Over capacity",
    quakeHint: "Drag a centre to move it. Each centre covers the glowing radius r.",
    source: "Source",
    patient: "vertex",
    donor: "arc",
    first: "1st choice",
    choice: "choice",
    noSchool: "unmatched",
  },
  ch: {
    kidney: {
      nav: "Cycle packing",
      title: "Disjoint cycles in a directed graph",
      problem: "Given a directed graph G = (V, E), choose vertex-disjoint directed cycles of length at most 3 that cover as many vertices as possible.",
      story: [
        "A directed cycle v₁ → v₂ → … → vₖ → v₁ uses each of its vertices once. Two chosen cycles may not share a vertex.",
        "Taking cycles one by one, in the order they are found, can block a better combination: a short cycle may use the one vertex that two other cycles both need.",
      ],
      fact: { value: "NP‑hard", label: "for any length limit of 3 or more" },
      algorithm: "Cycle enumeration and exact search over disjoint sets",
      how: [
        "List every directed cycle of length 2 or 3: for each vertex u, follow arcs u → v → u and u → v → w → u, keeping each cycle once.",
        "Two cycles conflict when they share a vertex. A valid answer is a set of cycles with no conflicts.",
        "Search all conflict-free sets with backtracking and keep the one that covers the most vertices. Small graphs are solved exactly.",
      ],
      try: "Pick cycles yourself, then compare with the exact optimum.",
      realWorld:
        "A graph on n vertices can have Θ(n³) cycles of length ≤ 3, and choosing the best disjoint set is a maximum-weight set packing problem. Abraham, Blum and Sandholm (2007) proved it NP-hard; large instances are solved with integer linear programming.",
    },
    ambulance: {
      nav: "Shortest paths",
      title: "Shortest paths and the k-median problem",
      problem: "On a weighted grid graph, choose k = 3 vertices as centres so that the average shortest-path distance from every vertex to its nearest centre is as small as possible.",
      story: [
        "Edge weights differ and one column of cells is impassable except at a few crossings, so straight-line distance is useless: only the length of the shortest path counts.",
        "Distances to the nearest of several centres come from one run of Dijkstra's algorithm that starts from all centres at once.",
      ],
      fact: { value: "O((V+E) log V)", label: "Dijkstra's algorithm with a binary heap" },
      algorithm: "Multi-source Dijkstra, then greedy placement with swaps",
      how: [
        "Dijkstra keeps a priority queue of tentative distances and always settles the vertex with the smallest one. With non-negative weights that distance is final.",
        "Relaxing the edges out of each settled vertex, d(v) ← min(d(v), d(u) + w(u, v)), gives every vertex its exact distance to the nearest centre.",
        "Placement adds the centre that lowers the average d(v) the most, then swaps centres while the average still drops.",
      ],
      try: "Place three centres, then let the algorithm try.",
      realWorld:
        "Correctness rests on one invariant: when a vertex leaves the queue, no shorter path to it exists, because any other path would pass through a vertex with a larger tentative distance. The placement is a heuristic: k-median is NP-hard, so local search finds a good answer, not always the best one.",
    },
    cargo: {
      nav: "Knapsack",
      title: "The 0/1 knapsack problem",
      problem: "Given n items with weights wᵢ and values vᵢ and a capacity W, choose a subset of total weight at most W with the largest total value.",
      story: [
        "Each item is taken whole or not at all. With fractions allowed the problem is easy; without them it is not.",
        "Taking items in order of value per unit of weight is the natural greedy rule, but it can leave capacity unused and miss the optimum.",
      ],
      fact: { value: "O(nW)", label: "time and table size: pseudo-polynomial" },
      algorithm: "Dynamic programming",
      how: [
        "Let T[i][c] be the best value using only the first i items with capacity c. The first row is T[0][c] = 0.",
        "Each cell compares two options: T[i][c] = max(T[i−1][c], T[i−1][c − wᵢ] + vᵢ), the second only when wᵢ ≤ c.",
        "T[n][W] is the optimum. Walking back from it, item i was taken exactly where the value differs from the row above.",
      ],
      try: "Choose items yourself. Can you reach the optimum?",
      realWorld:
        "The table has (n + 1)(W + 1) cells and each costs O(1), so the time is O(nW). That is polynomial in the value of W, not in the number of its digits: the general problem is NP-hard.",
    },
    vaccine: {
      nav: "Max flow",
      title: "Maximum flow in a network",
      problem: "Given a directed graph with a source s, a sink t and a capacity c(u, v) on every edge, send as much flow from s to t as possible.",
      story: [
        "A flow f must satisfy 0 ≤ f(u, v) ≤ c(u, v) on every edge, and at every vertex other than s and t the inflow equals the outflow.",
        "Splitting flow evenly at each vertex is simple, but it saturates some edges while others stay empty.",
      ],
      fact: { value: "O(VE²)", label: "running time of Edmonds–Karp" },
      algorithm: "Edmonds–Karp (shortest augmenting paths)",
      how: [
        "Build the residual graph: forward edges with spare capacity c − f, and backward edges that can cancel flow already sent.",
        "Find a shortest s–t path in it with breadth-first search and push its bottleneck capacity along the path.",
        "Repeat until no path is left. The vertices still reachable from s then form a cut whose capacity equals the flow.",
      ],
      try: "Compare an even split with the maximum flow.",
      realWorld:
        "Max-flow min-cut theorem: the largest flow equals the smallest total capacity of edges whose removal separates s from t. Choosing shortest paths bounds the number of augmentations by O(VE), each found in O(E).",
    },
    quake: {
      nav: "k-means",
      title: "k-means clustering",
      problem: "Given points x₁, …, xₙ in the plane, choose k centres μ₁, …, μₖ that minimise the sum of squared distances from each point to its nearest centre.",
      story: [
        "The objective is Σᵢ minⱼ ‖xᵢ − μⱼ‖². Finding its global minimum is NP-hard even in the plane.",
        "Lloyd's algorithm alternates two simple steps, and neither of them can increase the objective.",
      ],
      fact: { value: "k = 5", label: "centres in this example" },
      algorithm: "Lloyd's algorithm with k-means++ initialisation",
      how: [
        "Initialise: choose the first centre at random, then each next one with probability proportional to its squared distance from the nearest chosen centre (k-means++).",
        "Assign: every point joins its nearest centre.",
        "Update: every centre moves to the mean of its points. Repeat until no assignment changes.",
      ],
      try: "Drag the centres yourself, then let Lloyd's algorithm take over.",
      realWorld:
        "Each step keeps or lowers the objective and there are finitely many partitions, so the algorithm stops, but in a local minimum. k-means++ makes the expected result within O(log k) of the optimum.",
    },
    school: {
      nav: "Stable matching",
      title: "Stable matching",
      problem: "Two sets: A proposes, B accepts, and each b ∈ B has a number of places. Everyone ranks the other side. Find a matching with no blocking pair.",
      story: [
        "A pair (a, b) blocks a matching when a prefers b to its partner and b prefers a to someone it holds, or still has a free place.",
        "Assigning in order of arrival is simple, but it usually leaves blocking pairs.",
      ],
      fact: { value: "1962", label: "Gale and Shapley prove a stable matching always exists" },
      algorithm: "Gale–Shapley deferred acceptance",
      how: [
        "Each unmatched a ∈ A proposes to the best b on its list that has not rejected it yet.",
        "Each b keeps its best proposers up to its capacity and rejects the rest. Holding is only tentative.",
        "Rejected proposers move down their lists. When a round has no rejection, the matching is stable.",
      ],
      try: "Compare first come, first served with deferred acceptance.",
      realWorld:
        "Each a proposes to each b at most once, so there are at most |A|·|B| proposals and the time is O(|A|·|B|). The result is the best stable matching for every member of A.",
    },
  },
  outro: {
    title: "Every algorithm here is mathematics you can run.",
    body: "Each one comes with a precise problem, a proof idea and a running time. The original papers are listed here.",
    source: "References",
    code: "Source code",
  },
  reduced: "Animations are reduced to respect your system settings.",
};

const ru: Strings = {
  brand: "Algorithm Atlas",
  heroTitle: "Шесть классических алгоритмов: точная постановка и пошаговый запуск.",
  heroSub:
    "Графы, кратчайшие пути, динамическое программирование, потоки, кластеризация и паросочетания: задача, алгоритм, время работы и интерактивная модель, где можно попробовать обыграть алгоритм.",
  heroCta: "Начать с циклов",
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
    modes: "Режим",
  },
  howTitle: "Как работает алгоритм",
  chapterOf: (a, b) => `Глава ${a} из ${b}`,
  skipIntro: "Сразу к главам",
  labels: {
    transplants: "покрыто вершин",
    pairs: "вершин",
    cycles: "циклов длины ≤ 3",
    minutes: "",
    meanTime: "среднее расстояние",
    worstTime: "макс. расстояние",
    within8: "в пределах 8",
    stations: "центры",
    placeHint: "Нажмите на сетку, чтобы поставить до 3 центров.",
    capacity: "вместимость W",
    people: "суммарная ценность",
    weight: "суммарный вес",
    doses: "единиц потока",
    delivered: "величина потока",
    teams: "центры",
    reach: "точек в радиусе r",
    iteration: "итерация",
    blocking: "блокирующих пар",
    matched: "сопоставлено из A",
    stable: "Устойчиво: блокирующих пар нет.",
    unstable: "Неустойчиво: есть a ∈ A и b ∈ B, которые предпочитают друг друга текущим партнёрам.",
    kidneyHint: "Выберите две-три вершины, образующие ориентированный цикл, и подтвердите его.",
    confirm: "Подтвердить цикл",
    invalid: "Это не ориентированный цикл: из каждой вершины должна идти дуга в следующую.",
    cargoHint: "Нажимайте на предметы, чтобы положить их в рюкзак.",
    over: "Превышена вместимость",
    quakeHint: "Перетаскивайте центры. Каждый покрывает светящийся круг радиуса r.",
    source: "Источник",
    patient: "вершина",
    donor: "дуга",
    first: "1-й выбор",
    choice: "выбор",
    noSchool: "без пары",
  },
  ch: {
    kidney: {
      nav: "Упаковка циклов",
      title: "Непересекаю\u00ADщиеся циклы в орграфе",
      problem: "Дан ориентированный граф G = (V, E). Выберите попарно непересекающиеся по вершинам ориентированные циклы длины не больше 3, покрывающие как можно больше вершин.",
      story: [
        "Ориентированный цикл v₁ → v₂ → … → vₖ → v₁ проходит каждую свою вершину один раз. Два выбранных цикла не могут иметь общую вершину.",
        "Если брать циклы по одному в порядке нахождения, можно закрыть лучшую комбинацию: короткий цикл займёт вершину, нужную сразу двум другим.",
      ],
      fact: { value: "NP‑трудно", label: "при любом ограничении длины от 3" },
      algorithm: "Перечисление циклов и точный перебор непересекающихся наборов",
      how: [
        "Перечисляем все ориентированные циклы длины 2 и 3: из каждой вершины u идём по дугам u → v → u и u → v → w → u, учитывая каждый цикл один раз.",
        "Два цикла конфликтуют, если у них есть общая вершина. Допустимый ответ — набор циклов без конфликтов.",
        "Перебором с возвратом проходим все бесконфликтные наборы и оставляем тот, что покрывает больше всего вершин. Маленькие графы решаются точно.",
      ],
      try: "Выберите циклы сами, а потом сравните с точным оптимумом.",
      realWorld:
        "В графе на n вершинах может быть Θ(n³) циклов длины ≤ 3, а выбор лучшего непересекающегося набора — задача об упаковке множеств максимального веса. Абрахам, Блюм и Сандхольм (2007) доказали её NP-трудность; большие случаи решают целочисленным линейным программированием.",
    },
    ambulance: {
      nav: "Кратчайшие пути",
      title: "Кратчайшие пути и задача k-медианы",
      problem: "На взвешенном графе-сетке выберите k = 3 вершины-центра так, чтобы среднее расстояние по кратчайшему пути от каждой вершины до ближайшего центра было минимальным.",
      story: [
        "Веса рёбер разные, а один столбец клеток непроходим, кроме нескольких переходов, поэтому расстояние по прямой бесполезно: важна только длина кратчайшего пути.",
        "Расстояния до ближайшего из нескольких центров даёт один запуск алгоритма Дейкстры сразу из всех центров.",
      ],
      fact: { value: "O((V+E) log V)", label: "алгоритм Дейкстры с двоичной кучей" },
      algorithm: "Дейкстра из нескольких источников и жадная расстановка с обменами",
      how: [
        "Дейкстра хранит очередь с приоритетом из предварительных расстояний и всегда фиксирует вершину с наименьшим. При неотрицательных весах это расстояние окончательно.",
        "Релаксация рёбер из каждой зафиксированной вершины, d(v) ← min(d(v), d(u) + w(u, v)), даёт каждой вершине точное расстояние до ближайшего центра.",
        "Расстановка добавляет центр, сильнее всего уменьшающий среднее d(v), а затем меняет центры местами, пока среднее ещё падает.",
      ],
      try: "Поставьте три центра, а потом дайте попробовать алгоритму.",
      realWorld:
        "Корректность держится на инварианте: когда вершина покидает очередь, более короткого пути к ней нет, ведь любой другой путь прошёл бы через вершину с большим предварительным расстоянием. Расстановка — эвристика: задача k-медианы NP-трудна, поэтому локальный поиск находит хороший ответ, но не всегда лучший.",
    },
    cargo: {
      nav: "Рюкзак",
      title: "Задача о рюкзаке 0/1",
      problem: "Даны n предметов с весами wᵢ и ценностями vᵢ и вместимость W. Выберите подмножество суммарного веса не больше W с наибольшей суммарной ценностью.",
      story: [
        "Каждый предмет берётся целиком или не берётся вовсе. С дробными частями задача проста, без них — нет.",
        "Брать предметы по убыванию ценности на единицу веса — естественное жадное правило, но оно может оставить место пустым и упустить оптимум.",
      ],
      fact: { value: "O(nW)", label: "время и размер таблицы: псевдополином" },
      algorithm: "Динамическое программирование",
      how: [
        "Пусть T[i][c] — лучшая ценность из первых i предметов при вместимости c. Первая строка: T[0][c] = 0.",
        "Каждая клетка сравнивает два варианта: T[i][c] = max(T[i−1][c], T[i−1][c − wᵢ] + vᵢ), второй — только если wᵢ ≤ c.",
        "T[n][W] — оптимум. Идя от неё назад, предмет i взят ровно там, где значение отличается от строки выше.",
      ],
      try: "Выберите предметы сами. Получится дойти до оптимума?",
      realWorld:
        "В таблице (n + 1)(W + 1) клеток, каждая за O(1), значит время O(nW). Это полином от величины W, а не от числа её цифр: в общем виде задача NP-трудна.",
    },
    vaccine: {
      nav: "Макс. поток",
      title: "Максимальный поток в сети",
      problem: "Дан ориентированный граф с истоком s, стоком t и пропускной способностью c(u, v) на каждом ребре. Пропустите из s в t как можно больший поток.",
      story: [
        "Поток f должен удовлетворять 0 ≤ f(u, v) ≤ c(u, v) на каждом ребре, а в каждой вершине, кроме s и t, входящий поток равен исходящему.",
        "Делить поток поровну в каждой вершине просто, но одни рёбра переполняются, а другие остаются пустыми.",
      ],
      fact: { value: "O(VE²)", label: "время работы Эдмондса–Карпа" },
      algorithm: "Эдмондс–Карп (кратчайшие увеличивающие пути)",
      how: [
        "Строим остаточную сеть: прямые рёбра со свободной пропускной способностью c − f и обратные рёбра, которые могут отменить уже пущенный поток.",
        "Поиском в ширину находим в ней кратчайший путь из s в t и пускаем по нему поток, равный его узкому месту.",
        "Повторяем, пока путей не останется. Тогда вершины, достижимые из s, образуют разрез, пропускная способность которого равна потоку.",
      ],
      try: "Сравните деление поровну с максимальным потоком.",
      realWorld:
        "Теорема о максимальном потоке и минимальном разрезе: наибольший поток равен наименьшей суммарной пропускной способности рёбер, удаление которых отделяет s от t. Выбор кратчайших путей ограничивает число увеличений величиной O(VE), каждое находится за O(E).",
    },
    quake: {
      nav: "k-средних",
      title: "Кластеризация k-средних",
      problem: "Даны точки x₁, …, xₙ на плоскости. Выберите k центров μ₁, …, μₖ, минимизирующих сумму квадратов расстояний от каждой точки до ближайшего центра.",
      story: [
        "Целевая функция — Σᵢ minⱼ ‖xᵢ − μⱼ‖². Найти её глобальный минимум NP-трудно даже на плоскости.",
        "Алгоритм Ллойда чередует два простых шага, и ни один из них не может увеличить целевую функцию.",
      ],
      fact: { value: "k = 5", label: "центров в этом примере" },
      algorithm: "Алгоритм Ллойда с инициализацией k-means++",
      how: [
        "Инициализация: первый центр выбираем случайно, каждый следующий — с вероятностью, пропорциональной квадрату расстояния до ближайшего уже выбранного центра (k-means++).",
        "Назначение: каждая точка относится к ближайшему центру.",
        "Обновление: каждый центр переходит в среднее своих точек. Повторяем, пока назначения не перестанут меняться.",
      ],
      try: "Передвиньте центры сами, а потом включите алгоритм Ллойда.",
      realWorld:
        "Каждый шаг не увеличивает целевую функцию, а разбиений конечное число, поэтому алгоритм останавливается, но в локальном минимуме. С k-means++ ожидаемый результат хуже оптимума не более чем в O(log k) раз.",
    },
    school: {
      nav: "Устойчивые пары",
      title: "Устойчивое паросочетание",
      problem: "Два множества: A делает предложения, B принимает, у каждого b ∈ B есть число мест. Каждый ранжирует другую сторону. Найдите паросочетание без блокирующих пар.",
      story: [
        "Пара (a, b) блокирует паросочетание, если a предпочитает b своему партнёру, а b предпочитает a кому-то из принятых или у b есть свободное место.",
        "Распределение в порядке очереди просто, но обычно оставляет блокирующие пары.",
      ],
      fact: { value: "1962", label: "Гейл и Шепли доказали, что устойчивое паросочетание всегда существует" },
      algorithm: "Отложенное принятие Гейла–Шепли",
      how: [
        "Каждый свободный a ∈ A делает предложение лучшему b из своего списка, который ему ещё не отказал.",
        "Каждый b оставляет лучших предложивших в пределах своих мест и отказывает остальным. Принятие лишь предварительное.",
        "Получившие отказ идут дальше по своим спискам. Когда в раунде нет отказов, паросочетание устойчиво.",
      ],
      try: "Сравните «кто первый — того и место» с отложенным принятием.",
      realWorld:
        "Каждый a делает предложение каждому b не больше одного раза, поэтому предложений не больше |A|·|B| и время O(|A|·|B|). Результат — лучшее устойчивое паросочетание для каждого элемента A.",
    },
  },
  outro: {
    title: "Каждый алгоритм здесь — математика, которую можно запустить.",
    body: "У каждого есть точная постановка задачи, идея доказательства и время работы. Ниже — исходные статьи.",
    source: "Литература",
    code: "Исходный код",
  },
  reduced: "Анимации упрощены по настройкам вашей системы.",
};

const ka: Strings = {
  brand: "Algorithm Atlas",
  heroTitle: "ექვსი კლასიკური ალგორითმი: ზუსტი დასმა და ნაბიჯ-ნაბიჯ გაშვება.",
  heroSub:
    "გრაფები, უმოკლესი გზები, დინამიკური დაპროგრამება, ნაკადები, კლასტერიზაცია და წყვილებები: ამოცანა, ალგორითმი, მუშაობის დრო და ინტერაქტიული მოდელი, სადაც ალგორითმის დამარცხება შეგიძლიათ სცადოთ.",
  heroCta: "დავიწყოთ ციკლებით",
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
    modes: "რეჟიმი",
  },
  howTitle: "როგორ მუშაობს ალგორითმი",
  chapterOf: (a, b) => `თავი ${a} / ${b}`,
  skipIntro: "პირდაპირ თავებზე",
  labels: {
    transplants: "დაფარული წვერო",
    pairs: "წვერო",
    cycles: "≤ 3 სიგრძის ციკლი",
    minutes: "",
    meanTime: "საშუალო მანძილი",
    worstTime: "მაქს. მანძილი",
    within8: "მანძილი ≤ 8",
    stations: "ცენტრები",
    placeHint: "დააჭირეთ ბადეს, რომ დასვათ 3-მდე ცენტრი.",
    capacity: "ტევადობა W",
    people: "ჯამური ღირებულება",
    weight: "ჯამური წონა",
    doses: "ნაკადის ერთეული",
    delivered: "ნაკადის სიდიდე",
    teams: "ცენტრები",
    reach: "წერტილი r რადიუსში",
    iteration: "იტერაცია",
    blocking: "მბლოკავი წყვილი",
    matched: "დაწყვილებულია A-დან",
    stable: "მდგრადია: მბლოკავი წყვილი არ არის.",
    unstable: "არამდგრადია: არსებობს a ∈ A და b ∈ B, რომლებიც ერთმანეთს ამჯობინებენ მიმდინარე პარტნიორებს.",
    kidneyHint: "აირჩიეთ ორი ან სამი წვერო, რომლებიც ორიენტირებულ ციკლს ქმნის, და დაადასტურეთ.",
    confirm: "ციკლის დადასტურება",
    invalid: "ეს ორიენტირებული ციკლი არ არის: ყოველი წვეროდან შემდეგისკენ რკალი უნდა მიდიოდეს.",
    cargoHint: "დააჭირეთ საგნებს, რომ ზურგჩანთაში ჩადოთ.",
    over: "ტევადობა გადაჭარბებულია",
    quakeHint: "გადაათრიეთ ცენტრები. თითოეული ფარავს r რადიუსის მანათობელ წრეს.",
    source: "წყარო",
    patient: "წვერო",
    donor: "რკალი",
    first: "1-ლი არჩევანი",
    choice: "არჩევანი",
    noSchool: "წყვილის გარეშე",
  },
  ch: {
    kidney: {
      nav: "ციკლების შეფუთვა",
      title: "თანაუკვეთი ციკლები ორიენტირებულ გრაფში",
      problem: "მოცემულია ორიენტირებული გრაფი G = (V, E). აირჩიეთ წვეროებით თანაუკვეთი, არაუმეტეს 3 სიგრძის ორიენტირებული ციკლები, რომლებიც რაც შეიძლება მეტ წვეროს ფარავს.",
      story: [
        "ორიენტირებული ციკლი v₁ → v₂ → … → vₖ → v₁ თავის ყოველ წვეროს ერთხელ გადის. ორ არჩეულ ციკლს საერთო წვერო არ შეიძლება ჰქონდეს.",
        "თუ ციკლებს ნაპოვნის თანმიმდევრობით სათითაოდ ავიღებთ, შეიძლება უკეთესი კომბინაცია დავბლოკოთ: მოკლე ციკლი დაიკავებს წვეროს, რომელიც ორ სხვა ციკლს სჭირდება.",
      ],
      fact: { value: "NP‑რთული", label: "სიგრძის ნებისმიერი ზღვრისთვის 3-დან" },
      algorithm: "ციკლების ჩამოთვლა და თანაუკვეთი ნაკრებების ზუსტი გადარჩევა",
      how: [
        "ვჩამოთვლით 2 და 3 სიგრძის ყველა ორიენტირებულ ციკლს: ყოველი u წვეროდან მივყვებით რკალებს u → v → u და u → v → w → u, ყოველ ციკლს ერთხელ ვითვლით.",
        "ორი ციკლი კონფლიქტშია, თუ საერთო წვერო აქვთ. დასაშვები პასუხი კონფლიქტების გარეშე ციკლების ნაკრებია.",
        "უკუსვლით ვგადარჩევთ ყველა უკონფლიქტო ნაკრებს და ვტოვებთ იმას, რომელიც ყველაზე მეტ წვეროს ფარავს. პატარა გრაფები ზუსტად იხსნება.",
      ],
      try: "აირჩიეთ ციკლები თავად, შემდეგ შეადარეთ ზუსტ ოპტიმუმს.",
      realWorld:
        "n წვეროიან გრაფში შეიძლება იყოს Θ(n³) ციკლი სიგრძით ≤ 3, ხოლო საუკეთესო თანაუკვეთი ნაკრების არჩევა მაქსიმალური წონის სიმრავლეების შეფუთვის ამოცანაა. აბრაჰამმა, ბლუმმა და სანდჰოლმმა (2007) დაამტკიცეს მისი NP-სირთულე; დიდ შემთხვევებს მთელრიცხვა წრფივი დაპროგრამებით ხსნიან.",
    },
    ambulance: {
      nav: "უმოკლესი გზები",
      title: "უმოკლესი გზები და k-მედიანის ამოცანა",
      problem: "წონიან ბადე-გრაფზე აირჩიეთ k = 3 წვერო-ცენტრი ისე, რომ ყოველი წვეროდან უახლოეს ცენტრამდე უმოკლესი გზის საშუალო სიგრძე მინიმალური იყოს.",
      story: [
        "წიბოების წონები განსხვავებულია, ხოლო უჯრების ერთი სვეტი გაუვალია რამდენიმე გადასასვლელის გარდა, ამიტომ მანძილი პირდაპირ უსარგებლოა: მნიშვნელობა მხოლოდ უმოკლესი გზის სიგრძეს აქვს.",
        "რამდენიმე ცენტრიდან უახლოესამდე მანძილებს დეიქსტრას ალგორითმის ერთი გაშვება იძლევა, ყველა ცენტრიდან ერთდროულად.",
      ],
      fact: { value: "O((V+E) log V)", label: "დეიქსტრას ალგორითმი ორობითი გროვით" },
      algorithm: "დეიქსტრა რამდენიმე წყაროდან და ხარბი განლაგება გაცვლებით",
      how: [
        "დეიქსტრა ინახავს წინასწარი მანძილების პრიორიტეტულ რიგს და ყოველთვის აფიქსირებს უმცირესი მანძილის წვეროს. არაუარყოფითი წონებისას ეს მანძილი საბოლოოა.",
        "ყოველი დაფიქსირებული წვეროდან წიბოების რელაქსაცია, d(v) ← min(d(v), d(u) + w(u, v)), ყოველ წვეროს უახლოეს ცენტრამდე ზუსტ მანძილს აძლევს.",
        "განლაგება ამატებს ცენტრს, რომელიც საშუალო d(v)-ს ყველაზე მეტად ამცირებს, შემდეგ ცენტრებს ცვლის, სანამ საშუალო ისევ მცირდება.",
      ],
      try: "დასვით სამი ცენტრი, შემდეგ ალგორითმს მიეცით ცდის საშუალება.",
      realWorld:
        "სისწორე ერთ ინვარიანტს ეყრდნობა: როცა წვერო რიგს ტოვებს, მასთან უფრო მოკლე გზა არ არსებობს, რადგან ნებისმიერი სხვა გზა უფრო დიდი წინასწარი მანძილის წვეროზე გაივლიდა. განლაგება ევრისტიკაა: k-მედიანა NP-რთულია, ამიტომ ლოკალური ძებნა კარგ პასუხს პოულობს, მაგრამ არა ყოველთვის საუკეთესოს.",
    },
    cargo: {
      nav: "ზურგჩანთა",
      title: "0/1 ზურგჩანთის ამოცანა",
      problem: "მოცემულია n საგანი წონებით wᵢ და ღირებულებებით vᵢ და ტევადობა W. აირჩიეთ ქვესიმრავლე, რომლის ჯამური წონა არ აღემატება W-ს, ხოლო ჯამური ღირებულება მაქსიმალურია.",
      story: [
        "ყოველი საგანი ან მთლიანად აიღება, ან საერთოდ არა. წილადი ნაწილებით ამოცანა მარტივია, მათ გარეშე — არა.",
        "საგნების წონის ერთეულზე ღირებულების კლებით აღება ბუნებრივი ხარბი წესია, მაგრამ შეიძლება ადგილი ცარიელი დატოვოს და ოპტიმუმი გამოტოვოს.",
      ],
      fact: { value: "O(nW)", label: "დრო და ცხრილის ზომა: ფსევდოპოლინომი" },
      algorithm: "დინამიკური დაპროგრამება",
      how: [
        "ვთქვათ T[i][c] — საუკეთესო ღირებულება პირველი i საგნიდან c ტევადობისას. პირველი სტრიქონი: T[0][c] = 0.",
        "ყოველი უჯრა ორ ვარიანტს ადარებს: T[i][c] = max(T[i−1][c], T[i−1][c − wᵢ] + vᵢ), მეორეს — მხოლოდ თუ wᵢ ≤ c.",
        "T[n][W] ოპტიმუმია. მისგან უკან სვლისას i საგანი აღებულია ზუსტად იქ, სადაც მნიშვნელობა ზედა სტრიქონისგან განსხვავდება.",
      ],
      try: "აირჩიეთ საგნები თავად. ოპტიმუმამდე მიხვალთ?",
      realWorld:
        "ცხრილში (n + 1)(W + 1) უჯრაა, თითოეული O(1)-ში, ანუ დრო O(nW)-ია. ეს პოლინომია W-ს სიდიდისგან და არა მისი ციფრების რაოდენობისგან: ზოგადად ამოცანა NP-რთულია.",
    },
    vaccine: {
      nav: "მაქს. ნაკადი",
      title: "მაქსიმალური ნაკადი ქსელში",
      problem: "მოცემულია ორიენტირებული გრაფი სათავით s, შესართავით t და გამტარუნარიანობით c(u, v) ყოველ წიბოზე. გაატარეთ s-დან t-მდე რაც შეიძლება დიდი ნაკადი.",
      story: [
        "ნაკადი f უნდა აკმაყოფილებდეს 0 ≤ f(u, v) ≤ c(u, v) ყოველ წიბოზე, ხოლო ყოველ წვეროში, s-ისა და t-ს გარდა, შემავალი ნაკადი გამავალის ტოლია.",
        "ყოველ წვეროში ნაკადის თანაბრად გაყოფა მარტივია, მაგრამ ზოგი წიბო ივსება, ზოგი კი ცარიელი რჩება.",
      ],
      fact: { value: "O(VE²)", label: "ედმონდს–კარპის მუშაობის დრო" },
      algorithm: "ედმონდს–კარპი (უმოკლესი გამადიდებელი გზები)",
      how: [
        "ვაგებთ ნარჩენ ქსელს: პირდაპირი წიბოები თავისუფალი გამტარუნარიანობით c − f და უკუწიბოები, რომლებსაც უკვე გატარებული ნაკადის გაუქმება შეუძლიათ.",
        "სიგანეში ძებნით ვპოულობთ მასში უმოკლეს გზას s-დან t-მდე და ვატარებთ ნაკადს, რომელიც მისი ვიწრო ადგილის ტოლია.",
        "ვიმეორებთ, სანამ გზა აღარ დარჩება. მაშინ s-დან მისაწვდომი წვეროები ქმნის ჭრილს, რომლის გამტარუნარიანობა ნაკადის ტოლია.",
      ],
      try: "შეადარეთ თანაბარი გაყოფა მაქსიმალურ ნაკადს.",
      realWorld:
        "მაქსიმალური ნაკადისა და მინიმალური ჭრილის თეორემა: უდიდესი ნაკადი იმ წიბოების უმცირესი ჯამური გამტარუნარიანობის ტოლია, რომელთა მოცილება s-ს t-სგან გამოყოფს. უმოკლესი გზების არჩევა გადიდებების რაოდენობას O(VE)-ით ზღუდავს, თითოეული O(E)-ში იპოვება.",
    },
    quake: {
      nav: "k-საშუალო",
      title: "k-საშუალოს კლასტერიზაცია",
      problem: "მოცემულია წერტილები x₁, …, xₙ სიბრტყეზე. აირჩიეთ k ცენტრი μ₁, …, μₖ, რომლებიც ყოველი წერტილიდან უახლოეს ცენტრამდე მანძილების კვადრატების ჯამს ამინიმუმებს.",
      story: [
        "მიზნის ფუნქციაა Σᵢ minⱼ ‖xᵢ − μⱼ‖². მისი გლობალური მინიმუმის პოვნა NP-რთულია სიბრტყეზეც კი.",
        "ლოიდის ალგორითმი ორ მარტივ ნაბიჯს ცვლის და არცერთს არ შეუძლია მიზნის ფუნქციის გაზრდა.",
      ],
      fact: { value: "k = 5", label: "ცენტრი ამ მაგალითში" },
      algorithm: "ლოიდის ალგორითმი k-means++ ინიციალიზაციით",
      how: [
        "ინიციალიზაცია: პირველ ცენტრს შემთხვევით ვირჩევთ, ყოველ შემდეგს — უახლოეს არჩეულ ცენტრამდე მანძილის კვადრატის პროპორციული ალბათობით (k-means++).",
        "მიკუთვნება: ყოველი წერტილი უახლოეს ცენტრს უერთდება.",
        "განახლება: ყოველი ცენტრი თავისი წერტილების საშუალოში გადადის. ვიმეორებთ, სანამ მიკუთვნებები აღარ შეიცვლება.",
      ],
      try: "გადაადგილეთ ცენტრები თავად, შემდეგ ჩართეთ ლოიდის ალგორითმი.",
      realWorld:
        "ყოველი ნაბიჯი მიზნის ფუნქციას არ ზრდის, დაყოფების რაოდენობა კი სასრულია, ამიტომ ალგორითმი ჩერდება, მაგრამ ლოკალურ მინიმუმში. k-means++-ით მოსალოდნელი შედეგი ოპტიმუმზე არაუმეტეს O(log k)-ჯერ უარესია.",
    },
    school: {
      nav: "მდგრადი წყვილება",
      title: "მდგრადი წყვილება",
      problem: "ორი სიმრავლე: A სთავაზობს, B იღებს, ყოველ b ∈ B-ს ადგილების რაოდენობა აქვს. ყველა მეორე მხარეს ალაგებს. იპოვეთ წყვილება მბლოკავი წყვილის გარეშე.",
      story: [
        "წყვილი (a, b) წყვილებას ბლოკავს, თუ a-ს თავის პარტნიორს b ურჩევნია, ხოლო b-ს მიღებულთაგან ვინმეს a ურჩევნია, ან b-ს თავისუფალი ადგილი აქვს.",
        "რიგის მიხედვით განაწილება მარტივია, მაგრამ ჩვეულებრივ მბლოკავ წყვილებს ტოვებს.",
      ],
      fact: { value: "1962", label: "გეილმა და შეპლიმ დაამტკიცეს, რომ მდგრადი წყვილება ყოველთვის არსებობს" },
      algorithm: "გეილ–შეპლის გადადებული მიღება",
      how: [
        "ყოველი თავისუფალი a ∈ A სთავაზობს თავისი სიის საუკეთესო b-ს, რომელსაც მისთვის ჯერ უარი არ უთქვამს.",
        "ყოველი b თავისი ადგილების ფარგლებში საუკეთესო შემთავაზებლებს იტოვებს და დანარჩენებს უარს ეუბნება. მიღება მხოლოდ წინასწარია.",
        "უარმიღებულები თავიანთ სიაში შემდეგზე გადადიან. როცა რაუნდში უარი არ არის, წყვილება მდგრადია.",
      ],
      try: "შეადარეთ „ვინც პირველია, ის იღებს“ გადადებულ მიღებას.",
      realWorld:
        "ყოველი a ყოველ b-ს არაუმეტეს ერთხელ სთავაზობს, ამიტომ შეთავაზებები არაუმეტეს |A|·|B|-ია და დრო O(|A|·|B|). შედეგი A-ს ყოველი ელემენტისთვის საუკეთესო მდგრადი წყვილებაა.",
    },
  },
  outro: {
    title: "აქ ყოველი ალგორითმი მათემატიკაა, რომლის გაშვებაც შეიძლება.",
    body: "თითოეულს აქვს ამოცანის ზუსტი დასმა, დამტკიცების იდეა და მუშაობის დრო. ქვემოთ ორიგინალი სტატიებია.",
    source: "ლიტერატურა",
    code: "საწყისი კოდი",
  },
  reduced: "ანიმაციები შემცირებულია თქვენი სისტემის პარამეტრების მიხედვით.",
};

export const STRINGS: Record<Lang, Strings> = { en, ka, ru };

export const CARGO_NAMES: Record<Lang, Record<string, string>> = {
  en: {
    water: "Item 1",
    tents: "Item 2",
    medkits: "Item 3",
    food: "Item 4",
    generator: "Item 5",
    blankets: "Item 6",
    vaccines: "Item 7",
    purifiers: "Item 8",
    surgery: "Item 9",
    formula: "Item 10",
  },
  ru: {
    water: "Предмет 1",
    tents: "Предмет 2",
    medkits: "Предмет 3",
    food: "Предмет 4",
    generator: "Предмет 5",
    blankets: "Предмет 6",
    vaccines: "Предмет 7",
    purifiers: "Предмет 8",
    surgery: "Предмет 9",
    formula: "Предмет 10",
  },
  ka: {
    water: "საგანი 1",
    tents: "საგანი 2",
    medkits: "საგანი 3",
    food: "საგანი 4",
    generator: "საგანი 5",
    blankets: "საგანი 6",
    vaccines: "საგანი 7",
    purifiers: "საგანი 8",
    surgery: "საგანი 9",
    formula: "საგანი 10",
  },
};

export const NODE_NAMES: Record<Lang, Record<string, string>> = {
  en: {
    factory: "s",
    airportA: "a",
    airportB: "b",
    coldNorth: "c",
    coldSouth: "d",
    coldEast: "e",
    r1: "v₁",
    r2: "v₂",
    r3: "v₃",
    r4: "v₄",
    r5: "v₅",
    people: "t",
  },
  ru: {
    factory: "s",
    airportA: "a",
    airportB: "b",
    coldNorth: "c",
    coldSouth: "d",
    coldEast: "e",
    r1: "v₁",
    r2: "v₂",
    r3: "v₃",
    r4: "v₄",
    r5: "v₅",
    people: "t",
  },
  ka: {
    factory: "s",
    airportA: "a",
    airportB: "b",
    coldNorth: "c",
    coldSouth: "d",
    coldEast: "e",
    r1: "v₁",
    r2: "v₂",
    r3: "v₃",
    r4: "v₄",
    r5: "v₅",
    people: "t",
  },
};

export const SCHOOL_NAMES: Record<Lang, Record<string, string>> = {
  en: { s1: "b₁", s2: "b₂", s3: "b₃", s4: "b₄" },
  ru: { s1: "b₁", s2: "b₂", s3: "b₃", s4: "b₄" },
  ka: { s1: "b₁", s2: "b₂", s3: "b₃", s4: "b₄" },
};

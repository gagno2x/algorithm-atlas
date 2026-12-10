import type { Topic } from "../types";
import { CODE, CX, mcq, order, P, predict, tr, VIZ, WARN, write } from "./dsl";

const ALL = tr("Time", "Время", "დრო");

export const GRAPH_ALGOS: Topic[] = [
  {
    id: "bfs",
    area: "algorithms",
    group: "graphs",
    title: tr("Breadth-first search", "Поиск в ширину", "სიგანეში ძებნა"),
    summary: tr("Explore a graph layer by layer with a queue; finds shortest paths when edges are unweighted.", "Обходить граф слоями с помощью очереди; находит кратчайшие пути в невзвешенном графе.", "გრაფის ფენა-ფენა შემოვლა რიგით; პოულობს უმოკლეს გზებს წონის გარეშე წიბოებისას."),
    prereqs: ["graphs", "queues"],
    minutes: 14,
    body: [
      P(
        "BFS starts at a source, visits all its neighbours, then all their unvisited neighbours, and so on. A queue keeps the frontier in order of distance, so the first time BFS reaches a node it has found the path with the **fewest edges**. Mark nodes visited when you enqueue them, or they can be queued many times.",
        "BFS начинает с источника, посещает всех его соседей, затем всех их непосещённых соседей и так далее. Очередь держит фронт в порядке расстояния, поэтому, впервые достигнув вершины, BFS находит путь с **наименьшим числом рёбер**. Отмечайте вершины посещёнными при постановке в очередь, иначе они попадут туда много раз.",
        "BFS წყაროდან იწყებს, ყველა მეზობელს ნახულობს, შემდეგ მათ მოუნახულებელ მეზობლებს და ასე შემდეგ. რიგი ფრონტს მანძილის წესრიგით ინახავს, ამიტომ წვეროსთან პირველად მისვლისას BFS **უმცირესი წიბოების** გზას პოულობს. წვეროები მონახულებულად მონიშნეთ რიგში ჩაყენებისას, თორემ ბევრჯერ მოხვდება.",
      ),
      VIZ("graph:bfs"),
      CODE(`
from collections import deque

def bfs(graph, start):
    dist = {start: 0}
    q = deque([start])
    while q:
        u = q.popleft()
        for v in graph[u]:
            if v not in dist:          # mark on enqueue
                dist[v] = dist[u] + 1
                q.append(v)
    return dist
`),
      CX([ALL, "O(V + E)", "O(V)"]),
    ],
    exercises: [
      write(
        "bfs-1",
        "intermediate",
        tr("Write `fewest_hops(graph, a, b)`: the minimum number of edges from `a` to `b` in an unweighted graph (adjacency dict), or -1 if unreachable.", "Напишите `fewest_hops(graph, a, b)`: минимальное число рёбер от `a` до `b` в невзвешенном графе (словарь смежности) или -1, если недостижимо.", "დაწერეთ `fewest_hops(graph, a, b)`: წიბოების მინიმალური რაოდენობა `a`-დან `b`-მდე წონის გარეშე გრაფში (მოსაზღვრეობის ლექსიკონი), ან -1, თუ მიუწვდომელია."),
        {
          fn: "fewest_hops",
          starter: "from collections import deque\n\n\ndef fewest_hops(graph, a, b):\n    pass",
          tests: [["{'A': ['B', 'C'], 'B': ['D'], 'C': ['D'], 'D': ['E'], 'E': []}, 'A', 'E'", "3"], ["{'A': ['B'], 'B': []}, 'B', 'A'", "-1"], ["{'A': []}, 'A', 'A'", "0"]],
          solution: "from collections import deque\n\n\ndef fewest_hops(graph, a, b):\n    dist = {a: 0}\n    q = deque([a])\n    while q:\n        u = q.popleft()\n        if u == b:\n            return dist[u]\n        for v in graph.get(u, []):\n            if v not in dist:\n                dist[v] = dist[u] + 1\n                q.append(v)\n    return -1",
        },
        [tr("Store distances in a dict that doubles as the visited set.", "Храните расстояния в словаре, который заодно служит множеством посещённых.", "მანძილები ლექსიკონში შეინახეთ, რომელიც ასევე მონახულებულთა სიმრავლეა.")],
        tr("Because the queue is ordered by distance, the first time `b` is dequeued its distance is minimal.", "Очередь упорядочена по расстоянию, поэтому при первом извлечении `b` его расстояние минимально.", "რიგი მანძილით არის დალაგებული, ამიტომ `b`-ის პირველი ამოღებისას მისი მანძილი მინიმალურია."),
      ),
      mcq(
        "bfs-2",
        "intermediate",
        tr("Roads have different lengths. Does BFS find the shortest route in kilometres?", "Дороги разной длины. Найдёт ли BFS кратчайший маршрут в километрах?", "გზები სხვადასხვა სიგრძისაა. იპოვის BFS უმოკლეს მარშრუტს კილომეტრებში?"),
        [[tr("Yes, always", "Да, всегда", "კი, ყოველთვის"), false, tr("BFS counts edges, not their lengths: two short roads can beat one long road.", "BFS считает рёбра, а не их длину: две короткие дороги могут быть лучше одной длинной.", "BFS წიბოებს ითვლის და არა მათ სიგრძეს: ორი მოკლე გზა ერთ გრძელს შეიძლება სჯობდეს.")], [tr("No — it minimises the number of roads; use Dijkstra for lengths", "Нет — она минимизирует число дорог; для длин нужен Дейкстра", "არა — ის გზების რაოდენობას ამცირებს; სიგრძეებისთვის დეიქსტრაა საჭირო"), true], [tr("Only if the graph is directed", "Только в ориентированном графе", "მხოლოდ მიმართულ გრაფში")], [tr("Only with a stack instead of a queue", "Только со стеком вместо очереди", "მხოლოდ სტეკით რიგის ნაცვლად")]],
        [tr("What does BFS treat as \"distance\"?", "Что BFS считает «расстоянием»?", "რას თვლის BFS „მანძილად“?")],
        tr("BFS is optimal only when every edge costs the same. Weighted graphs need Dijkstra (non-negative weights) or Bellman–Ford.", "BFS оптимален, только когда все рёбра стоят одинаково. Взвешенным графам нужен Дейкстра (неотрицательные веса) или Беллман — Форд.", "BFS ოპტიმალურია მხოლოდ მაშინ, როცა ყველა წიბო ერთნაირი ღირს. წონიან გრაფებს დეიქსტრა (არაუარყოფითი წონები) ან ბელმან–ფორდი სჭირდება."),
      ),
    ],
  },
  {
    id: "dfs",
    area: "algorithms",
    group: "graphs",
    title: tr("Depth-first search", "Поиск в глубину", "სიღრმეში ძებნა"),
    summary: tr("Go as deep as possible, then backtrack: connected components, cycles, maze solving.", "Идти как можно глубже, затем возвращаться: компоненты связности, циклы, лабиринты.", "რაც შეიძლება ღრმად სვლა, შემდეგ უკან დაბრუნება: ბმულობის კომპონენტები, ციკლები, ლაბირინთები."),
    prereqs: ["graphs", "recursion", "stacks"],
    minutes: 12,
    body: [
      P(
        "DFS follows one path until it hits a dead end, then backs up to the last junction with an unexplored branch. Recursion gives the stack for free. DFS does not find shortest paths, but its order of entering and leaving nodes powers topological sort, cycle detection and finding connected components.",
        "DFS идёт по одному пути до тупика, затем возвращается к последней развилке с неисследованной веткой. Рекурсия даёт стек бесплатно. DFS не ищет кратчайшие пути, но порядок входа и выхода из вершин лежит в основе топологической сортировки, поиска циклов и компонент связности.",
        "DFS ერთ გზას ჩიხამდე მიჰყვება, შემდეგ ბოლო გზაჯვარედინზე ბრუნდება შეუსწავლელი შტოთი. რეკურსია სტეკს უფასოდ იძლევა. DFS უმოკლეს გზებს არ ეძებს, მაგრამ წვეროებში შესვლისა და გამოსვლის წესრიგი ტოპოლოგიური დალაგების, ციკლების და ბმულობის კომპონენტების პოვნის საფუძველია.",
      ),
      VIZ("graph:dfs"),
      CX([ALL, "O(V + E)", "O(V)"]),
      WARN(
        "Python's recursion limit is about 1000. For deep graphs use an explicit stack instead of recursion.",
        "Предел рекурсии в Python — около 1000. Для глубоких графов используйте явный стек вместо рекурсии.",
        "Python-ის რეკურსიის ზღვარი დაახლოებით 1000-ია. ღრმა გრაფებისთვის რეკურსიის ნაცვლად აშკარა სტეკი გამოიყენეთ.",
      ),
    ],
    exercises: [
      write(
        "dfs-1",
        "intermediate",
        tr("Write `islands(grid)` counting groups of `1`s connected up/down/left/right in a 0/1 grid.", "Напишите `islands(grid)`, считающую группы единиц, соединённых вверх/вниз/влево/вправо, в сетке из 0 и 1.", "დაწერეთ `islands(grid)`, რომელიც 0/1 ბადეში ზემოთ/ქვემოთ/მარცხნივ/მარჯვნივ დაკავშირებული ერთიანების ჯგუფებს ითვლის."),
        {
          fn: "islands",
          starter: "def islands(grid):\n    pass",
          tests: [["[[1, 1, 0], [0, 1, 0], [1, 0, 1]]", "3"], ["[[0, 0], [0, 0]]", "0"], ["[[1]]", "1"], ["[]", "0"]],
          solution: "def islands(grid):\n    rows = len(grid)\n    cols = len(grid[0]) if rows else 0\n    seen = set()\n\n    def sink(r, c):\n        stack = [(r, c)]\n        while stack:\n            r, c = stack.pop()\n            if (r, c) in seen or not (0 <= r < rows and 0 <= c < cols) or grid[r][c] == 0:\n                continue\n            seen.add((r, c))\n            stack += [(r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)]\n\n    count = 0\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] == 1 and (r, c) not in seen:\n                count += 1\n                sink(r, c)\n    return count",
        },
        [tr("Scan every cell; an unvisited 1 starts a new island.", "Просмотрите каждую клетку; непосещённая 1 начинает новый остров.", "გადახედეთ ყოველ უჯრას; მოუნახულებელი 1 ახალ კუნძულს იწყებს."), tr("From there, DFS marks the whole island visited.", "Оттуда DFS помечает весь остров посещённым.", "იქიდან DFS მთელ კუნძულს მონახულებულად მონიშნავს.")],
        tr("Every cell is visited a constant number of times: O(rows × cols). This is \"flood fill\", the paint-bucket tool.", "Каждая клетка посещается константное число раз: O(rows × cols). Это «заливка» — инструмент «ведро с краской».", "ყოველი უჯრა მუდმივჯერ ინახულება: O(rows × cols). ეს „შევსებაა“ — „საღებავის ვედროს“ ხელსაწყო."),
      ),
      mcq(
        "dfs-2",
        "beginner",
        tr("What structure does an iterative DFS use instead of recursion?", "Какую структуру использует итеративный DFS вместо рекурсии?", "რა სტრუქტურას იყენებს იტერაციული DFS რეკურსიის ნაცვლად?"),
        [[tr("Queue", "Очередь", "რიგი"), false, tr("A queue would turn it into BFS.", "Очередь превратила бы его в BFS.", "რიგი მას BFS-ად აქცევდა.")], [tr("Stack", "Стек", "სტეკი"), true], [tr("Heap", "Куча", "გროვა")], [tr("Hash table only", "Только хеш-таблица", "მხოლოდ ჰეშ-ცხრილი")]],
        [tr("The most recently discovered node is explored next.", "Следующей исследуется последняя найденная вершина.", "შემდეგ ბოლოს აღმოჩენილი წვერო შეისწავლება.")],
        tr("LIFO order dives deep first — the same order the call stack gives recursive DFS.", "Порядок LIFO сначала уходит вглубь — тот же порядок, что даёт стек вызовов рекурсивному DFS.", "LIFO წესრიგი ჯერ სიღრმეში მიდის — იგივე წესრიგი, რასაც გამოძახებების სტეკი რეკურსიულ DFS-ს აძლევს."),
      ),
    ],
  },
  {
    id: "dijkstra",
    area: "algorithms",
    group: "graphs",
    title: tr("Dijkstra's algorithm", "Алгоритм Дейкстры", "დეიქსტრას ალგორითმი"),
    summary: tr("Shortest paths with non-negative weights: always settle the closest unsettled node.", "Кратчайшие пути при неотрицательных весах: всегда фиксировать ближайшую незафиксированную вершину.", "უმოკლესი გზები არაუარყოფითი წონებით: ყოველთვის უახლოესი დაუფიქსირებელი წვეროს დაფიქსირება."),
    prereqs: ["bfs", "priority-queues"],
    minutes: 16,
    body: [
      P(
        "Dijkstra keeps a tentative distance for every node and a priority queue ordered by it. It repeatedly takes the closest node, whose distance is now final, and **relaxes** its edges: if going through it makes a neighbour closer, update the neighbour. With non-negative weights each node is settled once, so with a binary heap the total time is O((V + E) log V).",
        "Дейкстра хранит предварительное расстояние для каждой вершины и очередь с приоритетом по нему. Он многократно берёт ближайшую вершину — её расстояние теперь окончательно — и **ослабляет** её рёбра: если путь через неё делает соседа ближе, сосед обновляется. При неотрицательных весах каждая вершина фиксируется один раз, поэтому с двоичной кучей общее время — O((V + E) log V).",
        "დეიქსტრა ყოველი წვეროსთვის წინასწარ მანძილს და მის მიხედვით პრიორიტეტულ რიგს ინახავს. ის განმეორებით იღებს უახლოეს წვეროს — მისი მანძილი ახლა საბოლოოა — და მის წიბოებს **ასუსტებს**: თუ მასზე გავლა მეზობელს აახლოებს, მეზობელი განახლდება. არაუარყოფითი წონებისას ყოველი წვერო ერთხელ ფიქსირდება, ამიტომ ორობითი გროვით საერთო დრო O((V + E) log V)-ია.",
      ),
      VIZ("graph:dijkstra"),
      CODE(`
import heapq

def dijkstra(graph, src):
    dist = {src: 0}
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue                   # stale entry
        for v, w in graph[u]:
            nd = d + w
            if nd < dist.get(v, float("inf")):
                dist[v] = nd
                heapq.heappush(pq, (nd, v))
    return dist
`),
      CX([tr("With a binary heap", "С двоичной кучей", "ორობითი გროვით"), "O((V + E) log V)", "O(V)"]),
      WARN(
        "A negative edge breaks the greedy guarantee: a node marked final could later become cheaper. Use Bellman–Ford then.",
        "Отрицательное ребро ломает жадную гарантию: вершина, отмеченная окончательной, позже может стать дешевле. Тогда используйте Беллмана — Форда.",
        "უარყოფითი წიბო ხარბ გარანტიას არღვევს: საბოლოოდ მონიშნული წვერო მოგვიანებით შეიძლება გაიაფდეს. მაშინ ბელმან–ფორდი გამოიყენეთ.",
      ),
    ],
    exercises: [
      write(
        "dijkstra-1",
        "advanced",
        tr("Write `shortest(graph, a, b)` returning the length of the shortest path (graph: `{node: [(neighbour, weight), …]}`), or `None` if unreachable.", "Напишите `shortest(graph, a, b)`, возвращающую длину кратчайшего пути (граф: `{node: [(neighbour, weight), …]}`), или `None`, если недостижимо.", "დაწერეთ `shortest(graph, a, b)`, რომელიც უმოკლესი გზის სიგრძეს აბრუნებს (გრაფი: `{node: [(neighbour, weight), …]}`), ან `None`-ს, თუ მიუწვდომელია."),
        {
          fn: "shortest",
          starter: "import heapq\n\n\ndef shortest(graph, a, b):\n    pass",
          tests: [["{'A': [('B', 4), ('C', 1)], 'C': [('B', 2)], 'B': [('D', 5)], 'D': []}, 'A', 'D'", "8"], ["{'A': [('B', 1)], 'B': []}, 'B', 'A'", "None"], ["{'A': []}, 'A', 'A'", "0"]],
          solution: "import heapq\n\n\ndef shortest(graph, a, b):\n    dist = {a: 0}\n    pq = [(0, a)]\n    while pq:\n        d, u = heapq.heappop(pq)\n        if u == b:\n            return d\n        if d > dist[u]:\n            continue\n        for v, w in graph.get(u, []):\n            nd = d + w\n            if nd < dist.get(v, float('inf')):\n                dist[v] = nd\n                heapq.heappush(pq, (nd, v))\n    return None",
        },
        [tr("Push `(distance, node)` pairs into a heap; pop the smallest.", "Кладите в кучу пары `(distance, node)`; извлекайте наименьшую.", "გროვაში ჩადეთ `(distance, node)` წყვილები; ამოიღეთ უმცირესი."), tr("Skip entries whose distance is larger than the best known one.", "Пропускайте записи с расстоянием больше лучшего известного.", "გამოტოვეთ ჩანაწერები, რომელთა მანძილი საუკეთესო ცნობილზე მეტია.")],
        tr("A→C→B→D costs 1 + 2 + 5 = 8, cheaper than A→B→D = 9. The node is final when it is popped, so you can stop as soon as `b` comes out.", "A→C→B→D стоит 1 + 2 + 5 = 8, дешевле, чем A→B→D = 9. Вершина окончательна при извлечении, поэтому можно остановиться, как только выйдет `b`.", "A→C→B→D ღირს 1 + 2 + 5 = 8, უფრო იაფია, ვიდრე A→B→D = 9. წვერო ამოღებისას საბოლოოა, ამიტომ შეიძლება გაჩერება, როგორც კი `b` ამოვა."),
      ),
      order(
        "dijkstra-2",
        "intermediate",
        tr("Order one iteration of Dijkstra's main loop.", "Расположите шаги одной итерации основного цикла Дейкстры.", "დაალაგეთ დეიქსტრას მთავარი ციკლის ერთი იტერაციის ნაბიჯები."),
        [
          tr("Pop the node with the smallest tentative distance", "Извлечь вершину с наименьшим предварительным расстоянием", "უმცირესი წინასწარი მანძილის წვეროს ამოღება"),
          tr("Skip it if this entry is stale", "Пропустить, если запись устарела", "გამოტოვება, თუ ჩანაწერი მოძველებულია"),
          tr("For each edge, compute distance through this node", "Для каждого ребра вычислить расстояние через эту вершину", "ყოველი წიბოსთვის ამ წვეროზე გავლით მანძილის გამოთვლა"),
          tr("If shorter, update the neighbour and push it", "Если короче — обновить соседа и положить в очередь", "თუ უფრო მოკლეა — მეზობლის განახლება და რიგში ჩადება"),
        ],
        [tr("Selection, then relaxation.", "Сначала выбор, потом ослабление.", "ჯერ არჩევა, შემდეგ შესუსტება.")],
        tr("Select the closest node, then relax its outgoing edges.", "Выбрать ближайшую вершину, затем ослабить её исходящие рёбра.", "უახლოესი წვეროს არჩევა, შემდეგ მისი გამავალი წიბოების შესუსტება."),
      ),
    ],
  },
  {
    id: "bellman-ford",
    area: "algorithms",
    group: "graphs",
    title: tr("Bellman–Ford", "Беллман — Форд", "ბელმან–ფორდი"),
    summary: tr("Shortest paths that tolerate negative edges, and detect negative cycles.", "Кратчайшие пути с отрицательными рёбрами и обнаружение отрицательных циклов.", "უმოკლესი გზები უარყოფითი წიბოებით და უარყოფითი ციკლების აღმოჩენა."),
    prereqs: ["dijkstra"],
    minutes: 12,
    body: [
      P(
        "Bellman–Ford relaxes **every** edge, V − 1 times. A shortest path uses at most V − 1 edges, so after that many rounds all distances are correct even with negative weights. If a V-th round still improves something, the graph has a **negative cycle** — e.g. a currency-exchange loop that makes money from nothing.",
        "Беллман — Форд ослабляет **все** рёбра V − 1 раз. Кратчайший путь содержит не больше V − 1 ребра, поэтому после стольких раундов все расстояния верны даже с отрицательными весами. Если V-й раунд что-то улучшает, в графе есть **отрицательный цикл** — например, цепочка обмена валют, дающая деньги из ничего.",
        "ბელმან–ფორდი **ყველა** წიბოს V − 1-ჯერ ასუსტებს. უმოკლესი გზა მაქსიმუმ V − 1 წიბოს შეიცავს, ამიტომ ამდენი რაუნდის შემდეგ ყველა მანძილი სწორია უარყოფითი წონებითაც. თუ V-ე რაუნდი რამეს აუმჯობესებს, გრაფში **უარყოფითი ციკლია** — მაგ. ვალუტის გაცვლის ჯაჭვი, რომელიც ფულს არაფრისგან ქმნის.",
      ),
      VIZ("graph:bellman"),
      CX([ALL, "O(V · E)", "O(V)"]),
    ],
    exercises: [
      write(
        "bellman-ford-1",
        "advanced",
        tr("Write `bellman(n, edges, src)` for nodes 0..n-1 and edges `(u, v, w)`. Return the list of distances (`None` for unreachable), or the string `\"cycle\"` if a negative cycle is reachable.", "Напишите `bellman(n, edges, src)` для вершин 0..n-1 и рёбер `(u, v, w)`. Верните список расстояний (`None` для недостижимых) или строку `\"cycle\"`, если достижим отрицательный цикл.", "დაწერეთ `bellman(n, edges, src)` წვეროებისთვის 0..n-1 და წიბოებისთვის `(u, v, w)`. დააბრუნეთ მანძილების სია (`None` მიუწვდომლისთვის) ან სტრიქონი `\"cycle\"`, თუ უარყოფითი ციკლი მიღწევადია."),
        {
          fn: "bellman",
          starter: "def bellman(n, edges, src):\n    pass",
          tests: [["4, [(0, 1, 4), (0, 2, 5), (1, 2, -3), (2, 3, 2)], 0", "[0, 4, 1, 3]"], ["3, [(0, 1, 1), (1, 2, -2), (2, 1, 1)], 0", "'cycle'"], ["3, [(0, 1, 2)], 0", "[0, 2, None]"]],
          solution: "def bellman(n, edges, src):\n    INF = float('inf')\n    dist = [INF] * n\n    dist[src] = 0\n    for _ in range(n - 1):\n        for u, v, w in edges:\n            if dist[u] + w < dist[v]:\n                dist[v] = dist[u] + w\n    for u, v, w in edges:\n        if dist[u] + w < dist[v]:\n            return 'cycle'\n    return [d if d != INF else None for d in dist]",
        },
        [tr("Repeat n − 1 rounds of relaxing every edge.", "Повторите n − 1 раундов ослабления всех рёбер.", "გაიმეორეთ ყველა წიბოს შესუსტების n − 1 რაუნდი."), tr("One extra round that still improves means a negative cycle.", "Если лишний раунд всё ещё улучшает — есть отрицательный цикл.", "თუ ზედმეტი რაუნდი ისევ აუმჯობესებს — უარყოფითი ციკლია.")],
        tr("O(V·E) is slower than Dijkstra, but correct with negative edges and able to report negative cycles.", "O(V·E) медленнее Дейкстры, но корректно с отрицательными рёбрами и сообщает об отрицательных циклах.", "O(V·E) დეიქსტრაზე ნელია, მაგრამ უარყოფითი წიბოებით სწორია და უარყოფით ციკლებზე გვატყობინებს."),
      ),
      mcq(
        "bellman-ford-2",
        "intermediate",
        tr("Why exactly V − 1 rounds?", "Почему ровно V − 1 раундов?", "რატომ ზუსტად V − 1 რაუნდი?"),
        [[tr("A simple path visits each node at most once, so it has at most V − 1 edges", "Простой путь посещает каждую вершину не более раза, поэтому в нём не больше V − 1 рёбер", "მარტივი გზა ყოველ წვეროს მაქსიმუმ ერთხელ ნახულობს, ამიტომ მასში მაქსიმუმ V − 1 წიბოა"), true], [tr("It is a heuristic that usually works", "Это эвристика, которая обычно работает", "ეს ევრისტიკაა, რომელიც ჩვეულებრივ მუშაობს")], [tr("Because the heap has V − 1 entries", "Потому что в куче V − 1 записей", "რადგან გროვაში V − 1 ჩანაწერია"), false, tr("Bellman–Ford uses no heap.", "Беллман — Форд не использует кучу.", "ბელმან–ფორდი გროვას არ იყენებს.")], [tr("To match Dijkstra's complexity", "Чтобы совпасть со сложностью Дейкстры", "დეიქსტრას სირთულესთან დასამთხვევად")]],
        [tr("After round k, all shortest paths with at most k edges are correct.", "После раунда k верны все кратчайшие пути из не более чем k рёбер.", "k-ე რაუნდის შემდეგ ყველა უმოკლესი გზა მაქსიმუმ k წიბოთი სწორია.")],
        tr("Round k fixes paths of k edges; the longest simple path has V − 1 edges.", "Раунд k исправляет пути из k рёбер; самый длинный простой путь — V − 1 ребро.", "k-ე რაუნდი k წიბოიან გზებს ასწორებს; უგრძესი მარტივი გზა V − 1 წიბოა."),
      ),
    ],
  },
  {
    id: "floyd-warshall",
    area: "algorithms",
    group: "graphs",
    title: tr("Floyd–Warshall", "Флойд — Уоршелл", "ფლოიდ–უორშელი"),
    summary: tr("All-pairs shortest paths with a triple loop: allow one more intermediate node each round.", "Кратчайшие пути между всеми парами тройным циклом: каждый раунд разрешает ещё одну промежуточную вершину.", "უმოკლესი გზები ყველა წყვილს შორის სამმაგი ციკლით: ყოველი რაუნდი კიდევ ერთ შუალედურ წვეროს უშვებს."),
    prereqs: ["dijkstra"],
    minutes: 12,
    body: [
      P(
        "Floyd–Warshall fills a V × V distance table. In round k it asks, for every pair (i, j): is going through node k shorter than the best path so far? After all V rounds the table holds every shortest distance. Three nested loops — O(V³) — fine for a few hundred nodes, such as distances between all hospitals in a region.",
        "Флойд — Уоршелл заполняет таблицу расстояний V × V. В раунде k для каждой пары (i, j) он спрашивает: короче ли путь через вершину k, чем лучший найденный? После V раундов таблица содержит все кратчайшие расстояния. Три вложенных цикла — O(V³) — подходит для нескольких сотен вершин, например расстояний между всеми больницами региона.",
        "ფლოიდ–უორშელი V × V მანძილების ცხრილს ავსებს. k-ე რაუნდში ყოველი წყვილისთვის (i, j) კითხულობს: k წვეროზე გავლა უფრო მოკლეა, ვიდრე აქამდე ნაპოვნი საუკეთესო? V რაუნდის შემდეგ ცხრილი ყველა უმოკლეს მანძილს შეიცავს. სამი ჩადგმული ციკლი — O(V³) — გამოდგება რამდენიმე ასეული წვეროსთვის, მაგ. რეგიონის ყველა საავადმყოფოს შორის მანძილებისთვის.",
      ),
      VIZ("graph:floyd"),
      CODE(`
for k in range(n):
    for i in range(n):
        for j in range(n):
            if d[i][k] + d[k][j] < d[i][j]:
                d[i][j] = d[i][k] + d[k][j]
`),
      CX([ALL, "O(V³)", "O(V²)"]),
    ],
    exercises: [
      write(
        "floyd-warshall-1",
        "advanced",
        tr("Write `all_pairs(d)` that takes a square matrix (`1e9` means no edge, 0 on the diagonal) and returns the matrix of shortest distances.", "Напишите `all_pairs(d)`, принимающую квадратную матрицу (`1e9` — нет ребра, 0 на диагонали) и возвращающую матрицу кратчайших расстояний.", "დაწერეთ `all_pairs(d)`, რომელიც კვადრატულ მატრიცას იღებს (`1e9` — წიბო არ არის, დიაგონალზე 0) და უმოკლესი მანძილების მატრიცას აბრუნებს."),
        {
          fn: "all_pairs",
          starter: "def all_pairs(d):\n    pass",
          tests: [["[[0, 3, 1e9], [1e9, 0, 1], [2, 1e9, 0]]", "[[0, 3, 4], [3, 0, 1], [2, 5, 0]]"], ["[[0]]", "[[0]]"]],
          solution: "def all_pairs(d):\n    n = len(d)\n    d = [row[:] for row in d]\n    for k in range(n):\n        for i in range(n):\n            for j in range(n):\n                if d[i][k] + d[k][j] < d[i][j]:\n                    d[i][j] = d[i][k] + d[k][j]\n    return d",
        },
        [tr("`k` must be the outermost loop.", "`k` должен быть самым внешним циклом.", "`k` ყველაზე გარე ციკლი უნდა იყოს."), tr("Copy the matrix first so the input is not modified.", "Сначала скопируйте матрицу, чтобы не менять вход.", "ჯერ მატრიცა დააკოპირეთ, რომ შესავალი არ შეიცვალოს.")],
        tr("With k outermost, round k only uses paths whose intermediate nodes are among 0..k — the invariant that makes the algorithm correct.", "Когда k внешний, раунд k использует лишь пути с промежуточными вершинами из 0..k — этот инвариант и делает алгоритм верным.", "როცა k გარეა, k-ე რაუნდი მხოლოდ იმ გზებს იყენებს, რომელთა შუალედური წვეროები 0..k-დანაა — ეს ინვარიანტი ხდის ალგორითმს სწორს."),
      ),
      mcq(
        "floyd-warshall-2",
        "intermediate",
        tr("You need distances between all pairs of 5,000 nodes in a sparse road graph with non-negative weights. Better option?", "Нужны расстояния между всеми парами 5000 вершин в разреженном графе дорог с неотрицательными весами. Что лучше?", "საჭიროა მანძილები 5000 წვეროს ყველა წყვილს შორის იშვიათ საგზაო გრაფში არაუარყოფითი წონებით. რა ჯობია?"),
        [[tr("Floyd–Warshall", "Флойд — Уоршелл", "ფლოიდ–უორშელი"), false, tr("5000³ ≈ 1.25·10¹¹ steps.", "5000³ ≈ 1,25·10¹¹ шагов.", "5000³ ≈ 1.25·10¹¹ ნაბიჯი.")], [tr("Dijkstra from every node", "Дейкстра из каждой вершины", "დეიქსტრა ყოველი წვეროდან"), true], [tr("BFS from every node", "BFS из каждой вершины", "BFS ყოველი წვეროდან")], [tr("Bellman–Ford from every node", "Беллман — Форд из каждой вершины", "ბელმან–ფორდი ყოველი წვეროდან")]],
        [tr("Compare V³ with V · (V + E) log V for a sparse graph.", "Сравните V³ и V · (V + E) log V для разреженного графа.", "შეადარეთ V³ და V · (V + E) log V იშვიათი გრაფისთვის.")],
        tr("On sparse graphs V runs of Dijkstra cost about V² log V, far less than V³. Floyd–Warshall shines on small or dense graphs.", "На разреженных графах V запусков Дейкстры стоят около V² log V — гораздо меньше V³. Флойд — Уоршелл хорош на малых или плотных графах.", "იშვიათ გრაფებზე დეიქსტრას V გაშვება დაახლოებით V² log V ღირს — V³-ზე ბევრად ნაკლები. ფლოიდ–უორშელი პატარა ან მკვრივ გრაფებზეა კარგი."),
      ),
    ],
  },
  {
    id: "kruskal",
    area: "algorithms",
    group: "graphs",
    title: tr("Kruskal's algorithm", "Алгоритм Краскала", "კრასკალის ალგორითმი"),
    summary: tr("Minimum spanning tree: add the cheapest edge that does not form a cycle.", "Минимальное остовное дерево: добавлять самое дешёвое ребро, не образующее цикл.", "მინიმალური დამფარავი ხე: უიაფესი წიბოს დამატება, რომელიც ციკლს არ ქმნის."),
    prereqs: ["graphs", "union-find", "merge-sort"],
    minutes: 12,
    body: [
      P(
        "A **minimum spanning tree** (MST) connects all nodes with the smallest total edge weight — the cheapest way to lay cable between villages. Kruskal sorts edges by weight and adds each one unless its endpoints are already connected, which union–find checks in nearly O(1).",
        "**Минимальное остовное дерево** (MST) связывает все вершины с наименьшим суммарным весом рёбер — самый дешёвый способ проложить кабель между сёлами. Краскал сортирует рёбра по весу и добавляет каждое, если его концы ещё не связаны; это почти за O(1) проверяет система непересекающихся множеств.",
        "**მინიმალური დამფარავი ხე** (MST) ყველა წვეროს წიბოების უმცირესი ჯამური წონით აკავშირებს — სოფლებს შორის კაბელის გაყვანის ყველაზე იაფი გზა. კრასკალი წიბოებს წონით ალაგებს და თითოეულს ამატებს, თუ მისი ბოლოები ჯერ არ არის დაკავშირებული; ამას თითქმის O(1)-ში ამოწმებს გაერთიანება–ძებნა.",
      ),
      VIZ("graph:kruskal"),
      CX([ALL, "O(E log E)", "O(V)"]),
    ],
    exercises: [
      write(
        "kruskal-1",
        "advanced",
        tr("Write `mst_cost(n, edges)` for nodes 0..n-1 and edges `(w, u, v)`; return the total MST weight (assume the graph is connected).", "Напишите `mst_cost(n, edges)` для вершин 0..n-1 и рёбер `(w, u, v)`; верните общий вес MST (граф связный).", "დაწერეთ `mst_cost(n, edges)` წვეროებისთვის 0..n-1 და წიბოებისთვის `(w, u, v)`; დააბრუნეთ MST-ის ჯამური წონა (გრაფი ბმულია)."),
        {
          fn: "mst_cost",
          starter: "def mst_cost(n, edges):\n    pass",
          tests: [["4, [(1, 0, 1), (4, 0, 2), (3, 1, 2), (2, 1, 3), (5, 2, 3)]", "6"], ["1, []", "0"], ["3, [(5, 0, 1), (5, 1, 2), (1, 0, 2)]", "6"]],
          solution: "def mst_cost(n, edges):\n    parent = list(range(n))\n\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]\n            x = parent[x]\n        return x\n\n    total = 0\n    for w, u, v in sorted(edges):\n        ru, rv = find(u), find(v)\n        if ru != rv:\n            parent[ru] = rv\n            total += w\n    return total",
        },
        [tr("Sort the edges; tuples sort by weight first.", "Отсортируйте рёбра; кортежи сортируются сначала по весу.", "დაალაგეთ წიბოები; კორტეჟები ჯერ წონით ლაგდება."), tr("Use union–find to skip edges inside one component.", "Используйте union–find, чтобы пропускать рёбра внутри одной компоненты.", "გამოიყენეთ union–find, რომ ერთი კომპონენტის შიგნით წიბოები გამოტოვოთ.")],
        tr("The greedy choice is safe: the cheapest edge crossing any cut belongs to some MST.", "Жадный выбор безопасен: самое дешёвое ребро через любой разрез входит в какое-то MST.", "ხარბი არჩევანი უსაფრთხოა: ნებისმიერ ჭრილზე გამავალი უიაფესი წიბო რომელიმე MST-ს ეკუთვნის."),
      ),
      mcq(
        "kruskal-2",
        "beginner",
        tr("How many edges does a spanning tree of 10 connected nodes have?", "Сколько рёбер в остовном дереве 10 связных вершин?", "რამდენი წიბოა 10 ბმული წვეროს დამფარავ ხეში?"),
        [["10", false, tr("10 edges on 10 nodes would contain a cycle.", "10 рёбер на 10 вершинах содержат цикл.", "10 წიბო 10 წვეროზე ციკლს შეიცავს.")], ["9", true], ["45"], [tr("It depends on the weights", "Зависит от весов", "წონებზეა დამოკიდებული")]],
        [tr("A tree on V nodes always has the same number of edges.", "Дерево на V вершинах всегда имеет одинаковое число рёбер.", "V წვეროზე ხეს ყოველთვის ერთნაირი რაოდენობის წიბო აქვს.")],
        tr("Every tree on V nodes has V − 1 edges, so Kruskal can stop after accepting V − 1 edges.", "У любого дерева на V вершинах V − 1 ребро, поэтому Краскал может остановиться после V − 1 принятых рёбер.", "V წვეროზე ნებისმიერ ხეს V − 1 წიბო აქვს, ამიტომ კრასკალს V − 1 მიღებული წიბოს შემდეგ შეუძლია გაჩერება."),
      ),
    ],
  },
  {
    id: "prim",
    area: "algorithms",
    group: "graphs",
    title: tr("Prim's algorithm", "Алгоритм Прима", "პრიმის ალგორითმი"),
    summary: tr("Grow one tree from a start node, always adding the cheapest edge leaving it.", "Выращивать одно дерево из стартовой вершины, всегда добавляя самое дешёвое выходящее ребро.", "ერთი ხის გაზრდა საწყისი წვეროდან, ყოველთვის უიაფესი გამავალი წიბოს დამატებით."),
    prereqs: ["kruskal", "priority-queues"],
    minutes: 10,
    body: [
      P(
        "Prim builds the MST like Dijkstra builds distances: keep a priority queue of edges leaving the current tree and add the cheapest edge that reaches a new node. Kruskal suits sparse edge lists; Prim with a heap suits graphs stored as adjacency lists, and dense graphs with a matrix.",
        "Прим строит MST так же, как Дейкстра — расстояния: держит очередь с приоритетом из рёбер, выходящих из текущего дерева, и добавляет самое дешёвое ребро к новой вершине. Краскал удобен для разреженных списков рёбер; Прим с кучей — для графов в виде списков смежности, а для плотных — с матрицей.",
        "პრიმი MST-ს ისე აგებს, როგორც დეიქსტრა — მანძილებს: მიმდინარე ხიდან გამავალი წიბოების პრიორიტეტულ რიგს ინახავს და ახალ წვერომდე უიაფეს წიბოს ამატებს. კრასკალი იშვიათი წიბოების სიებისთვისაა მოსახერხებელი; პრიმი გროვით — მოსაზღვრეობის სიებით შენახული გრაფებისთვის, მკვრივისთვის კი — მატრიცით.",
      ),
      VIZ("graph:prim"),
      CX([tr("With a binary heap", "С двоичной кучей", "ორობითი გროვით"), "O(E log V)", "O(V)"]),
    ],
    exercises: [
      write(
        "prim-1",
        "advanced",
        tr("Write `prim_cost(graph)` for a connected undirected graph `{node: [(neighbour, weight), …]}` and return the MST weight.", "Напишите `prim_cost(graph)` для связного неориентированного графа `{node: [(neighbour, weight), …]}` и верните вес MST.", "დაწერეთ `prim_cost(graph)` ბმული არამიმართული გრაფისთვის `{node: [(neighbour, weight), …]}` და დააბრუნეთ MST-ის წონა."),
        {
          fn: "prim_cost",
          starter: "import heapq\n\n\ndef prim_cost(graph):\n    pass",
          tests: [["{'A': [('B', 2), ('C', 3)], 'B': [('A', 2), ('C', 1)], 'C': [('A', 3), ('B', 1)]}", "3"], ["{'A': []}", "0"]],
          solution: "import heapq\n\n\ndef prim_cost(graph):\n    start = next(iter(graph))\n    seen = {start}\n    pq = [(w, v) for v, w in graph[start]]\n    heapq.heapify(pq)\n    total = 0\n    while pq and len(seen) < len(graph):\n        w, v = heapq.heappop(pq)\n        if v in seen:\n            continue\n        seen.add(v)\n        total += w\n        for nxt, w2 in graph[v]:\n            if nxt not in seen:\n                heapq.heappush(pq, (w2, nxt))\n    return total",
        },
        [tr("Start from any node; push its edges as `(weight, neighbour)`.", "Начните с любой вершины; положите её рёбра как `(weight, neighbour)`.", "დაიწყეთ ნებისმიერი წვეროდან; ჩადეთ მისი წიბოები `(weight, neighbour)`-ად."), tr("Popping an edge to a node already in the tree is skipped.", "Ребро к вершине, уже входящей в дерево, пропускается.", "წიბო ხეში უკვე მყოფ წვერომდე გამოიტოვება.")],
        tr("Each node joins once, through the cheapest edge reaching it at that moment.", "Каждая вершина присоединяется один раз — через самое дешёвое ребро, доходящее до неё в этот момент.", "ყოველი წვერო ერთხელ უერთდება — იმ მომენტში მასთან მისული უიაფესი წიბოთი."),
      ),
      mcq(
        "prim-2",
        "intermediate",
        tr("What is the key difference between Prim and Kruskal?", "В чём ключевое отличие Прима от Краскала?", "რა არის პრიმისა და კრასკალის მთავარი განსხვავება?"),
        [[tr("Prim grows one connected tree; Kruskal merges a forest of pieces", "Прим растит одно связное дерево; Краскал сливает лес кусочков", "პრიმი ერთ ბმულ ხეს ზრდის; კრასკალი ნაწილების ტყეს აერთიანებს"), true], [tr("Only Prim gives a minimum tree", "Минимальное дерево даёт только Прим", "მინიმალურ ხეს მხოლოდ პრიმი იძლევა"), false, tr("Both always return an MST.", "Оба всегда возвращают MST.", "ორივე ყოველთვის MST-ს აბრუნებს.")], [tr("Kruskal handles negative weights, Prim does not", "Краскал работает с отрицательными весами, Прим — нет", "კრასკალი უარყოფით წონებს ამუშავებს, პრიმი — არა")], [tr("Prim needs a sorted edge list", "Приму нужен отсортированный список рёбер", "პრიმს დალაგებული წიბოების სია სჭირდება")]],
        [tr("Watch both visualizations: where do new edges appear?", "Посмотрите обе визуализации: где появляются новые рёбра?", "უყურეთ ორივე ვიზუალიზაციას: სად ჩნდება ახალი წიბოები?")],
        tr("Both are greedy and correct (negative weights are fine for MSTs); they differ in which cheapest edge they consider.", "Оба жадные и верные (отрицательные веса для MST не проблема); они различаются тем, какое самое дешёвое ребро рассматривают.", "ორივე ხარბი და სწორია (უარყოფითი წონები MST-სთვის პრობლემა არ არის); განსხვავდება, რომელ უიაფეს წიბოს განიხილავს."),
      ),
    ],
  },
  {
    id: "topological-sort",
    area: "algorithms",
    group: "graphs",
    title: tr("Topological sort", "Топологическая сортировка", "ტოპოლოგიური დალაგება"),
    summary: tr("Order tasks so every dependency comes first: build systems, course prerequisites.", "Упорядочить задачи так, чтобы каждая зависимость шла раньше: системы сборки, пререквизиты курсов.", "ამოცანების ისე დალაგება, რომ ყოველი დამოკიდებულება წინ იყოს: აწყობის სისტემები, კურსების წინაპირობები."),
    prereqs: ["dfs", "queues"],
    minutes: 12,
    body: [
      P(
        "In a **directed acyclic graph** (DAG) an edge u → v means \"u before v\". A topological order lists every node after all of its prerequisites. **Kahn's algorithm** repeatedly takes a node with no remaining incoming edges; if nodes are left over, there is a cycle and no valid order exists. This site's knowledge map uses the same idea.",
        "В **ориентированном ациклическом графе** (DAG) ребро u → v означает «u раньше v». Топологический порядок перечисляет каждую вершину после всех её пререквизитов. **Алгоритм Кана** многократно берёт вершину без оставшихся входящих рёбер; если вершины остались, есть цикл и правильного порядка нет. Карта знаний на этом сайте использует ту же идею.",
        "**მიმართულ აციკლურ გრაფში** (DAG) წიბო u → v ნიშნავს „u v-მდე“. ტოპოლოგიური წესრიგი ყოველ წვეროს მისი ყველა წინაპირობის შემდეგ ჩამოთვლის. **კანის ალგორითმი** განმეორებით იღებს წვეროს დარჩენილი შემავალი წიბოების გარეშე; თუ წვეროები დარჩა, ციკლია და სწორი წესრიგი არ არსებობს. ამ საიტის ცოდნის რუკა იმავე იდეას იყენებს.",
      ),
      VIZ("graph:topo"),
      CX([ALL, "O(V + E)", "O(V)"]),
    ],
    exercises: [
      write(
        "topological-sort-1",
        "advanced",
        tr("Write `course_order(prereqs)` where `prereqs` maps each course to the list of courses needed first. Return a valid order (alphabetical among available choices), or `None` if there is a cycle.", "Напишите `course_order(prereqs)`, где `prereqs` сопоставляет курсу список нужных до него курсов. Верните правильный порядок (по алфавиту среди доступных) или `None` при цикле.", "დაწერეთ `course_order(prereqs)`, სადაც `prereqs` ყოველ კურსს მანამდე საჭირო კურსების სიას უთანადებს. დააბრუნეთ სწორი წესრიგი (ანბანურად ხელმისაწვდომებს შორის) ან `None` ციკლის შემთხვევაში."),
        {
          fn: "course_order",
          starter: "import heapq\n\n\ndef course_order(prereqs):\n    pass",
          tests: [["{'algo': ['ds'], 'ds': ['python'], 'python': [], 'web': ['python']}", "['python', 'ds', 'algo', 'web']"], ["{'a': ['b'], 'b': ['a']}", "None"], ["{}", "[]"]],
          solution: "import heapq\n\n\ndef course_order(prereqs):\n    nodes = set(prereqs)\n    for reqs in prereqs.values():\n        nodes.update(reqs)\n    indeg = {n: 0 for n in nodes}\n    unlocks = {n: [] for n in nodes}\n    for course, reqs in prereqs.items():\n        for r in reqs:\n            indeg[course] += 1\n            unlocks[r].append(course)\n    ready = [n for n in nodes if indeg[n] == 0]\n    heapq.heapify(ready)\n    order = []\n    while ready:\n        n = heapq.heappop(ready)\n        order.append(n)\n        for m in unlocks[n]:\n            indeg[m] -= 1\n            if indeg[m] == 0:\n                heapq.heappush(ready, m)\n    return order if len(order) == len(nodes) else None",
        },
        [tr("Count incoming edges (unmet prerequisites) for every course.", "Посчитайте входящие рёбра (невыполненные пререквизиты) каждого курса.", "დაითვალეთ ყოველი კურსის შემავალი წიბოები (შეუსრულებელი წინაპირობები)."), tr("A min-heap of ready courses gives the alphabetical tie-break.", "Мин-куча готовых курсов даёт выбор по алфавиту.", "მზა კურსების მინ-გროვა ანბანურ არჩევანს იძლევა.")],
        tr("Kahn's algorithm: if some courses never reach in-degree 0, they lie on a cycle and the order is impossible.", "Алгоритм Кана: если у некоторых курсов входящая степень так и не стала 0, они лежат на цикле, и порядок невозможен.", "კანის ალგორითმი: თუ ზოგი კურსის შემავალი ხარისხი 0 არ გახდა, ისინი ციკლზეა და წესრიგი შეუძლებელია."),
      ),
      mcq(
        "topological-sort-2",
        "beginner",
        tr("Which graph has no topological order?", "У какого графа нет топологического порядка?", "რომელ გრაფს არ აქვს ტოპოლოგიური წესრიგი?"),
        [[tr("A tree with edges pointing from parent to child", "Дерево с рёбрами от родителя к ребёнку", "ხე მშობლიდან შვილისკენ მიმართული წიბოებით")], [tr("A → B, B → C, C → A", "A → B, B → C, C → A", "A → B, B → C, C → A"), true], [tr("Nodes with no edges at all", "Вершины вообще без рёбер", "წვეროები საერთოდ წიბოების გარეშე")], [tr("A → C, B → C", "A → C, B → C", "A → C, B → C")]],
        [tr("Can every node come after its prerequisites?", "Может ли каждая вершина идти после своих пререквизитов?", "შეიძლება ყოველი წვერო თავისი წინაპირობების შემდეგ იყოს?")],
        tr("In a cycle each node must come before itself. Topological orders exist exactly for DAGs.", "В цикле каждая вершина должна идти раньше себя самой. Топологический порядок существует ровно для DAG.", "ციკლში ყოველი წვერო თავის თავზე ადრე უნდა იყოს. ტოპოლოგიური წესრიგი ზუსტად DAG-ებისთვის არსებობს."),
      ),
    ],
  },
  {
    id: "cycle-detection",
    area: "algorithms",
    group: "graphs",
    title: tr("Cycle detection", "Поиск циклов", "ციკლების აღმოჩენა"),
    summary: tr("Find loops in a graph with DFS colours (directed) or union–find (undirected).", "Находить циклы в графе с помощью цветов DFS (ориентированный) или union–find (неориентированный).", "ციკლების პოვნა გრაფში DFS ფერებით (მიმართული) ან union–find-ით (არამიმართული)."),
    prereqs: ["dfs"],
    minutes: 10,
    body: [
      P(
        "In a directed graph, DFS colours nodes **white** (unvisited), **grey** (on the current path) and **black** (finished). Meeting a grey node means you walked back into your own path: a cycle. Deadlock detection, spreadsheet formula loops and circular imports are all cycle detection.",
        "В ориентированном графе DFS красит вершины в **белый** (не посещена), **серый** (на текущем пути) и **чёрный** (завершена). Встреча с серой вершиной означает, что вы вернулись на собственный путь: цикл. Обнаружение взаимоблокировок, зацикленных формул в таблицах и циклических импортов — всё это поиск циклов.",
        "მიმართულ გრაფში DFS წვეროებს **თეთრად** (მოუნახულებელი), **ნაცრისფრად** (მიმდინარე გზაზე) და **შავად** (დასრულებული) ღებავს. ნაცრისფერ წვეროსთან შეხვედრა ნიშნავს, რომ საკუთარ გზას დაუბრუნდით: ციკლი. ურთიერთბლოკირების, ცხრილებში ჩაკეტილი ფორმულების და ციკლური იმპორტების აღმოჩენა — ყველა ციკლების ძებნაა.",
      ),
      VIZ("graph:cycle"),
      CX([ALL, "O(V + E)", "O(V)"]),
    ],
    exercises: [
      write(
        "cycle-detection-1",
        "advanced",
        tr("Write `has_cycle(graph)` for a directed graph given as an adjacency dict.", "Напишите `has_cycle(graph)` для ориентированного графа в виде словаря смежности.", "დაწერეთ `has_cycle(graph)` მოსაზღვრეობის ლექსიკონით მოცემული მიმართული გრაფისთვის."),
        {
          fn: "has_cycle",
          starter: "def has_cycle(graph):\n    pass",
          tests: [["{'a': ['b'], 'b': ['c'], 'c': ['a']}", "True"], ["{'a': ['b', 'c'], 'b': ['c'], 'c': []}", "False"], ["{'a': ['a']}", "True"], ["{}", "False"]],
          solution: "def has_cycle(graph):\n    WHITE, GREY, BLACK = 0, 1, 2\n    color = {}\n\n    def visit(u):\n        color[u] = GREY\n        for v in graph.get(u, []):\n            c = color.get(v, WHITE)\n            if c == GREY:\n                return True\n            if c == WHITE and visit(v):\n                return True\n        color[u] = BLACK\n        return False\n\n    return any(color.get(u, WHITE) == WHITE and visit(u) for u in list(graph))",
        },
        [tr("Grey = on the current DFS path. An edge to a grey node is a back edge.", "Серый = на текущем пути DFS. Ребро в серую вершину — обратное ребро.", "ნაცრისფერი = მიმდინარე DFS გზაზე. ნაცრისფერ წვერომდე წიბო უკუწიბოა."), tr("A black node was fully explored without finding a cycle — reaching it again is fine.", "Чёрная вершина полностью исследована без цикла — повторный заход в неё нормален.", "შავი წვერო სრულად შესწავლილია ციკლის გარეშე — მასთან ხელახლა მისვლა ნორმალურია.")],
        tr("Two colours are not enough in directed graphs: `a→c, b→c` reaches c twice without a cycle. Grey vs black tells the cases apart.", "В ориентированных графах двух цветов мало: `a→c, b→c` дважды доходит до c без цикла. Серый и чёрный различают эти случаи.", "მიმართულ გრაფებში ორი ფერი არ კმარა: `a→c, b→c` c-მდე ორჯერ მიდის ციკლის გარეშე. ნაცრისფერი და შავი ამ შემთხვევებს განასხვავებს."),
      ),
      predict(
        "cycle-detection-2",
        "intermediate",
        tr("Undirected graph, union–find over edges in order. At which edge is a cycle detected?", "Неориентированный граф, union–find по рёбрам по порядку. На каком ребре обнаружится цикл?", "არამიმართული გრაფი, union–find წიბოებზე რიგით. რომელ წიბოზე აღმოჩნდება ციკლი?"),
        "edges = [(1, 2), (3, 4), (2, 3), (4, 1), (4, 5)]",
        [["(2, 3)"], ["(4, 1)", true], ["(4, 5)"], [tr("None", "Ни на каком", "არცერთზე"), false, tr("1-2-3-4-1 closes a loop.", "1-2-3-4-1 замыкает петлю.", "1-2-3-4-1 მარყუჟს კრავს.")]],
        [tr("An edge whose endpoints are already in the same group closes a cycle.", "Ребро, концы которого уже в одной группе, замыкает цикл.", "წიბო, რომლის ბოლოები უკვე ერთ ჯგუფშია, ციკლს კრავს.")],
        tr("After (1,2), (3,4), (2,3) all of 1–4 are one group, so (4,1) joins two nodes already connected.", "После (1,2), (3,4), (2,3) вершины 1–4 — одна группа, и (4,1) соединяет уже связанные вершины.", "(1,2), (3,4), (2,3)-ის შემდეგ 1–4 ერთი ჯგუფია, ამიტომ (4,1) უკვე დაკავშირებულ წვეროებს აერთებს."),
      ),
    ],
  },
];


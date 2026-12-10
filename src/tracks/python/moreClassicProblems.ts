import type { Problem } from "./types";

/** Problems for the second shelf of famous algorithms. Generated from checked reference solutions. */
export const MORE_CLASSIC_PROBLEMS: Problem[] = [
  {
    id: "dijkstra-distances",
    topic: "graphs",
    difficulty: 3,
    title: {
      en: "Shortest distances (Dijkstra)",
      ru: "Кратчайшие расстояния (Дейкстра)",
      ka: "უმოკლესი მანძილები (დეიკსტრა)",
    },
    statement: {
      en: "There are `n` vertices `0 … n-1` and one-way roads `(u, v, w)` of length `w >= 0`. Return a list with the shortest distance from `src` to every vertex, or `None` for vertices you cannot reach.\n\nUse Dijkstra's algorithm with a priority queue from `heapq`.",
      ru: "Есть `n` вершин `0 … n-1` и односторонние дороги `(u, v, w)` длины `w >= 0`. Верните список кратчайших расстояний от `src` до каждой вершины или `None` для недостижимых.\n\nИспользуйте алгоритм Дейкстры с очередью с приоритетом из `heapq`.",
      ka: "არის `n` წვერო `0 … n-1` და ცალმხრივი გზები `(u, v, w)`, სიგრძით `w >= 0`. დააბრუნეთ `src`-დან ყოველ წვერომდე უმოკლესი მანძილების სია ან `None` მიუღწეველი წვეროებისთვის.\n\nგამოიყენეთ დეიკსტრას ალგორითმი `heapq`-ის პრიორიტეტების რიგით.",
    },
    fn: "shortest_distances",
    signature: "shortest_distances(n: int, edges: list[tuple[int, int, int]], src: int) -> list[int | None]",
    starter:
      "import heapq\n\ndef shortest_distances(n, edges, src):\n    graph = [[] for _ in range(n)]\n    for u, v, w in edges:\n        graph[u].append((v, w))\n    dist = [None] * n\n    return dist\n",
    examples: [0, 1],
    tests: [
      {
        args: "4, [(0, 1, 4), (0, 2, 1), (2, 1, 2), (1, 3, 1)], 0",
        expected: "[0, 3, 1, 4]",
      },
      {
        args: "3, [(0, 1, 5)], 0",
        expected: "[0, 5, None]",
      },
      {
        args: "1, [], 0",
        expected: "[0]",
      },
      {
        args: "4, [(0, 1, 4), (0, 2, 1), (2, 1, 2), (1, 3, 1)], 2",
        expected: "[None, 2, 0, 3]",
      },
      {
        args: "3, [(0, 1, 7), (0, 1, 2), (1, 2, 0)], 0",
        expected: "[0, 2, 2]",
      },
      {
        args: "6, [(0, 1, 7), (0, 2, 9), (0, 5, 14), (1, 2, 10), (1, 3, 15), (2, 3, 11), (2, 5, 2), (3, 4, 6), (5, 4, 9)], 0",
        expected: "[0, 7, 9, 20, 20, 11]",
      },
    ],
    hints: [
      {
        en: "Set `dist[src] = 0` and push `(0, src)` on a heap. Pop the smallest pair; if `d` is larger than `dist[u]`, it is an old entry, skip it.",
        ru: "Поставьте `dist[src] = 0` и положите `(0, src)` в кучу. Доставайте наименьшую пару; если `d` больше `dist[u]`, это устаревшая запись — пропустите её.",
        ka: "დააყენეთ `dist[src] = 0` და გროვაში ჩადეთ `(0, src)`. ამოიღეთ უმცირესი წყვილი; თუ `d` მეტია `dist[u]`-ზე, ეს მოძველებული ჩანაწერია — გამოტოვეთ.",
      },
      {
        en: "For each road `(v, w)` from `u`: if `dist[v]` is `None` or `d + w < dist[v]`, store the new distance and push `(d + w, v)`.",
        ru: "Для каждой дороги `(v, w)` из `u`: если `dist[v]` равно `None` или `d + w < dist[v]`, запишите новое расстояние и положите `(d + w, v)`.",
        ka: "ყოველი გზისთვის `(v, w)` `u`-დან: თუ `dist[v]` არის `None` ან `d + w < dist[v]`, ჩაწერეთ ახალი მანძილი და ჩადეთ `(d + w, v)`.",
      },
    ],
    solution: {
      code: "import heapq\n\ndef shortest_distances(n, edges, src):\n    graph = [[] for _ in range(n)]\n    for u, v, w in edges:\n        graph[u].append((v, w))\n    dist = [None] * n\n    dist[src] = 0\n    heap = [(0, src)]\n    while heap:\n        d, u = heapq.heappop(heap)\n        if d > dist[u]:\n            continue\n        for v, w in graph[u]:\n            if dist[v] is None or d + w < dist[v]:\n                dist[v] = d + w\n                heapq.heappush(heap, (d + w, v))\n    return dist\n",
      explain: {
        en: "The heap always hands out the closest vertex not yet settled, and with non-negative roads nothing found later can beat it. Each road is pushed at most once per improvement, giving O(E log V).",
        ru: "Куча всегда выдаёт ближайшую ещё не завершённую вершину, и при неотрицательных дорогах ничто найденное позже её не улучшит. Каждая дорога попадает в кучу не чаще одного раза на улучшение — отсюда O(E log V).",
        ka: "გროვა ყოველთვის იძლევა უახლოეს ჯერ დაუსრულებელ წვეროს, და არაუარყოფითი გზებისას მოგვიანებით ნაპოვნი ვერაფერი აჯობებს მას. ყოველი გზა გროვაში თითო გაუმჯობესებაზე მაქსიმუმ ერთხელ ხვდება — აქედან O(E log V).",
      },
      bigO: "O(E log V)",
    },
    classic: "dijkstra",
  },
  {
    id: "quick-sort",
    topic: "sorting",
    difficulty: 2,
    title: {
      en: "Quicksort",
      ru: "Быстрая сортировка",
      ka: "სწრაფი დალაგება",
    },
    statement: {
      en: "Return a new list with the numbers of `a` in increasing order, using quicksort: pick a pivot, partition, recurse on both sides.\n\n`sorted` and `sort` are not allowed.",
      ru: "Верните новый список с числами из `a` по возрастанию, используя быструю сортировку: выберите опорный элемент, разбейте, рекурсивно отсортируйте обе стороны.\n\n`sorted` и `sort` использовать нельзя.",
      ka: "დააბრუნეთ ახალი სია `a`-ს რიცხვებით ზრდადობით, სწრაფი დალაგებით: აირჩიეთ საყრდენი, დაყავით, რეკურსიულად დაალაგეთ ორივე მხარე.\n\n`sorted` და `sort` აკრძალულია.",
    },
    fn: "quick_sort",
    signature: "quick_sort(a: list[int]) -> list[int]",
    starter: "def quick_sort(a):\n    a = list(a)\n    return a\n",
    examples: [0, 3],
    tests: [
      {
        args: "[29, 10, 14, 37, 13, 5]",
        expected: "[5, 10, 13, 14, 29, 37]",
      },
      {
        args: "[]",
        expected: "[]",
      },
      {
        args: "[1]",
        expected: "[1]",
      },
      {
        args: "[3, 3, 1, 3, 2, 1]",
        expected: "[1, 1, 2, 3, 3, 3]",
      },
      {
        args: "[-5, 8, 0, -2, 8]",
        expected: "[-5, -2, 0, 8, 8]",
      },
      {
        args: "[1, 2, 3, 4, 5, 6]",
        expected: "[1, 2, 3, 4, 5, 6]",
      },
      {
        args: "[9, 8, 7, 6, 5, 4, 3, 2, 1]",
        expected: "[1, 2, 3, 4, 5, 6, 7, 8, 9]",
      },
    ],
    forbid: ["sorted", "sort"],
    hints: [
      {
        en: "Lomuto partition of `a[lo..hi]`: `pivot = a[hi]`, `i = lo`; for each `j` before `hi`, if `a[j] < pivot` swap `a[i]` and `a[j]` and move `i` on.",
        ru: "Разбиение Ломуто для `a[lo..hi]`: `pivot = a[hi]`, `i = lo`; для каждого `j` до `hi`, если `a[j] < pivot`, поменяйте `a[i]` и `a[j]` и сдвиньте `i`.",
        ka: "ლომუტოს დაყოფა `a[lo..hi]`-სთვის: `pivot = a[hi]`, `i = lo`; ყოველი `j`-სთვის `hi`-მდე, თუ `a[j] < pivot`, გაცვალეთ `a[i]` და `a[j]` და `i` წინ წაწიეთ.",
      },
      {
        en: "Finally swap `a[i]` with `a[hi]`: the pivot is home. Recurse on `lo..i-1` and `i+1..hi`, stopping when `lo >= hi`.",
        ru: "В конце поменяйте `a[i]` с `a[hi]` — опорный на своём месте. Рекурсивно обработайте `lo..i-1` и `i+1..hi`, останавливаясь при `lo >= hi`.",
        ka: "ბოლოს გაცვალეთ `a[i]` და `a[hi]` — საყრდენი თავის ადგილასაა. რეკურსიულად დაამუშავეთ `lo..i-1` და `i+1..hi`, გაჩერდით, როცა `lo >= hi`.",
      },
    ],
    solution: {
      code: "def quick_sort(a):\n    a = list(a)\n\n    def qsort(lo, hi):\n        if lo >= hi:\n            return\n        pivot = a[hi]\n        i = lo\n        for j in range(lo, hi):\n            if a[j] < pivot:\n                a[i], a[j] = a[j], a[i]\n                i += 1\n        a[i], a[hi] = a[hi], a[i]\n        qsort(lo, i - 1)\n        qsort(i + 1, hi)\n\n    qsort(0, len(a) - 1)\n    return a\n",
      explain: {
        en: "After a partition the pivot sits exactly where it will be in the sorted list, with smaller items left and others right, so the two sides can be sorted independently. On average the splits are balanced enough for O(n log n).",
        ru: "После разбиения опорный стоит ровно там, где будет в отсортированном списке: меньшие слева, остальные справа, поэтому стороны сортируются независимо. В среднем разбиения достаточно ровные для O(n log n).",
        ka: "დაყოფის შემდეგ საყრდენი ზუსტად იქ დგას, სადაც დალაგებულ სიაში იქნება: პატარები მარცხნივ, დანარჩენი მარჯვნივ, ამიტომ მხარეები დამოუკიდებლად ლაგდება. საშუალოდ დაყოფები საკმაოდ თანაბარია O(n log n)-ისთვის.",
      },
      bigO: "O(n log n) on average",
    },
    classic: "quicksort",
  },
  {
    id: "merge-sort",
    topic: "sorting",
    difficulty: 2,
    title: {
      en: "Merge sort",
      ru: "Сортировка слиянием",
      ka: "შერწყმით დალაგება",
    },
    statement: {
      en: "Return a new list with the numbers of `a` in increasing order, using merge sort: split in half, sort each half recursively, merge.\n\n`sorted`, `sort` and `heapq` are not allowed.",
      ru: "Верните новый список с числами из `a` по возрастанию, используя сортировку слиянием: разделите пополам, рекурсивно отсортируйте половины, слейте.\n\n`sorted`, `sort` и `heapq` использовать нельзя.",
      ka: "დააბრუნეთ ახალი სია `a`-ს რიცხვებით ზრდადობით, შერწყმით დალაგებით: შუაზე გაყავით, ნახევრები რეკურსიულად დაალაგეთ, შეარწყით.\n\n`sorted`, `sort` და `heapq` აკრძალულია.",
    },
    fn: "merge_sort",
    signature: "merge_sort(a: list[int]) -> list[int]",
    starter:
      "def merge_sort(a):\n    if len(a) <= 1:\n        return list(a)\n    mid = len(a) // 2\n    return list(a)\n",
    examples: [0, 3],
    tests: [
      {
        args: "[38, 27, 43, 3, 9, 82, 10]",
        expected: "[3, 9, 10, 27, 38, 43, 82]",
      },
      {
        args: "[]",
        expected: "[]",
      },
      {
        args: "[5]",
        expected: "[5]",
      },
      {
        args: "[2, 1, 2, 1]",
        expected: "[1, 1, 2, 2]",
      },
      {
        args: "[-1, -10, 7, 0]",
        expected: "[-10, -1, 0, 7]",
      },
      {
        args: "[1, 2, 3]",
        expected: "[1, 2, 3]",
      },
    ],
    forbid: ["sorted", "sort", "heapq"],
    hints: [
      {
        en: "Sort `a[:mid]` and `a[mid:]` with recursive calls.",
        ru: "Отсортируйте `a[:mid]` и `a[mid:]` рекурсивными вызовами.",
        ka: "დაალაგეთ `a[:mid]` და `a[mid:]` რეკურსიული გამოძახებებით.",
      },
      {
        en: "Merge with two indexes `i` and `j`: append the smaller front item, then add whatever is left of either half.",
        ru: "Слейте с двумя индексами `i` и `j`: добавляйте меньший из первых элементов, затем допишите остаток любой половины.",
        ka: "შეარწყით ორი ინდექსით `i` და `j`: დაამატეთ პირველ ელემენტებს შორის პატარა, შემდეგ მიაწერეთ ნებისმიერი ნახევრის ნაშთი.",
      },
    ],
    solution: {
      code: "def merge_sort(a):\n    if len(a) <= 1:\n        return list(a)\n    mid = len(a) // 2\n    left, right = merge_sort(a[:mid]), merge_sort(a[mid:])\n    out, i, j = [], 0, 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            out.append(left[i])\n            i += 1\n        else:\n            out.append(right[j])\n            j += 1\n    return out + left[i:] + right[j:]\n",
      explain: {
        en: "There are log₂ n levels of halving and each level merges n items, so the cost is n log n on every input. Using `<=` when merging keeps equal items in their original order.",
        ru: "Уровней деления пополам log₂ n, на каждом сливается n элементов, поэтому стоимость n log n на любых данных. `<=` при слиянии сохраняет исходный порядок равных элементов.",
        ka: "შუაზე გაყოფის log₂ n დონეა, ყოველ დონეზე n ელემენტი ერწყმის, ამიტომ ფასი n log n-ია ნებისმიერ მონაცემზე. `<=` შერწყმისას ტოლი ელემენტების თავდაპირველ რიგს ინარჩუნებს.",
      },
      bigO: "O(n log n)",
    },
    classic: "merge-sort",
  },
  {
    id: "heap-sort",
    topic: "sorting",
    difficulty: 3,
    title: {
      en: "Heapsort",
      ru: "Пирамидальная сортировка",
      ka: "პირამიდული დალაგება",
    },
    statement: {
      en: "Return a new list with the numbers of `a` in increasing order, using heapsort: build a max-heap inside the list, then move the maximum to the end again and again.\n\n`sorted`, `sort` and `heapq` are not allowed.",
      ru: "Верните новый список с числами из `a` по возрастанию, используя пирамидальную сортировку: постройте кучу максимумов внутри списка, затем снова и снова переносите максимум в конец.\n\n`sorted`, `sort` и `heapq` использовать нельзя.",
      ka: "დააბრუნეთ ახალი სია `a`-ს რიცხვებით ზრდადობით, პირამიდული დალაგებით: სიის შიგნით მაქსიმუმების გროვა ააგეთ, შემდეგ ისევ და ისევ მაქსიმუმი ბოლოში გადაიტანეთ.\n\n`sorted`, `sort` და `heapq` აკრძალულია.",
    },
    fn: "heap_sort",
    signature: "heap_sort(a: list[int]) -> list[int]",
    starter:
      "def heap_sort(a):\n    a = list(a)\n    n = len(a)\n\n    def sift_down(i, size):\n        pass\n\n    return a\n",
    examples: [0, 3],
    tests: [
      {
        args: "[4, 10, 3, 5, 1]",
        expected: "[1, 3, 4, 5, 10]",
      },
      {
        args: "[]",
        expected: "[]",
      },
      {
        args: "[7]",
        expected: "[7]",
      },
      {
        args: "[5, 5, 2, 9, 2]",
        expected: "[2, 2, 5, 5, 9]",
      },
      {
        args: "[-3, 12, 0, -7, 8, 1]",
        expected: "[-7, -3, 0, 1, 8, 12]",
      },
      {
        args: "[6, 5, 4, 3, 2, 1]",
        expected: "[1, 2, 3, 4, 5, 6]",
      },
    ],
    forbid: ["sorted", "sort", "heapq"],
    hints: [
      {
        en: "`sift_down(i, size)`: while a child `2*i+1` or `2*i+2` inside `size` is bigger than `a[i]`, swap with the bigger child and continue from there.",
        ru: "`sift_down(i, size)`: пока ребёнок `2*i+1` или `2*i+2` в пределах `size` больше `a[i]`, меняйте с бо́льшим ребёнком и продолжайте оттуда.",
        ka: "`sift_down(i, size)`: სანამ შვილი `2*i+1` ან `2*i+2` `size`-ის ფარგლებში მეტია `a[i]`-ზე, გაცვალეთ უფრო დიდ შვილთან და იქიდან გააგრძელეთ.",
      },
      {
        en: "Build the heap with `sift_down(i, n)` for `i` from `n // 2 - 1` down to 0. Then for `end` from `n - 1` down to 1: swap `a[0]` and `a[end]`, `sift_down(0, end)`.",
        ru: "Постройте кучу вызовами `sift_down(i, n)` для `i` от `n // 2 - 1` вниз до 0. Затем для `end` от `n - 1` вниз до 1: поменяйте `a[0]` и `a[end]`, `sift_down(0, end)`.",
        ka: "ააგეთ გროვა `sift_down(i, n)` გამოძახებებით `i`-სთვის `n // 2 - 1`-დან 0-მდე. შემდეგ `end`-ისთვის `n - 1`-დან 1-მდე: გაცვალეთ `a[0]` და `a[end]`, `sift_down(0, end)`.",
      },
    ],
    solution: {
      code: "def heap_sort(a):\n    a = list(a)\n    n = len(a)\n\n    def sift_down(i, size):\n        while True:\n            big, l, r = i, 2 * i + 1, 2 * i + 2\n            if l < size and a[l] > a[big]:\n                big = l\n            if r < size and a[r] > a[big]:\n                big = r\n            if big == i:\n                return\n            a[i], a[big] = a[big], a[i]\n            i = big\n\n    for i in range(n // 2 - 1, -1, -1):\n        sift_down(i, n)\n    for end in range(n - 1, 0, -1):\n        a[0], a[end] = a[end], a[0]\n        sift_down(0, end)\n    return a\n",
      explain: {
        en: "The heap keeps the largest item at index 0 and is only log n levels deep, so each removal costs O(log n). Building it bottom-up takes O(n), and the whole sort runs in place.",
        ru: "Куча держит наибольший элемент на индексе 0 и имеет глубину лишь log n, поэтому каждое извлечение стоит O(log n). Построение снизу вверх занимает O(n), и вся сортировка идёт на месте.",
        ka: "გროვა უდიდეს ელემენტს 0 ინდექსზე ინახავს და მხოლოდ log n სიღრმისაა, ამიტომ ყოველი ამოღება O(log n) ღირს. ქვემოდან ზემოთ აგებას O(n) სჭირდება და მთელი დალაგება ადგილზე მიმდინარეობს.",
      },
      bigO: "O(n log n)",
    },
    classic: "heapsort",
  },
  {
    id: "mst-weight",
    topic: "graphs",
    difficulty: 3,
    title: {
      en: "Cheapest network (Kruskal)",
      ru: "Самая дешёвая сеть (Краскал)",
      ka: "ყველაზე იაფი ქსელი (კრასკალი)",
    },
    statement: {
      en: "`n` points are connected by two-way links `(u, v, w)` of cost `w`, and the whole graph is connected. Return the smallest total cost of links that still connect every point (a minimum spanning tree).\n\nUse Kruskal's algorithm with union–find.",
      ru: "`n` точек соединены двусторонними связями `(u, v, w)` стоимостью `w`, и весь граф связен. Верните наименьшую общую стоимость связей, которые всё ещё соединяют все точки (минимальное остовное дерево).\n\nИспользуйте алгоритм Краскала с системой непересекающихся множеств.",
      ka: "`n` წერტილი შეერთებულია ორმხრივი კავშირებით `(u, v, w)`, ფასით `w`, და მთელი გრაფი ბმულია. დააბრუნეთ კავშირების უმცირესი ჯამური ფასი, რომლებიც კვლავ აერთებს ყველა წერტილს (მინიმალური დამფარავი ხე).\n\nგამოიყენეთ კრასკალის ალგორითმი თანაუკვეთი სიმრავლეების სისტემით.",
    },
    fn: "mst_weight",
    signature: "mst_weight(n: int, edges: list[tuple[int, int, int]]) -> int",
    starter:
      "def mst_weight(n, edges):\n    parent = list(range(n))\n\n    def find(x):\n        while parent[x] != x:\n            x = parent[x]\n        return x\n\n    total = 0\n    return total\n",
    examples: [0, 3],
    tests: [
      {
        args: "4, [(0, 1, 1), (1, 2, 2), (2, 3, 3), (0, 3, 4), (0, 2, 5)]",
        expected: "6",
      },
      {
        args: "1, []",
        expected: "0",
      },
      {
        args: "2, [(0, 1, 9), (0, 1, 3)]",
        expected: "3",
      },
      {
        args: "7, [(0, 1, 4), (0, 2, 2), (1, 2, 1), (1, 3, 5), (2, 3, 8), (2, 5, 10), (3, 4, 2), (3, 5, 6), (4, 6, 3), (5, 6, 1), (1, 4, 11)]",
        expected: "14",
      },
      {
        args: "3, [(0, 1, 5), (1, 2, 5), (0, 2, 5)]",
        expected: "10",
      },
    ],
    hints: [
      {
        en: "Go through the edges sorted by cost: `sorted(edges, key=lambda e: e[2])`.",
        ru: "Перебирайте рёбра, отсортированные по стоимости: `sorted(edges, key=lambda e: e[2])`.",
        ka: "გადაარჩიეთ ფასით დალაგებული წიბოები: `sorted(edges, key=lambda e: e[2])`.",
      },
      {
        en: "If `find(u) != find(v)`, the edge joins two pieces: take it, add `w`, and link the roots with `parent[ru] = rv`. Otherwise it would make a cycle.",
        ru: "Если `find(u) != find(v)`, ребро соединяет два куска: берите его, прибавьте `w` и свяжите корни: `parent[ru] = rv`. Иначе оно создаст цикл.",
        ka: "თუ `find(u) != find(v)`, წიბო ორ ნაწილს აერთებს: აიღეთ, დაუმატეთ `w` და დააკავშირეთ ფესვები: `parent[ru] = rv`. სხვა შემთხვევაში ის ციკლს შექმნის.",
      },
    ],
    solution: {
      code: "def mst_weight(n, edges):\n    parent = list(range(n))\n\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]\n            x = parent[x]\n        return x\n\n    total = 0\n    for u, v, w in sorted(edges, key=lambda e: e[2]):\n        ru, rv = find(u), find(v)\n        if ru != rv:\n            parent[ru] = rv\n            total += w\n    return total\n",
      explain: {
        en: "Each accepted edge is the cheapest one joining its two pieces, which the cut property proves is always safe. Sorting dominates the cost; union–find makes the cycle check almost free.",
        ru: "Каждое принятое ребро — самое дешёвое из соединяющих его два куска, а свойство разреза доказывает, что это всегда безопасно. Основная стоимость — сортировка; система множеств делает проверку цикла почти бесплатной.",
        ka: "ყოველი მიღებული წიბო მისი ორი ნაწილის შემაერთებლებს შორის ყველაზე იაფია, ჭრილის თვისება კი ამტკიცებს, რომ ეს ყოველთვის უსაფრთხოა. ძირითადი ფასი დალაგებაა; სიმრავლეების სისტემა ციკლის შემოწმებას თითქმის უფასოს ხდის.",
      },
      bigO: "O(E log E)",
    },
    classic: "kruskal",
  },
  {
    id: "min-cable",
    topic: "graphs",
    difficulty: 3,
    title: {
      en: "Shortest cable (Prim)",
      ru: "Самый короткий кабель (Прим)",
      ka: "უმოკლესი კაბელი (პრიმი)",
    },
    statement: {
      en: "Houses stand at grid points `(x, y)`. A cable between two houses has length `abs(x1 - x2) + abs(y1 - y2)`. Return the smallest total length of cable that connects all houses.\n\nEvery pair can be linked, so the graph is dense: grow a tree with Prim's algorithm in O(n²).",
      ru: "Дома стоят в точках сетки `(x, y)`. Кабель между двумя домами имеет длину `abs(x1 - x2) + abs(y1 - y2)`. Верните наименьшую общую длину кабеля, соединяющего все дома.\n\nСоединить можно любую пару, поэтому граф плотный: растите дерево алгоритмом Прима за O(n²).",
      ka: "სახლები ბადის წერტილებში დგას `(x, y)`. ორ სახლს შორის კაბელის სიგრძეა `abs(x1 - x2) + abs(y1 - y2)`. დააბრუნეთ კაბელის უმცირესი ჯამური სიგრძე, რომელიც ყველა სახლს აერთებს.\n\nნებისმიერი წყვილის შეერთება შეიძლება, ამიტომ გრაფი მკვრივია: ხე პრიმის ალგორითმით გაზარდეთ O(n²)-ში.",
    },
    fn: "min_cable",
    signature: "min_cable(points: list[tuple[int, int]]) -> int",
    starter:
      "def min_cable(points):\n    n = len(points)\n    if n < 2:\n        return 0\n    total = 0\n    return total\n",
    examples: [0, 4],
    tests: [
      {
        args: "[(0, 0), (2, 2), (3, 10), (5, 2), (7, 0)]",
        expected: "20",
      },
      {
        args: "[]",
        expected: "0",
      },
      {
        args: "[(4, 4)]",
        expected: "0",
      },
      {
        args: "[(0, 0), (0, 5)]",
        expected: "5",
      },
      {
        args: "[(3, 12), (-2, 5), (-4, 1)]",
        expected: "18",
      },
      {
        args: "[(0, 0), (1, 1), (1, 0), (-1, 1)]",
        expected: "4",
      },
    ],
    hints: [
      {
        en: "Keep `best[v]`: the shortest cable from house `v` to the tree so far. Start with `best[0] = 0` and infinity elsewhere.",
        ru: "Храните `best[v]` — самый короткий кабель от дома `v` до текущего дерева. Начните с `best[0] = 0` и бесконечности для остальных.",
        ka: "შეინახეთ `best[v]` — უმოკლესი კაბელი `v` სახლიდან მიმდინარე ხემდე. დაიწყეთ `best[0] = 0`-ით და უსასრულობით დანარჩენებისთვის.",
      },
      {
        en: "`n` times: pick the house outside the tree with the smallest `best`, add it and its `best` to the total, then lower `best` of every outside house through it.",
        ru: "`n` раз: выберите дом вне дерева с наименьшим `best`, добавьте его и его `best` к сумме, затем уменьшите `best` всех внешних домов через него.",
        ka: "`n`-ჯერ: აირჩიეთ ხის გარეთ სახლი უმცირესი `best`-ით, დაამატეთ ის და მისი `best` ჯამს, შემდეგ მისი მეშვეობით შეამცირეთ ყველა გარე სახლის `best`.",
      },
    ],
    solution: {
      code: 'def min_cable(points):\n    n = len(points)\n    if n < 2:\n        return 0\n    INF = float("inf")\n    best = [INF] * n\n    in_tree = [False] * n\n    best[0] = 0\n    total = 0\n    for _ in range(n):\n        u = min((i for i in range(n) if not in_tree[i]), key=lambda i: best[i])\n        in_tree[u] = True\n        total += best[u]\n        for v in range(n):\n            if not in_tree[v]:\n                d = abs(points[u][0] - points[v][0]) + abs(points[u][1] - points[v][1])\n                if d < best[v]:\n                    best[v] = d\n    return total\n',
      explain: {
        en: "The cheapest cable from the tree to an outside house is always part of some optimal network (cut property). With n houses there are about n²/2 possible cables, and this version touches each pair once, so O(n²) is as good as reading the input.",
        ru: "Самый дешёвый кабель от дерева к внешнему дому всегда входит в какую-то оптимальную сеть (свойство разреза). Для n домов возможных кабелей около n²/2, и эта версия касается каждой пары один раз, так что O(n²) — не хуже, чем просто прочитать вход.",
        ka: "ხიდან გარე სახლამდე ყველაზე იაფი კაბელი ყოველთვის რომელიმე ოპტიმალურ ქსელში შედის (ჭრილის თვისება). n სახლისთვის შესაძლო კაბელი დაახლოებით n²/2-ია და ეს ვერსია ყოველ წყვილს ერთხელ ეხება, ამიტომ O(n²) შემავალი მონაცემების წაკითხვაზე უარესი არ არის.",
      },
      bigO: "O(n²)",
    },
    classic: "prim",
  },
  {
    id: "bellman-ford",
    topic: "graphs",
    difficulty: 3,
    title: {
      en: "Negative edges (Bellman–Ford)",
      ru: "Отрицательные рёбра (Беллман–Форд)",
      ka: "უარყოფითი წიბოები (ბელმან–ფორდი)",
    },
    statement: {
      en: "`n` vertices, one-way edges `(u, v, w)` where `w` may be negative. Return the list of shortest distances from `src` (`None` for unreachable vertices), or `None` instead of the list if a negative cycle can be reached from `src`.\n\nDijkstra fails here. Use Bellman–Ford.",
      ru: "`n` вершин, односторонние рёбра `(u, v, w)`, где `w` может быть отрицательным. Верните список кратчайших расстояний от `src` (`None` для недостижимых вершин) или `None` вместо списка, если из `src` достижим отрицательный цикл.\n\nДейкстра здесь не работает. Используйте Беллмана–Форда.",
      ka: "`n` წვერო, ცალმხრივი წიბოები `(u, v, w)`, სადაც `w` შეიძლება უარყოფითი იყოს. დააბრუნეთ `src`-დან უმოკლესი მანძილების სია (`None` მიუღწეველი წვეროებისთვის) ან `None` სიის ნაცვლად, თუ `src`-დან უარყოფითი ციკლი მიიღწევა.\n\nდეიკსტრა აქ არ მუშაობს. გამოიყენეთ ბელმან–ფორდი.",
    },
    fn: "bellman_ford",
    signature: "bellman_ford(n: int, edges: list[tuple[int, int, int]], src: int) -> list[int | None] | None",
    starter: "def bellman_ford(n, edges, src):\n    dist = [None] * n\n    dist[src] = 0\n    return dist\n",
    examples: [0, 1],
    tests: [
      {
        args: "6, [(0, 1, 4), (0, 2, 5), (2, 1, -3), (1, 3, 4), (2, 4, 6), (3, 4, 2), (3, 5, 5), (4, 5, -1)], 0",
        expected: "[0, 2, 5, 6, 8, 7]",
      },
      {
        args: "3, [(0, 1, 1), (1, 2, -1), (2, 1, -1)], 0",
        expected: "None",
      },
      {
        args: "3, [(1, 2, -5), (2, 1, -5)], 0",
        expected: "[0, None, None]",
      },
      {
        args: "1, [], 0",
        expected: "[0]",
      },
      {
        args: "4, [(0, 1, 2), (1, 2, -4), (0, 2, 1), (2, 3, 3)], 0",
        expected: "[0, 2, -2, 1]",
      },
    ],
    hints: [
      {
        en: "Repeat `n - 1` times: for every edge, if `dist[u]` is known and `dist[u] + w` beats `dist[v]` (or `dist[v]` is `None`), update `dist[v]`.",
        ru: "Повторите `n - 1` раз: для каждого ребра, если `dist[u]` известно и `dist[u] + w` лучше `dist[v]` (или `dist[v]` равно `None`), обновите `dist[v]`.",
        ka: "გაიმეორეთ `n - 1`-ჯერ: ყოველი წიბოსთვის, თუ `dist[u]` ცნობილია და `dist[u] + w` ჯობს `dist[v]`-ს (ან `dist[v]` არის `None`), განაახლეთ `dist[v]`.",
      },
      {
        en: "Then check every edge once more. If any of them could still improve a distance, return `None`.",
        ru: "Затем проверьте каждое ребро ещё раз. Если какое-то ещё может улучшить расстояние, верните `None`.",
        ka: "შემდეგ ყოველი წიბო კიდევ ერთხელ შეამოწმეთ. თუ რომელიმეს ისევ შეუძლია მანძილის გაუმჯობესება, დააბრუნეთ `None`.",
      },
    ],
    solution: {
      code: "def bellman_ford(n, edges, src):\n    dist = [None] * n\n    dist[src] = 0\n    for _ in range(n - 1):\n        for u, v, w in edges:\n            if dist[u] is not None and (dist[v] is None or dist[u] + w < dist[v]):\n                dist[v] = dist[u] + w\n    for u, v, w in edges:\n        if dist[u] is not None and (dist[v] is None or dist[u] + w < dist[v]):\n            return None\n    return dist\n",
      explain: {
        en: "A shortest path uses at most n − 1 edges, and pass k fixes every path with k edges. If pass n still finds an improvement, the path can be made shorter forever, which only a negative cycle allows.",
        ru: "Кратчайший путь использует не больше n − 1 рёбер, а k-й проход фиксирует все пути из k рёбер. Если n-й проход всё ещё находит улучшение, путь можно укорачивать бесконечно, а это возможно только с отрицательным циклом.",
        ka: "უმოკლესი გზა მაქსიმუმ n − 1 წიბოს იყენებს, k-ური გავლა კი k წიბოიან ყველა გზას აფიქსირებს. თუ n-ური გავლა ისევ პოულობს გაუმჯობესებას, გზის დამოკლება უსასრულოდ შეიძლება, რაც მხოლოდ უარყოფითი ციკლითაა შესაძლებელი.",
      },
      bigO: "O(V · E)",
    },
    classic: "bellman-ford",
  },
  {
    id: "all-pairs",
    topic: "graphs",
    difficulty: 2,
    title: {
      en: "All pairs (Floyd–Warshall)",
      ru: "Все пары (Флойд–Уоршелл)",
      ka: "ყველა წყვილი (ფლოიდ–უორშელი)",
    },
    statement: {
      en: "`n` vertices and one-way edges `(u, v, w)`; weights may be negative but there are no negative cycles. Return an `n × n` table where cell `[i][j]` is the shortest distance from `i` to `j`, `0` on the diagonal and `None` if `j` cannot be reached.\n\nUse three nested loops, with the middle vertex `k` outermost.",
      ru: "`n` вершин и односторонние рёбра `(u, v, w)`; веса могут быть отрицательными, но отрицательных циклов нет. Верните таблицу `n × n`, где клетка `[i][j]` — кратчайшее расстояние от `i` до `j`, `0` на диагонали и `None`, если `j` недостижима.\n\nИспользуйте три вложенных цикла, промежуточная вершина `k` — во внешнем.",
      ka: "`n` წვერო და ცალმხრივი წიბოები `(u, v, w)`; წონები შეიძლება უარყოფითი იყოს, მაგრამ უარყოფითი ციკლები არ არის. დააბრუნეთ `n × n` ცხრილი, სადაც უჯრა `[i][j]` არის უმოკლესი მანძილი `i`-დან `j`-მდე, `0` დიაგონალზე და `None`, თუ `j` მიუღწეველია.\n\nგამოიყენეთ სამი ჩადგმული ციკლი, შუალედური წვერო `k` — გარე ციკლში.",
    },
    fn: "all_pairs",
    signature: "all_pairs(n: int, edges: list[tuple[int, int, int]]) -> list[list[int | None]]",
    starter: "def all_pairs(n, edges):\n    d = [[None] * n for _ in range(n)]\n    return d\n",
    examples: [0, 3],
    tests: [
      {
        args: "3, [(0, 1, 4), (1, 2, 1), (0, 2, 7)]",
        expected: "[[0, 4, 5], [None, 0, 1], [None, None, 0]]",
      },
      {
        args: "1, []",
        expected: "[[0]]",
      },
      {
        args: "2, [(0, 1, 3)]",
        expected: "[[0, 3], [None, 0]]",
      },
      {
        args: "4, [(0, 1, 5), (1, 2, -2), (2, 0, 1), (2, 3, 4)]",
        expected: "[[0, 5, 3, 7], [-1, 0, -2, 2], [1, 6, 0, 4], [None, None, None, 0]]",
      },
      {
        args: "3, [(0, 1, 2), (0, 1, 1), (1, 0, 1)]",
        expected: "[[0, 1, None], [1, 0, None], [None, None, 0]]",
      },
    ],
    hints: [
      {
        en: "Fill the table: `0` on the diagonal, and for each edge keep the smallest `w` for `d[u][v]` (there can be two edges between the same pair).",
        ru: "Заполните таблицу: `0` на диагонали, а для каждого ребра храните наименьший `w` в `d[u][v]` (между одной парой может быть два ребра).",
        ka: "შეავსეთ ცხრილი: `0` დიაგონალზე, ყოველი წიბოსთვის კი `d[u][v]`-ში უმცირესი `w` შეინახეთ (ერთ წყვილს შორის შეიძლება ორი წიბო იყოს).",
      },
      {
        en: "`for k`, `for i`, `for j`: if `d[i][k]` and `d[k][j]` are both known and their sum beats `d[i][j]` (or it is `None`), replace it.",
        ru: "`for k`, `for i`, `for j`: если `d[i][k]` и `d[k][j]` оба известны и их сумма лучше `d[i][j]` (или там `None`), замените.",
        ka: "`for k`, `for i`, `for j`: თუ `d[i][k]` და `d[k][j]` ორივე ცნობილია და მათი ჯამი ჯობს `d[i][j]`-ს (ან იქ `None`-ა), შეცვალეთ.",
      },
    ],
    solution: {
      code: "def all_pairs(n, edges):\n    d = [[None] * n for _ in range(n)]\n    for i in range(n):\n        d[i][i] = 0\n    for u, v, w in edges:\n        if d[u][v] is None or w < d[u][v]:\n            d[u][v] = w\n    for k in range(n):\n        for i in range(n):\n            for j in range(n):\n                if d[i][k] is not None and d[k][j] is not None:\n                    through = d[i][k] + d[k][j]\n                    if d[i][j] is None or through < d[i][j]:\n                        d[i][j] = through\n    return d\n",
      explain: {
        en: "After the round for k, every cell holds the shortest path whose middle vertices are among 0…k. The order of the loops matters: k must be outermost, or a path through a later vertex is used before it is ready.",
        ru: "После раунда для k каждая клетка хранит кратчайший путь, промежуточные вершины которого из 0…k. Порядок циклов важен: k должен быть внешним, иначе путь через более позднюю вершину будет использован раньше, чем он готов.",
        ka: "k-ს რაუნდის შემდეგ ყოველი უჯრა ინახავს უმოკლეს გზას, რომლის შუალედური წვეროები 0…k-დანაა. ციკლების რიგი მნიშვნელოვანია: k გარე უნდა იყოს, თორემ უფრო გვიანდელ წვეროზე გამავალი გზა მზადყოფნამდე იქნება გამოყენებული.",
      },
      bigO: "O(n³)",
    },
    classic: "floyd-warshall",
  },
  {
    id: "huffman-bits",
    topic: "strings",
    difficulty: 3,
    title: {
      en: "Compress with Huffman",
      ru: "Сжатие Хаффманом",
      ka: "ჰაფმანით შეკუმშვა",
    },
    statement: {
      en: "Return how many bits `text` takes when encoded with an optimal Huffman code. If the text has only one distinct character, each character costs 1 bit. An empty text takes 0 bits.\n\nYou do not need the codes themselves: each merge of two weights adds their sum to the total.",
      ru: "Верните, сколько бит займёт `text` при кодировании оптимальным кодом Хаффмана. Если в тексте только один различный символ, каждый стоит 1 бит. Пустой текст — 0 бит.\n\nСами коды не нужны: каждое слияние двух весов добавляет их сумму к итогу.",
      ka: "დააბრუნეთ, რამდენ ბიტს დაიკავებს `text` ოპტიმალური ჰაფმანის კოდით კოდირებისას. თუ ტექსტში მხოლოდ ერთი განსხვავებული სიმბოლოა, თითოეული 1 ბიტი ღირს. ცარიელი ტექსტი — 0 ბიტი.\n\nთავად კოდები არ გჭირდებათ: ორი წონის ყოველი შერწყმა მათ ჯამს ჯამურს უმატებს.",
    },
    fn: "huffman_bits",
    signature: "huffman_bits(text: str) -> int",
    starter:
      "import heapq\n\ndef huffman_bits(text):\n    counts = {}\n    for ch in text:\n        counts[ch] = counts.get(ch, 0) + 1\n    return 0\n",
    examples: [0, 4],
    tests: [
      {
        args: "'abracadabra'",
        expected: "23",
      },
      {
        args: "''",
        expected: "0",
      },
      {
        args: "'aaaa'",
        expected: "4",
      },
      {
        args: "'ab'",
        expected: "2",
      },
      {
        args: "'aaabbc'",
        expected: "9",
      },
      {
        args: "'mississippi'",
        expected: "21",
      },
      {
        args: "'this is an example of a huffman tree'",
        expected: "135",
      },
    ],
    hints: [
      {
        en: "Put the counts in a heap: `heap = list(counts.values())`, `heapq.heapify(heap)`.",
        ru: "Положите частоты в кучу: `heap = list(counts.values())`, `heapq.heapify(heap)`.",
        ka: "სიხშირეები გროვაში ჩადეთ: `heap = list(counts.values())`, `heapq.heapify(heap)`.",
      },
      {
        en: "While more than one weight is left: pop the two smallest, add their sum to `bits`, push the sum back. Handle the one-character case separately.",
        ru: "Пока осталось больше одного веса: достаньте два наименьших, прибавьте их сумму к `bits`, положите сумму обратно. Случай одного символа обработайте отдельно.",
        ka: "სანამ ერთზე მეტი წონა დარჩა: ამოიღეთ ორი უმცირესი, მათი ჯამი `bits`-ს დაუმატეთ, ჯამი უკან ჩადეთ. ერთი სიმბოლოს შემთხვევა ცალკე დაამუშავეთ.",
      },
    ],
    solution: {
      code: "import heapq\n\ndef huffman_bits(text):\n    counts = {}\n    for ch in text:\n        counts[ch] = counts.get(ch, 0) + 1\n    if len(counts) == 1:\n        return len(text)\n    heap = list(counts.values())\n    heapq.heapify(heap)\n    bits = 0\n    while len(heap) > 1:\n        merged = heapq.heappop(heap) + heapq.heappop(heap)\n        bits += merged\n        heapq.heappush(heap, merged)\n    return bits\n",
      explain: {
        en: "A character at depth d in the tree costs d bits each time it appears. Every merge pushes all characters below it one level deeper, so adding the merged weight counts exactly one extra bit for each of their occurrences.",
        ru: "Символ на глубине d в дереве стоит d бит при каждом появлении. Каждое слияние опускает все символы под ним на уровень глубже, поэтому прибавление веса слияния учитывает ровно один дополнительный бит на каждое их появление.",
        ka: "ხეში d სიღრმეზე მყოფი სიმბოლო ყოველ გამოჩენაზე d ბიტი ღირს. ყოველი შერწყმა მის ქვეშ მყოფ ყველა სიმბოლოს ერთი დონით ღრმად წევს, ამიტომ შერწყმის წონის დამატება ზუსტად ერთ დამატებით ბიტს ითვლის მათ ყოველ გამოჩენაზე.",
      },
      bigO: "O(k log k)",
    },
    classic: "huffman",
  },
  {
    id: "count-queens",
    topic: "recursion",
    difficulty: 3,
    title: {
      en: "N queens",
      ru: "N ферзей",
      ka: "N ლაზიერი",
    },
    statement: {
      en: "Return the number of ways to place `n` queens on an `n × n` board so that no two share a row, a column or a diagonal.\n\nPlace one queen per row and backtrack as soon as a row has no safe column.",
      ru: "Верните число способов расставить `n` ферзей на доске `n × n` так, чтобы никакие два не стояли в одной строке, столбце или на одной диагонали.\n\nСтавьте по ферзю в строку и возвращайтесь, как только в строке нет безопасного столбца.",
      ka: "დააბრუნეთ `n` ლაზიერის `n × n` დაფაზე ისე განლაგების გზების რაოდენობა, რომ არცერთი ორი ერთ სტრიქონში, სვეტში ან დიაგონალზე არ იდგეს.\n\nთითო ლაზიერი დასვით სტრიქონში და დაბრუნდით, როგორც კი სტრიქონში უსაფრთხო სვეტი აღარ არის.",
    },
    fn: "count_queens",
    signature: "count_queens(n: int) -> int",
    starter:
      "def count_queens(n):\n    cols, diag1, diag2 = set(), set(), set()\n\n    def place(row):\n        return 0\n\n    return place(0)\n",
    examples: [3, 6],
    tests: [
      {
        args: "1",
        expected: "1",
      },
      {
        args: "2",
        expected: "0",
      },
      {
        args: "3",
        expected: "0",
      },
      {
        args: "4",
        expected: "2",
      },
      {
        args: "5",
        expected: "10",
      },
      {
        args: "6",
        expected: "4",
      },
      {
        args: "8",
        expected: "92",
      },
    ],
    hints: [
      {
        en: "Two queens share a diagonal when `row + col` or `row - col` is equal. Keep three sets for used columns and both kinds of diagonal.",
        ru: "Два ферзя на одной диагонали, если у них равны `row + col` или `row - col`. Храните три множества: занятые столбцы и оба вида диагоналей.",
        ka: "ორი ლაზიერი ერთ დიაგონალზეა, თუ მათი `row + col` ან `row - col` ტოლია. შეინახეთ სამი სიმრავლე: დაკავებული სვეტები და ორივე სახის დიაგონალი.",
      },
      {
        en: "`place(row)` returns 1 when `row == n`. Otherwise for each free column: add it to the sets, add `place(row + 1)` to the count, then remove it again.",
        ru: "`place(row)` возвращает 1 при `row == n`. Иначе для каждого свободного столбца: добавьте его в множества, прибавьте `place(row + 1)` к счёту, затем снова уберите.",
        ka: "`place(row)` აბრუნებს 1-ს, როცა `row == n`. სხვა შემთხვევაში ყოველი თავისუფალი სვეტისთვის: დაამატეთ სიმრავლეებში, მთვლელს დაუმატეთ `place(row + 1)`, შემდეგ ისევ ამოიღეთ.",
      },
    ],
    solution: {
      code: "def count_queens(n):\n    cols, diag1, diag2 = set(), set(), set()\n\n    def place(row):\n        if row == n:\n            return 1\n        total = 0\n        for c in range(n):\n            if c in cols or row + c in diag1 or row - c in diag2:\n                continue\n            cols.add(c)\n            diag1.add(row + c)\n            diag2.add(row - c)\n            total += place(row + 1)\n            cols.remove(c)\n            diag1.remove(row + c)\n            diag2.remove(row - c)\n        return total\n\n    return place(0)\n",
      explain: {
        en: "Removing the queen after the recursive call is the backtracking step: the sets return to the state before the choice, so the next column is tried on a clean board. Whole branches are cut the moment they conflict.",
        ru: "Снятие ферзя после рекурсивного вызова и есть шаг возврата: множества возвращаются к состоянию до выбора, и следующий столбец пробуется на чистой доске. Целые ветки отсекаются в момент конфликта.",
        ka: "რეკურსიული გამოძახების შემდეგ ლაზიერის აღება არის დაბრუნების ნაბიჯი: სიმრავლეები არჩევანამდელ მდგომარეობას უბრუნდება და შემდეგი სვეტი სუფთა დაფაზე იცდება. მთელი შტოები კონფლიქტის მომენტში იჭრება.",
      },
      bigO: "O(n!)",
    },
    classic: "queens",
  },
  {
    id: "knight-moves",
    topic: "graphs",
    difficulty: 2,
    title: {
      en: "Knight's shortest route",
      ru: "Кратчайший путь коня",
      ka: "მხედრის უმოკლესი გზა",
    },
    statement: {
      en: "A chess knight stands on `start` of an `n × n` board; squares are `(row, col)` from `0`. Return the fewest knight moves to reach `goal`, or `-1` if it is impossible.\n\nEvery move costs the same, so breadth-first search finds the answer.",
      ru: "Шахматный конь стоит на клетке `start` доски `n × n`; клетки — `(row, col)` с `0`. Верните наименьшее число ходов конём до `goal` или `-1`, если это невозможно.\n\nВсе ходы стоят одинаково, поэтому ответ находит поиск в ширину.",
      ka: "საჭადრაკო მხედარი `n × n` დაფის `start` უჯრაზე დგას; უჯრები `(row, col)`-ია `0`-დან. დააბრუნეთ მხედრის სვლების უმცირესი რაოდენობა `goal`-მდე ან `-1`, თუ ეს შეუძლებელია.\n\nყველა სვლა ერთნაირი ღირს, ამიტომ პასუხს სიგანეში ძებნა პოულობს.",
    },
    fn: "knight_moves",
    signature: "knight_moves(n: int, start: tuple[int, int], goal: tuple[int, int]) -> int",
    starter:
      "from collections import deque\n\ndef knight_moves(n, start, goal):\n    jumps = [(1, 2), (2, 1), (2, -1), (1, -2), (-1, -2), (-2, -1), (-2, 1), (-1, 2)]\n    return -1\n",
    examples: [0, 3],
    tests: [
      {
        args: "8, (0, 0), (7, 7)",
        expected: "6",
      },
      {
        args: "8, (0, 0), (0, 0)",
        expected: "0",
      },
      {
        args: "8, (0, 0), (1, 2)",
        expected: "1",
      },
      {
        args: "3, (0, 0), (1, 1)",
        expected: "-1",
      },
      {
        args: "4, (0, 0), (3, 3)",
        expected: "2",
      },
      {
        args: "5, (0, 0), (4, 4)",
        expected: "4",
      },
      {
        args: "8, (3, 3), (4, 3)",
        expected: "3",
      },
    ],
    hints: [
      {
        en: "Store `dist = {start: 0}` and a `deque` with `start`. Pop from the left; the first time you pop `goal`, return its distance.",
        ru: "Храните `dist = {start: 0}` и `deque` со `start`. Доставайте слева; как только достанете `goal`, верните его расстояние.",
        ka: "შეინახეთ `dist = {start: 0}` და `deque` `start`-ით. ამოიღეთ მარცხნიდან; როგორც კი `goal`-ს ამოიღებთ, დააბრუნეთ მისი მანძილი.",
      },
      {
        en: "For each of the 8 jumps, keep squares inside the board that are not in `dist` yet: give them distance + 1 and append them.",
        ru: "Для каждого из 8 прыжков оставляйте клетки внутри доски, которых ещё нет в `dist`: дайте им расстояние + 1 и добавьте в очередь.",
        ka: "8 ნახტომიდან თითოეულისთვის დატოვეთ დაფის შიგნით უჯრები, რომლებიც ჯერ `dist`-ში არ არის: მიეცით მანძილი + 1 და რიგში დაამატეთ.",
      },
    ],
    solution: {
      code: "from collections import deque\n\ndef knight_moves(n, start, goal):\n    jumps = [(1, 2), (2, 1), (2, -1), (1, -2), (-1, -2), (-2, -1), (-2, 1), (-1, 2)]\n    dist = {tuple(start): 0}\n    queue = deque([tuple(start)])\n    while queue:\n        r, c = queue.popleft()\n        if (r, c) == tuple(goal):\n            return dist[(r, c)]\n        for dr, dc in jumps:\n            nxt = (r + dr, c + dc)\n            if 0 <= nxt[0] < n and 0 <= nxt[1] < n and nxt not in dist:\n                dist[nxt] = dist[(r, c)] + 1\n                queue.append(nxt)\n    return -1\n",
      explain: {
        en: "The queue releases squares in rings of 0, 1, 2, … moves, so the first time a square appears it is reached by the fewest moves. On a 3 × 3 board the centre is unreachable, which is why the answer can be −1.",
        ru: "Очередь выдаёт клетки кольцами по 0, 1, 2, … ходов, поэтому клетка впервые появляется на наименьшем числе ходов. На доске 3 × 3 центр недостижим — вот почему ответ может быть −1.",
        ka: "რიგი უჯრებს რგოლებად იძლევა 0, 1, 2, … სვლით, ამიტომ უჯრა პირველად სვლების უმცირესი რაოდენობით ჩნდება. 3 × 3 დაფაზე ცენტრი მიუღწეველია — ამიტომ შეიძლება პასუხი −1 იყოს.",
      },
      bigO: "O(n²)",
    },
    classic: "bfs",
  },
  {
    id: "course-order",
    topic: "graphs",
    difficulty: 2,
    title: {
      en: "Course order (Kahn)",
      ru: "Порядок курсов (Кан)",
      ka: "კურსების რიგი (კანი)",
    },
    statement: {
      en: "Courses are numbered `0 … n-1`. A pair `(a, b)` means course `a` must come before course `b`. Return an order that respects every pair; when several courses are available, take the smallest number first. Return `None` if no order exists.\n\nUse Kahn's algorithm with a heap of ready courses.",
      ru: "Курсы пронумерованы `0 … n-1`. Пара `(a, b)` означает, что курс `a` должен идти раньше курса `b`. Верните порядок, соблюдающий все пары; если доступно несколько курсов, берите сначала наименьший номер. Верните `None`, если порядка не существует.\n\nИспользуйте алгоритм Кана с кучей готовых курсов.",
      ka: "კურსები დანომრილია `0 … n-1`. წყვილი `(a, b)` ნიშნავს, რომ კურსი `a` კურს `b`-ზე ადრე უნდა იყოს. დააბრუნეთ რიგი, რომელიც ყველა წყვილს იცავს; თუ რამდენიმე კურსია ხელმისაწვდომი, ჯერ უმცირესი ნომერი აიღეთ. დააბრუნეთ `None`, თუ რიგი არ არსებობს.\n\nგამოიყენეთ კანის ალგორითმი მზა კურსების გროვით.",
    },
    fn: "course_order",
    signature: "course_order(n: int, prereqs: list[tuple[int, int]]) -> list[int] | None",
    starter:
      "import heapq\n\ndef course_order(n, prereqs):\n    after = [[] for _ in range(n)]\n    indegree = [0] * n\n    order = []\n    return order\n",
    examples: [0, 2],
    tests: [
      {
        args: "4, [(0, 1), (0, 2), (1, 3), (2, 3)]",
        expected: "[0, 1, 2, 3]",
      },
      {
        args: "3, []",
        expected: "[0, 1, 2]",
      },
      {
        args: "2, [(0, 1), (1, 0)]",
        expected: "None",
      },
      {
        args: "4, [(3, 0), (2, 1)]",
        expected: "[2, 1, 3, 0]",
      },
      {
        args: "5, [(0, 1), (1, 2), (2, 0), (3, 4)]",
        expected: "None",
      },
      {
        args: "6, [(5, 2), (5, 0), (4, 0), (4, 1), (2, 3), (3, 1)]",
        expected: "[4, 5, 0, 2, 3, 1]",
      },
    ],
    hints: [
      {
        en: "For each pair `(a, b)`: `after[a].append(b)` and `indegree[b] += 1`. Courses with `indegree` 0 go into a heap.",
        ru: "Для каждой пары `(a, b)`: `after[a].append(b)` и `indegree[b] += 1`. Курсы с `indegree` 0 положите в кучу.",
        ka: "ყოველი წყვილისთვის `(a, b)`: `after[a].append(b)` და `indegree[b] += 1`. `indegree` 0-იანი კურსები გროვაში ჩადეთ.",
      },
      {
        en: "Pop the smallest ready course, append it, lower `indegree` of each course in `after[u]` and push those that reach 0. If the order is shorter than `n`, there was a cycle.",
        ru: "Доставайте наименьший готовый курс, добавляйте его, уменьшайте `indegree` каждого курса в `after[u]` и кладите в кучу те, что дошли до 0. Если порядок короче `n`, был цикл.",
        ka: "ამოიღეთ უმცირესი მზა კურსი, დაამატეთ, შეამცირეთ ყოველი კურსის `indegree` `after[u]`-ში და გროვაში ჩადეთ ის, ვინც 0-ს მიაღწია. თუ რიგი `n`-ზე მოკლეა, ციკლი იყო.",
      },
    ],
    solution: {
      code: "import heapq\n\ndef course_order(n, prereqs):\n    after = [[] for _ in range(n)]\n    indegree = [0] * n\n    for a, b in prereqs:\n        after[a].append(b)\n        indegree[b] += 1\n    ready = [v for v in range(n) if indegree[v] == 0]\n    heapq.heapify(ready)\n    order = []\n    while ready:\n        u = heapq.heappop(ready)\n        order.append(u)\n        for v in after[u]:\n            indegree[v] -= 1\n            if indegree[v] == 0:\n                heapq.heappush(ready, v)\n    return order if len(order) == n else None\n",
      explain: {
        en: "A course is taken only after all its prerequisites, because its counter reaches 0 only then. Courses on a cycle wait for each other and never reach 0, so they are left out and the length check catches them.",
        ru: "Курс берётся только после всех своих пререквизитов, потому что его счётчик доходит до 0 лишь тогда. Курсы на цикле ждут друг друга и никогда не доходят до 0, поэтому остаются за бортом, и проверка длины их ловит.",
        ka: "კურსი მხოლოდ ყველა წინაპირობის შემდეგ აიღება, რადგან მისი მთვლელი მხოლოდ მაშინ აღწევს 0-ს. ციკლზე მყოფი კურსები ერთმანეთს ელოდებიან და 0-ს ვერასოდეს აღწევენ, ამიტომ გარეთ რჩებიან და სიგრძის შემოწმება მათ იჭერს.",
      },
      bigO: "O(E + V log V)",
    },
    classic: "topo-sort",
  },
];

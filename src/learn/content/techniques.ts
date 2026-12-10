import type { Topic } from "../types";
import { CODE, CX, fill, mcq, order, P, predict, RUN, TIP, tr, VIZ, WARN, write } from "./dsl";

const ALL = tr("Time", "Время", "დრო");

export const TECHNIQUES: Topic[] = [
  {
    id: "fibonacci",
    area: "algorithms",
    group: "dp",
    title: tr("Fibonacci and memoization", "Фибоначчи и мемоизация", "ფიბონაჩი და მემოიზაცია"),
    summary: tr("The gateway to dynamic programming: stop recomputing the same subproblems.", "Вход в динамическое программирование: перестать пересчитывать одни и те же подзадачи.", "დინამიკური პროგრამირების კარიბჭე: ერთი და იმავე ქვეამოცანების ხელახლა გამოთვლის შეწყვეტა."),
    prereqs: ["recursion", "complexity", "hash-tables"],
    minutes: 14,
    body: [
      P(
        "`fib(n) = fib(n-1) + fib(n-2)` written as plain recursion recomputes the same values exponentially many times: `fib(40)` makes over 300 million calls. **Dynamic programming** stores each subproblem's answer once. Top-down with a cache is **memoization**; filling a table from small to large is **tabulation**. Either way `fib(n)` becomes O(n).",
        "`fib(n) = fib(n-1) + fib(n-2)` в виде простой рекурсии пересчитывает одни и те же значения экспоненциально много раз: `fib(40)` делает больше 300 миллионов вызовов. **Динамическое программирование** сохраняет ответ каждой подзадачи один раз. Сверху вниз с кешем — это **мемоизация**; заполнение таблицы от малого к большому — **табуляция**. В обоих случаях `fib(n)` становится O(n).",
        "`fib(n) = fib(n-1) + fib(n-2)` ჩვეულებრივი რეკურსიით ერთსა და იმავე მნიშვნელობებს ექსპონენციალურად ბევრჯერ ითვლის: `fib(40)` 300 მილიონზე მეტ გამოძახებას აკეთებს. **დინამიკური პროგრამირება** ყოველი ქვეამოცანის პასუხს ერთხელ ინახავს. ზემოდან ქვემოთ ქეშით — **მემოიზაციაა**; ცხრილის შევსება პატარიდან დიდისკენ — **ტაბულაცია**. ორივე შემთხვევაში `fib(n)` O(n) ხდება.",
      ),
      VIZ("dp:fib"),
      CODE(`
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

def fib_table(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b      # only the last two values are needed
    return a
`),
      CX([tr("Naive recursion", "Наивная рекурсия", "გულუბრყვილო რეკურსია"), "O(2ⁿ)", "O(n)"], [tr("Memoized / tabulated", "С мемоизацией / таблицей", "მემოიზაციით / ცხრილით"), "O(n)", "O(n) / O(1)"]),
      TIP(
        "DP applies when a problem has **overlapping subproblems** and **optimal substructure** (the best answer is built from best answers to smaller pieces).",
        "ДП применимо, когда у задачи есть **перекрывающиеся подзадачи** и **оптимальная подструктура** (лучший ответ строится из лучших ответов на меньшие части).",
        "DP გამოდგება, როცა ამოცანას აქვს **გადაფარვადი ქვეამოცანები** და **ოპტიმალური ქვესტრუქტურა** (საუკეთესო პასუხი პატარა ნაწილების საუკეთესო პასუხებისგან იგება).",
      ),
    ],
    exercises: [
      write(
        "fibonacci-1",
        "intermediate",
        tr("Write `climb(n)`: the number of ways to climb n stairs taking 1 or 2 steps at a time. Must handle n = 80 instantly.", "Напишите `climb(n)`: число способов подняться на n ступенек, шагая через 1 или 2. Должна мгновенно работать для n = 80.", "დაწერეთ `climb(n)`: n საფეხურზე ასვლის გზების რაოდენობა 1 ან 2 ნაბიჯით. n = 80-ზე მყისიერად უნდა იმუშაოს."),
        {
          fn: "climb",
          starter: "def climb(n):\n    pass",
          tests: [["1", "1"], ["2", "2"], ["5", "8"], ["80", "37889062373143906"]],
          solution: "def climb(n):\n    a, b = 1, 1\n    for _ in range(n):\n        a, b = b, a + b\n    return a",
        },
        [tr("The last step was either 1 or 2 stairs: `ways(n) = ways(n-1) + ways(n-2)`.", "Последний шаг был на 1 или 2 ступеньки: `ways(n) = ways(n-1) + ways(n-2)`.", "ბოლო ნაბიჯი 1 ან 2 საფეხური იყო: `ways(n) = ways(n-1) + ways(n-2)`."), tr("Keep just the last two values.", "Храните лишь два последних значения.", "შეინახეთ მხოლოდ ბოლო ორი მნიშვნელობა.")],
        tr("It is Fibonacci in disguise. Tabulating with two variables gives O(n) time and O(1) memory.", "Это замаскированный Фибоначчи. Табуляция с двумя переменными даёт O(n) времени и O(1) памяти.", "ეს შენიღბული ფიბონაჩია. ორი ცვლადით ტაბულაცია O(n) დროს და O(1) მეხსიერებას იძლევა."),
      ),
      mcq(
        "fibonacci-2",
        "beginner",
        tr("Why is naive recursive `fib(40)` so slow?", "Почему наивный рекурсивный `fib(40)` такой медленный?", "რატომ არის გულუბრყვილო რეკურსიული `fib(40)` ასე ნელი?"),
        [[tr("Python is slow at addition", "Python медленно складывает", "Python ნელა კრებს")], [tr("The same subproblems are solved again and again", "Одни и те же подзадачи решаются снова и снова", "ერთი და იგივე ქვეამოცანები ისევ და ისევ იხსნება"), true], [tr("The numbers are too large", "Числа слишком большие", "რიცხვები მეტისმეტად დიდია"), false, tr("fib(40) ≈ 10⁸ fits easily; the call count is the problem.", "fib(40) ≈ 10⁸ легко помещается; проблема в числе вызовов.", "fib(40) ≈ 10⁸ ადვილად ეტევა; პრობლემა გამოძახებების რაოდენობაა.")], [tr("Recursion is always exponential", "Рекурсия всегда экспоненциальна", "რეკურსია ყოველთვის ექსპონენციალურია")]],
        [tr("How many times is `fib(30)` computed inside `fib(40)`?", "Сколько раз `fib(30)` вычисляется внутри `fib(40)`?", "რამდენჯერ ითვლება `fib(30)` `fib(40)`-ის შიგნით?")],
        tr("The call tree branches twice per level, recomputing overlapping subproblems. A cache cuts it to one computation each.", "Дерево вызовов ветвится надвое на каждом уровне, пересчитывая перекрывающиеся подзадачи. Кеш сокращает это до одного вычисления на каждую.", "გამოძახებების ხე ყოველ დონეზე ორად იტოტება და გადაფარვად ქვეამოცანებს ხელახლა ითვლის. ქეში თითოეულს ერთ გამოთვლამდე ამცირებს."),
      ),
    ],
  },
  {
    id: "knapsack",
    area: "algorithms",
    group: "dp",
    title: tr("0/1 knapsack", "Рюкзак 0/1", "ზურგჩანთა 0/1"),
    summary: tr("Pick items with the most value that fit a weight limit: a table of items × capacity.", "Выбрать предметы с наибольшей ценностью в пределах веса: таблица предметы × вместимость.", "უდიდესი ღირებულების ნივთების არჩევა წონის ზღვარში: ცხრილი ნივთები × ტევადობა."),
    prereqs: ["fibonacci"],
    minutes: 16,
    body: [
      P(
        "Each item is either taken or left (0/1). Define `best[i][c]` = the best value using the first i items with capacity c. For item i: skip it (`best[i-1][c]`) or take it if it fits (`value + best[i-1][c - weight]`). Filling the table is O(n · C). The time is polynomial in the value of C, not in its number of digits, which is why it is called pseudo-polynomial.",
        "Каждый предмет либо берут, либо оставляют (0/1). Пусть `best[i][c]` — лучшая ценность из первых i предметов при вместимости c. Для предмета i: пропустить (`best[i-1][c]`) или взять, если влезает (`value + best[i-1][c - weight]`). Заполнение таблицы — O(n · C). Время полиномиально по величине C, а не по числу её цифр, поэтому его называют псевдополиномиальным.",
        "ყოველ ნივთს ან იღებენ, ან ტოვებენ (0/1). ვთქვათ `best[i][c]` — პირველი i ნივთიდან საუკეთესო ღირებულება c ტევადობით. i-ე ნივთისთვის: გამოტოვება (`best[i-1][c]`) ან აღება, თუ ეტევა (`value + best[i-1][c - weight]`). ცხრილის შევსება O(n · C)-ია. დრო პოლინომიალურია C-ს სიდიდისგან და არა მისი ციფრების რაოდენობისგან, ამიტომ მას ფსევდოპოლინომიალურს უწოდებენ.",
      ),
      VIZ("dp:knapsack"),
      CX([ALL, "O(n · C)", "O(C)"]),
      WARN(
        "Greedy by value-per-kilogram fails for 0/1 knapsack: capacity 10, items (6 kg, 30), (5 kg, 20), (5 kg, 20). Greedy takes the first and wastes 4 kg (30); the best is the two 5 kg items (40).",
        "Жадный выбор по ценности на килограмм не работает для рюкзака 0/1: вместимость 10, предметы (6 кг, 30), (5 кг, 20), (5 кг, 20). Жадный берёт первый и теряет 4 кг (30); лучшее — два по 5 кг (40).",
        "ხარბი არჩევანი კილოგრამზე ღირებულებით 0/1 ზურგჩანთაში არ მუშაობს: ტევადობა 10, ნივთები (6 კგ, 30), (5 კგ, 20), (5 კგ, 20). ხარბი პირველს იღებს და 4 კგ იკარგება (30); საუკეთესოა ორი 5-კილოგრამიანი (40).",
      ),
    ],
    exercises: [
      write(
        "knapsack-1",
        "advanced",
        tr("Write `knapsack(items, cap)` where items are `(weight, value)`; return the best total value. Use a 1-D table iterated backwards.", "Напишите `knapsack(items, cap)`, где предметы — `(weight, value)`; верните лучшую суммарную ценность. Используйте одномерную таблицу с обходом в обратную сторону.", "დაწერეთ `knapsack(items, cap)`, სადაც ნივთები `(weight, value)`-ია; დააბრუნეთ საუკეთესო ჯამური ღირებულება. გამოიყენეთ ერთგანზომილებიანი ცხრილი უკუსვლით."),
        {
          fn: "knapsack",
          starter: "def knapsack(items, cap):\n    pass",
          tests: [["[(6, 30), (5, 20), (5, 20)], 10", "40"], ["[(1, 1), (3, 4), (4, 5), (5, 7)], 7", "9"], ["[], 5", "0"], ["[(10, 100)], 5", "0"]],
          solution: "def knapsack(items, cap):\n    best = [0] * (cap + 1)\n    for w, v in items:\n        for c in range(cap, w - 1, -1):\n            best[c] = max(best[c], best[c - w] + v)\n    return best[cap]",
        },
        [tr("`best[c]` = best value with capacity c using items seen so far.", "`best[c]` — лучшая ценность при вместимости c из уже просмотренных предметов.", "`best[c]` — საუკეთესო ღირებულება c ტევადობით უკვე ნანახი ნივთებიდან."), tr("Going from high c to low c stops an item from being used twice.", "Обход от большого c к малому не даёт взять предмет дважды.", "დიდი c-დან პატარისკენ სვლა ნივთის ორჯერ აღებას არ უშვებს.")],
        tr("Iterating capacity downwards reads values from the previous row before they are overwritten, so each item is used at most once.", "Обход вместимости вниз читает значения предыдущей строки до их перезаписи, поэтому каждый предмет берётся не больше раза.", "ტევადობის ქვემოთ სვლა წინა სტრიქონის მნიშვნელობებს გადაწერამდე კითხულობს, ამიტომ ყოველი ნივთი მაქსიმუმ ერთხელ გამოიყენება."),
      ),
      mcq(
        "knapsack-2",
        "intermediate",
        tr("Knapsack is O(n · C). Why is it still called NP-hard?", "Рюкзак — O(n · C). Почему его всё равно называют NP-трудным?", "ზურგჩანთა O(n · C)-ია. რატომ უწოდებენ მაინც NP-რთულს?"),
        [[tr("C is a number, so its size in bits is log C; O(n · C) is exponential in the input size", "C — число, его размер в битах log C; O(n · C) экспоненциально от размера входа", "C რიცხვია, მისი ზომა ბიტებში log C-ია; O(n · C) შესავლის ზომის მიმართ ექსპონენციალურია"), true], [tr("Because the table is two-dimensional", "Потому что таблица двумерная", "რადგან ცხრილი ორგანზომილებიანია")], [tr("It is not NP-hard", "Он не NP-трудный", "ის NP-რთული არ არის"), false, tr("It is — the DP is only pseudo-polynomial.", "Он NP-трудный — ДП лишь псевдополиномиально.", "NP-რთულია — DP მხოლოდ ფსევდოპოლინომიალურია.")], [tr("Because greedy fails", "Потому что жадный не работает", "რადგან ხარბი არ მუშაობს")]],
        [tr("How many digits does it take to write C = 1,000,000,000?", "Сколько цифр нужно, чтобы записать C = 1 000 000 000?", "რამდენი ციფრია საჭირო C = 1 000 000 000-ის ჩასაწერად?")],
        tr("The running time grows with C's value, not its length. Such algorithms are pseudo-polynomial: fast for small capacities only.", "Время растёт со значением C, а не с его длиной. Такие алгоритмы псевдополиномиальны: быстры только при малой вместимости.", "დრო C-ის მნიშვნელობასთან იზრდება და არა მის სიგრძესთან. ასეთი ალგორითმები ფსევდოპოლინომიალურია: სწრაფია მხოლოდ მცირე ტევადობისას."),
      ),
    ],
  },
  {
    id: "lcs",
    area: "algorithms",
    group: "dp",
    title: tr("Longest common subsequence", "Наибольшая общая подпоследовательность", "უგრძესი საერთო ქვემიმდევრობა"),
    summary: tr("Compare two sequences cell by cell: the idea behind diff tools and DNA alignment.", "Сравнивать две последовательности клетка за клеткой: идея утилит diff и выравнивания ДНК.", "ორი მიმდევრობის უჯრა-უჯრა შედარება: diff ხელსაწყოებისა და დნმ-ის გასწორების იდეა."),
    prereqs: ["fibonacci"],
    minutes: 14,
    body: [
      P(
        "A subsequence keeps order but may skip characters (`ACE` in `ABCDE`). `L[i][j]` = LCS length of the first i characters of A and the first j of B. If `A[i-1] == B[j-1]` then `L[i][j] = L[i-1][j-1] + 1`; otherwise `max(L[i-1][j], L[i][j-1])`. `git diff` and DNA sequence alignment use variations of this table.",
        "Подпоследовательность сохраняет порядок, но может пропускать символы (`ACE` в `ABCDE`). `L[i][j]` — длина НОП первых i символов A и первых j символов B. Если `A[i-1] == B[j-1]`, то `L[i][j] = L[i-1][j-1] + 1`; иначе `max(L[i-1][j], L[i][j-1])`. `git diff` и выравнивание ДНК используют вариации этой таблицы.",
        "ქვემიმდევრობა წესრიგს ინარჩუნებს, მაგრამ სიმბოლოების გამოტოვება შეუძლია (`ACE` `ABCDE`-ში). `L[i][j]` — A-ს პირველი i და B-ს პირველი j სიმბოლოს უგრძესი საერთო ქვემიმდევრობის სიგრძე. თუ `A[i-1] == B[j-1]`, მაშინ `L[i][j] = L[i-1][j-1] + 1`; სხვა შემთხვევაში `max(L[i-1][j], L[i][j-1])`. `git diff` და დნმ-ის გასწორება ამ ცხრილის ვარიაციებს იყენებს.",
      ),
      VIZ("dp:lcs"),
      CX([ALL, "O(n · m)", "O(n · m)"]),
    ],
    exercises: [
      write(
        "lcs-1",
        "advanced",
        tr("Write `lcs(a, b)` returning the length of the longest common subsequence of two strings.", "Напишите `lcs(a, b)`, возвращающую длину наибольшей общей подпоследовательности двух строк.", "დაწერეთ `lcs(a, b)`, რომელიც ორი სტრიქონის უგრძესი საერთო ქვემიმდევრობის სიგრძეს აბრუნებს."),
        {
          fn: "lcs",
          starter: "def lcs(a, b):\n    pass",
          tests: [["'ABCBDAB', 'BDCABA'", "4"], ["'abc', 'abc'", "3"], ["'abc', 'xyz'", "0"], ["'', 'abc'", "0"]],
          solution: "def lcs(a, b):\n    L = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]\n    for i in range(1, len(a) + 1):\n        for j in range(1, len(b) + 1):\n            if a[i - 1] == b[j - 1]:\n                L[i][j] = L[i - 1][j - 1] + 1\n            else:\n                L[i][j] = max(L[i - 1][j], L[i][j - 1])\n    return L[len(a)][len(b)]",
        },
        [tr("Make a (len(a)+1) × (len(b)+1) table of zeros; row and column 0 mean \"empty prefix\".", "Создайте таблицу нулей (len(a)+1) × (len(b)+1); строка и столбец 0 означают «пустой префикс».", "შექმენით ნულების ცხრილი (len(a)+1) × (len(b)+1); 0 სტრიქონი და სვეტი „ცარიელ პრეფიქსს“ ნიშნავს.")],
        tr("Every cell depends only on its left, upper and upper-left neighbours, so one pass fills the table.", "Каждая клетка зависит лишь от левой, верхней и верхне-левой соседок, поэтому таблица заполняется за один проход.", "ყოველი უჯრა მხოლოდ მარცხენა, ზედა და ზედა-მარცხენა მეზობლებზეა დამოკიდებული, ამიტომ ცხრილი ერთი გავლით ივსება."),
      ),
      mcq(
        "lcs-2",
        "intermediate",
        tr("Which is a subsequence (not necessarily contiguous) of `\"ALGORITHM\"`?", "Что является подпоследовательностью (не обязательно подряд) строки `\"ALGORITHM\"`?", "რომელია `\"ALGORITHM\"`-ის ქვემიმდევრობა (არა აუცილებლად მიყოლებით)?"),
        [["\"GOAT\"", false, tr("A comes before G in ALGORITHM, so A cannot follow O.", "В ALGORITHM A идёт раньше G, поэтому A не может стоять после O.", "ALGORITHM-ში A G-ზე წინაა, ამიტომ A O-ს შემდეგ ვერ იქნება.")], ["\"LOTH\"", true], ["\"MATH\""], ["\"HIM\""]],
        [tr("Letters must appear in the same order, gaps allowed.", "Буквы должны идти в том же порядке, пропуски разрешены.", "ასოები იმავე წესრიგით უნდა იყოს, გამოტოვებები დაშვებულია.")],
        tr("L, O, T, H appear in that order in A-L-G-O-R-I-T-H-M.", "L, O, T, H идут в этом порядке в A-L-G-O-R-I-T-H-M.", "L, O, T, H ამ წესრიგითაა A-L-G-O-R-I-T-H-M-ში."),
      ),
    ],
  },
  {
    id: "coin-change",
    area: "algorithms",
    group: "dp",
    title: tr("Coin change", "Размен монет", "მონეტების დახურდავება"),
    summary: tr("Fewest coins for an amount: greedy fails for some coin systems, DP never does.", "Минимум монет для суммы: жадный подход ошибается на некоторых наборах монет, ДП — никогда.", "თანხისთვის მონეტების მინიმუმი: ხარბი მიდგომა ზოგ მონეტურ სისტემაზე ცდება, DP — არასოდეს."),
    prereqs: ["fibonacci"],
    minutes: 12,
    body: [
      P(
        "`best[a]` = fewest coins that make amount a. For each coin c ≤ a, `best[a] = min(best[a], best[a - c] + 1)`. With coins {1, 3, 4} and amount 6, greedy takes 4 + 1 + 1 (3 coins) while DP finds 3 + 3 (2 coins).",
        "`best[a]` — минимум монет для суммы a. Для каждой монеты c ≤ a: `best[a] = min(best[a], best[a - c] + 1)`. При монетах {1, 3, 4} и сумме 6 жадный берёт 4 + 1 + 1 (3 монеты), а ДП находит 3 + 3 (2 монеты).",
        "`best[a]` — მონეტების მინიმუმი a თანხისთვის. ყოველი c ≤ a მონეტისთვის: `best[a] = min(best[a], best[a - c] + 1)`. მონეტებით {1, 3, 4} და თანხით 6 ხარბი იღებს 4 + 1 + 1-ს (3 მონეტა), DP კი პოულობს 3 + 3-ს (2 მონეტა).",
      ),
      VIZ("dp:coins"),
      CX([ALL, "O(amount · coins)", "O(amount)"]),
    ],
    exercises: [
      write(
        "coin-change-1",
        "intermediate",
        tr("Write `min_coins(coins, amount)` returning the fewest coins, or -1 if impossible.", "Напишите `min_coins(coins, amount)`, возвращающую минимум монет или -1, если невозможно.", "დაწერეთ `min_coins(coins, amount)`, რომელიც მონეტების მინიმუმს აბრუნებს, ან -1-ს, თუ შეუძლებელია."),
        {
          fn: "min_coins",
          starter: "def min_coins(coins, amount):\n    pass",
          tests: [["[1, 3, 4], 6", "2"], ["[2], 3", "-1"], ["[1, 5, 10, 25], 63", "6"], ["[7], 0", "0"]],
          solution: "def min_coins(coins, amount):\n    INF = float('inf')\n    best = [0] + [INF] * amount\n    for a in range(1, amount + 1):\n        for c in coins:\n            if c <= a and best[a - c] + 1 < best[a]:\n                best[a] = best[a - c] + 1\n    return best[amount] if best[amount] != INF else -1",
        },
        [tr("`best[0] = 0`; everything else starts at infinity.", "`best[0] = 0`; остальное начинается с бесконечности.", "`best[0] = 0`; დანარჩენი უსასრულობით იწყება."), tr("Build amounts from 1 up to `amount`.", "Стройте суммы от 1 до `amount`.", "ააგეთ თანხები 1-დან `amount`-მდე.")],
        tr("Each amount is solved once using smaller amounts already solved — classic bottom-up DP.", "Каждая сумма решается один раз через уже решённые меньшие — классическое ДП снизу вверх.", "ყოველი თანხა ერთხელ იხსნება უკვე ამოხსნილი პატარა თანხებით — კლასიკური DP ქვემოდან ზემოთ."),
      ),
      write(
        "coin-change-2",
        "advanced",
        tr("Write `ways(coins, amount)`: how many different combinations (order does not matter) make the amount?", "Напишите `ways(coins, amount)`: сколько различных комбинаций (порядок не важен) дают сумму?", "დაწერეთ `ways(coins, amount)`: რამდენი განსხვავებული კომბინაცია (წესრიგს მნიშვნელობა არ აქვს) იძლევა თანხას?"),
        {
          fn: "ways",
          starter: "def ways(coins, amount):\n    pass",
          tests: [["[1, 2, 5], 5", "4"], ["[2], 3", "0"], ["[10], 0", "1"], ["[1, 2], 4", "3"]],
          solution: "def ways(coins, amount):\n    count = [1] + [0] * amount\n    for c in coins:\n        for a in range(c, amount + 1):\n            count[a] += count[a - c]\n    return count[amount]",
        },
        [tr("Loop over coins in the outer loop so each combination is counted once, not once per ordering.", "Перебирайте монеты во внешнем цикле, чтобы каждая комбинация считалась один раз, а не за каждый порядок.", "მონეტები გარე ციკლში გადაარჩიეთ, რომ ყოველი კომბინაცია ერთხელ დაითვალოს და არა ყოველი წესრიგისთვის.")],
        tr("Swapping the loops would count 1+2 and 2+1 separately (permutations). Loop order decides what is being counted.", "Если поменять циклы местами, 1+2 и 2+1 посчитаются отдельно (перестановки). Порядок циклов определяет, что считается.", "ციკლების გადანაცვლება 1+2-სა და 2+1-ს ცალ-ცალკე დაითვლიდა (გადანაცვლებები). ციკლების წესრიგი განსაზღვრავს, რა ითვლება."),
      ),
    ],
  },
  {
    id: "grid-paths",
    area: "algorithms",
    group: "dp",
    title: tr("Grid paths", "Пути в сетке", "გზები ბადეში"),
    summary: tr("Count or optimise paths through a grid moving right and down, around obstacles.", "Считать или оптимизировать пути по сетке вправо и вниз, обходя препятствия.", "ბადეში მარჯვნივ და ქვემოთ სვლით გზების დათვლა ან ოპტიმიზაცია, დაბრკოლებების გვერდის ავლით."),
    prereqs: ["fibonacci", "arrays"],
    minutes: 10,
    body: [
      P(
        "If you can only move right or down, every cell is reached from the cell above or the cell to the left: `paths[r][c] = paths[r-1][c] + paths[r][c-1]`, and blocked cells have 0. Replace the sum with `min` plus a cost and you get the cheapest path — how a delivery robot picks a route through a warehouse grid.",
        "Если можно ходить только вправо или вниз, в каждую клетку попадают сверху или слева: `paths[r][c] = paths[r-1][c] + paths[r][c-1]`, а у заблокированных клеток 0. Замените сумму на `min` плюс стоимость — получите самый дешёвый путь: так робот-курьер выбирает маршрут по складу.",
        "თუ მხოლოდ მარჯვნივ ან ქვემოთ შეიძლება სვლა, ყოველ უჯრაში ზემოდან ან მარცხნიდან მოდიან: `paths[r][c] = paths[r-1][c] + paths[r][c-1]`, ჩაკეტილ უჯრებს კი 0 აქვს. ჯამი შეცვალეთ `min`-ით პლუს ღირებულებით — მიიღებთ ყველაზე იაფ გზას: ასე ირჩევს კურიერი რობოტი მარშრუტს საწყობში.",
      ),
      VIZ("dp:gridpaths"),
      CX([ALL, "O(rows · cols)", "O(cols)"]),
    ],
    exercises: [
      write(
        "grid-paths-1",
        "intermediate",
        tr("Write `count_paths(grid)` where `0` is free and `1` is blocked. Count paths from top-left to bottom-right moving only right or down.", "Напишите `count_paths(grid)`, где `0` — свободно, `1` — препятствие. Посчитайте пути из левого верхнего угла в правый нижний только вправо или вниз.", "დაწერეთ `count_paths(grid)`, სადაც `0` თავისუფალია, `1` — დაბრკოლება. დაითვალეთ გზები ზედა-მარცხენადან ქვედა-მარჯვენამდე მხოლოდ მარჯვნივ ან ქვემოთ სვლით."),
        {
          fn: "count_paths",
          starter: "def count_paths(grid):\n    pass",
          tests: [["[[0, 0, 0], [0, 1, 0], [0, 0, 0]]", "2"], ["[[0, 0], [0, 0]]", "2"], ["[[1]]", "0"], ["[[0, 0, 0, 0]]", "1"]],
          solution: "def count_paths(grid):\n    cols = len(grid[0])\n    row = [0] * cols\n    row[0] = 1 if grid[0][0] == 0 else 0\n    for r in range(len(grid)):\n        for c in range(cols):\n            if grid[r][c] == 1:\n                row[c] = 0\n            elif c > 0:\n                row[c] += row[c - 1]\n    return row[-1]",
        },
        [tr("A single row of counts is enough: `row[c]` already holds the value from above.", "Достаточно одной строки счётчиков: в `row[c]` уже лежит значение сверху.", "საკმარისია მთვლელების ერთი სტრიქონი: `row[c]`-ში უკვე ზედა მნიშვნელობაა.")],
        tr("Updating one row in place turns O(rows·cols) memory into O(cols).", "Обновление одной строки на месте превращает O(rows·cols) памяти в O(cols).", "ერთი სტრიქონის ადგილზე განახლება O(rows·cols) მეხსიერებას O(cols)-ად აქცევს."),
      ),
      predict(
        "grid-paths-2",
        "beginner",
        tr("How many right/down paths cross an empty 3 × 3 grid of cells (corner to corner)?", "Сколько путей вправо/вниз пересекают пустую сетку 3 × 3 клетки (из угла в угол)?", "რამდენი მარჯვნივ/ქვემოთ გზა კვეთს ცარიელ 3 × 3 უჯრიან ბადეს (კუთხიდან კუთხემდე)?"),
        "# 2 moves right and 2 moves down, in any order",
        [["4"], ["6", true], ["9", false, tr("9 is the number of cells, not paths.", "9 — число клеток, а не путей.", "9 უჯრების რაოდენობაა და არა გზების.")], ["8"]],
        [tr("Choose which 2 of the 4 moves go right.", "Выберите, какие 2 из 4 ходов — вправо.", "აირჩიეთ, 4 სვლიდან რომელი 2 არის მარჯვნივ.")],
        tr("C(4, 2) = 6. The DP table reproduces Pascal's triangle.", "C(4, 2) = 6. Таблица ДП воспроизводит треугольник Паскаля.", "C(4, 2) = 6. DP ცხრილი პასკალის სამკუთხედს იმეორებს."),
      ),
    ],
  },
  {
    id: "activity-selection",
    area: "algorithms",
    group: "greedy",
    title: tr("Activity selection", "Выбор заявок", "აქტივობების შერჩევა"),
    summary: tr("Fit the most non-overlapping events: always pick the one that ends earliest.", "Уместить больше всего непересекающихся событий: всегда брать то, что заканчивается раньше.", "უმეტესი არაგადამფარავი მოვლენის მოთავსება: ყოველთვის ყველაზე ადრე დამთავრებულის არჩევა."),
    prereqs: ["merge-sort"],
    minutes: 10,
    body: [
      P(
        "A **greedy algorithm** makes the locally best choice and never reconsiders. For scheduling the most talks in one room, the right greedy rule is **earliest finish time**: it leaves the most room for everything else. \"Shortest first\" or \"earliest start\" both fail on simple examples.",
        "**Жадный алгоритм** делает локально лучший выбор и никогда его не пересматривает. Чтобы провести в одном зале больше всего докладов, верное жадное правило — **раньше всех заканчивается**: оно оставляет больше места остальным. «Самый короткий» или «раньше всех начинается» ошибаются на простых примерах.",
        "**ხარბი ალგორითმი** ლოკალურად საუკეთესო არჩევანს აკეთებს და არასოდეს გადახედავს. ერთ დარბაზში უმეტესი მოხსენების ჩასატარებლად სწორი ხარბი წესია **ყველაზე ადრე მთავრდება**: ის სხვებს ყველაზე მეტ ადგილს უტოვებს. „ყველაზე მოკლე“ ან „ყველაზე ადრე იწყება“ მარტივ მაგალითებზე ცდება.",
      ),
      VIZ("greedy:activity"),
      CX([ALL, "O(n log n)", "O(1)"]),
    ],
    exercises: [
      write(
        "activity-selection-1",
        "intermediate",
        tr("Write `max_events(events)` for `(start, end)` pairs; events that touch (one ends at 10, next starts at 10) do not overlap.", "Напишите `max_events(events)` для пар `(start, end)`; соприкасающиеся события (одно кончается в 10, другое начинается в 10) не пересекаются.", "დაწერეთ `max_events(events)` `(start, end)` წყვილებისთვის; მოსაზღვრე მოვლენები (ერთი 10-ზე მთავრდება, მეორე 10-ზე იწყება) არ ფარავს ერთმანეთს."),
        {
          fn: "max_events",
          starter: "def max_events(events):\n    pass",
          tests: [["[(1, 4), (3, 5), (0, 6), (5, 7), (8, 9), (5, 9)]", "3"], ["[]", "0"], ["[(9, 10), (10, 11)]", "2"], ["[(0, 10), (1, 2), (2, 3)]", "2"]],
          solution: "def max_events(events):\n    count, free_at = 0, float('-inf')\n    for start, end in sorted(events, key=lambda e: e[1]):\n        if start >= free_at:\n            count += 1\n            free_at = end\n    return count",
        },
        [tr("Sort by end time.", "Отсортируйте по времени окончания.", "დაალაგეთ დამთავრების დროით."), tr("Take an event if it starts after the last chosen one ends.", "Берите событие, если оно начинается после окончания последнего выбранного.", "აიღეთ მოვლენა, თუ ის ბოლო არჩეულის დამთავრების შემდეგ იწყება.")],
        tr("An exchange argument proves it: any optimal schedule can swap its first event for the earliest-finishing one without losing events.", "Доказательство обменом: в любом оптимальном расписании первое событие можно заменить на самое рано заканчивающееся без потерь.", "გაცვლის არგუმენტი ამტკიცებს: ნებისმიერ ოპტიმალურ განრიგში პირველი მოვლენა შეიძლება ყველაზე ადრე დამთავრებულით შეიცვალოს დანაკარგის გარეშე."),
      ),
      mcq(
        "activity-selection-2",
        "intermediate",
        tr("Why does \"pick the shortest event first\" fail?", "Почему «сначала самое короткое событие» не работает?", "რატომ არ მუშაობს „ჯერ ყველაზე მოკლე მოვლენა“?"),
        [[tr("A short event can overlap two longer ones that fit together", "Короткое событие может перекрывать два длинных, которые вместе помещаются", "მოკლე მოვლენამ შეიძლება გადაფაროს ორი გრძელი, რომლებიც ერთად ეტევა"), true], [tr("Sorting by length is too slow", "Сортировка по длине слишком медленная", "სიგრძით დალაგება მეტისმეტად ნელია")], [tr("It never fails", "Оно никогда не ошибается", "ის არასოდეს ცდება"), false, tr("Try (1,5), (4,7), (6,10): shortest-first picks (4,7) only.", "Попробуйте (1,5), (4,7), (6,10): «самое короткое» выберет лишь (4,7).", "სცადეთ (1,5), (4,7), (6,10): „ყველაზე მოკლე“ მხოლოდ (4,7)-ს აირჩევს.")], [tr("Short events cannot be scheduled", "Короткие события нельзя запланировать", "მოკლე მოვლენების დაგეგმვა შეუძლებელია")]],
        [tr("Look for a counter-example with three events.", "Найдите контрпример из трёх событий.", "იპოვეთ კონტრმაგალითი სამი მოვლენით.")],
        tr("(4,7) is shortest but blocks both (1,5) and (6,10), which fit together. Greedy rules need a proof, not intuition.", "(4,7) самое короткое, но блокирует (1,5) и (6,10), которые помещаются вместе. Жадным правилам нужно доказательство, а не интуиция.", "(4,7) ყველაზე მოკლეა, მაგრამ ბლოკავს (1,5)-სა და (6,10)-ს, რომლებიც ერთად ეტევა. ხარბ წესებს მტკიცება სჭირდება და არა ინტუიცია."),
      ),
    ],
  },
  {
    id: "interval-scheduling",
    area: "algorithms",
    group: "greedy",
    title: tr("Interval partitioning", "Разбиение интервалов", "ინტერვალების დაყოფა"),
    summary: tr("Schedule all events in the fewest rooms: track rooms with a heap of end times.", "Разместить все события в наименьшем числе залов: следить за залами через кучу времён окончания.", "ყველა მოვლენის უმცირეს დარბაზში განთავსება: დარბაზების თვალყურის დევნება დამთავრების დროების გროვით."),
    prereqs: ["activity-selection", "heaps"],
    minutes: 10,
    body: [
      P(
        "Now every event must happen; the question is how many rooms (operating theatres, classrooms) are needed. Process events by start time; keep a min-heap of the times rooms become free. If the earliest-free room is free by this start, reuse it; otherwise open a new room. The answer equals the maximum number of events overlapping at one moment.",
        "Теперь все события должны состояться; вопрос — сколько нужно залов (операционных, кабинетов). Обрабатывайте события по времени начала; держите мин-кучу моментов освобождения залов. Если самый рано освобождающийся зал свободен к этому началу — используйте его; иначе откройте новый. Ответ равен максимальному числу событий, одновременно идущих в один момент.",
        "ახლა ყველა მოვლენა უნდა შედგეს; კითხვაა, რამდენი დარბაზია (საოპერაციო, კაბინეტი) საჭირო. მოვლენები დაწყების დროით დაამუშავეთ; შეინახეთ დარბაზების გათავისუფლების მომენტების მინ-გროვა. თუ ყველაზე ადრე გათავისუფლებადი დარბაზი ამ დაწყებამდე თავისუფალია — გამოიყენეთ; სხვა შემთხვევაში ახალი გახსენით. პასუხი ერთ მომენტში ერთდროულად მიმდინარე მოვლენების მაქსიმუმის ტოლია.",
      ),
      VIZ("greedy:rooms"),
      CX([ALL, "O(n log n)", "O(n)"]),
    ],
    exercises: [
      write(
        "interval-scheduling-1",
        "advanced",
        tr("Write `rooms_needed(events)` for `(start, end)` pairs (touching events can share a room).", "Напишите `rooms_needed(events)` для пар `(start, end)` (соприкасающиеся события могут делить зал).", "დაწერეთ `rooms_needed(events)` `(start, end)` წყვილებისთვის (მოსაზღვრე მოვლენებს დარბაზის გაზიარება შეუძლია)."),
        {
          fn: "rooms_needed",
          starter: "import heapq\n\n\ndef rooms_needed(events):\n    pass",
          tests: [["[(0, 30), (5, 10), (15, 20)]", "2"], ["[(7, 10), (2, 4)]", "1"], ["[]", "0"], ["[(1, 5), (2, 6), (3, 7), (5, 8)]", "3"]],
          solution: "import heapq\n\n\ndef rooms_needed(events):\n    free = []\n    for start, end in sorted(events):\n        if free and free[0] <= start:\n            heapq.heapreplace(free, end)\n        else:\n            heapq.heappush(free, end)\n    return len(free)",
        },
        [tr("Sort by start; the heap's top is the room that frees up first.", "Отсортируйте по началу; вершина кучи — зал, который освободится первым.", "დაალაგეთ დაწყებით; გროვის წვერო ის დარბაზია, რომელიც პირველი გათავისუფლდება.")],
        tr("The heap never holds more rooms than events running at once, so its final size is the answer.", "Куча никогда не держит больше залов, чем событий в один момент, поэтому её итоговый размер — ответ.", "გროვა არასოდეს ინახავს ერთდროულ მოვლენებზე მეტ დარბაზს, ამიტომ მისი საბოლოო ზომა პასუხია."),
      ),
      mcq(
        "interval-scheduling-2",
        "intermediate",
        tr("A lower bound on the rooms needed is…", "Нижняя граница числа нужных залов —", "საჭირო დარბაზების ქვედა ზღვარია…"),
        [[tr("the number of events", "число событий", "მოვლენების რაოდენობა")], [tr("the maximum number of events overlapping at any moment", "максимальное число событий, пересекающихся в какой-либо момент", "ნებისმიერ მომენტში ერთდროული მოვლენების მაქსიმუმი"), true], [tr("the longest event's duration", "длительность самого длинного события", "ყველაზე გრძელი მოვლენის ხანგრძლივობა")], [tr("log₂ of the number of events", "log₂ от числа событий", "მოვლენების რაოდენობის log₂")]],
        [tr("Events happening at the same instant need different rooms.", "События в один момент требуют разных залов.", "ერთ მომენტში მიმდინარე მოვლენებს სხვადასხვა დარბაზი სჭირდება.")],
        tr("The greedy algorithm meets this lower bound exactly, which proves it optimal.", "Жадный алгоритм достигает этой нижней границы, что доказывает его оптимальность.", "ხარბი ალგორითმი ზუსტად ამ ქვედა ზღვარს აღწევს, რაც მის ოპტიმალურობას ამტკიცებს."),
      ),
    ],
  },
  {
    id: "huffman",
    area: "algorithms",
    group: "greedy",
    title: tr("Huffman coding", "Код Хаффмана", "ჰაფმანის კოდირება"),
    summary: tr("Optimal prefix codes: frequent symbols get short bit strings. Used in ZIP, JPEG, MP3.", "Оптимальные префиксные коды: частые символы получают короткие коды. Используется в ZIP, JPEG, MP3.", "ოპტიმალური პრეფიქსული კოდები: ხშირ სიმბოლოებს მოკლე ბიტური სტრიქონები ერგება. გამოიყენება ZIP-ში, JPEG-ში, MP3-ში."),
    prereqs: ["priority-queues", "trees"],
    minutes: 14,
    body: [
      P(
        "Huffman repeatedly merges the two least frequent symbols into a new node whose weight is their sum, until one tree remains. Left edges are 0, right edges are 1; each symbol's code is its path. No code is a prefix of another, so the bit stream decodes unambiguously, and the total length is the minimum possible for those frequencies.",
        "Хаффман многократно объединяет два самых редких символа в новый узел с суммарным весом, пока не останется одно дерево. Левые рёбра — 0, правые — 1; код символа — его путь. Ни один код не является префиксом другого, поэтому поток бит декодируется однозначно, а общая длина минимально возможная для этих частот.",
        "ჰაფმანი განმეორებით აერთიანებს ორ ყველაზე იშვიათ სიმბოლოს ახალ კვანძში მათი ჯამური წონით, სანამ ერთი ხე არ დარჩება. მარცხენა წიბოები 0-ია, მარჯვენა — 1; სიმბოლოს კოდი მისი გზაა. არცერთი კოდი სხვის პრეფიქსი არ არის, ამიტომ ბიტების ნაკადი ცალსახად იშიფრება, ჯამური სიგრძე კი ამ სიხშირეებისთვის მინიმალურია.",
      ),
      VIZ("greedy:huffman"),
      CX([ALL, "O(n log n)", "O(n)"]),
    ],
    exercises: [
      write(
        "huffman-1",
        "advanced",
        tr("Write `huffman_bits(freqs)`: given symbol frequencies, return the total number of bits the Huffman encoding uses (sum of frequency × code length). One symbol alone uses 1 bit per occurrence.", "Напишите `huffman_bits(freqs)`: по частотам символов верните общее число бит кодирования Хаффмана (сумма частота × длина кода). Единственный символ занимает 1 бит на вхождение.", "დაწერეთ `huffman_bits(freqs)`: სიმბოლოების სიხშირეებით დააბრუნეთ ჰაფმანის კოდირების ბიტების ჯამური რაოდენობა (სიხშირე × კოდის სიგრძე). ერთადერთი სიმბოლო 1 ბიტს იკავებს ყოველ შემთხვევაზე."),
        {
          fn: "huffman_bits",
          starter: "import heapq\n\n\ndef huffman_bits(freqs):\n    pass",
          tests: [["{'a': 5, 'b': 9, 'c': 12, 'd': 13, 'e': 16, 'f': 45}", "224"], ["{'x': 7}", "7"], ["{'a': 1, 'b': 1}", "2"]],
          solution: "import heapq\n\n\ndef huffman_bits(freqs):\n    h = list(freqs.values())\n    if len(h) == 1:\n        return h[0]\n    heapq.heapify(h)\n    total = 0\n    while len(h) > 1:\n        a, b = heapq.heappop(h), heapq.heappop(h)\n        total += a + b\n        heapq.heappush(h, a + b)\n    return total",
        },
        [tr("Every merge adds one bit to every symbol below it — so add `a + b` to the total at each merge.", "Каждое слияние добавляет один бит всем символам под ним — поэтому прибавляйте `a + b` к сумме на каждом слиянии.", "ყოველი შერწყმა მის ქვემოთ ყველა სიმბოლოს ერთ ბიტს უმატებს — ამიტომ ყოველ შერწყმაზე ჯამს `a + b` დაუმატეთ.")],
        tr("You do not need the tree itself to know the cost: the sum of all merge weights equals the encoded length.", "Чтобы узнать стоимость, само дерево не нужно: сумма весов всех слияний равна длине кода.", "ღირებულების გასაგებად ხე თავად საჭირო არ არის: ყველა შერწყმის წონების ჯამი კოდის სიგრძის ტოლია."),
      ),
      mcq(
        "huffman-2",
        "intermediate",
        tr("Codes A=0, B=01, C=11. What is wrong?", "Коды A=0, B=01, C=11. Что не так?", "კოდები A=0, B=01, C=11. რა არის არასწორი?"),
        [[tr("A's code is a prefix of B's, so `01` could be B or A followed by something", "Код A — префикс кода B, поэтому `01` может быть B или A с чем-то дальше", "A-ს კოდი B-ს კოდის პრეფიქსია, ამიტომ `01` შეიძლება იყოს B ან A, რასაც რაღაც მოსდევს"), true], [tr("Codes must have equal length", "Коды должны быть одинаковой длины", "კოდები ერთნაირი სიგრძის უნდა იყოს"), false, tr("Variable length is the whole point of Huffman coding.", "Переменная длина — весь смысл кода Хаффмана.", "ცვლადი სიგრძე ჰაფმანის კოდის მთელი აზრია.")], [tr("C should be 10", "C должен быть 10", "C უნდა იყოს 10")], [tr("Nothing", "Ничего", "არაფერი")]],
        [tr("Try decoding `011`.", "Попробуйте декодировать `011`.", "სცადეთ `011`-ის გაშიფვრა.")],
        tr("Huffman trees put symbols only at leaves, which guarantees the prefix-free property.", "Деревья Хаффмана кладут символы только в листья, что гарантирует беспрефиксность.", "ჰაფმანის ხეები სიმბოლოებს მხოლოდ ფოთლებში სვამს, რაც უპრეფიქსობას უზრუნველყოფს."),
      ),
    ],
  },
  {
    id: "n-queens",
    area: "algorithms",
    group: "backtracking",
    title: tr("N-Queens", "Задача о ферзях", "N ლაზიერის ამოცანა"),
    summary: tr("Place N queens so none attack each other: try, check, undo.", "Расставить N ферзей так, чтобы никто никого не бил: попробовать, проверить, отменить.", "N ლაზიერის ისე განლაგება, რომ ერთმანეთს არ უტევდნენ: ცდა, შემოწმება, გაუქმება."),
    prereqs: ["recursion"],
    minutes: 14,
    body: [
      P(
        "**Backtracking** builds a solution step by step and abandons a branch the moment it becomes invalid. For N-Queens: place one queen per row; for each column, if it is not attacked, place the queen, recurse to the next row, then remove it (**undo**) and try the next column. Pruning early is what makes it feasible.",
        "**Перебор с возвратом** строит решение шаг за шагом и бросает ветку, как только она становится недопустимой. Для ферзей: ставим по одному в строку; для каждого столбца, если он не под боем, ставим ферзя, рекурсивно переходим к следующей строке, затем убираем его (**отмена**) и пробуем следующий столбец. Ранние отсечения и делают это выполнимым.",
        "**უკუსვლით ძებნა** ამონახსნს ნაბიჯ-ნაბიჯ აგებს და შტოს მაშინვე ტოვებს, როგორც კი ის დაუშვებელი ხდება. ლაზიერებისთვის: თითო სტრიქონში თითოს ვსვამთ; ყოველი სვეტისთვის, თუ ის შეტევის ქვეშ არ არის, ვსვამთ, რეკურსიულად შემდეგ სტრიქონზე გადავდივართ, შემდეგ ვიღებთ (**გაუქმება**) და შემდეგ სვეტს ვცდით. ადრეული მოკვეთა ხდის ამას შესაძლებელს.",
      ),
      VIZ("bt:queens"),
      CODE(`
def solve(n, row=0, cols=set(), d1=set(), d2=set()):
    if row == n:
        return 1
    count = 0
    for c in range(n):
        if c in cols or row - c in d1 or row + c in d2:
            continue                      # attacked: prune
        cols.add(c); d1.add(row - c); d2.add(row + c)
        count += solve(n, row + 1, cols, d1, d2)
        cols.remove(c); d1.remove(row - c); d2.remove(row + c)   # undo
    return count
`),
      CX([tr("Worst case", "Худший случай", "უარესი შემთხვევა"), "O(n!)", "O(n)"]),
    ],
    exercises: [
      write(
        "n-queens-1",
        "advanced",
        tr("Write `queens(n)` returning the number of ways to place n non-attacking queens on an n × n board.", "Напишите `queens(n)`, возвращающую число способов расставить n не бьющих друг друга ферзей на доске n × n.", "დაწერეთ `queens(n)`, რომელიც n × n დაფაზე n ერთმანეთის არშემტევი ლაზიერის განლაგების გზების რაოდენობას აბრუნებს."),
        {
          fn: "queens",
          starter: "def queens(n):\n    pass",
          tests: [["1", "1"], ["4", "2"], ["6", "4"], ["8", "92"]],
          solution: "def queens(n):\n    cols, d1, d2 = set(), set(), set()\n\n    def place(row):\n        if row == n:\n            return 1\n        total = 0\n        for c in range(n):\n            if c in cols or row - c in d1 or row + c in d2:\n                continue\n            cols.add(c); d1.add(row - c); d2.add(row + c)\n            total += place(row + 1)\n            cols.remove(c); d1.remove(row - c); d2.remove(row + c)\n        return total\n\n    return place(0)",
        },
        [tr("Cells on one diagonal share `row - col`; on the other, `row + col`.", "Клетки одной диагонали имеют общий `row - col`; другой — `row + col`.", "ერთი დიაგონალის უჯრებს საერთო `row - col` აქვს; მეორისას — `row + col`."), tr("Always undo what you added before trying the next column.", "Всегда отменяйте добавленное перед следующим столбцом.", "შემდეგი სვეტის ცდამდე ყოველთვის გააუქმეთ დამატებული.")],
        tr("Sets make each attack check O(1). Without the undo step, earlier choices would leak into other branches.", "Множества делают каждую проверку O(1). Без отмены прежние выборы просочились бы в другие ветки.", "სიმრავლეები ყოველ შემოწმებას O(1)-ად აქცევს. გაუქმების გარეშე წინა არჩევანი სხვა შტოებში გაჟონავდა."),
      ),
      order(
        "n-queens-2",
        "beginner",
        tr("Order the steps of one backtracking call.", "Расположите шаги одного вызова перебора с возвратом.", "დაალაგეთ უკუსვლით ძებნის ერთი გამოძახების ნაბიჯები."),
        [
          tr("If the solution is complete, record it", "Если решение готово, записать его", "თუ ამონახსნი მზადაა, ჩაწერა"),
          tr("For each candidate choice, check it is allowed", "Для каждого варианта проверить, допустим ли он", "ყოველი ვარიანტისთვის შემოწმება, დასაშვებია თუ არა"),
          tr("Make the choice", "Сделать выбор", "არჩევანის გაკეთება"),
          tr("Recurse to the next step", "Рекурсивно перейти к следующему шагу", "რეკურსიულად შემდეგ ნაბიჯზე გადასვლა"),
          tr("Undo the choice", "Отменить выбор", "არჩევანის გაუქმება"),
        ],
        [tr("Choose, explore, unchoose.", "Выбрать, исследовать, отменить.", "აირჩიე, გამოიკვლიე, გააუქმე.")],
        tr("Every backtracking algorithm follows choose → explore → unchoose, with a base case at the top.", "Любой перебор с возвратом следует схеме выбрать → исследовать → отменить, с базовым случаем в начале.", "ყოველი უკუსვლით ძებნა მიჰყვება სქემას აირჩიე → გამოიკვლიე → გააუქმე, ბაზური შემთხვევით დასაწყისში."),
      ),
    ],
  },
  {
    id: "sudoku",
    area: "algorithms",
    group: "backtracking",
    title: tr("Sudoku solver", "Решатель судоку", "სუდოკუს ამომხსნელი"),
    summary: tr("Fill empty cells one at a time, backing up when no digit fits.", "Заполнять пустые клетки по одной и откатываться, когда ни одна цифра не подходит.", "ცარიელი უჯრების სათითაოდ შევსება და უკან დაბრუნება, როცა არცერთი ციფრი არ ერგება."),
    prereqs: ["n-queens"],
    minutes: 12,
    body: [
      P(
        "Find an empty cell, try digits 1–9 that do not clash with its row, column and 3 × 3 box, and recurse. If no digit works, return and let the previous cell try its next digit. Choosing the cell with the **fewest candidates** first prunes the search dramatically — the same idea constraint solvers use for timetables.",
        "Найдите пустую клетку, пробуйте цифры 1–9, не конфликтующие со строкой, столбцом и блоком 3 × 3, и рекурсивно продолжайте. Если ни одна не подходит, вернитесь и дайте предыдущей клетке попробовать следующую цифру. Выбор клетки с **наименьшим числом вариантов** резко сокращает поиск — ту же идею используют решатели ограничений для расписаний.",
        "იპოვეთ ცარიელი უჯრა, სცადეთ ციფრები 1–9, რომლებიც სტრიქონს, სვეტს და 3 × 3 ბლოკს არ ეწინააღმდეგება, და რეკურსიულად გააგრძელეთ. თუ არცერთი არ ერგება, დაბრუნდით და წინა უჯრას მისცეთ შემდეგი ციფრის ცდის საშუალება. **უმცირესი ვარიანტების** უჯრის არჩევა ძებნას მკვეთრად ამცირებს — იმავე იდეას იყენებენ შეზღუდვების ამომხსნელები განრიგებისთვის.",
      ),
      VIZ("bt:sudoku"),
    ],
    exercises: [
      write(
        "sudoku-1",
        "expert",
        tr("Write `solve4(grid)` for a 4 × 4 sudoku (digits 1–4, 2 × 2 boxes, 0 = empty). Return the solved grid.", "Напишите `solve4(grid)` для судоку 4 × 4 (цифры 1–4, блоки 2 × 2, 0 — пусто). Верните решённую сетку.", "დაწერეთ `solve4(grid)` 4 × 4 სუდოკუსთვის (ციფრები 1–4, ბლოკები 2 × 2, 0 — ცარიელი). დააბრუნეთ ამოხსნილი ბადე."),
        {
          fn: "solve4",
          starter: "def solve4(grid):\n    pass",
          tests: [["[[1, 0, 0, 0], [0, 0, 3, 0], [0, 4, 0, 0], [0, 0, 0, 2]]", "[[1, 3, 2, 4], [4, 2, 3, 1], [2, 4, 1, 3], [3, 1, 4, 2]]"], ["[[0, 2, 0, 4], [3, 0, 1, 0], [0, 1, 0, 3], [4, 0, 2, 0]]", "[[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]]"]],
          solution: "def solve4(grid):\n    g = [row[:] for row in grid]\n\n    def ok(r, c, d):\n        if d in g[r] or any(g[i][c] == d for i in range(4)):\n            return False\n        br, bc = r - r % 2, c - c % 2\n        return all(g[i][j] != d for i in range(br, br + 2) for j in range(bc, bc + 2))\n\n    def fill():\n        for r in range(4):\n            for c in range(4):\n                if g[r][c] == 0:\n                    for d in range(1, 5):\n                        if ok(r, c, d):\n                            g[r][c] = d\n                            if fill():\n                                return True\n                            g[r][c] = 0\n                    return False\n        return True\n\n    fill()\n    return g",
        },
        [tr("Find the first empty cell; if there is none, the puzzle is solved.", "Найдите первую пустую клетку; если её нет, головоломка решена.", "იპოვეთ პირველი ცარიელი უჯრა; თუ არ არის, თავსატეხი ამოხსნილია."), tr("If no digit fits that cell, return `False` so the caller undoes its choice.", "Если ни одна цифра не подходит, верните `False`, чтобы вызывающий отменил свой выбор.", "თუ არცერთი ციფრი არ ერგება, დააბრუნეთ `False`, რომ გამომძახებელმა თავისი არჩევანი გააუქმოს.")],
        tr("The `return False` after the digit loop is the backtrack: this cell is impossible under the earlier choices.", "`return False` после перебора цифр — это возврат: при прежних выборах эта клетка невозможна.", "`return False` ციფრების გადარჩევის შემდეგ უკუსვლაა: წინა არჩევანის პირობებში ეს უჯრა შეუძლებელია."),
      ),
      mcq(
        "sudoku-2",
        "intermediate",
        tr("Which heuristic speeds up a sudoku solver the most?", "Какая эвристика сильнее всего ускоряет решатель судоку?", "რომელი ევრისტიკა აჩქარებს სუდოკუს ამომხსნელს ყველაზე მეტად?"),
        [[tr("Fill cells left to right", "Заполнять клетки слева направо", "უჯრების მარცხნიდან მარჯვნივ შევსება")], [tr("Fill the cell with the fewest possible digits first", "Сначала заполнять клетку с наименьшим числом возможных цифр", "ჯერ უმცირესი შესაძლო ციფრების უჯრის შევსება"), true], [tr("Try digits in random order", "Пробовать цифры в случайном порядке", "ციფრების შემთხვევითი წესრიგით ცდა")], [tr("Start with 9 instead of 1", "Начинать с 9, а не с 1", "9-ით დაწყება 1-ის ნაცვლად"), false, tr("Digit order barely matters; branching factor does.", "Порядок цифр почти не важен; важна ветвистость.", "ციფრების წესრიგს თითქმის მნიშვნელობა არ აქვს; განშტოება მნიშვნელოვანია.")]],
        [tr("A cell with one option has no branching at all.", "У клетки с одним вариантом вообще нет ветвления.", "ერთი ვარიანტის უჯრას განშტოება საერთოდ არ აქვს.")],
        tr("\"Most constrained variable first\" keeps the search tree narrow and detects dead ends early.", "«Сначала самая ограниченная переменная» держит дерево поиска узким и рано находит тупики.", "„ჯერ ყველაზე შეზღუდული ცვლადი“ ძებნის ხეს ვიწროდ ინარჩუნებს და ჩიხებს ადრე პოულობს."),
      ),
    ],
  },
  {
    id: "maze",
    area: "algorithms",
    group: "backtracking",
    title: tr("Maze solving", "Прохождение лабиринта", "ლაბირინთის გავლა"),
    summary: tr("Backtracking finds a path; BFS finds the shortest one.", "Перебор с возвратом находит путь; BFS — кратчайший.", "უკუსვლით ძებნა გზას პოულობს; BFS — უმოკლესს."),
    prereqs: ["dfs", "bfs"],
    minutes: 10,
    body: [
      P(
        "Backtracking through a maze is DFS: walk forward, mark cells on the current path, and step back at dead ends. It finds **a** path quickly but not necessarily the shortest. For the shortest route (evacuation plans, game AI) use BFS, or A* with a distance heuristic.",
        "Проход лабиринта с возвратом — это DFS: идём вперёд, отмечаем клетки текущего пути и отступаем в тупиках. Он быстро находит **какой-то** путь, но не обязательно кратчайший. Для кратчайшего маршрута (планы эвакуации, ИИ в играх) используйте BFS или A* с эвристикой расстояния.",
        "ლაბირინთის უკუსვლით გავლა DFS-ია: წინ მივდივართ, მიმდინარე გზის უჯრებს ვნიშნავთ და ჩიხებში უკან ვბრუნდებით. ის სწრაფად პოულობს **რაიმე** გზას, მაგრამ არა აუცილებლად უმოკლესს. უმოკლესი მარშრუტისთვის (ევაკუაციის გეგმები, თამაშების AI) გამოიყენეთ BFS ან A* მანძილის ევრისტიკით.",
      ),
      VIZ("bt:maze"),
    ],
    exercises: [
      write(
        "maze-1",
        "intermediate",
        tr("Write `escape(maze)`: `maze` is a list of strings with `#` walls, `S` start and `E` exit. Return the length (steps) of the shortest path, or -1.", "Напишите `escape(maze)`: `maze` — список строк, `#` — стены, `S` — старт, `E` — выход. Верните длину кратчайшего пути (шаги) или -1.", "დაწერეთ `escape(maze)`: `maze` სტრიქონების სიაა, `#` — კედლები, `S` — დასაწყისი, `E` — გასასვლელი. დააბრუნეთ უმოკლესი გზის სიგრძე (ნაბიჯები) ან -1."),
        {
          fn: "escape",
          starter: "from collections import deque\n\n\ndef escape(maze):\n    pass",
          tests: [["['S.#', '..#', '#.E']", "4"], ["['S#E']", "-1"], ["['SE']", "1"]],
          solution: "from collections import deque\n\n\ndef escape(maze):\n    rows, cols = len(maze), len(maze[0])\n    start = next((r, c) for r in range(rows) for c in range(cols) if maze[r][c] == 'S')\n    dist = {start: 0}\n    q = deque([start])\n    while q:\n        r, c = q.popleft()\n        if maze[r][c] == 'E':\n            return dist[(r, c)]\n        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):\n            if 0 <= nr < rows and 0 <= nc < cols and maze[nr][nc] != '#' and (nr, nc) not in dist:\n                dist[(nr, nc)] = dist[(r, c)] + 1\n                q.append((nr, nc))\n    return -1",
        },
        [tr("Shortest means BFS, not backtracking.", "«Кратчайший» значит BFS, а не перебор с возвратом.", "„უმოკლესი“ ნიშნავს BFS-ს და არა უკუსვლით ძებნას.")],
        tr("BFS explores the maze in rings of equal distance, so the first time it touches `E` the path is shortest.", "BFS обходит лабиринт кольцами равного расстояния, поэтому, впервые коснувшись `E`, путь кратчайший.", "BFS ლაბირინთს თანაბარი მანძილის რგოლებით ათვალიერებს, ამიტომ `E`-სთან პირველად შეხებისას გზა უმოკლესია."),
      ),
      mcq(
        "maze-2",
        "beginner",
        tr("Why must a maze search mark visited cells?", "Зачем при поиске в лабиринте отмечать посещённые клетки?", "რატომ უნდა მოინიშნოს ლაბირინთში ძებნისას მონახულებული უჯრები?"),
        [[tr("To avoid walking in circles forever", "Чтобы не ходить по кругу вечно", "რომ სამუდამოდ წრეზე არ იაროს"), true], [tr("To draw the maze", "Чтобы нарисовать лабиринт", "ლაბირინთის დასახატად")], [tr("It is optional", "Это необязательно", "ეს არასავალდებულოა"), false, tr("Any maze with a loop would trap the search.", "Любой лабиринт с петлёй поймает поиск.", "ნებისმიერი ლაბირინთი მარყუჟით ძებნას ჩაკეტავს.")], [tr("To save memory", "Чтобы сэкономить память", "მეხსიერების დასაზოგად")]],
        [tr("What if two corridors connect in a loop?", "А если два коридора образуют петлю?", "რა მოხდება, თუ ორი დერეფანი მარყუჟს ქმნის?")],
        tr("Mazes are graphs with cycles; marking visited cells guarantees each cell is processed once.", "Лабиринты — графы с циклами; отметки гарантируют, что каждая клетка обрабатывается один раз.", "ლაბირინთები ციკლებიანი გრაფებია; მონიშვნა უზრუნველყოფს, რომ ყოველი უჯრა ერთხელ დამუშავდეს."),
      ),
    ],
  },
  {
    id: "permutations",
    area: "algorithms",
    group: "backtracking",
    title: tr("Permutations and subsets", "Перестановки и подмножества", "გადანაცვლებები და ქვესიმრავლეები"),
    summary: tr("Generate every ordering or every selection with the same choose–explore–undo pattern.", "Порождать все порядки или все выборки той же схемой выбрать–исследовать–отменить.", "ყველა წესრიგის ან ყველა შერჩევის გენერირება იმავე სქემით: აირჩიე–გამოიკვლიე–გააუქმე."),
    prereqs: ["recursion"],
    minutes: 12,
    body: [
      P(
        "n items have n! orderings and 2ⁿ subsets. Backtracking generates them by building one position at a time. These counts explode quickly (10! = 3,628,800; 2³⁰ ≈ 10⁹), which is why exhaustive search only works for small inputs and why the techniques above matter.",
        "У n элементов n! порядков и 2ⁿ подмножеств. Перебор с возвратом порождает их, строя по одной позиции. Эти числа быстро взрываются (10! = 3 628 800; 2³⁰ ≈ 10⁹), поэтому полный перебор работает лишь на малых входах — и поэтому важны приёмы выше.",
        "n ელემენტს n! წესრიგი და 2ⁿ ქვესიმრავლე აქვს. უკუსვლით ძებნა მათ თითო პოზიციის აგებით ქმნის. ეს რიცხვები სწრაფად ფეთქდება (10! = 3 628 800; 2³⁰ ≈ 10⁹), ამიტომ სრული გადარჩევა მხოლოდ პატარა შესავალზე მუშაობს — და ამიტომაა ზემოთ მოცემული ხერხები მნიშვნელოვანი.",
      ),
      VIZ("bt:perms"),
      RUN(`
def subsets(items):
    out, chosen = [], []
    def go(i):
        if i == len(items):
            out.append(chosen[:])
            return
        go(i + 1)                 # skip items[i]
        chosen.append(items[i])
        go(i + 1)                 # take items[i]
        chosen.pop()              # undo
    go(0)
    return out

print(subsets(["a", "b"]))
`),
      CX([tr("All permutations", "Все перестановки", "ყველა გადანაცვლება"), "O(n · n!)", "O(n)"], [tr("All subsets", "Все подмножества", "ყველა ქვესიმრავლე"), "O(n · 2ⁿ)", "O(n)"]),
    ],
    exercises: [
      write(
        "permutations-1",
        "intermediate",
        tr("Write `perms(s)` returning all orderings of the characters of a string with distinct letters, sorted.", "Напишите `perms(s)`, возвращающую все перестановки символов строки с различными буквами, по алфавиту.", "დაწერეთ `perms(s)`, რომელიც განსხვავებული ასოების სტრიქონის სიმბოლოების ყველა გადანაცვლებას დალაგებულად აბრუნებს."),
        {
          fn: "perms",
          starter: "def perms(s):\n    pass",
          tests: [["'abc'", "['abc', 'acb', 'bac', 'bca', 'cab', 'cba']"], ["'x'", "['x']"], ["''", "['']"]],
          solution: "def perms(s):\n    out, used, path = [], [False] * len(s), []\n\n    def go():\n        if len(path) == len(s):\n            out.append(''.join(path))\n            return\n        for i, ch in enumerate(s):\n            if not used[i]:\n                used[i] = True\n                path.append(ch)\n                go()\n                path.pop()\n                used[i] = False\n\n    go()\n    return sorted(out)",
          forbid: ["itertools", "permutations"],
        },
        [tr("Track which letters are used; append an unused one, recurse, then undo both.", "Отслеживайте использованные буквы; добавьте неиспользованную, рекурсия, затем отмените оба действия.", "თვალი ადევნეთ გამოყენებულ ასოებს; დაამატეთ გამოუყენებელი, რეკურსია, შემდეგ ორივე გააუქმეთ.")],
        tr("The recursion tree has n! leaves, one per ordering. The empty string has exactly one ordering: itself.", "У дерева рекурсии n! листьев, по одному на перестановку. У пустой строки ровно одна перестановка — она сама.", "რეკურსიის ხეს n! ფოთოლი აქვს, თითო გადანაცვლებაზე. ცარიელ სტრიქონს ზუსტად ერთი გადანაცვლება აქვს — თავად ის."),
      ),
      fill(
        "permutations-2",
        "beginner",
        tr("How many subsets does a set of 5 items have? Fill in the number.", "Сколько подмножеств у множества из 5 элементов? Впишите число.", "რამდენი ქვესიმრავლე აქვს 5-ელემენტიან სიმრავლეს? ჩაწერეთ რიცხვი."),
        "subsets_of_5 = ____",
        ["32", "2**5", "2 ** 5"],
        [tr("Each item is either in or out.", "Каждый элемент либо входит, либо нет.", "ყოველი ელემენტი ან შედის, ან არა.")],
        tr("Two choices per item, five items: 2⁵ = 32, including the empty set.", "Два варианта на элемент, пять элементов: 2⁵ = 32, включая пустое множество.", "ორი ვარიანტი ელემენტზე, ხუთი ელემენტი: 2⁵ = 32, ცარიელი სიმრავლის ჩათვლით."),
      ),
    ],
  },
];


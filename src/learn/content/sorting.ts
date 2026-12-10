import type { Topic } from "../types";
import { AVG, BEST, bug, CMP, CODE, CX, fill, mcq, order, P, predict, RUN, TIP, tr, UL, VIZ, WARN, WORST, write } from "./dsl";

export const SORTING: Topic[] = [
  {
    id: "complexity",
    area: "algorithms",
    group: "basics",
    title: tr("Time and space complexity", "Временная и пространственная сложность", "დროითი და სივრცითი სირთულე"),
    summary: tr("Big-O describes how work grows with input size, so you can compare algorithms before running them.", "O-большое описывает, как растёт работа с размером входа, чтобы сравнивать алгоритмы до запуска.", "დიდი O აღწერს, როგორ იზრდება სამუშაო შესავლის ზომასთან ერთად, რომ ალგორითმები გაშვებამდე შეადაროთ."),
    prereqs: ["loops", "functions"],
    minutes: 16,
    body: [
      P(
        "Timing code in seconds depends on the laptop. Instead we count **basic steps** as a function of the input size n and keep only the fastest-growing term: `3n² + 5n + 7` becomes **O(n²)**. Constants and small terms stop mattering once n is large.",
        "Время в секундах зависит от ноутбука. Поэтому считают **элементарные шаги** как функцию размера входа n и оставляют только самый быстрорастущий член: `3n² + 5n + 7` превращается в **O(n²)**. При больших n константы и мелкие члены перестают иметь значение.",
        "კოდის დრო წამებში ლეპტოპზეა დამოკიდებული. ამიტომ ითვლიან **ელემენტარულ ნაბიჯებს** შესავლის ზომის n-ის ფუნქციად და მხოლოდ ყველაზე სწრაფად მზარდ წევრს ტოვებენ: `3n² + 5n + 7` ხდება **O(n²)**. დიდი n-ისას მუდმივებს და პატარა წევრებს მნიშვნელობა აღარ აქვს.",
      ),
      CMP(
        [tr("Class", "Класс", "კლასი"), tr("Example", "Пример", "მაგალითი"), tr("n = 1,000,000", "n = 1 000 000", "n = 1 000 000")],
        [tr("O(1)", "O(1)", "O(1)"), tr("Index an array, dict lookup", "Индекс массива, поиск в словаре", "მასივის ინდექსი, ლექსიკონში ძებნა"), tr("1 step", "1 шаг", "1 ნაბიჯი")],
        [tr("O(log n)", "O(log n)", "O(log n)"), tr("Binary search", "Двоичный поиск", "ორობითი ძებნა"), tr("~20 steps", "~20 шагов", "~20 ნაბიჯი")],
        [tr("O(n)", "O(n)", "O(n)"), tr("One loop over the data", "Один цикл по данным", "ერთი ციკლი მონაცემებზე"), tr("10⁶ steps", "10⁶ шагов", "10⁶ ნაბიჯი")],
        [tr("O(n log n)", "O(n log n)", "O(n log n)"), tr("Merge sort, heap sort", "Сортировка слиянием, пирамидальная", "შერწყმით, გროვით დალაგება"), tr("~2·10⁷ steps", "~2·10⁷ шагов", "~2·10⁷ ნაბიჯი")],
        [tr("O(n²)", "O(n²)", "O(n²)"), tr("Two nested loops", "Два вложенных цикла", "ორი ჩადგმული ციკლი"), tr("10¹² steps — hours", "10¹² шагов — часы", "10¹² ნაბიჯი — საათები")],
        [tr("O(2ⁿ)", "O(2ⁿ)", "O(2ⁿ)"), tr("All subsets", "Все подмножества", "ყველა ქვესიმრავლე"), tr("never finishes", "не завершится", "არასოდეს დამთავრდება")],
      ),
      UL(
        tr("**Best, average, worst case**: the same algorithm can behave differently on different inputs (quick sort is O(n log n) on average, O(n²) at worst).", "**Лучший, средний, худший случай**: один алгоритм ведёт себя по-разному на разных входах (быстрая сортировка в среднем O(n log n), в худшем O(n²)).", "**საუკეთესო, საშუალო, უარესი შემთხვევა**: ერთი ალგორითმი სხვადასხვა შესავალზე სხვადასხვაგვარად იქცევა (სწრაფი დალაგება საშუალოდ O(n log n)-ია, უარესში O(n²))."),
        tr("**Space complexity** counts extra memory the same way: merge sort needs O(n) extra, heap sort O(1).", "**Пространственная сложность** так же считает дополнительную память: сортировке слиянием нужно O(n), пирамидальной — O(1).", "**სივრცითი სირთულე** დამატებით მეხსიერებას ასევე ითვლის: შერწყმით დალაგებას O(n) სჭირდება, გროვით — O(1)."),
        tr("**Amortized** cost averages over a sequence: one append to a full list is O(n), but n appends are O(n) in total.", "**Амортизированная** стоимость усредняется по последовательности: одно добавление в полный список — O(n), но n добавлений вместе — O(n).", "**ამორტიზებული** ღირებულება მიმდევრობაზე საშუალოვდება: სავსე სიაში ერთი დამატება O(n)-ია, მაგრამ n დამატება ჯამში O(n)-ია."),
      ),
      RUN(`
def count_pairs(xs):
    steps = 0
    for i in range(len(xs)):
        for j in range(i + 1, len(xs)):
            steps += 1
    return steps

print(count_pairs(list(range(6))))
`, tr("Two nested loops over 6 items take 15 steps: n(n−1)/2, which is O(n²).", "Два вложенных цикла по 6 элементам — 15 шагов: n(n−1)/2, то есть O(n²).", "6 ელემენტზე ორ ჩადგმულ ციკლს 15 ნაბიჯი სჭირდება: n(n−1)/2, ანუ O(n²).")),
    ],
    exercises: [
      mcq(
        "complexity-1",
        "beginner",
        tr("What is the complexity of this function?", "Какова сложность этой функции?", "რა სირთულისაა ეს ფუნქცია?"),
        [["O(n)"], ["O(log n)", true], ["O(n log n)"], ["O(1)", false, tr("The loop runs more times for larger n.", "Цикл выполняется больше раз при большем n.", "ციკლი დიდი n-ისთვის მეტჯერ სრულდება.")]],
        [tr("How many times can you halve n before reaching 1?", "Сколько раз можно разделить n пополам до 1?", "რამდენჯერ შეიძლება n-ის განახევრება 1-მდე?")],
        tr("n is halved each iteration, so the loop runs about log₂ n times.", "n делится пополам на каждой итерации, поэтому цикл выполняется около log₂ n раз.", "n ყოველ იტერაციაზე ნახევრდება, ამიტომ ციკლი დაახლოებით log₂ n-ჯერ სრულდება."),
        "def f(n):\n    steps = 0\n    while n > 1:\n        n //= 2\n        steps += 1\n    return steps",
      ),
      mcq(
        "complexity-2",
        "intermediate",
        tr("A function loops over a list and inside the loop calls `x in other_list`. Both lists have n items. What is the complexity, and how do you fix it?", "Функция проходит по списку и внутри цикла вызывает `x in other_list`. В обоих списках n элементов. Какова сложность и как её улучшить?", "ფუნქცია სიაზე გადის და ციკლის შიგნით იძახებს `x in other_list`-ს. ორივე სიაში n ელემენტია. რა სირთულეა და როგორ გავაუმჯობესოთ?"),
        [
          [tr("O(n); nothing to fix", "O(n); улучшать нечего", "O(n); გასაუმჯობესებელი არაფერია"), false, tr("`in` on a list scans it: that is a hidden inner loop.", "`in` по списку просматривает его: это скрытый вложенный цикл.", "`in` სიაზე მას ათვალიერებს: ეს დამალული შიდა ციკლია.")],
          [tr("O(n²); convert `other_list` to a set first, making it O(n)", "O(n²); сначала превратить `other_list` в множество — станет O(n)", "O(n²); ჯერ `other_list` სიმრავლედ გადააქციეთ — გახდება O(n)"), true],
          [tr("O(n log n); sort both lists", "O(n log n); отсортировать оба списка", "O(n log n); ორივე სიის დალაგება")],
          [tr("O(2ⁿ); use recursion", "O(2ⁿ); использовать рекурсию", "O(2ⁿ); რეკურსიის გამოყენება")],
        ],
        [tr("What does `in` cost on a list? On a set?", "Сколько стоит `in` для списка? А для множества?", "რა ღირს `in` სიაზე? სიმრავლეზე?")],
        tr("n iterations × O(n) scan = O(n²). Building a set is O(n) once, and each lookup becomes O(1).", "n итераций × просмотр O(n) = O(n²). Построение множества — один раз O(n), а каждый поиск становится O(1).", "n იტერაცია × O(n) დათვალიერება = O(n²). სიმრავლის აგება ერთხელ O(n)-ია და ყოველი ძებნა O(1) ხდება."),
      ),
      order(
        "complexity-3",
        "beginner",
        tr("Order these from slowest to fastest growth.", "Расположите от самого медленного роста к самому быстрому.", "დაალაგეთ ყველაზე ნელი ზრდიდან ყველაზე სწრაფამდე."),
        [tr("O(1)", "O(1)", "O(1)"), tr("O(log n)", "O(log n)", "O(log n)"), tr("O(n)", "O(n)", "O(n)"), tr("O(n log n)", "O(n log n)", "O(n log n)"), tr("O(n²)", "O(n²)", "O(n²)"), tr("O(2ⁿ)", "O(2ⁿ)", "O(2ⁿ)")],
        [tr("Plug in n = 1,000 and compare.", "Подставьте n = 1000 и сравните.", "ჩასვით n = 1000 და შეადარეთ.")],
        tr("Constant, logarithmic, linear, linearithmic, quadratic, exponential.", "Константа, логарифм, линейная, линейно-логарифмическая, квадратичная, экспоненциальная.", "მუდმივი, ლოგარითმული, წრფივი, წრფივ-ლოგარითმული, კვადრატული, ექსპონენციალური."),
      ),
    ],
  },
  {
    id: "bubble-sort",
    area: "algorithms",
    group: "sorting",
    title: tr("Bubble sort", "Сортировка пузырьком", "ბუშტულით დალაგება"),
    summary: tr("Swap neighbours that are out of order until a full pass makes no swaps.", "Менять местами соседей в неправильном порядке, пока проход не обойдётся без обменов.", "არასწორი წესრიგის მეზობლების გაცვლა, სანამ გავლა გაცვლების გარეშე არ ჩაივლის."),
    prereqs: ["arrays", "complexity"],
    minutes: 10,
    body: [
      P(
        "Bubble sort walks the list comparing each pair of neighbours and swaps them if the left one is larger. After the first pass the largest item has \"bubbled\" to the end; after k passes the last k items are final. If a pass makes no swaps, the list is sorted and we can stop early.",
        "Сортировка пузырьком проходит по списку, сравнивая соседей, и меняет их местами, если левый больше. После первого прохода наибольший элемент «всплывает» в конец; после k проходов последние k элементов на месте. Если проход обошёлся без обменов, список отсортирован и можно остановиться.",
        "ბუშტულით დალაგება სიას გადის, მეზობლებს ადარებს და ცვლის, თუ მარცხენა მეტია. პირველი გავლის შემდეგ უდიდესი ელემენტი ბოლოში „ამოტივტივდება“; k გავლის შემდეგ ბოლო k ელემენტი ადგილზეა. თუ გავლა გაცვლების გარეშე ჩაიარა, სია დალაგებულია და შეიძლება გაჩერება.",
      ),
      VIZ("sort:bubble"),
      CX([BEST, "O(n)", "O(1)"], [AVG, "O(n²)", "O(1)"], [WORST, "O(n²)", "O(1)"]),
      TIP(
        "Bubble sort is for learning, not production. Its only practical strength is detecting an already-sorted list in one pass.",
        "Пузырёк — для обучения, а не для продакшена. Его единственное практическое достоинство — за один проход определить, что список уже отсортирован.",
        "ბუშტულა სწავლისთვისაა და არა წარმოებისთვის. მისი ერთადერთი პრაქტიკული ღირსებაა ერთი გავლით იმის დადგენა, რომ სია უკვე დალაგებულია.",
      ),
    ],
    exercises: [
      write(
        "bubble-sort-1",
        "beginner",
        tr("Write `bubble(xs)` that sorts a copy with bubble sort and returns `[sorted_list, passes]`, where `passes` counts full passes including the final pass with no swaps.", "Напишите `bubble(xs)`: отсортируйте копию пузырьком и верните `[sorted_list, passes]`, где `passes` — число полных проходов, включая последний без обменов.", "დაწერეთ `bubble(xs)`: ასლი ბუშტულით დაალაგეთ და დააბრუნეთ `[sorted_list, passes]`, სადაც `passes` სრული გავლების რაოდენობაა, ბოლო გაცვლების გარეშე გავლის ჩათვლით."),
        {
          fn: "bubble",
          starter: "def bubble(xs):\n    a = list(xs)\n    passes = 0\n    # your code\n    return [a, passes]",
          tests: [["[3, 1, 2]", "[[1, 2, 3], 2]"], ["[1, 2, 3]", "[[1, 2, 3], 1]"], ["[3, 2, 1]", "[[1, 2, 3], 3]"], ["[]", "[[], 1]"]],
          solution: "def bubble(xs):\n    a = list(xs)\n    passes = 0\n    swapped = True\n    while swapped:\n        swapped = False\n        passes += 1\n        for i in range(len(a) - 1):\n            if a[i] > a[i + 1]:\n                a[i], a[i + 1] = a[i + 1], a[i]\n                swapped = True\n    return [a, passes]",
          forbid: ["sorted", "sort"],
        },
        [tr("Loop while the previous pass swapped something.", "Повторяйте, пока предыдущий проход что-то менял.", "გაიმეორეთ, სანამ წინა გავლამ რამე შეცვალა."), tr("Swap with `a[i], a[i+1] = a[i+1], a[i]`.", "Обмен: `a[i], a[i+1] = a[i+1], a[i]`.", "გაცვლა: `a[i], a[i+1] = a[i+1], a[i]`.")],
        tr("A sorted list needs one pass (best case O(n)); a reversed one needs n passes (O(n²)).", "Отсортированному списку нужен один проход (лучший случай O(n)); обратному — n проходов (O(n²)).", "დალაგებულ სიას ერთი გავლა სჭირდება (საუკეთესო შემთხვევა O(n)); შებრუნებულს — n გავლა (O(n²))."),
      ),
      mcq(
        "bubble-sort-2",
        "beginner",
        tr("After the first full pass of bubble sort on `[5, 1, 4, 2, 8]`, what is guaranteed?", "Что гарантировано после первого полного прохода пузырька по `[5, 1, 4, 2, 8]`?", "რა არის გარანტირებული `[5, 1, 4, 2, 8]`-ზე ბუშტულის პირველი სრული გავლის შემდეგ?"),
        [[tr("The smallest item is first", "Наименьший элемент первый", "უმცირესი ელემენტი პირველია"), false, tr("Small items move left only one step per pass.", "Маленькие элементы сдвигаются влево лишь на шаг за проход.", "პატარა ელემენტები ყოველ გავლაზე მხოლოდ ერთი ნაბიჯით მოძრაობს მარცხნივ.")], [tr("The largest item is last", "Наибольший элемент последний", "უდიდესი ელემენტი ბოლოა"), true], [tr("The list is sorted", "Список отсортирован", "სია დალაგებულია")], [tr("Nothing", "Ничего", "არაფერი")]],
        [tr("Follow where 8 — or any maximum — travels during one pass.", "Проследите, куда движется 8 — или любой максимум — за один проход.", "მიჰყევით, სად მიდის 8 — ან ნებისმიერი მაქსიმუმი — ერთ გავლაში.")],
        tr("Once the maximum is reached, it wins every comparison and is carried to the end.", "Когда проход доходит до максимума, тот выигрывает каждое сравнение и уносится в конец.", "როცა გავლა მაქსიმუმამდე მიდის, ის ყოველ შედარებას იგებს და ბოლოში გადადის."),
      ),
    ],
  },
  {
    id: "selection-sort",
    area: "algorithms",
    group: "sorting",
    title: tr("Selection sort", "Сортировка выбором", "არჩევით დალაგება"),
    summary: tr("Repeatedly select the minimum of the unsorted part and swap it into place.", "Многократно выбирать минимум неотсортированной части и ставить его на место.", "დაულაგებელი ნაწილის მინიმუმის განმეორებით არჩევა და ადგილზე ჩასმა."),
    prereqs: ["arrays", "complexity"],
    minutes: 8,
    body: [
      P(
        "Selection sort splits the list into a sorted prefix and an unsorted rest. Each round it scans the rest for the minimum and swaps it to the front of the rest. It always does n(n−1)/2 comparisons, but only n−1 swaps — useful when writing memory is expensive.",
        "Сортировка выбором делит список на отсортированное начало и неотсортированный остаток. Каждый раунд она ищет минимум в остатке и ставит его в начало остатка. Сравнений всегда n(n−1)/2, а обменов лишь n−1 — полезно, когда запись в память дорогая.",
        "არჩევით დალაგება სიას დალაგებულ დასაწყისად და დაულაგებელ ნაშთად ყოფს. ყოველ რაუნდში ნაშთში მინიმუმს ეძებს და ნაშთის დასაწყისში სვამს. შედარება ყოველთვის n(n−1)/2-ია, გაცვლა კი მხოლოდ n−1 — სასარგებლოა, როცა მეხსიერებაში ჩაწერა ძვირია.",
      ),
      VIZ("sort:selection"),
      CX([BEST, "O(n²)", "O(1)"], [AVG, "O(n²)", "O(1)"], [WORST, "O(n²)", "O(1)"]),
    ],
    exercises: [
      bug(
        "selection-sort-1",
        "intermediate",
        tr("This selection sort returns wrong results. Which line is wrong?", "Эта сортировка выбором работает неверно. Какая строка ошибочна?", "ეს არჩევით დალაგება არასწორად მუშაობს. რომელი სტრიქონია მცდარი?"),
        `
def selection(a):
    for i in range(len(a)):
        m = i
        for j in range(i + 1, len(a)):
            if a[j] < a[m]:
                m = j
            a[i], a[m] = a[m], a[i]
    return a
`,
        7,
        [tr("Look at the indentation of the swap.", "Посмотрите на отступ строки с обменом.", "შეხედეთ გაცვლის სტრიქონის შეწევას.")],
        tr("The swap is inside the inner loop, so it fires before the minimum is known. Dedent it to run once per outer iteration.", "Обмен находится во внутреннем цикле и срабатывает до того, как минимум найден. Уменьшите отступ, чтобы он выполнялся раз за внешнюю итерацию.", "გაცვლა შიდა ციკლშია და მინიმუმის პოვნამდე სრულდება. შეამცირეთ შეწევა, რომ გარე იტერაციაზე ერთხელ შესრულდეს."),
      ),
      mcq(
        "selection-sort-2",
        "intermediate",
        tr("How many comparisons does selection sort make on an already sorted list of 10 items?", "Сколько сравнений делает сортировка выбором на уже отсортированном списке из 10 элементов?", "რამდენ შედარებას აკეთებს არჩევით დალაგება 10 ელემენტის უკვე დალაგებულ სიაზე?"),
        [["9", false, tr("That would need an early exit, which selection sort does not have.", "Для этого нужен ранний выход, а у сортировки выбором его нет.", "ამისთვის ადრეული გასვლაა საჭირო, არჩევით დალაგებას კი არ აქვს.")], ["45", true], ["100"], ["0"]],
        [tr("Each round scans the whole unsorted rest regardless of order.", "Каждый раунд просматривает весь остаток, каким бы ни был порядок.", "ყოველი რაუნდი მთელ ნაშთს ათვალიერებს, წესრიგის მიუხედავად.")],
        tr("9 + 8 + … + 1 = 45. Selection sort is O(n²) in every case.", "9 + 8 + … + 1 = 45. Сортировка выбором — O(n²) в любом случае.", "9 + 8 + … + 1 = 45. არჩევით დალაგება ყველა შემთხვევაში O(n²)-ია."),
      ),
    ],
  },
  {
    id: "insertion-sort",
    area: "algorithms",
    group: "sorting",
    title: tr("Insertion sort", "Сортировка вставками", "ჩასმით დალაგება"),
    summary: tr("Grow a sorted prefix by inserting each new item in its place, like sorting cards in your hand.", "Наращивать отсортированное начало, вставляя каждый новый элемент на место, как карты в руке.", "დალაგებული დასაწყისის ზრდა ყოველი ახალი ელემენტის ადგილზე ჩასმით, როგორც კარტი ხელში."),
    prereqs: ["arrays", "complexity"],
    minutes: 10,
    body: [
      P(
        "Take items one by one and slide each left past larger items until it fits. On nearly sorted data each item moves only a little, so the algorithm is close to O(n). That is why real libraries (Python's Timsort) use insertion sort for short runs.",
        "Берите элементы по одному и сдвигайте каждый влево мимо больших, пока он не встанет на место. На почти отсортированных данных каждый элемент сдвигается мало, и алгоритм близок к O(n). Поэтому настоящие библиотеки (Timsort в Python) используют вставки для коротких участков.",
        "ელემენტები სათითაოდ აიღეთ და თითოეული მარცხნივ, დიდების გვერდით გადაწიეთ, სანამ ადგილს არ იპოვის. თითქმის დალაგებულ მონაცემებზე ყოველი ელემენტი ცოტას მოძრაობს და ალგორითმი O(n)-ს უახლოვდება. ამიტომ ნამდვილი ბიბლიოთეკები (Python-ის Timsort) მოკლე მონაკვეთებისთვის ჩასმით დალაგებას იყენებს.",
      ),
      VIZ("sort:insertion"),
      CODE(`
def insertion(a):
    for i in range(1, len(a)):
        x, j = a[i], i - 1
        while j >= 0 and a[j] > x:
            a[j + 1] = a[j]     # shift right
            j -= 1
        a[j + 1] = x
    return a
`),
      CX([BEST, "O(n)", "O(1)"], [AVG, "O(n²)", "O(1)"], [WORST, "O(n²)", "O(1)"]),
    ],
    exercises: [
      fill(
        "insertion-sort-1",
        "intermediate",
        tr("Complete the condition that keeps shifting larger items right.", "Допишите условие, которое продолжает сдвигать большие элементы вправо.", "დაასრულეთ პირობა, რომელიც დიდ ელემენტებს მარჯვნივ წევს."),
        "for i in range(1, len(a)):\n    x, j = a[i], i - 1\n    while j >= 0 and ____:\n        a[j + 1] = a[j]\n        j -= 1\n    a[j + 1] = x",
        ["a[j] > x", "x < a[j]"],
        [tr("Keep moving while the item on the left is bigger than `x`.", "Двигайтесь, пока элемент слева больше `x`.", "გააგრძელეთ, სანამ მარცხენა ელემენტი `x`-ზე დიდია.")],
        tr("Using `>` (not `>=`) keeps equal items in their original order, so insertion sort is stable.", "`>` (а не `>=`) сохраняет порядок равных элементов, поэтому сортировка вставками устойчива.", "`>` (და არა `>=`) ტოლი ელემენტების წესრიგს ინარჩუნებს, ამიტომ ჩასმით დალაგება სტაბილურია."),
      ),
      mcq(
        "insertion-sort-2",
        "intermediate",
        tr("A list of 100,000 exam scores is sorted, then 3 new scores are appended. Which algorithm re-sorts it fastest?", "Список из 100 000 оценок отсортирован, потом в конец добавили 3 новые. Какой алгоритм пересортирует быстрее всего?", "100 000 შეფასების სია დალაგებულია, შემდეგ ბოლოში 3 ახალი დაემატა. რომელი ალგორითმი დაალაგებს ყველაზე სწრაფად?"),
        [[tr("Selection sort", "Выбором", "არჩევით"), false, tr("Always O(n²), even on nearly sorted input.", "Всегда O(n²), даже на почти отсортированном входе.", "ყოველთვის O(n²), თითქმის დალაგებულ შესავალზეც.")], [tr("Insertion sort", "Вставками", "ჩასმით"), true], [tr("Quick sort with the first element as pivot", "Быстрая с первым элементом в роли опорного", "სწრაფი პირველი ელემენტით საყრდენად")], [tr("Bubble sort without early exit", "Пузырёк без раннего выхода", "ბუშტულა ადრეული გასვლის გარეშე")]],
        [tr("Count how far each item must move.", "Посчитайте, как далеко должен сдвинуться каждый элемент.", "დაითვალეთ, რამდენად შორს უნდა გადაადგილდეს ყოველი ელემენტი.")],
        tr("Insertion sort costs O(n + number of inversions); 3 misplaced items create few inversions, so it is nearly linear. Quick sort with a first-element pivot is O(n²) on sorted data.", "Сортировка вставками стоит O(n + число инверсий); 3 элемента не на месте дают мало инверсий — почти линейно. Быстрая сортировка с первым опорным на отсортированных данных — O(n²).", "ჩასმით დალაგება ღირს O(n + ინვერსიების რაოდენობა); ადგილს მოკლებული 3 ელემენტი ცოტა ინვერსიას ქმნის — თითქმის წრფივია. სწრაფი დალაგება პირველი საყრდენით დალაგებულ მონაცემებზე O(n²)-ია."),
      ),
    ],
  },
  {
    id: "merge-sort",
    area: "algorithms",
    group: "sorting",
    title: tr("Merge sort", "Сортировка слиянием", "შერწყმით დალაგება"),
    summary: tr("Divide in half, sort each half recursively, merge two sorted halves: always O(n log n).", "Разделить пополам, рекурсивно отсортировать половины, слить две отсортированные: всегда O(n log n).", "შუაზე გაყოფა, ნახევრების რეკურსიული დალაგება, ორი დალაგებულის შერწყმა: ყოველთვის O(n log n)."),
    prereqs: ["recursion", "complexity"],
    minutes: 14,
    body: [
      P(
        "Merge sort is **divide and conquer**: a list of one item is sorted; otherwise split it in half, sort both halves, then **merge** them by repeatedly taking the smaller front item. There are log₂ n levels of splitting and each level merges n items, so the total is **O(n log n)** in every case.",
        "Сортировка слиянием — **разделяй и властвуй**: список из одного элемента отсортирован; иначе разделите его пополам, отсортируйте обе половины и **слейте**, каждый раз беря меньший из первых элементов. Уровней деления log₂ n, на каждом сливается n элементов, итого **O(n log n)** в любом случае.",
        "შერწყმით დალაგება **დაყავი და იბატონე**-ა: ერთელემენტიანი სია დალაგებულია; სხვა შემთხვევაში გაყავით შუაზე, დაალაგეთ ორივე ნახევარი და **შეარწყით**, ყოველ ჯერზე პირველებიდან უმცირესის აღებით. გაყოფის დონე log₂ n-ია, თითოეულზე n ელემენტი ერწყმის, ჯამში **O(n log n)** ყველა შემთხვევაში.",
      ),
      VIZ("sort:merge"),
      RUN(`
def merge_sort(a):
    if len(a) <= 1:
        return a
    mid = len(a) // 2
    left, right = merge_sort(a[:mid]), merge_sort(a[mid:])
    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
    return out + left[i:] + right[j:]

print(merge_sort([5, 2, 4, 1, 3]))
`),
      CX([BEST, "O(n log n)", "O(n)"], [AVG, "O(n log n)", "O(n)"], [WORST, "O(n log n)", "O(n)"]),
      TIP(
        "Merge sort is stable and works on data that does not fit in memory (external sorting): merge sorted chunks from disk.",
        "Сортировка слиянием устойчива и работает с данными, не помещающимися в память (внешняя сортировка): сливайте отсортированные куски с диска.",
        "შერწყმით დალაგება სტაბილურია და მუშაობს მეხსიერებაში ვერ დატეულ მონაცემებზე (გარე დალაგება): შეარწყით დისკიდან დალაგებული ნაწილები.",
      ),
    ],
    exercises: [
      write(
        "merge-sort-1",
        "intermediate",
        tr("Write `merge(a, b)` that merges two sorted lists into one sorted list in O(len(a) + len(b)).", "Напишите `merge(a, b)`, сливающую два отсортированных списка в один за O(len(a) + len(b)).", "დაწერეთ `merge(a, b)`, რომელიც ორ დალაგებულ სიას ერთ დალაგებულად O(len(a) + len(b))-ში აერთიანებს."),
        {
          fn: "merge",
          starter: "def merge(a, b):\n    pass",
          tests: [["[1, 4, 9], [2, 3, 10]", "[1, 2, 3, 4, 9, 10]"], ["[], [1]", "[1]"], ["[1, 1], [1]", "[1, 1, 1]"], ["[5], []", "[5]"]],
          solution: "def merge(a, b):\n    out, i, j = [], 0, 0\n    while i < len(a) and j < len(b):\n        if a[i] <= b[j]:\n            out.append(a[i])\n            i += 1\n        else:\n            out.append(b[j])\n            j += 1\n    return out + a[i:] + b[j:]",
          forbid: ["sorted", "sort", "heapq"],
        },
        [tr("Keep one index per list; append the smaller front item.", "Держите по индексу на список; добавляйте меньший из первых элементов.", "თითო სიაზე თითო ინდექსი გქონდეთ; დაამატეთ პირველებიდან უმცირესი."), tr("When one list runs out, append the rest of the other.", "Когда один список кончится, добавьте остаток другого.", "როცა ერთი სია ამოიწურება, მეორის ნაშთი დაამატეთ.")],
        tr("Each step places one item, so merging is linear. Using `<=` takes from the left list on ties, which keeps the sort stable.", "Каждый шаг ставит один элемент, поэтому слияние линейно. `<=` при равенстве берёт из левого списка, сохраняя устойчивость.", "ყოველი ნაბიჯი ერთ ელემენტს სვამს, ამიტომ შერწყმა წრფივია. `<=` თანაბრობისას მარცხენა სიიდან იღებს და სტაბილურობას ინარჩუნებს."),
      ),
      mcq(
        "merge-sort-2",
        "intermediate",
        tr("Why is merge sort O(n log n) even on the worst input?", "Почему сортировка слиянием O(n log n) даже на худшем входе?", "რატომ არის შერწყმით დალაგება O(n log n) უარეს შესავალზეც?"),
        [
          [tr("The split is always exactly in half, whatever the values", "Деление всегда ровно пополам, какими бы ни были значения", "გაყოფა ყოველთვის ზუსტად შუაზეა, მნიშვნელობების მიუხედავად"), true],
          [tr("It picks a random pivot", "Она выбирает случайный опорный элемент", "ის შემთხვევით საყრდენს ირჩევს"), false, tr("That is quick sort's trick; merge sort has no pivot.", "Это приём быстрой сортировки; у слияния нет опорного элемента.", "ეს სწრაფი დალაგების ხერხია; შერწყმას საყრდენი არ აქვს.")],
          [tr("It skips already sorted parts", "Она пропускает уже отсортированные части", "ის უკვე დალაგებულ ნაწილებს ტოვებს")],
          [tr("It uses a heap", "Она использует кучу", "ის გროვას იყენებს")],
        ],
        [tr("How deep can the recursion go?", "Насколько глубокой может быть рекурсия?", "რამდენად ღრმა შეიძლება იყოს რეკურსია?")],
        tr("Splitting by position, not by value, guarantees log₂ n levels of O(n) merging.", "Деление по позиции, а не по значению, гарантирует log₂ n уровней слияния по O(n).", "პოზიციით და არა მნიშვნელობით გაყოფა log₂ n დონეს O(n) შერწყმით უზრუნველყოფს."),
      ),
    ],
  },
  {
    id: "quick-sort",
    area: "algorithms",
    group: "sorting",
    title: tr("Quick sort", "Быстрая сортировка", "სწრაფი დალაგება"),
    summary: tr("Partition around a pivot, then sort each side: fast in practice, O(n²) if pivots are bad.", "Разбить вокруг опорного элемента и отсортировать стороны: быстро на практике, O(n²) при плохих опорных.", "საყრდენის ირგვლივ დაყოფა და მხარეების დალაგება: პრაქტიკაში სწრაფი, ცუდი საყრდენებით O(n²)."),
    prereqs: ["recursion", "complexity"],
    minutes: 14,
    body: [
      P(
        "Quick sort picks a **pivot**, moves smaller items to its left and larger ones to its right (**partition**), and recurses on both sides. It sorts in place and has excellent cache behaviour, so it is often the fastest comparison sort in practice.",
        "Быстрая сортировка выбирает **опорный элемент**, переносит меньшие элементы влево от него, а большие — вправо (**разбиение**) и рекурсивно сортирует обе стороны. Она работает на месте и хорошо дружит с кешем, поэтому на практике часто самая быстрая сортировка сравнениями.",
        "სწრაფი დალაგება **საყრდენს** ირჩევს, პატარა ელემენტებს მის მარცხნივ, დიდებს მარჯვნივ გადაიტანს (**დაყოფა**) და ორივე მხარეს რეკურსიულად ალაგებს. ის ადგილზე მუშაობს და ქეშთან კარგად მეგობრობს, ამიტომ პრაქტიკაში ხშირად ყველაზე სწრაფი შედარებითი დალაგებაა.",
      ),
      VIZ("sort:quick"),
      WARN(
        "If the pivot is always the smallest or largest item (first element on sorted input), one side is empty and the recursion is n deep: **O(n²)**. Random or median-of-three pivots make this practically impossible.",
        "Если опорный элемент всегда наименьший или наибольший (первый элемент на отсортированном входе), одна сторона пуста и глубина рекурсии — n: **O(n²)**. Случайный опорный или медиана трёх делают это практически невозможным.",
        "თუ საყრდენი ყოველთვის უმცირესი ან უდიდესია (პირველი ელემენტი დალაგებულ შესავალზე), ერთი მხარე ცარიელია და რეკურსიის სიღრმე n-ია: **O(n²)**. შემთხვევითი საყრდენი ან სამის მედიანა ამას პრაქტიკულად შეუძლებელს ხდის.",
      ),
      CX([BEST, "O(n log n)", "O(log n)"], [AVG, "O(n log n)", "O(log n)"], [WORST, "O(n²)", "O(n)"]),
    ],
    exercises: [
      write(
        "quick-sort-1",
        "intermediate",
        tr("Write `quick(xs)` returning a new sorted list: pick the middle item as pivot, split into less / equal / greater, recurse.", "Напишите `quick(xs)`, возвращающую новый отсортированный список: опорный — средний элемент, разбейте на меньше / равно / больше и рекурсивно сортируйте.", "დაწერეთ `quick(xs)`, რომელიც ახალ დალაგებულ სიას აბრუნებს: საყრდენი შუა ელემენტია, დაყავით ნაკლებ / ტოლ / მეტ ნაწილებად და რეკურსიულად დაალაგეთ."),
        {
          fn: "quick",
          starter: "def quick(xs):\n    pass",
          tests: [["[3, 6, 1, 8, 2, 9, 2]", "[1, 2, 2, 3, 6, 8, 9]"], ["[]", "[]"], ["[5, 5, 5]", "[5, 5, 5]"], ["[2, 1]", "[1, 2]"]],
          solution: "def quick(xs):\n    if len(xs) <= 1:\n        return list(xs)\n    p = xs[len(xs) // 2]\n    less = [x for x in xs if x < p]\n    equal = [x for x in xs if x == p]\n    greater = [x for x in xs if x > p]\n    return quick(less) + equal + quick(greater)",
          forbid: ["sorted", "sort"],
        },
        [tr("Base case: 0 or 1 items are already sorted.", "База: 0 или 1 элемент уже отсортированы.", "ბაზა: 0 ან 1 ელემენტი უკვე დალაგებულია."), tr("Keeping an `equal` bucket stops infinite recursion on duplicates.", "Корзина `equal` не даёт бесконечной рекурсии на дубликатах.", "`equal` კალათა დუბლიკატებზე უსასრულო რეკურსიას არ უშვებს.")],
        tr("This version is clear but uses O(n) extra lists; the in-place Lomuto/Hoare partitions avoid that.", "Эта версия понятна, но создаёт O(n) дополнительных списков; разбиения Ломуто/Хоара на месте этого избегают.", "ეს ვერსია გასაგებია, მაგრამ O(n) დამატებით სიებს ქმნის; ლომუტოს/ჰოარის ადგილზე დაყოფები ამას გვარიდებს."),
      ),
      mcq(
        "quick-sort-2",
        "intermediate",
        tr("Quick sort always picks the first element as pivot. Which input triggers O(n²)?", "Быстрая сортировка всегда берёт первый элемент в роли опорного. Какой вход вызовет O(n²)?", "სწრაფი დალაგება ყოველთვის პირველ ელემენტს იღებს საყრდენად. რომელი შესავალი გამოიწვევს O(n²)-ს?"),
        [[tr("A random list", "Случайный список", "შემთხვევითი სია")], [tr("An already sorted list", "Уже отсортированный список", "უკვე დალაგებული სია"), true], [tr("A list of distinct primes", "Список различных простых чисел", "განსხვავებული მარტივი რიცხვების სია")], [tr("A list of length 2", "Список длины 2", "2 სიგრძის სია")]],
        [tr("What does the partition look like if the pivot is the minimum?", "Как выглядит разбиение, если опорный — минимум?", "როგორ გამოიყურება დაყოფა, თუ საყრდენი მინიმუმია?")],
        tr("On sorted input the first element is the minimum, so each partition peels off just one item: n levels of O(n) work.", "На отсортированном входе первый элемент — минимум, и каждое разбиение отделяет лишь один элемент: n уровней по O(n).", "დალაგებულ შესავალზე პირველი ელემენტი მინიმუმია და ყოველი დაყოფა მხოლოდ ერთ ელემენტს აშორებს: n დონე O(n) სამუშაოთი."),
      ),
    ],
  },
  {
    id: "heap-sort",
    area: "algorithms",
    group: "sorting",
    title: tr("Heap sort", "Пирамидальная сортировка", "გროვით დალაგება"),
    summary: tr("Build a max-heap, then repeatedly move the maximum to the end: O(n log n), in place.", "Построить max-кучу и многократно переносить максимум в конец: O(n log n), на месте.", "მაქს-გროვის აგება და მაქსიმუმის განმეორებით ბოლოში გადატანა: O(n log n), ადგილზე."),
    prereqs: ["heaps", "complexity"],
    minutes: 12,
    body: [
      P(
        "Heap sort turns the array into a **max-heap** in O(n), then swaps the root (the maximum) with the last item, shrinks the heap by one and sifts the new root down. Repeating n times leaves the array sorted. It guarantees O(n log n) with O(1) extra memory, but is not stable and is usually slower than quick sort in practice.",
        "Пирамидальная сортировка превращает массив в **max-кучу** за O(n), затем меняет корень (максимум) с последним элементом, уменьшает кучу на один и просеивает новый корень вниз. После n повторов массив отсортирован. Она гарантирует O(n log n) при O(1) доп. памяти, но неустойчива и на практике обычно медленнее быстрой.",
        "გროვით დალაგება მასივს O(n)-ში **მაქს-გროვად** აქცევს, შემდეგ ფესვს (მაქსიმუმს) ბოლო ელემენტთან ცვლის, გროვას ერთით ამცირებს და ახალ ფესვს ქვემოთ ცრის. n გამეორების შემდეგ მასივი დალაგებულია. ის O(n log n)-ს O(1) დამატებითი მეხსიერებით იძლევა, მაგრამ არასტაბილურია და პრაქტიკაში ჩვეულებრივ სწრაფზე ნელია.",
      ),
      VIZ("sort:heap"),
      CX([BEST, "O(n log n)", "O(1)"], [AVG, "O(n log n)", "O(1)"], [WORST, "O(n log n)", "O(1)"]),
    ],
    exercises: [
      write(
        "heap-sort-1",
        "advanced",
        tr("Write `heap_sort(xs)` that returns a sorted copy using only `heapq.heapify` and `heapq.heappop`.", "Напишите `heap_sort(xs)`, возвращающую отсортированную копию, используя только `heapq.heapify` и `heapq.heappop`.", "დაწერეთ `heap_sort(xs)`, რომელიც დალაგებულ ასლს აბრუნებს მხოლოდ `heapq.heapify`-ისა და `heapq.heappop`-ის გამოყენებით."),
        {
          fn: "heap_sort",
          starter: "import heapq\n\n\ndef heap_sort(xs):\n    pass",
          tests: [["[9, 4, 7, 1, 8]", "[1, 4, 7, 8, 9]"], ["[]", "[]"], ["[2, 2, 1]", "[1, 2, 2]"]],
          solution: "import heapq\n\n\ndef heap_sort(xs):\n    h = list(xs)\n    heapq.heapify(h)\n    return [heapq.heappop(h) for _ in range(len(h))]",
          forbid: ["sorted", "sort"],
        },
        [tr("Copy the list, heapify it, then pop until empty.", "Скопируйте список, сделайте heapify и извлекайте, пока не опустеет.", "დააკოპირეთ სია, გააკეთეთ heapify და ამოიღეთ, სანამ არ დაიცლება.")],
        tr("heapify is O(n) and each of the n pops is O(log n), giving O(n log n).", "heapify — O(n), каждое из n извлечений — O(log n), итого O(n log n).", "heapify O(n)-ია, n ამოღებიდან თითოეული — O(log n), ჯამში O(n log n)."),
      ),
      mcq(
        "heap-sort-2",
        "advanced",
        tr("Which advantage does heap sort have over quick sort?", "Какое преимущество у пирамидальной сортировки перед быстрой?", "რა უპირატესობა აქვს გროვით დალაგებას სწრაფთან შედარებით?"),
        [[tr("It is stable", "Она устойчива", "ის სტაბილურია"), false, tr("Heap sort is not stable: swaps jump over equal items.", "Пирамидальная неустойчива: обмены перепрыгивают равные элементы.", "გროვით დალაგება არასტაბილურია: გაცვლები ტოლ ელემენტებზე ხტება.")], [tr("Guaranteed O(n log n) with O(1) extra memory", "Гарантированное O(n log n) при O(1) доп. памяти", "გარანტირებული O(n log n) O(1) დამატებითი მეხსიერებით"), true], [tr("Better cache locality", "Лучшая локальность кеша", "უკეთესი ქეშის ლოკალურობა")], [tr("O(n) on sorted input", "O(n) на отсортированном входе", "O(n) დალაგებულ შესავალზე")]],
        [tr("Think about worst cases and memory.", "Подумайте о худших случаях и памяти.", "იფიქრეთ უარეს შემთხვევებსა და მეხსიერებაზე.")],
        tr("Quick sort can degrade to O(n²); heap sort cannot, and it needs no recursion stack. Introsort switches to heap sort for exactly this reason.", "Быстрая может деградировать до O(n²); пирамидальная — нет, и ей не нужен стек рекурсии. Introsort переходит на пирамидальную именно поэтому.", "სწრაფი შეიძლება O(n²)-მდე დაეცეს; გროვით — არა და რეკურსიის სტეკიც არ სჭირდება. Introsort სწორედ ამიტომ გადადის გროვით დალაგებაზე."),
      ),
    ],
  },
  {
    id: "counting-sort",
    area: "algorithms",
    group: "sorting",
    title: tr("Counting sort", "Сортировка подсчётом", "დათვლით დალაგება"),
    summary: tr("Count how many times each small integer key appears: O(n + k), no comparisons.", "Посчитать, сколько раз встречается каждый небольшой целый ключ: O(n + k), без сравнений.", "დათვლა, რამდენჯერ გვხვდება ყოველი პატარა მთელი გასაღები: O(n + k), შედარებების გარეშე."),
    prereqs: ["arrays", "complexity"],
    minutes: 10,
    body: [
      P(
        "Comparison sorts cannot beat O(n log n). But if keys are integers in a small range 0..k — grades 0–100, ages, exam scores — you can count each value and write them back in order: **O(n + k)** time, O(k) memory.",
        "Сортировки сравнениями не могут быть быстрее O(n log n). Но если ключи — целые числа в малом диапазоне 0..k (оценки 0–100, возраст, баллы), можно посчитать каждое значение и выписать их по порядку: **O(n + k)** времени, O(k) памяти.",
        "შედარებითი დალაგებები O(n log n)-ზე სწრაფი ვერ იქნება. მაგრამ თუ გასაღებები პატარა დიაპაზონის მთელი რიცხვებია 0..k (ქულები 0–100, ასაკი), შეიძლება ყოველი მნიშვნელობის დათვლა და რიგით ამოწერა: **O(n + k)** დრო, O(k) მეხსიერება.",
      ),
      VIZ("sort:counting"),
      CX([tr("All cases", "Все случаи", "ყველა შემთხვევა"), "O(n + k)", "O(k)"]),
      WARN(
        "With a huge range (k = 10⁹ for phone numbers) the count array is impossibly large. Radix sort applies counting sort digit by digit to fix that.",
        "При огромном диапазоне (k = 10⁹ для телефонных номеров) массив счётчиков невероятно велик. Поразрядная сортировка применяет подсчёт по одной цифре, решая это.",
        "უზარმაზარი დიაპაზონისას (k = 10⁹ ტელეფონის ნომრებისთვის) მთვლელების მასივი წარმოუდგენლად დიდია. თანრიგობრივი დალაგება ამას ციფრ-ციფრ დათვლით აგვარებს.",
      ),
    ],
    exercises: [
      write(
        "counting-sort-1",
        "intermediate",
        tr("Write `counting(scores)` that sorts integers in 0..100 with counting sort.", "Напишите `counting(scores)`, сортирующую целые числа 0..100 подсчётом.", "დაწერეთ `counting(scores)`, რომელიც 0..100 მთელ რიცხვებს დათვლით ალაგებს."),
        {
          fn: "counting",
          starter: "def counting(scores):\n    pass",
          tests: [["[88, 92, 75, 92, 100, 0]", "[0, 75, 88, 92, 92, 100]"], ["[]", "[]"], ["[5, 5, 5]", "[5, 5, 5]"]],
          solution: "def counting(scores):\n    count = [0] * 101\n    for s in scores:\n        count[s] += 1\n    out = []\n    for value, c in enumerate(count):\n        out.extend([value] * c)\n    return out",
          forbid: ["sorted", "sort"],
        },
        [tr("Make a list of 101 zeros and increment `count[s]`.", "Создайте список из 101 нуля и увеличивайте `count[s]`.", "შექმენით 101 ნულის სია და გაზარდეთ `count[s]`."), tr("Then emit each value `count[value]` times.", "Затем выпишите каждое значение `count[value]` раз.", "შემდეგ ყოველი მნიშვნელობა `count[value]`-ჯერ ამოწერეთ.")],
        tr("No item is ever compared with another, which is how counting sort sidesteps the O(n log n) bound.", "Элементы ни разу не сравниваются друг с другом — так сортировка подсчётом обходит границу O(n log n).", "ელემენტები ერთმანეთს არასოდეს ედრება — ასე გვერდს უვლის დათვლით დალაგება O(n log n) ზღვარს."),
      ),
      mcq(
        "counting-sort-2",
        "intermediate",
        tr("When is counting sort a poor choice?", "Когда сортировка подсчётом — плохой выбор?", "როდის არის დათვლით დალაგება ცუდი არჩევანი?"),
        [[tr("Sorting 1,000,000 ages (0–120)", "Сортировка 1 000 000 возрастов (0–120)", "1 000 000 ასაკის დალაგება (0–120)")], [tr("Sorting 50 floating-point prices", "Сортировка 50 цен с плавающей точкой", "50 მცურავწერტილიანი ფასის დალაგება"), true], [tr("Sorting exam grades 1–10", "Сортировка оценок 1–10", "შეფასებების დალაგება 1–10")], [tr("Sorting dice rolls", "Сортировка бросков кубика", "კამათლის გაგორებების დალაგება")]],
        [tr("Counting sort needs keys usable as array indexes.", "Сортировке подсчётом нужны ключи, пригодные как индексы массива.", "დათვლით დალაგებას მასივის ინდექსად გამოსადეგი გასაღებები სჭირდება.")],
        tr("Floats are not small integers, so there is no compact array of counters to fill.", "Дробные числа — не небольшие целые, поэтому компактного массива счётчиков нет.", "მცურავწერტილიანი რიცხვები პატარა მთელი რიცხვები არ არის, ამიტომ მთვლელების კომპაქტური მასივი არ გამოდის."),
      ),
    ],
  },
  {
    id: "linear-search",
    area: "algorithms",
    group: "searching",
    title: tr("Linear search", "Линейный поиск", "წრფივი ძებნა"),
    summary: tr("Check items one by one: works on any list, O(n).", "Проверять элементы по одному: работает на любом списке, O(n).", "ელემენტების სათითაოდ შემოწმება: მუშაობს ნებისმიერ სიაზე, O(n)."),
    prereqs: ["loops", "complexity"],
    minutes: 6,
    body: [
      P(
        "Linear search scans from the start until it finds the target or runs out of items. It needs no preparation and works on unsorted data, linked lists and streams. For one search it is often the right choice; for many searches on the same data, sort once or build a set.",
        "Линейный поиск просматривает элементы с начала, пока не найдёт цель или не кончатся элементы. Ему не нужна подготовка, и он работает на неотсортированных данных, связных списках и потоках. Для одного поиска это часто правильный выбор; для многих поисков по одним данным отсортируйте один раз или постройте множество.",
        "წრფივი ძებნა დასაწყისიდან ათვალიერებს, სანამ მიზანს არ იპოვის ან ელემენტები არ ამოიწურება. მომზადება არ სჭირდება და მუშაობს დაულაგებელ მონაცემებზე, დაკავშირებულ სიებსა და ნაკადებზე. ერთი ძებნისთვის ხშირად სწორი არჩევანია; ერთსა და იმავე მონაცემებზე ბევრი ძებნისთვის ერთხელ დაალაგეთ ან სიმრავლე ააგეთ.",
      ),
      VIZ("search:linear"),
      CX([BEST, "O(1)"], [AVG, "O(n)"], [WORST, "O(n)"]),
    ],
    exercises: [
      write(
        "linear-search-1",
        "beginner",
        tr("Write `find_all(xs, target)` returning every index where `target` occurs.", "Напишите `find_all(xs, target)`, возвращающую все индексы, где встречается `target`.", "დაწერეთ `find_all(xs, target)`, რომელიც ყველა ინდექსს აბრუნებს, სადაც `target` გვხვდება."),
        {
          fn: "find_all",
          starter: "def find_all(xs, target):\n    pass",
          tests: [["[4, 2, 4, 1], 4", "[0, 2]"], ["[1, 2, 3], 9", "[]"], ["[], 1", "[]"]],
          solution: "def find_all(xs, target):\n    return [i for i, x in enumerate(xs) if x == target]",
        },
        [tr("`enumerate` gives index and value together.", "`enumerate` даёт индекс и значение вместе.", "`enumerate` ინდექსსა და მნიშვნელობას ერთად იძლევა.")],
        tr("Finding all occurrences must look at every item: Θ(n) in every case.", "Чтобы найти все вхождения, нужно посмотреть каждый элемент: Θ(n) в любом случае.", "ყველა შემთხვევის საპოვნელად ყოველი ელემენტი უნდა ნახოთ: Θ(n) ყველა შემთხვევაში."),
      ),
      predict(
        "linear-search-2",
        "beginner",
        tr("How many comparisons does this make?", "Сколько сравнений будет сделано?", "რამდენი შედარება მოხდება?"),
        "xs = [7, 3, 9, 3, 5]\nsteps = 0\nfor x in xs:\n    steps += 1\n    if x == 3:\n        break\nprint(steps)",
        [["1"], ["2", true], ["4", false, tr("The loop stops at the first 3.", "Цикл останавливается на первой тройке.", "ციკლი პირველ სამიანზე ჩერდება.")], ["5"]],
        [tr("Where is the first 3?", "Где первая тройка?", "სადაა პირველი სამიანი?")],
        tr("The target is at index 1, so the second comparison succeeds.", "Цель на индексе 1, второе сравнение успешно.", "მიზანი 1 ინდექსზეა, მეორე შედარება წარმატებულია."),
      ),
    ],
  },
  {
    id: "binary-search",
    area: "algorithms",
    group: "searching",
    title: tr("Binary search", "Двоичный поиск", "ორობითი ძებნა"),
    summary: tr("Halve a sorted range each step: a million items in 20 comparisons.", "Делить отсортированный диапазон пополам на каждом шаге: миллион элементов за 20 сравнений.", "დალაგებული დიაპაზონის ყოველ ნაბიჯზე განახევრება: მილიონი ელემენტი 20 შედარებით."),
    prereqs: ["arrays", "complexity"],
    minutes: 14,
    body: [
      P(
        "In a **sorted** list, compare the target with the middle item. If they match, done; if the target is smaller, it can only be in the left half; otherwise the right half. Each step halves the range, so n items need about log₂ n steps.",
        "В **отсортированном** списке сравните цель со средним элементом. Совпали — готово; цель меньше — она может быть только в левой половине; иначе — в правой. Каждый шаг делит диапазон пополам, поэтому n элементам нужно около log₂ n шагов.",
        "**დალაგებულ** სიაში შეადარეთ მიზანი შუა ელემენტს. დაემთხვა — მზადაა; მიზანი ნაკლებია — ის მხოლოდ მარცხენა ნახევარში შეიძლება იყოს; სხვა შემთხვევაში — მარჯვენაში. ყოველი ნაბიჯი დიაპაზონს ანახევრებს, ამიტომ n ელემენტს დაახლოებით log₂ n ნაბიჯი სჭირდება.",
      ),
      VIZ("search:binary"),
      RUN(`
def binary_search(a, target):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == target:
            return mid
        if a[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

print(binary_search([2, 5, 8, 12, 16, 23, 38], 23))
`),
      CX([BEST, "O(1)", "O(1)"], [AVG, "O(log n)", "O(1)"], [WORST, "O(log n)", "O(1)"]),
      TIP(
        "Binary search works on any monotonic yes/no question, not only lists: \"the smallest speed at which the trip takes under 2 hours\", or `git bisect` finding the commit that broke a test.",
        "Двоичный поиск работает для любого монотонного вопроса «да/нет», не только для списков: «наименьшая скорость, при которой поездка короче 2 часов» или `git bisect`, находящий коммит, сломавший тест.",
        "ორობითი ძებნა ნებისმიერ მონოტონურ „კი/არა“ კითხვაზე მუშაობს და არა მხოლოდ სიებზე: „უმცირესი სიჩქარე, რომლითაც მგზავრობა 2 საათზე ნაკლებია“ ან `git bisect`, რომელიც ტესტის დამტვრევ კომიტს პოულობს.",
      ),
    ],
    exercises: [
      bug(
        "binary-search-1",
        "intermediate",
        tr("This version loops forever on some inputs. Which line causes it?", "Эта версия на некоторых входах зацикливается. Какая строка виновата?", "ეს ვერსია ზოგ შესავალზე უსასრულოდ ტრიალებს. რომელი სტრიქონია დამნაშავე?"),
        `
def search(a, target):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == target:
            return mid
        if a[mid] < target:
            lo = mid
        else:
            hi = mid - 1
    return -1
`,
        8,
        [tr("Try `a = [1, 3]`, `target = 3`. Does `lo` ever change?", "Попробуйте `a = [1, 3]`, `target = 3`. Меняется ли `lo`?", "სცადეთ `a = [1, 3]`, `target = 3`. იცვლება `lo`?")],
        tr("`lo = mid` can leave the range unchanged when `mid == lo`. The middle was already checked, so it must be `lo = mid + 1`.", "`lo = mid` может не менять диапазон, когда `mid == lo`. Середина уже проверена, поэтому нужно `lo = mid + 1`.", "`lo = mid` შეიძლება დიაპაზონს არ ცვლიდეს, როცა `mid == lo`. შუა უკვე შემოწმებულია, ამიტომ საჭიროა `lo = mid + 1`."),
      ),
      write(
        "binary-search-2",
        "advanced",
        tr("Write `first_at_least(a, x)`: in a sorted list return the index of the first item ≥ x, or `len(a)` if none. Must be O(log n).", "Напишите `first_at_least(a, x)`: в отсортированном списке верните индекс первого элемента ≥ x или `len(a)`, если такого нет. Нужно O(log n).", "დაწერეთ `first_at_least(a, x)`: დალაგებულ სიაში დააბრუნეთ პირველი ≥ x ელემენტის ინდექსი, ან `len(a)`, თუ ასეთი არ არის. საჭიროა O(log n)."),
        {
          fn: "first_at_least",
          starter: "def first_at_least(a, x):\n    pass",
          tests: [["[1, 3, 3, 5, 8], 3", "1"], ["[1, 3, 3, 5, 8], 4", "3"], ["[1, 3], 9", "2"], ["[], 1", "0"], ["[2, 4], 0", "0"]],
          solution: "def first_at_least(a, x):\n    lo, hi = 0, len(a)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if a[mid] < x:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo",
          forbid: ["bisect", "index"],
        },
        [tr("Search the half-open range `[lo, hi)` with `hi = len(a)`.", "Ищите в полуинтервале `[lo, hi)` с `hi = len(a)`.", "ეძებეთ ნახევრად ღია `[lo, hi)` დიაპაზონში `hi = len(a)`-ით."), tr("If `a[mid] < x` the answer is right of mid; otherwise mid itself might be it, so `hi = mid`.", "Если `a[mid] < x`, ответ правее mid; иначе сам mid может быть ответом, поэтому `hi = mid`.", "თუ `a[mid] < x`, პასუხი mid-ის მარჯვნივაა; სხვა შემთხვევაში თავად mid შეიძლება იყოს პასუხი, ამიტომ `hi = mid`.")],
        tr("This \"lower bound\" form is what `bisect.bisect_left` does. It finds insertion points and handles duplicates correctly.", "Эта форма «нижней границы» — то, что делает `bisect.bisect_left`. Она находит место вставки и корректно работает с дубликатами.", "ეს „ქვედა ზღვრის“ ფორმაა, რასაც `bisect.bisect_left` აკეთებს. ის ჩასმის ადგილს პოულობს და დუბლიკატებს სწორად ამუშავებს."),
      ),
    ],
  },
];


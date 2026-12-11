import type { Topic } from "../types";
import { AVG, BEST, CODE, CX, H, mcq, OL, P, predict, RUN, SUMMARY, TABLE, TIP, tr, UL, VIZ, WARN, WORST, write } from "./dsl";

/** Yes/no cells reused by the comparison tables. */
const YES = tr("yes", "да", "კი");
const NO = tr("no", "нет", "არა");

/**
 * Level 4 algorithms that the atlas did not cover yet. Every lesson follows the same order:
 * the problem, the idea, a step-by-step visualization driven by the real algorithm, the steps
 * in words, cost, trade-offs, where it is used, a summary and practice.
 */
export const ALGORITHMS_2: Topic[] = [
  {
    id: "choosing-a-sort",
    area: "algorithms",
    group: "sorting",
    title: tr("Choosing a sorting algorithm", "Как выбрать сортировку", "როგორ ავირჩიოთ დალაგების ალგორითმი"),
    summary: tr("All the sorts side by side: speed, memory, stability, and which one to use when.", "Все сортировки рядом: скорость, память, устойчивость и какую когда выбирать.", "ყველა დალაგება გვერდიგვერდ: სიჩქარე, მეხსიერება, მდგრადობა და რომელი როდის გამოვიყენოთ."),
    prereqs: ["merge-sort", "quick-sort"],
    recommended: ["counting-sort", "radix-sort", "heap-sort"],
    minutes: 10,
    body: [
      P(
        "There is no single best sort. The right one depends on how much data there is, whether it is almost sorted, whether equal items must keep their order, and how much extra memory you can spend. This table puts every sort in the atlas side by side.",
        "Лучшей сортировки на все случаи нет. Выбор зависит от объёма данных, от того, почти ли они упорядочены, должны ли равные элементы сохранять порядок и сколько дополнительной памяти можно потратить. В таблице все сортировки атласа рядом.",
        "ყველა შემთხვევისთვის საუკეთესო დალაგება არ არსებობს. არჩევანი დამოკიდებულია მონაცემთა მოცულობაზე, თითქმის დალაგებულია თუ არა ისინი, უნდა შეინარჩუნონ თუ არა ტოლმა ელემენტებმა რიგი და რამდენი დამატებითი მეხსიერების დახარჯვა შეიძლება. ცხრილში ატლასის ყველა დალაგებაა გვერდიგვერდ.",
      ),
      TABLE(
        [tr("Algorithm", "Алгоритм", "ალგორითმი"), BEST, AVG, WORST, tr("Extra memory", "Доп. память", "დამ. მეხსიერება"), tr("Stable", "Устойчива", "მდგრადი"), tr("In place", "На месте", "ადგილზე")],
        [
          [tr("Bubble sort", "Пузырьком", "ბუშტულა"), "O(n)", "O(n²)", "O(n²)", "O(1)", YES, YES],
          [tr("Selection sort", "Выбором", "ამორჩევით"), "O(n²)", "O(n²)", "O(n²)", "O(1)", NO, YES],
          [tr("Insertion sort", "Вставками", "ჩასმით"), "O(n)", "O(n²)", "O(n²)", "O(1)", YES, YES],
          [tr("Merge sort", "Слиянием", "შერწყმით"), "O(n log n)", "O(n log n)", "O(n log n)", "O(n)", YES, NO],
          [tr("Quick sort", "Быстрая", "სწრაფი"), "O(n log n)", "O(n log n)", "O(n²)", "O(log n)", NO, YES],
          [tr("Heap sort", "Пирамидальная", "გროვით"), "O(n log n)", "O(n log n)", "O(n log n)", "O(1)", NO, YES],
          [tr("Counting sort", "Подсчётом", "დათვლით"), "O(n + k)", "O(n + k)", "O(n + k)", "O(n + k)", YES, NO],
          [tr("Radix sort", "Поразрядная", "თანრიგობრივი"), "O(d·(n + b))", "O(d·(n + b))", "O(d·(n + b))", "O(n + b)", YES, NO],
        ],
        tr("k = range of values, d = number of digits, b = base (10 in the demo).", "k — диапазон значений, d — число разрядов, b — основание (10 в демо).", "k — მნიშვნელობების დიაპაზონი, d — თანრიგების რაოდენობა, b — ფუძე (დემოში 10)."),
      ),
      H("What the columns mean", "Что значат столбцы", "რას ნიშნავს სვეტები"),
      UL(
        tr("**Stable**: equal keys keep their original order. Sort orders by date, then stably by customer, and each customer's orders stay in date order.", "**Устойчивая**: равные ключи сохраняют исходный порядок. Отсортируйте заказы по дате, затем устойчиво по клиенту — и заказы каждого клиента останутся по датам.", "**მდგრადი**: ტოლი გასაღებები საწყის რიგს ინარჩუნებს. დაალაგეთ შეკვეთები თარიღით, შემდეგ მდგრადად კლიენტით — და ყოველი კლიენტის შეკვეთები თარიღების მიხედვით დარჩება."),
        tr("**In place**: needs only a constant (or logarithmic) amount of memory besides the array itself.", "**На месте**: кроме самого массива нужна лишь постоянная (или логарифмическая) память.", "**ადგილზე**: თავად მასივის გარდა სჭირდება მხოლოდ მუდმივი (ან ლოგარითმული) მეხსიერება."),
        tr("**O(n log n) is the floor for comparison sorts.** Counting and radix sort beat it only because they read digits instead of comparing whole values, which works for small integers or fixed-length keys.", "**O(n log n) — предел для сортировок сравнением.** Подсчёт и поразрядная обгоняют его лишь потому, что читают цифры, а не сравнивают значения целиком; это работает для небольших целых или ключей фиксированной длины.", "**O(n log n) შედარებით დალაგების ზღვარია.** დათვლით და თანრიგობრივი მას მხოლოდ იმიტომ უსწრებს, რომ ციფრებს კითხულობს და არა მთლიან მნიშვნელობებს ადარებს; ეს მუშაობს პატარა მთელი რიცხვებისთვის ან ფიქსირებული სიგრძის გასაღებებისთვის."),
      ),
      TABLE(
        [tr("Situation", "Ситуация", "სიტუაცია"), tr("Good choice", "Хороший выбор", "კარგი არჩევანი"), tr("Why", "Почему", "რატომ")],
        [
          [tr("Everyday sorting in Python", "Обычная сортировка в Python", "ჩვეულებრივი დალაგება Python-ში"), "sorted() / list.sort()", tr("Timsort: merge + insertion sort, stable, fast on partly sorted data", "Timsort: слияние + вставки, устойчивая, быстра на частично упорядоченных данных", "Timsort: შერწყმა + ჩასმა, მდგრადია, სწრაფია ნაწილობრივ დალაგებულ მონაცემებზე")],
          [tr("A few items, or almost sorted", "Мало элементов или почти отсортировано", "ცოტა ელემენტი ან თითქმის დალაგებული"), tr("Insertion sort", "Вставками", "ჩასმით"), tr("Close to O(n) when little is out of place", "Близко к O(n), когда мало что не на месте", "O(n)-თან ახლოსაა, როცა ცოტა რამ არ არის ადგილზე")],
          [tr("Equal items must keep their order", "Равные должны сохранить порядок", "ტოლებმა რიგი უნდა შეინარჩუნონ"), tr("Merge sort", "Слиянием", "შერწყმით"), tr("Stable and always O(n log n)", "Устойчива и всегда O(n log n)", "მდგრადია და ყოველთვის O(n log n)")],
          [tr("No extra memory, guaranteed time", "Без доп. памяти, гарантированное время", "დამატებითი მეხსიერების გარეშე, გარანტირებული დრო"), tr("Heap sort", "Пирамидальная", "გროვით"), tr("O(n log n) worst case and O(1) memory", "O(n log n) в худшем и O(1) памяти", "O(n log n) უარესში და O(1) მეხსიერება")],
          [tr("Millions of small integers (ages, scores)", "Миллионы небольших целых (возраст, баллы)", "მილიონობით პატარა მთელი (ასაკი, ქულები)"), tr("Counting or radix sort", "Подсчётом или поразрядная", "დათვლით ან თანრიგობრივი"), tr("Linear time, no comparisons", "Линейное время, без сравнений", "წრფივი დრო, შედარებების გარეშე")],
        ],
      ),
      SUMMARY({
        remember: [
          tr("Comparison sorts cannot beat O(n log n) on average; merge, heap and quick sort reach it.", "Сортировки сравнением в среднем не быстрее O(n log n); слияние, пирамидальная и быстрая его достигают.", "შედარებით დალაგება საშუალოდ O(n log n)-ზე სწრაფი ვერ იქნება; შერწყმით, გროვით და სწრაფი მას აღწევს."),
          tr("Stability matters when you sort by one key after another.", "Устойчивость важна, когда сортируют по одному ключу за другим.", "მდგრადობა მნიშვნელოვანია, როცა ერთი გასაღებით მეორის შემდეგ ალაგებენ."),
          tr("In real code use the language's built-in sort unless you have a measured reason not to.", "В реальном коде используйте встроенную сортировку, если нет измеренной причины поступить иначе.", "რეალურ კოდში გამოიყენეთ ჩაშენებული დალაგება, თუ სხვაგვარად მოქცევის გაზომილი მიზეზი არ გაქვთ."),
        ],
        mistakes: [tr("Assuming quick sort is always fastest: on already sorted input with a naive pivot it degrades to O(n²).", "Считать быструю сортировку всегда самой быстрой: на уже отсортированных данных с наивным опорным она деградирует до O(n²).", "იმის ფიქრი, რომ სწრაფი დალაგება ყოველთვის უსწრაფესია: უკვე დალაგებულ მონაცემებზე გულუბრყვილო საყრდენით ის O(n²)-მდე ეცემა.")],
        lookup: [tr("The exact best/worst cases of each sort: keep this table bookmarked.", "Точные лучшие и худшие случаи каждой сортировки: держите таблицу в закладках.", "თითოეული დალაგების ზუსტი საუკეთესო და უარესი შემთხვევები: ეს ცხრილი სანიშნეებში შეინახეთ.")],
      }),
    ],
    exercises: [
      mcq(
        "choose-sort-1",
        "intermediate",
        tr("You sort a list of students by grade, and students with equal grades must stay in alphabetical order (the list is already alphabetical). Which property do you need?", "Вы сортируете учеников по оценке, и при равной оценке они должны остаться по алфавиту (список уже по алфавиту). Какое свойство нужно?", "მოსწავლეებს ნიშნით ალაგებთ და ტოლი ნიშნის მქონენი ანბანურ რიგში უნდა დარჩნენ (სია უკვე ანბანურია). რომელი თვისება გჭირდებათ?"),
        [[tr("In place", "На месте", "ადგილზე"), false, tr("Memory use does not affect the order of equal items.", "Расход памяти не влияет на порядок равных.", "მეხსიერების ხარჯი ტოლების რიგზე არ მოქმედებს.")], [tr("Stable", "Устойчивость", "მდგრადობა"), true], [tr("O(n) best case", "O(n) в лучшем случае", "O(n) საუკეთესო შემთხვევაში"), false]],
        [tr("What happens to two students with the same grade?", "Что происходит с двумя учениками с одинаковой оценкой?", "რა ემართება ერთნაირი ნიშნის მქონე ორ მოსწავლეს?")],
        tr("A stable sort keeps equal grades in their previous (alphabetical) order. Python's sorted() is stable.", "Устойчивая сортировка сохраняет равные оценки в прежнем (алфавитном) порядке. sorted() в Python устойчива.", "მდგრადი დალაგება ტოლ ნიშნებს წინა (ანბანურ) რიგში ტოვებს. Python-ის sorted() მდგრადია."),
      ),
      mcq(
        "choose-sort-2",
        "intermediate",
        tr("Which sort guarantees O(n log n) and needs no extra array?", "Какая сортировка гарантирует O(n log n) и не требует дополнительного массива?", "რომელი დალაგება იძლევა O(n log n)-ის გარანტიას და არ სჭირდება დამატებითი მასივი?"),
        [[tr("Merge sort", "Слиянием", "შერწყმით"), false, tr("Merging needs an O(n) buffer.", "Слиянию нужен буфер O(n).", "შერწყმას O(n) ბუფერი სჭირდება.")], [tr("Quick sort", "Быстрая", "სწრაფი"), false, tr("Its worst case is O(n²).", "Её худший случай — O(n²).", "მისი უარესი შემთხვევა O(n²)-ია.")], [tr("Heap sort", "Пирамидальная", "გროვით"), true]],
        [tr("Look at the worst-case and memory columns together.", "Смотрите на столбцы худшего случая и памяти вместе.", "ერთად შეხედეთ უარესი შემთხვევისა და მეხსიერების სვეტებს.")],
        tr("Heap sort builds the heap inside the array itself and never exceeds O(n log n).", "Пирамидальная строит кучу прямо в массиве и никогда не превышает O(n log n).", "გროვით დალაგება გროვას თავად მასივში აგებს და O(n log n)-ს არასოდეს აჭარბებს."),
      ),
    ],
  },
  {
    id: "radix-sort",
    area: "algorithms",
    group: "sorting",
    title: tr("Radix sort", "Поразрядная сортировка", "თანრიგობრივი დალაგება"),
    summary: tr("Sort numbers digit by digit with buckets, without a single comparison.", "Сортировка чисел по разрядам с помощью корзин — без единого сравнения.", "რიცხვების დალაგება თანრიგების მიხედვით კალათებით — არც ერთი შედარების გარეშე."),
    prereqs: ["counting-sort"],
    recommended: ["choosing-a-sort"],
    minutes: 12,
    body: [
      P(
        "**Problem**: a sorting office receives 2 million parcels labelled with 6-digit postcodes and must order them by postcode. Comparing whole postcodes works, but there is a faster way when keys are fixed-length digits: sort by the last digit, then by the second-to-last, and so on.",
        "**Задача**: сортировочный центр получает 2 миллиона посылок с 6-значными индексами и должен упорядочить их по индексу. Можно сравнивать индексы целиком, но для ключей из цифр фиксированной длины есть путь быстрее: сортировать по последней цифре, затем по предпоследней и так далее.",
        "**ამოცანა**: დამხარისხებელ ცენტრს მოსდის 2 მილიონი ამანათი 6-ნიშნა საფოსტო ინდექსებით და ისინი ინდექსით უნდა დაალაგოს. შეიძლება ინდექსების მთლიანად შედარება, მაგრამ ფიქსირებული სიგრძის ციფრული გასაღებებისთვის უფრო სწრაფი გზა არსებობს: დაალაგო ბოლო ციფრით, შემდეგ ბოლოსწინათი და ასე შემდეგ.",
      ),
      P(
        "Each pass puts every number into one of 10 **buckets** by the current digit and then reads the buckets back in order 0→9. The trick is that each pass is **stable**: numbers that share the current digit keep the order the previous pass gave them. After the last pass the whole array is sorted.",
        "Каждый проход раскладывает числа по 10 **корзинам** по текущей цифре и затем собирает корзины в порядке 0→9. Секрет в том, что каждый проход **устойчив**: числа с одинаковой текущей цифрой сохраняют порядок, полученный на предыдущем проходе. После последнего прохода массив упорядочен целиком.",
        "ყოველი გავლა რიცხვებს მიმდინარე ციფრის მიხედვით 10 **კალათაში** ანაწილებს და შემდეგ კალათებს 0→9 რიგით აგროვებს. საიდუმლო ისაა, რომ ყოველი გავლა **მდგრადია**: ერთნაირი მიმდინარე ციფრის მქონე რიცხვები წინა გავლის მიერ მიცემულ რიგს ინარჩუნებენ. ბოლო გავლის შემდეგ მასივი მთლიანად დალაგებულია.",
      ),
      VIZ("sort:radix", { caption: tr("Watch the bucket rows fill for each digit, then empty back into the array.", "Смотрите, как ряды корзин заполняются по каждой цифре и затем высыпаются обратно в массив.", "უყურეთ, როგორ ივსება კალათების რიგები ყოველი ციფრისთვის და შემდეგ ბრუნდება მასივში.") }),
      OL(
        tr("Find the largest number; its digit count d is the number of passes.", "Найти наибольшее число; число его цифр d — это число проходов.", "იპოვეთ უდიდესი რიცხვი; მისი ციფრების რაოდენობა d გავლების რაოდენობაა."),
        tr("For the ones digit, then tens, then hundreds…: drop each number into bucket `(x // exp) % 10`, in the current order.", "Для единиц, затем десятков, затем сотен…: кладём каждое число в корзину `(x // exp) % 10` в текущем порядке.", "ერთეულებისთვის, შემდეგ ათეულებისთვის, ასეულებისთვის…: ყოველ რიცხვს მიმდინარე რიგით ვდებთ კალათაში `(x // exp) % 10`."),
        tr("Concatenate buckets 0 to 9. That is the new order for the next pass.", "Склеить корзины с 0 по 9. Это новый порядок для следующего прохода.", "შეაერთეთ კალათები 0-დან 9-მდე. ეს არის ახალი რიგი შემდეგი გავლისთვის."),
      ),
      TABLE(
        [tr("Pass", "Проход", "გავლა"), tr("Array after the pass", "Массив после прохода", "მასივი გავლის შემდეგ")],
        [
          [tr("start", "начало", "დასაწყისი"), "170 45 75 90 802 24 2 66"],
          [tr("ones", "единицы", "ერთეულები"), "170 90 802 2 24 45 75 66"],
          [tr("tens", "десятки", "ათეულები"), "802 2 24 45 66 170 75 90"],
          [tr("hundreds", "сотни", "ასეულები"), "2 24 45 66 75 90 170 802"],
        ],
      ),
      CX([BEST, "O(d·(n + b))", "O(n + b)"], [WORST, "O(d·(n + b))", "O(n + b)"]),
      TABLE(
        [tr("Strengths", "Сильные стороны", "ძლიერი მხარეები"), tr("Limits", "Ограничения", "შეზღუდვები")],
        [
          [tr("Linear in n when the number of digits is small", "Линейна по n при небольшом числе разрядов", "წრფივია n-ის მიმართ, როცა თანრიგები ცოტაა"), tr("Only for integers or fixed-length keys (dates, postcodes, IDs)", "Только для целых или ключей фиксированной длины (даты, индексы, ID)", "მხოლოდ მთელი რიცხვებისთვის ან ფიქსირებული სიგრძის გასაღებებისთვის (თარიღები, ინდექსები, ID)")],
          [tr("Stable", "Устойчива", "მდგრადია"), tr("Needs O(n) extra memory for the buckets", "Нужна O(n) доп. память для корзин", "კალათებისთვის O(n) დამატებითი მეხსიერება სჭირდება")],
        ],
      ),
      UL(
        tr("Sorting fixed-length records: postcodes, phone numbers, dates written as YYYYMMDD.", "Сортировка записей фиксированной длины: индексы, телефоны, даты в виде YYYYMMDD.", "ფიქსირებული სიგრძის ჩანაწერების დალაგება: ინდექსები, ტელეფონის ნომრები, YYYYMMDD ფორმატის თარიღები."),
        tr("Inside suffix-array construction and some GPU sorting libraries, where comparisons are expensive.", "Внутри построения суффиксных массивов и в некоторых библиотеках сортировки на GPU, где сравнения дороги.", "სუფიქსური მასივების აგებაში და GPU-ზე დალაგების ზოგიერთ ბიბლიოთეკაში, სადაც შედარებები ძვირია."),
      ),
      SUMMARY({
        remember: [
          tr("Sort by the least significant digit first, using a stable pass each time.", "Сортируем с младшего разряда, каждый проход устойчив.", "ვალაგებთ უმცროსი თანრიგიდან, ყოველი გავლა მდგრადია."),
          tr("Cost grows with the number of digits d, not with log n.", "Стоимость растёт с числом разрядов d, а не с log n.", "ღირებულება იზრდება თანრიგების რაოდენობა d-სთან ერთად და არა log n-თან."),
        ],
        mistakes: [tr("Starting from the most significant digit with simple buckets: the passes then undo each other.", "Начать со старшего разряда с простыми корзинами: проходы тогда портят друг друга.", "უფროსი თანრიგიდან დაწყება მარტივი კალათებით: გავლები მაშინ ერთმანეთს აფუჭებს.")],
      }),
    ],
    exercises: [
      write(
        "radix-1",
        "intermediate",
        tr("Write `radix_sort(a)` for non-negative integers, using digit buckets (no sorted() or .sort()).", "Напишите `radix_sort(a)` для неотрицательных целых через корзины по цифрам (без sorted() и .sort()).", "დაწერეთ `radix_sort(a)` არაუარყოფითი მთელი რიცხვებისთვის ციფრების კალათებით (sorted()-ისა და .sort()-ის გარეშე)."),
        {
          fn: "radix_sort",
          starter: "def radix_sort(a):\n    pass",
          tests: [["[170, 45, 75, 90, 802, 24, 2, 66]", "[2, 24, 45, 66, 75, 90, 170, 802]"], ["[]", "[]"], ["[5]", "[5]"], ["[10, 1, 100, 0]", "[0, 1, 10, 100]"], ["[3, 3, 1]", "[1, 3, 3]"]],
          solution: "def radix_sort(a):\n    if not a:\n        return []\n    exp = 1\n    while max(a) // exp > 0:\n        buckets = [[] for _ in range(10)]\n        for x in a:\n            buckets[(x // exp) % 10].append(x)\n        a = [x for b in buckets for x in b]\n        exp *= 10\n    return a",
          forbid: ["sorted", "sort"],
        },
        [tr("`(x // exp) % 10` is the digit at the current place.", "`(x // exp) % 10` — цифра в текущем разряде.", "`(x // exp) % 10` მიმდინარე თანრიგის ციფრია."), tr("Handle the empty list before calling max().", "Обработайте пустой список до вызова max().", "max()-ის გამოძახებამდე ცარიელი სია დაამუშავეთ.")],
        tr("Each pass is a stable bucket distribution; after the pass for the highest digit the list is sorted.", "Каждый проход — устойчивое распределение по корзинам; после прохода по старшей цифре список упорядочен.", "ყოველი გავლა კალათებში მდგრადი განაწილებაა; უფროსი ციფრის გავლის შემდეგ სია დალაგებულია."),
      ),
      mcq(
        "radix-2",
        "intermediate",
        tr("Why must each bucket pass keep the existing order of numbers with the same digit?", "Почему каждый проход должен сохранять порядок чисел с одинаковой цифрой?", "რატომ უნდა ინარჩუნებდეს ყოველი გავლა ერთნაირი ციფრის მქონე რიცხვების რიგს?"),
        [[tr("Otherwise the work of earlier passes on lower digits is lost", "Иначе теряется работа прошлых проходов по младшим цифрам", "თორემ იკარგება უმცროს ციფრებზე წინა გავლების შედეგი"), true], [tr("To save memory", "Чтобы экономить память", "მეხსიერების დასაზოგად"), false], [tr("It does not matter", "Это неважно", "ეს მნიშვნელოვანი არ არის"), false, tr("Try 21 and 12 with an unstable tens pass.", "Попробуйте 21 и 12 с неустойчивым проходом по десяткам.", "სცადეთ 21 და 12 არამდგრადი ათეულების გავლით.")]],
        [tr("Think about two numbers with equal tens digits.", "Подумайте о двух числах с одинаковыми десятками.", "იფიქრეთ ორ რიცხვზე ერთნაირი ათეულებით.")],
        tr("When the tens digits tie, the ones digits decide, and that order was set by the previous pass. Stability preserves it.", "При равных десятках решают единицы, а этот порядок задал предыдущий проход. Устойчивость его сохраняет.", "ტოლი ათეულებისას ერთეულები წყვეტს, ეს რიგი კი წინა გავლამ დაადგინა. მდგრადობა მას ინარჩუნებს."),
      ),
    ],
  },
  {
    id: "edit-distance",
    area: "algorithms",
    group: "dp",
    title: tr("Edit distance", "Редакционное расстояние", "რედაქტირების მანძილი"),
    summary: tr("The fewest insertions, deletions and replacements that turn one word into another: the idea behind spell-check suggestions.", "Наименьшее число вставок, удалений и замен, превращающих одно слово в другое, — основа подсказок проверки орфографии.", "ჩასმების, წაშლებისა და ჩანაცვლებების უმცირესი რაოდენობა, რომელიც ერთ სიტყვას მეორედ აქცევს — ორთოგრაფიის შეთავაზებების საფუძველი."),
    prereqs: ["lcs"],
    recommended: ["lis"],
    minutes: 14,
    body: [
      P(
        "**Problem**: a user typed \"recieve\". Which dictionary word did they mean? A spell checker measures how far each candidate is: the **edit distance** (Levenshtein distance) is the fewest single-letter insertions, deletions and replacements needed to turn one word into the other. \"recieve\" → \"receive\" is 2.",
        "**Задача**: пользователь набрал «recieve». Какое слово из словаря он имел в виду? Проверка орфографии измеряет, насколько далёк каждый кандидат: **редакционное расстояние** (расстояние Левенштейна) — наименьшее число вставок, удалений и замен одной буквы, превращающих одно слово в другое. «recieve» → «receive» — это 2.",
        "**ამოცანა**: მომხმარებელმა აკრიფა „recieve“. ლექსიკონის რომელი სიტყვა იგულისხმა? ორთოგრაფიის შემმოწმებელი ზომავს, რამდენად შორსაა თითოეული კანდიდატი: **რედაქტირების მანძილი** (ლევენშტეინის მანძილი) არის ერთი ასოს ჩასმების, წაშლებისა და ჩანაცვლებების უმცირესი რაოდენობა, რომელიც ერთ სიტყვას მეორედ აქცევს. „recieve“ → „receive“ არის 2.",
      ),
      P(
        "Trying every sequence of edits is hopeless. Dynamic programming fills a table instead: `dp[i][j]` is the distance between the first `i` letters of one word and the first `j` of the other. Each cell needs only three neighbours: above (delete), left (insert) and diagonal (replace or keep).",
        "Перебирать все последовательности правок безнадёжно. Динамическое программирование вместо этого заполняет таблицу: `dp[i][j]` — расстояние между первыми `i` буквами одного слова и первыми `j` другого. Каждой клетке нужны только три соседа: сверху (удаление), слева (вставка) и по диагонали (замена или без изменений).",
        "რედაქტირებების ყველა მიმდევრობის გადარჩევა უიმედოა. დინამიკური პროგრამირება სანაცვლოდ ცხრილს ავსებს: `dp[i][j]` არის მანძილი ერთი სიტყვის პირველ `i` ასოსა და მეორის პირველ `j` ასოს შორის. ყოველ უჯრას მხოლოდ სამი მეზობელი სჭირდება: ზემოთ (წაშლა), მარცხნივ (ჩასმა) და დიაგონალზე (ჩანაცვლება ან უცვლელად).",
      ),
      VIZ("dp:edit", { caption: tr("Yellow cells are the three neighbours the current cell depends on. At the end the path back from the corner lists the edits.", "Жёлтые клетки — три соседа, от которых зависит текущая. В конце путь назад из угла перечисляет правки.", "ყვითელი უჯრები ის სამი მეზობელია, რომლებზეც მიმდინარე უჯრაა დამოკიდებული. ბოლოს კუთხიდან უკან გზა რედაქტირებებს ჩამოთვლის.") }),
      OL(
        tr("Row 0 is 0, 1, 2…: building j letters from nothing takes j insertions. Column 0 likewise takes i deletions.", "Строка 0 — это 0, 1, 2…: получить j букв из пустоты — j вставок. Столбец 0 аналогично — i удалений.", "სტრიქონი 0 არის 0, 1, 2…: ცარიელიდან j ასოს მიღება j ჩასმაა. სვეტი 0 ანალოგიურად — i წაშლა."),
        tr("If the letters match, copy the diagonal: nothing to fix here.", "Если буквы совпадают, берём диагональ: здесь нечего править.", "თუ ასოები ემთხვევა, დიაგონალს ვიღებთ: აქ გასასწორებელი არაფერია."),
        tr("Otherwise take 1 + the smallest of above, left and diagonal.", "Иначе берём 1 + наименьшее из верхней, левой и диагональной.", "წინააღმდეგ შემთხვევაში ვიღებთ 1 + უმცირესს ზედა, მარცხენა და დიაგონალურს შორის."),
        tr("The answer is the bottom-right cell. Walking back shows which edits were used.", "Ответ — правая нижняя клетка. Обратный проход показывает, какие правки использованы.", "პასუხი ქვედა მარჯვენა უჯრაა. უკან სვლა აჩვენებს, რომელი რედაქტირებები გამოიყენეს."),
      ),
      CX([tr("Time", "Время", "დრო"), "O(m·n)", "O(m·n)"], [tr("Only the distance, two rows", "Только расстояние, две строки", "მხოლოდ მანძილი, ორი სტრიქონი"), "O(m·n)", "O(min(m, n))"]),
      UL(
        tr("Spell checkers and \"did you mean…?\" in search boxes.", "Проверка орфографии и «возможно, вы имели в виду…» в поиске.", "ორთოგრაფიის შემოწმება და „ხომ არ გულისხმობდით…?“ საძიებო ველებში."),
        tr("Comparing DNA sequences, where an edit is a mutation.", "Сравнение последовательностей ДНК, где правка — это мутация.", "დნმ-ის მიმდევრობების შედარება, სადაც რედაქტირება მუტაციაა."),
        tr("`diff` tools that show what changed between two versions of a file.", "Утилиты `diff`, показывающие изменения между двумя версиями файла.", "`diff` ხელსაწყოები, რომლებიც ფაილის ორ ვერსიას შორის ცვლილებებს აჩვენებს."),
      ),
      SUMMARY({
        remember: [
          tr("dp[i][j] compares prefixes; each cell looks at three neighbours.", "dp[i][j] сравнивает префиксы; каждая клетка смотрит на трёх соседей.", "dp[i][j] პრეფიქსებს ადარებს; ყოველი უჯრა სამ მეზობელს უყურებს."),
          tr("Matching letters cost 0 (diagonal); otherwise 1 + min(delete, insert, replace).", "Совпадающие буквы стоят 0 (диагональ); иначе 1 + min(удалить, вставить, заменить).", "დამთხვეული ასოები 0 ღირს (დიაგონალი); სხვაგვარად 1 + min(წაშლა, ჩასმა, ჩანაცვლება)."),
        ],
        terms: [[tr("Levenshtein distance", "Расстояние Левенштейна", "ლევენშტეინის მანძილი"), tr("Edit distance with insert, delete and replace, each costing 1.", "Редакционное расстояние со вставкой, удалением и заменой стоимостью 1.", "რედაქტირების მანძილი ჩასმით, წაშლითა და ჩანაცვლებით, თითოეული 1 ღირს.")]],
        mistakes: [tr("Forgetting to fill row 0 and column 0, so every distance comes out too small.", "Забыть заполнить строку 0 и столбец 0 — тогда все расстояния получаются слишком малыми.", "სტრიქონი 0-ისა და სვეტი 0-ის შევსების დავიწყება — მაშინ ყველა მანძილი ძალიან მცირე გამოდის.")],
      }),
    ],
    exercises: [
      write(
        "edit-1",
        "advanced",
        tr("Write `edit_distance(a, b)`.", "Напишите `edit_distance(a, b)`.", "დაწერეთ `edit_distance(a, b)`."),
        {
          fn: "edit_distance",
          starter: "def edit_distance(a, b):\n    pass",
          tests: [['"kitten", "sitting"', "3"], ['"flaw", "lawn"', "2"], ['"", "abc"', "3"], ['"same", "same"', "0"], ['"recieve", "receive"', "2"]],
          solution: "def edit_distance(a, b):\n    m, n = len(a), len(b)\n    dp = [[0] * (n + 1) for _ in range(m + 1)]\n    for i in range(m + 1):\n        dp[i][0] = i\n    for j in range(n + 1):\n        dp[0][j] = j\n    for i in range(1, m + 1):\n        for j in range(1, n + 1):\n            if a[i - 1] == b[j - 1]:\n                dp[i][j] = dp[i - 1][j - 1]\n            else:\n                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])\n    return dp[m][n]",
        },
        [tr("Make a (len(a)+1) × (len(b)+1) table.", "Создайте таблицу (len(a)+1) × (len(b)+1).", "შექმენით (len(a)+1) × (len(b)+1) ცხრილი."), tr("Fill row 0 and column 0 with 0, 1, 2…", "Заполните строку 0 и столбец 0 числами 0, 1, 2…", "შეავსეთ სტრიქონი 0 და სვეტი 0 რიცხვებით 0, 1, 2…")],
        tr("Each cell is computed once from three neighbours: O(m·n).", "Каждая клетка считается один раз из трёх соседей: O(m·n).", "ყოველი უჯრა ერთხელ ითვლება სამი მეზობლიდან: O(m·n)."),
      ),
      predict(
        "edit-2",
        "intermediate",
        tr("What is the edit distance between \"cat\" and \"cut\"?", "Каково редакционное расстояние между «cat» и «cut»?", "რა არის რედაქტირების მანძილი „cat“-სა და „cut“-ს შორის?"),
        'print(edit_distance("cat", "cut"))',
        [["1", true], ["2", false, tr("A delete plus an insert works, but one replacement is cheaper.", "Удаление плюс вставка тоже работают, но одна замена дешевле.", "წაშლა და ჩასმაც გამოდგება, მაგრამ ერთი ჩანაცვლება იაფია.")], ["0", false]],
        [tr("Only the middle letter differs.", "Отличается только средняя буква.", "მხოლოდ შუა ასო განსხვავდება.")],
        tr("Replace a with u: one edit.", "Заменить a на u: одна правка.", "a-ს ჩანაცვლება u-თი: ერთი რედაქტირება."),
      ),
    ],
  },
  {
    id: "lis",
    area: "algorithms",
    group: "dp",
    title: tr("Longest increasing subsequence", "Наибольшая возрастающая подпоследовательность", "უგრძესი ზრდადი ქვემიმდევრობა"),
    summary: tr("Find the longest run of values that keep growing, not necessarily next to each other.", "Найти самую длинную цепочку растущих значений, не обязательно соседних.", "იპოვეთ ზრდადი მნიშვნელობების უგრძესი ჯაჭვი, არა აუცილებლად მეზობლების."),
    prereqs: ["fibonacci"],
    recommended: ["edit-distance", "binary-search"],
    minutes: 12,
    body: [
      P(
        "**Problem**: a shop records its daily sales. What is the longest sequence of days, in order but with gaps allowed, on which sales strictly grew? For 3, 10, 2, 1, 20, 4, 6, 7 the answer is 4 (3, 4, 6, 7). A **subsequence** keeps the order but may skip elements.",
        "**Задача**: магазин записывает дневные продажи. Какова самая длинная последовательность дней, по порядку, но с пропусками, на которой продажи строго росли? Для 3, 10, 2, 1, 20, 4, 6, 7 ответ 4 (3, 4, 6, 7). **Подпоследовательность** сохраняет порядок, но может пропускать элементы.",
        "**ამოცანა**: მაღაზია დღიურ გაყიდვებს იწერს. რომელია დღეების უგრძესი მიმდევრობა, რიგით, მაგრამ გამოტოვებებით, როცა გაყიდვები მკაცრად იზრდებოდა? 3, 10, 2, 1, 20, 4, 6, 7-ისთვის პასუხია 4 (3, 4, 6, 7). **ქვემიმდევრობა** რიგს ინარჩუნებს, მაგრამ შეიძლება ელემენტები გამოტოვოს.",
      ),
      P(
        "Let `dp[i]` be the length of the longest increasing subsequence that **ends at** `a[i]`. To compute it, look at every earlier `j` with `a[j] < a[i]`: the run ending at `j` can be extended by `a[i]`. So `dp[i] = 1 + max(dp[j])` over those `j`, or 1 if there is none.",
        "Пусть `dp[i]` — длина наибольшей возрастающей подпоследовательности, **оканчивающейся на** `a[i]`. Чтобы её найти, смотрим на все прежние `j` с `a[j] < a[i]`: цепочку, оканчивающуюся на `j`, можно продлить элементом `a[i]`. Значит, `dp[i] = 1 + max(dp[j])` по таким `j`, или 1, если их нет.",
        "ვთქვათ, `dp[i]` არის უგრძესი ზრდადი ქვემიმდევრობის სიგრძე, რომელიც **მთავრდება** `a[i]`-ზე. მის საპოვნელად ვუყურებთ ყველა წინა `j`-ს, სადაც `a[j] < a[i]`: `j`-ზე დამთავრებული ჯაჭვი შეიძლება `a[i]`-ით გაგრძელდეს. ამიტომ `dp[i] = 1 + max(dp[j])` ასეთ `j`-ებზე, ან 1, თუ ასეთი არ არის.",
      ),
      VIZ("dp:lis"),
      CX([tr("Table DP", "Табличное DP", "ცხრილური DP"), "O(n²)", "O(n)"], [tr("Patience sorting with binary search", "«Пасьянс» с двоичным поиском", "„პასიანსი“ ორობითი ძებნით"), "O(n log n)", "O(n)"]),
      CODE(`
from bisect import bisect_left

def lis_length(a):            # O(n log n)
    tails = []                # tails[k]: smallest end of a run of length k+1
    for x in a:
        k = bisect_left(tails, x)
        if k == len(tails):
            tails.append(x)
        else:
            tails[k] = x
    return len(tails)
`, "python", tr("The faster version keeps, for each length, the smallest possible last value, and places each new value with binary search.", "Быстрая версия хранит для каждой длины наименьшее возможное последнее значение и ставит каждое новое значение двоичным поиском.", "სწრაფი ვერსია ყოველი სიგრძისთვის ინახავს უმცირეს შესაძლო ბოლო მნიშვნელობას და ყოველ ახალს ორობითი ძებნით სვამს.")),
      UL(
        tr("Spotting the longest growth streak in prices, scores or measurements.", "Поиск самой длинной полосы роста в ценах, баллах или измерениях.", "ზრდის უგრძესი პერიოდის პოვნა ფასებში, ქულებსა თუ გაზომვებში."),
        tr("Box stacking and envelope nesting puzzles: sort by one dimension, run LIS on the other.", "Задачи о стопке коробок и вложенных конвертах: сортируем по одному измерению, LIS — по другому.", "ყუთების დაწყობისა და კონვერტების ჩადების ამოცანები: ერთი განზომილებით ვალაგებთ, მეორეზე LIS-ს ვუშვებთ."),
      ),
      SUMMARY({
        remember: [
          tr("Define dp[i] as the best answer that ends exactly at position i.", "Определяйте dp[i] как лучший ответ, оканчивающийся ровно в позиции i.", "განსაზღვრეთ dp[i], როგორც საუკეთესო პასუხი, რომელიც ზუსტად i პოზიციაზე მთავრდება."),
          tr("The final answer is the maximum over all dp[i], not dp[n−1].", "Итоговый ответ — максимум по всем dp[i], а не dp[n−1].", "საბოლოო პასუხი ყველა dp[i]-ის მაქსიმუმია და არა dp[n−1]."),
        ],
        mistakes: [tr("Confusing a subsequence (gaps allowed) with a subarray (consecutive).", "Путать подпоследовательность (с пропусками) с подмассивом (подряд).", "ქვემიმდევრობის (გამოტოვებებით) აღრევა ქვემასივთან (ზედიზედ).")],
      }),
    ],
    exercises: [
      write(
        "lis-1",
        "intermediate",
        tr("Write `lis(a)`: the length of the longest strictly increasing subsequence.", "Напишите `lis(a)`: длину наибольшей строго возрастающей подпоследовательности.", "დაწერეთ `lis(a)`: უგრძესი მკაცრად ზრდადი ქვემიმდევრობის სიგრძე."),
        {
          fn: "lis",
          starter: "def lis(a):\n    pass",
          tests: [["[3, 10, 2, 1, 20, 4, 6, 7]", "4"], ["[]", "0"], ["[5, 4, 3]", "1"], ["[1, 2, 2, 3]", "3"], ["[0, 8, 4, 12, 2, 10, 6, 14, 1, 9]", "4"]],
          solution: "def lis(a):\n    dp = [1] * len(a)\n    for i in range(len(a)):\n        for j in range(i):\n            if a[j] < a[i]:\n                dp[i] = max(dp[i], dp[j] + 1)\n    return max(dp, default=0)",
        },
        [tr("dp[i] = 1 + the best dp[j] with j < i and a[j] < a[i].", "dp[i] = 1 + лучшее dp[j] при j < i и a[j] < a[i].", "dp[i] = 1 + საუკეთესო dp[j], სადაც j < i და a[j] < a[i]."), tr("Return max(dp, default=0) for the empty list.", "Верните max(dp, default=0) для пустого списка.", "ცარიელი სიისთვის დააბრუნეთ max(dp, default=0).")],
        tr("Every pair (j, i) is checked once: O(n²).", "Каждая пара (j, i) проверяется один раз: O(n²).", "ყოველი წყვილი (j, i) ერთხელ მოწმდება: O(n²)."),
      ),
      mcq(
        "lis-2",
        "beginner",
        tr("Which of these is an increasing subsequence of 5, 1, 6, 2, 7?", "Что из этого — возрастающая подпоследовательность 5, 1, 6, 2, 7?", "რომელია ამათგან 5, 1, 6, 2, 7-ის ზრდადი ქვემიმდევრობა?"),
        [["5, 6, 7", true], ["1, 2, 5", false, tr("5 comes before 1 and 2 in the list, so the order breaks.", "5 стоит в списке раньше 1 и 2, порядок нарушается.", "5 სიაში 1-სა და 2-ზე ადრეა, რიგი ირღვევა.")], ["6, 2, 7", false, tr("6 > 2, so it is not increasing.", "6 > 2, значит, не возрастает.", "6 > 2, ესე იგი, არ იზრდება.")]],
        [tr("Keep the original order and only skip elements.", "Сохраняйте исходный порядок и лишь пропускайте элементы.", "შეინარჩუნეთ საწყისი რიგი და მხოლოდ გამოტოვეთ ელემენტები.")],
        tr("5, 6, 7 appear in this order and keep growing.", "5, 6, 7 идут в этом порядке и растут.", "5, 6, 7 ამ რიგით მოდის და იზრდება."),
      ),
    ],
  },
  {
    id: "kmp",
    area: "algorithms",
    group: "strings",
    title: tr("String search and KMP", "Поиск подстроки и КМП", "ქვესტრიქონის ძებნა და KMP"),
    summary: tr("Find a word in a long text: the naive method, and Knuth–Morris–Pratt, which never reads a letter of the text twice.", "Найти слово в длинном тексте: наивный способ и Кнут — Моррис — Пратт, который никогда не читает букву текста дважды.", "სიტყვის პოვნა გრძელ ტექსტში: გულუბრყვილო ხერხი და კნუტ–მორის–პრატი, რომელიც ტექსტის ასოს ორჯერ არასოდეს კითხულობს."),
    prereqs: ["strings", "complexity"],
    recommended: ["tries"],
    minutes: 15,
    body: [
      P(
        "**Problem**: find every place where a pattern of length m appears in a text of length n, as Ctrl+F does. The **naive** method tries every start position and compares letters until one differs. On texts like `aaaa…ab` with the pattern `aaab` it re-reads the same letters again and again: up to n·m comparisons.",
        "**Задача**: найти все вхождения образца длины m в текст длины n, как делает Ctrl+F. **Наивный** способ пробует каждую стартовую позицию и сравнивает буквы до первого несовпадения. На текстах вроде `aaaa…ab` с образцом `aaab` он снова и снова перечитывает одни и те же буквы: до n·m сравнений.",
        "**ამოცანა**: იპოვეთ ყველა ადგილი, სადაც m სიგრძის ნიმუში გვხვდება n სიგრძის ტექსტში, როგორც ამას Ctrl+F აკეთებს. **გულუბრყვილო** ხერხი ცდის ყოველ საწყის პოზიციას და ადარებს ასოებს პირველ განსხვავებამდე. ისეთ ტექსტებზე, როგორიცაა `aaaa…ab` ნიმუშით `aaab`, ის ერთსა და იმავე ასოებს ისევ და ისევ კითხულობს: n·m-მდე შედარება.",
      ),
      CODE(`
def naive_search(text, pat):
    hits = []
    for start in range(len(text) - len(pat) + 1):
        if text[start:start + len(pat)] == pat:
            hits.append(start)
    return hits
`),
      H("The KMP idea", "Идея КМП", "KMP-ის იდეა"),
      P(
        "When a mismatch happens after k matched letters, those k letters are already known: they are the start of the pattern. KMP precomputes, for every prefix of the pattern, the length of its longest proper prefix that is also a suffix (the **lps** table). On a mismatch it slides the pattern so that this overlap lines up, and **never moves backwards in the text**.",
        "Когда несовпадение случается после k совпавших букв, эти k букв уже известны: это начало образца. КМП заранее считает для каждого префикса образца длину его наибольшего собственного префикса, совпадающего с суффиксом (таблица **lps**). При несовпадении образец сдвигается так, чтобы это перекрытие совпало, и **по тексту назад не возвращается никогда**.",
        "როცა k დამთხვეული ასოს შემდეგ შეუსაბამობა ხდება, ეს k ასო უკვე ცნობილია: ეს ნიმუშის დასაწყისია. KMP წინასწარ ითვლის ნიმუშის ყოველი პრეფიქსისთვის მისი უდიდესი საკუთრივი პრეფიქსის სიგრძეს, რომელიც სუფიქსიც არის (ცხრილი **lps**). შეუსაბამობისას ნიმუში ისე იწევა, რომ ეს გადაფარვა დაემთხვეს, და **ტექსტში უკან არასოდეს ბრუნდება**.",
      ),
      VIZ("str:kmp", { caption: tr("The text row never rewinds: i only moves right. Only the pattern row slides, guided by lps.", "Строка текста никогда не откатывается: i движется только вправо. Сдвигается только образец, по таблице lps.", "ტექსტის სტრიქონი არასოდეს ბრუნდება: i მხოლოდ მარჯვნივ მოძრაობს. იწევა მხოლოდ ნიმუში, lps-ის მიხედვით.") }),
      TABLE(
        [tr("Method", "Метод", "მეთოდი"), tr("Preparation", "Подготовка", "მომზადება"), tr("Search", "Поиск", "ძებნა"), tr("Idea", "Идея", "იდეა")],
        [
          [tr("Naive", "Наивный", "გულუბრყვილო"), "—", "O(n·m)", tr("Try every start", "Пробовать каждую позицию", "ყოველი საწყისის ცდა")],
          ["KMP", "O(m)", "O(n)", tr("Reuse matched letters via the lps table", "Переиспользовать совпавшие буквы через lps", "დამთხვეული ასოების ხელახლა გამოყენება lps-ით")],
          ["Rabin–Karp", "O(m)", tr("O(n + m) expected", "O(n + m) в среднем", "O(n + m) საშუალოდ"), tr("Compare rolling hashes, check letters only on equal hash", "Сравнивать скользящие хеши, буквы — только при равном хеше", "მოცურავე ჰეშების შედარება, ასოები — მხოლოდ ტოლი ჰეშისას")],
          [tr("Trie", "Префиксное дерево", "პრეფიქსული ხე"), tr("O(total length of words)", "O(сумма длин слов)", "O(სიტყვების ჯამური სიგრძე)"), tr("O(length of query)", "O(длина запроса)", "O(მოთხოვნის სიგრძე)"), tr("Many patterns or prefix lookups", "Много образцов или поиск по префиксу", "ბევრი ნიმუში ან პრეფიქსით ძებნა")],
        ],
      ),
      TIP(
        "In everyday Python, `text.find(pat)` and `pat in text` are already fast and well tested. KMP matters when you build a search tool yourself, stream text you cannot re-read, or need guaranteed linear time.",
        "В обычном Python `text.find(pat)` и `pat in text` уже быстры и хорошо проверены. КМП важен, когда вы сами пишете инструмент поиска, обрабатываете поток, который нельзя перечитать, или нужна гарантированно линейная скорость.",
        "ჩვეულებრივ Python-ში `text.find(pat)` და `pat in text` უკვე სწრაფი და კარგად შემოწმებულია. KMP მნიშვნელოვანია, როცა ძებნის ხელსაწყოს თავად წერთ, ამუშავებთ ნაკადს, რომლის თავიდან წაკითხვაც შეუძლებელია, ან გჭირდებათ გარანტირებული წრფივი სიჩქარე.",
      ),
      SUMMARY({
        remember: [
          tr("Naive search can cost n·m; KMP costs n + m.", "Наивный поиск может стоить n·m; КМП — n + m.", "გულუბრყვილო ძებნა შეიძლება n·m დაჯდეს; KMP — n + m."),
          tr("lps[i] = length of the longest proper prefix of pattern[0..i] that is also its suffix.", "lps[i] — длина наибольшего собственного префикса pattern[0..i], являющегося и его суффиксом.", "lps[i] — pattern[0..i]-ის უდიდესი საკუთრივი პრეფიქსის სიგრძე, რომელიც მისი სუფიქსიც არის."),
          tr("On a mismatch, KMP moves the pattern, never the text pointer.", "При несовпадении КМП двигает образец, а не указатель в тексте.", "შეუსაბამობისას KMP ნიმუშს წევს და არა ტექსტის მაჩვენებელს."),
        ],
        terms: [[tr("Proper prefix", "Собственный префикс", "საკუთრივი პრეფიქსი"), tr("A prefix shorter than the whole string.", "Префикс короче всей строки.", "პრეფიქსი, რომელიც მთელ სტრიქონზე მოკლეა.")]],
        lookup: [tr("Z-algorithm and Boyer–Moore: other linear-time matchers with different trade-offs.", "Z-алгоритм и Бойер — Мур: другие линейные методы с иными компромиссами.", "Z-ალგორითმი და ბოიერ–მური: სხვა წრფივი მეთოდები განსხვავებული კომპრომისებით.")],
      }),
    ],
    exercises: [
      write(
        "kmp-1",
        "advanced",
        tr("Write `prefix_table(p)`: the KMP lps list for pattern p.", "Напишите `prefix_table(p)`: список lps КМП для образца p.", "დაწერეთ `prefix_table(p)`: KMP-ის lps სია ნიმუშისთვის p."),
        {
          fn: "prefix_table",
          starter: "def prefix_table(p):\n    pass",
          tests: [['"ababd"', "[0, 0, 1, 2, 0]"], ['"aaaa"', "[0, 1, 2, 3]"], ['"aabaaab"', "[0, 1, 0, 1, 2, 2, 3]"], ['"abc"', "[0, 0, 0]"], ['""', "[]"]],
          solution: "def prefix_table(p):\n    lps = [0] * len(p)\n    k = 0\n    for i in range(1, len(p)):\n        while k > 0 and p[i] != p[k]:\n            k = lps[k - 1]\n        if p[i] == p[k]:\n            k += 1\n        lps[i] = k\n    return lps",
        },
        [tr("k is the length of the current matched prefix.", "k — длина текущего совпавшего префикса.", "k მიმდინარე დამთხვეული პრეფიქსის სიგრძეა."), tr("On a mismatch, fall back with k = lps[k - 1] instead of resetting to 0.", "При несовпадении откатывайтесь k = lps[k - 1], а не сбрасывайте в 0.", "შეუსაბამობისას დაიხიეთ k = lps[k - 1]-ით და არ ჩამოაგდოთ 0-მდე.")],
        tr("The pattern is matched against itself with the same fall-back rule KMP uses on the text, so building the table is O(m).", "Образец сопоставляется сам с собой по тому же правилу отката, что и в тексте, поэтому таблица строится за O(m).", "ნიმუში საკუთარ თავს ედარება იმავე დახევის წესით, რასაც KMP ტექსტზე იყენებს, ამიტომ ცხრილი O(m)-ში აიგება."),
      ),
      mcq(
        "kmp-2",
        "intermediate",
        tr("What does KMP gain over naive search?", "Что КМП выигрывает у наивного поиска?", "რას იგებს KMP გულუბრყვილო ძებნასთან შედარებით?"),
        [[tr("It never re-reads text letters it has already matched", "Он не перечитывает уже совпавшие буквы текста", "ის აღარ კითხულობს ტექსტის უკვე დამთხვეულ ასოებს"), true], [tr("It needs no memory", "Ему не нужна память", "მას მეხსიერება არ სჭირდება"), false, tr("The lps table takes O(m).", "Таблица lps занимает O(m).", "lps ცხრილი O(m)-ს იკავებს.")], [tr("It works only on sorted text", "Он работает только на отсортированном тексте", "ის მხოლოდ დალაგებულ ტექსტზე მუშაობს"), false]],
        [tr("Watch the i variable in the visualization.", "Следите за переменной i в визуализации.", "ვიზუალიზაციაში ცვლად i-ს უყურეთ.")],
        tr("The text pointer only moves forward, which caps the work at O(n) for the search.", "Указатель в тексте движется только вперёд, что ограничивает поиск O(n).", "ტექსტის მაჩვენებელი მხოლოდ წინ მოძრაობს, რაც ძებნას O(n)-ით ზღუდავს."),
      ),
    ],
  },
  {
    id: "sliding-window",
    area: "algorithms",
    group: "techniques",
    title: tr("Prefix sums and sliding windows", "Префиксные суммы и скользящее окно", "პრეფიქსული ჯამები და მოცურავე ფანჯარა"),
    summary: tr("Answer range questions without recounting: precompute running totals, or slide a window and update it in O(1).", "Отвечать на вопросы об отрезках без пересчёта: заранее посчитать накопленные суммы или сдвигать окно с обновлением за O(1).", "მონაკვეთებზე კითხვებზე პასუხი ხელახლა დათვლის გარეშე: წინასწარ დათვლილი დაგროვილი ჯამები ან ფანჯრის გაწევა O(1) განახლებით."),
    prereqs: ["loops", "complexity"],
    recommended: ["two-pointers"],
    minutes: 14,
    body: [
      P(
        "**Problem 1**: a fitness app stores steps for each day of the year and answers questions like \"how many steps from day 40 to day 75?\" thousands of times. Adding up the range each time costs O(n) per question. **Prefix sums** do the adding once.",
        "**Задача 1**: фитнес-приложение хранит шаги за каждый день года и тысячи раз отвечает на вопросы вроде «сколько шагов с 40-го по 75-й день?». Складывать отрезок каждый раз — O(n) на вопрос. **Префиксные суммы** делают сложение один раз.",
        "**ამოცანა 1**: ფიტნეს-აპლიკაცია წლის ყოველი დღის ნაბიჯებს ინახავს და ათასობითჯერ პასუხობს კითხვებზე, როგორიცაა „რამდენი ნაბიჯი 40-ე დღიდან 75-ე დღემდე?“. მონაკვეთის ყოველ ჯერზე შეკრება კითხვაზე O(n) ჯდება. **პრეფიქსული ჯამები** შეკრებას ერთხელ აკეთებს.",
      ),
      VIZ("arr:prefix"),
      P(
        "**Problem 2**: find the 7 consecutive days with the most steps. Recomputing each window costs k additions; a **sliding window** reuses the previous sum: add the day that enters, subtract the day that leaves.",
        "**Задача 2**: найти 7 дней подряд с наибольшим числом шагов. Пересчёт каждого окна — k сложений; **скользящее окно** переиспользует прошлую сумму: прибавить вошедший день, вычесть вышедший.",
        "**ამოცანა 2**: იპოვეთ ზედიზედ 7 დღე ყველაზე მეტი ნაბიჯით. ყოველი ფანჯრის ხელახლა დათვლა k მიმატებაა; **მოცურავე ფანჯარა** წინა ჯამს ხელახლა იყენებს: დაუმატე შემოსული დღე, გამოაკელი გასული.",
      ),
      VIZ("arr:window"),
      TABLE(
        [tr("Question", "Вопрос", "კითხვა"), tr("Naive", "Наивно", "გულუბრყვილოდ"), tr("With the technique", "С приёмом", "ხერხით")],
        [
          [tr("q range sums on n values", "q сумм отрезков на n значениях", "q მონაკვეთის ჯამი n მნიშვნელობაზე"), "O(q·n)", tr("O(n + q) with prefix sums", "O(n + q) с префиксными суммами", "O(n + q) პრეფიქსული ჯამებით")],
          [tr("Best window of length k", "Лучшее окно длины k", "k სიგრძის საუკეთესო ფანჯარა"), "O(n·k)", tr("O(n) with a sliding window", "O(n) со скользящим окном", "O(n) მოცურავე ფანჯრით")],
          [tr("Longest stretch with a condition (e.g. no repeated letter)", "Самый длинный участок с условием (например, без повторов)", "უგრძესი მონაკვეთი პირობით (მაგ. გამეორების გარეშე)"), "O(n²)", tr("O(n) with a variable-size window", "O(n) с окном переменной длины", "O(n) ცვლადი სიგრძის ფანჯრით")],
        ],
      ),
      WARN(
        "Sliding a window by add/subtract only works when the quantity can be undone (sums, counts). For a window maximum you need a different helper, a monotonic deque.",
        "Сдвиг окна прибавлением и вычитанием работает только для величин, которые можно «откатить» (суммы, счётчики). Для максимума в окне нужен другой помощник — монотонная очередь.",
        "ფანჯრის მიმატება-გამოკლებით გაწევა მუშაობს მხოლოდ ისეთი სიდიდეებისთვის, რომელთა „უკან დაბრუნება“ შეიძლება (ჯამები, მთვლელები). ფანჯრის მაქსიმუმისთვის სხვა დამხმარე გჭირდებათ — მონოტონური დეკი.",
      ),
      SUMMARY({
        remember: [
          tr("p[i] = sum of the first i values; sum(a[lo..hi]) = p[hi+1] − p[lo].", "p[i] — сумма первых i значений; sum(a[lo..hi]) = p[hi+1] − p[lo].", "p[i] — პირველი i მნიშვნელობის ჯამი; sum(a[lo..hi]) = p[hi+1] − p[lo]."),
          tr("A sliding window updates in O(1): add what enters, remove what leaves.", "Скользящее окно обновляется за O(1): прибавь вошедшее, убери вышедшее.", "მოცურავე ფანჯარა O(1)-ში ახლდება: დაუმატე შემოსული, მოაშორე გასული."),
          tr("Both trade a little preparation for many cheap answers.", "Оба приёма меняют немного подготовки на много дешёвых ответов.", "ორივე ხერხი ცოტა მომზადებას ბევრ იაფ პასუხზე ცვლის."),
        ],
        mistakes: [tr("Off-by-one: p has n + 1 entries, and the range sum uses p[hi + 1].", "Ошибка на единицу: в p n + 1 элементов, а сумма отрезка использует p[hi + 1].", "ერთით შეცდომა: p-ში n + 1 ელემენტია, მონაკვეთის ჯამი კი p[hi + 1]-ს იყენებს.")],
      }),
    ],
    exercises: [
      write(
        "window-1",
        "intermediate",
        tr("Write `max_window(a, k)`: the largest sum of k consecutive values. Must run in O(n).", "Напишите `max_window(a, k)`: наибольшую сумму k подряд идущих значений. Должна работать за O(n).", "დაწერეთ `max_window(a, k)`: k ზედიზედ მნიშვნელობის უდიდესი ჯამი. უნდა იმუშაოს O(n)-ში."),
        {
          fn: "max_window",
          starter: "def max_window(a, k):\n    pass",
          tests: [["[4, 2, 12, 3, 8, 1, 9, 7, 5, 6], 3", "23"], ["[1, 2, 3], 3", "6"], ["[5], 1", "5"], ["[-1, -2, -3, -4], 2", "-3"], ["[3, 1, 4, 1, 5, 9, 2, 6], 4", "22"]],
          solution: "def max_window(a, k):\n    s = sum(a[:k])\n    best = s\n    for i in range(k, len(a)):\n        s += a[i] - a[i - k]\n        best = max(best, s)\n    return best",
        },
        [tr("Start with the sum of the first k values.", "Начните с суммы первых k значений.", "დაიწყეთ პირველი k მნიშვნელობის ჯამით."), tr("Each step: s += a[i] − a[i − k].", "Каждый шаг: s += a[i] − a[i − k].", "ყოველი ნაბიჯი: s += a[i] − a[i − k].")],
        tr("One pass with constant work per step: O(n).", "Один проход с постоянной работой на шаг: O(n).", "ერთი გავლა მუდმივი სამუშაოთი ნაბიჯზე: O(n)."),
      ),
      predict(
        "prefix-1",
        "beginner",
        tr("p is the prefix-sum list of a = [5, 3, 8, 6]. What is p?", "p — список префиксных сумм для a = [5, 3, 8, 6]. Каков p?", "p არის a = [5, 3, 8, 6]-ის პრეფიქსული ჯამების სია. როგორია p?"),
        "a = [5, 3, 8, 6]\np = [0]\nfor x in a:\n    p.append(p[-1] + x)\nprint(p)",
        [["[0, 5, 8, 16, 22]", true], ["[5, 8, 16, 22]", false, tr("p starts with 0, the sum of nothing.", "p начинается с 0 — суммы пустого.", "p 0-ით იწყება — ცარიელის ჯამით.")], ["[0, 5, 3, 8, 6]", false]],
        [tr("Each new entry is the previous entry plus the next value.", "Каждый новый элемент — предыдущий плюс следующее значение.", "ყოველი ახალი ელემენტი წინას პლუს შემდეგი მნიშვნელობაა.")],
        tr("0, 0+5, 5+3, 8+8, 16+6.", "0, 0+5, 5+3, 8+8, 16+6.", "0, 0+5, 5+3, 8+8, 16+6."),
      ),
    ],
  },
  {
    id: "a-star",
    area: "algorithms",
    group: "graphs",
    title: tr("A* search", "Поиск A*", "A* ძებნა"),
    summary: tr("Dijkstra with a sense of direction: a good guess of the remaining distance finds the same shortest route while exploring far less of the map.", "Дейкстра с чувством направления: хорошая оценка оставшегося пути находит тот же кратчайший маршрут, исследуя гораздо меньше карты.", "დეიქსტრა მიმართულების შეგრძნებით: დარჩენილი გზის კარგი შეფასება იმავე უმოკლეს მარშრუტს პოულობს რუკის გაცილებით მცირე ნაწილის შესწავლით."),
    prereqs: ["dijkstra"],
    recommended: ["bfs"],
    minutes: 15,
    body: [
      P(
        "**Problem**: a delivery robot must cross a city grid from its depot S to a customer G, around buildings. Dijkstra finds the shortest route, but it spreads out evenly in every direction, including away from the customer. **A*** adds a guess `h(n)` of the distance still to go and always expands the cell with the smallest `f = g + h`, where `g` is the distance already travelled.",
        "**Задача**: робот-курьер должен пересечь городскую сетку от склада S до клиента G, огибая здания. Дейкстра найдёт кратчайший маршрут, но расходится равномерно во все стороны, в том числе прочь от клиента. **A*** добавляет оценку `h(n)` оставшегося пути и всегда раскрывает клетку с наименьшим `f = g + h`, где `g` — уже пройденное расстояние.",
        "**ამოცანა**: მიმტანმა რობოტმა ქალაქის ბადე უნდა გადაკვეთოს საწყობიდან S კლიენტამდე G, შენობების გვერდის ავლით. დეიქსტრა იპოვის უმოკლეს მარშრუტს, მაგრამ ყველა მიმართულებით თანაბრად ვრცელდება, მათ შორის კლიენტისგან მოშორებითაც. **A*** უმატებს დარჩენილი გზის შეფასებას `h(n)` და ყოველთვის ხსნის უჯრას უმცირესი `f = g + h`-ით, სადაც `g` უკვე გავლილი მანძილია.",
      ),
      VIZ("path:astar", { caption: tr("Switch between A* and Dijkstra on the same map and compare the \"expanded\" counter: the route length stays the same.", "Переключайтесь между A* и Дейкстрой на одной карте и сравнивайте счётчик «expanded»: длина маршрута не меняется.", "გადაერთეთ A*-სა და დეიქსტრას შორის ერთსა და იმავე რუკაზე და შეადარეთ მთვლელი „expanded“: მარშრუტის სიგრძე არ იცვლება.") }),
      H("When is the guess safe?", "Когда оценка безопасна?", "როდის არის შეფასება უსაფრთხო?"),
      P(
        "The answer is guaranteed to be shortest if `h` never **overestimates** the true remaining distance (it is **admissible**). On a grid where you move up, down, left and right, the Manhattan distance `|dr| + |dc|` is admissible: walls can only make the real route longer. With `h = 0` A* becomes exactly Dijkstra.",
        "Ответ гарантированно кратчайший, если `h` никогда **не переоценивает** настоящий оставшийся путь (оценка **допустима**). На сетке с ходами вверх, вниз, влево и вправо манхэттенское расстояние `|dr| + |dc|` допустимо: стены могут лишь удлинить реальный путь. При `h = 0` A* становится в точности Дейкстрой.",
        "პასუხი გარანტირებულად უმოკლესია, თუ `h` ნამდვილ დარჩენილ გზას არასოდეს **აფასებს ზედმეტად** (შეფასება **დასაშვებია**). ბადეზე, სადაც მოძრაობთ ზევით, ქვევით, მარცხნივ და მარჯვნივ, მანჰეტენის მანძილი `|dr| + |dc|` დასაშვებია: კედლებს მხოლოდ რეალური გზის დაგრძელება შეუძლია. `h = 0`-ისას A* ზუსტად დეიქსტრა ხდება.",
      ),
      TABLE(
        [tr("Algorithm", "Алгоритм", "ალგორითმი"), tr("Expands next", "Раскрывает", "ხსნის შემდეგ"), tr("Shortest?", "Кратчайший?", "უმოკლესი?"), tr("Typical use", "Типичное применение", "ტიპური გამოყენება")],
        [
          ["BFS", tr("Fewest edges so far", "Меньше всего рёбер", "ყველაზე ცოტა წიბო"), tr("Yes, if all steps cost the same", "Да, если все шаги равны", "კი, თუ ყველა ნაბიჯი ტოლია"), tr("Unweighted grids, social graphs", "Невзвешенные сетки, соцграфы", "უწონო ბადეები, სოციალური გრაფები")],
          [tr("Dijkstra", "Дейкстра", "დეიქსტრა"), tr("Smallest g", "Наименьшее g", "უმცირესი g"), tr("Yes (non-negative weights)", "Да (неотрицательные веса)", "კი (არაუარყოფითი წონები)"), tr("Road networks, all distances from one place", "Дорожные сети, все расстояния от одной точки", "საგზაო ქსელები, ყველა მანძილი ერთი წერტილიდან")],
          ["A*", tr("Smallest g + h", "Наименьшее g + h", "უმცირესი g + h"), tr("Yes, if h never overestimates", "Да, если h не переоценивает", "კი, თუ h ზედმეტად არ აფასებს"), tr("Games, robots, route planners: one start, one goal", "Игры, роботы, навигаторы: один старт, одна цель", "თამაშები, რობოტები, ნავიგატორები: ერთი სტარტი, ერთი მიზანი")],
        ],
      ),
      CX([WORST, "O(E log V)", "O(V)"]),
      TIP(
        "The worst case equals Dijkstra's, because a useless guess (h = 0) turns A* into Dijkstra. The gain is in practice: the better h estimates the real remaining distance, the fewer nodes A* expands. Compare the counters in the demo.",
        "Худший случай равен случаю Дейкстры, потому что бесполезная оценка (h = 0) превращает A* в Дейкстру. Выигрыш — на практике: чем точнее h оценивает реальный остаток пути, тем меньше вершин раскрывает A*. Сравните счётчики в демо.",
        "უარესი შემთხვევა დეიქსტრასას უდრის, რადგან უსარგებლო შეფასება (h = 0) A*-ს დეიქსტრად აქცევს. მოგება პრაქტიკაშია: რაც უფრო ზუსტად აფასებს h დარჩენილ გზას, მით ნაკლებ წვეროს ხსნის A*. დემოში მთვლელები შეადარეთ.",
      ),
      SUMMARY({
        remember: [
          tr("A* expands the cell with the smallest f = g + h.", "A* раскрывает клетку с наименьшим f = g + h.", "A* ხსნის უჯრას უმცირესი f = g + h-ით."),
          tr("If h never overestimates, the route is still the shortest.", "Если h не переоценивает, маршрут всё равно кратчайший.", "თუ h ზედმეტად არ აფასებს, მარშრუტი მაინც უმოკლესია."),
          tr("h = 0 turns A* into Dijkstra; a better h explores less.", "h = 0 превращает A* в Дейкстру; лучшая h исследует меньше.", "h = 0 A*-ს დეიქსტრად აქცევს; უკეთესი h ნაკლებს იკვლევს."),
        ],
        terms: [
          [tr("Heuristic", "Эвристика", "ევრისტიკა"), tr("A quick estimate used to guide a search.", "Быстрая оценка, направляющая поиск.", "სწრაფი შეფასება, რომელიც ძებნას მიმართავს.")],
          [tr("Admissible", "Допустимая", "დასაშვები"), tr("Never larger than the true remaining cost.", "Никогда не больше настоящей оставшейся стоимости.", "ნამდვილ დარჩენილ ღირებულებაზე არასოდეს მეტი.")],
        ],
        mistakes: [tr("Using straight-line distance multiplied up \"to go faster\": it can overestimate and return a longer route.", "Умножать расстояние по прямой, «чтобы быстрее»: оценка может стать завышенной и вернуть более длинный путь.", "პირდაპირი მანძილის გამრავლება „უფრო სწრაფად რომ იყოს“: შეფასება შეიძლება გაიზარდოს და უფრო გრძელი გზა დააბრუნოს.")],
      }),
    ],
    exercises: [
      mcq(
        "astar-1",
        "intermediate",
        tr("On a grid where the robot moves only up, down, left or right, which h keeps A* exact?", "На сетке, где робот ходит только вверх, вниз, влево и вправо, какая h сохраняет точность A*?", "ბადეზე, სადაც რობოტი მხოლოდ ზევით, ქვევით, მარცხნივ ან მარჯვნივ მოძრაობს, რომელი h ინარჩუნებს A*-ის სიზუსტეს?"),
        [[tr("|dr| + |dc| (Manhattan)", "|dr| + |dc| (манхэттенское)", "|dr| + |dc| (მანჰეტენის)"), true], [tr("2 · (|dr| + |dc|)", "2 · (|dr| + |dc|)", "2 · (|dr| + |dc|)"), false, tr("Doubling overestimates, so the route may not be shortest.", "Удвоение переоценивает, маршрут может перестать быть кратчайшим.", "გაორმაგება ზედმეტად აფასებს, მარშრუტი შეიძლება აღარ იყოს უმოკლესი.")], [tr("The number of walls on the map", "Число стен на карте", "კედლების რაოდენობა რუკაზე"), false]],
        [tr("Can the real route ever be shorter than the guess?", "Может ли реальный путь быть короче оценки?", "შეიძლება რეალური გზა შეფასებაზე მოკლე იყოს?")],
        tr("Each move changes the row or the column by 1, so at least |dr| + |dc| moves are needed: the guess never overestimates.", "Каждый ход меняет строку или столбец на 1, так что нужно не меньше |dr| + |dc| ходов: оценка не завышена.", "ყოველი სვლა სტრიქონს ან სვეტს 1-ით ცვლის, ამიტომ საჭიროა არანაკლებ |dr| + |dc| სვლა: შეფასება არ არის გადაჭარბებული."),
      ),
      mcq(
        "astar-2",
        "beginner",
        tr("What is A* with h = 0 for every cell?", "Чем становится A* при h = 0 для всех клеток?", "რად იქცევა A* ყველა უჯრისთვის h = 0-ისას?"),
        [[tr("Dijkstra's algorithm", "Алгоритмом Дейкстры", "დეიქსტრას ალგორითმად"), true], [tr("Depth-first search", "Поиском в глубину", "სიღრმეში ძებნად"), false], [tr("A broken algorithm", "Сломанным алгоритмом", "გაფუჭებულ ალგორითმად"), false, tr("It still finds the shortest route, just more slowly.", "Он по-прежнему находит кратчайший путь, просто медленнее.", "ის მაინც პოულობს უმოკლეს გზას, უბრალოდ უფრო ნელა.")]],
        [tr("Then f = g.", "Тогда f = g.", "მაშინ f = g.")],
        tr("With f = g, A* always expands the closest unexplored cell: exactly Dijkstra.", "При f = g A* раскрывает ближайшую неисследованную клетку — это в точности Дейкстра.", "f = g-ისას A* ხსნის უახლოეს შეუსწავლელ უჯრას — ეს ზუსტად დეიქსტრაა."),
      ),
    ],
  },
  {
    id: "number-algorithms",
    area: "algorithms",
    group: "math",
    title: tr("Number algorithms: primes, GCD and fast powers", "Алгоритмы для чисел: простые, НОД и быстрое возведение в степень", "რიცხვითი ალგორითმები: მარტივები, უსგ და სწრაფი ახარისხება"),
    summary: tr("The sieve of Eratosthenes, Euclid's algorithm and exponentiation by squaring: three short algorithms used everywhere from fractions to encryption.", "Решето Эратосфена, алгоритм Евклида и возведение в степень через квадраты — три коротких алгоритма, которые используются везде, от дробей до шифрования.", "ერატოსთენეს საცერი, ევკლიდეს ალგორითმი და ახარისხება კვადრატებით — სამი მოკლე ალგორითმი, რომლებიც ყველგან გამოიყენება, წილადებიდან დაშიფვრამდე."),
    prereqs: ["loops", "complexity"],
    recommended: ["recursion"],
    minutes: 16,
    body: [
      H("Sieve of Eratosthenes", "Решето Эратосфена", "ერატოსთენეს საცერი"),
      P(
        "**Problem**: list all primes up to n. Testing each number for divisors separately repeats a lot of work. The sieve instead crosses out multiples: take the next number that is still uncrossed (it must be prime), cross out its multiples, repeat.",
        "**Задача**: выписать все простые числа до n. Проверка каждого числа на делители по отдельности повторяет много работы. Решето вместо этого вычёркивает кратные: берём следующее невычеркнутое число (оно обязательно простое), вычёркиваем его кратные, повторяем.",
        "**ამოცანა**: ჩამოწერეთ ყველა მარტივი რიცხვი n-მდე. თითოეული რიცხვის გამყოფებზე ცალკე შემოწმება ბევრ სამუშაოს იმეორებს. საცერი სანაცვლოდ ჯერადებს ხაზავს: ვიღებთ შემდეგ გადაუხაზავ რიცხვს (ის აუცილებლად მარტივია), ვხაზავთ მის ჯერადებს, ვიმეორებთ.",
      ),
      VIZ("num:sieve"),
      H("Euclid's algorithm", "Алгоритм Евклида", "ევკლიდეს ალგორითმი"),
      P(
        "**Problem**: simplify the fraction 1071/462. You need their greatest common divisor (GCD). Euclid noticed around 300 BC that `gcd(a, b) = gcd(b, a mod b)`: any number dividing both a and b also divides the remainder. The numbers shrink fast, and when the remainder is 0 the other number is the answer.",
        "**Задача**: сократить дробь 1071/462. Нужен их наибольший общий делитель (НОД). Евклид около 300 г. до н. э. заметил, что `gcd(a, b) = gcd(b, a mod b)`: любое число, делящее a и b, делит и остаток. Числа быстро уменьшаются, а когда остаток становится 0, второе число и есть ответ.",
        "**ამოცანა**: შეკვეცეთ წილადი 1071/462. საჭიროა მათი უდიდესი საერთო გამყოფი (უსგ). ევკლიდემ ძვ. წ. დაახლოებით 300 წელს შენიშნა, რომ `gcd(a, b) = gcd(b, a mod b)`: ნებისმიერი რიცხვი, რომელიც a-საც და b-საც ყოფს, ნაშთსაც ყოფს. რიცხვები სწრაფად მცირდება და როცა ნაშთი 0 ხდება, მეორე რიცხვი არის პასუხი.",
      ),
      RUN(`
a, b = 1071, 462
while b != 0:
    a, b = b, a % b
print(a)
`, tr("Step through and watch a and b shrink: 1071, 462 → 462, 147 → 147, 21 → 21, 0.", "Пройдите по шагам и посмотрите, как уменьшаются a и b: 1071, 462 → 462, 147 → 147, 21 → 21, 0.", "გაიარეთ ნაბიჯ-ნაბიჯ და უყურეთ a-სა და b-ს შემცირებას: 1071, 462 → 462, 147 → 147, 21 → 21, 0.")),
      H("Fast exponentiation", "Быстрое возведение в степень", "სწრაფი ახარისხება"),
      P(
        "**Problem**: compute 3¹⁰⁰⁰ mod 1 000 007, as encryption code does with much larger numbers. Multiplying 3 by itself 1000 times is slow. Instead use `x^n = (x^(n/2))²` for even n and `x · x^(n−1)` for odd n: the exponent halves each step, so only about 2·log₂ n multiplications are needed.",
        "**Задача**: вычислить 3¹⁰⁰⁰ mod 1 000 007, как делает код шифрования с гораздо большими числами. Умножать 3 на себя 1000 раз медленно. Вместо этого используем `x^n = (x^(n/2))²` для чётного n и `x · x^(n−1)` для нечётного: показатель уменьшается вдвое на каждом шаге, поэтому нужно лишь около 2·log₂ n умножений.",
        "**ამოცანა**: გამოთვალეთ 3¹⁰⁰⁰ mod 1 000 007, როგორც ამას დაშიფვრის კოდი აკეთებს გაცილებით დიდი რიცხვებით. 3-ის 1000-ჯერ საკუთარ თავზე გამრავლება ნელია. სანაცვლოდ ვიყენებთ `x^n = (x^(n/2))²`-ს ლუწი n-ისთვის და `x · x^(n−1)`-ს კენტისთვის: მაჩვენებელი ყოველ ნაბიჯზე ნახევრდება, ამიტომ საჭიროა მხოლოდ დაახლოებით 2·log₂ n გამრავლება.",
      ),
      RUN(`
def power(x, n, mod):
    result = 1
    while n > 0:
        if n % 2 == 1:
            result = result * x % mod
        x = x * x % mod
        n = n // 2
    return result

print(power(3, 13, 1000))
`, tr("13 = 1101 in binary: the loop multiplies the result in exactly at the 1-bits.", "13 = 1101 в двоичной: цикл домножает результат ровно на единичных битах.", "13 = 1101 ორობითში: ციკლი შედეგს ზუსტად ერთიანი ბიტების დროს ამრავლებს.")),
      TABLE(
        [tr("Algorithm", "Алгоритм", "ალგორითმი"), tr("Naive cost", "Наивно", "გულუბრყვილოდ"), tr("Smart cost", "Умно", "ჭკვიანურად"), tr("Used in", "Где используется", "სად გამოიყენება")],
        [
          [tr("Primes up to n", "Простые до n", "მარტივები n-მდე"), "O(n√n)", "O(n log log n)", tr("Number theory, test data, hashing", "Теория чисел, тестовые данные, хеширование", "რიცხვთა თეორია, სატესტო მონაცემები, ჰეშირება")],
          [tr("GCD", "НОД", "უსგ"), tr("O(min(a, b)) trial", "O(min(a, b)) перебором", "O(min(a, b)) გადარჩევით"), "O(log min(a, b))", tr("Fractions, cryptography, music rhythms", "Дроби, криптография, ритмы в музыке", "წილადები, კრიპტოგრაფია, მუსიკის რიტმები")],
          [tr("xⁿ", "xⁿ", "xⁿ"), "O(n)", "O(log n)", tr("RSA and other encryption, matrix powers", "RSA и другое шифрование, степени матриц", "RSA და სხვა დაშიფვრა, მატრიცების ხარისხები")],
        ],
      ),
      TIP(
        "Python already has these: `math.gcd(a, b)` and `pow(x, n, mod)` (three-argument pow uses fast exponentiation). Knowing how they work tells you why they are fast enough for 300-digit numbers.",
        "В Python всё это уже есть: `math.gcd(a, b)` и `pow(x, n, mod)` (pow с тремя аргументами использует быстрое возведение). Понимание устройства объясняет, почему они справляются с 300-значными числами.",
        "Python-ში ეს ყველაფერი უკვე არის: `math.gcd(a, b)` და `pow(x, n, mod)` (სამარგუმენტიანი pow სწრაფ ახარისხებას იყენებს). მათი მოწყობის ცოდნა ხსნის, რატომ უმკლავდებიან 300-ნიშნა რიცხვებს.",
      ),
      SUMMARY({
        remember: [
          tr("Sieve: cross out multiples of each prime from p² up; stop when p² > n.", "Решето: вычёркиваем кратные каждого простого начиная с p²; стоп при p² > n.", "საცერი: ვხაზავთ ყოველი მარტივის ჯერადებს p²-დან; ვჩერდებით, როცა p² > n."),
          tr("gcd(a, b) = gcd(b, a mod b), until the remainder is 0.", "gcd(a, b) = gcd(b, a mod b), пока остаток не станет 0.", "gcd(a, b) = gcd(b, a mod b), სანამ ნაშთი 0 არ გახდება."),
          tr("Halving the exponent turns n multiplications into about log n.", "Деление показателя пополам превращает n умножений примерно в log n.", "მაჩვენებლის განახევრება n გამრავლებას დაახლოებით log n-ად აქცევს."),
        ],
        lookup: [tr("math.gcd, math.lcm, pow(x, n, mod), sympy for heavier number theory.", "math.gcd, math.lcm, pow(x, n, mod), sympy для более сложной теории чисел.", "math.gcd, math.lcm, pow(x, n, mod), sympy რიცხვთა თეორიის უფრო რთული ამოცანებისთვის.")],
      }),
    ],
    exercises: [
      write(
        "numalg-1",
        "beginner",
        tr("Write `gcd(a, b)` with Euclid's algorithm (do not use math.gcd).", "Напишите `gcd(a, b)` алгоритмом Евклида (без math.gcd).", "დაწერეთ `gcd(a, b)` ევკლიდეს ალგორითმით (math.gcd-ის გარეშე)."),
        {
          fn: "gcd",
          starter: "def gcd(a, b):\n    pass",
          tests: [["1071, 462", "21"], ["12, 18", "6"], ["7, 0", "7"], ["17, 5", "1"], ["0, 9", "9"]],
          solution: "def gcd(a, b):\n    while b != 0:\n        a, b = b, a % b\n    return a",
          forbid: ["math"],
        },
        [tr("Replace (a, b) with (b, a % b) until b is 0.", "Заменяйте (a, b) на (b, a % b), пока b не станет 0.", "ჩაანაცვლეთ (a, b) (b, a % b)-ით, სანამ b 0 არ გახდება.")],
        tr("The remainder shrinks at least by half every two steps, so it takes O(log min(a, b)) steps.", "Остаток уменьшается хотя бы вдвое за каждые два шага, поэтому шагов O(log min(a, b)).", "ნაშთი ყოველ ორ ნაბიჯში მინიმუმ ორჯერ მცირდება, ამიტომ ნაბიჯების რაოდენობაა O(log min(a, b))."),
      ),
      write(
        "numalg-2",
        "intermediate",
        tr("Write `primes_up_to(n)`: the list of primes ≤ n, using a sieve.", "Напишите `primes_up_to(n)`: список простых ≤ n с помощью решета.", "დაწერეთ `primes_up_to(n)`: მარტივი რიცხვების სია ≤ n, საცრის გამოყენებით."),
        {
          fn: "primes_up_to",
          starter: "def primes_up_to(n):\n    pass",
          tests: [["10", "[2, 3, 5, 7]"], ["1", "[]"], ["2", "[2]"], ["30", "[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]"], ["100", "[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]"]],
          solution: "def primes_up_to(n):\n    if n < 2:\n        return []\n    is_prime = [True] * (n + 1)\n    is_prime[0] = is_prime[1] = False\n    p = 2\n    while p * p <= n:\n        if is_prime[p]:\n            for m in range(p * p, n + 1, p):\n                is_prime[m] = False\n        p += 1\n    return [i for i in range(n + 1) if is_prime[i]]",
        },
        [tr("Start with a list of True of length n + 1.", "Начните со списка True длины n + 1.", "დაიწყეთ n + 1 სიგრძის True-ების სიით."), tr("Handle n < 2 separately.", "Отдельно обработайте n < 2.", "n < 2 ცალკე დაამუშავეთ.")],
        tr("Each composite is crossed out by its prime factors: O(n log log n) in total.", "Каждое составное вычёркивается своими простыми делителями: всего O(n log log n).", "ყოველი შედგენილი თავისი მარტივი გამყოფებით იხაზება: სულ O(n log log n)."),
      ),
    ],
  },
];

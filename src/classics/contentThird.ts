import { tr } from "../learn/viz/core";
import type { Classic } from "./content";

/** Third shelf: the basics every course starts with, plus the structures behind them. */
export const THIRD_CLASSICS: Classic[] = [
  {
    id: "fibonacci",
    year: 1202,
    accent: "#FFB23F",
    problem: "rabbit-pairs",
    name: tr("Fibonacci numbers", "Числа Фибоначчи", "ფიბონაჩის რიცხვები"),
    who: tr("Leonardo of Pisa (Fibonacci)", "Леонардо Пизанский (Фибоначчи)", "ლეონარდო პიზელი (ფიბონაჩი)"),
    when: tr("1202", "1202", "1202"),
    tagline: tr(
      "1, 1, 2, 3, 5, 8, 13… each number is the sum of the two before it. The first lesson in why remembering answers beats recomputing them.",
      "1, 1, 2, 3, 5, 8, 13… каждое число — сумма двух предыдущих. Первый урок того, почему запоминать ответы лучше, чем пересчитывать их.",
      "1, 1, 2, 3, 5, 8, 13… ყოველი რიცხვი ორი წინას ჯამია. პირველი გაკვეთილი იმისა, თუ რატომ სჯობს პასუხების დამახსოვრება მათ ხელახლა გამოთვლას.",
    ),
    history: [
      tr(
        "In 1202 Leonardo of Pisa wrote Liber Abaci, the book that brought Hindu–Arabic numerals to European merchants. One exercise asked how many pairs of rabbits there are after a year if every adult pair has a new pair each month. The answer is the sequence now named after him.",
        "В 1202 году Леонардо Пизанский написал «Книгу абака», которая принесла европейским купцам индо-арабские цифры. Одна задача спрашивала, сколько пар кроликов будет через год, если каждая взрослая пара каждый месяц приносит новую пару. Ответ — последовательность, названная теперь его именем.",
        "1202 წელს ლეონარდო პიზელმა დაწერა „აბაკის წიგნი“, რომელმაც ევროპელ ვაჭრებს ინდურ-არაბული ციფრები მოუტანა. ერთი ამოცანა კითხულობდა, რამდენი წყვილი კურდღელი იქნება ერთ წელიწადში, თუ ყოველი ზრდასრული წყვილი ყოველ თვე ახალ წყვილს აჩენს. პასუხი არის მიმდევრობა, რომელიც ახლა მის სახელს ატარებს.",
      ),
      tr(
        "Indian scholars of poetry, from Pingala to Hemachandra, had counted rhythms with the same numbers centuries earlier. Today the sequence is the standard example of recursion, and of dynamic programming: the naive recursive version makes about φⁿ calls, while keeping the last two numbers needs only n steps.",
        "Индийские знатоки стихосложения, от Пингалы до Хемачандры, считали ритмы теми же числами на века раньше. Сегодня последовательность — стандартный пример рекурсии и динамического программирования: наивная рекурсия делает около φⁿ вызовов, а хранение двух последних чисел требует всего n шагов.",
        "ლექსწყობის ინდოელი მცოდნეები, პინგალადან ჰემაჩანდრამდე, საუკუნეებით ადრე იმავე რიცხვებით ითვლიდნენ რიტმებს. დღეს მიმდევრობა რეკურსიისა და დინამიკური პროგრამირების სტანდარტული მაგალითია: გულუბრყვილო რეკურსია დაახლოებით φⁿ გამოძახებას აკეთებს, ბოლო ორი რიცხვის შენახვას კი მხოლოდ n ნაბიჯი სჭირდება.",
      ),
    ],
    how: [
      tr("The first two numbers are 1 and 1.", "Первые два числа — 1 и 1.", "პირველი ორი რიცხვია 1 და 1."),
      tr("Every next number is the sum of the previous two: F(n) = F(n − 1) + F(n − 2).", "Каждое следующее число — сумма двух предыдущих: F(n) = F(n − 1) + F(n − 2).", "ყოველი შემდეგი რიცხვი ორი წინას ჯამია: F(n) = F(n − 1) + F(n − 2)."),
      tr(
        "Compute from the bottom up and remember each answer, and each number is computed once instead of again and again.",
        "Считайте снизу вверх и запоминайте каждый ответ, тогда каждое число считается один раз, а не снова и снова.",
        "ქვემოდან ზემოთ ითვალეთ და ყოველი პასუხი დაიმახსოვრეთ, მაშინ ყოველი რიცხვი ერთხელ ითვლება და არა ისევ და ისევ.",
      ),
    ],
    facts: [
      { value: "φ ≈ 1.618", label: tr("ratio of neighbours", "отношение соседей", "მეზობლების შეფარდება") },
      { value: "O(n)", label: tr("with memory instead of O(φⁿ)", "с памятью вместо O(φⁿ)", "მეხსიერებით O(φⁿ)-ის ნაცვლად") },
    ],
    insight: tr(
      "fib(n) calls fib(n − 1) and fib(n − 2), and both of those call fib(n − 3): the same work repeats exponentially. Storing each answer the first time turns the tree of calls into a straight line. That single idea is all of dynamic programming.",
      "fib(n) вызывает fib(n − 1) и fib(n − 2), и оба вызывают fib(n − 3): одна и та же работа повторяется экспоненциально. Если сохранять каждый ответ с первого раза, дерево вызовов превращается в прямую линию. Эта одна идея — и есть всё динамическое программирование.",
      "fib(n) იძახებს fib(n − 1)-ს და fib(n − 2)-ს, ორივე კი fib(n − 3)-ს: ერთი და იგივე სამუშაო ექსპონენციალურად მეორდება. თუ ყოველ პასუხს პირველივე ჯერზე შევინახავთ, გამოძახებების ხე სწორ ხაზად იქცევა. ეს ერთი იდეა არის მთელი დინამიკური პროგრამირება.",
    ),
    source: { label: "Fibonacci, Liber Abaci (1202)", href: "https://en.wikipedia.org/wiki/Fibonacci_sequence" },
  },
  {
    id: "dfs",
    year: 1882,
    accent: "#7C6CFF",
    problem: "flood-fill",
    name: tr("Depth-first search", "Поиск в глубину", "სიღრმეში ძებნა"),
    who: tr("Charles Pierre Trémaux · Édouard Lucas", "Шарль Пьер Тремо · Эдуард Люка", "შარლ პიერ ტრემო · ედუარ ლუკა"),
    when: tr("19th century · published 1882", "XIX век · опубликовано в 1882", "XIX საუკუნე · გამოქვეყნდა 1882"),
    tagline: tr(
      "Go as deep as you can, and back up only when you are stuck. A rule for escaping a maze that became the backbone of graph algorithms.",
      "Идите вглубь, сколько можете, и возвращайтесь, только когда упёрлись. Правило выхода из лабиринта, ставшее основой алгоритмов на графах.",
      "წადით სიღრმეში, რამდენადაც შეგიძლიათ, და უკან მხოლოდ მაშინ დაბრუნდით, როცა ჩიხში ხართ. ლაბირინთიდან გამოსვლის წესი, რომელიც გრაფების ალგორითმების საფუძვლად იქცა.",
    ),
    history: [
      tr(
        "The French engineer Charles Pierre Trémaux described a way to explore any maze with a piece of chalk: mark each passage you walk, never re-enter a passage marked twice, and turn back at dead ends. Édouard Lucas printed it in his Récréations mathématiques in 1882.",
        "Французский инженер Шарль Пьер Тремо описал, как обойти любой лабиринт с куском мела: отмечайте каждый пройденный коридор, никогда не входите в коридор с двумя отметками и в тупиках поворачивайте назад. Эдуард Люка напечатал это в «Математических развлечениях» в 1882 году.",
        "ფრანგმა ინჟინერმა შარლ პიერ ტრემომ აღწერა, როგორ შემოვიაროთ ნებისმიერი ლაბირინთი ცარცის ნატეხით: მონიშნეთ ყოველი გავლილი დერეფანი, არასოდეს შეხვიდეთ ორჯერ მონიშნულ დერეფანში და ჩიხებში უკან მოტრიალდით. ედუარ ლუკამ ეს 1882 წელს „მათემატიკურ გართობებში“ დაბეჭდა.",
      ),
      tr(
        "In 1973 John Hopcroft and Robert Tarjan showed how much more one depth-first pass can reveal: bridges, cut vertices and planarity, all in linear time. That work was part of their 1986 Turing Award. A stack, or the call stack of a recursive function, is all it needs.",
        "В 1973 году Джон Хопкрофт и Роберт Тарьян показали, как много ещё может выявить один проход в глубину: мосты, точки сочленения и планарность — всё за линейное время. Эта работа вошла в их премию Тьюринга 1986 года. Нужен лишь стек — или стек вызовов рекурсивной функции.",
        "1973 წელს ჯონ ჰოპკროფტმა და რობერტ ტარიანმა აჩვენეს, რამდენის გამოვლენა შეუძლია სიღრმეში ერთ გავლას: ხიდები, არტიკულაციის წერტილები და პლანარულობა — ყველაფერი წრფივ დროში. ეს ნაშრომი მათი 1986 წლის ტიურინგის პრემიის ნაწილი იყო. საჭიროა მხოლოდ სტეკი — ან რეკურსიული ფუნქციის გამოძახებების სტეკი.",
      ),
    ],
    how: [
      tr("Mark the start as visited and put it on a stack.", "Отметьте старт как посещённый и положите его в стек.", "სტარტი მონახულებულად მონიშნეთ და სტეკში ჩადეთ."),
      tr(
        "Take the vertex on top. If it has an unvisited neighbour, mark it and step there: it goes on top of the stack.",
        "Возьмите вершину сверху. Если у неё есть непосещённый сосед, отметьте его и шагните туда: он ложится на верх стека.",
        "აიღეთ ზედა წვერო. თუ მას აქვს მოუნახულებელი მეზობელი, მონიშნეთ და იქ გადადით: ის სტეკის თავზე იდება.",
      ),
      tr("If every neighbour is visited, pop the vertex: that is backing up. Stop when the stack is empty.", "Если все соседи посещены, снимите вершину со стека — это и есть возврат. Остановитесь, когда стек опустеет.", "თუ ყველა მეზობელი მონახულებულია, წვერო სტეკიდან მოხსენით — ეს არის დაბრუნება. გაჩერდით, როცა სტეკი დაცარიელდება."),
    ],
    facts: [
      { value: "O(V + E)", label: tr("each vertex and edge once", "каждая вершина и ребро один раз", "ყოველი წვერო და წიბო ერთხელ") },
      { value: "1973", label: tr("Hopcroft–Tarjan linear-time tricks", "линейные приёмы Хопкрофта–Тарьяна", "ჰოპკროფტ–ტარიანის წრფივი ხერხები") },
    ],
    insight: tr(
      "The visited marks are what make it finish: every vertex is entered once and every edge is looked at a constant number of times. Swap the stack for a queue and the same loop becomes breadth-first search, which finds shortest paths instead of deep ones.",
      "Отметки «посещено» и гарантируют завершение: в каждую вершину входят один раз, а каждое ребро просматривают постоянное число раз. Замените стек очередью — и тот же цикл станет поиском в ширину, который находит кратчайшие пути вместо глубоких.",
      "„მონახულებულის“ ნიშნულები უზრუნველყოფს დასრულებას: ყოველ წვეროში ერთხელ შედიან, ყოველ წიბოს კი მუდმივი რაოდენობით ათვალიერებენ. სტეკი რიგით შეცვალეთ — და იგივე ციკლი სიგანეში ძებნად იქცევა, რომელიც ღრმა გზების ნაცვლად უმოკლესს პოულობს.",
    ),
    source: { label: "Lucas, Récréations mathématiques (1882)", href: "https://en.wikipedia.org/wiki/Depth-first_search" },
  },
  {
    id: "insertion-sort",
    year: 1946,
    accent: "#FF8FB1",
    problem: "insertion-sort",
    name: tr("Insertion sort", "Сортировка вставками", "ჩასმით დალაგება"),
    who: tr("John Mauchly", "Джон Мокли", "ჯონ მოკლი"),
    when: tr("1946", "1946", "1946"),
    tagline: tr(
      "Sort the way you sort cards in your hand: take the next card and slide it left until it fits. Slow in general, unbeatable on short or nearly sorted lists.",
      "Сортируйте так, как раскладывают карты в руке: берите следующую карту и сдвигайте влево, пока она не встанет на место. Медленно в целом, но непобедимо на коротких и почти отсортированных списках.",
      "დაალაგეთ ისე, როგორც ხელში ბანქოს ალაგებენ: აიღეთ შემდეგი ბანქო და მარცხნივ გადაწიეთ, სანამ ადგილზე არ დადგება. ზოგადად ნელია, მაგრამ მოკლე და თითქმის დალაგებულ სიებზე დაუმარცხებელია.",
    ),
    history: [
      tr(
        "John Mauchly, co-designer of ENIAC, described insertion sorting in 1946 in the Moore School Lectures, the first course ever taught on building electronic computers. Donald Knuth names this as the first published discussion of computer sorting.",
        "Джон Мокли, один из создателей ENIAC, описал сортировку вставками в 1946 году в Лекциях школы Мура — первом в истории курсе о создании электронных компьютеров. Дональд Кнут называет это первым опубликованным обсуждением компьютерной сортировки.",
        "ჯონ მოკლიმ, ENIAC-ის ერთ-ერთმა შემქმნელმა, ჩასმით დალაგება 1946 წელს მურის სკოლის ლექციებში აღწერა — ელექტრონული კომპიუტერების შექმნის ისტორიაში პირველ კურსში. დონალდ კნუტი ამას კომპიუტერული დალაგების პირველ გამოქვეყნებულ განხილვას უწოდებს.",
      ),
      tr(
        "It never went away. Timsort, the sort inside Python's sorted() since 2002, uses binary insertion sort on short runs, because for a few dozen items its tiny overhead beats every clever method.",
        "Она никуда не делась. Timsort — сортировка внутри sorted() в Python с 2002 года — применяет двоичную сортировку вставками к коротким отрезкам, потому что на паре десятков элементов её крошечные накладные расходы выигрывают у любого хитрого метода.",
        "ის არსად წასულა. Timsort — Python-ის sorted()-ის შიგნით 2002 წლიდან — მოკლე მონაკვეთებზე ორობით ჩასმით დალაგებას იყენებს, რადგან რამდენიმე ათეულ ელემენტზე მისი მცირე დანახარჯი ყველა ჭკვიან მეთოდს სჯობს.",
      ),
    ],
    how: [
      tr("The first item alone is a sorted list.", "Первый элемент сам по себе — отсортированный список.", "პირველი ელემენტი თავისთავად დალაგებული სიაა."),
      tr("Take the next item and shift every larger item of the sorted part one place right.", "Возьмите следующий элемент и сдвиньте каждый больший элемент отсортированной части на место вправо.", "აიღეთ შემდეგი ელემენტი და დალაგებული ნაწილის ყოველი მეტი ელემენტი ერთი ადგილით მარჯვნივ გადაწიეთ."),
      tr("Drop the item into the gap. The sorted part is now one longer; repeat to the end.", "Опустите элемент в образовавшуюся щель. Отсортированная часть стала на один длиннее; повторяйте до конца.", "ელემენტი გაჩენილ ხვრელში ჩასვით. დალაგებული ნაწილი ერთით გაიზარდა; გაიმეორეთ ბოლომდე."),
    ],
    facts: [
      { value: "O(n²)", label: tr("worst case", "в худшем случае", "უარეს შემთხვევაში") },
      { value: "O(n)", label: tr("on nearly sorted data", "на почти отсортированных данных", "თითქმის დალაგებულ მონაცემებზე") },
    ],
    insight: tr(
      "The work is exactly the number of pairs that are out of order. A reversed list has n²/2 of them; a list with a few misplaced items has a few, so the sort runs in almost one pass. That is why it is the finishing tool inside faster sorts.",
      "Работа равна ровно числу пар, стоящих не по порядку. В перевёрнутом списке их n²/2; в списке с парой неуместных элементов — пара штук, и сортировка проходит почти за один проход. Поэтому её используют как финишный инструмент внутри быстрых сортировок.",
      "სამუშაო ზუსტად არასწორი რიგის წყვილების რაოდენობის ტოლია. შებრუნებულ სიაში ისინი n²/2-ია; სიაში, სადაც რამდენიმე ელემენტია არასწორ ადგილზე, — რამდენიმე, და დალაგება თითქმის ერთ გავლაში სრულდება. ამიტომ მას სწრაფი დალაგებების შიგნით დამასრულებელ ხელსაწყოდ იყენებენ.",
    ),
    source: { label: "Knuth, TAOCP vol. 3, §5.2.1", href: "https://en.wikipedia.org/wiki/Insertion_sort" },
  },
  {
    id: "counting-sort",
    year: 1954,
    accent: "#5EE6C1",
    problem: "counting-sort",
    name: tr("Counting sort", "Сортировка подсчётом", "დალაგება დათვლით"),
    who: tr("Harold H. Seward", "Гарольд Сьюард", "ჰაროლდ სიუარდი"),
    when: tr("1954", "1954", "1954"),
    tagline: tr(
      "Do not compare at all: count how many times each value appears, then write them out in order. Faster than any comparison sort when the values are small.",
      "Вообще не сравнивать: посчитать, сколько раз встречается каждое значение, и выписать их по порядку. Быстрее любой сортировки сравнением, когда значения небольшие.",
      "საერთოდ არ შეადაროთ: დაითვალეთ, რამდენჯერ გვხვდება ყოველი მნიშვნელობა, და რიგით ამოწერეთ. ნებისმიერ შედარებით დალაგებაზე სწრაფია, როცა მნიშვნელობები მცირეა.",
    ),
    history: [
      tr(
        "Harold Seward described counting sort, together with radix sort built on top of it, in his 1954 MIT master's thesis on sorting business records with the Whirlwind computer.",
        "Гарольд Сьюард описал сортировку подсчётом вместе с построенной на ней поразрядной сортировкой в магистерской работе 1954 года в MIT — о сортировке деловых записей на компьютере Whirlwind.",
        "ჰაროლდ სიუარდმა დალაგება დათვლით, მასზე აგებულ თანრიგობრივ დალაგებასთან ერთად, 1954 წლის MIT-ის სამაგისტრო ნაშრომში აღწერა — საქმიანი ჩანაწერების დალაგების შესახებ კომპიუტერ Whirlwind-ზე.",
      ),
      tr(
        "It shows that the famous n log n limit applies only to sorts that compare items. When the keys are small whole numbers, such as ages, grades or bytes, counting beats comparing, and radix sort extends the trick to big numbers digit by digit.",
        "Она показывает, что знаменитый предел n log n касается только сортировок сравнением. Когда ключи — небольшие целые числа, например возраст, оценки или байты, подсчёт выигрывает у сравнения, а поразрядная сортировка расширяет приём на большие числа, цифра за цифрой.",
        "ის აჩვენებს, რომ ცნობილი ზღვარი n log n მხოლოდ შედარებით დალაგებებს ეხება. როცა გასაღებები მცირე მთელი რიცხვებია, მაგალითად ასაკი, ქულები ან ბაიტები, დათვლა შედარებას სჯობს, თანრიგობრივი დალაგება კი ხერხს დიდ რიცხვებზე ავრცელებს, ციფრ-ციფრ.",
      ),
    ],
    how: [
      tr("Make a counter for every possible value, all starting at 0.", "Заведите счётчик для каждого возможного значения, все с нуля.", "ყოველი შესაძლო მნიშვნელობისთვის შექმენით მთვლელი, ყველა ნულიდან."),
      tr("Walk the list once and add 1 to the counter of each value.", "Пройдите список один раз и прибавьте 1 к счётчику каждого значения.", "სია ერთხელ გაიარეთ და ყოველი მნიშვნელობის მთვლელს 1 დაუმატეთ."),
      tr("Walk the counters from the smallest value up and write each value as many times as it was counted.", "Пройдите счётчики от наименьшего значения вверх и выпишите каждое значение столько раз, сколько оно встретилось.", "გაიარეთ მთვლელები უმცირესი მნიშვნელობიდან ზემოთ და ყოველი მნიშვნელობა იმდენჯერ ამოწერეთ, რამდენჯერაც შეგხვდათ."),
    ],
    facts: [
      { value: "O(n + k)", label: tr("k = range of values", "k — диапазон значений", "k — მნიშვნელობების დიაპაზონი") },
      { value: "0", label: tr("comparisons between items", "сравнений между элементами", "შედარება ელემენტებს შორის") },
    ],
    insight: tr(
      "A comparison sort must tell apart n! orders using yes/no questions, which takes about n log n of them. Counting asks no such questions: the value itself is the address of its counter. The price is memory for every possible value, so it pays off only when that range is small.",
      "Сортировка сравнением должна различить n! порядков вопросами «да/нет», а это около n log n вопросов. Подсчёт таких вопросов не задаёт: само значение — адрес своего счётчика. Цена — память на каждое возможное значение, поэтому это окупается, только когда диапазон мал.",
      "შედარებით დალაგებამ n! რიგი „კი/არა“ კითხვებით უნდა გაარჩიოს, რაც დაახლოებით n log n კითხვაა. დათვლა ასეთ კითხვებს არ სვამს: მნიშვნელობა თავადაა თავისი მთვლელის მისამართი. ფასი — მეხსიერება ყოველ შესაძლო მნიშვნელობაზე, ამიტომ ეს მხოლოდ მაშინ ამართლებს, როცა დიაპაზონი მცირეა.",
    ),
    source: { label: "Seward, MIT thesis (1954)", href: "https://en.wikipedia.org/wiki/Counting_sort" },
  },
  {
    id: "bubble-sort",
    year: 1956,
    accent: "#4F9DFF",
    problem: "bubble-sort",
    name: tr("Bubble sort", "Сортировка пузырьком", "ბუშტუკოვანი დალაგება"),
    who: tr("Edward H. Friend · named by Kenneth Iverson", "Эдвард Френд · название дал Кеннет Айверсон", "ედვარდ ფრენდი · სახელი დაარქვა კენეთ აივერსონმა"),
    when: tr("1956 · named 1962", "1956 · название в 1962", "1956 · სახელი 1962"),
    tagline: tr(
      "Swap neighbours that are in the wrong order until nothing moves. The simplest sort to understand, and the classic example of an algorithm you should not ship.",
      "Меняйте местами соседей в неправильном порядке, пока ничего не сдвигается. Самая понятная сортировка и классический пример алгоритма, который не стоит выпускать в продакшен.",
      "გაცვალეთ არასწორი რიგის მეზობლები, სანამ არაფერი აღარ იძვრება. ყველაზე გასაგები დალაგება და იმ ალგორითმის კლასიკური მაგალითი, რომელიც პროდუქტში არ უნდა გაუშვათ.",
    ),
    history: [
      tr(
        "Edward Friend analysed this exchange sort in 1956 in his paper \"Sorting on electronic computer systems\". The name bubble sort appeared in 1962, in Kenneth Iverson's book A Programming Language.",
        "Эдвард Френд разобрал эту сортировку обменами в 1956 году в статье «Сортировка на электронных вычислительных системах». Название «пузырьковая» появилось в 1962 году в книге Кеннета Айверсона «Язык программирования».",
        "ედვარდ ფრენდმა გაცვლებით ეს დალაგება 1956 წელს სტატიაში „დალაგება ელექტრონულ გამოთვლით სისტემებზე“ გააანალიზა. სახელი „ბუშტუკოვანი“ 1962 წელს გაჩნდა კენეთ აივერსონის წიგნში „პროგრამირების ენა“.",
      ),
      tr(
        "Donald Knuth concluded that bubble sort seems to have nothing to recommend it except a catchy name. It is still the first sort many people learn, because every step is a single, visible swap.",
        "Дональд Кнут заключил, что у пузырьковой сортировки, похоже, нет достоинств, кроме запоминающегося названия. И всё же это первая сортировка, которую изучают многие, потому что каждый шаг — один видимый обмен.",
        "დონალდ კნუტმა დაასკვნა, რომ ბუშტუკოვან დალაგებას, როგორც ჩანს, დასამახსოვრებელი სახელის გარდა ღირსება არ აქვს. და მაინც ეს პირველი დალაგებაა, რომელსაც ბევრი სწავლობს, რადგან ყოველი ნაბიჯი ერთი ხილული გაცვლაა.",
      ),
    ],
    how: [
      tr("Walk from left to right, comparing each pair of neighbours.", "Идите слева направо, сравнивая каждую пару соседей.", "იარეთ მარცხნიდან მარჯვნივ და შეადარეთ მეზობლების ყოველი წყვილი."),
      tr("If the left one is larger, swap them. After one pass the largest item has bubbled to the end.", "Если левый больше, поменяйте их. После одного прохода наибольший элемент всплыл в конец.", "თუ მარცხენა მეტია, გაცვალეთ. ერთი გავლის შემდეგ უდიდესი ელემენტი ბოლოში ამოვიდა."),
      tr("Repeat on the shorter unsorted part until a whole pass makes no swap.", "Повторяйте на укоротившейся неотсортированной части, пока целый проход не обойдётся без обменов.", "გაიმეორეთ დამოკლებულ დაულაგებელ ნაწილზე, სანამ მთელი გავლა გაცვლის გარეშე არ ჩაივლის."),
    ],
    facts: [
      { value: "O(n²)", label: tr("comparisons and swaps", "сравнений и обменов", "შედარება და გაცვლა") },
      { value: "1", label: tr("pass on an already sorted list", "проход по уже отсортированному списку", "გავლა უკვე დალაგებულ სიაზე") },
    ],
    insight: tr(
      "Each swap fixes exactly one out-of-order pair, the same count as insertion sort, but bubble sort also wastes comparisons walking past items that are already in place. That is why it loses to insertion sort on the same data even though both are O(n²).",
      "Каждый обмен исправляет ровно одну пару не по порядку — столько же, сколько в сортировке вставками, — но пузырёк ещё и тратит сравнения, проходя мимо уже стоящих на месте элементов. Поэтому он проигрывает сортировке вставками на тех же данных, хотя обе — O(n²).",
      "ყოველი გაცვლა ზუსტად ერთ არასწორი რიგის წყვილს ასწორებს — იმდენივეს, რამდენსაც ჩასმით დალაგება, — მაგრამ ბუშტუკი შედარებებსაც ხარჯავს უკვე ადგილზე მდგომი ელემენტების გვერდით გავლაზე. ამიტომ ის იმავე მონაცემებზე ჩასმით დალაგებას აგებს, თუმცა ორივე O(n²)-ია.",
    ),
    source: { label: "Astrachan, Bubble Sort: An Archaeological Analysis", href: "https://en.wikipedia.org/wiki/Bubble_sort" },
  },
  {
    id: "knapsack",
    year: 1957,
    accent: "#F2C14E",
    problem: "knapsack",
    name: tr("Knapsack by dynamic programming", "Рюкзак и динамическое программирование", "ზურგჩანთა და დინამიკური პროგრამირება"),
    who: tr("Richard Bellman", "Ричард Беллман", "რიჩარდ ბელმანი"),
    when: tr("1957", "1957", "1957"),
    tagline: tr(
      "Which items fit in the bag for the greatest value? Solve every smaller bag first and store the answers in a table.",
      "Какие предметы положить в рюкзак ради наибольшей ценности? Сначала решите все меньшие рюкзаки и сохраните ответы в таблицу.",
      "რომელი ნივთები ჩავდოთ ზურგჩანთაში უდიდესი ღირებულებისთვის? ჯერ ყველა უფრო პატარა ზურგჩანთა ამოხსენით და პასუხები ცხრილში შეინახეთ.",
    ),
    history: [
      tr(
        "Richard Bellman developed dynamic programming at the RAND Corporation in the early 1950s and set it out in his 1957 book Dynamic Programming, where the knapsack problem is a worked example. He later wrote that he chose the impressive name partly to shield his mathematical research from a Secretary of Defense who disliked the word research.",
        "Ричард Беллман разработал динамическое программирование в корпорации RAND в начале 1950-х и изложил его в книге «Динамическое программирование» 1957 года, где задача о рюкзаке — разобранный пример. Позже он писал, что выбрал впечатляющее название отчасти, чтобы прикрыть свои математические исследования от министра обороны, который не любил слово «исследование».",
        "რიჩარდ ბელმანმა დინამიკური პროგრამირება RAND-ის კორპორაციაში 1950-იანების დასაწყისში შეიმუშავა და 1957 წლის წიგნში „დინამიკური პროგრამირება“ ჩამოაყალიბა, სადაც ზურგჩანთის ამოცანა გარჩეული მაგალითია. მოგვიანებით წერდა, რომ შთამბეჭდავი სახელი ნაწილობრივ იმიტომ აირჩია, რომ მათემატიკური კვლევა დაეფარა თავდაცვის მინისტრისგან, რომელსაც სიტყვა „კვლევა“ არ უყვარდა.",
      ),
      tr(
        "The knapsack problem is NP-hard: nobody knows a method that is fast for every input. Bellman's table is fast when the capacity is a modest whole number, and the same idea now schedules budgets, cuts materials and aligns DNA.",
        "Задача о рюкзаке NP-трудна: никто не знает метода, быстрого для любых входных данных. Таблица Беллмана быстра, когда вместимость — небольшое целое число, и та же идея сегодня распределяет бюджеты, раскраивает материалы и выравнивает ДНК.",
        "ზურგჩანთის ამოცანა NP-რთულია: არავინ იცის მეთოდი, რომელიც ნებისმიერი შემავალისთვის სწრაფია. ბელმანის ცხრილი სწრაფია, როცა ტევადობა მცირე მთელი რიცხვია, და იგივე იდეა დღეს ბიუჯეტებს ანაწილებს, მასალებს ჭრის და დნმ-ს ასწორებს.",
      ),
    ],
    how: [
      tr("best[w] is the most value that fits in capacity w. With no items, every best[w] is 0.", "best[w] — наибольшая ценность, помещающаяся во вместимость w. Без предметов все best[w] равны 0.", "best[w] — უდიდესი ღირებულება, რომელიც w ტევადობაში ეტევა. ნივთების გარეშე ყველა best[w] არის 0."),
      tr(
        "Add the items one at a time. For each capacity w, either skip the item, or take it: its value plus best[w − weight].",
        "Добавляйте предметы по одному. Для каждой вместимости w либо пропустите предмет, либо возьмите его: его ценность плюс best[w − вес].",
        "ნივთები სათითაოდ დაამატეთ. ყოველი ტევადობისთვის w ან გამოტოვეთ ნივთი, ან აიღეთ: მისი ღირებულება პლუს best[w − წონა].",
      ),
      tr("Keep the larger of the two. After the last item, best[capacity] is the answer.", "Оставьте большее из двух. После последнего предмета ответ — best[вместимость].", "დატოვეთ ორიდან უდიდესი. ბოლო ნივთის შემდეგ პასუხია best[ტევადობა]."),
    ],
    facts: [
      { value: "O(n · W)", label: tr("table steps", "шагов по таблице", "ნაბიჯი ცხრილში") },
      { value: "2ⁿ", label: tr("subsets it avoids trying", "подмножеств, которые не нужно перебирать", "ქვესიმრავლე, რომლის გადარჩევაც არ გვჭირდება") },
    ],
    insight: tr(
      "Grabbing the most valuable or the best value-per-kilo item first can leave the bag badly packed. The table is safe because every decision is made against the best answer for the space that is left, and that answer is already known.",
      "Если хватать сначала самое ценное или самое выгодное на килограмм, рюкзак может оказаться плохо уложен. Таблица надёжна, потому что каждое решение принимается с учётом лучшего ответа для оставшегося места, а этот ответ уже известен.",
      "თუ ჯერ ყველაზე ძვირფასს ან კილოგრამზე ყველაზე მომგებიანს ავიღებთ, ზურგჩანთა შეიძლება ცუდად ჩალაგდეს. ცხრილი საიმედოა, რადგან ყოველი გადაწყვეტილება დარჩენილი ადგილის საუკეთესო პასუხის გათვალისწინებით მიიღება, ეს პასუხი კი უკვე ცნობილია.",
    ),
    source: { label: "Bellman, Dynamic Programming (1957)", href: "https://en.wikipedia.org/wiki/Knapsack_problem" },
  },
  {
    id: "trie",
    year: 1959,
    accent: "#C3A6FF",
    problem: "prefix-count",
    name: tr("Trie (prefix tree)", "Префиксное дерево (trie)", "პრეფიქსული ხე (trie)"),
    who: tr("René de la Briandais · Edward Fredkin", "Рене де ла Бриандэ · Эдвард Фредкин", "რენე დე ლა ბრიანდე · ედვარდ ფრედკინი"),
    when: tr("1959 · named 1960", "1959 · название в 1960", "1959 · სახელი 1960"),
    tagline: tr(
      "Store words letter by letter in a tree, so words with the same beginning share a path. Autocomplete and spell checkers are built on it.",
      "Храните слова буква за буквой в дереве, чтобы слова с одинаковым началом шли по общему пути. На этом построены автодополнение и проверка орфографии.",
      "შეინახეთ სიტყვები ასო-ასო ხეში, რომ ერთნაირი დასაწყისის სიტყვებმა საერთო გზა გაიარონ. ამაზეა აგებული ავტოშევსება და მართლწერის შემოწმება.",
    ),
    history: [
      tr(
        "René de la Briandais proposed storing a file of words as a tree of letters in 1959. In 1960 Edward Fredkin called the structure a trie, from the middle of the word retrieval, and pronounced it like tree; most people now say try to tell the two apart.",
        "Рене де ла Бриандэ предложил хранить файл слов как дерево букв в 1959 году. В 1960 году Эдвард Фредкин назвал структуру trie — от середины слова retrieval («извлечение») — и произносил её как tree; сейчас большинство говорит «трай», чтобы их различать.",
        "რენე დე ლა ბრიანდემ 1959 წელს შესთავაზა სიტყვების ფაილის ასოების ხედ შენახვა. 1960 წელს ედვარდ ფრედკინმა სტრუქტურას trie უწოდა — სიტყვა retrieval-ის („ამოღება“) შუა ნაწილიდან — და tree-სავით წარმოთქვამდა; ახლა უმეტესობა ამბობს „ტრაი“, რომ ერთმანეთისგან გაარჩიოს.",
      ),
      tr(
        "The same idea routes internet traffic: routers find the longest matching address prefix in a binary trie. It also powers the suggestions that appear as you type a search.",
        "Та же идея маршрутизирует интернет-трафик: маршрутизаторы ищут самый длинный совпадающий префикс адреса в двоичном trie. На ней же работают подсказки, появляющиеся, пока вы набираете поисковый запрос.",
        "იგივე იდეა ინტერნეტ-ტრაფიკს მარშრუტიზებს: მარშრუტიზატორები ორობით trie-ში მისამართის ყველაზე გრძელ დამთხვევად პრეფიქსს ეძებენ. მასზევე მუშაობს მინიშნებები, რომლებიც საძიებო მოთხოვნის აკრეფისას ჩნდება.",
      ),
    ],
    how: [
      tr("Start from an empty root. Each node has one child per next letter.", "Начните с пустого корня. У каждого узла по одному ребёнку на каждую следующую букву.", "დაიწყეთ ცარიელი ფესვიდან. ყოველ კვანძს თითო შვილი აქვს ყოველ შემდეგ ასოზე."),
      tr("To insert a word, follow its letters from the root, creating missing nodes, and mark where the word ends.", "Чтобы вставить слово, идите по его буквам от корня, создавая недостающие узлы, и отметьте, где слово кончается.", "სიტყვის ჩასასმელად მისი ასოებით ფესვიდან იარეთ, შექმენით გამოტოვებული კვანძები და მონიშნეთ, სად მთავრდება სიტყვა."),
      tr("To look up a word or prefix, follow the same letters. A missing child means it is not there.", "Чтобы найти слово или префикс, идите по тем же буквам. Нет нужного ребёнка — значит, его нет.", "სიტყვის ან პრეფიქსის საპოვნელად იმავე ასოებით იარეთ. თუ საჭირო შვილი არ არის, ესე იგი არ არსებობს."),
    ],
    facts: [
      { value: "O(L)", label: tr("per lookup, L = word length", "на поиск, L — длина слова", "ძებნაზე, L — სიტყვის სიგრძე") },
      { value: "1960", label: tr("Fredkin names it", "Фредкин даёт название", "ფრედკინი სახელს არქმევს") },
    ],
    insight: tr(
      "A lookup never compares whole words: it reads one letter per level, so its cost depends on the word's length, not on how many words are stored. And every word that starts with a prefix sits under one node, which is exactly what autocomplete needs.",
      "Поиск никогда не сравнивает слова целиком: он читает по одной букве на уровень, поэтому его стоимость зависит от длины слова, а не от того, сколько слов хранится. А все слова с данным префиксом лежат под одним узлом — ровно то, что нужно автодополнению.",
      "ძებნა არასოდეს ადარებს სიტყვებს მთლიანად: ის თითო დონეზე ერთ ასოს კითხულობს, ამიტომ მისი ღირებულება სიტყვის სიგრძეზეა დამოკიდებული და არა შენახული სიტყვების რაოდენობაზე. ხოლო მოცემული პრეფიქსის ყველა სიტყვა ერთი კვანძის ქვეშ დევს — ზუსტად ის, რაც ავტოშევსებას სჭირდება.",
    ),
    source: { label: "Fredkin, Trie Memory (1960)", href: "https://en.wikipedia.org/wiki/Trie" },
  },
  {
    id: "union-find",
    year: 1964,
    accent: "#FF8FB1",
    problem: "friend-groups",
    name: tr("Union–find", "Система непересекающихся множеств", "გაერთიანება–ძებნა"),
    who: tr("Bernard Galler · Michael Fischer", "Бернард Галлер · Майкл Фишер", "ბერნარდ გალერი · მაიკლ ფიშერი"),
    when: tr("1964", "1964", "1964"),
    tagline: tr(
      "Keep track of which items belong together while groups keep merging. Two operations, each almost free.",
      "Следить, какие элементы вместе, пока группы продолжают сливаться. Две операции, каждая почти бесплатна.",
      "თვალყური ადევნეთ, რომელი ელემენტებია ერთად, სანამ ჯგუფები ერწყმის. ორი ოპერაცია, თითოეული თითქმის უფასოა.",
    ),
    history: [
      tr(
        "Bernard Galler and Michael Fischer published the structure in 1964 as \"An improved equivalence algorithm\", for compilers that had to work out which variables shared memory. Each group is a tree, and its root names the group.",
        "Бернард Галлер и Майкл Фишер опубликовали эту структуру в 1964 году как «Улучшенный алгоритм эквивалентности» — для компиляторов, которым нужно было понять, какие переменные делят память. Каждая группа — дерево, а его корень называет группу.",
        "ბერნარდ გალერმა და მაიკლ ფიშერმა სტრუქტურა 1964 წელს გამოაქვეყნეს როგორც „ეკვივალენტობის გაუმჯობესებული ალგორითმი“ — კომპილატორებისთვის, რომლებსაც უნდა გაეგოთ, რომელი ცვლადები იზიარებენ მეხსიერებას. ყოველი ჯგუფი ხეა, მისი ფესვი კი ჯგუფს ასახელებს.",
      ),
      tr(
        "In 1975 Robert Tarjan proved that with two small tricks, union by size and path compression, each operation costs α(n), the inverse Ackermann function, which is at most 4 for any input that fits in the universe. Kruskal's algorithm relies on it to reject edges that would close a cycle.",
        "В 1975 году Роберт Тарьян доказал, что с двумя небольшими приёмами — объединением по размеру и сжатием путей — каждая операция стоит α(n), обратную функцию Аккермана, которая не превышает 4 для любых данных, помещающихся во Вселенной. На неё опирается алгоритм Краскала, чтобы отбрасывать рёбра, замыкающие цикл.",
        "1975 წელს რობერტ ტარიანმა დაამტკიცა, რომ ორი მცირე ხერხით — ზომით გაერთიანებითა და გზის შეკუმშვით — ყოველი ოპერაცია ღირს α(n), აკერმანის შებრუნებული ფუნქცია, რომელიც 4-ს არ აღემატება სამყაროში დატეული ნებისმიერი მონაცემისთვის. მას ეყრდნობა კრასკალის ალგორითმი ციკლის შემკვრელი წიბოების უარსაყოფად.",
      ),
    ],
    how: [
      tr("Every item starts as its own group: its parent is itself.", "Каждый элемент сначала сам себе группа: его родитель — он сам.", "ყოველი ელემენტი თავიდან თავისი ჯგუფია: მისი მშობელი თავადაა."),
      tr("find(x) follows parents up to the root, and on the way points nodes closer to the root.", "find(x) идёт по родителям до корня и по пути перенаправляет узлы ближе к корню.", "find(x) მშობლებით ფესვამდე მიდის და გზაში კვანძებს ფესვთან უფრო ახლოს გადაამისამართებს."),
      tr("union(a, b) finds both roots; if they differ, it hangs the smaller tree under the larger one.", "union(a, b) находит оба корня; если они разные, подвешивает меньшее дерево под большее.", "union(a, b) ორივე ფესვს პოულობს; თუ განსხვავდება, პატარა ხეს დიდს ქვეშ ჰკიდებს."),
    ],
    facts: [
      { value: "α(n) ≤ 4", label: tr("per operation in practice", "на операцию на практике", "ოპერაციაზე პრაქტიკაში") },
      { value: "1975", label: tr("Tarjan's analysis", "анализ Тарьяна", "ტარიანის ანალიზი") },
    ],
    insight: tr(
      "The structure never stores the groups as lists, only one parent per item, so merging two huge groups is a single pointer change. Path compression then flattens the trees as a side effect of every find, so the work done once keeps paying off.",
      "Структура никогда не хранит группы списками — только одного родителя на элемент, поэтому слияние двух огромных групп — это изменение одного указателя. Сжатие путей уплощает деревья как побочный эффект каждого find, и однажды сделанная работа продолжает окупаться.",
      "სტრუქტურა ჯგუფებს არასოდეს ინახავს სიებად — მხოლოდ თითო მშობელს ელემენტზე, ამიტომ ორი უზარმაზარი ჯგუფის შერწყმა ერთი მიმთითებლის შეცვლაა. გზის შეკუმშვა ყოველი find-ის თანმდევ ეფექტად ხეებს აბრტყელებს და ერთხელ გაწეული შრომა მუდმივად ამართლებს.",
    ),
    source: { label: "Galler & Fischer, CACM (1964)", href: "https://en.wikipedia.org/wiki/Disjoint-set_data_structure" },
  },
  {
    id: "lcs",
    year: 1970,
    accent: "#4F9DFF",
    problem: "lcs-length",
    name: tr("Longest common subsequence", "Наибольшая общая подпоследовательность", "უდიდესი საერთო ქვემიმდევრობა"),
    who: tr("Needleman · Wunsch · Wagner · Fischer", "Нидлман · Вунш · Вагнер · Фишер", "ნიდლმანი · ვუნში · ვაგნერი · ფიშერი"),
    when: tr("1970–1974", "1970–1974", "1970–1974"),
    tagline: tr(
      "What do two texts have in common, in order? A table of letters against letters answers it, and behind it stand diff, Git and DNA alignment.",
      "Что общего у двух текстов, с учётом порядка? Ответ даёт таблица «буквы против букв», и на ней стоят diff, Git и выравнивание ДНК.",
      "რა აქვს საერთო ორ ტექსტს, რიგის გათვალისწინებით? პასუხს იძლევა ცხრილი „ასოები ასოების წინააღმდეგ“, და მასზე დგას diff, Git და დნმ-ის გასწორება.",
    ),
    history: [
      tr(
        "In 1970 the biologists Saul Needleman and Christian Wunsch compared protein sequences by filling a table of one sequence against the other. In 1974 Robert Wagner and Michael Fischer, the same Fischer as union–find, used the same table for the edit distance between two strings.",
        "В 1970 году биологи Сол Нидлман и Кристиан Вунш сравнивали белковые последовательности, заполняя таблицу одной последовательности против другой. В 1974 году Роберт Вагнер и Майкл Фишер — тот же Фишер, что и в системе непересекающихся множеств, — применили ту же таблицу к редакционному расстоянию между двумя строками.",
        "1970 წელს ბიოლოგებმა სოლ ნიდლმანმა და კრისტიან ვუნშმა ცილოვანი მიმდევრობები შეადარეს ერთი მიმდევრობის მეორის წინააღმდეგ ცხრილის შევსებით. 1974 წელს რობერტ ვაგნერმა და მაიკლ ფიშერმა — იმავე ფიშერმა, რაც გაერთიანება–ძებნაში, — იგივე ცხრილი ორ სტრიქონს შორის რედაქტირების მანძილზე გამოიყენეს.",
      ),
      tr(
        "In 1976 James Hunt and Douglas McIlroy built the Unix diff tool on the longest common subsequence: lines in it are kept, everything else is shown as removed or added. Every code review in Git descends from that idea.",
        "В 1976 году Джеймс Хант и Дуглас Макилрой построили утилиту Unix diff на наибольшей общей подпоследовательности: строки из неё остаются, всё прочее показывается как удалённое или добавленное. Каждое ревью кода в Git происходит от этой идеи.",
        "1976 წელს ჯეიმს ჰანტმა და დუგლას მაკილროიმ Unix-ის ხელსაწყო diff უდიდეს საერთო ქვემიმდევრობაზე ააგეს: მისი სტრიქონები რჩება, დანარჩენი კი წაშლილად ან დამატებულად ჩანს. Git-ში ყოველი კოდის განხილვა ამ იდეიდან მომდინარეობს.",
      ),
    ],
    how: [
      tr("Make a table with one row per letter of a and one column per letter of b, plus a row and column of zeros.", "Постройте таблицу: по строке на каждую букву a и по столбцу на каждую букву b, плюс строка и столбец нулей.", "ააგეთ ცხრილი: თითო სტრიქონი a-ს ყოველ ასოზე და თითო სვეტი b-ს ყოველ ასოზე, პლუს ნულების სტრიქონი და სვეტი."),
      tr("Where the two letters match, write the diagonal neighbour + 1.", "Где буквы совпадают, запишите соседа по диагонали + 1.", "სადაც ასოები ემთხვევა, ჩაწერეთ დიაგონალური მეზობელი + 1."),
      tr("Otherwise write the larger of the cell above and the cell to the left. The bottom-right cell is the length.", "Иначе запишите большее из клеток сверху и слева. Правая нижняя клетка — это длина.", "წინააღმდეგ შემთხვევაში ჩაწერეთ ზედა და მარცხენა უჯრებიდან უდიდესი. ქვედა მარჯვენა უჯრა სიგრძეა."),
    ],
    facts: [
      { value: "O(m · n)", label: tr("cells in the table", "клеток в таблице", "უჯრა ცხრილში") },
      { value: "1976", label: tr("Unix diff is built on it", "на ней построен Unix diff", "მასზე აიგო Unix diff") },
    ],
    insight: tr(
      "Look only at the last letters. If they match, they can end the common subsequence; if not, at least one of them is not in it and can be dropped. Either way the question shrinks to a smaller one already in the table, so walking back from the corner also recovers the subsequence itself.",
      "Смотрите только на последние буквы. Если они совпадают, ими можно закончить общую подпоследовательность; если нет, хотя бы одной из них в ней нет, и её можно отбросить. В обоих случаях вопрос сводится к меньшему, уже записанному в таблице, поэтому путь назад из угла восстанавливает и саму подпоследовательность.",
      "უყურეთ მხოლოდ ბოლო ასოებს. თუ ემთხვევა, მათით საერთო ქვემიმდევრობა შეიძლება დასრულდეს; თუ არა, ერთი მათგანი მაინც მასში არ არის და შეიძლება გადაიყაროს. ორივე შემთხვევაში კითხვა მცირდება უფრო პატარამდე, რომელიც უკვე ცხრილშია, ამიტომ კუთხიდან უკან სვლა თავად ქვემიმდევრობასაც აღადგენს.",
    ),
    source: { label: "Wagner & Fischer, JACM (1974)", href: "https://en.wikipedia.org/wiki/Longest_common_subsequence" },
  },
];

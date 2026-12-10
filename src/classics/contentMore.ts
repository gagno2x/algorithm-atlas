import { tr } from "../learn/viz/core";
import type { Classic } from "./content";

/** The second shelf of classics: sorting, searching, graphs, coding and backtracking. */
export const MORE_CLASSICS: Classic[] = [
  {
    id: "queens",
    year: 1848,
    accent: "#C3A6FF",
    problem: "count-queens",
    name: tr("Eight queens and backtracking", "Восемь ферзей и перебор с возвратом", "რვა ლაზიერი და დაბრუნებით გადარჩევა"),
    who: tr("Max Bezzel · Carl Friedrich Gauss · Edsger Dijkstra", "Макс Беццель · Карл Фридрих Гаусс · Эдсгер Дейкстра", "მაქს ბეცელი · კარლ ფრიდრიხ გაუსი · ედსხერ დეიკსტრა"),
    when: tr("1848 · 1972", "1848 · 1972", "1848 · 1972"),
    tagline: tr(
      "Place eight queens so that no two attack each other: the puzzle that taught programmers to undo a wrong step.",
      "Расставить восемь ферзей так, чтобы никакие два не били друг друга: головоломка, которая научила программистов отменять неверный шаг.",
      "რვა ლაზიერის ისე განლაგება, რომ არცერთი ორი ერთმანეთს არ ესხმოდეს: თავსატეხი, რომელმაც პროგრამისტებს არასწორი ნაბიჯის გაუქმება ასწავლა.",
    ),
    history: [
      tr(
        "The chess composer Max Bezzel posed the puzzle in a Berlin chess newspaper in 1848. Franz Nauck published the full list of 92 solutions in 1850, and Carl Friedrich Gauss wrote letters about it. Up to rotations and reflections only 12 solutions are really different.",
        "Шахматный композитор Макс Беццель предложил задачу в берлинской шахматной газете в 1848 году. Франц Наук в 1850-м опубликовал полный список из 92 решений, а Карл Фридрих Гаусс обсуждал её в письмах. С точностью до поворотов и отражений по-настоящему разных решений всего 12.",
        "საჭადრაკო კომპოზიტორმა მაქს ბეცელმა ამოცანა ბერლინის საჭადრაკო გაზეთში 1848 წელს დასვა. ფრანც ნაუკმა 1850 წელს 92 ამოხსნის სრული სია გამოაქვეყნა, კარლ ფრიდრიხ გაუსი კი მას წერილებში განიხილავდა. მობრუნებებისა და არეკვლების გათვალისწინებით მართლაც განსხვავებული მხოლოდ 12 ამოხსნაა.",
      ),
      tr(
        "In 1972 Edsger Dijkstra used it in **Structured Programming** to show depth-first backtracking: build the answer row by row, and the moment a row has no safe square, step back and try the next option. The same idea solves sudoku, mazes and scheduling puzzles.",
        "В 1972 году Эдсгер Дейкстра использовал её в книге **«Структурное программирование»**, чтобы показать перебор с возвратом в глубину: строим ответ строка за строкой, а как только в строке не остаётся безопасной клетки, отступаем на шаг и пробуем следующий вариант. Та же идея решает судоку, лабиринты и задачи расписания.",
        "1972 წელს ედსხერ დეიკსტრამ ის წიგნში **„სტრუქტურული დაპროგრამება“** გამოიყენა სიღრმეში დაბრუნებით გადარჩევის საჩვენებლად: პასუხს სტრიქონ-სტრიქონ ვაგებთ, და როგორც კი სტრიქონში უსაფრთხო უჯრა აღარ რჩება, ერთი ნაბიჯით უკან ვბრუნდებით და შემდეგ ვარიანტს ვცდით. იგივე იდეა ხსნის სუდოკუს, ლაბირინთებს და განრიგის ამოცანებს.",
      ),
    ],
    how: [
      tr("Put one queen in each row, from top to bottom.", "Ставьте по одному ферзю в каждую строку, сверху вниз.", "თითო ლაზიერი დასვით ყოველ სტრიქონში, ზემოდან ქვემოთ."),
      tr(
        "In the current row try each column that no earlier queen attacks: same column or same diagonal.",
        "В текущей строке пробуйте каждый столбец, который не бьёт ни один из прежних ферзей: ни по столбцу, ни по диагонали.",
        "მიმდინარე სტრიქონში სცადეთ ყოველი სვეტი, რომელსაც არცერთი წინა ლაზიერი არ ესხმის: არც სვეტით, არც დიაგონალით.",
      ),
      tr(
        "If no column is safe, remove the last queen and move it to its next column. That step back is backtracking.",
        "Если безопасного столбца нет, снимите последнего ферзя и передвиньте его в следующий столбец. Этот шаг назад и есть возврат.",
        "თუ უსაფრთხო სვეტი არ არის, ბოლო ლაზიერი აიღეთ და მის შემდეგ სვეტში გადაიტანეთ. ეს უკან ნაბიჯი არის დაბრუნება.",
      ),
    ],
    facts: [
      { value: "92", label: tr("solutions on an 8 × 8 board", "решения на доске 8 × 8", "ამოხსნა 8 × 8 დაფაზე") },
      { value: "12", label: tr("up to symmetry", "с точностью до симметрии", "სიმეტრიის გათვალისწინებით") },
    ],
    insight: tr(
      "Blind search would test 4 billion placements of eight queens. Backtracking throws away a whole branch the moment its first rows conflict, so on 8 × 8 it looks at only about two thousand partial boards.",
      "Слепой перебор проверил бы 4 миллиарда расстановок восьми ферзей. Перебор с возвратом отбрасывает целую ветку, как только её первые строки конфликтуют, поэтому на доске 8 × 8 он смотрит лишь около двух тысяч частичных расстановок.",
      "ბრმა გადარჩევა რვა ლაზიერის 4 მილიარდ განლაგებას შეამოწმებდა. დაბრუნებით გადარჩევა მთელ შტოს მაშინვე ყრის, როგორც კი მისი პირველი სტრიქონები კონფლიქტში შედის, ამიტომ 8 × 8 დაფაზე ის მხოლოდ დაახლოებით ორ ათას ნაწილობრივ განლაგებას ათვალიერებს.",
    ),
    source: { label: "Eight queens puzzle", href: "https://en.wikipedia.org/wiki/Eight_queens_puzzle" },
  },
  {
    id: "merge-sort",
    year: 1945,
    accent: "#4F9DFF",
    problem: "merge-sort",
    name: tr("Merge sort", "Сортировка слиянием", "შერწყმით დალაგება"),
    who: tr("John von Neumann", "Джон фон Нейман", "ჯონ ფონ ნოიმანი"),
    when: tr("1945", "1945", "1945"),
    tagline: tr(
      "Split the list in half, sort each half, zip them together. Guaranteed n log n, from the first stored-program computer to Python itself.",
      "Разделить список пополам, отсортировать половины, слить их вместе. Гарантированные n log n — от первого компьютера с хранимой программой до самого Python.",
      "სია შუაზე გაყავით, ნახევრები დაალაგეთ, ერთად შეაერთეთ. გარანტირებული n log n — პირველი შენახული პროგრამის კომპიუტერიდან თავად Python-მდე.",
    ),
    history: [
      tr(
        "John von Neumann wrote a merge sort program in 1945 for the EDVAC, one of the first computers designed to keep its program in memory. Sorting was chosen on purpose: he wanted to show that a general-purpose machine could do the data-handling work of the special punched-card sorters of the time.",
        "Джон фон Нейман написал программу сортировки слиянием в 1945 году для EDVAC — одного из первых компьютеров, спроектированных хранить программу в памяти. Сортировку он выбрал нарочно: хотел показать, что универсальная машина справится с работой специальных перфокарточных сортировщиков того времени.",
        "ჯონ ფონ ნოიმანმა შერწყმით დალაგების პროგრამა 1945 წელს დაწერა EDVAC-ისთვის — ერთ-ერთი პირველი კომპიუტერისთვის, რომელიც პროგრამის მეხსიერებაში შესანახად დაპროექტდა. დალაგება მან განზრახ აირჩია: სურდა ეჩვენებინა, რომ უნივერსალური მანქანა იმდროინდელი სპეციალური პერფობარათების დამლაგებლების საქმეს გაართმევდა თავს.",
      ),
      tr(
        "Merge sort never slows down on bad input and keeps equal items in order, which matters when you sort by several keys. Python's own **sorted()** uses Timsort, written by Tim Peters in 2002: a merge sort that first looks for runs that are already in order.",
        "Сортировка слиянием никогда не замедляется на неудачных данных и сохраняет порядок равных элементов, что важно при сортировке по нескольким ключам. Встроенный в Python **sorted()** использует Timsort, написанный Тимом Питерсом в 2002 году: это сортировка слиянием, которая сначала ищет уже упорядоченные куски.",
        "შერწყმით დალაგება ცუდ მონაცემებზე არასოდეს ნელდება და ტოლი ელემენტების რიგს ინარჩუნებს, რაც მნიშვნელოვანია რამდენიმე გასაღებით დალაგებისას. Python-ის ჩაშენებული **sorted()** იყენებს Timsort-ს, რომელიც ტიმ პიტერსმა 2002 წელს დაწერა: ეს შერწყმით დალაგებაა, რომელიც ჯერ უკვე დალაგებულ ნაწილებს ეძებს.",
      ),
    ],
    how: [
      tr("A list of 0 or 1 items is already sorted.", "Список из 0 или 1 элемента уже отсортирован.", "0 ან 1 ელემენტის სია უკვე დალაგებულია."),
      tr("Otherwise split it in half and sort each half the same way.", "Иначе разделите его пополам и отсортируйте каждую половину тем же способом.", "წინააღმდეგ შემთხვევაში შუაზე გაყავით და ყოველი ნახევარი იგივე გზით დაალაგეთ."),
      tr(
        "Merge: compare the fronts of the two sorted halves and take the smaller, until both are empty.",
        "Слейте: сравнивайте первые элементы двух отсортированных половин и берите меньший, пока обе не опустеют.",
        "შეარწყით: შეადარეთ ორი დალაგებული ნახევრის პირველი ელემენტები და აიღეთ პატარა, სანამ ორივე არ დაცარიელდება.",
      ),
    ],
    facts: [
      { value: "O(n log n)", label: tr("in the worst case too", "и в худшем случае", "უარეს შემთხვევაშიც") },
      { value: "log₂ n", label: tr("levels of halving", "уровней деления пополам", "შუაზე გაყოფის დონე") },
    ],
    insight: tr(
      "Halving gives log₂ n levels, and each level merges n items in total, so the work is n · log₂ n no matter what the input looks like. A million items need about 20 levels instead of the trillion steps of a naive sort.",
      "Деление пополам даёт log₂ n уровней, а на каждом уровне всего сливается n элементов, поэтому работа равна n · log₂ n при любых входных данных. Миллиону элементов нужно около 20 уровней вместо триллиона шагов наивной сортировки.",
      "შუაზე გაყოფა log₂ n დონეს იძლევა, ყოველ დონეზე კი სულ n ელემენტი ერწყმის, ამიტომ სამუშაო n · log₂ n-ია ნებისმიერი შემავალი მონაცემისთვის. მილიონ ელემენტს დაახლოებით 20 დონე სჭირდება გულუბრყვილო დალაგების ტრილიონი ნაბიჯის ნაცვლად.",
    ),
    source: { label: "Merge sort", href: "https://en.wikipedia.org/wiki/Merge_sort" },
  },
  {
    id: "binary-search",
    year: 1946,
    accent: "#5EE6C1",
    problem: "binary-search",
    name: tr("Binary search", "Двоичный поиск", "ორობითი ძებნა"),
    who: tr("John Mauchly · Derrick Lehmer", "Джон Мокли · Деррик Лемер", "ჯონ მოუკლი · დერიკ ლემერი"),
    when: tr("1946 · 1960", "1946 · 1960", "1946 · 1960"),
    tagline: tr(
      "Thirty questions are enough to find one name among a billion. The idea is simple; writing it without a bug is famously not.",
      "Тридцати вопросов хватает, чтобы найти одно имя среди миллиарда. Идея простая, а написать её без ошибки, как известно, нет.",
      "ოცდაათი კითხვა საკმარისია მილიარდ სახელში ერთის საპოვნელად. იდეა მარტივია, უშეცდომოდ დაწერა კი, როგორც ცნობილია, — არა.",
    ),
    history: [
      tr(
        "John Mauchly, co-designer of ENIAC, described it in the 1946 Moore School Lectures, the first course on computing. Yet the first published version that works for every list length came only in 1960, from Derrick Lehmer.",
        "Джон Мокли, один из создателей ENIAC, описал его в 1946 году в лекциях школы Мура — первом курсе по вычислительной технике. Но первая опубликованная версия, работающая для списка любой длины, появилась лишь в 1960 году у Деррика Лемера.",
        "ჯონ მოუკლიმ, ENIAC-ის ერთ-ერთმა შემქმნელმა, ის 1946 წელს მურის სკოლის ლექციებში აღწერა — გამოთვლითი ტექნიკის პირველ კურსში. თუმცა ნებისმიერი სიგრძის სიისთვის მომუშავე პირველი გამოქვეყნებული ვერსია მხოლოდ 1960 წელს გამოჩნდა დერიკ ლემერისგან.",
      ),
      tr(
        "Jon Bentley found that about nine in ten professional programmers in his courses wrote it wrong. In 2006 Joshua Bloch showed that Java's own binary search had a bug for nine years: (low + high) / 2 overflows when the array has over a billion items.",
        "Джон Бентли обнаружил, что примерно девять из десяти профессиональных программистов на его курсах писали его с ошибкой. В 2006 году Джошуа Блох показал, что встроенный двоичный поиск Java девять лет содержал ошибку: (low + high) / 2 переполняется, когда в массиве больше миллиарда элементов.",
        "ჯონ ბენტლიმ აღმოაჩინა, რომ მის კურსებზე ათიდან დაახლოებით ცხრა პროფესიონალი პროგრამისტი მას შეცდომით წერდა. 2006 წელს ჯოშუა ბლოხმა აჩვენა, რომ Java-ს ჩაშენებულ ორობით ძებნაში ცხრა წლის განმავლობაში შეცდომა იყო: (low + high) / 2 გადაივსება, როცა მასივში მილიარდზე მეტი ელემენტია.",
      ),
    ],
    how: [
      tr("Keep a window lo…hi where the target must be, if it is in the sorted list at all.", "Храните окно lo…hi, в котором должна быть цель, если она вообще есть в отсортированном списке.", "შეინახეთ ფანჯარა lo…hi, სადაც მიზანი უნდა იყოს, თუ ის საერთოდ არის დალაგებულ სიაში."),
      tr("Look at the middle item. If it is the target, done.", "Посмотрите на средний элемент. Если это цель — готово.", "შეხედეთ შუა ელემენტს. თუ ეს მიზანია — მზადაა."),
      tr(
        "If the target is bigger, throw away the left half; if smaller, the right half. The window halves every step.",
        "Если цель больше, отбросьте левую половину; если меньше — правую. Окно уменьшается вдвое на каждом шаге.",
        "თუ მიზანი მეტია, მარცხენა ნახევარი გადააგდეთ; თუ ნაკლებია — მარჯვენა. ფანჯარა ყოველ ნაბიჯზე ორჯერ მცირდება.",
      ),
    ],
    facts: [
      { value: "30", label: tr("steps for a billion items", "шагов на миллиард элементов", "ნაბიჯი მილიარდ ელემენტზე") },
      { value: "14", label: tr("years from idea to a correct version", "лет от идеи до верной версии", "წელი იდეიდან სწორ ვერსიამდე") },
    ],
    insight: tr(
      "Every comparison halves the number of places the target can be, so after k steps at most n / 2ᵏ remain. That is why searching sorted data is logarithmic, and why keeping data sorted is worth so much.",
      "Каждое сравнение вдвое сокращает число мест, где может быть цель, поэтому после k шагов их остаётся не больше n / 2ᵏ. Вот почему поиск в отсортированных данных логарифмичен и почему держать данные отсортированными так выгодно.",
      "ყოველი შედარება ორჯერ ამცირებს ადგილების რაოდენობას, სადაც მიზანი შეიძლება იყოს, ამიტომ k ნაბიჯის შემდეგ მაქსიმუმ n / 2ᵏ რჩება. ამიტომაა დალაგებულ მონაცემებში ძებნა ლოგარითმული და ამიტომ ღირს ასე ძალიან მონაცემების დალაგებულად შენახვა.",
    ),
    source: { label: "Binary search", href: "https://en.wikipedia.org/wiki/Binary_search" },
  },
  {
    id: "huffman",
    year: 1952,
    accent: "#FFB23F",
    problem: "huffman-bits",
    name: tr("Huffman coding", "Код Хаффмана", "ჰაფმანის კოდი"),
    who: tr("David A. Huffman", "Дэвид Хаффман", "დევიდ ჰაფმანი"),
    when: tr("1952", "1952", "1952"),
    tagline: tr(
      "Give frequent letters short codes and rare ones long codes. A student's term paper that beat his professor and still runs inside ZIP and JPEG.",
      "Частым буквам — короткие коды, редким — длинные. Курсовая студента, обогнавшая его профессора и до сих пор работающая внутри ZIP и JPEG.",
      "ხშირ ასოებს — მოკლე კოდები, იშვიათებს — გრძელი. სტუდენტის საკურსო ნაშრომი, რომელმაც თავის პროფესორს აჯობა და დღემდე მუშაობს ZIP-სა და JPEG-ში.",
    ),
    history: [
      tr(
        "In 1951 David Huffman was a graduate student in Robert Fano's information theory course at MIT. Fano let students choose: sit the final exam, or write a term paper on finding the most efficient binary code. Nobody knew the answer, including Fano and Claude Shannon, whose top-down method was not always optimal.",
        "В 1951 году Дэвид Хаффман учился в аспирантуре MIT на курсе теории информации Роберта Фано. Фано разрешил выбирать: сдать итоговый экзамен или написать курсовую о самом эффективном двоичном коде. Ответа не знал никто, включая Фано и Клода Шеннона, чей метод сверху вниз не всегда был оптимальным.",
        "1951 წელს დევიდ ჰაფმანი MIT-ში რობერტ ფანოს ინფორმაციის თეორიის კურსზე სწავლობდა ასპირანტურაში. ფანომ სტუდენტებს არჩევანი მისცა: ჩაებარებინათ ფინალური გამოცდა ან დაეწერათ საკურსო ნაშრომი ყველაზე ეფექტური ორობითი კოდის პოვნაზე. პასუხი არავინ იცოდა, მათ შორის ფანომ და კლოდ შენონმა, რომელთა ზემოდან ქვემოთ მეთოდი ყოველთვის ოპტიმალური არ იყო.",
      ),
      tr(
        "Huffman almost gave up and started studying for the exam. Then he thought of building the tree from the bottom, joining the two rarest symbols first, and proved it optimal. Published in 1952, his code is a stage of DEFLATE (ZIP, PNG), JPEG and MP3.",
        "Хаффман почти сдался и начал готовиться к экзамену. Тогда ему пришло в голову строить дерево снизу, сначала соединяя два самых редких символа, и он доказал, что это оптимально. Его код, опубликованный в 1952 году, — часть DEFLATE (ZIP, PNG), JPEG и MP3.",
        "ჰაფმანი თითქმის დანებდა და გამოცდისთვის მზადებას შეუდგა. მაშინ მოუვიდა აზრად ხის ქვემოდან აგება, ჯერ ორი ყველაზე იშვიათი სიმბოლოს შეერთებით, და დაამტკიცა, რომ ეს ოპტიმალურია. მისი კოდი, 1952 წელს გამოქვეყნებული, DEFLATE-ის (ZIP, PNG), JPEG-ისა და MP3-ის ნაწილია.",
      ),
    ],
    how: [
      tr("Count how often each symbol appears. Each symbol is a tiny tree with that weight.", "Посчитайте, сколько раз встречается каждый символ. Каждый символ — крошечное дерево с таким весом.", "დაითვალეთ, რამდენჯერ გვხვდება თითოეული სიმბოლო. ყოველი სიმბოლო ამ წონის პატარა ხეა."),
      tr("Join the two lightest trees under a new node whose weight is their sum. Repeat until one tree is left.", "Соедините два самых лёгких дерева под новым узлом с весом, равным их сумме. Повторяйте, пока не останется одно дерево.", "ორი ყველაზე მსუბუქი ხე ახალი კვანძის ქვეშ შეაერთეთ, რომლის წონაც მათი ჯამია. გაიმეორეთ, სანამ ერთი ხე არ დარჩება."),
      tr(
        "Read each code from the root: left is 0, right is 1. No code is the start of another, so the bits decode without separators.",
        "Читайте каждый код от корня: налево — 0, направо — 1. Ни один код не является началом другого, поэтому биты декодируются без разделителей.",
        "ყოველი კოდი ფესვიდან წაიკითხეთ: მარცხნივ — 0, მარჯვნივ — 1. არცერთი კოდი სხვის დასაწყისს არ წარმოადგენს, ამიტომ ბიტები გამყოფების გარეშე იშიფრება.",
      ),
    ],
    facts: [
      { value: "23", label: tr("bits for “abracadabra” instead of 88", "бита на «abracadabra» вместо 88", "ბიტი „abracadabra“-ზე 88-ის ნაცვლად") },
      { value: "O(n log n)", label: tr("with a heap of n symbols", "с кучей из n символов", "n სიმბოლოს გროვით") },
    ],
    insight: tr(
      "The two rarest symbols can always sit deepest in some optimal tree, as siblings. Joining them turns the problem into the same problem with one symbol fewer, so the greedy choice is safe at every step.",
      "Два самых редких символа в каком-то оптимальном дереве всегда можно поставить глубже всех, братьями. Их объединение превращает задачу в ту же задачу на один символ меньше, поэтому жадный выбор безопасен на каждом шаге.",
      "ორი ყველაზე იშვიათი სიმბოლო რომელიმე ოპტიმალურ ხეში ყოველთვის შეიძლება ყველაზე ღრმად, და-ძმებად დაისვას. მათი შეერთება ამოცანას იმავე ამოცანად აქცევს ერთი სიმბოლოთი ნაკლებით, ამიტომ ხარბი არჩევანი ყოველ ნაბიჯზე უსაფრთხოა.",
    ),
    source: { label: "Huffman, Proc. IRE (1952)", href: "https://doi.org/10.1109/JRPROC.1952.273898" },
  },
  {
    id: "bellman-ford",
    year: 1956,
    accent: "#FF8FB1",
    problem: "bellman-ford",
    name: tr("Bellman–Ford", "Беллман–Форд", "ბელმან–ფორდი"),
    who: tr("Alfonso Shimbel · Lester Ford Jr. · Richard Bellman · Edward Moore", "Альфонсо Шимбел · Лестер Форд · Ричард Беллман · Эдвард Мур", "ალფონსო შიმბელი · ლესტერ ფორდი · რიჩარდ ბელმანი · ედვარდ მური"),
    when: tr("1955–1959", "1955–1959", "1955–1959"),
    tagline: tr(
      "Shortest paths when some edges have negative cost, and a reliable alarm when the costs make no sense.",
      "Кратчайшие пути, когда у некоторых рёбер отрицательная стоимость, и надёжный сигнал, если стоимости не имеют смысла.",
      "უმოკლესი გზები, როცა ზოგიერთ წიბოს უარყოფითი ფასი აქვს, და საიმედო სიგნალი, თუ ფასებს აზრი არ აქვს.",
    ),
    history: [
      tr(
        "Four people found it within five years: Alfonso Shimbel in 1955, Lester Ford Jr. in 1956, Richard Bellman in 1958 and Edward Moore in 1959. It carries the names of Ford and Bellman, though it is sometimes called Bellman–Ford–Moore.",
        "Четыре человека нашли его за пять лет: Альфонсо Шимбел в 1955 году, Лестер Форд в 1956-м, Ричард Беллман в 1958-м и Эдвард Мур в 1959-м. Он носит имена Форда и Беллмана, хотя иногда его называют алгоритмом Беллмана–Форда–Мура.",
        "ოთხმა ადამიანმა ის ხუთ წელიწადში იპოვა: ალფონსო შიმბელმა 1955 წელს, ლესტერ ფორდმა 1956-ში, რიჩარდ ბელმანმა 1958-ში და ედვარდ მურმა 1959-ში. ის ფორდისა და ბელმანის სახელს ატარებს, თუმცა ზოგჯერ ბელმან–ფორდ–მურის ალგორითმსაც უწოდებენ.",
      ),
      tr(
        "Bellman also coined the term **dynamic programming**. He later wrote that he picked the word to keep his mathematical research hidden from a Secretary of Defense who disliked the word research. The algorithm became the basis of distance-vector routing on the early internet (RIP).",
        "Беллман также придумал термин **«динамическое программирование»**. Позже он писал, что выбрал это слово, чтобы скрыть свои математические исследования от министра обороны, который не любил слово «исследование». Алгоритм стал основой маршрутизации по вектору расстояний в раннем интернете (RIP).",
        "ბელმანმა ტერმინი **„დინამიკური დაპროგრამება“** გამოიგონა. მოგვიანებით წერდა, რომ ეს სიტყვა აირჩია, რათა თავისი მათემატიკური კვლევები დაემალა თავდაცვის მინისტრისთვის, რომელსაც სიტყვა „კვლევა“ არ უყვარდა. ალგორითმი ადრეულ ინტერნეტში მანძილის ვექტორით მარშრუტიზაციის (RIP) საფუძველი გახდა.",
      ),
    ],
    how: [
      tr("Set the source's distance to 0 and every other distance to infinity.", "Задайте расстояние до источника 0, а до всех остальных — бесконечность.", "წყარომდე მანძილი 0-ად დააყენეთ, ყველა დანარჩენამდე — უსასრულობად."),
      tr(
        "Relax every edge u → v: if dist[u] + w < dist[v], improve dist[v]. Repeat the whole pass n − 1 times.",
        "Ослабьте каждое ребро u → v: если dist[u] + w < dist[v], улучшите dist[v]. Повторите весь проход n − 1 раз.",
        "შეასუსტეთ ყოველი წიბო u → v: თუ dist[u] + w < dist[v], გააუმჯობესეთ dist[v]. მთელი გავლა n − 1-ჯერ გაიმეორეთ.",
      ),
      tr(
        "Do one more pass. If anything still improves, a negative cycle is reachable and no shortest path exists.",
        "Сделайте ещё один проход. Если что-то всё ещё улучшается, достижим отрицательный цикл, и кратчайшего пути нет.",
        "კიდევ ერთი გავლა გააკეთეთ. თუ რამე ისევ უმჯობესდება, მიღწევადია უარყოფითი ციკლი და უმოკლესი გზა არ არსებობს.",
      ),
    ],
    facts: [
      { value: "O(V · E)", label: tr("time", "время", "დრო") },
      { value: "n − 1", label: tr("passes are always enough", "проходов всегда достаточно", "გავლა ყოველთვის საკმარისია") },
    ],
    insight: tr(
      "A shortest path never repeats a vertex, so it has at most n − 1 edges. After pass k every path with k edges is already counted, which is why n − 1 passes are enough, and why an improvement on pass n can only come from a cycle with negative total.",
      "Кратчайший путь не повторяет вершин, поэтому в нём не больше n − 1 рёбер. После k-го прохода учтён каждый путь из k рёбер — поэтому n − 1 проходов хватает, а улучшение на n-м проходе может дать только цикл с отрицательной суммой.",
      "უმოკლესი გზა წვეროებს არ იმეორებს, ამიტომ მასში მაქსიმუმ n − 1 წიბოა. k-ური გავლის შემდეგ k წიბოიანი ყოველი გზა უკვე გათვალისწინებულია — ამიტომ n − 1 გავლა საკმარისია, n-ურ გავლაზე გაუმჯობესება კი მხოლოდ უარყოფითი ჯამის მქონე ციკლს შეუძლია.",
    ),
    source: { label: "Bellman–Ford algorithm", href: "https://en.wikipedia.org/wiki/Bellman%E2%80%93Ford_algorithm" },
  },
  {
    id: "dijkstra",
    year: 1956,
    accent: "#7C6CFF",
    problem: "dijkstra-distances",
    name: tr("Dijkstra's algorithm", "Алгоритм Дейкстры", "დეიკსტრას ალგორითმი"),
    who: tr("Edsger W. Dijkstra", "Эдсгер Дейкстра", "ედსხერ დეიკსტრა"),
    when: tr("1956 · 1959", "1956 · 1959", "1956 · 1959"),
    tagline: tr(
      "Shortest paths from one point to all others, invented in twenty minutes at a café table without pen or paper.",
      "Кратчайшие пути от одной точки до всех остальных — придуман за двадцать минут за столиком кафе, без ручки и бумаги.",
      "უმოკლესი გზები ერთი წერტილიდან ყველა დანარჩენამდე — კაფეს მაგიდასთან ოც წუთში გამოგონილი, კალმისა და ქაღალდის გარეშე.",
    ),
    history: [
      tr(
        "In 1956 Edsger Dijkstra, 26, needed a demonstration for the new ARMAC computer in Amsterdam: a problem that non-mathematicians could understand. He chose the shortest route between two Dutch cities. While shopping with his fiancée he sat down on a café terrace and designed the algorithm in about twenty minutes, without pencil and paper.",
        "В 1956 году 26-летнему Эдсгеру Дейкстре нужна была демонстрация для нового компьютера ARMAC в Амстердаме — задача, понятная не-математикам. Он выбрал кратчайший маршрут между двумя городами Нидерландов. Во время прогулки по магазинам с невестой он присел на террасе кафе и придумал алгоритм примерно за двадцать минут, без карандаша и бумаги.",
        "1956 წელს 26 წლის ედსხერ დეიკსტრას ამსტერდამში ახალი კომპიუტერის ARMAC-ის დემონსტრაცია სჭირდებოდა — ამოცანა, რომელიც არამათემატიკოსებისთვისაც გასაგები იქნებოდა. მან ნიდერლანდების ორ ქალაქს შორის უმოკლესი მარშრუტი აირჩია. საცოლესთან ერთად მაღაზიებში სეირნობისას კაფეს ტერასაზე ჩამოჯდა და ალგორითმი დაახლოებით ოც წუთში მოიფიქრა, ფანქრისა და ქაღალდის გარეშე.",
      ),
      tr(
        "He published it in 1959 in a three-page paper that also gave a minimum spanning tree method. Dijkstra later won the 1972 Turing Award. Variants of his algorithm route packets in the internet's OSPF protocol and find directions in map apps.",
        "Он опубликовал его в 1959 году в трёхстраничной статье, где заодно дал способ строить минимальное остовное дерево. Позже Дейкстра получил премию Тьюринга 1972 года. Варианты его алгоритма прокладывают маршруты пакетов в протоколе интернета OSPF и строят маршруты в картографических приложениях.",
        "მან ის 1959 წელს სამგვერდიან სტატიაში გამოაქვეყნა, სადაც მინიმალური დამფარავი ხის აგების გზაც მისცა. მოგვიანებით დეიკსტრამ 1972 წლის ტიურინგის პრემია მიიღო. მისი ალგორითმის ვარიანტები ინტერნეტის OSPF პროტოკოლში პაკეტების მარშრუტებს აგებენ და რუკების აპლიკაციებში გზებს პოულობენ.",
      ),
    ],
    how: [
      tr("Keep a tentative distance for every vertex: 0 for the source, infinity for the rest.", "Храните предварительное расстояние для каждой вершины: 0 для источника, бесконечность для остальных.", "შეინახეთ წინასწარი მანძილი ყოველი წვეროსთვის: 0 წყაროსთვის, უსასრულობა დანარჩენებისთვის."),
      tr(
        "Take the unfinished vertex with the smallest distance. That distance is now final.",
        "Возьмите незавершённую вершину с наименьшим расстоянием. Это расстояние теперь окончательное.",
        "აიღეთ დაუსრულებელი წვერო უმცირესი მანძილით. ეს მანძილი ახლა საბოლოოა.",
      ),
      tr(
        "Relax its edges: if going through it makes a neighbour closer, update the neighbour. A priority queue gives the next vertex quickly.",
        "Ослабьте её рёбра: если путь через неё делает соседа ближе, обновите соседа. Очередь с приоритетом быстро даёт следующую вершину.",
        "შეასუსტეთ მისი წიბოები: თუ მასზე გავლა მეზობელს აახლოებს, მეზობელი განაახლეთ. პრიორიტეტების რიგი შემდეგ წვეროს სწრაფად იძლევა.",
      ),
    ],
    facts: [
      { value: "20", label: tr("minutes to invent it", "минут на изобретение", "წუთი გამოგონებაზე") },
      { value: "O(E log V)", label: tr("with a binary heap", "с двоичной кучей", "ორობითი გროვით") },
    ],
    insight: tr(
      "With non-negative weights, any other route to the closest unfinished vertex must leave the finished set somewhere and can only get longer after that. So the smallest tentative distance cannot be beaten, and each vertex is settled once. A single negative edge breaks this argument, which is why Bellman–Ford exists.",
      "При неотрицательных весах любой другой путь к ближайшей незавершённой вершине где-то выходит из множества завершённых и дальше может только удлиняться. Поэтому наименьшее предварительное расстояние нельзя улучшить, и каждая вершина завершается один раз. Одно отрицательное ребро ломает это рассуждение — для этого и нужен Беллман–Форд.",
      "არაუარყოფითი წონებისას უახლოეს დაუსრულებელ წვერომდე ნებისმიერი სხვა გზა სადღაც ტოვებს დასრულებულთა სიმრავლეს და შემდეგ მხოლოდ შეიძლება გაგრძელდეს. ამიტომ უმცირესი წინასწარი მანძილის გაუმჯობესება შეუძლებელია და ყოველი წვერო ერთხელ სრულდება. ერთი უარყოფითი წიბო ამ მსჯელობას არღვევს — ამისთვისაა საჭირო ბელმან–ფორდი.",
    ),
    source: { label: "Dijkstra, Numerische Mathematik (1959)", href: "https://doi.org/10.1007/BF01386390" },
  },
  {
    id: "kruskal",
    year: 1956,
    accent: "#5EE6C1",
    problem: "mst-weight",
    name: tr("Kruskal's algorithm", "Алгоритм Краскала", "კრასკალის ალგორითმი"),
    who: tr("Joseph Kruskal · Otakar Borůvka", "Джозеф Краскал · Отакар Борувка", "ჯოზეფ კრასკალი · ოტაკარ ბორუვკა"),
    when: tr("1926 · 1956", "1926 · 1956", "1926 · 1956"),
    tagline: tr(
      "Connect every point for the least total cost: sort the links by price and take each one that does not close a loop.",
      "Соединить все точки с наименьшей общей стоимостью: отсортировать связи по цене и брать каждую, которая не замыкает цикл.",
      "ყველა წერტილის შეერთება უმცირესი ჯამური ფასით: კავშირები ფასით დაალაგეთ და აიღეთ ყოველი, რომელიც ციკლს არ კრავს.",
    ),
    history: [
      tr(
        "The problem first came from electricity. In 1926 the Czech mathematician Otakar Borůvka was asked how to wire villages in southern Moravia to the power grid as cheaply as possible, and gave the first minimum spanning tree algorithm.",
        "Сама задача пришла из электрификации. В 1926 году чешского математика Отакара Борувку спросили, как подключить деревни Южной Моравии к электросети как можно дешевле, и он дал первый алгоритм минимального остовного дерева.",
        "თავად ამოცანა ელექტრიფიკაციიდან მოვიდა. 1926 წელს ჩეხ მათემატიკოს ოტაკარ ბორუვკას ჰკითხეს, როგორ შეეერთებინათ სამხრეთ მორავიის სოფლები ელექტროქსელთან რაც შეიძლება იაფად, და მან მინიმალური დამფარავი ხის პირველი ალგორითმი მისცა.",
      ),
      tr(
        "Joseph Kruskal published the simplest version in 1956, in a two-page note in the Proceedings of the American Mathematical Society. Today it lays out networks, clusters data, and builds mazes when you give the edges random weights.",
        "Джозеф Краскал опубликовал самую простую версию в 1956 году — в двухстраничной заметке в Proceedings of the American Mathematical Society. Сегодня алгоритм проектирует сети, кластеризует данные и строит лабиринты, если дать рёбрам случайные веса.",
        "ჯოზეფ კრასკალმა უმარტივესი ვერსია 1956 წელს გამოაქვეყნა — ორგვერდიან შენიშვნაში Proceedings of the American Mathematical Society-ში. დღეს ალგორითმი ქსელებს აპროექტებს, მონაცემებს აკლასტერებს და ლაბირინთებს აგებს, თუ წიბოებს შემთხვევით წონებს მივცემთ.",
      ),
    ],
    how: [
      tr("Sort all edges from cheapest to most expensive.", "Отсортируйте все рёбра от самого дешёвого к самому дорогому.", "დაალაგეთ ყველა წიბო ყველაზე იაფიდან ყველაზე ძვირამდე."),
      tr("Take the next edge if its ends are in different pieces; skip it if it would close a cycle.", "Берите следующее ребро, если его концы в разных кусках; пропускайте, если оно замкнёт цикл.", "აიღეთ შემდეგი წიბო, თუ მისი ბოლოები სხვადასხვა ნაწილშია; გამოტოვეთ, თუ ის ციკლს შეკრავს."),
      tr(
        "A union–find structure answers “same piece?” almost instantly. Stop after n − 1 edges.",
        "Структура «объединение–поиск» почти мгновенно отвечает на вопрос «тот же кусок?». Остановитесь после n − 1 рёбер.",
        "სტრუქტურა „გაერთიანება–ძებნა“ კითხვას „იგივე ნაწილია?“ თითქმის მყისიერად პასუხობს. გაჩერდით n − 1 წიბოს შემდეგ.",
      ),
    ],
    facts: [
      { value: "n − 1", label: tr("edges in any spanning tree", "рёбер в любом остовном дереве", "წიბო ნებისმიერ დამფარავ ხეში") },
      { value: "O(E log E)", label: tr("time, mostly the sort", "время, в основном сортировка", "დრო, ძირითადად დალაგება") },
    ],
    insight: tr(
      "Cut property: for any split of the vertices into two groups, the cheapest edge crossing between them belongs to some minimum tree. Each edge Kruskal accepts is the cheapest one joining its two pieces, so every choice is safe.",
      "Свойство разреза: при любом разбиении вершин на две группы самое дешёвое ребро между ними входит в какое-то минимальное дерево. Каждое принятое Краскалом ребро — самое дешёвое из соединяющих его два куска, поэтому каждый выбор безопасен.",
      "ჭრილის თვისება: წვეროების ორ ჯგუფად ნებისმიერი დაყოფისას მათ შორის ყველაზე იაფი წიბო რომელიმე მინიმალურ ხეში შედის. კრასკალის მიერ მიღებული ყოველი წიბო მისი ორი ნაწილის შემაერთებლებს შორის ყველაზე იაფია, ამიტომ ყოველი არჩევანი უსაფრთხოა.",
    ),
    source: { label: "Kruskal's algorithm", href: "https://en.wikipedia.org/wiki/Kruskal%27s_algorithm" },
  },
  {
    id: "prim",
    year: 1957,
    accent: "#4F9DFF",
    problem: "min-cable",
    name: tr("Jarník–Prim algorithm", "Алгоритм Ярника–Прима", "იარნიკ–პრიმის ალგორითმი"),
    who: tr("Vojtěch Jarník · Robert C. Prim", "Войтех Ярник · Роберт Прим", "ვოიტეხ იარნიკი · რობერტ პრიმი"),
    when: tr("1930 · 1957", "1930 · 1957", "1930 · 1957"),
    tagline: tr(
      "Grow one tree from a single point, always adding the cheapest link that reaches a new point.",
      "Растить одно дерево из одной точки, всегда добавляя самую дешёвую связь, которая достаёт до новой точки.",
      "ერთი ხის გაზრდა ერთი წერტილიდან, ყოველთვის ყველაზე იაფი კავშირის დამატებით, რომელიც ახალ წერტილს აღწევს.",
    ),
    history: [
      tr(
        "Vojtěch Jarník described it in Czech in 1930, in a letter-style paper answering Borůvka's work. It stayed almost unknown outside Czechoslovakia.",
        "Войтех Ярник описал его по-чешски в 1930 году, в статье-ответе на работу Борувки. За пределами Чехословакии она осталась почти неизвестной.",
        "ვოიტეხ იარნიკმა ის ჩეხურად 1930 წელს აღწერა, ბორუვკას ნაშრომზე საპასუხო სტატიაში. ჩეხოსლოვაკიის ფარგლებს გარეთ ის თითქმის უცნობი დარჩა.",
      ),
      tr(
        "Robert Prim rediscovered it at Bell Labs in 1957 while working on telephone networks, and Dijkstra found it again in 1959. On dense graphs, where almost every pair is connected, its simple O(n²) form beats edge-sorting methods.",
        "Роберт Прим заново открыл его в Bell Labs в 1957 году, работая над телефонными сетями, а Дейкстра — ещё раз в 1959-м. На плотных графах, где связана почти каждая пара, его простая форма за O(n²) обгоняет методы с сортировкой рёбер.",
        "რობერტ პრიმმა ის ხელახლა აღმოაჩინა Bell Labs-ში 1957 წელს სატელეფონო ქსელებზე მუშაობისას, დეიკსტრამ კი — კიდევ ერთხელ 1959-ში. მკვრივ გრაფებზე, სადაც თითქმის ყოველი წყვილია შეერთებული, მისი მარტივი ფორმა O(n²)-ში წიბოების დალაგების მეთოდებს ჯობნის.",
      ),
    ],
    how: [
      tr("Start the tree with any one vertex.", "Начните дерево с любой одной вершины.", "ხე დაიწყეთ ნებისმიერი ერთი წვეროთი."),
      tr(
        "For every outside vertex remember its cheapest edge into the tree.",
        "Для каждой внешней вершины помните её самое дешёвое ребро в дерево.",
        "ყოველი გარე წვეროსთვის დაიმახსოვრეთ მისი ყველაზე იაფი წიბო ხეში.",
      ),
      tr(
        "Add the outside vertex with the cheapest such edge, then update the others through it. Repeat until all are in.",
        "Добавьте внешнюю вершину с самым дешёвым таким ребром, затем обновите остальные через неё. Повторяйте, пока все не войдут.",
        "დაამატეთ გარე წვერო ყველაზე იაფი ასეთი წიბოთი, შემდეგ დანარჩენები მისი მეშვეობით განაახლეთ. გაიმეორეთ, სანამ ყველა არ შევა.",
      ),
    ],
    facts: [
      { value: "3", label: tr("independent discoveries", "независимых открытия", "დამოუკიდებელი აღმოჩენა") },
      { value: "O(n²)", label: tr("simple form, ideal for dense graphs", "простая форма, идеальна для плотных графов", "მარტივი ფორმა, იდეალური მკვრივი გრაფებისთვის") },
    ],
    insight: tr(
      "Prim and Dijkstra have the same shape: pick the best outside vertex, then update its neighbours. Dijkstra ranks vertices by total path length, Prim by the length of a single edge. Both rely on a greedy choice that the cut property proves safe.",
      "У Прима и Дейкстры одна форма: выбрать лучшую внешнюю вершину и обновить её соседей. Дейкстра ранжирует вершины по длине всего пути, Прим — по длине одного ребра. Оба опираются на жадный выбор, безопасность которого доказывает свойство разреза.",
      "პრიმსა და დეიკსტრას ერთი ფორმა აქვთ: საუკეთესო გარე წვეროს არჩევა და მისი მეზობლების განახლება. დეიკსტრა წვეროებს მთელი გზის სიგრძით ალაგებს, პრიმი — ერთი წიბოს სიგრძით. ორივე ეყრდნობა ხარბ არჩევანს, რომლის უსაფრთხოებასაც ჭრილის თვისება ამტკიცებს.",
    ),
    source: { label: "Prim's algorithm", href: "https://en.wikipedia.org/wiki/Prim%27s_algorithm" },
  },
  {
    id: "bfs",
    year: 1959,
    accent: "#C3A6FF",
    problem: "knight-moves",
    name: tr("Breadth-first search", "Поиск в ширину", "სიგანეში ძებნა"),
    who: tr("Konrad Zuse · Edward F. Moore", "Конрад Цузе · Эдвард Мур", "კონრად ცუზე · ედვარდ მური"),
    when: tr("1945 · 1959", "1945 · 1959", "1945 · 1959"),
    tagline: tr(
      "Explore in rings: everything one step away, then two, then three. The first time you reach a place is by the fewest steps.",
      "Исследовать кольцами: всё, что в одном шаге, потом в двух, потом в трёх. Первый раз вы попадаете в место за наименьшее число шагов.",
      "კვლევა რგოლებად: ყველაფერი ერთ ნაბიჯში, შემდეგ ორში, შემდეგ სამში. ადგილს პირველად ნაბიჯების უმცირესი რაოდენობით აღწევთ.",
    ),
    history: [
      tr(
        "Konrad Zuse used it in 1945 in his PhD work on Plankalkül, the first high-level programming language, to find connected parts of a graph. The work was rejected and stayed unpublished until 1972.",
        "Конрад Цузе использовал его в 1945 году в диссертации о Plankalkül — первом языке программирования высокого уровня, — чтобы находить связные части графа. Работу отклонили, и она оставалась неопубликованной до 1972 года.",
        "კონრად ცუზემ ის 1945 წელს Plankalkül-ზე — პირველ მაღალი დონის დაპროგრამების ენაზე — სადისერტაციო ნაშრომში გამოიყენა გრაფის ბმული ნაწილების საპოვნელად. ნაშრომი უარყვეს და 1972 წლამდე გამოუქვეყნებელი დარჩა.",
      ),
      tr(
        "Edward Moore rediscovered it in 1959 to find the shortest path out of a maze, and C. Y. Lee used it in 1961 to route wires on circuit boards. Today it finds friend-of-a-friend links, crawls the web and solves puzzles.",
        "Эдвард Мур заново открыл его в 1959 году, чтобы найти кратчайший выход из лабиринта, а Ч. Я. Ли в 1961 году прокладывал им провода на печатных платах. Сегодня он находит «друзей друзей», обходит веб и решает головоломки.",
        "ედვარდ მურმა ის ხელახლა 1959 წელს აღმოაჩინა ლაბირინთიდან უმოკლესი გასასვლელის საპოვნელად, ჩ. ი. ლიმ კი 1961 წელს მისით ნაბეჭდ დაფებზე სადენებს აწყობდა. დღეს ის „მეგობრების მეგობრებს“ პოულობს, ვებს მოიარება და თავსატეხებს ხსნის.",
      ),
    ],
    how: [
      tr("Put the start in a queue and mark it seen.", "Положите старт в очередь и пометьте его посещённым.", "სასტარტო წერტილი რიგში ჩადეთ და მონახულებულად მონიშნეთ."),
      tr(
        "Take the vertex at the front. Add each unseen neighbour to the back, with distance one more.",
        "Возьмите вершину из начала очереди. Добавьте каждого непосещённого соседа в конец с расстоянием на один больше.",
        "აიღეთ წვერო რიგის თავიდან. ყოველი მოუნახულებელი მეზობელი რიგის ბოლოს დაამატეთ ერთით მეტი მანძილით.",
      ),
      tr(
        "The queue keeps the rings in order, so each vertex is first reached along a shortest path.",
        "Очередь сохраняет порядок колец, поэтому каждая вершина впервые достигается по кратчайшему пути.",
        "რიგი რგოლების რიგს ინარჩუნებს, ამიტომ ყოველი წვერო პირველად უმოკლესი გზით მიიღწევა.",
      ),
    ],
    facts: [
      { value: "O(V + E)", label: tr("each vertex and edge once", "каждая вершина и ребро по разу", "ყოველი წვერო და წიბო თითოჯერ") },
      { value: "FIFO", label: tr("first in, first out", "первым пришёл — первым ушёл", "პირველი შემოვიდა — პირველი გავიდა") },
    ],
    insight: tr(
      "The queue never holds vertices from more than two neighbouring rings, distance d and d + 1, and all of ring d leave before any of ring d + 1. That order is the whole proof that BFS distances are shortest when every edge costs the same.",
      "В очереди никогда не бывает вершин больше чем из двух соседних колец, d и d + 1, и всё кольцо d выходит раньше любой вершины кольца d + 1. Этот порядок и есть всё доказательство того, что расстояния BFS кратчайшие, когда все рёбра стоят одинаково.",
      "რიგში არასოდეს არის წვეროები ორ მეზობელ რგოლზე მეტიდან, d და d + 1, და მთელი d რგოლი გადის d + 1 რგოლის ნებისმიერ წვერომდე. ეს რიგი არის მთელი დამტკიცება იმისა, რომ BFS-ის მანძილები უმოკლესია, როცა ყველა წიბო ერთნაირი ღირს.",
    ),
    source: { label: "Breadth-first search", href: "https://en.wikipedia.org/wiki/Breadth-first_search" },
  },
  {
    id: "quicksort",
    year: 1959,
    accent: "#FFB23F",
    problem: "quick-sort",
    name: tr("Quicksort", "Быстрая сортировка", "სწრაფი დალაგება"),
    who: tr("Tony Hoare", "Тони Хоар", "ტონი ჰოარი"),
    when: tr("1959 · 1961", "1959 · 1961", "1959 · 1961"),
    tagline: tr(
      "Pick a pivot, put the smaller items to its left and the larger to its right, repeat on both sides. Born in Moscow, used everywhere.",
      "Выбрать опорный элемент, поставить меньшие слева, большие справа и повторить с обеих сторон. Родилась в Москве, используется везде.",
      "აირჩიეთ საყრდენი, პატარები მის მარცხნივ დააყენეთ, დიდები მარჯვნივ, და ორივე მხარეს გაიმეორეთ. მოსკოვში დაიბადა, ყველგან გამოიყენება.",
    ),
    history: [
      tr(
        "In 1959 Tony Hoare was a British exchange student at Moscow State University, working on machine translation from Russian to English. To look words up in a dictionary on magnetic tape he first had to sort them, and invented quicksort to do it.",
        "В 1959 году Тони Хоар был британским студентом по обмену в МГУ и работал над машинным переводом с русского на английский. Чтобы искать слова в словаре на магнитной ленте, их сначала нужно было отсортировать, и для этого он придумал быструю сортировку.",
        "1959 წელს ტონი ჰოარი მოსკოვის სახელმწიფო უნივერსიტეტში ბრიტანელი გაცვლითი სტუდენტი იყო და რუსულიდან ინგლისურზე მანქანურ თარგმანზე მუშაობდა. მაგნიტურ ლენტაზე ჩაწერილ ლექსიკონში სიტყვების მოსაძებნად ჯერ მათი დალაგება იყო საჭირო, და ამისთვის მან სწრაფი დალაგება გამოიგონა.",
      ),
      tr(
        "He could only write it down properly after learning ALGOL's recursion, and published it as Algorithm 64 in 1961. Hoare won the 1980 Turing Award. Variants of quicksort sit inside the C library's qsort and the default sort for primitive types in Java.",
        "Записать её как следует он смог, только узнав о рекурсии в ALGOL, и опубликовал как Algorithm 64 в 1961 году. Хоар получил премию Тьюринга 1980 года. Варианты быстрой сортировки работают внутри qsort из библиотеки C и стандартной сортировки примитивных типов в Java.",
        "სათანადოდ ჩაწერა მან მხოლოდ ALGOL-ის რეკურსიის გაცნობის შემდეგ შეძლო და 1961 წელს Algorithm 64-ის სახით გამოაქვეყნა. ჰოარმა 1980 წლის ტიურინგის პრემია მიიღო. სწრაფი დალაგების ვარიანტები მუშაობს C ბიბლიოთეკის qsort-სა და Java-ში პრიმიტიული ტიპების სტანდარტულ დალაგებაში.",
      ),
    ],
    how: [
      tr("Choose a pivot value from the list.", "Выберите из списка опорное значение.", "სიიდან აირჩიეთ საყრდენი მნიშვნელობა."),
      tr(
        "Partition: one pass moves every smaller item before the pivot and every larger item after it. The pivot is now in its final place.",
        "Разбейте: один проход ставит все меньшие элементы перед опорным, все большие — после. Опорный теперь на своём окончательном месте.",
        "დაყავით: ერთი გავლა ყველა პატარა ელემენტს საყრდენის წინ აყენებს, ყველა დიდს — შემდეგ. საყრდენი ახლა თავის საბოლოო ადგილასაა.",
      ),
      tr("Sort the left part and the right part the same way.", "Отсортируйте левую и правую части тем же способом.", "მარცხენა და მარჯვენა ნაწილები იგივე გზით დაალაგეთ."),
    ],
    facts: [
      { value: "1.39 · n log₂ n", label: tr("comparisons on average", "сравнений в среднем", "შედარება საშუალოდ") },
      { value: "O(n²)", label: tr("worst case, with unlucky pivots", "в худшем случае, с неудачными опорными", "უარეს შემთხვევაში, წარუმატებელი საყრდენებით") },
    ],
    insight: tr(
      "Each partition costs one pass, and a random pivot splits the list reasonably well most of the time, giving about log n levels. It works in place and its inner loop is tiny, which is why it often beats merge sort in practice despite a worse worst case.",
      "Каждое разбиение стоит одного прохода, а случайный опорный элемент обычно делит список достаточно ровно, что даёт около log n уровней. Она работает на месте, а её внутренний цикл крошечный, поэтому на практике часто обгоняет сортировку слиянием, несмотря на худший худший случай.",
      "ყოველი დაყოფა ერთი გავლა ღირს, შემთხვევითი საყრდენი კი სიას ჩვეულებრივ საკმაოდ თანაბრად ყოფს, რაც დაახლოებით log n დონეს იძლევა. ის ადგილზე მუშაობს და მისი შიდა ციკლი პაწაწინაა, ამიტომ პრაქტიკაში ხშირად ჯობნის შერწყმით დალაგებას, მიუხედავად უფრო ცუდი უარესი შემთხვევისა.",
    ),
    source: { label: "Hoare, Algorithm 64: Quicksort (1961)", href: "https://doi.org/10.1145/366622.366644" },
  },
  {
    id: "floyd-warshall",
    year: 1962,
    accent: "#FF8FB1",
    problem: "all-pairs",
    name: tr("Floyd–Warshall", "Флойд–Уоршелл", "ფლოიდ–უორშელი"),
    who: tr("Bernard Roy · Stephen Warshall · Robert Floyd", "Бернар Руа · Стивен Уоршелл · Роберт Флойд", "ბერნარ რუა · სტივენ უორშელი · რობერტ ფლოიდი"),
    when: tr("1959 · 1962", "1959 · 1962", "1959 · 1962"),
    tagline: tr(
      "Shortest paths between every pair of points in three nested loops. The whole published algorithm fit in a few lines.",
      "Кратчайшие пути между всеми парами точек в трёх вложенных циклах. Весь опубликованный алгоритм уместился в несколько строк.",
      "უმოკლესი გზები წერტილების ყველა წყვილს შორის სამ ჩადგმულ ციკლში. მთელი გამოქვეყნებული ალგორითმი რამდენიმე ხაზში ჩაეტია.",
    ),
    history: [
      tr(
        "Bernard Roy described it in French in 1959. In 1962 Stephen Warshall published the version that answers only “is there a path?”, and Robert Floyd, the same Floyd as the tortoise and hare, published the shortest-path version as Algorithm 97 in Communications of the ACM.",
        "Бернар Руа описал его по-французски в 1959 году. В 1962-м Стивен Уоршелл опубликовал версию, которая отвечает только на вопрос «есть ли путь?», а Роберт Флойд — тот же Флойд, что у черепахи и зайца, — версию для кратчайших путей как Algorithm 97 в Communications of the ACM.",
        "ბერნარ რუამ ის ფრანგულად 1959 წელს აღწერა. 1962 წელს სტივენ უორშელმა გამოაქვეყნა ვერსია, რომელიც მხოლოდ კითხვას „არის თუ არა გზა?“ პასუხობს, რობერტ ფლოიდმა კი — იგივე ფლოიდმა, რომელიც კუსა და კურდღელშია, — უმოკლესი გზების ვერსია Algorithm 97-ის სახით Communications of the ACM-ში.",
      ),
      tr(
        "Floyd's text is about a dozen lines of ALGOL. It is still the first choice for small dense graphs, for distance tables between all cities on a map, and for checking reachability in a set of rules.",
        "Текст Флойда — около дюжины строк на ALGOL. Он до сих пор первый выбор для небольших плотных графов, для таблиц расстояний между всеми городами на карте и для проверки достижимости в наборе правил.",
        "ფლოიდის ტექსტი ALGOL-ზე დაახლოებით თორმეტი ხაზია. ის დღემდე პირველი არჩევანია პატარა მკვრივი გრაფებისთვის, რუკაზე ყველა ქალაქს შორის მანძილების ცხრილებისთვის და წესების ნაკრებში მიღწევადობის შესამოწმებლად.",
      ),
    ],
    how: [
      tr("Start with a table d[i][j]: the direct edge weight, 0 on the diagonal, infinity if there is no edge.", "Начните с таблицы d[i][j]: вес прямого ребра, 0 на диагонали, бесконечность, если ребра нет.", "დაიწყეთ ცხრილით d[i][j]: პირდაპირი წიბოს წონა, 0 დიაგონალზე, უსასრულობა, თუ წიბო არ არის."),
      tr(
        "For each vertex k in turn, allow paths to pass through k: d[i][j] = min(d[i][j], d[i][k] + d[k][j]).",
        "По очереди для каждой вершины k разрешите путям проходить через k: d[i][j] = min(d[i][j], d[i][k] + d[k][j]).",
        "რიგრიგობით ყოველი წვერო k-სთვის გზებს k-ზე გავლის უფლება მიეცით: d[i][j] = min(d[i][j], d[i][k] + d[k][j]).",
      ),
      tr(
        "After the last k the table holds every shortest distance. Negative edges are fine; a negative number on the diagonal reveals a negative cycle.",
        "После последнего k в таблице все кратчайшие расстояния. Отрицательные рёбра допустимы; отрицательное число на диагонали выдаёт отрицательный цикл.",
        "ბოლო k-ს შემდეგ ცხრილში ყველა უმოკლესი მანძილია. უარყოფითი წიბოები დასაშვებია; უარყოფითი რიცხვი დიაგონალზე უარყოფით ციკლს ამხელს.",
      ),
    ],
    facts: [
      { value: "O(n³)", label: tr("three nested loops", "три вложенных цикла", "სამი ჩადგმული ციკლი") },
      { value: "n²", label: tr("answers at once", "ответов сразу", "პასუხი ერთდროულად") },
    ],
    insight: tr(
      "This is dynamic programming over the set of allowed middle vertices. After step k, d[i][j] is the shortest path that uses only vertices 0…k in between. Adding k + 1 either helps a path or it does not, and the min checks exactly that.",
      "Это динамическое программирование по множеству разрешённых промежуточных вершин. После шага k d[i][j] — кратчайший путь, использующий в середине только вершины 0…k. Добавление k + 1 либо помогает пути, либо нет, и min проверяет ровно это.",
      "ეს დინამიკური დაპროგრამებაა დაშვებული შუალედური წვეროების სიმრავლეზე. k ნაბიჯის შემდეგ d[i][j] არის უმოკლესი გზა, რომელიც შუაში მხოლოდ 0…k წვეროებს იყენებს. k + 1-ის დამატება ან ეხმარება გზას, ან არა, და min ზუსტად ამას ამოწმებს.",
    ),
    source: { label: "Floyd, Algorithm 97: Shortest path (1962)", href: "https://doi.org/10.1145/367766.368168" },
  },
  {
    id: "topo-sort",
    year: 1962,
    accent: "#7C6CFF",
    problem: "course-order",
    name: tr("Topological sort (Kahn)", "Топологическая сортировка (Кан)", "ტოპოლოგიური დალაგება (კანი)"),
    who: tr("Arthur B. Kahn", "Артур Кан", "არტურ კანი"),
    when: tr("1962", "1962", "1962"),
    tagline: tr(
      "Put tasks in an order that respects every “A before B”, or prove that no such order exists.",
      "Расставить задачи в порядке, который соблюдает каждое «A раньше B», или доказать, что такого порядка нет.",
      "ამოცანების ისეთ რიგში დალაგება, რომელიც ყოველ „A B-ზე ადრე“-ს იცავს, ან იმის დამტკიცება, რომ ასეთი რიგი არ არსებობს.",
    ),
    history: [
      tr(
        "Large engineering projects of the 1950s, like the Polaris missile programme, were planned with PERT charts: thousands of tasks, each waiting for others. In 1962 Arthur Kahn published “Topological sorting of large networks” in Communications of the ACM, a simple way to order such networks by computer.",
        "Крупные инженерные проекты 1950-х, например программу ракет «Поларис», планировали с помощью диаграмм PERT: тысячи задач, каждая из которых ждёт другие. В 1962 году Артур Кан опубликовал в Communications of the ACM статью «Топологическая сортировка больших сетей» — простой способ упорядочивать такие сети на компьютере.",
        "1950-იანების დიდი საინჟინრო პროექტები, მაგალითად „პოლარისის“ რაკეტების პროგრამა, PERT დიაგრამებით იგეგმებოდა: ათასობით ამოცანა, რომელთაგან თითოეული სხვებს ელოდება. 1962 წელს არტურ კანმა Communications of the ACM-ში გამოაქვეყნა სტატია „დიდი ქსელების ტოპოლოგიური დალაგება“ — ასეთი ქსელების კომპიუტერით დალაგების მარტივი გზა.",
      ),
      tr(
        "The same idea now decides the order in which build tools compile files, package managers install libraries, spreadsheets recompute cells and universities list course prerequisites.",
        "Та же идея сегодня решает, в каком порядке системы сборки компилируют файлы, менеджеры пакетов ставят библиотеки, электронные таблицы пересчитывают ячейки, а университеты выстраивают пререквизиты курсов.",
        "იგივე იდეა დღეს წყვეტს, რა რიგით აკომპილირებენ ფაილებს აწყობის სისტემები, აყენებენ ბიბლიოთეკებს პაკეტების მენეჯერები, გადაითვლიან უჯრებს ელცხრილები და აწყობენ უნივერსიტეტები კურსების წინაპირობებს.",
      ),
    ],
    how: [
      tr("Count, for each task, how many tasks must come before it.", "Посчитайте для каждой задачи, сколько задач должно идти до неё.", "დაითვალეთ თითოეული ამოცანისთვის, რამდენი ამოცანა უნდა იყოს მის წინ."),
      tr("Tasks with count 0 are ready. Take one, write it down, and lower the count of everything that waited for it.", "Задачи со счётчиком 0 готовы. Возьмите одну, запишите её и уменьшите счётчик всех, кто её ждал.", "0 მთვლელიანი ამოცანები მზადაა. აიღეთ ერთი, ჩაწერეთ და შეამცირეთ ყველას მთვლელი, ვინც მას ელოდა."),
      tr(
        "Repeat. If tasks remain but none is ready, they wait for each other in a cycle and no valid order exists.",
        "Повторяйте. Если задачи остались, но ни одна не готова, они ждут друг друга по кругу, и правильного порядка не существует.",
        "გაიმეორეთ. თუ ამოცანები დარჩა, მაგრამ არცერთი არ არის მზად, ისინი ერთმანეთს წრეზე ელოდებიან და სწორი რიგი არ არსებობს.",
      ),
    ],
    facts: [
      { value: "O(V + E)", label: tr("each task and rule once", "каждая задача и правило по разу", "ყოველი ამოცანა და წესი თითოჯერ") },
      { value: "DAG", label: tr("an order exists exactly when there is no cycle", "порядок есть ровно тогда, когда нет цикла", "რიგი არსებობს ზუსტად მაშინ, როცა ციკლი არ არის") },
    ],
    insight: tr(
      "A graph without cycles always has a task with nothing before it: walk backwards along “must come before” edges and you cannot go on forever without repeating. Removing that task leaves a smaller graph without cycles, so the process never gets stuck unless a cycle is present.",
      "В графе без циклов всегда есть задача, перед которой ничего нет: если идти назад по рёбрам «должно быть раньше», нельзя идти вечно, не повторяясь. Удаление этой задачи оставляет меньший граф без циклов, поэтому процесс застревает, только если цикл есть.",
      "ციკლების გარეშე გრაფში ყოველთვის არის ამოცანა, რომლის წინაც არაფერია: თუ წიბოებით „უნდა იყოს ადრე“ უკან წავალთ, სამუდამოდ გამეორების გარეშე ვერ ვივლით. ამ ამოცანის წაშლა ციკლების გარეშე უფრო პატარა გრაფს ტოვებს, ამიტომ პროცესი მხოლოდ მაშინ ჩერდება, თუ ციკლი არსებობს.",
    ),
    source: { label: "Kahn, CACM (1962)", href: "https://doi.org/10.1145/368996.369025" },
  },
  {
    id: "heapsort",
    year: 1964,
    accent: "#5EE6C1",
    problem: "heap-sort",
    name: tr("Heapsort", "Пирамидальная сортировка", "პირამიდული დალაგება"),
    who: tr("J. W. J. Williams · Robert Floyd", "Дж. У. Дж. Уильямс · Роберт Флойд", "ჯ. უ. ჯ. უილიამსი · რობერტ ფლოიდი"),
    when: tr("1964", "1964", "1964"),
    tagline: tr(
      "Turn the list into a heap, a tree stored in the list itself, then pull out the largest item n times. n log n, always, with no extra memory.",
      "Превратить список в кучу — дерево, хранящееся в самом списке, — и n раз вынимать наибольший элемент. n log n всегда и без дополнительной памяти.",
      "სიის გროვად ქცევა — ხედ, რომელიც თავად სიაში ინახება, — და n-ჯერ უდიდესი ელემენტის ამოღება. n log n ყოველთვის და დამატებითი მეხსიერების გარეშე.",
    ),
    history: [
      tr(
        "J. W. J. Williams published heapsort in 1964 as Algorithm 232 in Communications of the ACM, and with it the binary heap, a data structure now used in every priority queue, including Python's heapq.",
        "Дж. У. Дж. Уильямс опубликовал пирамидальную сортировку в 1964 году как Algorithm 232 в Communications of the ACM, а вместе с ней — двоичную кучу, структуру данных, которая теперь стоит в каждой очереди с приоритетом, включая heapq в Python.",
        "ჯ. უ. ჯ. უილიამსმა პირამიდული დალაგება 1964 წელს გამოაქვეყნა Algorithm 232-ის სახით Communications of the ACM-ში, მასთან ერთად კი ორობითი გროვა — მონაცემთა სტრუქტურა, რომელიც ახლა ყოველ პრიორიტეტების რიგშია, Python-ის heapq-ის ჩათვლით.",
      ),
      tr(
        "The same year Robert Floyd showed how to build the heap bottom-up in linear time. Heapsort is the safety net of introsort (David Musser, 1997), used by C++ std::sort: when quicksort starts going badly, it switches to heapsort.",
        "В том же году Роберт Флойд показал, как построить кучу снизу вверх за линейное время. Пирамидальная сортировка — страховка в introsort (Дэвид Массер, 1997), которую использует std::sort в C++: когда быстрая сортировка начинает работать плохо, она переключается на пирамидальную.",
        "იმავე წელს რობერტ ფლოიდმა აჩვენა, როგორ აიგოს გროვა ქვემოდან ზემოთ წრფივ დროში. პირამიდული დალაგება introsort-ის (დევიდ მასერი, 1997) დაზღვევაა, რომელსაც C++-ის std::sort იყენებს: როცა სწრაფი დალაგება ცუდად მუშაობას იწყებს, ის პირამიდულზე გადადის.",
      ),
    ],
    how: [
      tr(
        "View the list as a tree: the children of position i are 2i + 1 and 2i + 2. Make every parent at least as large as its children.",
        "Смотрите на список как на дерево: дети позиции i — это 2i + 1 и 2i + 2. Сделайте каждого родителя не меньше его детей.",
        "სიას ხესავით შეხედეთ: i პოზიციის შვილები არის 2i + 1 და 2i + 2. ყოველი მშობელი თავის შვილებზე არანაკლები გახადეთ.",
      ),
      tr("The root is now the maximum. Swap it with the last item and shrink the heap by one.", "Корень теперь максимум. Поменяйте его с последним элементом и уменьшите кучу на один.", "ფესვი ახლა მაქსიმუმია. ბოლო ელემენტთან გაცვალეთ და გროვა ერთით შეამცირეთ."),
      tr(
        "Sift the new root down until the heap rule holds again. Repeat until the heap is empty.",
        "Просейте новый корень вниз, пока правило кучи снова не выполнится. Повторяйте, пока куча не опустеет.",
        "ახალი ფესვი ქვემოთ ჩაცერით, სანამ გროვის წესი ისევ არ შესრულდება. გაიმეორეთ, სანამ გროვა არ დაცარიელდება.",
      ),
    ],
    facts: [
      { value: "O(n log n)", label: tr("guaranteed", "гарантированно", "გარანტირებულად") },
      { value: "O(1)", label: tr("extra memory", "дополнительной памяти", "დამატებითი მეხსიერება") },
    ],
    insight: tr(
      "A heap with n items is only log₂ n levels tall, so one sift-down costs at most log n swaps. Taking the maximum n times gives n log n with no bad inputs and no extra array, the two things quicksort and merge sort each give up.",
      "Куча из n элементов высотой всего log₂ n уровней, поэтому одно просеивание стоит не больше log n обменов. Взять максимум n раз — это n log n без плохих входных данных и без дополнительного массива: именно от этого отказываются быстрая сортировка и сортировка слиянием.",
      "n ელემენტიანი გროვა მხოლოდ log₂ n დონის სიმაღლისაა, ამიტომ ერთი ჩაცერა მაქსიმუმ log n გაცვლა ღირს. მაქსიმუმის n-ჯერ აღება n log n-ია ცუდი შემავალი მონაცემებისა და დამატებითი მასივის გარეშე — ზუსტად ის, რასაც სწრაფი დალაგება და შერწყმით დალაგება თმობენ.",
    ),
    source: { label: "Williams, Algorithm 232: Heapsort (1964)", href: "https://en.wikipedia.org/wiki/Heapsort" },
  },
];

import type { L } from "../learn/types";
import { tr } from "../learn/viz/core";
import { MORE_CLASSICS } from "./contentMore";
import { THIRD_CLASSICS } from "./contentThird";

export type ClassicId =
  | "euclid"
  | "sieve"
  | "heron"
  | "hanoi"
  | "fisher-yates"
  | "bresenham"
  | "floyd"
  | "kmp"
  | "kadane"
  | "majority"
  | "queens"
  | "merge-sort"
  | "binary-search"
  | "huffman"
  | "bellman-ford"
  | "dijkstra"
  | "kruskal"
  | "prim"
  | "bfs"
  | "quicksort"
  | "floyd-warshall"
  | "topo-sort"
  | "heapsort"
  | "fibonacci"
  | "dfs"
  | "insertion-sort"
  | "counting-sort"
  | "bubble-sort"
  | "knapsack"
  | "trie"
  | "union-find"
  | "lcs";

export interface Classic {
  id: ClassicId;
  /** For ordering the shelf; negative is BC. */
  year: number;
  accent: string;
  /** Python problem that practises this algorithm. */
  problem: string;
  name: L;
  who: L;
  when: L;
  tagline: L;
  history: [L, L];
  how: [L, L, L];
  facts: [{ value: string; label: L }, { value: string; label: L }];
  insight: L;
  source: { label: string; href: string };
}

const FIRST: Classic[] = [
  {
    id: "euclid",
    year: -300,
    accent: "#7C6CFF",
    problem: "simplify-fraction",
    name: tr("Euclid's algorithm", "Алгоритм Евклида", "ევკლიდეს ალგორითმი"),
    who: tr("Euclid of Alexandria", "Евклид Александрийский", "ევკლიდე ალექსანდრიელი"),
    when: tr("c. 300 BC", "ок. 300 г. до н. э.", "დაახ. ძვ. წ. 300"),
    tagline: tr(
      "The oldest algorithm still in daily use: the greatest common divisor in a few lines.",
      "Самый старый алгоритм, которым пользуются до сих пор: наибольший общий делитель в несколько строк.",
      "უძველესი ალგორითმი, რომელსაც დღემდე იყენებენ: უდიდესი საერთო გამყოფი რამდენიმე ხაზში.",
    ),
    history: [
      tr(
        "Euclid wrote it down in Book VII of the **Elements**, around 300 BC, as a way to find the largest length that measures two lengths exactly. He took the smaller from the larger again and again. Donald Knuth later called it the oldest nontrivial algorithm that has survived to the present day.",
        "Евклид записал его в VII книге **«Начал»** около 300 г. до н. э. как способ найти наибольшую длину, которой можно ровно отмерить два отрезка: снова и снова вычитать меньший из большего. Дональд Кнут позже назвал его старейшим нетривиальным алгоритмом, дожившим до наших дней.",
        "ევკლიდემ ის **„საწყისების“** VII წიგნში ჩაწერა დაახლოებით ძვ. წ. 300 წელს, როგორც გზა უდიდესი სიგრძის საპოვნელად, რომლითაც ორი მონაკვეთი ზუსტად იზომება: ისევ და ისევ პატარის გამოკლება დიდისგან. დონალდ კნუტმა მას უძველესი არატრივიალური ალგორითმი უწოდა, რომელმაც ჩვენამდე მოაღწია.",
      ),
      tr(
        "In 1844 Gabriel Lamé proved that it never needs more than five times as many steps as the smaller number has digits. The worst case is two neighbouring Fibonacci numbers. His proof is often called the start of computational complexity theory. Today the same loop, extended, computes the keys of every RSA key pair.",
        "В 1844 году Габриэль Ламе доказал, что шагов никогда не нужно больше, чем пять раз по числу цифр меньшего числа. Худший случай — два соседних числа Фибоначчи. Это доказательство часто называют началом теории сложности вычислений. Сегодня тот же цикл, в расширенном виде, вычисляет ключи каждой пары ключей RSA.",
        "1844 წელს გაბრიელ ლამემ დაამტკიცა, რომ ნაბიჯების რაოდენობა არასოდეს აღემატება პატარა რიცხვის ციფრების რაოდენობის ხუთმაგს. უარესი შემთხვევაა ფიბონაჩის ორი მეზობელი რიცხვი. ამ დამტკიცებას ხშირად გამოთვლითი სირთულის თეორიის დასაწყისს უწოდებენ. დღეს იგივე ციკლი, გაფართოებული სახით, RSA-ის ყოველი გასაღებების წყვილის გასაღებებს ითვლის.",
      ),
    ],
    how: [
      tr(
        "Any number that divides both a and b also divides a − b, and so also the remainder a mod b.",
        "Любое число, которое делит и a, и b, делит и a − b, а значит, и остаток a mod b.",
        "ნებისმიერი რიცხვი, რომელიც a-საც და b-საც ყოფს, ყოფს a − b-საც, ანუ ნაშთს a mod b-საც.",
      ),
      tr(
        "So gcd(a, b) = gcd(b, a mod b): replace the pair by a smaller pair with the same answer.",
        "Поэтому НОД(a, b) = НОД(b, a mod b): заменяем пару на меньшую с тем же ответом.",
        "ამიტომ გსს(a, b) = გსს(b, a mod b): წყვილს ვცვლით უფრო პატარით, რომელსაც იგივე პასუხი აქვს.",
      ),
      tr(
        "When the remainder reaches 0, the other number is the answer. Geometrically: cut the largest squares off a rectangle until the squares fit exactly.",
        "Когда остаток становится 0, ответ — второе число. Геометрически: отрезаем от прямоугольника самые большие квадраты, пока квадраты не лягут ровно.",
        "როცა ნაშთი 0 ხდება, პასუხი მეორე რიცხვია. გეომეტრიულად: მართკუთხედს უდიდეს კვადრატებს ვაჭრით, სანამ კვადრატები ზუსტად არ ჩაეტევა.",
      ),
    ],
    facts: [
      { value: "O(log n)", label: tr("steps, by Lamé's theorem", "шагов, по теореме Ламе", "ნაბიჯი, ლამეს თეორემით") },
      { value: "2300", label: tr("years in use", "лет в использовании", "წელი გამოყენებაში") },
    ],
    insight: tr(
      "The trick is an invariant: the pair changes at every step, but its set of common divisors never does. When the pair becomes (g, 0) the answer is obvious, and the invariant says it was the answer all along.",
      "Секрет — инвариант: пара меняется на каждом шаге, а множество её общих делителей — никогда. Когда пара становится (g, 0), ответ очевиден, а инвариант говорит, что он был ответом с самого начала.",
      "საიდუმლო ინვარიანტშია: წყვილი ყოველ ნაბიჯზე იცვლება, მისი საერთო გამყოფების სიმრავლე კი — არასოდეს. როცა წყვილი (g, 0) ხდება, პასუხი აშკარაა, ინვარიანტი კი ამბობს, რომ ის თავიდანვე პასუხი იყო.",
    ),
    source: { label: "Euclidean algorithm", href: "https://en.wikipedia.org/wiki/Euclidean_algorithm" },
  },
  {
    id: "sieve",
    year: -240,
    accent: "#5EE6C1",
    problem: "primes-up-to",
    name: tr("Sieve of Eratosthenes", "Решето Эратосфена", "ერატოსთენეს საცერი"),
    who: tr("Eratosthenes of Cyrene", "Эратосфен Киренский", "ერატოსთენე კირენელი"),
    when: tr("c. 240 BC", "ок. 240 г. до н. э.", "დაახ. ძვ. წ. 240"),
    tagline: tr(
      "Find every prime up to n without dividing anything: just cross out multiples.",
      "Все простые числа до n без единого деления: просто вычёркиваем кратные.",
      "ყველა მარტივი რიცხვი n-მდე ერთი გაყოფის გარეშე: უბრალოდ ჯერადებს ვშლით.",
    ),
    history: [
      tr(
        "Eratosthenes ran the Library of Alexandria. He is also the man who measured the circumference of the Earth from the length of shadows in two cities. The sieve reached us through Nicomachus of Gerasa, who described it around 100 AD in his **Introduction to Arithmetic**.",
        "Эратосфен руководил Александрийской библиотекой. Это тот самый человек, который измерил окружность Земли по длине теней в двух городах. Решето дошло до нас через Никомаха Герасского, который описал его около 100 г. н. э. во **«Введении в арифметику»**.",
        "ერატოსთენე ალექსანდრიის ბიბლიოთეკას ხელმძღვანელობდა. ეს ის ადამიანია, ვინც დედამიწის გარშემოწერილობა ორ ქალაქში ჩრდილების სიგრძით გაზომა. საცერმა ჩვენამდე ნიკომაქე გერასელის მეშვეობით მოაღწია, რომელმაც ის დაახ. ახ. წ. 100 წელს **„არითმეტიკის შესავალში“** აღწერა.",
      ),
      tr(
        "Two thousand years later it is still the fastest simple way to list small primes. Variants of it are used to build the prime tables in cryptography libraries and in record searches for twin primes.",
        "Две тысячи лет спустя это всё ещё самый быстрый простой способ перечислить небольшие простые числа. Его варианты строят таблицы простых в криптографических библиотеках и в рекордных поисках простых-близнецов.",
        "ორი ათასი წლის შემდეგაც ის ისევ პატარა მარტივი რიცხვების ჩამოთვლის უსწრაფესი მარტივი გზაა. მისი ვარიანტები მარტივი რიცხვების ცხრილებს აგებენ კრიპტოგრაფიულ ბიბლიოთეკებში და ტყუპი მარტივების რეკორდულ ძიებებში.",
      ),
    ],
    how: [
      tr("Write down 2, 3, …, n. The smallest number not crossed out is prime.", "Выпишите 2, 3, …, n. Наименьшее невычеркнутое число — простое.", "ჩაწერეთ 2, 3, …, n. უმცირესი გადაუშლელი რიცხვი მარტივია."),
      tr(
        "Cross out all its multiples, starting from its square: smaller multiples already have a smaller prime factor.",
        "Вычеркните все его кратные, начиная с квадрата: меньшие кратные уже имеют меньший простой делитель.",
        "გადაშალეთ მისი ყველა ჯერადი მისი კვადრატიდან დაწყებული: უფრო პატარა ჯერადებს უკვე აქვთ უფრო პატარა მარტივი გამყოფი.",
      ),
      tr(
        "Stop when p² > n. Everything left is prime, because a composite number always has a factor at most its square root.",
        "Остановитесь, когда p² > n. Всё оставшееся — простое: у составного числа всегда есть делитель не больше его квадратного корня.",
        "გაჩერდით, როცა p² > n. დარჩენილი ყველა მარტივია: შედგენილ რიცხვს ყოველთვის აქვს გამყოფი, რომელიც მის კვადრატულ ფესვს არ აღემატება.",
      ),
    ],
    facts: [
      { value: "O(n log log n)", label: tr("time: almost linear", "время: почти линейное", "დრო: თითქმის წრფივი") },
      { value: "25", label: tr("primes up to 100", "простых до 100", "მარტივი 100-მდე") },
    ],
    insight: tr(
      "Each composite m is crossed out once for every prime factor p ≤ √m. Summing n/p over primes gives n · log log n, a function that grows so slowly that it is below 4 for any n you could ever store.",
      "Каждое составное m вычёркивается по разу для каждого простого делителя p ≤ √m. Сумма n/p по простым даёт n · log log n — функцию, которая растёт так медленно, что меньше 4 для любого n, которое вообще можно хранить.",
      "ყოველი შედგენილი m თითოჯერ იშლება ყოველი მარტივი გამყოფისთვის p ≤ √m. n/p-ის ჯამი მარტივებზე იძლევა n · log log n-ს — ფუნქციას, რომელიც ისე ნელა იზრდება, რომ 4-ზე ნაკლებია ნებისმიერი n-ისთვის, რომლის შენახვაც კი შეიძლება.",
    ),
    source: { label: "Sieve of Eratosthenes", href: "https://en.wikipedia.org/wiki/Sieve_of_Eratosthenes" },
  },
  {
    id: "heron",
    year: 60,
    accent: "#FFB23F",
    problem: "integer-sqrt",
    name: tr("Heron's method (Newton's method)", "Метод Герона (метод Ньютона)", "ჰერონის მეთოდი (ნიუტონის მეთოდი)"),
    who: tr("Heron of Alexandria · Isaac Newton", "Герон Александрийский · Исаак Ньютон", "ჰერონ ალექსანდრიელი · ისააკ ნიუტონი"),
    when: tr("c. 60 AD · 1669", "ок. 60 г. н. э. · 1669", "დაახ. ახ. წ. 60 · 1669"),
    tagline: tr(
      "A square root by averaging a guess with its partner. The number of correct digits doubles at every step.",
      "Квадратный корень через среднее догадки и её пары. Число верных цифр удваивается на каждом шаге.",
      "კვადრატული ფესვი ვარაუდისა და მისი წყვილის საშუალოთი. სწორი ციფრების რაოდენობა ყოველ ნაბიჯზე ორმაგდება.",
    ),
    history: [
      tr(
        "Heron described it in his **Metrica** in the first century. The idea is older: the Babylonian clay tablet YBC 7289, about 3700 years old, gives √2 as 1.41421296, correct to six decimal places.",
        "Герон описал его в **«Метрике»** в I веке. Идея старше: вавилонская глиняная табличка YBC 7289 возрастом около 3700 лет даёт √2 ≈ 1,41421296 — верно до шести знаков после запятой.",
        "ჰერონმა ის თავის **„მეტრიკაში“** I საუკუნეში აღწერა. იდეა უფრო ძველია: ბაბილონური თიხის ფირფიტა YBC 7289, დაახლოებით 3700 წლის, √2-ს იძლევა როგორც 1,41421296 — სწორია მძიმის შემდეგ ექვს ნიშნამდე.",
      ),
      tr(
        "In 1669 Isaac Newton turned it into a general method for solving equations, and Joseph Raphson simplified it in 1690. The square-root rule is Newton's method applied to x² − s = 0. Processors and math libraries still compute square roots and divisions this way.",
        "В 1669 году Исаак Ньютон превратил его в общий метод решения уравнений, а Джозеф Рафсон упростил в 1690-м. Правило для корня — это метод Ньютона для уравнения x² − s = 0. Процессоры и математические библиотеки до сих пор так считают корни и деление.",
        "1669 წელს ისააკ ნიუტონმა ის განტოლებების ამოხსნის ზოგად მეთოდად აქცია, ჯოზეფ რაფსონმა კი 1690 წელს გაამარტივა. ფესვის წესი ნიუტონის მეთოდია განტოლებისთვის x² − s = 0. პროცესორები და მათემატიკური ბიბლიოთეკები დღემდე ასე ითვლიან ფესვებს და გაყოფას.",
      ),
    ],
    how: [
      tr("Take any positive guess x.", "Возьмите любую положительную догадку x.", "აიღეთ ნებისმიერი დადებითი ვარაუდი x."),
      tr(
        "If x is too big, s/x is too small, and the other way round. Their average (x + s/x) / 2 is better than either.",
        "Если x слишком велико, то s/x слишком мало, и наоборот. Их среднее (x + s/x) / 2 лучше обоих.",
        "თუ x ძალიან დიდია, s/x ძალიან პატარაა, და პირიქით. მათი საშუალო (x + s/x) / 2 ორივეზე უკეთესია.",
      ),
      tr(
        "Repeat. On the graph this is the tangent to y = x² − s at x, followed down to where it crosses the axis.",
        "Повторяйте. На графике это касательная к y = x² − s в точке x, продолженная до пересечения с осью.",
        "გაიმეორეთ. გრაფიკზე ეს არის y = x² − s-ის მხები x წერტილში, გაგრძელებული ღერძთან გადაკვეთამდე.",
      ),
    ],
    facts: [
      { value: "×2", label: tr("correct digits per step", "верных цифр за шаг", "სწორი ციფრი ნაბიჯზე") },
      { value: "1.41421296", label: tr("√2 on a Babylonian tablet", "√2 на вавилонской табличке", "√2 ბაბილონურ ფირფიტაზე") },
    ],
    insight: tr(
      "If the error is e, the next error is about e² / 2x. An error of 0.01 becomes 0.0001, then 0.00000001: the method converges quadratically, which is why five or six steps give full double precision.",
      "Если ошибка равна e, следующая будет около e² / 2x. Ошибка 0,01 становится 0,0001, затем 0,00000001: сходимость квадратичная, поэтому пяти-шести шагов хватает на полную двойную точность.",
      "თუ ცდომილება e-ა, შემდეგი დაახლოებით e² / 2x იქნება. ცდომილება 0,01 ხდება 0,0001, შემდეგ 0,00000001: კრებადობა კვადრატულია, ამიტომ ხუთი-ექვსი ნაბიჯი სრული ორმაგი სიზუსტისთვის საკმარისია.",
    ),
    source: { label: "Methods of computing square roots", href: "https://en.wikipedia.org/wiki/Methods_of_computing_square_roots" },
  },
  {
    id: "hanoi",
    year: 1883,
    accent: "#FF8FB1",
    problem: "hanoi-moves",
    name: tr("Tower of Hanoi", "Ханойская башня", "ჰანოის კოშკი"),
    who: tr("Édouard Lucas", "Эдуард Люка", "ედუარ ლუკა"),
    when: tr("1883", "1883", "1883"),
    tagline: tr(
      "A toy puzzle that became the textbook example of recursion: n disks need exactly 2ⁿ − 1 moves.",
      "Головоломка-игрушка, ставшая хрестоматийным примером рекурсии: n дискам нужно ровно 2ⁿ − 1 ходов.",
      "სათამაშო თავსატეხი, რომელიც რეკურსიის სახელმძღვანელო მაგალითად იქცა: n დისკოს ზუსტად 2ⁿ − 1 სვლა სჭირდება.",
    ),
    history: [
      tr(
        "The French mathematician Édouard Lucas sold the puzzle in 1883 under the name **N. Claus de Siam**, an anagram of Lucas d'Amiens. Lucas also studied the Fibonacci numbers and invented a test for Mersenne primes still used today.",
        "Французский математик Эдуард Люка выпустил головоломку в 1883 году под именем **N. Claus de Siam** — это анаграмма Lucas d'Amiens. Люка также изучал числа Фибоначчи и придумал тест простоты чисел Мерсенна, которым пользуются до сих пор.",
        "ფრანგმა მათემატიკოსმა ედუარ ლუკამ თავსატეხი 1883 წელს გამოუშვა სახელით **N. Claus de Siam** — ეს Lucas d'Amiens-ის ანაგრამაა. ლუკა ფიბონაჩის რიცხვებსაც სწავლობდა და მერსენის რიცხვების სიმარტივის ტესტი გამოიგონა, რომელსაც დღემდე იყენებენ.",
      ),
      tr(
        "A legend came with it: in a temple, monks move 64 golden disks, and when they finish, the world ends. At one move per second, 2⁶⁴ − 1 moves take about 585 billion years, roughly 40 times the age of the universe.",
        "К ней прилагалась легенда: в храме монахи перекладывают 64 золотых диска, и когда закончат, наступит конец света. При одном ходе в секунду 2⁶⁴ − 1 ходов займут около 585 миллиардов лет — примерно в 40 раз больше возраста Вселенной.",
        "მას ლეგენდა ახლდა: ტაძარში ბერები 64 ოქროს დისკოს გადააქვთ და როცა დაამთავრებენ, ქვეყნიერება დასრულდება. წამში ერთი სვლით 2⁶⁴ − 1 სვლას დაახლოებით 585 მილიარდი წელი დასჭირდება — სამყაროს ასაკზე დაახლოებით 40-ჯერ მეტი.",
      ),
    ],
    how: [
      tr("To move n disks from A to C, first move the top n − 1 out of the way, to B.", "Чтобы перенести n дисков с A на C, сначала уберите верхние n − 1 на B.", "n დისკოს A-დან C-ზე გადასატანად ჯერ ზედა n − 1 B-ზე გადადეთ."),
      tr("Move the largest disk from A to C. Nothing can block it now.", "Перенесите самый большой диск с A на C — теперь ему ничто не мешает.", "ყველაზე დიდი დისკო A-დან C-ზე გადაიტანეთ — ახლა მას არაფერი უშლის ხელს."),
      tr(
        "Move the n − 1 disks from B onto it, by the same method. The method calls itself on a smaller tower: that is recursion.",
        "Перенесите n − 1 дисков с B на него тем же методом. Метод вызывает сам себя для меньшей башни — это и есть рекурсия.",
        "იგივე მეთოდით გადაიტანეთ n − 1 დისკო B-დან მასზე. მეთოდი თავის თავს უფრო პატარა კოშკისთვის იძახებს — ეს არის რეკურსია.",
      ),
    ],
    facts: [
      { value: "2ⁿ − 1", label: tr("moves, and no fewer is possible", "ходов, и меньше нельзя", "სვლა და ნაკლები შეუძლებელია") },
      { value: "585 · 10⁹", label: tr("years for 64 disks", "лет для 64 дисков", "წელი 64 დისკოსთვის") },
    ],
    insight: tr(
      "The largest disk must move at least once, and before that every other disk must sit on the third peg. So T(n) ≥ 2·T(n − 1) + 1, and the recursion meets this bound exactly: T(n) = 2ⁿ − 1.",
      "Самый большой диск должен сдвинуться хотя бы раз, а перед этим все остальные должны стоять на третьем стержне. Поэтому T(n) ≥ 2·T(n − 1) + 1, и рекурсия достигает этой границы точно: T(n) = 2ⁿ − 1.",
      "ყველაზე დიდი დისკო ერთხელ მაინც უნდა გადაადგილდეს, მანამდე კი ყველა დანარჩენი მესამე ღეროზე უნდა იდგეს. ამიტომ T(n) ≥ 2·T(n − 1) + 1, რეკურსია კი ამ საზღვარს ზუსტად აღწევს: T(n) = 2ⁿ − 1.",
    ),
    source: { label: "Tower of Hanoi", href: "https://en.wikipedia.org/wiki/Tower_of_Hanoi" },
  },
  {
    id: "fisher-yates",
    year: 1938,
    accent: "#4F9DFF",
    problem: "shuffle-with",
    name: tr("Fisher–Yates shuffle", "Перемешивание Фишера–Йетса", "ფიშერ–იეიტსის არევა"),
    who: tr("Ronald Fisher & Frank Yates · Richard Durstenfeld", "Рональд Фишер и Фрэнк Йетс · Ричард Дурстенфельд", "რონალდ ფიშერი და ფრენკ იეიტსი · რიჩარდ დურსტენფელდი"),
    when: tr("1938 · 1964", "1938 · 1964", "1938 · 1964"),
    tagline: tr(
      "The only correct way to shuffle a list in n − 1 swaps, and the bug almost everyone writes first.",
      "Единственный правильный способ перемешать список за n − 1 обменов — и ошибка, которую почти все пишут первой.",
      "სიის n − 1 გაცვლით არევის ერთადერთი სწორი გზა — და შეცდომა, რომელსაც თითქმის ყველა პირველად წერს.",
    ),
    history: [
      tr(
        "The statisticians Ronald Fisher and Frank Yates published it in 1938 in their book of **Statistical Tables**, as a pencil-and-paper method for randomising experiments: pick a random number, cross it out, repeat.",
        "Статистики Рональд Фишер и Фрэнк Йетс опубликовали его в 1938 году в книге **«Статистические таблицы»** как способ на бумаге случайно расставлять варианты экспериментов: выбери случайное число, вычеркни, повтори.",
        "სტატისტიკოსებმა რონალდ ფიშერმა და ფრენკ იეიტსმა ის 1938 წელს გამოაქვეყნეს წიგნში **„სტატისტიკური ცხრილები“**, როგორც ექსპერიმენტების ფურცელზე შემთხვევითი განლაგების მეთოდი: აირჩიე შემთხვევითი რიცხვი, გადაშალე, გაიმეორე.",
      ),
      tr(
        "In 1964 Richard Durstenfeld rewrote it for computers as Algorithm 235, swapping in place, and Donald Knuth made it famous. Writing j from the whole range instead of 0…i gives nⁿ equally likely runs, which cannot split evenly over n! orders: the shuffle is then biased.",
        "В 1964 году Ричард Дурстенфельд переписал его для компьютеров как Algorithm 235 — с обменами на месте, а Дональд Кнут сделал его знаменитым. Если брать j из всего диапазона, а не из 0…i, получится nⁿ равновероятных прогонов, которые нельзя поровну разделить на n! порядков: перемешивание становится смещённым.",
        "1964 წელს რიჩარდ დურსტენფელდმა ის კომპიუტერისთვის გადაწერა როგორც Algorithm 235 — ადგილზე გაცვლებით, დონალდ კნუტმა კი ცნობილი გახადა. თუ j-ს მთელი დიაპაზონიდან ავიღებთ და არა 0…i-დან, მივიღებთ nⁿ თანაბრად სავარაუდო გაშვებას, რომელიც n! წყობაზე თანაბრად ვერ გაიყოფა: არევა მიკერძოებული ხდება.",
      ),
    ],
    how: [
      tr("Walk i from the last position down to 1.", "Идите i от последней позиции вниз до 1.", "i გაიარეთ ბოლო პოზიციიდან 1-მდე."),
      tr("Pick j uniformly at random from 0…i, including i itself.", "Выберите j равновероятно из 0…i, включая само i.", "აირჩიეთ j თანაბარი ალბათობით 0…i-დან, თავად i-ის ჩათვლით."),
      tr(
        "Swap a[i] and a[j]. Position i is now final, and the unshuffled part shrinks by one.",
        "Поменяйте a[i] и a[j]. Позиция i теперь окончательна, а неперемешанная часть уменьшилась на одну.",
        "გაცვალეთ a[i] და a[j]. პოზიცია i ახლა საბოლოოა, აურეველი ნაწილი კი ერთით შემცირდა.",
      ),
    ],
    facts: [
      { value: "O(n)", label: tr("time, in place", "время, на месте", "დრო, ადგილზე") },
      { value: "1/n!", label: tr("chance of each order", "шанс каждого порядка", "თითოეული წყობის შანსი") },
    ],
    insight: tr(
      "The run makes n · (n − 1) · … · 2 equally likely choices, exactly n!, and each run gives a different order. So every order appears with the same probability. Any shortcut that changes the number of choices breaks this.",
      "Прогон делает n · (n − 1) · … · 2 равновероятных выборов — ровно n!, и каждый прогон даёт свой порядок. Поэтому все порядки равновероятны. Любое «упрощение», меняющее число выборов, это ломает.",
      "გაშვება აკეთებს n · (n − 1) · … · 2 თანაბრად სავარაუდო არჩევანს — ზუსტად n!-ს და ყოველი გაშვება სხვა წყობას იძლევა. ამიტომ ყველა წყობა თანაბრად სავარაუდოა. ნებისმიერი „გამარტივება“, რომელიც არჩევანების რაოდენობას ცვლის, ამას არღვევს.",
    ),
    source: { label: "Fisher–Yates shuffle", href: "https://en.wikipedia.org/wiki/Fisher%E2%80%93Yates_shuffle" },
  },
  {
    id: "bresenham",
    year: 1962,
    accent: "#C3A6FF",
    problem: "line-points",
    name: tr("Bresenham's line algorithm", "Алгоритм Брезенхэма", "ბრეზენჰემის ალგორითმი"),
    who: tr("Jack Elton Bresenham, IBM", "Джек Элтон Брезенхэм, IBM", "ჯეკ ელტონ ბრეზენჰემი, IBM"),
    when: tr("1962", "1962", "1962"),
    tagline: tr(
      "How a screen draws a straight line with nothing but integer additions.",
      "Как экран рисует прямую, используя только сложение целых чисел.",
      "როგორ ხატავს ეკრანი წრფეს მხოლოდ მთელი რიცხვების შეკრებით.",
    ),
    history: [
      tr(
        "In 1962 Jack Bresenham worked at IBM and needed to drive a Calcomp pen plotter attached to an IBM 1401. Floating point was slow or missing, so he found a way to choose each step with integers only. He published it in the IBM Systems Journal in 1965.",
        "В 1962 году Джек Брезенхэм работал в IBM, и ему нужно было управлять перьевым плоттером Calcomp, подключённым к IBM 1401. Плавающая точка была медленной или отсутствовала, и он нашёл способ выбирать каждый шаг только целыми числами. Статья вышла в IBM Systems Journal в 1965 году.",
        "1962 წელს ჯეკ ბრეზენჰემი IBM-ში მუშაობდა და IBM 1401-თან მიერთებული Calcomp-ის კალმიანი პლოტერის მართვა სჭირდებოდა. მცურავი წერტილი ნელი იყო ან საერთოდ არ არსებობდა, და მან ყოველი ნაბიჯის მხოლოდ მთელი რიცხვებით არჩევის გზა იპოვა. სტატია IBM Systems Journal-ში 1965 წელს გამოვიდა.",
      ),
      tr(
        "The same idea later drew circles, filled triangles and rasterised fonts. Variants are still built into graphics hardware, and you can find it in almost every game engine and drawing library.",
        "Та же идея потом рисовала окружности, заливала треугольники и растеризовала шрифты. Её варианты до сих пор встроены в графическое железо, и её можно найти почти в каждом игровом движке и графической библиотеке.",
        "იგივე იდეა შემდეგ წრეებს ხატავდა, სამკუთხედებს ავსებდა და შრიფტებს რასტრავდა. მისი ვარიანტები დღემდე ჩაშენებულია გრაფიკულ აპარატურაში და თითქმის ყველა სათამაშო ძრავასა და სახატავ ბიბლიოთეკაში გვხვდება.",
      ),
    ],
    how: [
      tr("Start at one end. At every step move one pixel along x, along y, or both.", "Начните с одного конца. На каждом шаге сдвигайтесь на пиксель по x, по y или по обоим.", "დაიწყეთ ერთი ბოლოდან. ყოველ ნაბიჯზე გადაინაცვლეთ ერთი პიქსელით x-ზე, y-ზე ან ორივეზე."),
      tr(
        "Keep an error term err that measures, in whole numbers, how far the pixel is from the true line.",
        "Храните ошибку err, которая целыми числами измеряет, насколько пиксель далёк от настоящей прямой.",
        "შეინახეთ ცდომილება err, რომელიც მთელი რიცხვებით ზომავს, რამდენად შორსაა პიქსელი ნამდვილი წრფისგან.",
      ),
      tr(
        "Compare 2·err with dx and dy to decide the step, then update err by adding dx or dy. No division, no rounding.",
        "Сравните 2·err с dx и dy, чтобы выбрать шаг, затем обновите err, прибавив dx или dy. Ни деления, ни округления.",
        "შეადარეთ 2·err dx-სა და dy-ს, რომ ნაბიჯი აირჩიოთ, შემდეგ განაახლეთ err dx-ის ან dy-ის მიმატებით. არც გაყოფა, არც დამრგვალება.",
      ),
    ],
    facts: [
      { value: "+ −", label: tr("only additions and subtractions", "только сложение и вычитание", "მხოლოდ შეკრება და გამოკლება") },
      { value: "max(dx, |dy|) + 1", label: tr("pixels drawn", "пикселей нарисовано", "დახატული პიქსელი") },
    ],
    insight: tr(
      "The true line is the set of points where dy·x − dx·y is constant. err is that expression scaled by 2 and kept as an integer, so checking its sign tells which neighbouring pixel lies closer to the line.",
      "Настоящая прямая — это множество точек, где dy·x − dx·y постоянно. err — это то же выражение, умноженное на 2 и хранимое как целое, поэтому его знак говорит, какой соседний пиксель ближе к прямой.",
      "ნამდვილი წრფე იმ წერტილების სიმრავლეა, სადაც dy·x − dx·y მუდმივია. err იგივე გამოსახულებაა, 2-ზე გამრავლებული და მთელ რიცხვად შენახული, ამიტომ მისი ნიშანი გვეუბნება, რომელი მეზობელი პიქსელია წრფესთან უფრო ახლოს.",
    ),
    source: { label: "Bresenham, IBM Systems Journal (1965)", href: "https://doi.org/10.1147/sj.41.0025" },
  },
  {
    id: "floyd",
    year: 1967,
    accent: "#5EE6C1",
    problem: "cycle-start",
    name: tr("Floyd's tortoise and hare", "Черепаха и заяц Флойда", "ფლოიდის კუ და კურდღელი"),
    who: tr("Robert W. Floyd", "Роберт Флойд", "რობერტ ფლოიდი"),
    when: tr("1960s", "1960-е", "1960-იანები"),
    tagline: tr(
      "Find a loop in a chain of pointers using two pointers and no extra memory.",
      "Найти петлю в цепочке указателей с помощью двух указателей и без дополнительной памяти.",
      "მაჩვენებლების ჯაჭვში მარყუჟის პოვნა ორი მაჩვენებლით და დამატებითი მეხსიერების გარეშე.",
    ),
    history: [
      tr(
        "Donald Knuth credits the method to Robert W. Floyd in **The Art of Computer Programming** (1969), where it appears as an exercise. Floyd, a self-taught programmer who started as a computer operator, later won the 1978 Turing Award for his work on proving programs correct.",
        "Дональд Кнут приписывает метод Роберту Флойду в **«Искусстве программирования»** (1969), где он дан как упражнение. Флойд, программист-самоучка, начинавший оператором ЭВМ, позже получил премию Тьюринга 1978 года за работы по доказательству корректности программ.",
        "დონალდ კნუტი მეთოდს რობერტ ფლოიდს მიაწერს **„დაპროგრამების ხელოვნებაში“** (1969), სადაც ის სავარჯიშოდაა მოცემული. ფლოიდმა, თვითნასწავლმა პროგრამისტმა, რომელიც კომპიუტერის ოპერატორად იწყებდა, მოგვიანებით 1978 წლის ტიურინგის პრემია მიიღო პროგრამების სისწორის დამტკიცებაზე მუშაობისთვის.",
      ),
      tr(
        "The idea powers Pollard's rho method for factoring integers (1975), checks random number generators for short periods, and finds a duplicate in an array without changing it.",
        "Эта идея движет ρ-методом Полларда для разложения чисел на множители (1975), проверяет генераторы случайных чисел на короткий период и находит повтор в массиве, не меняя его.",
        "ეს იდეა ამოძრავებს პოლარდის ρ-მეთოდს რიცხვების მამრავლებად დასაშლელად (1975), ამოწმებს შემთხვევითი რიცხვების გენერატორებს მოკლე პერიოდზე და პოულობს გამეორებას მასივში მისი შეცვლის გარეშე.",
      ),
    ],
    how: [
      tr("The tortoise moves one step at a time, the hare two.", "Черепаха идёт по одному шагу, заяц — по два.", "კუ თითო ნაბიჯით მიდის, კურდღელი — ორ-ორით."),
      tr(
        "If there is a loop, both end up inside it, and the hare gains one node per step, so they must meet.",
        "Если петля есть, оба окажутся в ней, а заяц догоняет на один узел за шаг, поэтому они обязательно встретятся.",
        "თუ მარყუჟი არსებობს, ორივე მასში აღმოჩნდება, კურდღელი კი ყოველ ნაბიჯზე ერთი კვანძით უახლოვდება, ამიტომ ისინი აუცილებლად შეხვდებიან.",
      ),
      tr(
        "Put the tortoise back at the start and move both one step at a time. They meet again exactly at the entrance to the loop.",
        "Верните черепаху в начало и ведите обоих по одному шагу. Они снова встретятся ровно у входа в петлю.",
        "კუ დასაწყისში დააბრუნეთ და ორივე თითო ნაბიჯით ატარეთ. ისინი ისევ შეხვდებიან ზუსტად მარყუჟის შესასვლელთან.",
      ),
    ],
    facts: [
      { value: "O(1)", label: tr("extra memory", "дополнительной памяти", "დამატებითი მეხსიერება") },
      { value: "O(μ + λ)", label: tr("steps: tail plus loop", "шагов: хвост плюс петля", "ნაბიჯი: კუდი პლუს მარყუჟი") },
    ],
    insight: tr(
      "At the meeting point the hare has walked twice as far as the tortoise, so the tortoise's distance is a multiple of the loop length λ. That is why a walker from the start and a walker from the meeting point, at equal speed, reach the loop entrance at the same moment.",
      "В точке встречи заяц прошёл вдвое больше черепахи, поэтому путь черепахи кратен длине петли λ. Вот почему идущий из начала и идущий из точки встречи с одной скоростью приходят ко входу в петлю одновременно.",
      "შეხვედრის წერტილში კურდღელს კუზე ორჯერ მეტი აქვს გავლილი, ამიტომ კუს გზა მარყუჟის სიგრძის λ-ს ჯერადია. ამიტომაც დასაწყისიდან და შეხვედრის წერტილიდან ერთნაირი სიჩქარით მავალნი მარყუჟის შესასვლელთან ერთდროულად მიდიან.",
    ),
    source: { label: "Cycle detection", href: "https://en.wikipedia.org/wiki/Cycle_detection#Floyd's_tortoise_and_hare" },
  },
  {
    id: "kmp",
    year: 1970,
    accent: "#7C6CFF",
    problem: "find-all",
    name: tr("Knuth–Morris–Pratt", "Кнут–Моррис–Пратт", "კნუტ–მორის–პრატი"),
    who: tr("Donald Knuth, James Morris, Vaughan Pratt", "Дональд Кнут, Джеймс Моррис, Воган Пратт", "დონალდ კნუტი, ჯეიმზ მორისი, ვოგან პრატი"),
    when: tr("1970 · 1977", "1970 · 1977", "1970 · 1977"),
    tagline: tr(
      "Search for a word in a text without ever stepping back in the text.",
      "Поиск слова в тексте, ни разу не возвращаясь назад по тексту.",
      "სიტყვის ძებნა ტექსტში ისე, რომ ტექსტში უკან არასოდეს დავბრუნდეთ.",
    ),
    history: [
      tr(
        "James Morris found the idea in 1970 while writing a text editor. Independently, Donald Knuth and Vaughan Pratt derived it from a theorem by Stephen Cook about automata, which promised that linear-time matching must exist. The three published it together in 1977.",
        "Джеймс Моррис нашёл идею в 1970 году, когда писал текстовый редактор. Независимо от него Дональд Кнут и Воган Пратт вывели её из теоремы Стивена Кука об автоматах, которая обещала, что поиск за линейное время обязан существовать. Втроём они опубликовали его в 1977 году.",
        "ჯეიმზ მორისმა იდეა 1970 წელს იპოვა, როცა ტექსტურ რედაქტორს წერდა. მისგან დამოუკიდებლად დონალდ კნუტმა და ვოგან პრატმა ის სტივენ კუკის ავტომატების თეორემიდან გამოიყვანეს, რომელიც ჰპირდებოდა, რომ წრფივ დროში ძებნა აუცილებლად არსებობს. სამივემ ის ერთად 1977 წელს გამოაქვეყნა.",
      ),
      tr(
        "Its prefix table, the failure function, turned out to be one of the most reused ideas in string algorithms: it appears in the Aho–Corasick search behind antivirus scanners and in tools that compare DNA.",
        "Её префикс-таблица, функция неудач, оказалась одной из самых переиспользуемых идей в строковых алгоритмах: она есть в поиске Ахо–Корасик, на котором работают антивирусы, и в инструментах сравнения ДНК.",
        "მისი პრეფიქსების ცხრილი, წარუმატებლობის ფუნქცია, სტრიქონების ალგორითმებში ერთ-ერთ ყველაზე ხშირად გამოყენებულ იდეად იქცა: ის გვხვდება აჰო–კორასიკის ძიებაში, რომელზეც ანტივირუსები მუშაობს, და დნმ-ის შედარების ინსტრუმენტებში.",
      ),
    ],
    how: [
      tr(
        "Precompute fail[i]: the longest proper prefix of the pattern that is also a suffix of pat[0…i].",
        "Заранее вычислите fail[i]: длину наибольшего собственного префикса образца, который также суффикс pat[0…i].",
        "წინასწარ გამოთვალეთ fail[i]: ნიმუშის უგრძესი საკუთრივი პრეფიქსის სიგრძე, რომელიც ასევე pat[0…i]-ის სუფიქსია.",
      ),
      tr("Read the text one character at a time, keeping k = how many pattern characters match so far.", "Читайте текст по символу, храня k — сколько символов образца уже совпало.", "წაიკითხეთ ტექსტი სიმბოლო-სიმბოლო და შეინახეთ k — ნიმუშის რამდენი სიმბოლო დაემთხვა უკვე."),
      tr(
        "On a mismatch, do not restart: jump k back to fail[k − 1]. The part that matched is reused, so the text pointer only moves forward.",
        "При несовпадении не начинайте заново: переведите k на fail[k − 1]. Совпавшая часть переиспользуется, поэтому указатель по тексту движется только вперёд.",
        "შეუსაბამობისას თავიდან ნუ დაიწყებთ: k გადაიყვანეთ fail[k − 1]-ზე. დამთხვეული ნაწილი ხელახლა გამოიყენება, ამიტომ ტექსტის მაჩვენებელი მხოლოდ წინ მიდის.",
      ),
    ],
    facts: [
      { value: "O(n + m)", label: tr("time in the worst case", "время в худшем случае", "დრო უარეს შემთხვევაში") },
      { value: "2n", label: tr("character comparisons at most", "сравнений символов максимум", "სიმბოლოების შედარება მაქსიმუმ") },
    ],
    insight: tr(
      "The naive search forgets everything after a mismatch and can take n · m steps. KMP remembers: when k characters matched, the text there equals the pattern's first k characters, so the next possible match can be read off the pattern alone, before the text is even seen.",
      "Наивный поиск после несовпадения всё забывает и может занять n · m шагов. KMP помнит: если совпало k символов, текст там равен первым k символам образца, поэтому следующее возможное совпадение видно по одному образцу, ещё до того как мы увидели текст.",
      "გულუბრყვილო ძებნა შეუსაბამობის შემდეგ ყველაფერს ივიწყებს და შეიძლება n · m ნაბიჯი დასჭირდეს. KMP იმახსოვრებს: თუ k სიმბოლო დაემთხვა, ტექსტი იქ ნიმუშის პირველი k სიმბოლოს ტოლია, ამიტომ შემდეგი შესაძლო დამთხვევა მხოლოდ ნიმუშიდან ჩანს, ტექსტის დანახვამდეც.",
    ),
    source: { label: "Knuth, Morris, Pratt — SIAM J. Computing (1977)", href: "https://doi.org/10.1137/0206024" },
  },
  {
    id: "kadane",
    year: 1977,
    accent: "#FFB23F",
    problem: "max-subarray",
    name: tr("Kadane's algorithm", "Алгоритм Кадана", "კადანის ალგორითმი"),
    who: tr("Jay Kadane", "Джей Кадан", "ჯეი კადანი"),
    when: tr("1977", "1977", "1977"),
    tagline: tr(
      "The best run of a list in one pass, found by a statistician in under a minute.",
      "Лучший отрезок массива за один проход — статистик нашёл его меньше чем за минуту.",
      "მასივის საუკეთესო მონაკვეთი ერთი გავლით — სტატისტიკოსმა ის წუთზე ნაკლებ დროში იპოვა.",
    ),
    history: [
      tr(
        "Ulf Grenander at Brown University posed the problem in 1977 for finding patterns in digitised images. The obvious solution checks every run and takes cubic time. Michael Shamos found an O(n log n) divide-and-conquer method overnight and described it at a seminar at Carnegie Mellon.",
        "Ульф Гренандер из Брауновского университета поставил задачу в 1977 году для поиска закономерностей в оцифрованных изображениях. Очевидное решение перебирает все отрезки и работает за кубическое время. Майкл Шеймос за одну ночь нашёл метод «разделяй и властвуй» за O(n log n) и рассказал о нём на семинаре в Карнеги–Меллон.",
        "ბრაუნის უნივერსიტეტის ულფ გრენანდერმა ამოცანა 1977 წელს დასვა ციფრულ გამოსახულებებში კანონზომიერებების საპოვნელად. აშკარა ამოხსნა ყველა მონაკვეთს ამოწმებს და კუბურ დროში მუშაობს. მაიკლ შეიმოსმა ერთ ღამეში იპოვა „დაყავი და იბატონე“ მეთოდი O(n log n)-ში და კარნეგი–მელონის სემინარზე მოყვა.",
      ),
      tr(
        "Jay Kadane, a statistician in the audience, wrote the linear-time solution within about a minute. Jon Bentley told the story in his Programming Pearls column in 1984, and it became a favourite example of how much a good idea beats a good machine.",
        "Джей Кадан, статистик из зала, написал линейное решение примерно за минуту. Джон Бентли рассказал эту историю в колонке Programming Pearls в 1984 году, и она стала любимым примером того, насколько хорошая идея сильнее хорошего компьютера.",
        "დარბაზში მჯდომმა სტატისტიკოსმა ჯეი კადანმა წრფივი ამოხსნა დაახლოებით ერთ წუთში დაწერა. ჯონ ბენტლიმ ეს ამბავი 1984 წელს Programming Pearls-ის სვეტში მოყვა და ის საყვარელ მაგალითად იქცა იმისა, რამდენად სჯობს კარგი იდეა კარგ კომპიუტერს.",
      ),
    ],
    how: [
      tr("cur is the best sum of a run that ends at the current position.", "cur — лучшая сумма отрезка, который заканчивается в текущей позиции.", "cur — მიმდინარე პოზიციაზე დამთავრებული მონაკვეთის საუკეთესო ჯამი."),
      tr(
        "For the next number x either extend that run or start fresh at x: cur = max(x, cur + x).",
        "Для следующего числа x либо продлите этот отрезок, либо начните заново с x: cur = max(x, cur + x).",
        "შემდეგი x რიცხვისთვის ან ეს მონაკვეთი გააგრძელეთ, ან x-ით თავიდან დაიწყეთ: cur = max(x, cur + x).",
      ),
      tr("best keeps the largest cur ever seen. That is the answer.", "best хранит наибольшее cur за всё время. Это и есть ответ.", "best ინახავს ოდესმე ნანახ უდიდეს cur-ს. ეს არის პასუხი."),
    ],
    facts: [
      { value: "O(n)", label: tr("one pass, O(1) memory", "один проход, O(1) памяти", "ერთი გავლა, O(1) მეხსიერება") },
      { value: "n³ → n", label: tr("from the first solution to the last", "от первого решения к последнему", "პირველი ამოხსნიდან ბოლომდე") },
    ],
    insight: tr(
      "A run that ends at i either is just a[i] or continues the best run that ends at i − 1. Nothing else can be better. This tiny recurrence is dynamic programming at its simplest: the whole table is one number.",
      "Отрезок, заканчивающийся в i, — это либо одно a[i], либо продолжение лучшего отрезка, заканчивающегося в i − 1. Лучше быть ничего не может. Это крошечное соотношение — динамическое программирование в самом простом виде: вся таблица — одно число.",
      "i-ზე დამთავრებული მონაკვეთი ან მხოლოდ a[i]-ია, ან i − 1-ზე დამთავრებული საუკეთესო მონაკვეთის გაგრძელება. უკეთესი ვერაფერი იქნება. ეს პატარა თანაფარდობა დინამიკური დაპროგრამებაა უმარტივესი სახით: მთელი ცხრილი ერთი რიცხვია.",
    ),
    source: { label: "Maximum subarray problem", href: "https://en.wikipedia.org/wiki/Maximum_subarray_problem" },
  },
  {
    id: "majority",
    year: 1981,
    accent: "#FF8FB1",
    problem: "majority-vote",
    name: tr("Boyer–Moore majority vote", "Голосование Бойера–Мура", "ბოიერ–მურის ხმის მიცემა"),
    who: tr("Robert S. Boyer & J Strother Moore", "Роберт Бойер и Джей Стротер Мур", "რობერტ ბოიერი და ჯეი სტროზერ მური"),
    when: tr("1981", "1981", "1981"),
    tagline: tr(
      "Find the value that fills more than half of a list with one pass and two variables.",
      "Найти значение, занимающее больше половины списка, одним проходом и двумя переменными.",
      "სიის ნახევარზე მეტის დამკავებელი მნიშვნელობის პოვნა ერთი გავლით და ორი ცვლადით.",
    ),
    history: [
      tr(
        "Robert Boyer and J Strother Moore found it in 1980 and wrote it up as the report **MJRTY — A Fast Majority Vote Algorithm** in 1981. The same pair invented the Boyer–Moore string search and a famous automatic theorem prover.",
        "Роберт Бойер и Джей Стротер Мур нашли его в 1980 году и описали в отчёте **«MJRTY — быстрый алгоритм голосования большинством»** в 1981-м. Та же пара придумала поиск подстроки Бойера–Мура и знаменитую программу автоматического доказательства теорем.",
        "რობერტ ბოიერმა და ჯეი სტროზერ მურმა ის 1980 წელს იპოვეს და 1981 წელს ანგარიშში **„MJRTY — უმრავლესობით ხმის მიცემის სწრაფი ალგორითმი“** აღწერეს. იმავე წყვილმა გამოიგონა ბოიერ–მურის ქვესტრიქონის ძებნა და თეორემების ავტომატური დამტკიცების ცნობილი პროგრამა.",
      ),
      tr(
        "They later checked this algorithm's correctness with their own prover. Today it appears in streaming systems that see each item once and cannot store them all.",
        "Позже они проверили корректность этого алгоритма своей же программой-доказчиком. Сегодня он встречается в потоковых системах, которые видят каждый элемент один раз и не могут хранить их все.",
        "მოგვიანებით მათ ამ ალგორითმის სისწორე საკუთარი დამამტკიცებელი პროგრამით შეამოწმეს. დღეს ის გვხვდება ნაკადურ სისტემებში, რომლებიც ყოველ ელემენტს ერთხელ ხედავენ და ყველას შენახვა არ შეუძლიათ.",
      ),
    ],
    how: [
      tr("Keep a candidate and a vote counter, starting from zero.", "Храните кандидата и счётчик голосов, начиная с нуля.", "შეინახეთ კანდიდატი და ხმების მთვლელი, ნულიდან დაწყებული."),
      tr("When the counter is 0, the current value becomes the candidate.", "Когда счётчик равен 0, текущее значение становится кандидатом.", "როცა მთვლელი 0-ია, მიმდინარე მნიშვნელობა კანდიდატი ხდება."),
      tr(
        "A matching value adds a vote, a different one removes a vote. The candidate left at the end is the majority, if one exists.",
        "Совпадающее значение добавляет голос, отличающееся — отнимает. Оставшийся в конце кандидат и есть большинство, если оно существует.",
        "დამთხვეული მნიშვნელობა ხმას ამატებს, განსხვავებული — აკლებს. ბოლოს დარჩენილი კანდიდატი არის უმრავლესობა, თუ ის არსებობს.",
      ),
    ],
    facts: [
      { value: "O(1)", label: tr("memory, any list length", "памяти при любой длине", "მეხსიერება ნებისმიერი სიგრძისთვის") },
      { value: "1 + 1", label: tr("passes: find, then verify", "прохода: найти и проверить", "გავლა: პოვნა და შემოწმება") },
    ],
    insight: tr(
      "Every −1 pairs two different values and removes both. A majority value has more copies than all other values together, so it cannot be fully cancelled. If no majority is guaranteed, a second pass counts the candidate to confirm it.",
      "Каждый −1 образует пару из двух разных значений и убирает обе. У значения-большинства копий больше, чем у всех остальных вместе, поэтому его нельзя выбить полностью. Если большинство не гарантировано, второй проход пересчитывает кандидата.",
      "ყოველი −1 ორ განსხვავებულ მნიშვნელობას აწყვილებს და ორივეს აქრობს. უმრავლესობის მნიშვნელობას იმაზე მეტი ასლი აქვს, ვიდრე ყველა დანარჩენს ერთად, ამიტომ მისი სრულად გაქრობა შეუძლებელია. თუ უმრავლესობა გარანტირებული არ არის, მეორე გავლა კანდიდატს გადაითვლის.",
    ),
    source: { label: "Boyer–Moore majority vote algorithm", href: "https://en.wikipedia.org/wiki/Boyer%E2%80%93Moore_majority_vote_algorithm" },
  },
];

/** Oldest first. The sort is stable, so equal years keep their written order. */
export const CLASSICS: Classic[] = [...FIRST, ...MORE_CLASSICS, ...THIRD_CLASSICS].sort((a, b) => a.year - b.year);

export const classicById = (id: string) => CLASSICS.find((c) => c.id === id);

export const CLASSICS_UI = {
  kicker: tr("Famous algorithms", "Знаменитые алгоритмы", "ცნობილი ალგორითმები"),
  title: tr("Classics with a name on them", "Классика с именем автора", "კლასიკა ავტორის სახელით"),
  body: tr(
    "Algorithms that every programmer meets sooner or later, from Euclid to the 1980s, in the order they appeared: who found them and how, why they work, an animation of the real run, and a Python problem to write it yourself.",
    "Алгоритмы, которые рано или поздно встречает каждый программист, от Евклида до 1980-х, в порядке появления: кто и как их нашёл, почему они работают, анимация настоящего запуска и задача на Python, чтобы написать его самому.",
    "ალგორითმები, რომლებსაც ადრე თუ გვიან ყველა პროგრამისტი ხვდება, ევკლიდედან 1980-იანებამდე, გაჩენის რიგით: ვინ და როგორ იპოვა, რატომ მუშაობს, ნამდვილი გაშვების ანიმაცია და Python-ის ამოცანა, რომ თავად დაწეროთ.",
  ),
  jump: tr("Famous algorithms ↓", "Знаменитые алгоритмы ↓", "ცნობილი ალგორითმები ↓"),
  open: tr("Open", "Открыть", "გახსნა"),
  back: tr("All algorithms", "Все алгоритмы", "ყველა ალგორითმი"),
  story: tr("The story", "История", "ისტორია"),
  how: tr("How it works", "Как это работает", "როგორ მუშაობს"),
  watch: tr("Watch it run", "Смотрите, как он работает", "უყურეთ, როგორ მუშაობს"),
  watchHint: tr(
    "Change the input and press play. Each frame is a real step of the Python code on the right.",
    "Измените входные данные и нажмите «Запустить». Каждый кадр — настоящий шаг кода на Python справа.",
    "შეცვალეთ შემავალი მონაცემები და დააჭირეთ გაშვებას. ყოველი კადრი მარჯვნივ მოცემული Python-ის კოდის ნამდვილი ნაბიჯია.",
  ),
  why: tr("Why it works", "Почему это работает", "რატომ მუშაობს"),
  practice: tr("Write it yourself", "Напишите сами", "დაწერეთ თავად"),
  practiceBody: tr(
    "A Python problem with hidden tests, hints and a model solution.",
    "Задача на Python со скрытыми тестами, подсказками и эталонным решением.",
    "Python-ის ამოცანა დამალული ტესტებით, მინიშნებებით და სანიმუშო ამოხსნით.",
  ),
  practiceCta: tr("Solve in Python", "Решить на Python", "ამოხსნა Python-ში"),
  source: tr("Source", "Источник", "წყარო"),
  prev: tr("Previous", "Предыдущий", "წინა"),
  next: tr("Next", "Следующий", "შემდეგი"),
};

import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{o as t}from"./motion-2RkcJiwJ.js";var n=[{id:`simplify-fraction`,topic:`basics`,difficulty:1,title:{en:`Simplify a fraction`,ru:`Сократить дробь`,ka:`წილადის შეკვეცა`},statement:{en:"Return the fraction `p / q` in lowest terms as a tuple `(p, q)` with `q > 0`. `q` is never 0.\n\nWrite Euclid's algorithm yourself: `math`, `gcd` and `fractions` are not allowed.",ru:"Верните дробь `p / q` в несократимом виде как кортеж `(p, q)`, где `q > 0`. `q` никогда не равно 0.\n\nНапишите алгоритм Евклида сами: `math`, `gcd` и `fractions` использовать нельзя.",ka:"დააბრუნეთ წილადი `p / q` შეუკვეცავი სახით, როგორც კორტეჟი `(p, q)`, სადაც `q > 0`. `q` არასოდეს არის 0.\n\nევკლიდეს ალგორითმი თავად დაწერეთ: `math`, `gcd` და `fractions` აკრძალულია."},fn:`simplify`,signature:`simplify(p: int, q: int) -> tuple[int, int]`,starter:`def simplify(p, q):
    a, b = abs(p), abs(q)
    # Euclid: replace (a, b) by (b, a % b) until b is 0
    return (p, q)
`,examples:[0,1,3],tests:[{args:`6, 8`,expected:`(3, 4)`},{args:`1071, 462`,expected:`(51, 22)`},{args:`0, 5`,expected:`(0, 1)`},{args:`-4, 6`,expected:`(-2, 3)`},{args:`4, -6`,expected:`(-2, 3)`},{args:`7, 7`,expected:`(1, 1)`},{args:`100000000000000000000, 400000000000000000000`,expected:`(1, 4)`}],forbid:[`math`,`gcd`,`fractions`,`Fraction`],hints:[{en:"First find `g`, the greatest common divisor of `abs(p)` and `abs(q)`: loop `a, b = b, a % b` while `b` is not 0. Then `a` is `g`.",ru:"Сначала найдите `g` — НОД чисел `abs(p)` и `abs(q)`: повторяйте `a, b = b, a % b`, пока `b` не 0. Тогда `a` и есть `g`.",ka:"ჯერ იპოვეთ `g` — `abs(p)`-ისა და `abs(q)`-ის უდიდესი საერთო გამყოფი: გაიმეორეთ `a, b = b, a % b`, სანამ `b` არ არის 0. მაშინ `a` არის `g`."},{en:"Divide both numbers by `g` with `//`. If `q` is then negative, flip the sign of both.",ru:"Разделите оба числа на `g` через `//`. Если `q` после этого отрицательное, поменяйте знак у обоих.",ka:"ორივე რიცხვი გაყავით `g`-ზე `//`-ით. თუ ამის შემდეგ `q` უარყოფითია, ორივეს ნიშანი შეუცვალეთ."}],solution:{code:`def simplify(p, q):
    a, b = abs(p), abs(q)
    while b:
        a, b = b, a % b
    p, q = p // a, q // a
    if q < 0:
        p, q = -p, -q
    return (p, q)
`,explain:{en:`Euclid's loop finds the greatest common divisor in about as many steps as the numbers have digits. Dividing by it leaves a fraction that cannot be reduced further. When p is 0 the divisor is |q|, so the answer is (0, 1).`,ru:`Цикл Евклида находит НОД примерно за столько шагов, сколько цифр в числах. После деления на него дробь больше не сокращается. Если p равно 0, делитель равен |q|, и ответ — (0, 1).`,ka:`ევკლიდეს ციკლი უსგ-ს დაახლოებით იმდენ ნაბიჯში პოულობს, რამდენი ციფრიცაა რიცხვებში. მასზე გაყოფის შემდეგ წილადი აღარ იკვეცება. თუ p არის 0, გამყოფი |q|-ია და პასუხია (0, 1).`},bigO:`O(log min(p, q))`},classic:`euclid`},{id:`primes-up-to`,topic:`lists`,difficulty:2,title:{en:`All primes up to n`,ru:`Все простые до n`,ka:`ყველა მარტივი n-მდე`},statement:{en:"Return the list of all primes `<= n`, in increasing order. `n` can be as large as a million, so testing each number by division is too slow.\n\nUse the sieve of Eratosthenes: a list of booleans where you cross out multiples.",ru:"Верните список всех простых чисел `<= n` по возрастанию. `n` может быть до миллиона, поэтому проверять каждое число делением слишком медленно.\n\nИспользуйте решето Эратосфена: список логических значений, в котором вы вычёркиваете кратные.",ka:"დააბრუნეთ ყველა მარტივი რიცხვის სია `<= n`, ზრდადობით. `n` შეიძლება მილიონამდე იყოს, ამიტომ ყოველი რიცხვის გაყოფით შემოწმება ზედმეტად ნელია.\n\nგამოიყენეთ ერატოსთენეს საცერი: ლოგიკური მნიშვნელობების სია, რომელშიც ჯერადებს შლით."},fn:`primes_up_to`,signature:`primes_up_to(n: int) -> list[int]`,starter:`def primes_up_to(n):
    if n < 2:
        return []
    is_prime = [True] * (n + 1)
    is_prime[0] = is_prime[1] = False
    return []
`,examples:[0,1],tests:[{args:`10`,expected:`[2, 3, 5, 7]`},{args:`1`,expected:`[]`},{args:`2`,expected:`[2]`},{args:`0`,expected:`[]`},{args:`30`,expected:`[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]`},{args:`49`,expected:`[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]`}],hints:[{en:"Walk `p` from 2 while `p * p <= n`. If `is_prime[p]` is still `True`, then `p` is prime.",ru:"Ведите `p` от 2, пока `p * p <= n`. Если `is_prime[p]` всё ещё `True`, то `p` простое.",ka:"`p` წაიყვანეთ 2-დან, სანამ `p * p <= n`. თუ `is_prime[p]` ისევ `True`-ა, მაშინ `p` მარტივია."},{en:"Cross out its multiples with `for m in range(p * p, n + 1, p)`. At the end collect every `i` with `is_prime[i]`.",ru:"Вычеркните его кратные: `for m in range(p * p, n + 1, p)`. В конце соберите все `i`, у которых `is_prime[i]`.",ka:"გადაშალეთ მისი ჯერადები: `for m in range(p * p, n + 1, p)`. ბოლოს შეაგროვეთ ყველა `i`, რომლისთვისაც `is_prime[i]`."}],solution:{code:`def primes_up_to(n):
    if n < 2:
        return []
    is_prime = [True] * (n + 1)
    is_prime[0] = is_prime[1] = False
    p = 2
    while p * p <= n:
        if is_prime[p]:
            for m in range(p * p, n + 1, p):
                is_prime[m] = False
        p += 1
    return [i for i in range(n + 1) if is_prime[i]]
`,explain:{en:`Every composite number has a prime factor no larger than its square root, so it is crossed out by the time p passes √n. Starting at p² skips multiples that a smaller prime already removed.`,ru:`У каждого составного числа есть простой делитель не больше его корня, поэтому оно будет вычеркнуто, пока p не перешло √n. Начало с p² пропускает кратные, которые уже убрало меньшее простое.`,ka:`ყოველ შედგენილ რიცხვს აქვს მარტივი გამყოფი, რომელიც მის ფესვს არ აღემატება, ამიტომ ის წაიშლება, სანამ p √n-ს გადააჭარბებს. p²-დან დაწყება ტოვებს ჯერადებს, რომლებიც უფრო პატარა მარტივმა უკვე წაშალა.`},bigO:`O(n log log n)`},classic:`sieve`},{id:`integer-sqrt`,topic:`basics`,difficulty:3,title:{en:`Exact square root`,ru:`Точный квадратный корень`,ka:`ზუსტი კვადრატული ფესვი`},statement:{en:"Return the largest integer `r` with `r * r <= n`, for any `n >= 0`, even with hundreds of digits.\n\n`n ** 0.5` goes through a float and is wrong for big numbers. Use Heron's (Newton's) method with integer division only. `math`, `sqrt` and `decimal` are not allowed.",ru:"Верните наибольшее целое `r`, для которого `r * r <= n`, при любом `n >= 0`, даже из сотен цифр.\n\n`n ** 0.5` считает через float и ошибается на больших числах. Используйте метод Герона (Ньютона) только с целочисленным делением. `math`, `sqrt` и `decimal` использовать нельзя.",ka:"დააბრუნეთ უდიდესი მთელი `r`, რომლისთვისაც `r * r <= n`, ნებისმიერი `n >= 0`-ისთვის, თუნდაც ასობით ციფრით.\n\n`n ** 0.5` float-ით ითვლის და დიდ რიცხვებზე ცდება. გამოიყენეთ ჰერონის (ნიუტონის) მეთოდი მხოლოდ მთელი გაყოფით. `math`, `sqrt` და `decimal` აკრძალულია."},fn:`int_sqrt`,signature:`int_sqrt(n: int) -> int`,starter:`def int_sqrt(n):
    if n < 2:
        return n
    x = n
    # improve x with x = (x + n // x) // 2
    return x
`,examples:[0,2,6],tests:[{args:`16`,expected:`4`},{args:`0`,expected:`0`},{args:`15`,expected:`3`},{args:`1`,expected:`1`},{args:`2`,expected:`1`},{args:`99999999999999999999999999999999`,expected:`9999999999999999`},{args:`81129638414606699710187514626048`,expected:`9007199254740992`}],forbid:[`math`,`sqrt`,`isqrt`,`decimal`],hints:[{en:"Start with `x = n`, which is too big. The step `y = (x + n // x) // 2` gives a smaller guess as long as `x` is above the root.",ru:"Начните с `x = n` — это слишком много. Шаг `y = (x + n // x) // 2` даёт меньшую догадку, пока `x` выше корня.",ka:"დაიწყეთ `x = n`-ით — ეს ზედმეტად დიდია. ნაბიჯი `y = (x + n // x) // 2` უფრო პატარა ვარაუდს იძლევა, სანამ `x` ფესვზე მაღლაა."},{en:"Repeat while `y < x`. The moment the guess stops decreasing, `x` is the answer.",ru:"Повторяйте, пока `y < x`. Как только догадка перестаёт уменьшаться, `x` — ответ.",ka:"გაიმეორეთ, სანამ `y < x`. როგორც კი ვარაუდი შემცირებას შეწყვეტს, `x` პასუხია."}],solution:{code:`def int_sqrt(n):
    if n < 2:
        return n
    x = n
    y = (x + n // x) // 2
    while y < x:
        x = y
        y = (x + n // x) // 2
    return x
`,explain:{en:`Heron's average of x and n/x, rounded down, never drops below the true root, and it strictly decreases while x is too big. Once it stops decreasing, x is the floor of √n. The number of correct digits doubles each step, so even a 1000-digit number needs only a few dozen steps.`,ru:`Среднее Герона для x и n/x с округлением вниз никогда не опускается ниже настоящего корня и строго убывает, пока x слишком велико. Когда убывание прекращается, x — это целая часть √n. Число верных цифр удваивается на каждом шаге, поэтому даже числу из 1000 цифр хватает нескольких десятков шагов.`,ka:`ჰერონის საშუალო x-ისა და n/x-ისთვის, ქვემოთ დამრგვალებული, ნამდვილ ფესვზე ქვემოთ არასოდეს ეშვება და მკაცრად კლებულობს, სანამ x ზედმეტად დიდია. როცა კლება ჩერდება, x არის √n-ის მთელი ნაწილი. სწორი ციფრების რაოდენობა ყოველ ნაბიჯზე ორმაგდება, ამიტომ 1000-ციფრიან რიცხვსაც რამდენიმე ათეული ნაბიჯი ჰყოფნის.`},bigO:`O(log n)`},classic:`heron`},{id:`hanoi-moves`,topic:`recursion`,difficulty:2,title:{en:`Solve the Tower of Hanoi`,ru:`Решить Ханойскую башню`,ka:`ჰანოის კოშკის ამოხსნა`},statement:{en:"`n` disks sit on peg 1, largest at the bottom. Move them all to peg 3, one disk at a time, never putting a larger disk on a smaller one.\n\nReturn the list of moves as tuples `(from_peg, to_peg)`. It must be the shortest solution, with exactly `2 ** n - 1` moves.",ru:"`n` дисков лежат на стержне 1, самый большой внизу. Перенесите их все на стержень 3, по одному диску за ход и никогда не кладя больший диск на меньший.\n\nВерните список ходов — кортежей `(from_peg, to_peg)`. Это должно быть кратчайшее решение, ровно `2 ** n - 1` ходов.",ka:"`n` დისკო 1-ელ ღეროზე დევს, ყველაზე დიდი ქვემოთ. გადაიტანეთ ყველა მე-3 ღეროზე, თითო სვლაზე თითო დისკო, ისე, რომ დიდი დისკო პატარაზე არასოდეს დადოთ.\n\nდააბრუნეთ სვლების სია კორტეჟებით `(from_peg, to_peg)`. ეს უნდა იყოს უმოკლესი ამოხსნა, ზუსტად `2 ** n - 1` სვლით."},fn:`hanoi_moves`,signature:`hanoi_moves(n: int) -> list[tuple[int, int]]`,starter:`def hanoi_moves(n):
    moves = []

    def solve(k, src, dst, via):
        pass

    solve(n, 1, 3, 2)
    return moves
`,examples:[1,2],tests:[{args:`0`,expected:`[]`},{args:`1`,expected:`[(1, 3)]`},{args:`2`,expected:`[(1, 2), (1, 3), (2, 3)]`},{args:`3`,expected:`[(1, 3), (1, 2), (3, 2), (1, 3), (2, 1), (2, 3), (1, 3)]`},{args:`4`,expected:`[(1, 2), (1, 3), (2, 3), (1, 2), (3, 1), (3, 2), (1, 2), (1, 3), (2, 3), (2, 1), (3, 1), (2, 3), (1, 2), (1, 3), (2, 3)]`}],hints:[{en:"If `k == 0` there is nothing to move. Otherwise the largest of the `k` disks must go from `src` to `dst` exactly once.",ru:"Если `k == 0`, переносить нечего. Иначе самый большой из `k` дисков должен один раз перейти с `src` на `dst`.",ka:"თუ `k == 0`, გადასატანი არაფერია. სხვა შემთხვევაში `k` დისკოდან ყველაზე დიდი ერთხელ უნდა გადავიდეს `src`-დან `dst`-ზე."},{en:"Before that, move `k - 1` disks from `src` to `via`; after it, move them from `via` to `dst`. Both are the same problem, one disk smaller.",ru:"До этого перенесите `k - 1` дисков с `src` на `via`, после — с `via` на `dst`. Обе части — та же задача, на один диск меньше.",ka:"მანამდე `k - 1` დისკო გადაიტანეთ `src`-დან `via`-ზე, შემდეგ — `via`-დან `dst`-ზე. ორივე ნაწილი იგივე ამოცანაა, ერთი დისკოთი ნაკლები."}],solution:{code:`def hanoi_moves(n):
    moves = []

    def solve(k, src, dst, via):
        if k == 0:
            return
        solve(k - 1, src, via, dst)
        moves.append((src, dst))
        solve(k - 1, via, dst, src)

    solve(n, 1, 3, 2)
    return moves
`,explain:{en:`This is Lucas's recursion: park the smaller tower, move the largest disk, rebuild the tower on top. The move count satisfies T(k) = 2·T(k − 1) + 1, so T(n) = 2ⁿ − 1, and no solution can be shorter.`,ru:`Это рекурсия Люка: отставьте меньшую башню, перенесите самый большой диск, соберите башню сверху. Число ходов T(k) = 2·T(k − 1) + 1, поэтому T(n) = 2ⁿ − 1, и короче решения не бывает.`,ka:`ეს ლუკას რეკურსიაა: პატარა კოშკი გვერდზე გადადეთ, ყველაზე დიდი დისკო გადაიტანეთ, კოშკი ზემოდან ააწყვეთ. სვლების რაოდენობა T(k) = 2·T(k − 1) + 1, ამიტომ T(n) = 2ⁿ − 1 და უფრო მოკლე ამოხსნა არ არსებობს.`},bigO:`O(2ⁿ)`},classic:`hanoi`},{id:`shuffle-with`,topic:`lists`,difficulty:1,title:{en:`Fisher–Yates by hand`,ru:`Фишер–Йетс вручную`,ka:`ფიშერ–იეიტსი ხელით`},statement:{en:"Run the Fisher–Yates shuffle with the random choices already made. For `i` from `len(a) - 1` down to 1, take the next number `j` from `js` (it satisfies `0 <= j <= i`) and swap `a[i]` with `a[j]`.\n\nReturn the shuffled list. `random` and `shuffle` are not allowed: the randomness is in `js`.",ru:"Выполните перемешивание Фишера–Йетса с уже сделанными случайными выборами. Для `i` от `len(a) - 1` вниз до 1 возьмите следующее число `j` из `js` (оно удовлетворяет `0 <= j <= i`) и поменяйте `a[i]` и `a[j]`.\n\nВерните перемешанный список. `random` и `shuffle` использовать нельзя: случайность уже в `js`.",ka:"შეასრულეთ ფიშერ–იეიტსის არევა უკვე გაკეთებული შემთხვევითი არჩევანებით. `i`-სთვის `len(a) - 1`-დან 1-მდე აიღეთ შემდეგი რიცხვი `j` `js`-დან (ის აკმაყოფილებს `0 <= j <= i`-ს) და გაცვალეთ `a[i]` და `a[j]`.\n\nდააბრუნეთ არეული სია. `random` და `shuffle` აკრძალულია: შემთხვევითობა უკვე `js`-შია."},fn:`shuffle_with`,signature:`shuffle_with(a: list, js: list[int]) -> list`,starter:`def shuffle_with(a, js):
    a = list(a)
    return a
`,examples:[0,1],tests:[{args:`[1, 2, 3, 4], [0, 0, 0]`,expected:`[2, 3, 4, 1]`},{args:`[1, 2, 3, 4], [3, 2, 1]`,expected:`[1, 2, 3, 4]`},{args:`['a', 'b', 'c', 'd', 'e'], [2, 3, 0, 1]`,expected:`['e', 'b', 'a', 'd', 'c']`},{args:`[10, 20, 30], [1, 0]`,expected:`[30, 10, 20]`},{args:`[7], []`,expected:`[7]`},{args:`[], []`,expected:`[]`}],forbid:[`random`,`shuffle`],hints:[{en:"`range(len(a) - 1, 0, -1)` walks `i` down to 1. Use a counter `k` to read `js[k]`, or zip the range with `js`.",ru:"`range(len(a) - 1, 0, -1)` ведёт `i` вниз до 1. Читайте `js[k]` по счётчику `k` или объедините диапазон с `js` через `zip`.",ka:"`range(len(a) - 1, 0, -1)` `i`-ს 1-მდე ჩამოიყვანს. `js[k]` წაიკითხეთ მთვლელით `k` ან დიაპაზონი `js`-თან `zip`-ით გააერთიანეთ."},{en:"Swap in one line: `a[i], a[j] = a[j], a[i]`. When `j == i` nothing changes, and that is allowed.",ru:"Обмен в одну строку: `a[i], a[j] = a[j], a[i]`. Когда `j == i`, ничего не меняется — так и должно быть.",ka:"გაცვლა ერთ ხაზში: `a[i], a[j] = a[j], a[i]`. როცა `j == i`, არაფერი იცვლება — ასეც უნდა იყოს."}],solution:{code:`def shuffle_with(a, js):
    a = list(a)
    for i, j in zip(range(len(a) - 1, 0, -1), js):
        a[i], a[j] = a[j], a[i]
    return a
`,explain:{en:`Each step fixes position i for good and chooses its value from the i + 1 values still in play. With real random j that gives n! equally likely runs, one per order, which is exactly what a fair shuffle needs.`,ru:`Каждый шаг окончательно фиксирует позицию i, выбирая её значение из i + 1 оставшихся. Со случайными j получается n! равновероятных прогонов — по одному на каждый порядок, ровно то, что нужно честному перемешиванию.`,ka:`ყოველი ნაბიჯი საბოლოოდ აფიქსირებს პოზიციას i და მის მნიშვნელობას დარჩენილი i + 1 მნიშვნელობიდან ირჩევს. შემთხვევითი j-ით მიიღება n! თანაბრად სავარაუდო გაშვება — თითო ყოველ წყობაზე, ზუსტად ის, რაც სამართლიან არევას სჭირდება.`},bigO:`O(n)`},classic:`fisher-yates`},{id:`cycle-start`,topic:`graphs`,difficulty:3,title:{en:`Where the loop begins`,ru:`Где начинается петля`,ka:`სად იწყება მარყუჟი`},statement:{en:"Node `v` points to node `nxt[v]`. Start at node 0 and keep following pointers: since there are finitely many nodes, you eventually go round a loop.\n\nReturn the first node of that loop. Use Floyd's tortoise and hare, with O(1) extra memory: `set` and `dict` are not allowed.",ru:"Узел `v` указывает на узел `nxt[v]`. Начните с узла 0 и идите по указателям: узлов конечно много, поэтому рано или поздно вы пойдёте по петле.\n\nВерните первый узел этой петли. Используйте черепаху и зайца Флойда с O(1) дополнительной памяти: `set` и `dict` использовать нельзя.",ka:"კვანძი `v` მიუთითებს კვანძზე `nxt[v]`. დაიწყეთ 0 კვანძიდან და მაჩვენებლებს მიჰყევით: კვანძების რაოდენობა სასრულია, ამიტომ ადრე თუ გვიან მარყუჟზე მოხვდებით.\n\nდააბრუნეთ ამ მარყუჟის პირველი კვანძი. გამოიყენეთ ფლოიდის კუ და კურდღელი O(1) დამატებითი მეხსიერებით: `set` და `dict` აკრძალულია."},fn:`cycle_start`,signature:`cycle_start(nxt: list[int]) -> int`,starter:`def cycle_start(nxt):
    slow = fast = 0
    # phase 1: slow moves 1 step, fast moves 2, until they meet
    return slow
`,examples:[0,1],tests:[{args:`[1, 2, 3, 4, 2]`,expected:`2`},{args:`[0]`,expected:`0`},{args:`[1, 0]`,expected:`0`},{args:`[1, 2, 3, 4, 5, 3]`,expected:`3`},{args:`[5, 0, 1, 2, 3, 4]`,expected:`0`},{args:`[1, 2, 2]`,expected:`2`},{args:`[3, 0, 1, 4, 5, 6, 7, 8, 9, 4]`,expected:`4`}],forbid:[`set`,`dict`],hints:[{en:"Phase 1: `slow = nxt[slow]`, `fast = nxt[nxt[fast]]`, repeated until `slow == fast`. They meet somewhere inside the loop.",ru:"Фаза 1: `slow = nxt[slow]`, `fast = nxt[nxt[fast]]`, повторяйте, пока `slow == fast`. Они встретятся где-то внутри петли.",ka:"ფაზა 1: `slow = nxt[slow]`, `fast = nxt[nxt[fast]]`, გაიმეორეთ, სანამ `slow == fast`. ისინი სადღაც მარყუჟის შიგნით შეხვდებიან."},{en:"Phase 2: put `slow` back at 0 and move both one step at a time. Where they meet again is the start of the loop.",ru:"Фаза 2: верните `slow` в 0 и двигайте оба по одному шагу. Там, где они встретятся снова, и начинается петля.",ka:"ფაზა 2: `slow` 0-ზე დააბრუნეთ და ორივე თითო ნაბიჯით ამოძრავეთ. სადაც ისინი ისევ შეხვდებიან, იქ იწყება მარყუჟი."}],solution:{code:`def cycle_start(nxt):
    slow = fast = 0
    while True:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]
        if slow == fast:
            break
    slow = 0
    while slow != fast:
        slow = nxt[slow]
        fast = nxt[fast]
    return slow
`,explain:{en:`When they meet, the hare has gone twice as far as the tortoise, so the tortoise's distance is a multiple of the loop length. Walking μ more steps from the meeting point therefore lands on the loop entrance, and so does walking μ steps from node 0.`,ru:`При встрече заяц прошёл вдвое больше черепахи, поэтому путь черепахи кратен длине петли. Значит, μ шагов от точки встречи приводят ко входу в петлю — как и μ шагов от узла 0.`,ka:`შეხვედრისას კურდღელს კუზე ორჯერ მეტი აქვს გავლილი, ამიტომ კუს გზა მარყუჟის სიგრძის ჯერადია. მაშასადამე, შეხვედრის წერტილიდან μ ნაბიჯი მარყუჟის შესასვლელთან მიგვიყვანს — ისევე, როგორც μ ნაბიჯი 0 კვანძიდან.`},bigO:`O(n)`},classic:`floyd`},{id:`majority-vote`,topic:`lists`,difficulty:2,title:{en:`Majority element`,ru:`Элемент большинства`,ka:`უმრავლესობის ელემენტი`},statement:{en:"Return the value that occurs in more than half of the positions of `a`, or `None` if there is no such value.\n\nUse the Boyer–Moore vote: one pass with a candidate and a counter, then a second pass to check the candidate. `Counter`, `dict`, `set`, `sorted` and `sort` are not allowed.",ru:"Верните значение, которое занимает больше половины позиций `a`, или `None`, если такого нет.\n\nИспользуйте голосование Бойера–Мура: один проход с кандидатом и счётчиком, затем второй проход, чтобы проверить кандидата. `Counter`, `dict`, `set`, `sorted` и `sort` использовать нельзя.",ka:"დააბრუნეთ მნიშვნელობა, რომელიც `a`-ს პოზიციების ნახევარზე მეტს იკავებს, ან `None`, თუ ასეთი არ არის.\n\nგამოიყენეთ ბოიერ–მურის ხმის მიცემა: ერთი გავლა კანდიდატით და მთვლელით, შემდეგ მეორე გავლა კანდიდატის შესამოწმებლად. `Counter`, `dict`, `set`, `sorted` და `sort` აკრძალულია."},fn:`majority`,signature:`majority(a: list) -> object | None`,starter:`def majority(a):
    candidate, votes = None, 0
    return None
`,examples:[0,2],tests:[{args:`['A', 'B', 'A']`,expected:`'A'`},{args:`[3, 3, 4, 2, 3, 3, 1]`,expected:`3`},{args:`[1, 2]`,expected:`None`},{args:`[]`,expected:`None`},{args:`[5]`,expected:`5`},{args:`[1, 2, 1, 2, 1, 2]`,expected:`None`},{args:`['x', 'y', 'x', 'y', 'x']`,expected:`'x'`},{args:`[1, 1, 2, 2, 3]`,expected:`None`}],forbid:[`Counter`,`dict`,`set`,`sorted`,`sort`],hints:[{en:"For each `x`: if `votes == 0`, make `x` the candidate. Then add 1 if `x == candidate`, otherwise subtract 1.",ru:"Для каждого `x`: если `votes == 0`, сделайте `x` кандидатом. Затем прибавьте 1, если `x == candidate`, иначе отнимите 1.",ka:"ყოველი `x`-ისთვის: თუ `votes == 0`, `x` კანდიდატად აქციეთ. შემდეგ დაუმატეთ 1, თუ `x == candidate`, წინააღმდეგ შემთხვევაში გამოაკელით 1."},{en:"The survivor is only a suspect. Count how many times it appears with a loop and return it only if that is more than `len(a) // 2`.",ru:"Выживший — только подозреваемый. Посчитайте циклом, сколько раз он встречается, и верните его, только если это больше `len(a) // 2`.",ka:"გადარჩენილი მხოლოდ ეჭვმიტანილია. ციკლით დაითვალეთ, რამდენჯერ გვხვდება, და დააბრუნეთ მხოლოდ მაშინ, თუ ეს `len(a) // 2`-ზე მეტია."}],solution:{code:`def majority(a):
    candidate, votes = None, 0
    for x in a:
        if votes == 0:
            candidate = x
        votes += 1 if x == candidate else -1
    seen = 0
    for x in a:
        if x == candidate:
            seen += 1
    return candidate if seen > len(a) // 2 else None
`,explain:{en:`Each −1 cancels one copy of the candidate against one different value. A true majority has more copies than everything else together, so it survives the first pass. The second pass rules out lists where nothing has a majority.`,ru:`Каждый −1 гасит одну копию кандидата одним другим значением. У настоящего большинства копий больше, чем у всех остальных вместе, поэтому оно переживает первый проход. Второй проход отсеивает списки, где большинства нет.`,ka:`ყოველი −1 კანდიდატის ერთ ასლს ერთი სხვა მნიშვნელობით აქრობს. ნამდვილ უმრავლესობას იმაზე მეტი ასლი აქვს, ვიდრე ყველა დანარჩენს ერთად, ამიტომ ის პირველ გავლას უძლებს. მეორე გავლა გამორიცხავს სიებს, სადაც უმრავლესობა არ არის.`},bigO:`O(n)`},classic:`majority`},{id:`max-subarray`,topic:`dp`,difficulty:2,title:{en:`Best run of numbers`,ru:`Лучший отрезок чисел`,ka:`რიცხვების საუკეთესო მონაკვეთი`},statement:{en:`\`a\` is a non-empty list of integers. Return the largest sum of a non-empty run of consecutive elements.

Checking every run takes O(n²) or worse. Kadane's algorithm does it in one pass.`,ru:`\`a\` — непустой список целых чисел. Верните наибольшую сумму непустого отрезка подряд идущих элементов.

Перебор всех отрезков занимает O(n²) или больше. Алгоритм Кадана делает это за один проход.`,ka:`\`a\` მთელი რიცხვების არაცარიელი სიაა. დააბრუნეთ ზედიზედ მდგომი ელემენტების არაცარიელი მონაკვეთის უდიდესი ჯამი.

ყველა მონაკვეთის გადარჩევას O(n²) ან მეტი სჭირდება. კადანის ალგორითმი ამას ერთ გავლაში აკეთებს.`},fn:`max_subarray`,signature:`max_subarray(a: list[int]) -> int`,starter:`def max_subarray(a):
    cur = best = a[0]
    return best
`,examples:[0,2],tests:[{args:`[-2, 1, -3, 4, -1, 2, 1, -5, 4]`,expected:`6`},{args:`[1]`,expected:`1`},{args:`[-3, -1, -2]`,expected:`-1`},{args:`[5, 4, -1, 7, 8]`,expected:`23`},{args:`[0, 0]`,expected:`0`},{args:`[2, -1, 2, -1, 2]`,expected:`4`},{args:`[-1, 3, -5, 4, 6, -1, 2, -7, 13, -3]`,expected:`17`}],hints:[{en:"Keep `cur`: the best sum of a run that ends exactly at the current element.",ru:"Храните `cur` — лучшую сумму отрезка, который заканчивается ровно на текущем элементе.",ka:"შეინახეთ `cur` — ზუსტად მიმდინარე ელემენტზე დამთავრებული მონაკვეთის საუკეთესო ჯამი."},{en:"For each next `x`: `cur = max(x, cur + x)`, then `best = max(best, cur)`.",ru:"Для каждого следующего `x`: `cur = max(x, cur + x)`, затем `best = max(best, cur)`.",ka:"ყოველი შემდეგი `x`-ისთვის: `cur = max(x, cur + x)`, შემდეგ `best = max(best, cur)`."}],solution:{code:`def max_subarray(a):
    cur = best = a[0]
    for x in a[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best
`,explain:{en:`A run that ends at x either is x alone or extends the best run that ended just before. Keeping only that one number is dynamic programming with a table of size one, and best remembers the largest value it ever took.`,ru:`Отрезок, заканчивающийся на x, — это либо одно x, либо продолжение лучшего отрезка, закончившегося перед ним. Хранить только это число — динамическое программирование с таблицей размера один, а best помнит наибольшее его значение.`,ka:`x-ზე დამთავრებული მონაკვეთი ან მხოლოდ x-ია, ან მის წინ დამთავრებული საუკეთესო მონაკვეთის გაგრძელება. მხოლოდ ამ ერთი რიცხვის შენახვა დინამიკური დაპროგრამებაა ერთი ზომის ცხრილით, best კი მის უდიდეს მნიშვნელობას იმახსოვრებს.`},bigO:`O(n)`},classic:`kadane`},{id:`find-all`,topic:`strings`,difficulty:3,title:{en:`Find every occurrence`,ru:`Найти все вхождения`,ka:`ყველა შესვლის პოვნა`},statement:{en:"Return the list of every index `i` where `pat` occurs in `text`, overlaps included. `pat` is not empty.\n\nWrite Knuth–Morris–Pratt: build the prefix table for `pat`, then read `text` once. `find`, `rfind`, `startswith` and the `re` module are not allowed.",ru:"Верните список всех индексов `i`, где `pat` встречается в `text`, включая перекрывающиеся. `pat` не пустой.\n\nНапишите Кнута–Морриса–Пратта: постройте префикс-таблицу для `pat`, затем прочитайте `text` один раз. `find`, `rfind`, `startswith` и модуль `re` использовать нельзя.",ka:"დააბრუნეთ ყველა ინდექსის `i` სია, სადაც `pat` გვხვდება `text`-ში, გადაფარულების ჩათვლით. `pat` ცარიელი არ არის.\n\nდაწერეთ კნუტ–მორის–პრატი: ააგეთ პრეფიქსების ცხრილი `pat`-ისთვის, შემდეგ `text` ერთხელ წაიკითხეთ. `find`, `rfind`, `startswith` და `re` მოდული აკრძალულია."},fn:`find_all`,signature:`find_all(text: str, pat: str) -> list[int]`,starter:`def find_all(text, pat):
    fail = [0] * len(pat)  # fail[i]: longest proper prefix of pat that ends at i
    hits = []
    return hits
`,examples:[0,1],tests:[{args:`'abababa', 'aba'`,expected:`[0, 2, 4]`},{args:`'aaaa', 'aa'`,expected:`[0, 1, 2]`},{args:`'abc', 'd'`,expected:`[]`},{args:`'ABABDABACDABABCABAB', 'ABABCABAB'`,expected:`[10]`},{args:`'a', 'a'`,expected:`[0]`},{args:`'ab', 'abc'`,expected:`[]`},{args:`'aabaacaabaa', 'aabaa'`,expected:`[0, 6]`}],forbid:[`find`,`rfind`,`finditer`,`startswith`,`re`],hints:[{en:"Prefix table: walk `i` from 1 with `k = 0`. While `k > 0` and `pat[i] != pat[k]`, set `k = fail[k - 1]`. If they are equal, `k += 1`. Then `fail[i] = k`.",ru:"Префикс-таблица: ведите `i` от 1 с `k = 0`. Пока `k > 0` и `pat[i] != pat[k]`, делайте `k = fail[k - 1]`. Если символы равны, `k += 1`. Затем `fail[i] = k`.",ka:"პრეფიქსების ცხრილი: `i` წაიყვანეთ 1-დან, `k = 0`-ით. სანამ `k > 0` და `pat[i] != pat[k]`, გააკეთეთ `k = fail[k - 1]`. თუ სიმბოლოები ტოლია, `k += 1`. შემდეგ `fail[i] = k`."},{en:"The search is the same loop over `text`. When `k` reaches `len(pat)`, record `i - len(pat) + 1` and set `k = fail[k - 1]` to keep overlapping matches.",ru:"Поиск — тот же цикл, но по `text`. Когда `k` дошло до `len(pat)`, запишите `i - len(pat) + 1` и сделайте `k = fail[k - 1]`, чтобы не потерять перекрывающиеся совпадения.",ka:"ძებნა იგივე ციკლია, ოღონდ `text`-ზე. როცა `k` `len(pat)`-ს მიაღწევს, ჩაწერეთ `i - len(pat) + 1` და გააკეთეთ `k = fail[k - 1]`, რომ გადაფარული დამთხვევები არ დაკარგოთ."}],solution:{code:`def find_all(text, pat):
    fail = [0] * len(pat)
    k = 0
    for i in range(1, len(pat)):
        while k > 0 and pat[i] != pat[k]:
            k = fail[k - 1]
        if pat[i] == pat[k]:
            k += 1
        fail[i] = k
    hits = []
    k = 0
    for i, ch in enumerate(text):
        while k > 0 and ch != pat[k]:
            k = fail[k - 1]
        if ch == pat[k]:
            k += 1
        if k == len(pat):
            hits.append(i - len(pat) + 1)
            k = fail[k - 1]
    return hits
`,explain:{en:`k only grows by one per character and every fallback makes it smaller, so the inner loops do at most as much work as the outer ones. Both phases are linear and the text is read exactly once: O(n + m).`,ru:`k растёт не больше чем на один за символ, а каждый откат его уменьшает, поэтому внутренние циклы делают не больше работы, чем внешние. Обе фазы линейны, а текст читается ровно один раз: O(n + m).`,ka:`k თითო სიმბოლოზე მაქსიმუმ ერთით იზრდება, ყოველი უკან დახევა კი ამცირებს, ამიტომ შიდა ციკლები გარე ციკლებზე მეტ სამუშაოს არ აკეთებენ. ორივე ფაზა წრფივია, ტექსტი კი ზუსტად ერთხელ იკითხება: O(n + m).`},bigO:`O(n + m)`},classic:`kmp`},{id:`line-points`,topic:`lists`,difficulty:2,title:{en:`Draw a line in pixels`,ru:`Нарисовать прямую пикселями`,ka:`წრფის დახატვა პიქსელებით`},statement:{en:"Return the pixels of the segment from `(x0, y0)` to `(x1, y1)` as a list of tuples, both ends included, using integers only (Bresenham).\n\nUse the all-direction rule: `dx = abs(x1 - x0)`, `dy = -abs(y1 - y0)`, `err = dx + dy`. At each pixel let `e2 = 2 * err`; if `e2 >= dy`, step x and add `dy` to `err`; if `e2 <= dx`, step y and add `dx` to `err`.",ru:"Верните пиксели отрезка от `(x0, y0)` до `(x1, y1)` списком кортежей, включая оба конца, используя только целые числа (Брезенхэм).\n\nИспользуйте правило для всех направлений: `dx = abs(x1 - x0)`, `dy = -abs(y1 - y0)`, `err = dx + dy`. На каждом пикселе пусть `e2 = 2 * err`; если `e2 >= dy`, сделайте шаг по x и прибавьте `dy` к `err`; если `e2 <= dx`, сделайте шаг по y и прибавьте `dx` к `err`.",ka:"დააბრუნეთ მონაკვეთის პიქსელები `(x0, y0)`-დან `(x1, y1)`-მდე კორტეჟების სიად, ორივე ბოლოს ჩათვლით, მხოლოდ მთელი რიცხვებით (ბრეზენჰემი).\n\nგამოიყენეთ წესი ყველა მიმართულებისთვის: `dx = abs(x1 - x0)`, `dy = -abs(y1 - y0)`, `err = dx + dy`. ყოველ პიქსელზე ვთქვათ `e2 = 2 * err`; თუ `e2 >= dy`, გადადგით ნაბიჯი x-ზე და `err`-ს დაუმატეთ `dy`; თუ `e2 <= dx`, გადადგით ნაბიჯი y-ზე და `err`-ს დაუმატეთ `dx`."},fn:`line_points`,signature:`line_points(x0: int, y0: int, x1: int, y1: int) -> list[tuple[int, int]]`,starter:`def line_points(x0, y0, x1, y1):
    dx, dy = abs(x1 - x0), -abs(y1 - y0)
    sx = 1 if x0 < x1 else -1
    sy = 1 if y0 < y1 else -1
    err = dx + dy
    points = []
    return points
`,examples:[0,4],tests:[{args:`0, 0, 5, 2`,expected:`[(0, 0), (1, 0), (2, 1), (3, 1), (4, 2), (5, 2)]`},{args:`0, 0, 0, 3`,expected:`[(0, 0), (0, 1), (0, 2), (0, 3)]`},{args:`2, 2, 2, 2`,expected:`[(2, 2)]`},{args:`0, 0, 3, 3`,expected:`[(0, 0), (1, 1), (2, 2), (3, 3)]`},{args:`5, 1, 0, 3`,expected:`[(5, 1), (4, 1), (3, 2), (2, 2), (1, 3), (0, 3)]`},{args:`1, 4, 3, -1`,expected:`[(1, 4), (1, 3), (2, 2), (2, 1), (3, 0), (3, -1)]`}],hints:[{en:"Loop forever: append `(x0, y0)`, and return as soon as it equals `(x1, y1)`. Move `x0` and `y0` themselves.",ru:"Бесконечный цикл: добавьте `(x0, y0)` и сразу верните результат, если это `(x1, y1)`. Двигайте сами `x0` и `y0`.",ka:"უსასრულო ციკლი: დაამატეთ `(x0, y0)` და მაშინვე დააბრუნეთ შედეგი, თუ ეს `(x1, y1)`-ა. თავად `x0` და `y0` გადააადგილეთ."},{en:"Compute `e2` once, before either test. Both tests may be true, and then the pixel moves diagonally.",ru:"Вычислите `e2` один раз, до обеих проверок. Обе проверки могут быть верны — тогда пиксель сдвигается по диагонали.",ka:"`e2` ერთხელ გამოთვალეთ, ორივე შემოწმებამდე. ორივე შემოწმება შეიძლება ჭეშმარიტი იყოს — მაშინ პიქსელი დიაგონალზე გადაინაცვლებს."}],solution:{code:`def line_points(x0, y0, x1, y1):
    dx, dy = abs(x1 - x0), -abs(y1 - y0)
    sx = 1 if x0 < x1 else -1
    sy = 1 if y0 < y1 else -1
    err = dx + dy
    points = []
    while True:
        points.append((x0, y0))
        if x0 == x1 and y0 == y1:
            return points
        e2 = 2 * err
        if e2 >= dy:
            err += dy
            x0 += sx
        if e2 <= dx:
            err += dx
            y0 += sy
`,explain:{en:`err tracks, in whole numbers, how far the current pixel is from the true line, scaled so that no fractions appear. Comparing 2·err with dx and dy decides which neighbour lies closer. The line has max(dx, |dy|) + 1 pixels and each costs a few additions.`,ru:`err в целых числах отслеживает, насколько текущий пиксель далёк от настоящей прямой, — с масштабом, при котором не появляется дробей. Сравнение 2·err с dx и dy решает, какой сосед ближе. В прямой max(dx, |dy|) + 1 пикселей, и каждый стоит пару сложений.`,ka:`err მთელი რიცხვებით აკვირდება, რამდენად შორსაა მიმდინარე პიქსელი ნამდვილი წრფისგან, ისეთი მასშტაბით, რომ წილადები არ ჩნდება. 2·err-ის შედარება dx-სა და dy-სთან წყვეტს, რომელი მეზობელია უფრო ახლოს. წრფეს max(dx, |dy|) + 1 პიქსელი აქვს და თითოეული რამდენიმე შეკრება ღირს.`},bigO:`O(max(dx, dy))`},classic:`bresenham`}],r=[{id:`sum-digits`,topic:`basics`,difficulty:1,title:{en:`Sum of digits`,ru:`Сумма цифр`,ka:`ციფრების ჯამი`},statement:{en:"Return the sum of the digits of a whole number `n >= 0`. For `2024` that is `2 + 0 + 2 + 4 = 8`.\n\nWork with numbers: `n % 10` is the last digit and `n // 10` drops it.",ru:"Верните сумму цифр целого числа `n >= 0`. Для `2024` это `2 + 0 + 2 + 4 = 8`.\n\nРаботайте с числами: `n % 10` — последняя цифра, а `n // 10` её отбрасывает.",ka:"დააბრუნეთ მთელი რიცხვის `n >= 0` ციფრების ჯამი. `2024`-ისთვის ეს არის `2 + 0 + 2 + 4 = 8`.\n\nიმუშავეთ რიცხვებით: `n % 10` ბოლო ციფრია, `n // 10` კი მას აგდებს."},fn:`sum_digits`,signature:`sum_digits(n: int) -> int`,starter:`def sum_digits(n):
    total = 0
    return total
`,examples:[0,1],tests:[{args:`2024`,expected:`8`},{args:`0`,expected:`0`},{args:`7`,expected:`7`},{args:`99999`,expected:`45`},{args:`1000000`,expected:`1`},{args:`123456789`,expected:`45`}],hints:[{en:"Loop while `n > 0`: add `n % 10` to the total, then `n //= 10`.",ru:"Повторяйте, пока `n > 0`: прибавьте `n % 10` к сумме, затем `n //= 10`.",ka:"გაიმეორეთ, სანამ `n > 0`: ჯამს დაუმატეთ `n % 10`, შემდეგ `n //= 10`."},{en:"For `n = 0` the loop never runs, and the answer `0` is already right.",ru:"При `n = 0` цикл не выполнится ни разу, и ответ `0` уже верный.",ka:"`n = 0`-ისთვის ციკლი არც ერთხელ არ შესრულდება და პასუხი `0` უკვე სწორია."}],solution:{code:`def sum_digits(n):
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    return total
`,explain:{en:`Each pass peels off the last digit, so the loop runs once per digit: about log₁₀ n times.`,ru:`Каждый проход отрывает последнюю цифру, поэтому цикл выполняется по разу на цифру — около log₁₀ n раз.`,ka:`ყოველი გავლა ბოლო ციფრს აცლის, ამიტომ ციკლი თითო ციფრზე ერთხელ სრულდება — დაახლოებით log₁₀ n-ჯერ.`},bigO:`O(log n)`}},{id:`fizzbuzz`,topic:`basics`,difficulty:1,title:{en:`FizzBuzz`,ru:`FizzBuzz (физз-базз)`,ka:`FizzBuzz (ფიზ-ბაზი)`},statement:{en:'Return a list of strings for the numbers `1 … n`: `"Fizz"` for multiples of 3, `"Buzz"` for multiples of 5, `"FizzBuzz"` for multiples of both, and the number itself as a string otherwise.',ru:'Верните список строк для чисел `1 … n`: `"Fizz"` для кратных 3, `"Buzz"` для кратных 5, `"FizzBuzz"` для кратных обоим и само число строкой в остальных случаях.',ka:'დააბრუნეთ სტრიქონების სია რიცხვებისთვის `1 … n`: `"Fizz"` 3-ის ჯერადებისთვის, `"Buzz"` 5-ის ჯერადებისთვის, `"FizzBuzz"` ორივეს ჯერადებისთვის, სხვა შემთხვევაში კი თავად რიცხვი სტრიქონად.'},fn:`fizzbuzz`,signature:`fizzbuzz(n: int) -> list[str]`,starter:`def fizzbuzz(n):
    out = []
    return out
`,examples:[0,3],tests:[{args:`5`,expected:`['1', '2', 'Fizz', '4', 'Buzz']`},{args:`1`,expected:`['1']`},{args:`0`,expected:`[]`},{args:`15`,expected:`['1', '2', 'Fizz', '4', 'Buzz', 'Fizz', '7', '8', 'Fizz', 'Buzz', '11', 'Fizz', '13', '14', 'FizzBuzz']`},{args:`16`,expected:`['1', '2', 'Fizz', '4', 'Buzz', 'Fizz', '7', '8', 'Fizz', 'Buzz', '11', 'Fizz', '13', '14', 'FizzBuzz', '16']`}],hints:[{en:"`i % 3 == 0` means i divides by 3. Use `range(1, n + 1)` to include `n`.",ru:"`i % 3 == 0` значит, что i делится на 3. Используйте `range(1, n + 1)`, чтобы включить `n`.",ka:"`i % 3 == 0` ნიშნავს, რომ i იყოფა 3-ზე. `n`-ის ჩასართავად გამოიყენეთ `range(1, n + 1)`."},{en:`Check 15 first: a number like 15 is also a multiple of 3, and the first matching branch wins.`,ru:`Сначала проверяйте 15: число вроде 15 тоже кратно 3, а срабатывает первая подходящая ветка.`,ka:`ჯერ 15 შეამოწმეთ: 15-ის მსგავსი რიცხვი 3-ის ჯერადიცაა, ხოლო პირველი შესაფერისი განშტოება სრულდება.`}],solution:{code:`def fizzbuzz(n):
    out = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            out.append("FizzBuzz")
        elif i % 3 == 0:
            out.append("Fizz")
        elif i % 5 == 0:
            out.append("Buzz")
        else:
            out.append(str(i))
    return out
`,explain:{en:`Multiples of both 3 and 5 are exactly the multiples of 15, so testing 15 first gives each number exactly one label.`,ru:`Числа, кратные и 3, и 5, — это ровно кратные 15, поэтому проверка 15 первой даёт каждому числу ровно одну метку.`,ka:`3-ისა და 5-ის ერთდროული ჯერადები ზუსტად 15-ის ჯერადებია, ამიტომ 15-ის პირველად შემოწმება ყოველ რიცხვს ზუსტად ერთ ნიშნულს აძლევს.`},bigO:`O(n)`}},{id:`is-prime`,topic:`basics`,difficulty:1,title:{en:`Is it prime?`,ru:`Простое ли число?`,ka:`მარტივია თუ არა?`},statement:{en:"Return `True` if `n` is prime (it has exactly two divisors: 1 and itself), otherwise `False`. Numbers below 2 are not prime.\n\nYou only need to try divisors up to √n: if `n = a · b` with `a <= b`, then `a * a <= n`.",ru:"Верните `True`, если `n` простое (у него ровно два делителя: 1 и само число), иначе `False`. Числа меньше 2 не простые.\n\nДелители достаточно перебирать до √n: если `n = a · b` и `a <= b`, то `a * a <= n`.",ka:"დააბრუნეთ `True`, თუ `n` მარტივია (აქვს ზუსტად ორი გამყოფი: 1 და თავად), წინააღმდეგ შემთხვევაში `False`. 2-ზე ნაკლები რიცხვები მარტივი არ არის.\n\nგამყოფების გადარჩევა √n-მდე საკმარისია: თუ `n = a · b` და `a <= b`, მაშინ `a * a <= n`."},fn:`is_prime`,signature:`is_prime(n: int) -> bool`,starter:`def is_prime(n):
    return False
`,examples:[0,4],tests:[{args:`7`,expected:`True`},{args:`1`,expected:`False`},{args:`2`,expected:`True`},{args:`9`,expected:`False`},{args:`97`,expected:`True`},{args:`221`,expected:`False`},{args:`1000003`,expected:`True`},{args:`999999000001`,expected:`True`}],hints:[{en:"Handle `n < 2` first, then try `d = 2, 3, 4, …` while `d * d <= n`.",ru:"Сначала обработайте `n < 2`, затем пробуйте `d = 2, 3, 4, …`, пока `d * d <= n`.",ka:"ჯერ დაამუშავეთ `n < 2`, შემდეგ სცადეთ `d = 2, 3, 4, …`, სანამ `d * d <= n`."},{en:"If any `n % d == 0`, return `False` at once. If the loop ends, `n` is prime.",ru:"Если `n % d == 0` хоть раз, сразу верните `False`. Если цикл закончился, `n` простое.",ka:"თუ ერთხელ მაინც `n % d == 0`, მაშინვე დააბრუნეთ `False`. თუ ციკლი დასრულდა, `n` მარტივია."}],solution:{code:`def is_prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True
`,explain:{en:`Divisors come in pairs a · b = n, and the smaller one of each pair is at most √n. Finding none up to √n means there is none at all, which turns a million checks into a thousand.`,ru:`Делители идут парами a · b = n, и меньший из пары не больше √n. Если до √n делителей нет, их нет вовсе, — так миллион проверок превращается в тысячу.`,ka:`გამყოფები წყვილებად მოდის a · b = n, და წყვილის უმცირესი √n-ს არ აღემატება. თუ √n-მდე გამყოფი არ არის, საერთოდ არ არის — ასე მილიონი შემოწმება ათასად იქცევა.`},bigO:`O(√n)`}},{id:`count-vowels`,topic:`strings`,difficulty:1,title:{en:`Count the vowels`,ru:`Посчитайте гласные`,ka:`ხმოვნების დათვლა`},statement:{en:"Return how many vowels `a e i o u` are in the English text `s`. Capital letters count too.",ru:"Верните, сколько гласных `a e i o u` в английском тексте `s`. Заглавные буквы тоже считаются.",ka:"დააბრუნეთ, რამდენი ხმოვანია `a e i o u` ინგლისურ ტექსტში `s`. დიდი ასოებიც ითვლება."},fn:`count_vowels`,signature:`count_vowels(s: str) -> int`,starter:`def count_vowels(s):
    count = 0
    return count
`,examples:[0,2],tests:[{args:`'Hello World'`,expected:`3`},{args:`''`,expected:`0`},{args:`'rhythm'`,expected:`0`},{args:`'AEIOU aeiou'`,expected:`10`},{args:`'Programming in Python is fun!'`,expected:`7`}],hints:[{en:"`s.lower()` turns capitals into small letters, so you only check one set.",ru:"`s.lower()` превращает заглавные в строчные, и проверять нужно только один набор.",ka:"`s.lower()` დიდ ასოებს პატარად აქცევს და მხოლოდ ერთი ნაკრების შემოწმებაა საჭირო."},{en:'`ch in "aeiou"` is `True` when the letter is a vowel.',ru:'`ch in "aeiou"` равно `True`, когда буква гласная.',ka:'`ch in "aeiou"` არის `True`, როცა ასო ხმოვანია.'}],solution:{code:`def count_vowels(s):
    count = 0
    for ch in s.lower():
        if ch in "aeiou":
            count += 1
    return count
`,explain:{en:`One pass over the text with a constant-size membership test per character.`,ru:`Один проход по тексту и проверка принадлежности постоянного размера на каждый символ.`,ka:`ტექსტზე ერთი გავლა და მუდმივი ზომის შემოწმება ყოველ სიმბოლოზე.`},bigO:`O(n)`}},{id:`reverse-words`,topic:`strings`,difficulty:1,title:{en:`Reverse the words`,ru:`Слова задом наперёд`,ka:`სიტყვები უკუღმა`},statement:{en:"Return the words of `s` in reverse order, joined with single spaces. Extra spaces in the input are ignored.",ru:"Верните слова строки `s` в обратном порядке через один пробел. Лишние пробелы во входе игнорируются.",ka:"დააბრუნეთ `s`-ის სიტყვები შებრუნებული რიგით, ერთი ჰარით გაყოფილი. შემავალში ზედმეტი ჰარები იგნორირდება."},fn:`reverse_words`,signature:`reverse_words(s: str) -> str`,starter:`def reverse_words(s):
    return s
`,examples:[0,3],tests:[{args:`'the sky is blue'`,expected:`'blue is sky the'`},{args:`'hello'`,expected:`'hello'`},{args:`''`,expected:`''`},{args:`'  many   spaces here  '`,expected:`'here spaces many'`},{args:`'a b c d e'`,expected:`'e d c b a'`}],hints:[{en:"`s.split()` with no arguments splits on any run of spaces and drops empty pieces.",ru:"`s.split()` без аргументов делит по любым группам пробелов и выбрасывает пустые куски.",ka:"`s.split()` არგუმენტების გარეშე ყოფს ჰარების ნებისმიერ ჯგუფზე და ცარიელ ნაწილებს აგდებს."},{en:'`words[::-1]` is the list reversed, and `" ".join(...)` glues it back.',ru:'`words[::-1]` — список задом наперёд, а `" ".join(...)` склеивает его обратно.',ka:'`words[::-1]` შებრუნებული სიაა, `" ".join(...)` კი მას უკან აწებებს.'}],solution:{code:`def reverse_words(s):
    words = s.split()
    return " ".join(words[::-1])
`,explain:{en:`split, reverse and join each walk the text once.`,ru:`split, разворот и join проходят текст по одному разу.`,ka:`split, შებრუნება და join ტექსტს თითო ჯერ გადიან.`},bigO:`O(n)`}},{id:`caesar`,topic:`strings`,difficulty:1,title:{en:`Caesar cipher`,ru:`Шифр Цезаря`,ka:`კეისრის შიფრი`},statement:{en:"Shift every small English letter of `text` forward by `shift` places in the alphabet, wrapping from `z` back to `a`. Other characters stay as they are. A negative shift moves backwards.",ru:"Сдвиньте каждую строчную английскую букву в `text` вперёд на `shift` позиций по алфавиту, после `z` снова идёт `a`. Остальные символы не меняются. Отрицательный сдвиг двигает назад.",ka:"`text`-ის ყოველი პატარა ინგლისური ასო ანბანში `shift` პოზიციით წინ გადაწიეთ; `z`-ის შემდეგ ისევ `a` მოდის. სხვა სიმბოლოები არ იცვლება. უარყოფითი წანაცვლება უკან აწევს."},fn:`caesar`,signature:`caesar(text: str, shift: int) -> str`,starter:`def caesar(text, shift):
    out = []
    return "".join(out)
`,examples:[0,1],tests:[{args:`'abc', 1`,expected:`'bcd'`},{args:`'xyz', 3`,expected:`'abc'`},{args:`'hello, world!', 13`,expected:`'uryyb, jbeyq!'`},{args:`'uryyb', -13`,expected:`'hello'`},{args:`'', 5`,expected:`''`},{args:`'zebra', 52`,expected:`'zebra'`}],hints:[{en:'`ord(ch) - ord("a")` gives the letter\'s place 0…25, and `chr(ord("a") + k)` turns a place back into a letter.',ru:'`ord(ch) - ord("a")` даёт место буквы 0…25, а `chr(ord("a") + k)` превращает место обратно в букву.',ka:'`ord(ch) - ord("a")` ასოს ადგილს 0…25 იძლევა, `chr(ord("a") + k)` კი ადგილს ისევ ასოდ აქცევს.'},{en:"`% 26` wraps around, and in Python it also works for negative shifts.",ru:"`% 26` заворачивает по кругу, и в Python он работает и для отрицательных сдвигов.",ka:"`% 26` წრეზე აბრუნებს და Python-ში უარყოფითი წანაცვლებისთვისაც მუშაობს."}],solution:{code:`def caesar(text, shift):
    out = []
    for ch in text:
        if "a" <= ch <= "z":
            k = (ord(ch) - ord("a") + shift) % 26
            out.append(chr(ord("a") + k))
        else:
            out.append(ch)
    return "".join(out)
`,explain:{en:`Julius Caesar used a shift of 3. With only 25 possible keys the cipher falls to trying them all, which is why it is a lesson in modular arithmetic, not in security.`,ru:`Юлий Цезарь использовал сдвиг 3. Ключей всего 25, поэтому шифр ломается простым перебором — это урок модульной арифметики, а не безопасности.`,ka:`იულიუს კეისარი 3-ით წანაცვლებას იყენებდა. სულ 25 გასაღებია, ამიტომ შიფრი უბრალო გადარჩევით ტყდება — ეს მოდულარული არითმეტიკის გაკვეთილია და არა უსაფრთხოების.`},bigO:`O(n)`}},{id:`find-max`,topic:`lists`,difficulty:1,title:{en:`The largest number`,ru:`Наибольшее число`,ka:`უდიდესი რიცხვი`},statement:{en:"Return the largest number in a non-empty list `a`. The built-ins `max`, `sorted` and `sort` are switched off: walk the list yourself and remember the best value so far.",ru:"Верните наибольшее число непустого списка `a`. Встроенные `max`, `sorted` и `sort` отключены: пройдите по списку сами и запоминайте лучшее значение на данный момент.",ka:"დააბრუნეთ არაცარიელი სიის `a` უდიდესი რიცხვი. ჩაშენებული `max`, `sorted` და `sort` გამორთულია: თავად გაიარეთ სია და დაიმახსოვრეთ აქამდე საუკეთესო მნიშვნელობა."},fn:`find_max`,signature:`find_max(a: list[int]) -> int`,starter:`def find_max(a):
    best = 0
    return best
`,examples:[0,2],tests:[{args:`[3, 9, 2, 7]`,expected:`9`},{args:`[5]`,expected:`5`},{args:`[-4, -2, -9]`,expected:`-2`},{args:`[1, 1, 1]`,expected:`1`},{args:`[0, 100, 50, 100, 3]`,expected:`100`}],forbid:[`max`,`sorted`,`sort`],hints:[{en:"Start with `best = a[0]`, not `0`: every number might be negative.",ru:"Начните с `best = a[0]`, а не с `0`: все числа могут быть отрицательными.",ka:"დაიწყეთ `best = a[0]`-ით და არა `0`-ით: ყველა რიცხვი შეიძლება უარყოფითი იყოს."},{en:"For every `x`, if `x > best`, set `best = x`.",ru:"Для каждого `x`: если `x > best`, присвойте `best = x`.",ka:"ყოველი `x`-ისთვის: თუ `x > best`, მიანიჭეთ `best = x`."}],solution:{code:`def find_max(a):
    best = a[0]
    for x in a:
        if x > best:
            best = x
    return best
`,explain:{en:`After looking at the first k numbers, best holds the largest of them. That stays true at every step, so at the end it is the largest of all.`,ru:`После первых k чисел в best лежит наибольшее из них. Это верно на каждом шаге, поэтому в конце это наибольшее из всех.`,ka:`პირველი k რიცხვის შემდეგ best-ში მათგან უდიდესია. ეს ყოველ ნაბიჯზე მართალია, ამიტომ ბოლოს ეს ყველაზე უდიდესია.`},bigO:`O(n)`}},{id:`unique-in-order`,topic:`lists`,difficulty:1,title:{en:`Remove duplicates`,ru:`Убрать повторы`,ka:`გამეორებების მოცილება`},statement:{en:"Return the list `a` without repeated values, keeping the first copy of each value in its original order.",ru:"Верните список `a` без повторяющихся значений, оставив первую копию каждого значения в исходном порядке.",ka:"დააბრუნეთ სია `a` გამეორებადი მნიშვნელობების გარეშე, თითოეულის პირველი ასლი თავდაპირველი რიგით დატოვეთ."},fn:`unique`,signature:`unique(a: list) -> list`,starter:`def unique(a):
    out = []
    return out
`,examples:[0,3],tests:[{args:`[3, 1, 3, 2, 1]`,expected:`[3, 1, 2]`},{args:`[]`,expected:`[]`},{args:`[7, 7, 7]`,expected:`[7]`},{args:`['b', 'a', 'b', 'c']`,expected:`['b', 'a', 'c']`},{args:`[1, 2, 3]`,expected:`[1, 2, 3]`}],hints:[{en:"Keep a set `seen` of values you have already taken.",ru:"Храните множество `seen` уже взятых значений.",ka:"შეინახეთ უკვე აღებული მნიშვნელობების სიმრავლე `seen`."},{en:"`list(set(a))` loses the order, so walk the list and append only unseen values.",ru:"`list(set(a))` теряет порядок, поэтому идите по списку и добавляйте только новые значения.",ka:"`list(set(a))` რიგს კარგავს, ამიტომ სია გაიარეთ და მხოლოდ ახალი მნიშვნელობები დაამატეთ."}],solution:{code:`def unique(a):
    seen = set()
    out = []
    for x in a:
        if x not in seen:
            seen.add(x)
            out.append(x)
    return out
`,explain:{en:'A set answers "have I seen x?" in constant time on average, so one pass is enough. Checking `x in out` on the list instead would be O(n²).',ru:"Множество отвечает на «видел ли я x?» в среднем за постоянное время, поэтому хватает одного прохода. Проверка `x in out` по списку дала бы O(n²).",ka:"სიმრავლე კითხვას „ვნახე თუ არა x?“ საშუალოდ მუდმივ დროში პასუხობს, ამიტომ ერთი გავლა საკმარისია. სიაში `x in out` შემოწმება O(n²) იქნებოდა."},bigO:`O(n)`}},{id:`running-total`,topic:`lists`,difficulty:1,title:{en:`Running total`,ru:`Нарастающий итог`,ka:`მზარდი ჯამი`},statement:{en:"Return a list where position `i` holds the sum `a[0] + … + a[i]`. These prefix sums let you get the sum of any slice with one subtraction.",ru:"Верните список, где на позиции `i` стоит сумма `a[0] + … + a[i]`. Такие префиксные суммы позволяют получить сумму любого отрезка одним вычитанием.",ka:"დააბრუნეთ სია, სადაც `i` პოზიციაზე დგას ჯამი `a[0] + … + a[i]`. ასეთი პრეფიქსული ჯამებით ნებისმიერი მონაკვეთის ჯამი ერთი გამოკლებით მიიღება."},fn:`running_total`,signature:`running_total(a: list[int]) -> list[int]`,starter:`def running_total(a):
    out = []
    return out
`,examples:[0,3],tests:[{args:`[1, 2, 3, 4]`,expected:`[1, 3, 6, 10]`},{args:`[]`,expected:`[]`},{args:`[5]`,expected:`[5]`},{args:`[3, -1, -2, 10]`,expected:`[3, 2, 0, 10]`},{args:`[0, 0, 0]`,expected:`[0, 0, 0]`}],hints:[{en:"Keep one variable `total` and add each `x` to it.",ru:"Держите одну переменную `total` и прибавляйте к ней каждый `x`.",ka:"შეინახეთ ერთი ცვლადი `total` და ყოველი `x` მას დაუმატეთ."},{en:"Append `total` after each addition.",ru:"Добавляйте `total` в список после каждого сложения.",ka:"ყოველი მიმატების შემდეგ სიას `total` დაუმატეთ."}],solution:{code:`def running_total(a):
    out = []
    total = 0
    for x in a:
        total += x
        out.append(total)
    return out
`,explain:{en:`Re-adding from the start for each position costs O(n²); carrying the total forward costs one addition per item.`,ru:`Складывать заново с начала для каждой позиции — O(n²); перенос суммы вперёд стоит одно сложение на элемент.`,ka:`ყოველი პოზიციისთვის თავიდან შეკრება O(n²)-ია; ჯამის წინ გადატანა თითო ელემენტზე ერთი მიმატება ღირს.`},bigO:`O(n)`}},{id:`word-count`,topic:`dicts`,difficulty:1,title:{en:`Count the words`,ru:`Посчитайте слова`,ka:`სიტყვების დათვლა`},statement:{en:"Return a dictionary that maps each word of `text` to how many times it appears. Words are separated by spaces and compared in lower case.",ru:"Верните словарь, который сопоставляет каждому слову `text` число его появлений. Слова разделены пробелами и сравниваются в нижнем регистре.",ka:"დააბრუნეთ ლექსიკონი, რომელიც `text`-ის ყოველ სიტყვას მისი გამოჩენის რაოდენობას უსაბამებს. სიტყვები ჰარებით არის გაყოფილი და პატარა ასოებით დარდება."},fn:`word_count`,signature:`word_count(text: str) -> dict[str, int]`,starter:`def word_count(text):
    counts = {}
    return counts
`,examples:[0,2],tests:[{args:`'the cat and the hat'`,expected:`{'the': 2, 'cat': 1, 'and': 1, 'hat': 1}`},{args:`''`,expected:`{}`},{args:`'Go go GO'`,expected:`{'go': 3}`},{args:`'one'`,expected:`{'one': 1}`},{args:`'a b a c b a'`,expected:`{'a': 3, 'b': 2, 'c': 1}`}],hints:[{en:"`text.lower().split()` gives the words in lower case.",ru:"`text.lower().split()` даёт слова в нижнем регистре.",ka:"`text.lower().split()` სიტყვებს პატარა ასოებით იძლევა."},{en:"`counts.get(word, 0) + 1` works whether or not the word is already in the dictionary.",ru:"`counts.get(word, 0) + 1` работает, есть слово в словаре или нет.",ka:"`counts.get(word, 0) + 1` მუშაობს, სიტყვა ლექსიკონშია თუ არა."}],solution:{code:`def word_count(text):
    counts = {}
    for word in text.lower().split():
        counts[word] = counts.get(word, 0) + 1
    return counts
`,explain:{en:`A dictionary finds a word's counter in constant time on average, so counting takes one pass.`,ru:`Словарь находит счётчик слова в среднем за постоянное время, поэтому подсчёт занимает один проход.`,ka:`ლექსიკონი სიტყვის მთვლელს საშუალოდ მუდმივ დროში პოულობს, ამიტომ დათვლა ერთ გავლას იკავებს.`},bigO:`O(n)`}},{id:`two-sum`,topic:`dicts`,difficulty:2,title:{en:`Two numbers with a sum`,ru:`Два числа с суммой`,ka:`ორი რიცხვი ჯამით`},statement:{en:"Return the positions `[i, j]` with `i < j` of the first pair (smallest `j`) whose values add up to `target`, or `None` if there is no such pair. Do it in one pass with a dictionary instead of trying every pair.",ru:"Верните позиции `[i, j]`, `i < j`, первой пары (с наименьшим `j`), значения которой в сумме дают `target`, или `None`, если такой пары нет. Сделайте это за один проход со словарём вместо перебора всех пар.",ka:"დააბრუნეთ პირველი წყვილის (უმცირესი `j`-ით) პოზიციები `[i, j]`, `i < j`, რომლის მნიშვნელობების ჯამი `target`-ია, ან `None`, თუ ასეთი წყვილი არ არის. ყველა წყვილის გადარჩევის ნაცვლად ერთ გავლაში გააკეთეთ ლექსიკონით."},fn:`two_sum`,signature:`two_sum(a: list[int], target: int) -> list[int] | None`,starter:`def two_sum(a, target):
    where = {}
    return None
`,examples:[0,1,2],tests:[{args:`[2, 7, 11, 15], 9`,expected:`[0, 1]`},{args:`[3, 2, 4], 6`,expected:`[1, 2]`},{args:`[1, 2, 3], 100`,expected:`None`},{args:`[3, 3], 6`,expected:`[0, 1]`},{args:`[], 0`,expected:`None`},{args:`[5, -2, 8, 1, -2], -4`,expected:`[1, 4]`}],hints:[{en:"For each `x` at position `j`, the partner you need is `target - x`.",ru:"Для каждого `x` на позиции `j` нужен партнёр `target - x`.",ka:"ყოველი `x`-ისთვის `j` პოზიციაზე საჭირო პარტნიორია `target - x`."},{en:`Store each value's first position in a dictionary after checking it, so a number cannot pair with itself.`,ru:`Записывайте первую позицию каждого значения в словарь после проверки, чтобы число не составило пару само с собой.`,ka:`ყოველი მნიშვნელობის პირველი პოზიცია ლექსიკონში შემოწმების შემდეგ ჩაწერეთ, რომ რიცხვმა თავის თავთან წყვილი არ შექმნას.`}],solution:{code:`def two_sum(a, target):
    where = {}
    for j, x in enumerate(a):
        need = target - x
        if need in where:
            return [where[need], j]
        if x not in where:
            where[x] = j
    return None
`,explain:{en:`Trying every pair is n²/2 checks. The dictionary remembers what you have seen, so each number asks one constant-time question: has my partner appeared?`,ru:`Перебор всех пар — n²/2 проверок. Словарь помнит увиденное, и каждое число задаёт один вопрос за постоянное время: встречался ли мой партнёр?`,ka:`ყველა წყვილის გადარჩევა n²/2 შემოწმებაა. ლექსიკონს ნანახი ახსოვს და ყოველი რიცხვი მუდმივ დროში ერთ კითხვას სვამს: გამოჩნდა თუ არა ჩემი პარტნიორი?`},bigO:`O(n)`}},{id:`flatten`,topic:`recursion`,difficulty:2,title:{en:`Flatten a nested list`,ru:`Расплющить вложенный список`,ka:`ჩადგმული სიის გაბრტყელება`},statement:{en:`A list may contain numbers and other lists, nested to any depth. Return all the numbers in one flat list, left to right.`,ru:`Список может содержать числа и другие списки любой глубины вложенности. Верните все числа одним плоским списком слева направо.`,ka:`სია შეიძლება შეიცავდეს რიცხვებს და სხვა სიებს, ნებისმიერი სიღრმით ჩადგმულს. დააბრუნეთ ყველა რიცხვი ერთ ბრტყელ სიაში მარცხნიდან მარჯვნივ.`},fn:`flatten`,signature:`flatten(a: list) -> list[int]`,starter:`def flatten(a):
    out = []
    return out
`,examples:[0,2],tests:[{args:`[1, [2, 3], [4, [5, [6]]]]`,expected:`[1, 2, 3, 4, 5, 6]`},{args:`[]`,expected:`[]`},{args:`[[[[]]]]`,expected:`[]`},{args:`[1, 2, 3]`,expected:`[1, 2, 3]`},{args:`[[1], [], [2, [3, []]], 4]`,expected:`[1, 2, 3, 4]`}],hints:[{en:"`isinstance(x, list)` tells a list from a number.",ru:"`isinstance(x, list)` отличает список от числа.",ka:"`isinstance(x, list)` სიას რიცხვისგან არჩევს."},{en:"For a list, call `flatten(x)` and `extend` the result; the call handles any depth inside.",ru:"Для списка вызовите `flatten(x)` и добавьте результат через `extend`; вызов сам разберётся с любой глубиной.",ka:"სიისთვის გამოიძახეთ `flatten(x)` და შედეგი `extend`-ით დაამატეთ; გამოძახება თავად გაუმკლავდება ნებისმიერ სიღრმეს."}],solution:{code:`def flatten(a):
    out = []
    for x in a:
        if isinstance(x, list):
            out.extend(flatten(x))
        else:
            out.append(x)
    return out
`,explain:{en:`The function trusts itself on a smaller piece: each inner list is shorter than the whole, so the recursion always reaches lists of plain numbers.`,ru:`Функция доверяет себе на меньшем куске: каждый внутренний список меньше целого, поэтому рекурсия всегда доходит до списков из одних чисел.`,ka:`ფუნქცია თავის თავს უფრო მცირე ნაწილზე ენდობა: ყოველი შიდა სია მთელზე პატარაა, ამიტომ რეკურსია ყოველთვის მიდის მხოლოდ რიცხვების სიებამდე.`},bigO:`O(total items)`}},{id:`all-permutations`,topic:`recursion`,difficulty:2,title:{en:`All arrangements`,ru:`Все перестановки`,ka:`ყველა გადანაცვლება`},statement:{en:'Return every arrangement of the distinct letters of `s`, as strings in alphabetical order. For `"abc"` there are 3! = 6 of them. `itertools` is switched off: choose the first letter, then arrange the rest recursively.',ru:'Верните все перестановки различных букв строки `s` строками в алфавитном порядке. Для `"abc"` их 3! = 6. `itertools` отключён: выберите первую букву, затем рекурсивно переставьте остальные.',ka:'დააბრუნეთ `s`-ის განსხვავებული ასოების ყველა გადანაცვლება სტრიქონებად ანბანური რიგით. `"abc"`-ისთვის 3! = 6-ია. `itertools` გამორთულია: აირჩიეთ პირველი ასო, შემდეგ დანარჩენები რეკურსიულად გადაანაცვლეთ.'},fn:`permutations`,signature:`permutations(s: str) -> list[str]`,starter:`def permutations(s):
    return [s]
`,examples:[0,3],tests:[{args:`'abc'`,expected:`['abc', 'acb', 'bac', 'bca', 'cab', 'cba']`},{args:`'a'`,expected:`['a']`},{args:`''`,expected:`['']`},{args:`'ba'`,expected:`['ab', 'ba']`},{args:`'dcba'`,expected:`['abcd', 'abdc', 'acbd', 'acdb', 'adbc', 'adcb', 'bacd', 'badc', 'bcad', 'bcda', 'bdac', 'bdca', 'cabd', 'cadb', 'cbad', 'cbda', 'cdab', 'cdba', 'dabc', 'dacb', 'dbac', 'dbca', 'dcab', 'dcba']`}],forbid:[`itertools`],hints:[{en:`A string of length 0 or 1 has exactly one arrangement: itself.`,ru:`У строки длины 0 или 1 ровно одна перестановка — она сама.`,ka:`0 ან 1 სიგრძის სტრიქონს ზუსტად ერთი გადანაცვლება აქვს — თავად.`},{en:"For each position `i`, put `s[i]` first and add it in front of every arrangement of `s[:i] + s[i+1:]`.",ru:"Для каждой позиции `i` поставьте `s[i]` первой и припишите её перед каждой перестановкой `s[:i] + s[i+1:]`.",ka:"ყოველი პოზიციისთვის `i` დასვით `s[i]` პირველად და მიუწერეთ `s[:i] + s[i+1:]`-ის ყოველ გადანაცვლებას წინ."}],solution:{code:`def permutations(s):
    if len(s) <= 1:
        return [s]
    out = []
    for i, ch in enumerate(s):
        for rest in permutations(s[:i] + s[i + 1:]):
            out.append(ch + rest)
    return sorted(out)
`,explain:{en:`n choices for the first letter times (n − 1)! arrangements of the rest gives n! results, and the recursion builds exactly those.`,ru:`n вариантов первой буквы, умноженные на (n − 1)! перестановок остатка, дают n! результатов, и рекурсия строит ровно их.`,ka:`პირველი ასოს n ვარიანტი გამრავლებული დანარჩენის (n − 1)! გადანაცვლებაზე n! შედეგს იძლევა და რეკურსია ზუსტად მათ აგებს.`},bigO:`O(n · n!)`}},{id:`longest-unique`,topic:`strings`,difficulty:2,title:{en:`Longest stretch without repeats`,ru:`Самый длинный отрезок без повторов`,ka:`ყველაზე გრძელი მონაკვეთი გამეორების გარეშე`},statement:{en:'Return the length of the longest substring of `s` in which no character repeats. For `"abcabcbb"` it is `3` (`"abc"`).\n\nUse a sliding window: grow it on the right, and when a repeat enters, move the left edge past the earlier copy.',ru:'Верните длину самой длинной подстроки `s`, в которой ни один символ не повторяется. Для `"abcabcbb"` это `3` (`"abc"`).\n\nИспользуйте скользящее окно: расширяйте его справа, а когда входит повтор, сдвигайте левый край за прежнюю копию.',ka:'დააბრუნეთ `s`-ის ყველაზე გრძელი ქვესტრიქონის სიგრძე, რომელშიც არც ერთი სიმბოლო არ მეორდება. `"abcabcbb"`-ისთვის ეს არის `3` (`"abc"`).\n\nგამოიყენეთ მოცურავე ფანჯარა: გააფართოვეთ მარჯვნიდან, ხოლო როცა გამეორება შემოდის, მარცხენა კიდე წინა ასლს გადააცილეთ.'},fn:`longest_unique`,signature:`longest_unique(s: str) -> int`,starter:`def longest_unique(s):
    last = {}
    best = 0
    return best
`,examples:[0,2,3],tests:[{args:`'abcabcbb'`,expected:`3`},{args:`''`,expected:`0`},{args:`'bbbbb'`,expected:`1`},{args:`'pwwkew'`,expected:`3`},{args:`'abba'`,expected:`2`},{args:`'dvdf'`,expected:`3`},{args:`'abcdefg'`,expected:`7`}],hints:[{en:"Remember in a dictionary `last[ch]` the latest position of each character.",ru:"Запоминайте в словаре `last[ch]` последнюю позицию каждого символа.",ka:"ლექსიკონში `last[ch]` დაიმახსოვრეთ ყოველი სიმბოლოს ბოლო პოზიცია."},{en:"If `ch` was seen at a position `>= left`, jump `left` to that position + 1. The window length is `right - left + 1`.",ru:"Если `ch` встречался на позиции `>= left`, перенесите `left` на эту позицию + 1. Длина окна — `right - left + 1`.",ka:"თუ `ch` შეგხვდათ პოზიციაზე `>= left`, გადაიტანეთ `left` ამ პოზიციაზე + 1. ფანჯრის სიგრძეა `right - left + 1`."}],solution:{code:`def longest_unique(s):
    last = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1
        last[ch] = right
        best = max(best, right - left + 1)
    return best
`,explain:{en:`Both edges only move right, so each character enters and leaves the window at most once: linear time instead of checking every substring.`,ru:`Оба края двигаются только вправо, поэтому каждый символ входит в окно и выходит из него не больше раза: линейное время вместо проверки всех подстрок.`,ka:`ორივე კიდე მხოლოდ მარჯვნივ მოძრაობს, ამიტომ ყოველი სიმბოლო ფანჯარაში შედის და გამოდის მაქსიმუმ ერთხელ: წრფივი დრო ყველა ქვესტრიქონის შემოწმების ნაცვლად.`},bigO:`O(n)`}},{id:`rabbit-pairs`,topic:`basics`,difficulty:1,title:{en:`Fibonacci's rabbits`,ru:`Кролики Фибоначчи`,ka:`ფიბონაჩის კურდღლები`},statement:{en:"In month 1 and month 2 there is 1 pair of rabbits. From then on, each month's count is the sum of the two previous months. Return the number of pairs in month `n` (`n >= 1`).\n\nKeep only the last two numbers: months up to 90 must be instant, and plain recursion would take years.",ru:"В 1-м и 2-м месяце есть 1 пара кроликов. Дальше каждый месяц пар столько, сколько в двух предыдущих месяцах вместе. Верните число пар в месяце `n` (`n >= 1`).\n\nХраните только два последних числа: месяцы до 90 должны считаться мгновенно, а простая рекурсия заняла бы годы.",ka:"1-ელ და მე-2 თვეში 1 წყვილი კურდღელია. შემდეგ ყოველ თვეს იმდენი წყვილია, რამდენიც ორ წინა თვეში ერთად. დააბრუნეთ წყვილების რაოდენობა `n`-ე თვეში (`n >= 1`).\n\nშეინახეთ მხოლოდ ბოლო ორი რიცხვი: 90-მდე თვეები მყისიერად უნდა დაითვალოს, მარტივ რეკურსიას კი წლები დასჭირდებოდა."},fn:`rabbits`,signature:`rabbits(n: int) -> int`,starter:`def rabbits(n):
    a, b = 1, 1
    return 0
`,examples:[2,3],tests:[{args:`1`,expected:`1`},{args:`2`,expected:`1`},{args:`6`,expected:`8`},{args:`12`,expected:`144`},{args:`30`,expected:`832040`},{args:`90`,expected:`2880067194370816120`}],hints:[{en:"Start with `a, b = 1, 1` for months 1 and 2.",ru:"Начните с `a, b = 1, 1` для месяцев 1 и 2.",ka:"დაიწყეთ `a, b = 1, 1`-ით 1-ლი და მე-2 თვეებისთვის."},{en:"Each month: `a, b = b, a + b`. Do that `n - 2` times and return `b`.",ru:"Каждый месяц: `a, b = b, a + b`. Сделайте это `n - 2` раз и верните `b`.",ka:"ყოველ თვეს: `a, b = b, a + b`. გააკეთეთ ეს `n - 2`-ჯერ და დააბრუნეთ `b`."}],solution:{code:`def rabbits(n):
    a, b = 1, 1
    for _ in range(n - 2):
        a, b = b, a + b
    return b
`,explain:{en:`Naive recursion recomputes the same months again and again, about φⁿ calls. Walking forward and keeping two numbers computes each month once.`,ru:`Наивная рекурсия пересчитывает одни и те же месяцы снова и снова — около φⁿ вызовов. Проход вперёд с двумя числами считает каждый месяц один раз.`,ka:`გულუბრყვილო რეკურსია ერთსა და იმავე თვეებს ისევ და ისევ ითვლის — დაახლოებით φⁿ გამოძახება. წინ სვლა ორი რიცხვით ყოველ თვეს ერთხელ ითვლის.`},bigO:`O(n)`},classic:`fibonacci`},{id:`bubble-sort`,topic:`sorting`,difficulty:1,title:{en:`Bubble sort`,ru:`Сортировка пузырьком`,ka:`ბუშტუკოვანი დალაგება`},statement:{en:"Return the numbers of `a` in increasing order using bubble sort: walk through the list swapping neighbours that are in the wrong order, and repeat until a whole pass makes no swap. `sorted` and `sort` are switched off.",ru:"Верните числа `a` по возрастанию с помощью сортировки пузырьком: идите по списку, меняя местами соседей в неправильном порядке, и повторяйте, пока целый проход не обойдётся без обменов. `sorted` и `sort` отключены.",ka:"დააბრუნეთ `a`-ს რიცხვები ზრდადობით ბუშტუკოვანი დალაგებით: გაიარეთ სია, გაცვალეთ არასწორი რიგის მეზობლები და გაიმეორეთ, სანამ მთელი გავლა გაცვლის გარეშე არ ჩაივლის. `sorted` და `sort` გამორთულია."},fn:`bubble_sort`,signature:`bubble_sort(a: list[int]) -> list[int]`,starter:`def bubble_sort(a):
    a = list(a)
    return a
`,examples:[0,3],tests:[{args:`[5, 1, 4, 2, 8]`,expected:`[1, 2, 4, 5, 8]`},{args:`[]`,expected:`[]`},{args:`[1]`,expected:`[1]`},{args:`[3, 3, 1]`,expected:`[1, 3, 3]`},{args:`[-2, 9, 0, -7]`,expected:`[-7, -2, 0, 9]`},{args:`[1, 2, 3, 4]`,expected:`[1, 2, 3, 4]`},{args:`[6, 5, 4, 3, 2, 1]`,expected:`[1, 2, 3, 4, 5, 6]`}],forbid:[`sorted`,`sort`],hints:[{en:"`a[i], a[i + 1] = a[i + 1], a[i]` swaps two neighbours.",ru:"`a[i], a[i + 1] = a[i + 1], a[i]` меняет двух соседей.",ka:"`a[i], a[i + 1] = a[i + 1], a[i]` ორ მეზობელს ცვლის."},{en:"Keep a flag `swapped`; stop when a pass sets no swap. After each pass the largest remaining number is at the end, so the next pass can be one shorter.",ru:"Держите флаг `swapped`; остановитесь, когда проход не сделал ни одного обмена. После каждого прохода наибольшее из оставшихся чисел в конце, поэтому следующий проход может быть на один короче.",ka:"შეინახეთ დროშა `swapped`; გაჩერდით, როცა გავლამ არც ერთი გაცვლა არ გააკეთა. ყოველი გავლის შემდეგ დარჩენილთაგან უდიდესი ბოლოშია, ამიტომ შემდეგი გავლა ერთით მოკლე შეიძლება იყოს."}],solution:{code:`def bubble_sort(a):
    a = list(a)
    n = len(a)
    swapped = True
    while swapped:
        swapped = False
        for i in range(n - 1):
            if a[i] > a[i + 1]:
                a[i], a[i + 1] = a[i + 1], a[i]
                swapped = True
        n -= 1
    return a
`,explain:{en:`Each pass carries the largest unsorted number to its final place, like a bubble rising. n passes of up to n comparisons give O(n²); a sorted list finishes after one pass.`,ru:`Каждый проход доносит наибольшее неотсортированное число до его места, как всплывающий пузырёк. n проходов по n сравнений — O(n²); уже отсортированный список заканчивается за один проход.`,ka:`ყოველი გავლა უდიდეს დაულაგებელ რიცხვს თავის ადგილზე მიაქვს, როგორც ამოსული ბუშტუკი. n გავლა n შედარებით — O(n²); უკვე დალაგებული სია ერთ გავლაში მთავრდება.`},bigO:`O(n²)`},classic:`bubble-sort`},{id:`counting-sort`,topic:`sorting`,difficulty:2,title:{en:`Counting sort`,ru:`Сортировка подсчётом`,ka:`დალაგება დათვლით`},statement:{en:"All numbers in `a` are whole numbers from `0` to `100`. Return them in increasing order without comparing them to each other: count how many times each value occurs, then write the values out in order. `sorted` and `sort` are switched off.",ru:"Все числа в `a` — целые от `0` до `100`. Верните их по возрастанию, не сравнивая друг с другом: посчитайте, сколько раз встречается каждое значение, затем выпишите значения по порядку. `sorted` и `sort` отключены.",ka:"`a`-ში ყველა რიცხვი მთელია `0`-დან `100`-მდე. დააბრუნეთ ისინი ზრდადობით ერთმანეთთან შედარების გარეშე: დაითვალეთ, რამდენჯერ გვხვდება ყოველი მნიშვნელობა, შემდეგ მნიშვნელობები რიგით ამოწერეთ. `sorted` და `sort` გამორთულია."},fn:`counting_sort`,signature:`counting_sort(a: list[int]) -> list[int]`,starter:`def counting_sort(a):
    count = [0] * 101
    out = []
    return out
`,examples:[0,3],tests:[{args:`[4, 2, 2, 8, 3, 3, 1]`,expected:`[1, 2, 2, 3, 3, 4, 8]`},{args:`[]`,expected:`[]`},{args:`[0]`,expected:`[0]`},{args:`[100, 0, 50, 100]`,expected:`[0, 50, 100, 100]`},{args:`[7, 7, 7, 7]`,expected:`[7, 7, 7, 7]`},{args:`[9, 8, 7, 6, 5, 4, 3, 2, 1, 0]`,expected:`[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]`}],forbid:[`sorted`,`sort`],hints:[{en:"`count = [0] * 101`, then `count[x] += 1` for every `x`.",ru:"`count = [0] * 101`, затем `count[x] += 1` для каждого `x`.",ka:"`count = [0] * 101`, შემდეგ `count[x] += 1` ყოველი `x`-ისთვის."},{en:"Walk `value` from 0 to 100 and add it `count[value]` times.",ru:"Пройдите `value` от 0 до 100 и добавьте его `count[value]` раз.",ka:"გაიარეთ `value` 0-დან 100-მდე და დაამატეთ `count[value]`-ჯერ."}],solution:{code:`def counting_sort(a):
    count = [0] * 101
    for x in a:
        count[x] += 1
    out = []
    for value in range(101):
        out.extend([value] * count[value])
    return out
`,explain:{en:`No comparisons at all, so the n log n lower bound for comparison sorts does not apply: the cost is n for counting plus k = 101 for the values.`,ru:`Сравнений нет вовсе, поэтому нижняя граница n log n для сортировок сравнением не действует: стоимость — n на подсчёт плюс k = 101 на значения.`,ka:`შედარება საერთოდ არ არის, ამიტომ შედარებით დალაგების ქვედა ზღვარი n log n არ მოქმედებს: ღირებულებაა n დათვლაზე პლუს k = 101 მნიშვნელობებზე.`},bigO:`O(n + k)`},classic:`counting-sort`},{id:`flood-fill`,topic:`graphs`,difficulty:2,title:{en:`Paint bucket`,ru:`Заливка`,ka:`შევსება`},statement:{en:"`grid` is a picture: a list of rows of colour numbers. Return a new picture where the area around `(r, c)`, all cells of the same colour connected to it up, down, left or right, is painted `color`. This is the paint-bucket tool, and it is depth-first search.",ru:"`grid` — картинка: список строк из номеров цветов. Верните новую картинку, где область вокруг `(r, c)` — все клетки того же цвета, связанные с ней вверх, вниз, влево или вправо, — закрашена цветом `color`. Это инструмент «заливка», и это поиск в глубину.",ka:"`grid` სურათია: ფერების ნომრების სტრიქონების სია. დააბრუნეთ ახალი სურათი, სადაც `(r, c)`-ის გარშემო არე — იმავე ფერის ყველა უჯრა, ზემოთ, ქვემოთ, მარცხნივ ან მარჯვნივ დაკავშირებული — `color`-ით არის შეღებილი. ეს არის „შევსების“ ხელსაწყო და ეს სიღრმეში ძებნაა."},fn:`flood_fill`,signature:`flood_fill(grid: list[list[int]], r: int, c: int, color: int) -> list[list[int]]`,starter:`def flood_fill(grid, r, c, color):
    grid = [row[:] for row in grid]
    return grid
`,examples:[0,3],tests:[{args:`[[1, 1, 0], [1, 0, 0], [1, 1, 1]], 0, 0, 2`,expected:`[[2, 2, 0], [2, 0, 0], [2, 2, 2]]`},{args:`[[0, 0], [0, 0]], 1, 1, 0`,expected:`[[0, 0], [0, 0]]`},{args:`[[5]], 0, 0, 3`,expected:`[[3]]`},{args:`[[1, 2, 1], [2, 1, 2], [1, 2, 1]], 1, 1, 9`,expected:`[[1, 2, 1], [2, 9, 2], [1, 2, 1]]`},{args:`[[0, 0, 0, 1], [1, 1, 0, 1], [0, 0, 0, 1], [0, 1, 1, 1]], 0, 0, 7`,expected:`[[7, 7, 7, 1], [1, 1, 7, 1], [7, 7, 7, 1], [7, 1, 1, 1]]`}],hints:[{en:"Remember the old colour. If it already equals `color`, return the copy unchanged, or the search would never stop.",ru:"Запомните старый цвет. Если он уже равен `color`, верните копию без изменений, иначе поиск не остановится.",ka:"დაიმახსოვრეთ ძველი ფერი. თუ ის უკვე `color`-ის ტოლია, ასლი უცვლელად დააბრუნეთ, თორემ ძებნა არ გაჩერდება."},{en:`Use a stack of cells. Pop one; if it is inside the grid and has the old colour, paint it and push its four neighbours.`,ru:`Используйте стек клеток. Достаньте одну; если она внутри картинки и старого цвета, закрасьте её и положите в стек четырёх соседей.`,ka:`გამოიყენეთ უჯრების სტეკი. ამოიღეთ ერთი; თუ ის სურათის შიგნითაა და ძველი ფერისაა, შეღებეთ და სტეკში ჩადეთ მისი ოთხი მეზობელი.`}],solution:{code:`def flood_fill(grid, r, c, color):
    grid = [row[:] for row in grid]
    old = grid[r][c]
    if old == color:
        return grid
    stack = [(r, c)]
    while stack:
        y, x = stack.pop()
        if 0 <= y < len(grid) and 0 <= x < len(grid[0]) and grid[y][x] == old:
            grid[y][x] = color
            stack += [(y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)]
    return grid
`,explain:{en:`Painting a cell is also how it is marked as visited, so every cell is painted once and checked at most four times. A stack goes deep first; a queue would give BFS and paint the same area.`,ru:`Закраска клетки и есть её отметка «посещена», поэтому каждая клетка красится один раз и проверяется не больше четырёх раз. Стек идёт сначала вглубь; очередь дала бы BFS и закрасила бы ту же область.`,ka:`უჯრის შეღებვა იგივე „მონახულებულის“ ნიშნულია, ამიტომ ყოველი უჯრა ერთხელ იღებება და მაქსიმუმ ოთხჯერ მოწმდება. სტეკი ჯერ სიღრმეში მიდის; რიგი BFS-ს მოგვცემდა და იმავე არეს შეღებავდა.`},bigO:`O(rows · cols)`},classic:`dfs`},{id:`knapsack`,topic:`dp`,difficulty:3,title:{en:`Backpack (0/1 knapsack)`,ru:`Рюкзак (0/1)`,ka:`ზურგჩანთა (0/1)`},statement:{en:"Each item is a pair `(weight, value)`. Choose items with total weight at most `capacity` and the largest total value, each item at most once. Return that value.\n\nTaking the most valuable items first does not always work; build a table `best[w]` for every capacity `w` instead.",ru:"Каждый предмет — пара `(weight, value)`. Выберите предметы общим весом не больше `capacity` и наибольшей общей ценности, каждый не больше одного раза. Верните эту ценность.\n\nБрать сначала самые ценные предметы не всегда правильно; вместо этого постройте таблицу `best[w]` для каждой вместимости `w`.",ka:"ყოველი ნივთი წყვილია `(weight, value)`. აირჩიეთ ნივთები ჯამური წონით არაუმეტეს `capacity` და უდიდესი ჯამური ღირებულებით, თითო ნივთი მაქსიმუმ ერთხელ. დააბრუნეთ ეს ღირებულება.\n\nჯერ ყველაზე ძვირფასი ნივთების აღება ყოველთვის არ მუშაობს; ამის ნაცვლად ააგეთ ცხრილი `best[w]` ყოველი ტევადობისთვის `w`."},fn:`knapsack`,signature:`knapsack(items: list[tuple[int, int]], capacity: int) -> int`,starter:`def knapsack(items, capacity):
    best = [0] * (capacity + 1)
    return 0
`,examples:[0,4],tests:[{args:`[(1, 1), (3, 4), (4, 5), (5, 7)], 7`,expected:`9`},{args:`[], 10`,expected:`0`},{args:`[(5, 10)], 4`,expected:`0`},{args:`[(5, 10)], 5`,expected:`10`},{args:`[(10, 60), (20, 100), (30, 120)], 50`,expected:`220`},{args:`[(2, 3), (2, 3), (2, 3)], 4`,expected:`6`},{args:`[(4, 9), (3, 6), (3, 6)], 6`,expected:`12`}],hints:[{en:"`best[w]` is the best value with capacity `w` using the items seen so far. With no items it is 0 everywhere.",ru:"`best[w]` — лучшая ценность при вместимости `w` из уже рассмотренных предметов. Без предметов везде 0.",ka:"`best[w]` საუკეთესო ღირებულებაა ტევადობით `w` უკვე განხილული ნივთებიდან. ნივთების გარეშე ყველგან 0-ია."},{en:"For each item, go `w` from `capacity` down to `weight`: `best[w] = max(best[w], best[w - weight] + value)`. Going down keeps each item from being used twice.",ru:"Для каждого предмета идите `w` от `capacity` вниз до `weight`: `best[w] = max(best[w], best[w - weight] + value)`. Обход вниз не даёт взять предмет дважды.",ka:"ყოველი ნივთისთვის გაიარეთ `w` `capacity`-დან ქვემოთ `weight`-მდე: `best[w] = max(best[w], best[w - weight] + value)`. ქვემოთ სვლა ნივთის ორჯერ აღებას არ უშვებს."}],solution:{code:`def knapsack(items, capacity):
    best = [0] * (capacity + 1)
    for weight, value in items:
        for w in range(capacity, weight - 1, -1):
            best[w] = max(best[w], best[w - weight] + value)
    return best[capacity]
`,explain:{en:`Every item is either left out (best[w] stays) or taken (its value plus the best for the remaining weight). The table holds the answer to every smaller question, so each one is computed once: n · capacity steps instead of 2ⁿ subsets.`,ru:`Каждый предмет либо не берётся (best[w] не меняется), либо берётся (его ценность плюс лучшее для оставшегося веса). Таблица хранит ответы на все меньшие вопросы, и каждый считается один раз: n · capacity шагов вместо 2ⁿ подмножеств.`,ka:`ყოველი ნივთი ან არ აიღება (best[w] რჩება), ან აიღება (მისი ღირებულება პლუს საუკეთესო დარჩენილი წონისთვის). ცხრილი ყველა უფრო მცირე კითხვის პასუხს ინახავს და თითოეული ერთხელ ითვლება: n · capacity ნაბიჯი 2ⁿ ქვესიმრავლის ნაცვლად.`},bigO:`O(n · capacity)`},classic:`knapsack`},{id:`lcs-length`,topic:`dp`,difficulty:2,title:{en:`Longest common subsequence`,ru:`Наибольшая общая подпоследовательность`,ka:`უდიდესი საერთო ქვემიმდევრობა`},statement:{en:'A subsequence keeps some letters of a string in order, possibly with gaps: `"ace"` is a subsequence of `"abcde"`. Return the length of the longest subsequence that `a` and `b` share.\n\nFill a table where `dp[i][j]` is the answer for the first `i` letters of `a` and the first `j` letters of `b`.',ru:'Подпоследовательность оставляет часть букв строки по порядку, возможно с пропусками: `"ace"` — подпоследовательность `"abcde"`. Верните длину самой длинной подпоследовательности, общей для `a` и `b`.\n\nЗаполните таблицу, где `dp[i][j]` — ответ для первых `i` букв `a` и первых `j` букв `b`.',ka:'ქვემიმდევრობა სტრიქონის ასოების ნაწილს რიგით ინარჩუნებს, შესაძლოა გამოტოვებებით: `"ace"` არის `"abcde"`-ის ქვემიმდევრობა. დააბრუნეთ `a`-სა და `b`-ს ყველაზე გრძელი საერთო ქვემიმდევრობის სიგრძე.\n\nშეავსეთ ცხრილი, სადაც `dp[i][j]` პასუხია `a`-ს პირველი `i` და `b`-ს პირველი `j` ასოსთვის.'},fn:`lcs_length`,signature:`lcs_length(a: str, b: str) -> int`,starter:`def lcs_length(a, b):
    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    return 0
`,examples:[0,1,3],tests:[{args:`'abcde', 'ace'`,expected:`3`},{args:`'abc', 'def'`,expected:`0`},{args:`'', 'abc'`,expected:`0`},{args:`'ABCBDAB', 'BDCABA'`,expected:`4`},{args:`'kitten', 'sitting'`,expected:`4`},{args:`'GATTACA', 'TAGACCA'`,expected:`4`}],hints:[{en:`Row 0 and column 0 stay 0: an empty string shares nothing.`,ru:`Строка 0 и столбец 0 остаются нулями: с пустой строкой общего нет.`,ka:`0-ვანი სტრიქონი და სვეტი 0 რჩება: ცარიელ სტრიქონთან საერთო არაფერია.`},{en:"If `a[i-1] == b[j-1]`, take the diagonal + 1; otherwise the larger of the cell above and the cell to the left.",ru:"Если `a[i-1] == b[j-1]`, возьмите диагональ + 1; иначе большее из клетки сверху и клетки слева.",ka:"თუ `a[i-1] == b[j-1]`, აიღეთ დიაგონალი + 1; წინააღმდეგ შემთხვევაში ზედა და მარცხენა უჯრებიდან უდიდესი."}],solution:{code:`def lcs_length(a, b):
    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[len(a)][len(b)]
`,explain:{en:`If the last letters match, they can end the common subsequence; if not, one of them is useless and can be dropped. Each cell uses three cells already filled, so the table takes m · n steps.`,ru:`Если последние буквы совпадают, ими можно закончить общую подпоследовательность; если нет, одна из них бесполезна и её можно отбросить. Каждая клетка использует три уже заполненные, и вся таблица — m · n шагов.`,ka:`თუ ბოლო ასოები ემთხვევა, მათით საერთო ქვემიმდევრობა შეიძლება დასრულდეს; თუ არა, ერთი მათგანი უსარგებლოა და შეიძლება გადაიყაროს. ყოველი უჯრა სამ უკვე შევსებულს იყენებს და მთელი ცხრილი m · n ნაბიჯია.`},bigO:`O(m · n)`},classic:`lcs`},{id:`prefix-count`,topic:`strings`,difficulty:2,title:{en:`How many words start with…`,ru:`Сколько слов начинается с…`,ka:`რამდენი სიტყვა იწყება…`},statement:{en:"For each string in `prefixes`, count how many words in `words` start with it. Return the counts as a list.\n\nBuild a trie: a tree of letters where each node remembers how many words pass through it. Then each question is one walk down the tree.",ru:"Для каждой строки из `prefixes` посчитайте, сколько слов из `words` с неё начинается. Верните счётчики списком.\n\nПостройте префиксное дерево (trie): дерево букв, где каждый узел помнит, сколько слов через него проходит. Тогда каждый вопрос — один спуск по дереву.",ka:"`prefixes`-ის ყოველი სტრიქონისთვის დაითვალეთ, `words`-დან რამდენი სიტყვა იწყება მისით. მთვლელები სიად დააბრუნეთ.\n\nააგეთ პრეფიქსული ხე (trie): ასოების ხე, სადაც ყოველ კვანძს ახსოვს, რამდენი სიტყვა გადის მასში. მაშინ ყოველი კითხვა ხეზე ერთი ჩასვლაა."},fn:`prefix_count`,signature:`prefix_count(words: list[str], prefixes: list[str]) -> list[int]`,starter:`def prefix_count(words, prefixes):
    root = {}
    return [0 for _ in prefixes]
`,examples:[0,3],tests:[{args:`['apple', 'app', 'apt', 'bat'], ['ap', 'app', 'b', 'c']`,expected:`[3, 2, 1, 0]`},{args:`[], ['a']`,expected:`[0]`},{args:`['tea', 'ten', 'to'], ['']`,expected:`[3]`},{args:`['car', 'card', 'care', 'cat'], ['car', 'card', 'cars', 'ca']`,expected:`[3, 1, 0, 4]`},{args:`['a', 'a', 'ab'], ['a', 'ab', 'abc']`,expected:`[3, 1, 0]`}],hints:[{en:'A node can be a dict from letter to child node, with a key `"#"` holding how many words pass through.',ru:'Узел может быть словарём «буква → дочерний узел» с ключом `"#"`, где хранится число слов, проходящих через узел.',ka:'კვანძი შეიძლება იყოს ლექსიკონი „ასო → შვილი კვანძი“ გასაღებით `"#"`, სადაც ინახება გამავალი სიტყვების რაოდენობა.'},{en:'Insert: walk the word letter by letter with `node.setdefault(ch, {"#": 0})` and add 1 at each node. Query: walk the prefix; if a letter is missing, the answer is 0.',ru:'Вставка: идите по слову буква за буквой через `node.setdefault(ch, {"#": 0})` и прибавляйте 1 в каждом узле. Запрос: идите по префиксу; если буквы нет, ответ 0.',ka:'ჩასმა: სიტყვა ასო-ასო გაიარეთ `node.setdefault(ch, {"#": 0})`-ით და ყოველ კვანძში 1 დაუმატეთ. მოთხოვნა: პრეფიქსი გაიარეთ; თუ ასო არ არის, პასუხია 0.'}],solution:{code:`def prefix_count(words, prefixes):
    root = {"#": 0}
    for word in words:
        node = root
        node["#"] += 1
        for ch in word:
            node = node.setdefault(ch, {"#": 0})
            node["#"] += 1
    out = []
    for p in prefixes:
        node = root
        for ch in p:
            node = node.get(ch)
            if node is None:
                break
        out.append(node["#"] if node else 0)
    return out
`,explain:{en:`Words with a common beginning share the same path, so the count at a node is exactly the number of words with that prefix. Each question costs its own length, no matter how many words there are.`,ru:`Слова с общим началом идут по одному пути, поэтому счётчик в узле — ровно число слов с этим префиксом. Каждый вопрос стоит своей длины, сколько бы ни было слов.`,ka:`საერთო დასაწყისის მქონე სიტყვები ერთ გზას მიჰყვება, ამიტომ კვანძის მთვლელი ზუსტად ამ პრეფიქსიანი სიტყვების რაოდენობაა. ყოველი კითხვა თავისი სიგრძე ღირს, რამდენი სიტყვაც არ უნდა იყოს.`},bigO:`O(total letters)`},classic:`trie`},{id:`friend-groups`,topic:`graphs`,difficulty:2,title:{en:`Groups of friends (union–find)`,ru:`Компании друзей (система непересекающихся множеств)`,ka:`მეგობრების ჯგუფები (გაერთიანება–ძებნა)`},statement:{en:"People are numbered `0 … n-1`. Each pair `(a, b)` means `a` and `b` are friends, and friends of friends are in the same group. Return the number of groups.\n\nUse union–find: every person points to a parent, the root of a chain names the group, and a friendship joins two roots.",ru:"Люди пронумерованы `0 … n-1`. Каждая пара `(a, b)` значит, что `a` и `b` дружат, а друзья друзей в одной компании. Верните число компаний.\n\nИспользуйте систему непересекающихся множеств: каждый человек указывает на родителя, корень цепочки называет компанию, а дружба соединяет два корня.",ka:"ადამიანები დანომრილია `0 … n-1`. ყოველი წყვილი `(a, b)` ნიშნავს, რომ `a` და `b` მეგობრობენ, მეგობრების მეგობრები კი ერთ ჯგუფში არიან. დააბრუნეთ ჯგუფების რაოდენობა.\n\nგამოიყენეთ გაერთიანება–ძებნა: ყოველი ადამიანი მშობელზე მიუთითებს, ჯაჭვის ფესვი ჯგუფს ასახელებს, მეგობრობა კი ორ ფესვს აერთებს."},fn:`friend_groups`,signature:`friend_groups(n: int, pairs: list[tuple[int, int]]) -> int`,starter:`def friend_groups(n, pairs):
    parent = list(range(n))
    return 0
`,examples:[0,1],tests:[{args:`5, [(0, 1), (1, 2), (3, 4)]`,expected:`2`},{args:`3, []`,expected:`3`},{args:`1, []`,expected:`1`},{args:`4, [(0, 1), (1, 0), (2, 3), (3, 2)]`,expected:`2`},{args:`6, [(0, 1), (2, 3), (4, 5), (1, 2), (3, 4)]`,expected:`1`},{args:`7, [(0, 6), (6, 0), (2, 2)]`,expected:`6`}],hints:[{en:"`find(x)` follows `parent` until it reaches a person who is their own parent: the root.",ru:"`find(x)` идёт по `parent`, пока не дойдёт до человека, который сам себе родитель: это корень.",ka:"`find(x)` `parent`-ს მიჰყვება, სანამ არ მივა ადამიანამდე, რომელიც თავისი თავის მშობელია: ეს ფესვია."},{en:"Start with `n` groups. For each pair, if the roots differ, point one root at the other and subtract 1.",ru:"Начните с `n` компаний. Для каждой пары, если корни разные, направьте один корень на другой и вычтите 1.",ka:"დაიწყეთ `n` ჯგუფით. ყოველი წყვილისთვის, თუ ფესვები განსხვავდება, ერთი ფესვი მეორეზე მიმართეთ და 1 გამოაკელით."}],solution:{code:`def friend_groups(n, pairs):
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    groups = n
    for a, b in pairs:
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[ra] = rb
            groups -= 1
    return groups
`,explain:{en:`Every successful union merges two groups into one, so the count drops by exactly 1. Shortening the path on each find (parent[x] = parent[parent[x]]) keeps chains so short that each operation is almost constant time.`,ru:`Каждое успешное объединение сливает две компании в одну, и счётчик уменьшается ровно на 1. Сокращение пути при каждом find (parent[x] = parent[parent[x]]) держит цепочки настолько короткими, что каждая операция почти постоянна по времени.`,ka:`ყოველი წარმატებული გაერთიანება ორ ჯგუფს ერთად აერთებს და მთვლელი ზუსტად 1-ით მცირდება. ყოველ find-ზე გზის შემოკლება (parent[x] = parent[parent[x]]) ჯაჭვებს იმდენად მოკლედ ინახავს, რომ ყოველი ოპერაცია თითქმის მუდმივ დროშია.`},bigO:`O((n + m) α(n))`},classic:`union-find`}],i=[{id:`dijkstra-distances`,topic:`graphs`,difficulty:3,title:{en:`Shortest distances (Dijkstra)`,ru:`Кратчайшие расстояния (Дейкстра)`,ka:`უმოკლესი მანძილები (დეიკსტრა)`},statement:{en:"There are `n` vertices `0 … n-1` and one-way roads `(u, v, w)` of length `w >= 0`. Return a list with the shortest distance from `src` to every vertex, or `None` for vertices you cannot reach.\n\nUse Dijkstra's algorithm with a priority queue from `heapq`.",ru:"Есть `n` вершин `0 … n-1` и односторонние дороги `(u, v, w)` длины `w >= 0`. Верните список кратчайших расстояний от `src` до каждой вершины или `None` для недостижимых.\n\nИспользуйте алгоритм Дейкстры с очередью с приоритетом из `heapq`.",ka:"არის `n` წვერო `0 … n-1` და ცალმხრივი გზები `(u, v, w)`, სიგრძით `w >= 0`. დააბრუნეთ `src`-დან ყოველ წვერომდე უმოკლესი მანძილების სია ან `None` მიუღწეველი წვეროებისთვის.\n\nგამოიყენეთ დეიკსტრას ალგორითმი `heapq`-ის პრიორიტეტების რიგით."},fn:`shortest_distances`,signature:`shortest_distances(n: int, edges: list[tuple[int, int, int]], src: int) -> list[int | None]`,starter:`import heapq

def shortest_distances(n, edges, src):
    graph = [[] for _ in range(n)]
    for u, v, w in edges:
        graph[u].append((v, w))
    dist = [None] * n
    return dist
`,examples:[0,1],tests:[{args:`4, [(0, 1, 4), (0, 2, 1), (2, 1, 2), (1, 3, 1)], 0`,expected:`[0, 3, 1, 4]`},{args:`3, [(0, 1, 5)], 0`,expected:`[0, 5, None]`},{args:`1, [], 0`,expected:`[0]`},{args:`4, [(0, 1, 4), (0, 2, 1), (2, 1, 2), (1, 3, 1)], 2`,expected:`[None, 2, 0, 3]`},{args:`3, [(0, 1, 7), (0, 1, 2), (1, 2, 0)], 0`,expected:`[0, 2, 2]`},{args:`6, [(0, 1, 7), (0, 2, 9), (0, 5, 14), (1, 2, 10), (1, 3, 15), (2, 3, 11), (2, 5, 2), (3, 4, 6), (5, 4, 9)], 0`,expected:`[0, 7, 9, 20, 20, 11]`}],hints:[{en:"Set `dist[src] = 0` and push `(0, src)` on a heap. Pop the smallest pair; if `d` is larger than `dist[u]`, it is an old entry, skip it.",ru:"Поставьте `dist[src] = 0` и положите `(0, src)` в кучу. Доставайте наименьшую пару; если `d` больше `dist[u]`, это устаревшая запись — пропустите её.",ka:"დააყენეთ `dist[src] = 0` და გროვაში ჩადეთ `(0, src)`. ამოიღეთ უმცირესი წყვილი; თუ `d` მეტია `dist[u]`-ზე, ეს მოძველებული ჩანაწერია — გამოტოვეთ."},{en:"For each road `(v, w)` from `u`: if `dist[v]` is `None` or `d + w < dist[v]`, store the new distance and push `(d + w, v)`.",ru:"Для каждой дороги `(v, w)` из `u`: если `dist[v]` равно `None` или `d + w < dist[v]`, запишите новое расстояние и положите `(d + w, v)`.",ka:"ყოველი გზისთვის `(v, w)` `u`-დან: თუ `dist[v]` არის `None` ან `d + w < dist[v]`, ჩაწერეთ ახალი მანძილი და ჩადეთ `(d + w, v)`."}],solution:{code:`import heapq

def shortest_distances(n, edges, src):
    graph = [[] for _ in range(n)]
    for u, v, w in edges:
        graph[u].append((v, w))
    dist = [None] * n
    dist[src] = 0
    heap = [(0, src)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, w in graph[u]:
            if dist[v] is None or d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(heap, (d + w, v))
    return dist
`,explain:{en:`The heap always hands out the closest vertex not yet settled, and with non-negative roads nothing found later can beat it. Each road is pushed at most once per improvement, giving O(E log V).`,ru:`Куча всегда выдаёт ближайшую ещё не завершённую вершину, и при неотрицательных дорогах ничто найденное позже её не улучшит. Каждая дорога попадает в кучу не чаще одного раза на улучшение — отсюда O(E log V).`,ka:`გროვა ყოველთვის იძლევა უახლოეს ჯერ დაუსრულებელ წვეროს, და არაუარყოფითი გზებისას მოგვიანებით ნაპოვნი ვერაფერი აჯობებს მას. ყოველი გზა გროვაში თითო გაუმჯობესებაზე მაქსიმუმ ერთხელ ხვდება — აქედან O(E log V).`},bigO:`O(E log V)`},classic:`dijkstra`},{id:`quick-sort`,topic:`sorting`,difficulty:2,title:{en:`Quicksort`,ru:`Быстрая сортировка`,ka:`სწრაფი დალაგება`},statement:{en:"Return a new list with the numbers of `a` in increasing order, using quicksort: pick a pivot, partition, recurse on both sides.\n\n`sorted` and `sort` are not allowed.",ru:"Верните новый список с числами из `a` по возрастанию, используя быструю сортировку: выберите опорный элемент, разбейте, рекурсивно отсортируйте обе стороны.\n\n`sorted` и `sort` использовать нельзя.",ka:"დააბრუნეთ ახალი სია `a`-ს რიცხვებით ზრდადობით, სწრაფი დალაგებით: აირჩიეთ საყრდენი, დაყავით, რეკურსიულად დაალაგეთ ორივე მხარე.\n\n`sorted` და `sort` აკრძალულია."},fn:`quick_sort`,signature:`quick_sort(a: list[int]) -> list[int]`,starter:`def quick_sort(a):
    a = list(a)
    return a
`,examples:[0,3],tests:[{args:`[29, 10, 14, 37, 13, 5]`,expected:`[5, 10, 13, 14, 29, 37]`},{args:`[]`,expected:`[]`},{args:`[1]`,expected:`[1]`},{args:`[3, 3, 1, 3, 2, 1]`,expected:`[1, 1, 2, 3, 3, 3]`},{args:`[-5, 8, 0, -2, 8]`,expected:`[-5, -2, 0, 8, 8]`},{args:`[1, 2, 3, 4, 5, 6]`,expected:`[1, 2, 3, 4, 5, 6]`},{args:`[9, 8, 7, 6, 5, 4, 3, 2, 1]`,expected:`[1, 2, 3, 4, 5, 6, 7, 8, 9]`}],forbid:[`sorted`,`sort`],hints:[{en:"Lomuto partition of `a[lo..hi]`: `pivot = a[hi]`, `i = lo`; for each `j` before `hi`, if `a[j] < pivot` swap `a[i]` and `a[j]` and move `i` on.",ru:"Разбиение Ломуто для `a[lo..hi]`: `pivot = a[hi]`, `i = lo`; для каждого `j` до `hi`, если `a[j] < pivot`, поменяйте `a[i]` и `a[j]` и сдвиньте `i`.",ka:"ლომუტოს დაყოფა `a[lo..hi]`-სთვის: `pivot = a[hi]`, `i = lo`; ყოველი `j`-სთვის `hi`-მდე, თუ `a[j] < pivot`, გაცვალეთ `a[i]` და `a[j]` და `i` წინ წაწიეთ."},{en:"Finally swap `a[i]` with `a[hi]`: the pivot is home. Recurse on `lo..i-1` and `i+1..hi`, stopping when `lo >= hi`.",ru:"В конце поменяйте `a[i]` с `a[hi]` — опорный на своём месте. Рекурсивно обработайте `lo..i-1` и `i+1..hi`, останавливаясь при `lo >= hi`.",ka:"ბოლოს გაცვალეთ `a[i]` და `a[hi]` — საყრდენი თავის ადგილასაა. რეკურსიულად დაამუშავეთ `lo..i-1` და `i+1..hi`, გაჩერდით, როცა `lo >= hi`."}],solution:{code:`def quick_sort(a):
    a = list(a)

    def qsort(lo, hi):
        if lo >= hi:
            return
        pivot = a[hi]
        i = lo
        for j in range(lo, hi):
            if a[j] < pivot:
                a[i], a[j] = a[j], a[i]
                i += 1
        a[i], a[hi] = a[hi], a[i]
        qsort(lo, i - 1)
        qsort(i + 1, hi)

    qsort(0, len(a) - 1)
    return a
`,explain:{en:`After a partition the pivot sits exactly where it will be in the sorted list, with smaller items left and others right, so the two sides can be sorted independently. On average the splits are balanced enough for O(n log n).`,ru:`После разбиения опорный стоит ровно там, где будет в отсортированном списке: меньшие слева, остальные справа, поэтому стороны сортируются независимо. В среднем разбиения достаточно ровные для O(n log n).`,ka:`დაყოფის შემდეგ საყრდენი ზუსტად იქ დგას, სადაც დალაგებულ სიაში იქნება: პატარები მარცხნივ, დანარჩენი მარჯვნივ, ამიტომ მხარეები დამოუკიდებლად ლაგდება. საშუალოდ დაყოფები საკმაოდ თანაბარია O(n log n)-ისთვის.`},bigO:`O(n log n) on average`},classic:`quicksort`},{id:`merge-sort`,topic:`sorting`,difficulty:2,title:{en:`Merge sort`,ru:`Сортировка слиянием`,ka:`შერწყმით დალაგება`},statement:{en:"Return a new list with the numbers of `a` in increasing order, using merge sort: split in half, sort each half recursively, merge.\n\n`sorted`, `sort` and `heapq` are not allowed.",ru:"Верните новый список с числами из `a` по возрастанию, используя сортировку слиянием: разделите пополам, рекурсивно отсортируйте половины, слейте.\n\n`sorted`, `sort` и `heapq` использовать нельзя.",ka:"დააბრუნეთ ახალი სია `a`-ს რიცხვებით ზრდადობით, შერწყმით დალაგებით: შუაზე გაყავით, ნახევრები რეკურსიულად დაალაგეთ, შეარწყით.\n\n`sorted`, `sort` და `heapq` აკრძალულია."},fn:`merge_sort`,signature:`merge_sort(a: list[int]) -> list[int]`,starter:`def merge_sort(a):
    if len(a) <= 1:
        return list(a)
    mid = len(a) // 2
    return list(a)
`,examples:[0,3],tests:[{args:`[38, 27, 43, 3, 9, 82, 10]`,expected:`[3, 9, 10, 27, 38, 43, 82]`},{args:`[]`,expected:`[]`},{args:`[5]`,expected:`[5]`},{args:`[2, 1, 2, 1]`,expected:`[1, 1, 2, 2]`},{args:`[-1, -10, 7, 0]`,expected:`[-10, -1, 0, 7]`},{args:`[1, 2, 3]`,expected:`[1, 2, 3]`}],forbid:[`sorted`,`sort`,`heapq`],hints:[{en:"Sort `a[:mid]` and `a[mid:]` with recursive calls.",ru:"Отсортируйте `a[:mid]` и `a[mid:]` рекурсивными вызовами.",ka:"დაალაგეთ `a[:mid]` და `a[mid:]` რეკურსიული გამოძახებებით."},{en:"Merge with two indexes `i` and `j`: append the smaller front item, then add whatever is left of either half.",ru:"Слейте с двумя индексами `i` и `j`: добавляйте меньший из первых элементов, затем допишите остаток любой половины.",ka:"შეარწყით ორი ინდექსით `i` და `j`: დაამატეთ პირველ ელემენტებს შორის პატარა, შემდეგ მიაწერეთ ნებისმიერი ნახევრის ნაშთი."}],solution:{code:`def merge_sort(a):
    if len(a) <= 1:
        return list(a)
    mid = len(a) // 2
    left, right = merge_sort(a[:mid]), merge_sort(a[mid:])
    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            out.append(left[i])
            i += 1
        else:
            out.append(right[j])
            j += 1
    return out + left[i:] + right[j:]
`,explain:{en:"There are log₂ n levels of halving and each level merges n items, so the cost is n log n on every input. Using `<=` when merging keeps equal items in their original order.",ru:"Уровней деления пополам log₂ n, на каждом сливается n элементов, поэтому стоимость n log n на любых данных. `<=` при слиянии сохраняет исходный порядок равных элементов.",ka:"შუაზე გაყოფის log₂ n დონეა, ყოველ დონეზე n ელემენტი ერწყმის, ამიტომ ფასი n log n-ია ნებისმიერ მონაცემზე. `<=` შერწყმისას ტოლი ელემენტების თავდაპირველ რიგს ინარჩუნებს."},bigO:`O(n log n)`},classic:`merge-sort`},{id:`heap-sort`,topic:`sorting`,difficulty:3,title:{en:`Heapsort`,ru:`Пирамидальная сортировка`,ka:`პირამიდული დალაგება`},statement:{en:"Return a new list with the numbers of `a` in increasing order, using heapsort: build a max-heap inside the list, then move the maximum to the end again and again.\n\n`sorted`, `sort` and `heapq` are not allowed.",ru:"Верните новый список с числами из `a` по возрастанию, используя пирамидальную сортировку: постройте кучу максимумов внутри списка, затем снова и снова переносите максимум в конец.\n\n`sorted`, `sort` и `heapq` использовать нельзя.",ka:"დააბრუნეთ ახალი სია `a`-ს რიცხვებით ზრდადობით, პირამიდული დალაგებით: სიის შიგნით მაქსიმუმების გროვა ააგეთ, შემდეგ ისევ და ისევ მაქსიმუმი ბოლოში გადაიტანეთ.\n\n`sorted`, `sort` და `heapq` აკრძალულია."},fn:`heap_sort`,signature:`heap_sort(a: list[int]) -> list[int]`,starter:`def heap_sort(a):
    a = list(a)
    n = len(a)

    def sift_down(i, size):
        pass

    return a
`,examples:[0,3],tests:[{args:`[4, 10, 3, 5, 1]`,expected:`[1, 3, 4, 5, 10]`},{args:`[]`,expected:`[]`},{args:`[7]`,expected:`[7]`},{args:`[5, 5, 2, 9, 2]`,expected:`[2, 2, 5, 5, 9]`},{args:`[-3, 12, 0, -7, 8, 1]`,expected:`[-7, -3, 0, 1, 8, 12]`},{args:`[6, 5, 4, 3, 2, 1]`,expected:`[1, 2, 3, 4, 5, 6]`}],forbid:[`sorted`,`sort`,`heapq`],hints:[{en:"`sift_down(i, size)`: while a child `2*i+1` or `2*i+2` inside `size` is bigger than `a[i]`, swap with the bigger child and continue from there.",ru:"`sift_down(i, size)`: пока ребёнок `2*i+1` или `2*i+2` в пределах `size` больше `a[i]`, меняйте с бо́льшим ребёнком и продолжайте оттуда.",ka:"`sift_down(i, size)`: სანამ შვილი `2*i+1` ან `2*i+2` `size`-ის ფარგლებში მეტია `a[i]`-ზე, გაცვალეთ უფრო დიდ შვილთან და იქიდან გააგრძელეთ."},{en:"Build the heap with `sift_down(i, n)` for `i` from `n // 2 - 1` down to 0. Then for `end` from `n - 1` down to 1: swap `a[0]` and `a[end]`, `sift_down(0, end)`.",ru:"Постройте кучу вызовами `sift_down(i, n)` для `i` от `n // 2 - 1` вниз до 0. Затем для `end` от `n - 1` вниз до 1: поменяйте `a[0]` и `a[end]`, `sift_down(0, end)`.",ka:"ააგეთ გროვა `sift_down(i, n)` გამოძახებებით `i`-სთვის `n // 2 - 1`-დან 0-მდე. შემდეგ `end`-ისთვის `n - 1`-დან 1-მდე: გაცვალეთ `a[0]` და `a[end]`, `sift_down(0, end)`."}],solution:{code:`def heap_sort(a):
    a = list(a)
    n = len(a)

    def sift_down(i, size):
        while True:
            big, l, r = i, 2 * i + 1, 2 * i + 2
            if l < size and a[l] > a[big]:
                big = l
            if r < size and a[r] > a[big]:
                big = r
            if big == i:
                return
            a[i], a[big] = a[big], a[i]
            i = big

    for i in range(n // 2 - 1, -1, -1):
        sift_down(i, n)
    for end in range(n - 1, 0, -1):
        a[0], a[end] = a[end], a[0]
        sift_down(0, end)
    return a
`,explain:{en:`The heap keeps the largest item at index 0 and is only log n levels deep, so each removal costs O(log n). Building it bottom-up takes O(n), and the whole sort runs in place.`,ru:`Куча держит наибольший элемент на индексе 0 и имеет глубину лишь log n, поэтому каждое извлечение стоит O(log n). Построение снизу вверх занимает O(n), и вся сортировка идёт на месте.`,ka:`გროვა უდიდეს ელემენტს 0 ინდექსზე ინახავს და მხოლოდ log n სიღრმისაა, ამიტომ ყოველი ამოღება O(log n) ღირს. ქვემოდან ზემოთ აგებას O(n) სჭირდება და მთელი დალაგება ადგილზე მიმდინარეობს.`},bigO:`O(n log n)`},classic:`heapsort`},{id:`mst-weight`,topic:`graphs`,difficulty:3,title:{en:`Cheapest network (Kruskal)`,ru:`Самая дешёвая сеть (Краскал)`,ka:`ყველაზე იაფი ქსელი (კრასკალი)`},statement:{en:"`n` points are connected by two-way links `(u, v, w)` of cost `w`, and the whole graph is connected. Return the smallest total cost of links that still connect every point (a minimum spanning tree).\n\nUse Kruskal's algorithm with union–find.",ru:"`n` точек соединены двусторонними связями `(u, v, w)` стоимостью `w`, и весь граф связен. Верните наименьшую общую стоимость связей, которые всё ещё соединяют все точки (минимальное остовное дерево).\n\nИспользуйте алгоритм Краскала с системой непересекающихся множеств.",ka:"`n` წერტილი შეერთებულია ორმხრივი კავშირებით `(u, v, w)`, ფასით `w`, და მთელი გრაფი ბმულია. დააბრუნეთ კავშირების უმცირესი ჯამური ფასი, რომლებიც კვლავ აერთებს ყველა წერტილს (მინიმალური დამფარავი ხე).\n\nგამოიყენეთ კრასკალის ალგორითმი თანაუკვეთი სიმრავლეების სისტემით."},fn:`mst_weight`,signature:`mst_weight(n: int, edges: list[tuple[int, int, int]]) -> int`,starter:`def mst_weight(n, edges):
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            x = parent[x]
        return x

    total = 0
    return total
`,examples:[0,3],tests:[{args:`4, [(0, 1, 1), (1, 2, 2), (2, 3, 3), (0, 3, 4), (0, 2, 5)]`,expected:`6`},{args:`1, []`,expected:`0`},{args:`2, [(0, 1, 9), (0, 1, 3)]`,expected:`3`},{args:`7, [(0, 1, 4), (0, 2, 2), (1, 2, 1), (1, 3, 5), (2, 3, 8), (2, 5, 10), (3, 4, 2), (3, 5, 6), (4, 6, 3), (5, 6, 1), (1, 4, 11)]`,expected:`14`},{args:`3, [(0, 1, 5), (1, 2, 5), (0, 2, 5)]`,expected:`10`}],hints:[{en:"Go through the edges sorted by cost: `sorted(edges, key=lambda e: e[2])`.",ru:"Перебирайте рёбра, отсортированные по стоимости: `sorted(edges, key=lambda e: e[2])`.",ka:"გადაარჩიეთ ფასით დალაგებული წიბოები: `sorted(edges, key=lambda e: e[2])`."},{en:"If `find(u) != find(v)`, the edge joins two pieces: take it, add `w`, and link the roots with `parent[ru] = rv`. Otherwise it would make a cycle.",ru:"Если `find(u) != find(v)`, ребро соединяет два куска: берите его, прибавьте `w` и свяжите корни: `parent[ru] = rv`. Иначе оно создаст цикл.",ka:"თუ `find(u) != find(v)`, წიბო ორ ნაწილს აერთებს: აიღეთ, დაუმატეთ `w` და დააკავშირეთ ფესვები: `parent[ru] = rv`. სხვა შემთხვევაში ის ციკლს შექმნის."}],solution:{code:`def mst_weight(n, edges):
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    total = 0
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        ru, rv = find(u), find(v)
        if ru != rv:
            parent[ru] = rv
            total += w
    return total
`,explain:{en:`Each accepted edge is the cheapest one joining its two pieces, which the cut property proves is always safe. Sorting dominates the cost; union–find makes the cycle check almost free.`,ru:`Каждое принятое ребро — самое дешёвое из соединяющих его два куска, а свойство разреза доказывает, что это всегда безопасно. Основная стоимость — сортировка; система множеств делает проверку цикла почти бесплатной.`,ka:`ყოველი მიღებული წიბო მისი ორი ნაწილის შემაერთებლებს შორის ყველაზე იაფია, ჭრილის თვისება კი ამტკიცებს, რომ ეს ყოველთვის უსაფრთხოა. ძირითადი ფასი დალაგებაა; სიმრავლეების სისტემა ციკლის შემოწმებას თითქმის უფასოს ხდის.`},bigO:`O(E log E)`},classic:`kruskal`},{id:`min-cable`,topic:`graphs`,difficulty:3,title:{en:`Shortest cable (Prim)`,ru:`Самый короткий кабель (Прим)`,ka:`უმოკლესი კაბელი (პრიმი)`},statement:{en:"Houses stand at grid points `(x, y)`. A cable between two houses has length `abs(x1 - x2) + abs(y1 - y2)`. Return the smallest total length of cable that connects all houses.\n\nEvery pair can be linked, so the graph is dense: grow a tree with Prim's algorithm in O(n²).",ru:"Дома стоят в точках сетки `(x, y)`. Кабель между двумя домами имеет длину `abs(x1 - x2) + abs(y1 - y2)`. Верните наименьшую общую длину кабеля, соединяющего все дома.\n\nСоединить можно любую пару, поэтому граф плотный: растите дерево алгоритмом Прима за O(n²).",ka:"სახლები ბადის წერტილებში დგას `(x, y)`. ორ სახლს შორის კაბელის სიგრძეა `abs(x1 - x2) + abs(y1 - y2)`. დააბრუნეთ კაბელის უმცირესი ჯამური სიგრძე, რომელიც ყველა სახლს აერთებს.\n\nნებისმიერი წყვილის შეერთება შეიძლება, ამიტომ გრაფი მკვრივია: ხე პრიმის ალგორითმით გაზარდეთ O(n²)-ში."},fn:`min_cable`,signature:`min_cable(points: list[tuple[int, int]]) -> int`,starter:`def min_cable(points):
    n = len(points)
    if n < 2:
        return 0
    total = 0
    return total
`,examples:[0,4],tests:[{args:`[(0, 0), (2, 2), (3, 10), (5, 2), (7, 0)]`,expected:`20`},{args:`[]`,expected:`0`},{args:`[(4, 4)]`,expected:`0`},{args:`[(0, 0), (0, 5)]`,expected:`5`},{args:`[(3, 12), (-2, 5), (-4, 1)]`,expected:`18`},{args:`[(0, 0), (1, 1), (1, 0), (-1, 1)]`,expected:`4`}],hints:[{en:"Keep `best[v]`: the shortest cable from house `v` to the tree so far. Start with `best[0] = 0` and infinity elsewhere.",ru:"Храните `best[v]` — самый короткий кабель от дома `v` до текущего дерева. Начните с `best[0] = 0` и бесконечности для остальных.",ka:"შეინახეთ `best[v]` — უმოკლესი კაბელი `v` სახლიდან მიმდინარე ხემდე. დაიწყეთ `best[0] = 0`-ით და უსასრულობით დანარჩენებისთვის."},{en:"`n` times: pick the house outside the tree with the smallest `best`, add it and its `best` to the total, then lower `best` of every outside house through it.",ru:"`n` раз: выберите дом вне дерева с наименьшим `best`, добавьте его и его `best` к сумме, затем уменьшите `best` всех внешних домов через него.",ka:"`n`-ჯერ: აირჩიეთ ხის გარეთ სახლი უმცირესი `best`-ით, დაამატეთ ის და მისი `best` ჯამს, შემდეგ მისი მეშვეობით შეამცირეთ ყველა გარე სახლის `best`."}],solution:{code:`def min_cable(points):
    n = len(points)
    if n < 2:
        return 0
    INF = float("inf")
    best = [INF] * n
    in_tree = [False] * n
    best[0] = 0
    total = 0
    for _ in range(n):
        u = min((i for i in range(n) if not in_tree[i]), key=lambda i: best[i])
        in_tree[u] = True
        total += best[u]
        for v in range(n):
            if not in_tree[v]:
                d = abs(points[u][0] - points[v][0]) + abs(points[u][1] - points[v][1])
                if d < best[v]:
                    best[v] = d
    return total
`,explain:{en:`The cheapest cable from the tree to an outside house is always part of some optimal network (cut property). With n houses there are about n²/2 possible cables, and this version touches each pair once, so O(n²) is as good as reading the input.`,ru:`Самый дешёвый кабель от дерева к внешнему дому всегда входит в какую-то оптимальную сеть (свойство разреза). Для n домов возможных кабелей около n²/2, и эта версия касается каждой пары один раз, так что O(n²) — не хуже, чем просто прочитать вход.`,ka:`ხიდან გარე სახლამდე ყველაზე იაფი კაბელი ყოველთვის რომელიმე ოპტიმალურ ქსელში შედის (ჭრილის თვისება). n სახლისთვის შესაძლო კაბელი დაახლოებით n²/2-ია და ეს ვერსია ყოველ წყვილს ერთხელ ეხება, ამიტომ O(n²) შემავალი მონაცემების წაკითხვაზე უარესი არ არის.`},bigO:`O(n²)`},classic:`prim`},{id:`bellman-ford`,topic:`graphs`,difficulty:3,title:{en:`Negative edges (Bellman–Ford)`,ru:`Отрицательные рёбра (Беллман–Форд)`,ka:`უარყოფითი წიბოები (ბელმან–ფორდი)`},statement:{en:"`n` vertices, one-way edges `(u, v, w)` where `w` may be negative. Return the list of shortest distances from `src` (`None` for unreachable vertices), or `None` instead of the list if a negative cycle can be reached from `src`.\n\nDijkstra fails here. Use Bellman–Ford.",ru:"`n` вершин, односторонние рёбра `(u, v, w)`, где `w` может быть отрицательным. Верните список кратчайших расстояний от `src` (`None` для недостижимых вершин) или `None` вместо списка, если из `src` достижим отрицательный цикл.\n\nДейкстра здесь не работает. Используйте Беллмана–Форда.",ka:"`n` წვერო, ცალმხრივი წიბოები `(u, v, w)`, სადაც `w` შეიძლება უარყოფითი იყოს. დააბრუნეთ `src`-დან უმოკლესი მანძილების სია (`None` მიუღწეველი წვეროებისთვის) ან `None` სიის ნაცვლად, თუ `src`-დან უარყოფითი ციკლი მიიღწევა.\n\nდეიკსტრა აქ არ მუშაობს. გამოიყენეთ ბელმან–ფორდი."},fn:`bellman_ford`,signature:`bellman_ford(n: int, edges: list[tuple[int, int, int]], src: int) -> list[int | None] | None`,starter:`def bellman_ford(n, edges, src):
    dist = [None] * n
    dist[src] = 0
    return dist
`,examples:[0,1],tests:[{args:`6, [(0, 1, 4), (0, 2, 5), (2, 1, -3), (1, 3, 4), (2, 4, 6), (3, 4, 2), (3, 5, 5), (4, 5, -1)], 0`,expected:`[0, 2, 5, 6, 8, 7]`},{args:`3, [(0, 1, 1), (1, 2, -1), (2, 1, -1)], 0`,expected:`None`},{args:`3, [(1, 2, -5), (2, 1, -5)], 0`,expected:`[0, None, None]`},{args:`1, [], 0`,expected:`[0]`},{args:`4, [(0, 1, 2), (1, 2, -4), (0, 2, 1), (2, 3, 3)], 0`,expected:`[0, 2, -2, 1]`}],hints:[{en:"Repeat `n - 1` times: for every edge, if `dist[u]` is known and `dist[u] + w` beats `dist[v]` (or `dist[v]` is `None`), update `dist[v]`.",ru:"Повторите `n - 1` раз: для каждого ребра, если `dist[u]` известно и `dist[u] + w` лучше `dist[v]` (или `dist[v]` равно `None`), обновите `dist[v]`.",ka:"გაიმეორეთ `n - 1`-ჯერ: ყოველი წიბოსთვის, თუ `dist[u]` ცნობილია და `dist[u] + w` ჯობს `dist[v]`-ს (ან `dist[v]` არის `None`), განაახლეთ `dist[v]`."},{en:"Then check every edge once more. If any of them could still improve a distance, return `None`.",ru:"Затем проверьте каждое ребро ещё раз. Если какое-то ещё может улучшить расстояние, верните `None`.",ka:"შემდეგ ყოველი წიბო კიდევ ერთხელ შეამოწმეთ. თუ რომელიმეს ისევ შეუძლია მანძილის გაუმჯობესება, დააბრუნეთ `None`."}],solution:{code:`def bellman_ford(n, edges, src):
    dist = [None] * n
    dist[src] = 0
    for _ in range(n - 1):
        for u, v, w in edges:
            if dist[u] is not None and (dist[v] is None or dist[u] + w < dist[v]):
                dist[v] = dist[u] + w
    for u, v, w in edges:
        if dist[u] is not None and (dist[v] is None or dist[u] + w < dist[v]):
            return None
    return dist
`,explain:{en:`A shortest path uses at most n − 1 edges, and pass k fixes every path with k edges. If pass n still finds an improvement, the path can be made shorter forever, which only a negative cycle allows.`,ru:`Кратчайший путь использует не больше n − 1 рёбер, а k-й проход фиксирует все пути из k рёбер. Если n-й проход всё ещё находит улучшение, путь можно укорачивать бесконечно, а это возможно только с отрицательным циклом.`,ka:`უმოკლესი გზა მაქსიმუმ n − 1 წიბოს იყენებს, k-ური გავლა კი k წიბოიან ყველა გზას აფიქსირებს. თუ n-ური გავლა ისევ პოულობს გაუმჯობესებას, გზის დამოკლება უსასრულოდ შეიძლება, რაც მხოლოდ უარყოფითი ციკლითაა შესაძლებელი.`},bigO:`O(V · E)`},classic:`bellman-ford`},{id:`all-pairs`,topic:`graphs`,difficulty:2,title:{en:`All pairs (Floyd–Warshall)`,ru:`Все пары (Флойд–Уоршелл)`,ka:`ყველა წყვილი (ფლოიდ–უორშელი)`},statement:{en:"`n` vertices and one-way edges `(u, v, w)`; weights may be negative but there are no negative cycles. Return an `n × n` table where cell `[i][j]` is the shortest distance from `i` to `j`, `0` on the diagonal and `None` if `j` cannot be reached.\n\nUse three nested loops, with the middle vertex `k` outermost.",ru:"`n` вершин и односторонние рёбра `(u, v, w)`; веса могут быть отрицательными, но отрицательных циклов нет. Верните таблицу `n × n`, где клетка `[i][j]` — кратчайшее расстояние от `i` до `j`, `0` на диагонали и `None`, если `j` недостижима.\n\nИспользуйте три вложенных цикла, промежуточная вершина `k` — во внешнем.",ka:"`n` წვერო და ცალმხრივი წიბოები `(u, v, w)`; წონები შეიძლება უარყოფითი იყოს, მაგრამ უარყოფითი ციკლები არ არის. დააბრუნეთ `n × n` ცხრილი, სადაც უჯრა `[i][j]` არის უმოკლესი მანძილი `i`-დან `j`-მდე, `0` დიაგონალზე და `None`, თუ `j` მიუღწეველია.\n\nგამოიყენეთ სამი ჩადგმული ციკლი, შუალედური წვერო `k` — გარე ციკლში."},fn:`all_pairs`,signature:`all_pairs(n: int, edges: list[tuple[int, int, int]]) -> list[list[int | None]]`,starter:`def all_pairs(n, edges):
    d = [[None] * n for _ in range(n)]
    return d
`,examples:[0,3],tests:[{args:`3, [(0, 1, 4), (1, 2, 1), (0, 2, 7)]`,expected:`[[0, 4, 5], [None, 0, 1], [None, None, 0]]`},{args:`1, []`,expected:`[[0]]`},{args:`2, [(0, 1, 3)]`,expected:`[[0, 3], [None, 0]]`},{args:`4, [(0, 1, 5), (1, 2, -2), (2, 0, 1), (2, 3, 4)]`,expected:`[[0, 5, 3, 7], [-1, 0, -2, 2], [1, 6, 0, 4], [None, None, None, 0]]`},{args:`3, [(0, 1, 2), (0, 1, 1), (1, 0, 1)]`,expected:`[[0, 1, None], [1, 0, None], [None, None, 0]]`}],hints:[{en:"Fill the table: `0` on the diagonal, and for each edge keep the smallest `w` for `d[u][v]` (there can be two edges between the same pair).",ru:"Заполните таблицу: `0` на диагонали, а для каждого ребра храните наименьший `w` в `d[u][v]` (между одной парой может быть два ребра).",ka:"შეავსეთ ცხრილი: `0` დიაგონალზე, ყოველი წიბოსთვის კი `d[u][v]`-ში უმცირესი `w` შეინახეთ (ერთ წყვილს შორის შეიძლება ორი წიბო იყოს)."},{en:"`for k`, `for i`, `for j`: if `d[i][k]` and `d[k][j]` are both known and their sum beats `d[i][j]` (or it is `None`), replace it.",ru:"`for k`, `for i`, `for j`: если `d[i][k]` и `d[k][j]` оба известны и их сумма лучше `d[i][j]` (или там `None`), замените.",ka:"`for k`, `for i`, `for j`: თუ `d[i][k]` და `d[k][j]` ორივე ცნობილია და მათი ჯამი ჯობს `d[i][j]`-ს (ან იქ `None`-ა), შეცვალეთ."}],solution:{code:`def all_pairs(n, edges):
    d = [[None] * n for _ in range(n)]
    for i in range(n):
        d[i][i] = 0
    for u, v, w in edges:
        if d[u][v] is None or w < d[u][v]:
            d[u][v] = w
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if d[i][k] is not None and d[k][j] is not None:
                    through = d[i][k] + d[k][j]
                    if d[i][j] is None or through < d[i][j]:
                        d[i][j] = through
    return d
`,explain:{en:`After the round for k, every cell holds the shortest path whose middle vertices are among 0…k. The order of the loops matters: k must be outermost, or a path through a later vertex is used before it is ready.`,ru:`После раунда для k каждая клетка хранит кратчайший путь, промежуточные вершины которого из 0…k. Порядок циклов важен: k должен быть внешним, иначе путь через более позднюю вершину будет использован раньше, чем он готов.`,ka:`k-ს რაუნდის შემდეგ ყოველი უჯრა ინახავს უმოკლეს გზას, რომლის შუალედური წვეროები 0…k-დანაა. ციკლების რიგი მნიშვნელოვანია: k გარე უნდა იყოს, თორემ უფრო გვიანდელ წვეროზე გამავალი გზა მზადყოფნამდე იქნება გამოყენებული.`},bigO:`O(n³)`},classic:`floyd-warshall`},{id:`huffman-bits`,topic:`strings`,difficulty:3,title:{en:`Compress with Huffman`,ru:`Сжатие Хаффманом`,ka:`ჰაფმანით შეკუმშვა`},statement:{en:`Return how many bits \`text\` takes when encoded with an optimal Huffman code. If the text has only one distinct character, each character costs 1 bit. An empty text takes 0 bits.

You do not need the codes themselves: each merge of two weights adds their sum to the total.`,ru:`Верните, сколько бит займёт \`text\` при кодировании оптимальным кодом Хаффмана. Если в тексте только один различный символ, каждый стоит 1 бит. Пустой текст — 0 бит.

Сами коды не нужны: каждое слияние двух весов добавляет их сумму к итогу.`,ka:`დააბრუნეთ, რამდენ ბიტს დაიკავებს \`text\` ოპტიმალური ჰაფმანის კოდით კოდირებისას. თუ ტექსტში მხოლოდ ერთი განსხვავებული სიმბოლოა, თითოეული 1 ბიტი ღირს. ცარიელი ტექსტი — 0 ბიტი.

თავად კოდები არ გჭირდებათ: ორი წონის ყოველი შერწყმა მათ ჯამს ჯამურს უმატებს.`},fn:`huffman_bits`,signature:`huffman_bits(text: str) -> int`,starter:`import heapq

def huffman_bits(text):
    counts = {}
    for ch in text:
        counts[ch] = counts.get(ch, 0) + 1
    return 0
`,examples:[0,4],tests:[{args:`'abracadabra'`,expected:`23`},{args:`''`,expected:`0`},{args:`'aaaa'`,expected:`4`},{args:`'ab'`,expected:`2`},{args:`'aaabbc'`,expected:`9`},{args:`'mississippi'`,expected:`21`},{args:`'this is an example of a huffman tree'`,expected:`135`}],hints:[{en:"Put the counts in a heap: `heap = list(counts.values())`, `heapq.heapify(heap)`.",ru:"Положите частоты в кучу: `heap = list(counts.values())`, `heapq.heapify(heap)`.",ka:"სიხშირეები გროვაში ჩადეთ: `heap = list(counts.values())`, `heapq.heapify(heap)`."},{en:"While more than one weight is left: pop the two smallest, add their sum to `bits`, push the sum back. Handle the one-character case separately.",ru:"Пока осталось больше одного веса: достаньте два наименьших, прибавьте их сумму к `bits`, положите сумму обратно. Случай одного символа обработайте отдельно.",ka:"სანამ ერთზე მეტი წონა დარჩა: ამოიღეთ ორი უმცირესი, მათი ჯამი `bits`-ს დაუმატეთ, ჯამი უკან ჩადეთ. ერთი სიმბოლოს შემთხვევა ცალკე დაამუშავეთ."}],solution:{code:`import heapq

def huffman_bits(text):
    counts = {}
    for ch in text:
        counts[ch] = counts.get(ch, 0) + 1
    if len(counts) == 1:
        return len(text)
    heap = list(counts.values())
    heapq.heapify(heap)
    bits = 0
    while len(heap) > 1:
        merged = heapq.heappop(heap) + heapq.heappop(heap)
        bits += merged
        heapq.heappush(heap, merged)
    return bits
`,explain:{en:`A character at depth d in the tree costs d bits each time it appears. Every merge pushes all characters below it one level deeper, so adding the merged weight counts exactly one extra bit for each of their occurrences.`,ru:`Символ на глубине d в дереве стоит d бит при каждом появлении. Каждое слияние опускает все символы под ним на уровень глубже, поэтому прибавление веса слияния учитывает ровно один дополнительный бит на каждое их появление.`,ka:`ხეში d სიღრმეზე მყოფი სიმბოლო ყოველ გამოჩენაზე d ბიტი ღირს. ყოველი შერწყმა მის ქვეშ მყოფ ყველა სიმბოლოს ერთი დონით ღრმად წევს, ამიტომ შერწყმის წონის დამატება ზუსტად ერთ დამატებით ბიტს ითვლის მათ ყოველ გამოჩენაზე.`},bigO:`O(k log k)`},classic:`huffman`},{id:`count-queens`,topic:`recursion`,difficulty:3,title:{en:`N queens`,ru:`N ферзей`,ka:`N ლაზიერი`},statement:{en:"Return the number of ways to place `n` queens on an `n × n` board so that no two share a row, a column or a diagonal.\n\nPlace one queen per row and backtrack as soon as a row has no safe column.",ru:"Верните число способов расставить `n` ферзей на доске `n × n` так, чтобы никакие два не стояли в одной строке, столбце или на одной диагонали.\n\nСтавьте по ферзю в строку и возвращайтесь, как только в строке нет безопасного столбца.",ka:"დააბრუნეთ `n` ლაზიერის `n × n` დაფაზე ისე განლაგების გზების რაოდენობა, რომ არცერთი ორი ერთ სტრიქონში, სვეტში ან დიაგონალზე არ იდგეს.\n\nთითო ლაზიერი დასვით სტრიქონში და დაბრუნდით, როგორც კი სტრიქონში უსაფრთხო სვეტი აღარ არის."},fn:`count_queens`,signature:`count_queens(n: int) -> int`,starter:`def count_queens(n):
    cols, diag1, diag2 = set(), set(), set()

    def place(row):
        return 0

    return place(0)
`,examples:[3,6],tests:[{args:`1`,expected:`1`},{args:`2`,expected:`0`},{args:`3`,expected:`0`},{args:`4`,expected:`2`},{args:`5`,expected:`10`},{args:`6`,expected:`4`},{args:`8`,expected:`92`}],hints:[{en:"Two queens share a diagonal when `row + col` or `row - col` is equal. Keep three sets for used columns and both kinds of diagonal.",ru:"Два ферзя на одной диагонали, если у них равны `row + col` или `row - col`. Храните три множества: занятые столбцы и оба вида диагоналей.",ka:"ორი ლაზიერი ერთ დიაგონალზეა, თუ მათი `row + col` ან `row - col` ტოლია. შეინახეთ სამი სიმრავლე: დაკავებული სვეტები და ორივე სახის დიაგონალი."},{en:"`place(row)` returns 1 when `row == n`. Otherwise for each free column: add it to the sets, add `place(row + 1)` to the count, then remove it again.",ru:"`place(row)` возвращает 1 при `row == n`. Иначе для каждого свободного столбца: добавьте его в множества, прибавьте `place(row + 1)` к счёту, затем снова уберите.",ka:"`place(row)` აბრუნებს 1-ს, როცა `row == n`. სხვა შემთხვევაში ყოველი თავისუფალი სვეტისთვის: დაამატეთ სიმრავლეებში, მთვლელს დაუმატეთ `place(row + 1)`, შემდეგ ისევ ამოიღეთ."}],solution:{code:`def count_queens(n):
    cols, diag1, diag2 = set(), set(), set()

    def place(row):
        if row == n:
            return 1
        total = 0
        for c in range(n):
            if c in cols or row + c in diag1 or row - c in diag2:
                continue
            cols.add(c)
            diag1.add(row + c)
            diag2.add(row - c)
            total += place(row + 1)
            cols.remove(c)
            diag1.remove(row + c)
            diag2.remove(row - c)
        return total

    return place(0)
`,explain:{en:`Removing the queen after the recursive call is the backtracking step: the sets return to the state before the choice, so the next column is tried on a clean board. Whole branches are cut the moment they conflict.`,ru:`Снятие ферзя после рекурсивного вызова и есть шаг возврата: множества возвращаются к состоянию до выбора, и следующий столбец пробуется на чистой доске. Целые ветки отсекаются в момент конфликта.`,ka:`რეკურსიული გამოძახების შემდეგ ლაზიერის აღება არის დაბრუნების ნაბიჯი: სიმრავლეები არჩევანამდელ მდგომარეობას უბრუნდება და შემდეგი სვეტი სუფთა დაფაზე იცდება. მთელი შტოები კონფლიქტის მომენტში იჭრება.`},bigO:`O(n!)`},classic:`queens`},{id:`knight-moves`,topic:`graphs`,difficulty:2,title:{en:`Knight's shortest route`,ru:`Кратчайший путь коня`,ka:`მხედრის უმოკლესი გზა`},statement:{en:"A chess knight stands on `start` of an `n × n` board; squares are `(row, col)` from `0`. Return the fewest knight moves to reach `goal`, or `-1` if it is impossible.\n\nEvery move costs the same, so breadth-first search finds the answer.",ru:"Шахматный конь стоит на клетке `start` доски `n × n`; клетки — `(row, col)` с `0`. Верните наименьшее число ходов конём до `goal` или `-1`, если это невозможно.\n\nВсе ходы стоят одинаково, поэтому ответ находит поиск в ширину.",ka:"საჭადრაკო მხედარი `n × n` დაფის `start` უჯრაზე დგას; უჯრები `(row, col)`-ია `0`-დან. დააბრუნეთ მხედრის სვლების უმცირესი რაოდენობა `goal`-მდე ან `-1`, თუ ეს შეუძლებელია.\n\nყველა სვლა ერთნაირი ღირს, ამიტომ პასუხს სიგანეში ძებნა პოულობს."},fn:`knight_moves`,signature:`knight_moves(n: int, start: tuple[int, int], goal: tuple[int, int]) -> int`,starter:`from collections import deque

def knight_moves(n, start, goal):
    jumps = [(1, 2), (2, 1), (2, -1), (1, -2), (-1, -2), (-2, -1), (-2, 1), (-1, 2)]
    return -1
`,examples:[0,3],tests:[{args:`8, (0, 0), (7, 7)`,expected:`6`},{args:`8, (0, 0), (0, 0)`,expected:`0`},{args:`8, (0, 0), (1, 2)`,expected:`1`},{args:`3, (0, 0), (1, 1)`,expected:`-1`},{args:`4, (0, 0), (3, 3)`,expected:`2`},{args:`5, (0, 0), (4, 4)`,expected:`4`},{args:`8, (3, 3), (4, 3)`,expected:`3`}],hints:[{en:"Store `dist = {start: 0}` and a `deque` with `start`. Pop from the left; the first time you pop `goal`, return its distance.",ru:"Храните `dist = {start: 0}` и `deque` со `start`. Доставайте слева; как только достанете `goal`, верните его расстояние.",ka:"შეინახეთ `dist = {start: 0}` და `deque` `start`-ით. ამოიღეთ მარცხნიდან; როგორც კი `goal`-ს ამოიღებთ, დააბრუნეთ მისი მანძილი."},{en:"For each of the 8 jumps, keep squares inside the board that are not in `dist` yet: give them distance + 1 and append them.",ru:"Для каждого из 8 прыжков оставляйте клетки внутри доски, которых ещё нет в `dist`: дайте им расстояние + 1 и добавьте в очередь.",ka:"8 ნახტომიდან თითოეულისთვის დატოვეთ დაფის შიგნით უჯრები, რომლებიც ჯერ `dist`-ში არ არის: მიეცით მანძილი + 1 და რიგში დაამატეთ."}],solution:{code:`from collections import deque

def knight_moves(n, start, goal):
    jumps = [(1, 2), (2, 1), (2, -1), (1, -2), (-1, -2), (-2, -1), (-2, 1), (-1, 2)]
    dist = {tuple(start): 0}
    queue = deque([tuple(start)])
    while queue:
        r, c = queue.popleft()
        if (r, c) == tuple(goal):
            return dist[(r, c)]
        for dr, dc in jumps:
            nxt = (r + dr, c + dc)
            if 0 <= nxt[0] < n and 0 <= nxt[1] < n and nxt not in dist:
                dist[nxt] = dist[(r, c)] + 1
                queue.append(nxt)
    return -1
`,explain:{en:`The queue releases squares in rings of 0, 1, 2, … moves, so the first time a square appears it is reached by the fewest moves. On a 3 × 3 board the centre is unreachable, which is why the answer can be −1.`,ru:`Очередь выдаёт клетки кольцами по 0, 1, 2, … ходов, поэтому клетка впервые появляется на наименьшем числе ходов. На доске 3 × 3 центр недостижим — вот почему ответ может быть −1.`,ka:`რიგი უჯრებს რგოლებად იძლევა 0, 1, 2, … სვლით, ამიტომ უჯრა პირველად სვლების უმცირესი რაოდენობით ჩნდება. 3 × 3 დაფაზე ცენტრი მიუღწეველია — ამიტომ შეიძლება პასუხი −1 იყოს.`},bigO:`O(n²)`},classic:`bfs`},{id:`course-order`,topic:`graphs`,difficulty:2,title:{en:`Course order (Kahn)`,ru:`Порядок курсов (Кан)`,ka:`კურსების რიგი (კანი)`},statement:{en:"Courses are numbered `0 … n-1`. A pair `(a, b)` means course `a` must come before course `b`. Return an order that respects every pair; when several courses are available, take the smallest number first. Return `None` if no order exists.\n\nUse Kahn's algorithm with a heap of ready courses.",ru:"Курсы пронумерованы `0 … n-1`. Пара `(a, b)` означает, что курс `a` должен идти раньше курса `b`. Верните порядок, соблюдающий все пары; если доступно несколько курсов, берите сначала наименьший номер. Верните `None`, если порядка не существует.\n\nИспользуйте алгоритм Кана с кучей готовых курсов.",ka:"კურსები დანომრილია `0 … n-1`. წყვილი `(a, b)` ნიშნავს, რომ კურსი `a` კურს `b`-ზე ადრე უნდა იყოს. დააბრუნეთ რიგი, რომელიც ყველა წყვილს იცავს; თუ რამდენიმე კურსია ხელმისაწვდომი, ჯერ უმცირესი ნომერი აიღეთ. დააბრუნეთ `None`, თუ რიგი არ არსებობს.\n\nგამოიყენეთ კანის ალგორითმი მზა კურსების გროვით."},fn:`course_order`,signature:`course_order(n: int, prereqs: list[tuple[int, int]]) -> list[int] | None`,starter:`import heapq

def course_order(n, prereqs):
    after = [[] for _ in range(n)]
    indegree = [0] * n
    order = []
    return order
`,examples:[0,2],tests:[{args:`4, [(0, 1), (0, 2), (1, 3), (2, 3)]`,expected:`[0, 1, 2, 3]`},{args:`3, []`,expected:`[0, 1, 2]`},{args:`2, [(0, 1), (1, 0)]`,expected:`None`},{args:`4, [(3, 0), (2, 1)]`,expected:`[2, 1, 3, 0]`},{args:`5, [(0, 1), (1, 2), (2, 0), (3, 4)]`,expected:`None`},{args:`6, [(5, 2), (5, 0), (4, 0), (4, 1), (2, 3), (3, 1)]`,expected:`[4, 5, 0, 2, 3, 1]`}],hints:[{en:"For each pair `(a, b)`: `after[a].append(b)` and `indegree[b] += 1`. Courses with `indegree` 0 go into a heap.",ru:"Для каждой пары `(a, b)`: `after[a].append(b)` и `indegree[b] += 1`. Курсы с `indegree` 0 положите в кучу.",ka:"ყოველი წყვილისთვის `(a, b)`: `after[a].append(b)` და `indegree[b] += 1`. `indegree` 0-იანი კურსები გროვაში ჩადეთ."},{en:"Pop the smallest ready course, append it, lower `indegree` of each course in `after[u]` and push those that reach 0. If the order is shorter than `n`, there was a cycle.",ru:"Доставайте наименьший готовый курс, добавляйте его, уменьшайте `indegree` каждого курса в `after[u]` и кладите в кучу те, что дошли до 0. Если порядок короче `n`, был цикл.",ka:"ამოიღეთ უმცირესი მზა კურსი, დაამატეთ, შეამცირეთ ყოველი კურსის `indegree` `after[u]`-ში და გროვაში ჩადეთ ის, ვინც 0-ს მიაღწია. თუ რიგი `n`-ზე მოკლეა, ციკლი იყო."}],solution:{code:`import heapq

def course_order(n, prereqs):
    after = [[] for _ in range(n)]
    indegree = [0] * n
    for a, b in prereqs:
        after[a].append(b)
        indegree[b] += 1
    ready = [v for v in range(n) if indegree[v] == 0]
    heapq.heapify(ready)
    order = []
    while ready:
        u = heapq.heappop(ready)
        order.append(u)
        for v in after[u]:
            indegree[v] -= 1
            if indegree[v] == 0:
                heapq.heappush(ready, v)
    return order if len(order) == n else None
`,explain:{en:`A course is taken only after all its prerequisites, because its counter reaches 0 only then. Courses on a cycle wait for each other and never reach 0, so they are left out and the length check catches them.`,ru:`Курс берётся только после всех своих пререквизитов, потому что его счётчик доходит до 0 лишь тогда. Курсы на цикле ждут друг друга и никогда не доходят до 0, поэтому остаются за бортом, и проверка длины их ловит.`,ka:`კურსი მხოლოდ ყველა წინაპირობის შემდეგ აიღება, რადგან მისი მთვლელი მხოლოდ მაშინ აღწევს 0-ს. ციკლზე მყოფი კურსები ერთმანეთს ელოდებიან და 0-ს ვერასოდეს აღწევენ, ამიტომ გარეთ რჩებიან და სიგრძის შემოწმება მათ იჭერს.`},bigO:`O(E + V log V)`},classic:`topo-sort`}],a=[{id:`tick-tock`,topic:`basics`,difficulty:1,title:{en:`Tick, tock, ticktock`,ru:`Тик, так, тиктак`,ka:`ტიკ, ტაკ, ტიკტაკ`},statement:{en:'A metronome app counts from 1 to `n`. On every multiple of 3 it says `"Tick"`, on every multiple of 5 it says `"Tock"`, and on multiples of both it says `"TickTock"`. Every other beat is just the number, as a string.\n\nReturn the list of all `n` beats.',ru:'Приложение-метроном считает от 1 до `n`. На каждом числе, кратном 3, оно говорит `"Tick"`, на кратном 5 — `"Tock"`, а на кратном и 3, и 5 — `"TickTock"`. Остальные удары — просто число в виде строки.\n\nВерните список всех `n` ударов.',ka:'მეტრონომის აპლიკაცია ითვლის 1-დან `n`-მდე. 3-ის ყოველ ჯერადზე ის ამბობს `"Tick"`, 5-ის ჯერადზე — `"Tock"`, ხოლო ორივეს ჯერადზე — `"TickTock"`. დანარჩენ დარტყმებზე ის უბრალოდ რიცხვს ამბობს, სტრიქონის სახით.\n\nდააბრუნეთ ყველა `n` დარტყმის სია.'},fn:`tick_tock`,signature:`tick_tock(n: int) -> list[str]`,starter:`def tick_tock(n):
    beats = []
    # count from 1 to n and fill the list
    return beats
`,examples:[1,4],tests:[{args:`1`,expected:`['1']`},{args:`5`,expected:`['1', '2', 'Tick', '4', 'Tock']`},{args:`0`,expected:`[]`},{args:`3`,expected:`['1', '2', 'Tick']`},{args:`15`,expected:`['1', '2', 'Tick', '4', 'Tock', 'Tick', '7', '8', 'Tick', 'Tock', '11', 'Tick', '13', '14', 'TickTock']`},{args:`16`,expected:`['1', '2', 'Tick', '4', 'Tock', 'Tick', '7', '8', 'Tick', 'Tock', '11', 'Tick', '13', '14', 'TickTock', '16']`}],hints:[{en:"The `%` operator gives the remainder. `i % 3 == 0` means `i` is a multiple of 3.",ru:"Оператор `%` даёт остаток. `i % 3 == 0` значит, что `i` кратно 3.",ka:"ოპერატორი `%` ნაშთს იძლევა. `i % 3 == 0` ნიშნავს, რომ `i` 3-ის ჯერადია."},{en:`Check the "both" case first (a multiple of 15). Otherwise "Tick" wins before you ever reach "TickTock".`,ru:`Сначала проверьте случай «оба сразу» (кратно 15). Иначе «Tick» сработает раньше, чем вы дойдёте до «TickTock».`,ka:`ჯერ „ორივე ერთად“ შემთხვევა შეამოწმეთ (15-ის ჯერადი). თორემ „Tick“ გაიმარჯვებს, სანამ „TickTock“-მდე მიხვალთ.`}],solution:{code:`def tick_tock(n):
    beats = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            beats.append("TickTock")
        elif i % 3 == 0:
            beats.append("Tick")
        elif i % 5 == 0:
            beats.append("Tock")
        else:
            beats.append(str(i))
    return beats
`,explain:{en:`One pass from 1 to n. The order of the branches matters: a multiple of 15 is also a multiple of 3, so it has to be tested first.`,ru:`Один проход от 1 до n. Порядок веток важен: число, кратное 15, кратно и 3, поэтому его надо проверять первым.`,ka:`ერთი გავლა 1-დან n-მდე. განშტოებების რიგს მნიშვნელობა აქვს: 15-ის ჯერადი 3-ის ჯერადიც არის, ამიტომ ის პირველი უნდა შემოწმდეს.`},bigO:`O(n)`}},{id:`georgian-letters`,topic:`strings`,difficulty:1,title:{en:`Count the Mkhedruli`,ru:`Считаем мхедрули`,ka:`დავთვალოთ მხედრული ასოები`},statement:{en:"The modern Georgian alphabet, Mkhedruli, has 33 letters, from `ა` to `ჰ`. In Unicode they sit side by side, from U+10D0 to U+10F0.\n\nWrite `count_georgian(text)` that returns how many Georgian letters the text contains. Spaces, digits, punctuation and Latin letters do not count.",ru:"В современном грузинском алфавите, мхедрули, 33 буквы — от `ა` до `ჰ`. В Unicode они идут подряд, от U+10D0 до U+10F0.\n\nНапишите `count_georgian(text)`, которая возвращает, сколько грузинских букв в тексте. Пробелы, цифры, знаки препинания и латинские буквы не считаются.",ka:"თანამედროვე ქართულ ანბანს, მხედრულს, 33 ასო აქვს, `ა`-დან `ჰ`-მდე. Unicode-ში ისინი ერთმანეთის მიყოლებით დგანან, U+10D0-დან U+10F0-მდე.\n\nდაწერეთ ფუნქცია `count_georgian(text)`, რომელიც დააბრუნებს, რამდენი ქართული ასოა ტექსტში. ჰარები, ციფრები, სასვენი ნიშნები და ლათინური ასოები არ ითვლება."},fn:`count_georgian`,signature:`count_georgian(text: str) -> int`,starter:`def count_georgian(text):
    # look at every character
    return 0
`,examples:[0,1],tests:[{args:`'გამარჯობა'`,expected:`9`},{args:`'Hello, საქართველო!'`,expected:`10`},{args:`''`,expected:`0`},{args:`'Tbilisi 2026'`,expected:`0`},{args:`'მე მიყვარს Python'`,expected:`9`},{args:`'ჰაერი და ჭადარი'`,expected:`13`},{args:`'ა-ბ-გ'`,expected:`3`}],hints:[{en:"`ord(ch)` gives the code point of a character. Compare it with `0x10D0` and `0x10F0`.",ru:"`ord(ch)` возвращает код символа. Сравните его с `0x10D0` и `0x10F0`.",ka:"`ord(ch)` სიმბოლოს კოდს გაძლევთ. შეადარეთ ის `0x10D0`-სა და `0x10F0`-ს."},{en:"Python lets you chain comparisons, and they work on characters directly: `'ა' <= ch <= 'ჰ'`.",ru:"В Python можно записывать двойные сравнения, и они работают прямо на символах: `'ა' <= ch <= 'ჰ'`.",ka:"Python-ში შედარებების გადაბმა შეიძლება და ისინი პირდაპირ სიმბოლოებზეც მუშაობს: `'ა' <= ch <= 'ჰ'`."}],solution:{code:`def count_georgian(text):
    count = 0
    for ch in text:
        if "ა" <= ch <= "ჰ":
            count += 1
    return count
`,explain:{en:`Characters compare by code point, and the 33 letters form one unbroken block, so one chained comparison tests each character. A single pass over the text.`,ru:`Символы сравниваются по кодам, а 33 буквы идут сплошным блоком, поэтому одно двойное сравнение проверяет каждый символ. Один проход по тексту.`,ka:`სიმბოლოები კოდებით დარდება, ხოლო 33 ასო ერთ უწყვეტ ბლოკს ქმნის, ამიტომ ერთი გადაბმული შედარება ყოველ სიმბოლოს ამოწმებს. ტექსტზე ერთი გავლა.`},bigO:`O(n)`}},{id:`palindrome`,topic:`strings`,difficulty:1,title:{en:`Reads the same both ways`,ru:`Читается одинаково`,ka:`ორივე მხრიდან ერთნაირად`},statement:{en:'A palindrome reads the same forwards and backwards. Here we only look at letters and digits and ignore case, so `"Never odd or even"` counts.\n\nWrite `is_palindrome(s)` that returns `True` or `False`.',ru:'Палиндром читается одинаково слева направо и справа налево. Здесь мы смотрим только на буквы и цифры и не различаем регистр, поэтому `"Never odd or even"` подходит.\n\nНапишите `is_palindrome(s)`, которая возвращает `True` или `False`.',ka:'პალინდრომი ერთნაირად იკითხება თავიდანაც და ბოლოდანაც. აქ მხოლოდ ასოებსა და ციფრებს ვუყურებთ და დიდ და პატარა ასოებს არ ვარჩევთ, ასე რომ `"Never odd or even"` პალინდრომია.\n\nდაწერეთ `is_palindrome(s)`, რომელიც დააბრუნებს `True`-ს ან `False`-ს.'},fn:`is_palindrome`,signature:`is_palindrome(s: str) -> bool`,starter:`def is_palindrome(s):
    # keep only letters and digits, then compare
    return False
`,examples:[0,1],tests:[{args:`'Never odd or even'`,expected:`True`},{args:`'Python'`,expected:`False`},{args:`''`,expected:`True`},{args:`'No lemon, no melon'`,expected:`True`},{args:`'12321'`,expected:`True`},{args:`'ab'`,expected:`False`},{args:`'Was it a car or a cat I saw?'`,expected:`True`},{args:`'abca'`,expected:`False`}],hints:[{en:"Build a cleaned version first: keep the characters where `ch.isalnum()` is true, in lower case.",ru:"Сначала постройте очищенную версию: оставьте символы, для которых `ch.isalnum()` истинно, в нижнем регистре.",ka:"ჯერ გასუფთავებული ვერსია ააწყვეთ: დატოვეთ სიმბოლოები, რომლებისთვისაც `ch.isalnum()` ჭეშმარიტია, პატარა ასოებით."},{en:"A string is a palindrome if it equals its reverse, `t[::-1]`. Or walk two indexes inward from both ends.",ru:"Строка — палиндром, если она равна своему развороту `t[::-1]`. Или идите двумя индексами навстречу с обоих концов.",ka:"სტრიქონი პალინდრომია, თუ ის თავისი შებრუნებული ვერსიის, `t[::-1]`-ის, ტოლია. ან ორი ინდექსით ორივე ბოლოდან შუისკენ იარეთ."}],solution:{code:`def is_palindrome(s):
    t = [ch.lower() for ch in s if ch.isalnum()]
    i, j = 0, len(t) - 1
    while i < j:
        if t[i] != t[j]:
            return False
        i += 1
        j -= 1
    return True
`,explain:{en:`Clean once, then compare the two ends moving inward. It stops at the first mismatch and never builds a reversed copy.`,ru:`Очищаем один раз, затем сравниваем концы, двигаясь к центру. Останавливаемся на первом несовпадении и не строим перевёрнутую копию.`,ka:`ერთხელ ვასუფთავებთ, შემდეგ ბოლოებს ვადარებთ და შუისკენ მივიწევთ. პირველივე შეუსაბამობაზე ვჩერდებით და შებრუნებულ ასლს არ ვქმნით.`},bigO:`O(n)`}},{id:`common-prefix`,topic:`strings`,difficulty:1,title:{en:`The shared beginning`,ru:`Общее начало`,ka:`საერთო დასაწყისი`},statement:{en:`Words in a family often start the same way. Given a list of words, return the longest string that every word starts with. If they share nothing, return \`""\`.

The list always has at least one word.`,ru:`Слова из одного семейства часто начинаются одинаково. Дан список слов. Верните самую длинную строку, с которой начинается каждое слово. Если общего начала нет, верните \`""\`.

В списке всегда есть хотя бы одно слово.`,ka:`ერთი ოჯახის სიტყვები ხშირად ერთნაირად იწყება. მოცემულია სიტყვების სია. დააბრუნეთ ყველაზე გრძელი სტრიქონი, რომლითაც ყველა სიტყვა იწყება. თუ საერთო არაფერი აქვთ, დააბრუნეთ \`""\`.

სიაში ყოველთვის ერთი სიტყვა მაინც არის.`},fn:`common_prefix`,signature:`common_prefix(words: list[str]) -> str`,starter:`def common_prefix(words):
    # compare the words column by column
    return ""
`,examples:[0,1],tests:[{args:`['interview', 'internet', 'interval']`,expected:`'inter'`},{args:`['თბილისი', 'თბილი', 'თბილისელი']`,expected:`'თბილი'`},{args:`['python', 'pyramid', 'pylon']`,expected:`'py'`},{args:`['solo']`,expected:`'solo'`},{args:`['abc', '']`,expected:`''`},{args:`['same', 'same']`,expected:`'same'`},{args:`['cat', 'dog']`,expected:`''`}],hints:[{en:`The answer can be no longer than the shortest word. Compare all words one column at a time.`,ru:`Ответ не длиннее самого короткого слова. Сравнивайте все слова по одному столбцу за раз.`,ka:`პასუხი ყველაზე მოკლე სიტყვაზე გრძელი ვერ იქნება. ყველა სიტყვა სვეტ-სვეტად შეადარეთ.`},{en:"Take `shortest = min(words, key=len)`. At the first column `i` where some `w[i] != shortest[i]`, the answer is `shortest[:i]`.",ru:"Возьмите `shortest = min(words, key=len)`. В первом столбце `i`, где какое-то `w[i] != shortest[i]`, ответ — `shortest[:i]`.",ka:"აიღეთ `shortest = min(words, key=len)`. პირველ სვეტზე `i`, სადაც რომელიმე `w[i] != shortest[i]`, პასუხია `shortest[:i]`."}],solution:{code:`def common_prefix(words):
    shortest = min(words, key=len)
    for i, ch in enumerate(shortest):
        for w in words:
            if w[i] != ch:
                return shortest[:i]
    return shortest
`,explain:{en:`Scan column by column and stop at the first disagreement. Each character of the prefix is checked once per word.`,ru:`Идём по столбцам и останавливаемся на первом расхождении. Каждый символ префикса проверяется один раз в каждом слове.`,ka:`სვეტ-სვეტად მივდივართ და პირველივე განსხვავებაზე ვჩერდებით. პრეფიქსის ყოველი სიმბოლო თითო სიტყვაში ერთხელ მოწმდება.`},bigO:`O(n · m)`}},{id:`exact-change`,topic:`dicts`,difficulty:1,title:{en:`Exact change`,ru:`Без сдачи`,ka:`ზუსტი თანხა`},statement:{en:"You have a row of coins with values `nums` and must pay exactly `target` with two of them. Exactly one pair works.\n\nReturn the indexes `[i, j]` of the two coins, with `i < j`. Try to do it in one pass with a dictionary instead of checking every pair.",ru:"У вас есть ряд монет достоинством `nums`, и нужно заплатить ровно `target` двумя из них. Подходит ровно одна пара.\n\nВерните индексы `[i, j]` этих монет, где `i < j`. Попробуйте сделать это за один проход со словарём, а не перебирать все пары.",ka:"გაქვთ მონეტების რიგი `nums` მნიშვნელობებით და ზუსტად `target` უნდა გადაიხადოთ ორი მონეტით. ასეთი წყვილი ზუსტად ერთია.\n\nდააბრუნეთ ორი მონეტის ინდექსები `[i, j]`, სადაც `i < j`. სცადეთ ერთი გავლით და ლექსიკონით, ყველა წყვილის შემოწმების ნაცვლად."},fn:`pair_indices`,signature:`pair_indices(nums: list[int], target: int) -> list[int]`,starter:`def pair_indices(nums, target):
    seen = {}  # value -> index
    return []
`,examples:[0,2],tests:[{args:`[1, 5, 10, 20], 15`,expected:`[1, 2]`},{args:`[50, 20, 20], 40`,expected:`[1, 2]`},{args:`[3, 8, 12, 7], 10`,expected:`[0, 3]`},{args:`[2, 4], 6`,expected:`[0, 1]`},{args:`[-5, 7, 14, 3], 9`,expected:`[0, 2]`},{args:`[1, 2, 3, 4, 5, 6], 11`,expected:`[4, 5]`}],hints:[{en:"For each coin `x`, the partner you need is `target - x`. Have you already seen it?",ru:"Для каждой монеты `x` нужна пара `target - x`. Встречалась ли она раньше?",ka:"ყოველი მონეტისთვის `x` საჭირო წყვილია `target - x`. უკვე შეგხვედრიათ ის?"},{en:"Keep a dict `seen` from value to index. Look for the partner before you store the current coin.",ru:"Храните словарь `seen`: значение → индекс. Ищите пару до того, как сохраните текущую монету.",ka:"შეინახეთ ლექსიკონი `seen`: მნიშვნელობა → ინდექსი. წყვილი მიმდინარე მონეტის შენახვამდე მოძებნეთ."}],solution:{code:`def pair_indices(nums, target):
    seen = {}
    for j, x in enumerate(nums):
        need = target - x
        if need in seen:
            return [seen[need], j]
        seen[x] = j
    return []
`,explain:{en:`A dictionary lookup takes constant time on average, so one pass is enough. Checking before storing stops a coin from pairing with itself.`,ru:`Поиск в словаре в среднем занимает константное время, поэтому хватает одного прохода. Проверка до сохранения не даёт монете встать в пару с самой собой.`,ka:`ლექსიკონში ძებნა საშუალოდ მუდმივ დროს მოითხოვს, ამიტომ ერთი გავლაც საკმარისია. შენახვამდე შემოწმება მონეტას საკუთარ თავთან დაწყვილების საშუალებას არ აძლევს.`},bigO:`O(n)`}},{id:`anagram-groups`,topic:`dicts`,difficulty:2,title:{en:`Shuffled letters`,ru:`Перемешанные буквы`,ka:`არეული ასოები`},statement:{en:'Two words are anagrams if one is a rearrangement of the other\'s letters, like `"listen"` and `"silent"`.\n\nGroup the words so that anagrams end up together. The order of the groups, and of the words inside a group, does not matter.',ru:'Два слова — анаграммы, если одно получается перестановкой букв другого, как `"listen"` и `"silent"`.\n\nСгруппируйте слова так, чтобы анаграммы оказались вместе. Порядок групп и порядок слов внутри группы не важен.',ka:'ორი სიტყვა ანაგრამაა, თუ ერთი მეორის ასოების გადაადგილებით მიიღება, როგორც `"listen"` და `"silent"`.\n\nდააჯგუფეთ სიტყვები ისე, რომ ანაგრამები ერთად აღმოჩნდნენ. ჯგუფების რიგს და ჯგუფში სიტყვების რიგს მნიშვნელობა არ აქვს.'},fn:`group_anagrams`,signature:`group_anagrams(words: list[str]) -> list[list[str]]`,starter:`def group_anagrams(words):
    groups = {}
    return list(groups.values())
`,examples:[0,5],compare:`groups`,tests:[{args:`['listen', 'silent', 'enlist', 'google', 'banana']`,expected:`[['listen', 'silent', 'enlist'], ['google'], ['banana']]`},{args:`[]`,expected:`[]`},{args:`['a']`,expected:`[['a']]`},{args:`['stop', 'pots', 'tops', 'spot', 'opts', 'post']`,expected:`[['stop', 'pots', 'tops', 'spot', 'opts', 'post']]`},{args:`['ab', 'ba', 'abc', 'cab', 'b']`,expected:`[['ab', 'ba'], ['abc', 'cab'], ['b']]`},{args:`['დედა', 'დადე', 'მამა']`,expected:`[['დედა', 'დადე'], ['მამა']]`}],hints:[{en:"Anagrams become identical when you sort their letters: `''.join(sorted(word))`.",ru:"Анаграммы становятся одинаковыми, если отсортировать их буквы: `''.join(sorted(word))`.",ka:"ანაგრამები ერთნაირი ხდება, თუ მათ ასოებს დაალაგებთ: `''.join(sorted(word))`."},{en:`Use that sorted form as a dictionary key, and append each word to the list stored under its key.`,ru:`Используйте отсортированную форму как ключ словаря и добавляйте каждое слово в список под его ключом.`,ka:`დალაგებული ფორმა ლექსიკონის გასაღებად გამოიყენეთ და ყოველი სიტყვა თავისი გასაღების ქვეშ შენახულ სიას დაუმატეთ.`}],solution:{code:`def group_anagrams(words):
    groups = {}
    for w in words:
        key = "".join(sorted(w))
        groups.setdefault(key, []).append(w)
    return list(groups.values())
`,explain:{en:`Sorting the letters gives every anagram the same signature, and a dictionary collects words by signature. Each word of length k costs one sort.`,ru:`Сортировка букв даёт всем анаграммам одинаковую подпись, а словарь собирает слова по подписи. Каждое слово длины k стоит одной сортировки.`,ka:`ასოების დალაგება ყველა ანაგრამას ერთსა და იმავე ხელმოწერას აძლევს, ლექსიკონი კი სიტყვებს ხელმოწერის მიხედვით აგროვებს. k სიგრძის ყოველ სიტყვას ერთი დალაგება სჭირდება.`},bigO:`O(n · k log k)`}},{id:`binary-search`,topic:`searching`,difficulty:1,title:{en:`Open it in the middle`,ru:`Открой посередине`,ka:`შუაში გადაშალე`},statement:{en:"A dictionary is sorted, so nobody reads it from page one. You open it in the middle and throw away the half that cannot contain your word.\n\n`nums` is sorted in increasing order with no repeats. Return the index of `target`, or `-1` if it is missing. Aim for O(log n): no `in`, no `.index()`.",ru:"Словарь отсортирован, поэтому никто не читает его с первой страницы. Его открывают посередине и отбрасывают половину, где слова быть не может.\n\n`nums` отсортирован по возрастанию, без повторов. Верните индекс `target` или `-1`, если его нет. Цель — O(log n): без `in` и `.index()`.",ka:"ლექსიკონი დალაგებულია, ამიტომ მას პირველი გვერდიდან არავინ კითხულობს. შუაში გადაშლით და იმ ნახევარს გადააგდებთ, რომელშიც თქვენი სიტყვა ვერ იქნება.\n\n`nums` ზრდადობით არის დალაგებული, გამეორებების გარეშე. დააბრუნეთ `target`-ის ინდექსი, ან `-1`, თუ ის სიაში არ არის. მიზანია O(log n): `in`-ისა და `.index()`-ის გარეშე."},fn:`find_index`,signature:`find_index(nums: list[int], target: int) -> int`,starter:`def find_index(nums, target):
    lo, hi = 0, len(nums) - 1
    # shrink [lo, hi] until you find target
    return -1
`,examples:[0,1],tests:[{args:`[1, 3, 5, 7, 9, 11], 7`,expected:`3`},{args:`[1, 3, 5, 7, 9, 11], 4`,expected:`-1`},{args:`[], 5`,expected:`-1`},{args:`[42], 42`,expected:`0`},{args:`[2, 4, 6, 8], 2`,expected:`0`},{args:`[2, 4, 6, 8], 8`,expected:`3`},{args:`[-10, -3, 0, 5, 9], -3`,expected:`1`},{args:`[-10, -3, 0, 5, 9], 10`,expected:`-1`}],hints:[{en:"Keep two borders, `lo` and `hi`. While `lo <= hi`, look at `mid = (lo + hi) // 2`.",ru:"Держите две границы, `lo` и `hi`. Пока `lo <= hi`, смотрите на `mid = (lo + hi) // 2`.",ka:"შეინახეთ ორი საზღვარი, `lo` და `hi`. სანამ `lo <= hi`, შეხედეთ `mid = (lo + hi) // 2`-ს."},{en:"If `nums[mid]` is too small, the answer lies right of `mid`: `lo = mid + 1`. If it is too big: `hi = mid - 1`.",ru:"Если `nums[mid]` слишком мало, ответ правее `mid`: `lo = mid + 1`. Если слишком велико: `hi = mid - 1`.",ka:"თუ `nums[mid]` ძალიან პატარაა, პასუხი `mid`-ის მარჯვნივაა: `lo = mid + 1`. თუ ძალიან დიდია: `hi = mid - 1`."}],solution:{code:`def find_index(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
`,explain:{en:`Every comparison halves the part of the list that could still hold the answer. A million items need at most 20 looks.`,ru:`Каждое сравнение вдвое уменьшает часть списка, где ещё может быть ответ. Для миллиона элементов хватит 20 проверок.`,ka:`ყოველი შედარება სიის იმ ნაწილს ანახევრებს, სადაც პასუხი ჯერ კიდევ შეიძლება იყოს. მილიონ ელემენტს მაქსიმუმ 20 შემოწმება სჭირდება.`},bigO:`O(log n)`},classic:`binary-search`},{id:`merge-sorted`,topic:`lists`,difficulty:1,title:{en:`Zip two queues`,ru:`Слить две очереди`,ka:`ორი რიგის შერწყმა`},statement:{en:"Two queues of people are already sorted by ticket number. Merge them into one sorted list without `sorted()` or `.sort()`: walk both lists with one pointer each.",ru:"Две очереди людей уже отсортированы по номеру билета. Слейте их в один отсортированный список без `sorted()` и `.sort()`: идите по каждому списку своим указателем.",ka:"ხალხის ორი რიგი უკვე დალაგებულია ბილეთის ნომრის მიხედვით. შეაერთეთ ისინი ერთ დალაგებულ სიად `sorted()`-ისა და `.sort()`-ის გარეშე: თითოეულ სიას თითო მაჩვენებლით გაუყევით."},fn:`merge`,signature:`merge(a: list[int], b: list[int]) -> list[int]`,starter:`def merge(a, b):
    i, j = 0, 0
    result = []
    return result
`,examples:[0,4],forbid:[`sorted`,`sort`],tests:[{args:`[1, 4, 9], [2, 3, 10]`,expected:`[1, 2, 3, 4, 9, 10]`},{args:`[], [1, 2]`,expected:`[1, 2]`},{args:`[5], []`,expected:`[5]`},{args:`[], []`,expected:`[]`},{args:`[1, 1, 2], [1, 3]`,expected:`[1, 1, 1, 2, 3]`},{args:`[-3, 0, 8], [-7, 20]`,expected:`[-7, -3, 0, 8, 20]`}],hints:[{en:"Keep indexes `i` and `j`. At each step take the smaller of `a[i]` and `b[j]`, and move that index forward.",ru:"Держите индексы `i` и `j`. На каждом шаге берите меньшее из `a[i]` и `b[j]` и сдвигайте этот индекс.",ka:"შეინახეთ ინდექსები `i` და `j`. ყოველ ნაბიჯზე აიღეთ `a[i]`-სა და `b[j]`-ს შორის უმცირესი და ის ინდექსი წინ გადაწიეთ."},{en:"When one list runs out, the rest of the other is already sorted: add it with `extend` and a slice.",ru:"Когда один список закончится, остаток другого уже отсортирован: добавьте его через `extend` и срез.",ka:"როცა ერთი სია დასრულდება, მეორის დარჩენილი ნაწილი უკვე დალაგებულია: დაამატეთ ის `extend`-ითა და ჭრილით."}],solution:{code:`def merge(a, b):
    i, j = 0, 0
    result = []
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i])
            i += 1
        else:
            result.append(b[j])
            j += 1
    result.extend(a[i:])
    result.extend(b[j:])
    return result
`,explain:{en:`Each step moves exactly one item into the result, so the work is the total length. This is the heart of merge sort.`,ru:`Каждый шаг переносит ровно один элемент в результат, так что работа равна общей длине. Это сердце сортировки слиянием.`,ka:`ყოველი ნაბიჯი შედეგში ზუსტად ერთ ელემენტს გადაიტანს, ამიტომ სამუშაო ჯამური სიგრძის ტოლია. ეს შერწყმით დალაგების გულია.`},bigO:`O(n + m)`}},{id:`insertion-sort`,classic:`insertion-sort`,topic:`sorting`,difficulty:2,title:{en:`Sort it like cards`,ru:`Сортировка, как карты в руке`,ka:`დაალაგე, როგორც ბანქო`},statement:{en:"Sort a list of numbers in increasing order, the way you sort playing cards in your hand: take the next card and slide it left until it fits.\n\n`sorted()` and `.sort()` are switched off for this one. Return a new sorted list.",ru:"Отсортируйте список чисел по возрастанию так, как сортируют карты в руке: берёте следующую карту и сдвигаете её влево, пока она не встанет на место.\n\nЗдесь `sorted()` и `.sort()` отключены. Верните новый отсортированный список.",ka:"დაალაგეთ რიცხვების სია ზრდადობით ისე, როგორც ხელში ბანქოს ალაგებთ: აიღეთ შემდეგი კარტი და მარცხნივ გადაწიეთ, სანამ თავის ადგილს არ იპოვის.\n\nამ ამოცანაში `sorted()` და `.sort()` გამორთულია. დააბრუნეთ ახალი, დალაგებული სია."},fn:`insertion_sort`,signature:`insertion_sort(nums: list[int]) -> list[int]`,starter:`def insertion_sort(nums):
    a = nums[:]  # work on a copy
    return a
`,examples:[0,3],forbid:[`sorted`,`sort`],tests:[{args:`[5, 2, 9, 1]`,expected:`[1, 2, 5, 9]`},{args:`[]`,expected:`[]`},{args:`[7]`,expected:`[7]`},{args:`[3, 3, 1, 2, 1]`,expected:`[1, 1, 2, 3, 3]`},{args:`[10, 9, 8, 7, 6, 5]`,expected:`[5, 6, 7, 8, 9, 10]`},{args:`[-2, 0, -5, 4]`,expected:`[-5, -2, 0, 4]`},{args:`[1, 2, 3]`,expected:`[1, 2, 3]`}],hints:[{en:"Copy the list first (`a = nums[:]`). Then for each position `i` from 1 onward, remember `key = a[i]`.",ru:"Сначала скопируйте список (`a = nums[:]`). Затем для каждой позиции `i`, начиная с 1, запомните `key = a[i]`.",ka:"ჯერ სია დააკოპირეთ (`a = nums[:]`). შემდეგ ყოველი პოზიციისთვის `i`, 1-დან დაწყებული, დაიმახსოვრეთ `key = a[i]`."},{en:"Shift bigger items one step right while `j >= 0 and a[j] > key`, then drop `key` into the gap at `j + 1`.",ru:"Сдвигайте бóльшие элементы на шаг вправо, пока `j >= 0 and a[j] > key`, затем положите `key` в щель на `j + 1`.",ka:"უფრო დიდი ელემენტები ერთი ნაბიჯით მარჯვნივ გადაწიეთ, სანამ `j >= 0 and a[j] > key`, შემდეგ `key` ჩასვით ცარიელ ადგილზე, `j + 1`-ზე."}],solution:{code:`def insertion_sort(nums):
    a = nums[:]
    for i in range(1, len(a)):
        key = a[i]
        j = i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key
    return a
`,explain:{en:`The left part is always sorted, and each new item slides into place. A reversed list needs about n²/2 shifts, while an almost sorted one needs almost none.`,ru:`Левая часть всегда отсортирована, и каждый новый элемент вдвигается на место. Перевёрнутому списку нужно около n²/2 сдвигов, почти отсортированному — почти ни одного.`,ka:`მარცხენა ნაწილი ყოველთვის დალაგებულია და ყოველი ახალი ელემენტი თავის ადგილზე ჩაცურდება. შებრუნებულ სიას დაახლოებით n²/2 გადაწევა სჭირდება, თითქმის დალაგებულს კი თითქმის არც ერთი.`},bigO:`O(n²)`}},{id:`rotate-matrix`,topic:`lists`,difficulty:2,title:{en:`Turn the picture`,ru:`Поверни картинку`,ka:`სურათის მობრუნება`},statement:{en:`A tiny image is stored as a square grid of numbers. Rotate it 90° clockwise and return the new grid: the top row becomes the right column.`,ru:`Маленькая картинка хранится как квадратная сетка чисел. Поверните её на 90° по часовой стрелке и верните новую сетку: верхняя строка становится правым столбцом.`,ka:`პატარა სურათი რიცხვების კვადრატულ ბადეშია შენახული. მოაბრუნეთ ის 90°-ით საათის ისრის მიმართულებით და დააბრუნეთ ახალი ბადე: ზედა მწკრივი მარჯვენა სვეტი ხდება.`},fn:`rotate`,signature:`rotate(matrix: list[list[int]]) -> list[list[int]]`,starter:`def rotate(matrix):
    n = len(matrix)
    # build and return a new n x n grid
    return matrix
`,examples:[0,1],tests:[{args:`[[1, 2], [3, 4]]`,expected:`[[3, 1], [4, 2]]`},{args:`[[1, 2, 3], [4, 5, 6], [7, 8, 9]]`,expected:`[[7, 4, 1], [8, 5, 2], [9, 6, 3]]`},{args:`[[5]]`,expected:`[[5]]`},{args:`[]`,expected:`[]`},{args:`[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]]`,expected:`[[13, 9, 5, 1], [14, 10, 6, 2], [15, 11, 7, 3], [16, 12, 8, 4]]`}],hints:[{en:"Row `r` of the new grid is column `r` of the old one, read from bottom to top.",ru:"Строка `r` новой сетки — это столбец `r` старой, прочитанный снизу вверх.",ka:"ახალი ბადის `r`-ე მწკრივი ძველი ბადის `r`-ე სვეტია, ქვემოდან ზემოთ წაკითხული."},{en:"In Python: flip the rows with `matrix[::-1]`, then transpose with `zip(*...)`. Turn the tuples back into lists.",ru:"На Python: переверните строки через `matrix[::-1]`, затем транспонируйте через `zip(*...)`. Не забудьте превратить кортежи обратно в списки.",ka:"Python-ში: მწკრივები შეაბრუნეთ `matrix[::-1]`-ით, შემდეგ ტრანსპონირება გააკეთეთ `zip(*...)`-ით. კორტეჟები ისევ სიებად აქციეთ."}],solution:{code:`def rotate(matrix):
    return [list(row) for row in zip(*matrix[::-1])]
`,explain:{en:`Flipping upside down and then transposing is the same as a quarter turn clockwise. Every cell is touched once.`,ru:`Переворот вверх ногами и затем транспонирование — то же самое, что поворот на четверть по часовой. Каждая клетка затрагивается один раз.`,ka:`თავდაყირა შებრუნება და შემდეგ ტრანსპონირება იგივეა, რაც მეოთხედი ბრუნი საათის ისრის მიმართულებით. ყოველ უჯრას ერთხელ ვეხებით.`},bigO:`O(n²)`}},{id:`balanced-brackets`,topic:`lists`,difficulty:2,title:{en:`Do the brackets close?`,ru:`Скобки закрываются?`,ka:`იხურება ფრჩხილები?`},statement:{en:"Code editors check that every `(`, `[` and `{` is closed by the matching bracket, in the right order. Other characters do not matter.\n\nReturn `True` if the brackets in `s` are balanced. A list used as a stack is the classic tool.",ru:"Редакторы кода проверяют, что каждая `(`, `[` и `{` закрыта парной скобкой и в правильном порядке. Остальные символы не важны.\n\nВерните `True`, если скобки в `s` сбалансированы. Классический инструмент — список в роли стека.",ka:"კოდის რედაქტორები ამოწმებენ, რომ ყოველი `(`, `[` და `{` შესაბამისი ფრჩხილით, სწორი რიგით იხურება. სხვა სიმბოლოებს მნიშვნელობა არ აქვს.\n\nდააბრუნეთ `True`, თუ `s`-ში ფრჩხილები დაბალანსებულია. კლასიკური ინსტრუმენტია სია, რომელსაც სტეკად იყენებთ."},fn:`is_balanced`,signature:`is_balanced(s: str) -> bool`,starter:`def is_balanced(s):
    stack = []
    return True
`,examples:[0,1],tests:[{args:`'print(a[0])'`,expected:`True`},{args:`'([)]'`,expected:`False`},{args:`''`,expected:`True`},{args:`'{[()()]}'`,expected:`True`},{args:`'(('`,expected:`False`},{args:`'))(('`,expected:`False`},{args:`'def f(x): return {x: [1, 2]}'`,expected:`True`},{args:`']'`,expected:`False`}],hints:[{en:`Push every opening bracket onto a list. A closing bracket must match the last one you pushed.`,ru:`Кладите каждую открывающую скобку в список. Закрывающая должна совпасть с последней положенной.`,ka:`ყოველი გამხსნელი ფრჩხილი სიაში ჩადეთ. დამხურავი ფრჩხილი ბოლოს ჩადებულს უნდა შეესაბამებოდეს.`},{en:"Keep a dict like `{')': '(', ']': '[', '}': '{'}`. At the end the stack must be empty.",ru:"Заведите словарь вроде `{')': '(', ']': '[', '}': '{'}`. В конце стек должен быть пуст.",ka:"შექმენით ლექსიკონი, მაგალითად `{')': '(', ']': '[', '}': '{'}`. ბოლოს სტეკი ცარიელი უნდა იყოს."}],solution:{code:`def is_balanced(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack
`,explain:{en:`The most recent unclosed bracket is always the one that must close next, which is exactly last in, first out. One pass, one push or pop per bracket.`,ru:`Последняя незакрытая скобка всегда должна закрыться первой — это ровно «последним пришёл, первым ушёл». Один проход, по одному push или pop на скобку.`,ka:`ბოლო დაუხურავი ფრჩხილი ყოველთვის პირველი უნდა დაიხუროს, ეს კი ზუსტად „ბოლოს შემოსული, პირველი გადის“ პრინციპია. ერთი გავლა, თითო ფრჩხილზე თითო push ან pop.`},bigO:`O(n)`}},{id:`fast-power`,topic:`recursion`,difficulty:2,title:{en:`Power in a few steps`,ru:`Степень за пару шагов`,ka:`ხარისხი რამდენიმე ნაბიჯში`},statement:{en:"Compute `base ** exp % mod` for exponents as large as 10¹⁸. Multiplying `exp` times would take longer than the age of the universe, so use the trick `b^(2k) = (b^k)²`.\n\nWrite it recursively, and keep the numbers small by taking `% mod` after every multiplication. The built-in `pow` is switched off.",ru:"Вычислите `base ** exp % mod` для показателей до 10¹⁸. Умножать `exp` раз пришлось бы дольше, чем существует Вселенная, поэтому используйте приём `b^(2k) = (b^k)²`.\n\nНапишите рекурсивно и держите числа маленькими, беря `% mod` после каждого умножения. Встроенный `pow` отключён.",ka:"გამოთვალეთ `base ** exp % mod`, სადაც ხარისხი შეიძლება 10¹⁸-ს აღწევდეს. `exp`-ჯერ გამრავლებას სამყაროს ასაკზე მეტი დრო დასჭირდებოდა, ამიტომ გამოიყენეთ ხრიკი `b^(2k) = (b^k)²`.\n\nდაწერეთ რეკურსიულად და ყოველი გამრავლების შემდეგ აიღეთ `% mod`, რომ რიცხვები პატარა დარჩეს. ჩაშენებული `pow` გამორთულია."},fn:`power_mod`,signature:`power_mod(base: int, exp: int, mod: int) -> int`,starter:`def power_mod(base, exp, mod):
    if exp == 0:
        return 1 % mod
    # call power_mod on exp // 2
    return 0
`,examples:[0,2],forbid:[`pow`],tests:[{args:`2, 10, 1000`,expected:`24`},{args:`3, 0, 7`,expected:`1`},{args:`5, 3, 13`,expected:`8`},{args:`7, 1, 100`,expected:`7`},{args:`2, 1000000000000000000, 1000000007`,expected:`719476260`},{args:`123456789, 987654321, 998244353`,expected:`730701112`},{args:`10, 5, 1`,expected:`0`}],hints:[{en:"Base case: `exp == 0` gives `1 % mod`. Otherwise compute `half = power_mod(base, exp // 2, mod)` exactly once.",ru:"Базовый случай: при `exp == 0` ответ `1 % mod`. Иначе посчитайте `half = power_mod(base, exp // 2, mod)` ровно один раз.",ka:"საბაზისო შემთხვევა: `exp == 0`-ზე პასუხია `1 % mod`. სხვა შემთხვევაში გამოთვალეთ `half = power_mod(base, exp // 2, mod)` ზუსტად ერთხელ."},{en:"If `exp` is even, the answer is `half * half % mod`. If it is odd, multiply by `base` once more and take `% mod` again.",ru:"Если `exp` чётное, ответ — `half * half % mod`. Если нечётное, умножьте ещё раз на `base` и снова возьмите `% mod`.",ka:"თუ `exp` ლუწია, პასუხია `half * half % mod`. თუ კენტია, კიდევ ერთხელ გაამრავლეთ `base`-ზე და ისევ აიღეთ `% mod`."}],solution:{code:`def power_mod(base, exp, mod):
    if exp == 0:
        return 1 % mod
    half = power_mod(base, exp // 2, mod)
    result = half * half % mod
    if exp % 2 == 1:
        result = result * base % mod
    return result
`,explain:{en:`Each call halves the exponent, so 10¹⁸ needs only about 60 calls. Taking the remainder after every product keeps the numbers below mod².`,ru:`Каждый вызов делит показатель пополам, поэтому для 10¹⁸ хватает около 60 вызовов. Остаток после каждого умножения держит числа меньше mod².`,ka:`ყოველი გამოძახება ხარისხს ანახევრებს, ამიტომ 10¹⁸-ს მხოლოდ 60-მდე გამოძახება სჭირდება. ყოველი ნამრავლის შემდეგ ნაშთის აღება რიცხვებს mod²-ზე ნაკლებად ინარჩუნებს.`},bigO:`O(log exp)`}},{id:`power-set`,topic:`recursion`,difficulty:2,title:{en:`Every possible pizza`,ru:`Все возможные пиццы`,ka:`ყველა შესაძლო პიცა`},statement:{en:"A pizzeria offers a few toppings. A pizza can have any combination of them, including none at all.\n\nReturn all subsets of `items`. The order of the subsets, and of the items inside each subset, does not matter. There are always `2 ** len(items)` of them.",ru:"В пиццерии есть несколько начинок. На пицце может быть любая их комбинация, в том числе ни одной.\n\nВерните все подмножества `items`. Порядок подмножеств и элементов внутри них не важен. Их всегда `2 ** len(items)`.",ka:"პიცერიას რამდენიმე დანამატი აქვს. პიცაზე შეიძლება მათი ნებისმიერი კომბინაცია იყოს, მათ შორის არც ერთი.\n\nდააბრუნეთ `items`-ის ყველა ქვესიმრავლე. ქვესიმრავლეების რიგს და მათში ელემენტების რიგს მნიშვნელობა არ აქვს. მათი რაოდენობა ყოველთვის `2 ** len(items)`-ია."},fn:`subsets`,signature:`subsets(items: list) -> list[list]`,starter:`def subsets(items):
    if not items:
        return [[]]
    # split off items[0] and recurse on the rest
    return []
`,examples:[2,4],compare:`groups`,tests:[{args:`[]`,expected:`[[]]`},{args:`['cheese']`,expected:`[[], ['cheese']]`},{args:`[1, 2]`,expected:`[[], [1], [2], [1, 2]]`},{args:`[1, 2, 3]`,expected:`[[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]]`},{args:`['ham', 'olive', 'basil']`,expected:`[[], ['ham'], ['olive'], ['basil'], ['ham', 'olive'], ['ham', 'basil'], ['olive', 'basil'], ['ham', 'olive', 'basil']]`},{args:`[4, 5, 6, 7]`,expected:`[[], [4], [5], [6], [7], [4, 5], [4, 6], [4, 7], [5, 6], [5, 7], [6, 7], [4, 5, 6], [4, 5, 7], [4, 6, 7], [5, 6, 7], [4, 5, 6, 7]]`}],hints:[{en:`Look at the first item only. Every subset either contains it or does not.`,ru:`Посмотрите только на первый элемент. Каждое подмножество либо содержит его, либо нет.`,ka:`მხოლოდ პირველ ელემენტს შეხედეთ. ყოველი ქვესიმრავლე ან შეიცავს მას, ან არა.`},{en:"Get `rest = subsets(items[1:])` recursively, then return `rest + [[items[0]] + s for s in rest]`.",ru:"Рекурсивно получите `rest = subsets(items[1:])`, затем верните `rest + [[items[0]] + s for s in rest]`.",ka:"რეკურსიულად მიიღეთ `rest = subsets(items[1:])`, შემდეგ დააბრუნეთ `rest + [[items[0]] + s for s in rest]`."}],solution:{code:`def subsets(items):
    if not items:
        return [[]]
    rest = subsets(items[1:])
    return rest + [[items[0]] + s for s in rest]
`,explain:{en:`Each item doubles the number of subsets: the old ones without it, plus a copy of each with it. There are 2ⁿ subsets of average length n/2.`,ru:`Каждый элемент удваивает число подмножеств: старые без него плюс копия каждого с ним. Всего 2ⁿ подмножеств средней длины n/2.`,ka:`ყოველი ელემენტი ქვესიმრავლეების რაოდენობას აორმაგებს: ძველები მის გარეშე, პლუს თითოეულის ასლი მასთან ერთად. სულ 2ⁿ ქვესიმრავლეა, საშუალოდ n/2 სიგრძის.`},bigO:`O(n · 2ⁿ)`}},{id:`fib-memo`,classic:`fibonacci`,topic:`dp`,difficulty:2,title:{en:`Rabbits with a memory`,ru:`Кролики с памятью`,ka:`კურდღლები მეხსიერებით`},statement:{en:"Fibonacci numbers: `fib(0) = 0`, `fib(1) = 1`, and each next one is the sum of the previous two.\n\nThe plain recursive version recomputes the same values millions of times and stalls around `n = 35`. Make `fib(n)` fast for `n` up to 90 by remembering the answers you already know.",ru:"Числа Фибоначчи: `fib(0) = 0`, `fib(1) = 1`, а каждое следующее — сумма двух предыдущих.\n\nОбычная рекурсия пересчитывает одни и те же значения миллионы раз и застревает около `n = 35`. Сделайте `fib(n)` быстрой для `n` до 90, запоминая уже известные ответы.",ka:"ფიბონაჩის რიცხვები: `fib(0) = 0`, `fib(1) = 1`, ყოველი შემდეგი კი წინა ორის ჯამია.\n\nჩვეულებრივი რეკურსია ერთსა და იმავე მნიშვნელობებს მილიონჯერ ითვლის და დაახლოებით `n = 35`-ზე ჩერდება. გახადეთ `fib(n)` სწრაფი 90-მდე `n`-ისთვის: დაიმახსოვრეთ პასუხები, რომლებიც უკვე იცით."},fn:`fib`,signature:`fib(n: int) -> int`,starter:`def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)  # correct, but far too slow
`,examples:[3,6],tests:[{args:`0`,expected:`0`},{args:`1`,expected:`1`},{args:`2`,expected:`1`},{args:`10`,expected:`55`},{args:`30`,expected:`832040`},{args:`50`,expected:`12586269025`},{args:`90`,expected:`2880067194370816120`}],hints:[{en:"Store results in a dict `memo`. Before computing `fib(n)`, check whether `n in memo`.",ru:"Храните результаты в словаре `memo`. Прежде чем считать `fib(n)`, проверьте `n in memo`.",ka:"შედეგები ლექსიკონში `memo` შეინახეთ. `fib(n)`-ის გამოთვლამდე შეამოწმეთ, `n in memo` თუ არა."},{en:"`functools.lru_cache` does the same in one line: put `@lru_cache(maxsize=None)` above the function.",ru:"`functools.lru_cache` делает то же в одну строку: поставьте `@lru_cache(maxsize=None)` над функцией.",ka:"`functools.lru_cache` იგივეს ერთ სტრიქონში აკეთებს: ფუნქციის თავზე დაწერეთ `@lru_cache(maxsize=None)`."}],solution:{code:`from functools import lru_cache


@lru_cache(maxsize=None)
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)
`,explain:{en:`The cache means each fib(k) is computed once, so the exponential tree of calls collapses into a line of n steps. This is dynamic programming in its simplest form.`,ru:`Благодаря кэшу каждое fib(k) считается один раз, и экспоненциальное дерево вызовов схлопывается в линию из n шагов. Это динамическое программирование в простейшем виде.`,ka:`ქეშის წყალობით ყოველი fib(k) ერთხელ გამოითვლება, ამიტომ გამოძახებების ექსპონენციალური ხე n ნაბიჯის ხაზად იკუმშება. ეს დინამიური პროგრამირებაა უმარტივესი სახით.`},bigO:`O(n)`},lab:`cargo`},{id:`coin-change`,topic:`dp`,difficulty:3,title:{en:`Fewest coins`,ru:`Меньше всего монет`,ka:`რაც შეიძლება ცოტა მონეტა`},statement:{en:"A vending machine must give `amount` tetri in change, using coins from `coins` (each kind is unlimited). Return the smallest number of coins that adds up exactly, or `-1` if it cannot be done.\n\nGreedy (always the biggest coin first) fails for some coin sets. Try `[1, 3, 4]` and `6`.",ru:"Автомат должен выдать сдачу `amount` тетри монетами из `coins` (монет каждого вида сколько угодно). Верните наименьшее число монет, дающих ровно эту сумму, или `-1`, если это невозможно.\n\nЖадный подход (всегда сначала самую крупную монету) иногда ошибается. Попробуйте `[1, 3, 4]` и `6`.",ka:"ავტომატმა ხურდად `amount` თეთრი უნდა გასცეს `coins`-ის მონეტებით (თითოეული სახეობის მონეტა შეუზღუდავია). დააბრუნეთ მონეტების უმცირესი რაოდენობა, რომელთა ჯამიც ზუსტად ამ თანხას იძლევა, ან `-1`, თუ ეს შეუძლებელია.\n\nხარბი მიდგომა (ყოველთვის ჯერ ყველაზე დიდი მონეტა) ზოგჯერ ცდება. სცადეთ `[1, 3, 4]` და `6`."},fn:`min_coins`,signature:`min_coins(coins: list[int], amount: int) -> int`,starter:`def min_coins(coins, amount):
    INF = float("inf")
    best = [0] + [INF] * amount  # best[a] = fewest coins for a
    return -1
`,examples:[0,2],tests:[{args:`[1, 3, 4], 6`,expected:`2`},{args:`[1, 5, 10, 20, 50], 88`,expected:`7`},{args:`[2], 3`,expected:`-1`},{args:`[7, 3], 0`,expected:`0`},{args:`[5, 10], 1`,expected:`-1`},{args:`[2, 5], 11`,expected:`4`},{args:`[1, 7, 10], 14`,expected:`2`},{args:`[1, 2, 5, 10, 20, 50], 999`,expected:`24`}],hints:[{en:"Let `best[a]` be the fewest coins for amount `a`. Then `best[0] = 0`, and every other entry starts at infinity.",ru:"Пусть `best[a]` — наименьшее число монет для суммы `a`. Тогда `best[0] = 0`, а остальные значения сначала равны бесконечности.",ka:"ვთქვათ, `best[a]` არის მონეტების უმცირესი რაოდენობა `a` თანხისთვის. მაშინ `best[0] = 0`, დანარჩენი კი თავიდან უსასრულობის ტოლია."},{en:"For every `a` from 1 to `amount`, try each coin `c <= a`: `best[a] = min(best[a], best[a - c] + 1)`.",ru:"Для каждого `a` от 1 до `amount` попробуйте каждую монету `c <= a`: `best[a] = min(best[a], best[a - c] + 1)`.",ka:"ყოველი `a`-სთვის 1-დან `amount`-მდე სცადეთ ყოველი მონეტა `c <= a`: `best[a] = min(best[a], best[a - c] + 1)`."}],solution:{code:`def min_coins(coins, amount):
    INF = float("inf")
    best = [0] + [INF] * amount
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a and best[a - c] + 1 < best[a]:
                best[a] = best[a - c] + 1
    return best[amount] if best[amount] != INF else -1
`,explain:{en:`The best way to pay a is one coin c plus the best way to pay a − c. Filling the table from small amounts up reuses every smaller answer, just like the table in the knapsack chapter.`,ru:`Лучший способ набрать a — одна монета c плюс лучший способ набрать a − c. Заполняя таблицу от малых сумм к большим, мы переиспользуем каждый меньший ответ, как в таблице из главы о рюкзаке.`,ka:`a თანხის საუკეთესო გადახდა არის ერთი მონეტა c პლუს a − c-ის საუკეთესო გადახდა. ცხრილს პატარა თანხებიდან ვავსებთ და ყოველ უფრო პატარა პასუხს ხელახლა ვიყენებთ, ზუსტად ისე, როგორც ზურგჩანთის თავის ცხრილში.`},bigO:`O(amount · k)`},lab:`cargo`},{id:`count-islands`,classic:`dfs`,topic:`graphs`,difficulty:2,title:{en:`Islands on the map`,ru:`Острова на карте`,ka:`კუნძულები რუკაზე`},statement:{en:'A map is a list of equal-length strings: `"#"` is land and `"."` is water. Land cells that touch up, down, left or right belong to the same island. Diagonals do not count.\n\nReturn the number of islands. Each time you find land you have not visited, explore its whole island with DFS and mark it.',ru:'Карта — список строк одинаковой длины: `"#"` — суша, `"."` — вода. Клетки суши, соседние сверху, снизу, слева или справа, относятся к одному острову. Диагонали не считаются.\n\nВерните число островов. Найдя непосещённую сушу, обойдите весь её остров поиском в глубину (DFS) и пометьте его.',ka:'რუკა ერთნაირი სიგრძის სტრიქონების სიაა: `"#"` ხმელეთია, `"."` კი წყალი. ხმელეთის უჯრები, რომლებიც ერთმანეთს ზემოდან, ქვემოდან, მარცხნიდან ან მარჯვნიდან ეხებიან, ერთ კუნძულს ეკუთვნის. დიაგონალი არ ითვლება.\n\nდააბრუნეთ კუნძულების რაოდენობა. როცა ხმელეთის მოუნახულებელ უჯრას იპოვით, სიღრმეში ძებნით (DFS) მოიარეთ მთელი კუნძული და მონიშნეთ.'},fn:`count_islands`,signature:`count_islands(grid: list[str]) -> int`,starter:`def count_islands(grid):
    seen = set()
    islands = 0
    return islands
`,examples:[0,3],tests:[{args:`['##..', '#...', '..##', '...#']`,expected:`2`},{args:`[]`,expected:`0`},{args:`['....']`,expected:`0`},{args:`['#.#', '.#.', '#.#']`,expected:`5`},{args:`['###', '###']`,expected:`1`},{args:`['#..#', '#..#', '####']`,expected:`1`},{args:`['#.', '.#']`,expected:`2`}],hints:[{en:"Keep a `seen` set of `(row, col)` pairs. Loop over every cell: land you have not seen starts a new island.",ru:"Храните множество `seen` из пар `(row, col)`. Пройдите по всем клеткам: непосещённая суша начинает новый остров.",ka:"შეინახეთ `seen` სიმრავლე `(row, col)` წყვილებით. ყველა უჯრა მოიარეთ: ხმელეთი, რომელიც ჯერ არ გინახავთ, ახალ კუნძულს იწყებს."},{en:`From that cell use a stack: pop a cell, then push its four neighbours that are inside the map, land, and not yet seen.`,ru:`От этой клетки используйте стек: достаньте клетку, затем положите её четырёх соседей, которые внутри карты, это суша и они ещё не посещены.`,ka:`იმ უჯრიდან სტეკი გამოიყენეთ: ამოიღეთ უჯრა, შემდეგ ჩადეთ მისი ოთხი მეზობელი, რომლებიც რუკის შიგნითაა, ხმელეთია და ჯერ არ გინახავთ.`}],solution:{code:`def count_islands(grid):
    rows = len(grid)
    cols = len(grid[0]) if grid else 0
    seen = set()
    islands = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != "#" or (r, c) in seen:
                continue
            islands += 1
            seen.add((r, c))
            stack = [(r, c)]
            while stack:
                y, x = stack.pop()
                for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                    if 0 <= ny < rows and 0 <= nx < cols and grid[ny][nx] == "#" and (ny, nx) not in seen:
                        seen.add((ny, nx))
                        stack.append((ny, nx))
    return islands
`,explain:{en:`Each island is counted when its first cell is found, and the flood fill marks the rest so it is never counted again. Every cell enters the stack at most once.`,ru:`Остров засчитывается, когда найдена его первая клетка, а заливка помечает остальные, чтобы он не посчитался дважды. Каждая клетка попадает в стек не больше одного раза.`,ka:`კუნძული მაშინ ითვლება, როცა მისი პირველი უჯრა მოიძებნება, შევსება კი დანარჩენებს ნიშნავს, რომ ის ორჯერ არ დაითვალოს. ყოველი უჯრა სტეკში მაქსიმუმ ერთხელ ხვდება.`},bigO:`O(rows · cols)`}},{id:`grid-path`,topic:`graphs`,difficulty:3,title:{en:`Shortest path in a grid`,ru:`Кратчайший путь в сетке`,ka:`უმოკლესი გზა ბადეში`},statement:{en:'Start in the top-left cell of a grid and reach the bottom-right cell. `"."` is a free cell and `"#"` is a wall. Each move goes up, down, left or right and has length 1.\n\nReturn the fewest moves, or `-1` if there is no way through. Breadth-first search finds it, because it explores the grid in layers of equal distance.',ru:'Начните в левой верхней клетке сетки и доберитесь до правой нижней. `"."` — свободная клетка, `"#"` — стена. Каждый ход вверх, вниз, влево или вправо имеет длину 1.\n\nВерните наименьшее число ходов или `-1`, если пути нет. Поиск в ширину (BFS) находит ответ, потому что обходит сетку слоями равного расстояния.',ka:'დაიწყეთ ბადის ზედა მარცხენა უჯრაში და მიდით ქვედა მარჯვენა უჯრამდე. `"."` თავისუფალი უჯრაა, `"#"` კი კედელი. ყოველი სვლა ზემოთ, ქვემოთ, მარცხნივ ან მარჯვნივ 1 სიგრძისაა.\n\nდააბრუნეთ სვლების უმცირესი რაოდენობა, ან `-1`, თუ გასასვლელი არ არსებობს. სიგანეში ძებნა (BFS) პასუხს პოულობს, რადგან ბადეს თანაბარი მანძილის ფენებად იკვლევს.'},fn:`shortest_path`,signature:`shortest_path(grid: list[str]) -> int`,starter:`from collections import deque


def shortest_path(grid):
    rows, cols = len(grid), len(grid[0])
    queue = deque([(0, 0, 0)])  # row, col, moves
    return -1
`,examples:[0,2],tests:[{args:`['...', '.#.', '...']`,expected:`4`},{args:`['.']`,expected:`0`},{args:`['.#', '#.']`,expected:`-1`},{args:`['#.', '..']`,expected:`-1`},{args:`['....', '##.#', '....', '.##.']`,expected:`6`},{args:`['.#...', '.#.#.', '...#.']`,expected:`10`},{args:`['..#....', '.##.##.', '.......']`,expected:`8`}],hints:[{en:"Use `collections.deque` as a queue of `(row, col, moves)`, starting from `(0, 0, 0)`. Check first that the start is not a wall.",ru:"Используйте `collections.deque` как очередь из `(row, col, moves)`, начиная с `(0, 0, 0)`. Сначала проверьте, что старт — не стена.",ka:"გამოიყენეთ `collections.deque` რიგად, `(row, col, moves)` ელემენტებით, დაწყებული `(0, 0, 0)`-დან. ჯერ შეამოწმეთ, რომ საწყისი უჯრა კედელი არ არის."},{en:`Mark a cell as seen when you push it, not when you pop it, so no cell enters the queue twice. The first time you pop the target, its moves are the answer.`,ru:`Помечайте клетку посещённой, когда кладёте её в очередь, а не когда достаёте, — так ни одна клетка не попадёт туда дважды. Когда вы впервые достанете цель, её число ходов и есть ответ.`,ka:`უჯრა ნანახად მაშინ მონიშნეთ, როცა რიგში ჩადებთ და არა მაშინ, როცა ამოიღებთ, რომ არც ერთი უჯრა რიგში ორჯერ არ მოხვდეს. როცა მიზანს პირველად ამოიღებთ, მისი სვლების რაოდენობა პასუხია.`}],solution:{code:`from collections import deque


def shortest_path(grid):
    rows, cols = len(grid), len(grid[0])
    if grid[0][0] == "#" or grid[-1][-1] == "#":
        return -1
    queue = deque([(0, 0, 0)])
    seen = {(0, 0)}
    while queue:
        r, c, d = queue.popleft()
        if (r, c) == (rows - 1, cols - 1):
            return d
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == "." and (nr, nc) not in seen:
                seen.add((nr, nc))
                queue.append((nr, nc, d + 1))
    return -1
`,explain:{en:`The queue hands out cells in order of distance, so the first time the target comes out, no shorter route can exist. With edges of different weights you would need Dijkstra, which the shortest-paths chapter animates.`,ru:`Очередь выдаёт клетки в порядке расстояния, поэтому когда цель выходит впервые, более короткого пути быть не может. Если у рёбер разный вес, нужен Дейкстра — его анимирует глава о кратчайших путях.`,ka:`რიგი უჯრებს მანძილის მიხედვით გასცემს, ამიტომ როცა მიზანი პირველად გამოდის, უფრო მოკლე გზა ვერ იარსებებს. თუ წიბოებს სხვადასხვა წონა აქვს, დეიქსტრა დაგჭირდებათ, რომელსაც უმოკლესი გზების თავი ანიმაციით აჩვენებს.`},bigO:`O(rows · cols)`},lab:`ambulance`},...n,...i,...r],o=[`basics`,`strings`,`lists`,`dicts`,`recursion`,`sorting`,`searching`,`dp`,`graphs`],s=[...a].sort((e,t)=>o.indexOf(e.topic)-o.indexOf(t.topic)||e.difficulty-t.difficulty);Object.fromEntries(s.map((e,t)=>[e.id,t]));var c=e(t(),1),l=`atlas-python-v1`,u={solved:[],attempted:[],code:{}};function d(){try{let e=typeof localStorage<`u`?localStorage.getItem(l):null;if(!e)return u;let t=JSON.parse(e);return{solved:Array.isArray(t.solved)?t.solved:[],attempted:Array.isArray(t.attempted)?t.attempted:[],code:t.code&&typeof t.code==`object`?t.code:{}}}catch{return u}}var f=d(),p=new Set;function m(e){f=e;try{localStorage.setItem(l,JSON.stringify(e))}catch{}p.forEach(e=>e())}var h=e=>(p.add(e),()=>p.delete(e)),g=()=>f;function _(){return(0,c.useSyncExternalStore)(h,g,g)}function v(e){f.solved.includes(e)||m({...f,solved:[...f.solved,e]})}function y(e){f.attempted.includes(e)||m({...f,attempted:[...f.attempted,e]})}function b(e,t){let n={...f.code};t===null?delete n[e]:n[e]=t,m({...f,code:n})}function x(e,t){return e.solved.includes(t)?`solved`:e.attempted.includes(t)||t in e.code?`attempted`:`new`}export{_ as a,x as i,v as n,s as o,b as r,y as t};
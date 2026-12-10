import type { Problem } from "./types";

/** Basic-to-advanced practice and the third shelf of famous algorithms. Generated from checked reference solutions. */
export const EXTRA_PROBLEMS: Problem[] = [
  {
    id: "sum-digits",
    topic: "basics",
    difficulty: 1,
    title: {
      en: "Sum of digits",
      ru: "Сумма цифр",
      ka: "ციფრების ჯამი",
    },
    statement: {
      en: "Return the sum of the digits of a whole number `n >= 0`. For `2024` that is `2 + 0 + 2 + 4 = 8`.\n\nWork with numbers: `n % 10` is the last digit and `n // 10` drops it.",
      ru: "Верните сумму цифр целого числа `n >= 0`. Для `2024` это `2 + 0 + 2 + 4 = 8`.\n\nРаботайте с числами: `n % 10` — последняя цифра, а `n // 10` её отбрасывает.",
      ka: "დააბრუნეთ მთელი რიცხვის `n >= 0` ციფრების ჯამი. `2024`-ისთვის ეს არის `2 + 0 + 2 + 4 = 8`.\n\nიმუშავეთ რიცხვებით: `n % 10` ბოლო ციფრია, `n // 10` კი მას აგდებს.",
    },
    fn: "sum_digits",
    signature: "sum_digits(n: int) -> int",
    starter: "def sum_digits(n):\n    total = 0\n    return total\n",
    examples: [0, 1],
    tests: [
      {
        args: "2024",
        expected: "8",
      },
      {
        args: "0",
        expected: "0",
      },
      {
        args: "7",
        expected: "7",
      },
      {
        args: "99999",
        expected: "45",
      },
      {
        args: "1000000",
        expected: "1",
      },
      {
        args: "123456789",
        expected: "45",
      },
    ],
    hints: [
      {
        en: "Loop while `n > 0`: add `n % 10` to the total, then `n //= 10`.",
        ru: "Повторяйте, пока `n > 0`: прибавьте `n % 10` к сумме, затем `n //= 10`.",
        ka: "გაიმეორეთ, სანამ `n > 0`: ჯამს დაუმატეთ `n % 10`, შემდეგ `n //= 10`.",
      },
      {
        en: "For `n = 0` the loop never runs, and the answer `0` is already right.",
        ru: "При `n = 0` цикл не выполнится ни разу, и ответ `0` уже верный.",
        ka: "`n = 0`-ისთვის ციკლი არც ერთხელ არ შესრულდება და პასუხი `0` უკვე სწორია.",
      },
    ],
    solution: {
      code: "def sum_digits(n):\n    total = 0\n    while n > 0:\n        total += n % 10\n        n //= 10\n    return total\n",
      explain: {
        en: "Each pass peels off the last digit, so the loop runs once per digit: about log₁₀ n times.",
        ru: "Каждый проход отрывает последнюю цифру, поэтому цикл выполняется по разу на цифру — около log₁₀ n раз.",
        ka: "ყოველი გავლა ბოლო ციფრს აცლის, ამიტომ ციკლი თითო ციფრზე ერთხელ სრულდება — დაახლოებით log₁₀ n-ჯერ.",
      },
      bigO: "O(log n)",
    },
  },
  {
    id: "fizzbuzz",
    topic: "basics",
    difficulty: 1,
    title: {
      en: "FizzBuzz",
      ru: "FizzBuzz (физз-базз)",
      ka: "FizzBuzz (ფიზ-ბაზი)",
    },
    statement: {
      en: 'Return a list of strings for the numbers `1 … n`: `"Fizz"` for multiples of 3, `"Buzz"` for multiples of 5, `"FizzBuzz"` for multiples of both, and the number itself as a string otherwise.',
      ru: 'Верните список строк для чисел `1 … n`: `"Fizz"` для кратных 3, `"Buzz"` для кратных 5, `"FizzBuzz"` для кратных обоим и само число строкой в остальных случаях.',
      ka: 'დააბრუნეთ სტრიქონების სია რიცხვებისთვის `1 … n`: `"Fizz"` 3-ის ჯერადებისთვის, `"Buzz"` 5-ის ჯერადებისთვის, `"FizzBuzz"` ორივეს ჯერადებისთვის, სხვა შემთხვევაში კი თავად რიცხვი სტრიქონად.',
    },
    fn: "fizzbuzz",
    signature: "fizzbuzz(n: int) -> list[str]",
    starter: "def fizzbuzz(n):\n    out = []\n    return out\n",
    examples: [0, 3],
    tests: [
      {
        args: "5",
        expected: "['1', '2', 'Fizz', '4', 'Buzz']",
      },
      {
        args: "1",
        expected: "['1']",
      },
      {
        args: "0",
        expected: "[]",
      },
      {
        args: "15",
        expected:
          "['1', '2', 'Fizz', '4', 'Buzz', 'Fizz', '7', '8', 'Fizz', 'Buzz', '11', 'Fizz', '13', '14', 'FizzBuzz']",
      },
      {
        args: "16",
        expected:
          "['1', '2', 'Fizz', '4', 'Buzz', 'Fizz', '7', '8', 'Fizz', 'Buzz', '11', 'Fizz', '13', '14', 'FizzBuzz', '16']",
      },
    ],
    hints: [
      {
        en: "`i % 3 == 0` means i divides by 3. Use `range(1, n + 1)` to include `n`.",
        ru: "`i % 3 == 0` значит, что i делится на 3. Используйте `range(1, n + 1)`, чтобы включить `n`.",
        ka: "`i % 3 == 0` ნიშნავს, რომ i იყოფა 3-ზე. `n`-ის ჩასართავად გამოიყენეთ `range(1, n + 1)`.",
      },
      {
        en: "Check 15 first: a number like 15 is also a multiple of 3, and the first matching branch wins.",
        ru: "Сначала проверяйте 15: число вроде 15 тоже кратно 3, а срабатывает первая подходящая ветка.",
        ka: "ჯერ 15 შეამოწმეთ: 15-ის მსგავსი რიცხვი 3-ის ჯერადიცაა, ხოლო პირველი შესაფერისი განშტოება სრულდება.",
      },
    ],
    solution: {
      code: 'def fizzbuzz(n):\n    out = []\n    for i in range(1, n + 1):\n        if i % 15 == 0:\n            out.append("FizzBuzz")\n        elif i % 3 == 0:\n            out.append("Fizz")\n        elif i % 5 == 0:\n            out.append("Buzz")\n        else:\n            out.append(str(i))\n    return out\n',
      explain: {
        en: "Multiples of both 3 and 5 are exactly the multiples of 15, so testing 15 first gives each number exactly one label.",
        ru: "Числа, кратные и 3, и 5, — это ровно кратные 15, поэтому проверка 15 первой даёт каждому числу ровно одну метку.",
        ka: "3-ისა და 5-ის ერთდროული ჯერადები ზუსტად 15-ის ჯერადებია, ამიტომ 15-ის პირველად შემოწმება ყოველ რიცხვს ზუსტად ერთ ნიშნულს აძლევს.",
      },
      bigO: "O(n)",
    },
  },
  {
    id: "is-prime",
    topic: "basics",
    difficulty: 1,
    title: {
      en: "Is it prime?",
      ru: "Простое ли число?",
      ka: "მარტივია თუ არა?",
    },
    statement: {
      en: "Return `True` if `n` is prime (it has exactly two divisors: 1 and itself), otherwise `False`. Numbers below 2 are not prime.\n\nYou only need to try divisors up to √n: if `n = a · b` with `a <= b`, then `a * a <= n`.",
      ru: "Верните `True`, если `n` простое (у него ровно два делителя: 1 и само число), иначе `False`. Числа меньше 2 не простые.\n\nДелители достаточно перебирать до √n: если `n = a · b` и `a <= b`, то `a * a <= n`.",
      ka: "დააბრუნეთ `True`, თუ `n` მარტივია (აქვს ზუსტად ორი გამყოფი: 1 და თავად), წინააღმდეგ შემთხვევაში `False`. 2-ზე ნაკლები რიცხვები მარტივი არ არის.\n\nგამყოფების გადარჩევა √n-მდე საკმარისია: თუ `n = a · b` და `a <= b`, მაშინ `a * a <= n`.",
    },
    fn: "is_prime",
    signature: "is_prime(n: int) -> bool",
    starter: "def is_prime(n):\n    return False\n",
    examples: [0, 4],
    tests: [
      {
        args: "7",
        expected: "True",
      },
      {
        args: "1",
        expected: "False",
      },
      {
        args: "2",
        expected: "True",
      },
      {
        args: "9",
        expected: "False",
      },
      {
        args: "97",
        expected: "True",
      },
      {
        args: "221",
        expected: "False",
      },
      {
        args: "1000003",
        expected: "True",
      },
      {
        args: "999999000001",
        expected: "True",
      },
    ],
    hints: [
      {
        en: "Handle `n < 2` first, then try `d = 2, 3, 4, …` while `d * d <= n`.",
        ru: "Сначала обработайте `n < 2`, затем пробуйте `d = 2, 3, 4, …`, пока `d * d <= n`.",
        ka: "ჯერ დაამუშავეთ `n < 2`, შემდეგ სცადეთ `d = 2, 3, 4, …`, სანამ `d * d <= n`.",
      },
      {
        en: "If any `n % d == 0`, return `False` at once. If the loop ends, `n` is prime.",
        ru: "Если `n % d == 0` хоть раз, сразу верните `False`. Если цикл закончился, `n` простое.",
        ka: "თუ ერთხელ მაინც `n % d == 0`, მაშინვე დააბრუნეთ `False`. თუ ციკლი დასრულდა, `n` მარტივია.",
      },
    ],
    solution: {
      code: "def is_prime(n):\n    if n < 2:\n        return False\n    d = 2\n    while d * d <= n:\n        if n % d == 0:\n            return False\n        d += 1\n    return True\n",
      explain: {
        en: "Divisors come in pairs a · b = n, and the smaller one of each pair is at most √n. Finding none up to √n means there is none at all, which turns a million checks into a thousand.",
        ru: "Делители идут парами a · b = n, и меньший из пары не больше √n. Если до √n делителей нет, их нет вовсе, — так миллион проверок превращается в тысячу.",
        ka: "გამყოფები წყვილებად მოდის a · b = n, და წყვილის უმცირესი √n-ს არ აღემატება. თუ √n-მდე გამყოფი არ არის, საერთოდ არ არის — ასე მილიონი შემოწმება ათასად იქცევა.",
      },
      bigO: "O(√n)",
    },
  },
  {
    id: "count-vowels",
    topic: "strings",
    difficulty: 1,
    title: {
      en: "Count the vowels",
      ru: "Посчитайте гласные",
      ka: "ხმოვნების დათვლა",
    },
    statement: {
      en: "Return how many vowels `a e i o u` are in the English text `s`. Capital letters count too.",
      ru: "Верните, сколько гласных `a e i o u` в английском тексте `s`. Заглавные буквы тоже считаются.",
      ka: "დააბრუნეთ, რამდენი ხმოვანია `a e i o u` ინგლისურ ტექსტში `s`. დიდი ასოებიც ითვლება.",
    },
    fn: "count_vowels",
    signature: "count_vowels(s: str) -> int",
    starter: "def count_vowels(s):\n    count = 0\n    return count\n",
    examples: [0, 2],
    tests: [
      {
        args: "'Hello World'",
        expected: "3",
      },
      {
        args: "''",
        expected: "0",
      },
      {
        args: "'rhythm'",
        expected: "0",
      },
      {
        args: "'AEIOU aeiou'",
        expected: "10",
      },
      {
        args: "'Programming in Python is fun!'",
        expected: "7",
      },
    ],
    hints: [
      {
        en: "`s.lower()` turns capitals into small letters, so you only check one set.",
        ru: "`s.lower()` превращает заглавные в строчные, и проверять нужно только один набор.",
        ka: "`s.lower()` დიდ ასოებს პატარად აქცევს და მხოლოდ ერთი ნაკრების შემოწმებაა საჭირო.",
      },
      {
        en: '`ch in "aeiou"` is `True` when the letter is a vowel.',
        ru: '`ch in "aeiou"` равно `True`, когда буква гласная.',
        ka: '`ch in "aeiou"` არის `True`, როცა ასო ხმოვანია.',
      },
    ],
    solution: {
      code: 'def count_vowels(s):\n    count = 0\n    for ch in s.lower():\n        if ch in "aeiou":\n            count += 1\n    return count\n',
      explain: {
        en: "One pass over the text with a constant-size membership test per character.",
        ru: "Один проход по тексту и проверка принадлежности постоянного размера на каждый символ.",
        ka: "ტექსტზე ერთი გავლა და მუდმივი ზომის შემოწმება ყოველ სიმბოლოზე.",
      },
      bigO: "O(n)",
    },
  },
  {
    id: "reverse-words",
    topic: "strings",
    difficulty: 1,
    title: {
      en: "Reverse the words",
      ru: "Слова задом наперёд",
      ka: "სიტყვები უკუღმა",
    },
    statement: {
      en: "Return the words of `s` in reverse order, joined with single spaces. Extra spaces in the input are ignored.",
      ru: "Верните слова строки `s` в обратном порядке через один пробел. Лишние пробелы во входе игнорируются.",
      ka: "დააბრუნეთ `s`-ის სიტყვები შებრუნებული რიგით, ერთი ჰარით გაყოფილი. შემავალში ზედმეტი ჰარები იგნორირდება.",
    },
    fn: "reverse_words",
    signature: "reverse_words(s: str) -> str",
    starter: "def reverse_words(s):\n    return s\n",
    examples: [0, 3],
    tests: [
      {
        args: "'the sky is blue'",
        expected: "'blue is sky the'",
      },
      {
        args: "'hello'",
        expected: "'hello'",
      },
      {
        args: "''",
        expected: "''",
      },
      {
        args: "'  many   spaces here  '",
        expected: "'here spaces many'",
      },
      {
        args: "'a b c d e'",
        expected: "'e d c b a'",
      },
    ],
    hints: [
      {
        en: "`s.split()` with no arguments splits on any run of spaces and drops empty pieces.",
        ru: "`s.split()` без аргументов делит по любым группам пробелов и выбрасывает пустые куски.",
        ka: "`s.split()` არგუმენტების გარეშე ყოფს ჰარების ნებისმიერ ჯგუფზე და ცარიელ ნაწილებს აგდებს.",
      },
      {
        en: '`words[::-1]` is the list reversed, and `" ".join(...)` glues it back.',
        ru: '`words[::-1]` — список задом наперёд, а `" ".join(...)` склеивает его обратно.',
        ka: '`words[::-1]` შებრუნებული სიაა, `" ".join(...)` კი მას უკან აწებებს.',
      },
    ],
    solution: {
      code: 'def reverse_words(s):\n    words = s.split()\n    return " ".join(words[::-1])\n',
      explain: {
        en: "split, reverse and join each walk the text once.",
        ru: "split, разворот и join проходят текст по одному разу.",
        ka: "split, შებრუნება და join ტექსტს თითო ჯერ გადიან.",
      },
      bigO: "O(n)",
    },
  },
  {
    id: "caesar",
    topic: "strings",
    difficulty: 1,
    title: {
      en: "Caesar cipher",
      ru: "Шифр Цезаря",
      ka: "კეისრის შიფრი",
    },
    statement: {
      en: "Shift every small English letter of `text` forward by `shift` places in the alphabet, wrapping from `z` back to `a`. Other characters stay as they are. A negative shift moves backwards.",
      ru: "Сдвиньте каждую строчную английскую букву в `text` вперёд на `shift` позиций по алфавиту, после `z` снова идёт `a`. Остальные символы не меняются. Отрицательный сдвиг двигает назад.",
      ka: "`text`-ის ყოველი პატარა ინგლისური ასო ანბანში `shift` პოზიციით წინ გადაწიეთ; `z`-ის შემდეგ ისევ `a` მოდის. სხვა სიმბოლოები არ იცვლება. უარყოფითი წანაცვლება უკან აწევს.",
    },
    fn: "caesar",
    signature: "caesar(text: str, shift: int) -> str",
    starter: 'def caesar(text, shift):\n    out = []\n    return "".join(out)\n',
    examples: [0, 1],
    tests: [
      {
        args: "'abc', 1",
        expected: "'bcd'",
      },
      {
        args: "'xyz', 3",
        expected: "'abc'",
      },
      {
        args: "'hello, world!', 13",
        expected: "'uryyb, jbeyq!'",
      },
      {
        args: "'uryyb', -13",
        expected: "'hello'",
      },
      {
        args: "'', 5",
        expected: "''",
      },
      {
        args: "'zebra', 52",
        expected: "'zebra'",
      },
    ],
    hints: [
      {
        en: '`ord(ch) - ord("a")` gives the letter\'s place 0…25, and `chr(ord("a") + k)` turns a place back into a letter.',
        ru: '`ord(ch) - ord("a")` даёт место буквы 0…25, а `chr(ord("a") + k)` превращает место обратно в букву.',
        ka: '`ord(ch) - ord("a")` ასოს ადგილს 0…25 იძლევა, `chr(ord("a") + k)` კი ადგილს ისევ ასოდ აქცევს.',
      },
      {
        en: "`% 26` wraps around, and in Python it also works for negative shifts.",
        ru: "`% 26` заворачивает по кругу, и в Python он работает и для отрицательных сдвигов.",
        ka: "`% 26` წრეზე აბრუნებს და Python-ში უარყოფითი წანაცვლებისთვისაც მუშაობს.",
      },
    ],
    solution: {
      code: 'def caesar(text, shift):\n    out = []\n    for ch in text:\n        if "a" <= ch <= "z":\n            k = (ord(ch) - ord("a") + shift) % 26\n            out.append(chr(ord("a") + k))\n        else:\n            out.append(ch)\n    return "".join(out)\n',
      explain: {
        en: "Julius Caesar used a shift of 3. With only 25 possible keys the cipher falls to trying them all, which is why it is a lesson in modular arithmetic, not in security.",
        ru: "Юлий Цезарь использовал сдвиг 3. Ключей всего 25, поэтому шифр ломается простым перебором — это урок модульной арифметики, а не безопасности.",
        ka: "იულიუს კეისარი 3-ით წანაცვლებას იყენებდა. სულ 25 გასაღებია, ამიტომ შიფრი უბრალო გადარჩევით ტყდება — ეს მოდულარული არითმეტიკის გაკვეთილია და არა უსაფრთხოების.",
      },
      bigO: "O(n)",
    },
  },
  {
    id: "find-max",
    topic: "lists",
    difficulty: 1,
    title: {
      en: "The largest number",
      ru: "Наибольшее число",
      ka: "უდიდესი რიცხვი",
    },
    statement: {
      en: "Return the largest number in a non-empty list `a`. The built-ins `max`, `sorted` and `sort` are switched off: walk the list yourself and remember the best value so far.",
      ru: "Верните наибольшее число непустого списка `a`. Встроенные `max`, `sorted` и `sort` отключены: пройдите по списку сами и запоминайте лучшее значение на данный момент.",
      ka: "დააბრუნეთ არაცარიელი სიის `a` უდიდესი რიცხვი. ჩაშენებული `max`, `sorted` და `sort` გამორთულია: თავად გაიარეთ სია და დაიმახსოვრეთ აქამდე საუკეთესო მნიშვნელობა.",
    },
    fn: "find_max",
    signature: "find_max(a: list[int]) -> int",
    starter: "def find_max(a):\n    best = 0\n    return best\n",
    examples: [0, 2],
    tests: [
      {
        args: "[3, 9, 2, 7]",
        expected: "9",
      },
      {
        args: "[5]",
        expected: "5",
      },
      {
        args: "[-4, -2, -9]",
        expected: "-2",
      },
      {
        args: "[1, 1, 1]",
        expected: "1",
      },
      {
        args: "[0, 100, 50, 100, 3]",
        expected: "100",
      },
    ],
    forbid: ["max", "sorted", "sort"],
    hints: [
      {
        en: "Start with `best = a[0]`, not `0`: every number might be negative.",
        ru: "Начните с `best = a[0]`, а не с `0`: все числа могут быть отрицательными.",
        ka: "დაიწყეთ `best = a[0]`-ით და არა `0`-ით: ყველა რიცხვი შეიძლება უარყოფითი იყოს.",
      },
      {
        en: "For every `x`, if `x > best`, set `best = x`.",
        ru: "Для каждого `x`: если `x > best`, присвойте `best = x`.",
        ka: "ყოველი `x`-ისთვის: თუ `x > best`, მიანიჭეთ `best = x`.",
      },
    ],
    solution: {
      code: "def find_max(a):\n    best = a[0]\n    for x in a:\n        if x > best:\n            best = x\n    return best\n",
      explain: {
        en: "After looking at the first k numbers, best holds the largest of them. That stays true at every step, so at the end it is the largest of all.",
        ru: "После первых k чисел в best лежит наибольшее из них. Это верно на каждом шаге, поэтому в конце это наибольшее из всех.",
        ka: "პირველი k რიცხვის შემდეგ best-ში მათგან უდიდესია. ეს ყოველ ნაბიჯზე მართალია, ამიტომ ბოლოს ეს ყველაზე უდიდესია.",
      },
      bigO: "O(n)",
    },
  },
  {
    id: "unique-in-order",
    topic: "lists",
    difficulty: 1,
    title: {
      en: "Remove duplicates",
      ru: "Убрать повторы",
      ka: "გამეორებების მოცილება",
    },
    statement: {
      en: "Return the list `a` without repeated values, keeping the first copy of each value in its original order.",
      ru: "Верните список `a` без повторяющихся значений, оставив первую копию каждого значения в исходном порядке.",
      ka: "დააბრუნეთ სია `a` გამეორებადი მნიშვნელობების გარეშე, თითოეულის პირველი ასლი თავდაპირველი რიგით დატოვეთ.",
    },
    fn: "unique",
    signature: "unique(a: list) -> list",
    starter: "def unique(a):\n    out = []\n    return out\n",
    examples: [0, 3],
    tests: [
      {
        args: "[3, 1, 3, 2, 1]",
        expected: "[3, 1, 2]",
      },
      {
        args: "[]",
        expected: "[]",
      },
      {
        args: "[7, 7, 7]",
        expected: "[7]",
      },
      {
        args: "['b', 'a', 'b', 'c']",
        expected: "['b', 'a', 'c']",
      },
      {
        args: "[1, 2, 3]",
        expected: "[1, 2, 3]",
      },
    ],
    hints: [
      {
        en: "Keep a set `seen` of values you have already taken.",
        ru: "Храните множество `seen` уже взятых значений.",
        ka: "შეინახეთ უკვე აღებული მნიშვნელობების სიმრავლე `seen`.",
      },
      {
        en: "`list(set(a))` loses the order, so walk the list and append only unseen values.",
        ru: "`list(set(a))` теряет порядок, поэтому идите по списку и добавляйте только новые значения.",
        ka: "`list(set(a))` რიგს კარგავს, ამიტომ სია გაიარეთ და მხოლოდ ახალი მნიშვნელობები დაამატეთ.",
      },
    ],
    solution: {
      code: "def unique(a):\n    seen = set()\n    out = []\n    for x in a:\n        if x not in seen:\n            seen.add(x)\n            out.append(x)\n    return out\n",
      explain: {
        en: 'A set answers "have I seen x?" in constant time on average, so one pass is enough. Checking `x in out` on the list instead would be O(n²).',
        ru: "Множество отвечает на «видел ли я x?» в среднем за постоянное время, поэтому хватает одного прохода. Проверка `x in out` по списку дала бы O(n²).",
        ka: "სიმრავლე კითხვას „ვნახე თუ არა x?“ საშუალოდ მუდმივ დროში პასუხობს, ამიტომ ერთი გავლა საკმარისია. სიაში `x in out` შემოწმება O(n²) იქნებოდა.",
      },
      bigO: "O(n)",
    },
  },
  {
    id: "running-total",
    topic: "lists",
    difficulty: 1,
    title: {
      en: "Running total",
      ru: "Нарастающий итог",
      ka: "მზარდი ჯამი",
    },
    statement: {
      en: "Return a list where position `i` holds the sum `a[0] + … + a[i]`. These prefix sums let you get the sum of any slice with one subtraction.",
      ru: "Верните список, где на позиции `i` стоит сумма `a[0] + … + a[i]`. Такие префиксные суммы позволяют получить сумму любого отрезка одним вычитанием.",
      ka: "დააბრუნეთ სია, სადაც `i` პოზიციაზე დგას ჯამი `a[0] + … + a[i]`. ასეთი პრეფიქსული ჯამებით ნებისმიერი მონაკვეთის ჯამი ერთი გამოკლებით მიიღება.",
    },
    fn: "running_total",
    signature: "running_total(a: list[int]) -> list[int]",
    starter: "def running_total(a):\n    out = []\n    return out\n",
    examples: [0, 3],
    tests: [
      {
        args: "[1, 2, 3, 4]",
        expected: "[1, 3, 6, 10]",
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
        args: "[3, -1, -2, 10]",
        expected: "[3, 2, 0, 10]",
      },
      {
        args: "[0, 0, 0]",
        expected: "[0, 0, 0]",
      },
    ],
    hints: [
      {
        en: "Keep one variable `total` and add each `x` to it.",
        ru: "Держите одну переменную `total` и прибавляйте к ней каждый `x`.",
        ka: "შეინახეთ ერთი ცვლადი `total` და ყოველი `x` მას დაუმატეთ.",
      },
      {
        en: "Append `total` after each addition.",
        ru: "Добавляйте `total` в список после каждого сложения.",
        ka: "ყოველი მიმატების შემდეგ სიას `total` დაუმატეთ.",
      },
    ],
    solution: {
      code: "def running_total(a):\n    out = []\n    total = 0\n    for x in a:\n        total += x\n        out.append(total)\n    return out\n",
      explain: {
        en: "Re-adding from the start for each position costs O(n²); carrying the total forward costs one addition per item.",
        ru: "Складывать заново с начала для каждой позиции — O(n²); перенос суммы вперёд стоит одно сложение на элемент.",
        ka: "ყოველი პოზიციისთვის თავიდან შეკრება O(n²)-ია; ჯამის წინ გადატანა თითო ელემენტზე ერთი მიმატება ღირს.",
      },
      bigO: "O(n)",
    },
  },
  {
    id: "word-count",
    topic: "dicts",
    difficulty: 1,
    title: {
      en: "Count the words",
      ru: "Посчитайте слова",
      ka: "სიტყვების დათვლა",
    },
    statement: {
      en: "Return a dictionary that maps each word of `text` to how many times it appears. Words are separated by spaces and compared in lower case.",
      ru: "Верните словарь, который сопоставляет каждому слову `text` число его появлений. Слова разделены пробелами и сравниваются в нижнем регистре.",
      ka: "დააბრუნეთ ლექსიკონი, რომელიც `text`-ის ყოველ სიტყვას მისი გამოჩენის რაოდენობას უსაბამებს. სიტყვები ჰარებით არის გაყოფილი და პატარა ასოებით დარდება.",
    },
    fn: "word_count",
    signature: "word_count(text: str) -> dict[str, int]",
    starter: "def word_count(text):\n    counts = {}\n    return counts\n",
    examples: [0, 2],
    tests: [
      {
        args: "'the cat and the hat'",
        expected: "{'the': 2, 'cat': 1, 'and': 1, 'hat': 1}",
      },
      {
        args: "''",
        expected: "{}",
      },
      {
        args: "'Go go GO'",
        expected: "{'go': 3}",
      },
      {
        args: "'one'",
        expected: "{'one': 1}",
      },
      {
        args: "'a b a c b a'",
        expected: "{'a': 3, 'b': 2, 'c': 1}",
      },
    ],
    hints: [
      {
        en: "`text.lower().split()` gives the words in lower case.",
        ru: "`text.lower().split()` даёт слова в нижнем регистре.",
        ka: "`text.lower().split()` სიტყვებს პატარა ასოებით იძლევა.",
      },
      {
        en: "`counts.get(word, 0) + 1` works whether or not the word is already in the dictionary.",
        ru: "`counts.get(word, 0) + 1` работает, есть слово в словаре или нет.",
        ka: "`counts.get(word, 0) + 1` მუშაობს, სიტყვა ლექსიკონშია თუ არა.",
      },
    ],
    solution: {
      code: "def word_count(text):\n    counts = {}\n    for word in text.lower().split():\n        counts[word] = counts.get(word, 0) + 1\n    return counts\n",
      explain: {
        en: "A dictionary finds a word's counter in constant time on average, so counting takes one pass.",
        ru: "Словарь находит счётчик слова в среднем за постоянное время, поэтому подсчёт занимает один проход.",
        ka: "ლექსიკონი სიტყვის მთვლელს საშუალოდ მუდმივ დროში პოულობს, ამიტომ დათვლა ერთ გავლას იკავებს.",
      },
      bigO: "O(n)",
    },
  },
  {
    id: "two-sum",
    topic: "dicts",
    difficulty: 2,
    title: {
      en: "Two numbers with a sum",
      ru: "Два числа с суммой",
      ka: "ორი რიცხვი ჯამით",
    },
    statement: {
      en: "Return the positions `[i, j]` with `i < j` of the first pair (smallest `j`) whose values add up to `target`, or `None` if there is no such pair. Do it in one pass with a dictionary instead of trying every pair.",
      ru: "Верните позиции `[i, j]`, `i < j`, первой пары (с наименьшим `j`), значения которой в сумме дают `target`, или `None`, если такой пары нет. Сделайте это за один проход со словарём вместо перебора всех пар.",
      ka: "დააბრუნეთ პირველი წყვილის (უმცირესი `j`-ით) პოზიციები `[i, j]`, `i < j`, რომლის მნიშვნელობების ჯამი `target`-ია, ან `None`, თუ ასეთი წყვილი არ არის. ყველა წყვილის გადარჩევის ნაცვლად ერთ გავლაში გააკეთეთ ლექსიკონით.",
    },
    fn: "two_sum",
    signature: "two_sum(a: list[int], target: int) -> list[int] | None",
    starter: "def two_sum(a, target):\n    where = {}\n    return None\n",
    examples: [0, 1, 2],
    tests: [
      {
        args: "[2, 7, 11, 15], 9",
        expected: "[0, 1]",
      },
      {
        args: "[3, 2, 4], 6",
        expected: "[1, 2]",
      },
      {
        args: "[1, 2, 3], 100",
        expected: "None",
      },
      {
        args: "[3, 3], 6",
        expected: "[0, 1]",
      },
      {
        args: "[], 0",
        expected: "None",
      },
      {
        args: "[5, -2, 8, 1, -2], -4",
        expected: "[1, 4]",
      },
    ],
    hints: [
      {
        en: "For each `x` at position `j`, the partner you need is `target - x`.",
        ru: "Для каждого `x` на позиции `j` нужен партнёр `target - x`.",
        ka: "ყოველი `x`-ისთვის `j` პოზიციაზე საჭირო პარტნიორია `target - x`.",
      },
      {
        en: "Store each value's first position in a dictionary after checking it, so a number cannot pair with itself.",
        ru: "Записывайте первую позицию каждого значения в словарь после проверки, чтобы число не составило пару само с собой.",
        ka: "ყოველი მნიშვნელობის პირველი პოზიცია ლექსიკონში შემოწმების შემდეგ ჩაწერეთ, რომ რიცხვმა თავის თავთან წყვილი არ შექმნას.",
      },
    ],
    solution: {
      code: "def two_sum(a, target):\n    where = {}\n    for j, x in enumerate(a):\n        need = target - x\n        if need in where:\n            return [where[need], j]\n        if x not in where:\n            where[x] = j\n    return None\n",
      explain: {
        en: "Trying every pair is n²/2 checks. The dictionary remembers what you have seen, so each number asks one constant-time question: has my partner appeared?",
        ru: "Перебор всех пар — n²/2 проверок. Словарь помнит увиденное, и каждое число задаёт один вопрос за постоянное время: встречался ли мой партнёр?",
        ka: "ყველა წყვილის გადარჩევა n²/2 შემოწმებაა. ლექსიკონს ნანახი ახსოვს და ყოველი რიცხვი მუდმივ დროში ერთ კითხვას სვამს: გამოჩნდა თუ არა ჩემი პარტნიორი?",
      },
      bigO: "O(n)",
    },
  },
  {
    id: "flatten",
    topic: "recursion",
    difficulty: 2,
    title: {
      en: "Flatten a nested list",
      ru: "Расплющить вложенный список",
      ka: "ჩადგმული სიის გაბრტყელება",
    },
    statement: {
      en: "A list may contain numbers and other lists, nested to any depth. Return all the numbers in one flat list, left to right.",
      ru: "Список может содержать числа и другие списки любой глубины вложенности. Верните все числа одним плоским списком слева направо.",
      ka: "სია შეიძლება შეიცავდეს რიცხვებს და სხვა სიებს, ნებისმიერი სიღრმით ჩადგმულს. დააბრუნეთ ყველა რიცხვი ერთ ბრტყელ სიაში მარცხნიდან მარჯვნივ.",
    },
    fn: "flatten",
    signature: "flatten(a: list) -> list[int]",
    starter: "def flatten(a):\n    out = []\n    return out\n",
    examples: [0, 2],
    tests: [
      {
        args: "[1, [2, 3], [4, [5, [6]]]]",
        expected: "[1, 2, 3, 4, 5, 6]",
      },
      {
        args: "[]",
        expected: "[]",
      },
      {
        args: "[[[[]]]]",
        expected: "[]",
      },
      {
        args: "[1, 2, 3]",
        expected: "[1, 2, 3]",
      },
      {
        args: "[[1], [], [2, [3, []]], 4]",
        expected: "[1, 2, 3, 4]",
      },
    ],
    hints: [
      {
        en: "`isinstance(x, list)` tells a list from a number.",
        ru: "`isinstance(x, list)` отличает список от числа.",
        ka: "`isinstance(x, list)` სიას რიცხვისგან არჩევს.",
      },
      {
        en: "For a list, call `flatten(x)` and `extend` the result; the call handles any depth inside.",
        ru: "Для списка вызовите `flatten(x)` и добавьте результат через `extend`; вызов сам разберётся с любой глубиной.",
        ka: "სიისთვის გამოიძახეთ `flatten(x)` და შედეგი `extend`-ით დაამატეთ; გამოძახება თავად გაუმკლავდება ნებისმიერ სიღრმეს.",
      },
    ],
    solution: {
      code: "def flatten(a):\n    out = []\n    for x in a:\n        if isinstance(x, list):\n            out.extend(flatten(x))\n        else:\n            out.append(x)\n    return out\n",
      explain: {
        en: "The function trusts itself on a smaller piece: each inner list is shorter than the whole, so the recursion always reaches lists of plain numbers.",
        ru: "Функция доверяет себе на меньшем куске: каждый внутренний список меньше целого, поэтому рекурсия всегда доходит до списков из одних чисел.",
        ka: "ფუნქცია თავის თავს უფრო მცირე ნაწილზე ენდობა: ყოველი შიდა სია მთელზე პატარაა, ამიტომ რეკურსია ყოველთვის მიდის მხოლოდ რიცხვების სიებამდე.",
      },
      bigO: "O(total items)",
    },
  },
  {
    id: "all-permutations",
    topic: "recursion",
    difficulty: 2,
    title: {
      en: "All arrangements",
      ru: "Все перестановки",
      ka: "ყველა გადანაცვლება",
    },
    statement: {
      en: 'Return every arrangement of the distinct letters of `s`, as strings in alphabetical order. For `"abc"` there are 3! = 6 of them. `itertools` is switched off: choose the first letter, then arrange the rest recursively.',
      ru: 'Верните все перестановки различных букв строки `s` строками в алфавитном порядке. Для `"abc"` их 3! = 6. `itertools` отключён: выберите первую букву, затем рекурсивно переставьте остальные.',
      ka: 'დააბრუნეთ `s`-ის განსხვავებული ასოების ყველა გადანაცვლება სტრიქონებად ანბანური რიგით. `"abc"`-ისთვის 3! = 6-ია. `itertools` გამორთულია: აირჩიეთ პირველი ასო, შემდეგ დანარჩენები რეკურსიულად გადაანაცვლეთ.',
    },
    fn: "permutations",
    signature: "permutations(s: str) -> list[str]",
    starter: "def permutations(s):\n    return [s]\n",
    examples: [0, 3],
    tests: [
      {
        args: "'abc'",
        expected: "['abc', 'acb', 'bac', 'bca', 'cab', 'cba']",
      },
      {
        args: "'a'",
        expected: "['a']",
      },
      {
        args: "''",
        expected: "['']",
      },
      {
        args: "'ba'",
        expected: "['ab', 'ba']",
      },
      {
        args: "'dcba'",
        expected:
          "['abcd', 'abdc', 'acbd', 'acdb', 'adbc', 'adcb', 'bacd', 'badc', 'bcad', 'bcda', 'bdac', 'bdca', 'cabd', 'cadb', 'cbad', 'cbda', 'cdab', 'cdba', 'dabc', 'dacb', 'dbac', 'dbca', 'dcab', 'dcba']",
      },
    ],
    forbid: ["itertools"],
    hints: [
      {
        en: "A string of length 0 or 1 has exactly one arrangement: itself.",
        ru: "У строки длины 0 или 1 ровно одна перестановка — она сама.",
        ka: "0 ან 1 სიგრძის სტრიქონს ზუსტად ერთი გადანაცვლება აქვს — თავად.",
      },
      {
        en: "For each position `i`, put `s[i]` first and add it in front of every arrangement of `s[:i] + s[i+1:]`.",
        ru: "Для каждой позиции `i` поставьте `s[i]` первой и припишите её перед каждой перестановкой `s[:i] + s[i+1:]`.",
        ka: "ყოველი პოზიციისთვის `i` დასვით `s[i]` პირველად და მიუწერეთ `s[:i] + s[i+1:]`-ის ყოველ გადანაცვლებას წინ.",
      },
    ],
    solution: {
      code: "def permutations(s):\n    if len(s) <= 1:\n        return [s]\n    out = []\n    for i, ch in enumerate(s):\n        for rest in permutations(s[:i] + s[i + 1:]):\n            out.append(ch + rest)\n    return sorted(out)\n",
      explain: {
        en: "n choices for the first letter times (n − 1)! arrangements of the rest gives n! results, and the recursion builds exactly those.",
        ru: "n вариантов первой буквы, умноженные на (n − 1)! перестановок остатка, дают n! результатов, и рекурсия строит ровно их.",
        ka: "პირველი ასოს n ვარიანტი გამრავლებული დანარჩენის (n − 1)! გადანაცვლებაზე n! შედეგს იძლევა და რეკურსია ზუსტად მათ აგებს.",
      },
      bigO: "O(n · n!)",
    },
  },
  {
    id: "longest-unique",
    topic: "strings",
    difficulty: 2,
    title: {
      en: "Longest stretch without repeats",
      ru: "Самый длинный отрезок без повторов",
      ka: "ყველაზე გრძელი მონაკვეთი გამეორების გარეშე",
    },
    statement: {
      en: 'Return the length of the longest substring of `s` in which no character repeats. For `"abcabcbb"` it is `3` (`"abc"`).\n\nUse a sliding window: grow it on the right, and when a repeat enters, move the left edge past the earlier copy.',
      ru: 'Верните длину самой длинной подстроки `s`, в которой ни один символ не повторяется. Для `"abcabcbb"` это `3` (`"abc"`).\n\nИспользуйте скользящее окно: расширяйте его справа, а когда входит повтор, сдвигайте левый край за прежнюю копию.',
      ka: 'დააბრუნეთ `s`-ის ყველაზე გრძელი ქვესტრიქონის სიგრძე, რომელშიც არც ერთი სიმბოლო არ მეორდება. `"abcabcbb"`-ისთვის ეს არის `3` (`"abc"`).\n\nგამოიყენეთ მოცურავე ფანჯარა: გააფართოვეთ მარჯვნიდან, ხოლო როცა გამეორება შემოდის, მარცხენა კიდე წინა ასლს გადააცილეთ.',
    },
    fn: "longest_unique",
    signature: "longest_unique(s: str) -> int",
    starter: "def longest_unique(s):\n    last = {}\n    best = 0\n    return best\n",
    examples: [0, 2, 3],
    tests: [
      {
        args: "'abcabcbb'",
        expected: "3",
      },
      {
        args: "''",
        expected: "0",
      },
      {
        args: "'bbbbb'",
        expected: "1",
      },
      {
        args: "'pwwkew'",
        expected: "3",
      },
      {
        args: "'abba'",
        expected: "2",
      },
      {
        args: "'dvdf'",
        expected: "3",
      },
      {
        args: "'abcdefg'",
        expected: "7",
      },
    ],
    hints: [
      {
        en: "Remember in a dictionary `last[ch]` the latest position of each character.",
        ru: "Запоминайте в словаре `last[ch]` последнюю позицию каждого символа.",
        ka: "ლექსიკონში `last[ch]` დაიმახსოვრეთ ყოველი სიმბოლოს ბოლო პოზიცია.",
      },
      {
        en: "If `ch` was seen at a position `>= left`, jump `left` to that position + 1. The window length is `right - left + 1`.",
        ru: "Если `ch` встречался на позиции `>= left`, перенесите `left` на эту позицию + 1. Длина окна — `right - left + 1`.",
        ka: "თუ `ch` შეგხვდათ პოზიციაზე `>= left`, გადაიტანეთ `left` ამ პოზიციაზე + 1. ფანჯრის სიგრძეა `right - left + 1`.",
      },
    ],
    solution: {
      code: "def longest_unique(s):\n    last = {}\n    left = 0\n    best = 0\n    for right, ch in enumerate(s):\n        if ch in last and last[ch] >= left:\n            left = last[ch] + 1\n        last[ch] = right\n        best = max(best, right - left + 1)\n    return best\n",
      explain: {
        en: "Both edges only move right, so each character enters and leaves the window at most once: linear time instead of checking every substring.",
        ru: "Оба края двигаются только вправо, поэтому каждый символ входит в окно и выходит из него не больше раза: линейное время вместо проверки всех подстрок.",
        ka: "ორივე კიდე მხოლოდ მარჯვნივ მოძრაობს, ამიტომ ყოველი სიმბოლო ფანჯარაში შედის და გამოდის მაქსიმუმ ერთხელ: წრფივი დრო ყველა ქვესტრიქონის შემოწმების ნაცვლად.",
      },
      bigO: "O(n)",
    },
  },
  {
    id: "rabbit-pairs",
    topic: "basics",
    difficulty: 1,
    title: {
      en: "Fibonacci's rabbits",
      ru: "Кролики Фибоначчи",
      ka: "ფიბონაჩის კურდღლები",
    },
    statement: {
      en: "In month 1 and month 2 there is 1 pair of rabbits. From then on, each month's count is the sum of the two previous months. Return the number of pairs in month `n` (`n >= 1`).\n\nKeep only the last two numbers: months up to 90 must be instant, and plain recursion would take years.",
      ru: "В 1-м и 2-м месяце есть 1 пара кроликов. Дальше каждый месяц пар столько, сколько в двух предыдущих месяцах вместе. Верните число пар в месяце `n` (`n >= 1`).\n\nХраните только два последних числа: месяцы до 90 должны считаться мгновенно, а простая рекурсия заняла бы годы.",
      ka: "1-ელ და მე-2 თვეში 1 წყვილი კურდღელია. შემდეგ ყოველ თვეს იმდენი წყვილია, რამდენიც ორ წინა თვეში ერთად. დააბრუნეთ წყვილების რაოდენობა `n`-ე თვეში (`n >= 1`).\n\nშეინახეთ მხოლოდ ბოლო ორი რიცხვი: 90-მდე თვეები მყისიერად უნდა დაითვალოს, მარტივ რეკურსიას კი წლები დასჭირდებოდა.",
    },
    fn: "rabbits",
    signature: "rabbits(n: int) -> int",
    starter: "def rabbits(n):\n    a, b = 1, 1\n    return 0\n",
    examples: [2, 3],
    tests: [
      {
        args: "1",
        expected: "1",
      },
      {
        args: "2",
        expected: "1",
      },
      {
        args: "6",
        expected: "8",
      },
      {
        args: "12",
        expected: "144",
      },
      {
        args: "30",
        expected: "832040",
      },
      {
        args: "90",
        expected: "2880067194370816120",
      },
    ],
    hints: [
      {
        en: "Start with `a, b = 1, 1` for months 1 and 2.",
        ru: "Начните с `a, b = 1, 1` для месяцев 1 и 2.",
        ka: "დაიწყეთ `a, b = 1, 1`-ით 1-ლი და მე-2 თვეებისთვის.",
      },
      {
        en: "Each month: `a, b = b, a + b`. Do that `n - 2` times and return `b`.",
        ru: "Каждый месяц: `a, b = b, a + b`. Сделайте это `n - 2` раз и верните `b`.",
        ka: "ყოველ თვეს: `a, b = b, a + b`. გააკეთეთ ეს `n - 2`-ჯერ და დააბრუნეთ `b`.",
      },
    ],
    solution: {
      code: "def rabbits(n):\n    a, b = 1, 1\n    for _ in range(n - 2):\n        a, b = b, a + b\n    return b\n",
      explain: {
        en: "Naive recursion recomputes the same months again and again, about φⁿ calls. Walking forward and keeping two numbers computes each month once.",
        ru: "Наивная рекурсия пересчитывает одни и те же месяцы снова и снова — около φⁿ вызовов. Проход вперёд с двумя числами считает каждый месяц один раз.",
        ka: "გულუბრყვილო რეკურსია ერთსა და იმავე თვეებს ისევ და ისევ ითვლის — დაახლოებით φⁿ გამოძახება. წინ სვლა ორი რიცხვით ყოველ თვეს ერთხელ ითვლის.",
      },
      bigO: "O(n)",
    },
    classic: "fibonacci",
  },
  {
    id: "bubble-sort",
    topic: "sorting",
    difficulty: 1,
    title: {
      en: "Bubble sort",
      ru: "Сортировка пузырьком",
      ka: "ბუშტუკოვანი დალაგება",
    },
    statement: {
      en: "Return the numbers of `a` in increasing order using bubble sort: walk through the list swapping neighbours that are in the wrong order, and repeat until a whole pass makes no swap. `sorted` and `sort` are switched off.",
      ru: "Верните числа `a` по возрастанию с помощью сортировки пузырьком: идите по списку, меняя местами соседей в неправильном порядке, и повторяйте, пока целый проход не обойдётся без обменов. `sorted` и `sort` отключены.",
      ka: "დააბრუნეთ `a`-ს რიცხვები ზრდადობით ბუშტუკოვანი დალაგებით: გაიარეთ სია, გაცვალეთ არასწორი რიგის მეზობლები და გაიმეორეთ, სანამ მთელი გავლა გაცვლის გარეშე არ ჩაივლის. `sorted` და `sort` გამორთულია.",
    },
    fn: "bubble_sort",
    signature: "bubble_sort(a: list[int]) -> list[int]",
    starter: "def bubble_sort(a):\n    a = list(a)\n    return a\n",
    examples: [0, 3],
    tests: [
      {
        args: "[5, 1, 4, 2, 8]",
        expected: "[1, 2, 4, 5, 8]",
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
        args: "[3, 3, 1]",
        expected: "[1, 3, 3]",
      },
      {
        args: "[-2, 9, 0, -7]",
        expected: "[-7, -2, 0, 9]",
      },
      {
        args: "[1, 2, 3, 4]",
        expected: "[1, 2, 3, 4]",
      },
      {
        args: "[6, 5, 4, 3, 2, 1]",
        expected: "[1, 2, 3, 4, 5, 6]",
      },
    ],
    forbid: ["sorted", "sort"],
    hints: [
      {
        en: "`a[i], a[i + 1] = a[i + 1], a[i]` swaps two neighbours.",
        ru: "`a[i], a[i + 1] = a[i + 1], a[i]` меняет двух соседей.",
        ka: "`a[i], a[i + 1] = a[i + 1], a[i]` ორ მეზობელს ცვლის.",
      },
      {
        en: "Keep a flag `swapped`; stop when a pass sets no swap. After each pass the largest remaining number is at the end, so the next pass can be one shorter.",
        ru: "Держите флаг `swapped`; остановитесь, когда проход не сделал ни одного обмена. После каждого прохода наибольшее из оставшихся чисел в конце, поэтому следующий проход может быть на один короче.",
        ka: "შეინახეთ დროშა `swapped`; გაჩერდით, როცა გავლამ არც ერთი გაცვლა არ გააკეთა. ყოველი გავლის შემდეგ დარჩენილთაგან უდიდესი ბოლოშია, ამიტომ შემდეგი გავლა ერთით მოკლე შეიძლება იყოს.",
      },
    ],
    solution: {
      code: "def bubble_sort(a):\n    a = list(a)\n    n = len(a)\n    swapped = True\n    while swapped:\n        swapped = False\n        for i in range(n - 1):\n            if a[i] > a[i + 1]:\n                a[i], a[i + 1] = a[i + 1], a[i]\n                swapped = True\n        n -= 1\n    return a\n",
      explain: {
        en: "Each pass carries the largest unsorted number to its final place, like a bubble rising. n passes of up to n comparisons give O(n²); a sorted list finishes after one pass.",
        ru: "Каждый проход доносит наибольшее неотсортированное число до его места, как всплывающий пузырёк. n проходов по n сравнений — O(n²); уже отсортированный список заканчивается за один проход.",
        ka: "ყოველი გავლა უდიდეს დაულაგებელ რიცხვს თავის ადგილზე მიაქვს, როგორც ამოსული ბუშტუკი. n გავლა n შედარებით — O(n²); უკვე დალაგებული სია ერთ გავლაში მთავრდება.",
      },
      bigO: "O(n²)",
    },
    classic: "bubble-sort",
  },
  {
    id: "counting-sort",
    topic: "sorting",
    difficulty: 2,
    title: {
      en: "Counting sort",
      ru: "Сортировка подсчётом",
      ka: "დალაგება დათვლით",
    },
    statement: {
      en: "All numbers in `a` are whole numbers from `0` to `100`. Return them in increasing order without comparing them to each other: count how many times each value occurs, then write the values out in order. `sorted` and `sort` are switched off.",
      ru: "Все числа в `a` — целые от `0` до `100`. Верните их по возрастанию, не сравнивая друг с другом: посчитайте, сколько раз встречается каждое значение, затем выпишите значения по порядку. `sorted` и `sort` отключены.",
      ka: "`a`-ში ყველა რიცხვი მთელია `0`-დან `100`-მდე. დააბრუნეთ ისინი ზრდადობით ერთმანეთთან შედარების გარეშე: დაითვალეთ, რამდენჯერ გვხვდება ყოველი მნიშვნელობა, შემდეგ მნიშვნელობები რიგით ამოწერეთ. `sorted` და `sort` გამორთულია.",
    },
    fn: "counting_sort",
    signature: "counting_sort(a: list[int]) -> list[int]",
    starter: "def counting_sort(a):\n    count = [0] * 101\n    out = []\n    return out\n",
    examples: [0, 3],
    tests: [
      {
        args: "[4, 2, 2, 8, 3, 3, 1]",
        expected: "[1, 2, 2, 3, 3, 4, 8]",
      },
      {
        args: "[]",
        expected: "[]",
      },
      {
        args: "[0]",
        expected: "[0]",
      },
      {
        args: "[100, 0, 50, 100]",
        expected: "[0, 50, 100, 100]",
      },
      {
        args: "[7, 7, 7, 7]",
        expected: "[7, 7, 7, 7]",
      },
      {
        args: "[9, 8, 7, 6, 5, 4, 3, 2, 1, 0]",
        expected: "[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]",
      },
    ],
    forbid: ["sorted", "sort"],
    hints: [
      {
        en: "`count = [0] * 101`, then `count[x] += 1` for every `x`.",
        ru: "`count = [0] * 101`, затем `count[x] += 1` для каждого `x`.",
        ka: "`count = [0] * 101`, შემდეგ `count[x] += 1` ყოველი `x`-ისთვის.",
      },
      {
        en: "Walk `value` from 0 to 100 and add it `count[value]` times.",
        ru: "Пройдите `value` от 0 до 100 и добавьте его `count[value]` раз.",
        ka: "გაიარეთ `value` 0-დან 100-მდე და დაამატეთ `count[value]`-ჯერ.",
      },
    ],
    solution: {
      code: "def counting_sort(a):\n    count = [0] * 101\n    for x in a:\n        count[x] += 1\n    out = []\n    for value in range(101):\n        out.extend([value] * count[value])\n    return out\n",
      explain: {
        en: "No comparisons at all, so the n log n lower bound for comparison sorts does not apply: the cost is n for counting plus k = 101 for the values.",
        ru: "Сравнений нет вовсе, поэтому нижняя граница n log n для сортировок сравнением не действует: стоимость — n на подсчёт плюс k = 101 на значения.",
        ka: "შედარება საერთოდ არ არის, ამიტომ შედარებით დალაგების ქვედა ზღვარი n log n არ მოქმედებს: ღირებულებაა n დათვლაზე პლუს k = 101 მნიშვნელობებზე.",
      },
      bigO: "O(n + k)",
    },
    classic: "counting-sort",
  },
  {
    id: "flood-fill",
    topic: "graphs",
    difficulty: 2,
    title: {
      en: "Paint bucket",
      ru: "Заливка",
      ka: "შევსება",
    },
    statement: {
      en: "`grid` is a picture: a list of rows of colour numbers. Return a new picture where the area around `(r, c)`, all cells of the same colour connected to it up, down, left or right, is painted `color`. This is the paint-bucket tool, and it is depth-first search.",
      ru: "`grid` — картинка: список строк из номеров цветов. Верните новую картинку, где область вокруг `(r, c)` — все клетки того же цвета, связанные с ней вверх, вниз, влево или вправо, — закрашена цветом `color`. Это инструмент «заливка», и это поиск в глубину.",
      ka: "`grid` სურათია: ფერების ნომრების სტრიქონების სია. დააბრუნეთ ახალი სურათი, სადაც `(r, c)`-ის გარშემო არე — იმავე ფერის ყველა უჯრა, ზემოთ, ქვემოთ, მარცხნივ ან მარჯვნივ დაკავშირებული — `color`-ით არის შეღებილი. ეს არის „შევსების“ ხელსაწყო და ეს სიღრმეში ძებნაა.",
    },
    fn: "flood_fill",
    signature: "flood_fill(grid: list[list[int]], r: int, c: int, color: int) -> list[list[int]]",
    starter: "def flood_fill(grid, r, c, color):\n    grid = [row[:] for row in grid]\n    return grid\n",
    examples: [0, 3],
    tests: [
      {
        args: "[[1, 1, 0], [1, 0, 0], [1, 1, 1]], 0, 0, 2",
        expected: "[[2, 2, 0], [2, 0, 0], [2, 2, 2]]",
      },
      {
        args: "[[0, 0], [0, 0]], 1, 1, 0",
        expected: "[[0, 0], [0, 0]]",
      },
      {
        args: "[[5]], 0, 0, 3",
        expected: "[[3]]",
      },
      {
        args: "[[1, 2, 1], [2, 1, 2], [1, 2, 1]], 1, 1, 9",
        expected: "[[1, 2, 1], [2, 9, 2], [1, 2, 1]]",
      },
      {
        args: "[[0, 0, 0, 1], [1, 1, 0, 1], [0, 0, 0, 1], [0, 1, 1, 1]], 0, 0, 7",
        expected: "[[7, 7, 7, 1], [1, 1, 7, 1], [7, 7, 7, 1], [7, 1, 1, 1]]",
      },
    ],
    hints: [
      {
        en: "Remember the old colour. If it already equals `color`, return the copy unchanged, or the search would never stop.",
        ru: "Запомните старый цвет. Если он уже равен `color`, верните копию без изменений, иначе поиск не остановится.",
        ka: "დაიმახსოვრეთ ძველი ფერი. თუ ის უკვე `color`-ის ტოლია, ასლი უცვლელად დააბრუნეთ, თორემ ძებნა არ გაჩერდება.",
      },
      {
        en: "Use a stack of cells. Pop one; if it is inside the grid and has the old colour, paint it and push its four neighbours.",
        ru: "Используйте стек клеток. Достаньте одну; если она внутри картинки и старого цвета, закрасьте её и положите в стек четырёх соседей.",
        ka: "გამოიყენეთ უჯრების სტეკი. ამოიღეთ ერთი; თუ ის სურათის შიგნითაა და ძველი ფერისაა, შეღებეთ და სტეკში ჩადეთ მისი ოთხი მეზობელი.",
      },
    ],
    solution: {
      code: "def flood_fill(grid, r, c, color):\n    grid = [row[:] for row in grid]\n    old = grid[r][c]\n    if old == color:\n        return grid\n    stack = [(r, c)]\n    while stack:\n        y, x = stack.pop()\n        if 0 <= y < len(grid) and 0 <= x < len(grid[0]) and grid[y][x] == old:\n            grid[y][x] = color\n            stack += [(y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)]\n    return grid\n",
      explain: {
        en: "Painting a cell is also how it is marked as visited, so every cell is painted once and checked at most four times. A stack goes deep first; a queue would give BFS and paint the same area.",
        ru: "Закраска клетки и есть её отметка «посещена», поэтому каждая клетка красится один раз и проверяется не больше четырёх раз. Стек идёт сначала вглубь; очередь дала бы BFS и закрасила бы ту же область.",
        ka: "უჯრის შეღებვა იგივე „მონახულებულის“ ნიშნულია, ამიტომ ყოველი უჯრა ერთხელ იღებება და მაქსიმუმ ოთხჯერ მოწმდება. სტეკი ჯერ სიღრმეში მიდის; რიგი BFS-ს მოგვცემდა და იმავე არეს შეღებავდა.",
      },
      bigO: "O(rows · cols)",
    },
    classic: "dfs",
  },
  {
    id: "knapsack",
    topic: "dp",
    difficulty: 3,
    title: {
      en: "Backpack (0/1 knapsack)",
      ru: "Рюкзак (0/1)",
      ka: "ზურგჩანთა (0/1)",
    },
    statement: {
      en: "Each item is a pair `(weight, value)`. Choose items with total weight at most `capacity` and the largest total value, each item at most once. Return that value.\n\nTaking the most valuable items first does not always work; build a table `best[w]` for every capacity `w` instead.",
      ru: "Каждый предмет — пара `(weight, value)`. Выберите предметы общим весом не больше `capacity` и наибольшей общей ценности, каждый не больше одного раза. Верните эту ценность.\n\nБрать сначала самые ценные предметы не всегда правильно; вместо этого постройте таблицу `best[w]` для каждой вместимости `w`.",
      ka: "ყოველი ნივთი წყვილია `(weight, value)`. აირჩიეთ ნივთები ჯამური წონით არაუმეტეს `capacity` და უდიდესი ჯამური ღირებულებით, თითო ნივთი მაქსიმუმ ერთხელ. დააბრუნეთ ეს ღირებულება.\n\nჯერ ყველაზე ძვირფასი ნივთების აღება ყოველთვის არ მუშაობს; ამის ნაცვლად ააგეთ ცხრილი `best[w]` ყოველი ტევადობისთვის `w`.",
    },
    fn: "knapsack",
    signature: "knapsack(items: list[tuple[int, int]], capacity: int) -> int",
    starter: "def knapsack(items, capacity):\n    best = [0] * (capacity + 1)\n    return 0\n",
    examples: [0, 4],
    tests: [
      {
        args: "[(1, 1), (3, 4), (4, 5), (5, 7)], 7",
        expected: "9",
      },
      {
        args: "[], 10",
        expected: "0",
      },
      {
        args: "[(5, 10)], 4",
        expected: "0",
      },
      {
        args: "[(5, 10)], 5",
        expected: "10",
      },
      {
        args: "[(10, 60), (20, 100), (30, 120)], 50",
        expected: "220",
      },
      {
        args: "[(2, 3), (2, 3), (2, 3)], 4",
        expected: "6",
      },
      {
        args: "[(4, 9), (3, 6), (3, 6)], 6",
        expected: "12",
      },
    ],
    hints: [
      {
        en: "`best[w]` is the best value with capacity `w` using the items seen so far. With no items it is 0 everywhere.",
        ru: "`best[w]` — лучшая ценность при вместимости `w` из уже рассмотренных предметов. Без предметов везде 0.",
        ka: "`best[w]` საუკეთესო ღირებულებაა ტევადობით `w` უკვე განხილული ნივთებიდან. ნივთების გარეშე ყველგან 0-ია.",
      },
      {
        en: "For each item, go `w` from `capacity` down to `weight`: `best[w] = max(best[w], best[w - weight] + value)`. Going down keeps each item from being used twice.",
        ru: "Для каждого предмета идите `w` от `capacity` вниз до `weight`: `best[w] = max(best[w], best[w - weight] + value)`. Обход вниз не даёт взять предмет дважды.",
        ka: "ყოველი ნივთისთვის გაიარეთ `w` `capacity`-დან ქვემოთ `weight`-მდე: `best[w] = max(best[w], best[w - weight] + value)`. ქვემოთ სვლა ნივთის ორჯერ აღებას არ უშვებს.",
      },
    ],
    solution: {
      code: "def knapsack(items, capacity):\n    best = [0] * (capacity + 1)\n    for weight, value in items:\n        for w in range(capacity, weight - 1, -1):\n            best[w] = max(best[w], best[w - weight] + value)\n    return best[capacity]\n",
      explain: {
        en: "Every item is either left out (best[w] stays) or taken (its value plus the best for the remaining weight). The table holds the answer to every smaller question, so each one is computed once: n · capacity steps instead of 2ⁿ subsets.",
        ru: "Каждый предмет либо не берётся (best[w] не меняется), либо берётся (его ценность плюс лучшее для оставшегося веса). Таблица хранит ответы на все меньшие вопросы, и каждый считается один раз: n · capacity шагов вместо 2ⁿ подмножеств.",
        ka: "ყოველი ნივთი ან არ აიღება (best[w] რჩება), ან აიღება (მისი ღირებულება პლუს საუკეთესო დარჩენილი წონისთვის). ცხრილი ყველა უფრო მცირე კითხვის პასუხს ინახავს და თითოეული ერთხელ ითვლება: n · capacity ნაბიჯი 2ⁿ ქვესიმრავლის ნაცვლად.",
      },
      bigO: "O(n · capacity)",
    },
    classic: "knapsack",
  },
  {
    id: "lcs-length",
    topic: "dp",
    difficulty: 2,
    title: {
      en: "Longest common subsequence",
      ru: "Наибольшая общая подпоследовательность",
      ka: "უდიდესი საერთო ქვემიმდევრობა",
    },
    statement: {
      en: 'A subsequence keeps some letters of a string in order, possibly with gaps: `"ace"` is a subsequence of `"abcde"`. Return the length of the longest subsequence that `a` and `b` share.\n\nFill a table where `dp[i][j]` is the answer for the first `i` letters of `a` and the first `j` letters of `b`.',
      ru: 'Подпоследовательность оставляет часть букв строки по порядку, возможно с пропусками: `"ace"` — подпоследовательность `"abcde"`. Верните длину самой длинной подпоследовательности, общей для `a` и `b`.\n\nЗаполните таблицу, где `dp[i][j]` — ответ для первых `i` букв `a` и первых `j` букв `b`.',
      ka: 'ქვემიმდევრობა სტრიქონის ასოების ნაწილს რიგით ინარჩუნებს, შესაძლოა გამოტოვებებით: `"ace"` არის `"abcde"`-ის ქვემიმდევრობა. დააბრუნეთ `a`-სა და `b`-ს ყველაზე გრძელი საერთო ქვემიმდევრობის სიგრძე.\n\nშეავსეთ ცხრილი, სადაც `dp[i][j]` პასუხია `a`-ს პირველი `i` და `b`-ს პირველი `j` ასოსთვის.',
    },
    fn: "lcs_length",
    signature: "lcs_length(a: str, b: str) -> int",
    starter:
      "def lcs_length(a, b):\n    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]\n    return 0\n",
    examples: [0, 1, 3],
    tests: [
      {
        args: "'abcde', 'ace'",
        expected: "3",
      },
      {
        args: "'abc', 'def'",
        expected: "0",
      },
      {
        args: "'', 'abc'",
        expected: "0",
      },
      {
        args: "'ABCBDAB', 'BDCABA'",
        expected: "4",
      },
      {
        args: "'kitten', 'sitting'",
        expected: "4",
      },
      {
        args: "'GATTACA', 'TAGACCA'",
        expected: "4",
      },
    ],
    hints: [
      {
        en: "Row 0 and column 0 stay 0: an empty string shares nothing.",
        ru: "Строка 0 и столбец 0 остаются нулями: с пустой строкой общего нет.",
        ka: "0-ვანი სტრიქონი და სვეტი 0 რჩება: ცარიელ სტრიქონთან საერთო არაფერია.",
      },
      {
        en: "If `a[i-1] == b[j-1]`, take the diagonal + 1; otherwise the larger of the cell above and the cell to the left.",
        ru: "Если `a[i-1] == b[j-1]`, возьмите диагональ + 1; иначе большее из клетки сверху и клетки слева.",
        ka: "თუ `a[i-1] == b[j-1]`, აიღეთ დიაგონალი + 1; წინააღმდეგ შემთხვევაში ზედა და მარცხენა უჯრებიდან უდიდესი.",
      },
    ],
    solution: {
      code: "def lcs_length(a, b):\n    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]\n    for i in range(1, len(a) + 1):\n        for j in range(1, len(b) + 1):\n            if a[i - 1] == b[j - 1]:\n                dp[i][j] = dp[i - 1][j - 1] + 1\n            else:\n                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])\n    return dp[len(a)][len(b)]\n",
      explain: {
        en: "If the last letters match, they can end the common subsequence; if not, one of them is useless and can be dropped. Each cell uses three cells already filled, so the table takes m · n steps.",
        ru: "Если последние буквы совпадают, ими можно закончить общую подпоследовательность; если нет, одна из них бесполезна и её можно отбросить. Каждая клетка использует три уже заполненные, и вся таблица — m · n шагов.",
        ka: "თუ ბოლო ასოები ემთხვევა, მათით საერთო ქვემიმდევრობა შეიძლება დასრულდეს; თუ არა, ერთი მათგანი უსარგებლოა და შეიძლება გადაიყაროს. ყოველი უჯრა სამ უკვე შევსებულს იყენებს და მთელი ცხრილი m · n ნაბიჯია.",
      },
      bigO: "O(m · n)",
    },
    classic: "lcs",
  },
  {
    id: "prefix-count",
    topic: "strings",
    difficulty: 2,
    title: {
      en: "How many words start with…",
      ru: "Сколько слов начинается с…",
      ka: "რამდენი სიტყვა იწყება…",
    },
    statement: {
      en: "For each string in `prefixes`, count how many words in `words` start with it. Return the counts as a list.\n\nBuild a trie: a tree of letters where each node remembers how many words pass through it. Then each question is one walk down the tree.",
      ru: "Для каждой строки из `prefixes` посчитайте, сколько слов из `words` с неё начинается. Верните счётчики списком.\n\nПостройте префиксное дерево (trie): дерево букв, где каждый узел помнит, сколько слов через него проходит. Тогда каждый вопрос — один спуск по дереву.",
      ka: "`prefixes`-ის ყოველი სტრიქონისთვის დაითვალეთ, `words`-დან რამდენი სიტყვა იწყება მისით. მთვლელები სიად დააბრუნეთ.\n\nააგეთ პრეფიქსული ხე (trie): ასოების ხე, სადაც ყოველ კვანძს ახსოვს, რამდენი სიტყვა გადის მასში. მაშინ ყოველი კითხვა ხეზე ერთი ჩასვლაა.",
    },
    fn: "prefix_count",
    signature: "prefix_count(words: list[str], prefixes: list[str]) -> list[int]",
    starter: "def prefix_count(words, prefixes):\n    root = {}\n    return [0 for _ in prefixes]\n",
    examples: [0, 3],
    tests: [
      {
        args: "['apple', 'app', 'apt', 'bat'], ['ap', 'app', 'b', 'c']",
        expected: "[3, 2, 1, 0]",
      },
      {
        args: "[], ['a']",
        expected: "[0]",
      },
      {
        args: "['tea', 'ten', 'to'], ['']",
        expected: "[3]",
      },
      {
        args: "['car', 'card', 'care', 'cat'], ['car', 'card', 'cars', 'ca']",
        expected: "[3, 1, 0, 4]",
      },
      {
        args: "['a', 'a', 'ab'], ['a', 'ab', 'abc']",
        expected: "[3, 1, 0]",
      },
    ],
    hints: [
      {
        en: 'A node can be a dict from letter to child node, with a key `"#"` holding how many words pass through.',
        ru: 'Узел может быть словарём «буква → дочерний узел» с ключом `"#"`, где хранится число слов, проходящих через узел.',
        ka: 'კვანძი შეიძლება იყოს ლექსიკონი „ასო → შვილი კვანძი“ გასაღებით `"#"`, სადაც ინახება გამავალი სიტყვების რაოდენობა.',
      },
      {
        en: 'Insert: walk the word letter by letter with `node.setdefault(ch, {"#": 0})` and add 1 at each node. Query: walk the prefix; if a letter is missing, the answer is 0.',
        ru: 'Вставка: идите по слову буква за буквой через `node.setdefault(ch, {"#": 0})` и прибавляйте 1 в каждом узле. Запрос: идите по префиксу; если буквы нет, ответ 0.',
        ka: 'ჩასმა: სიტყვა ასო-ასო გაიარეთ `node.setdefault(ch, {"#": 0})`-ით და ყოველ კვანძში 1 დაუმატეთ. მოთხოვნა: პრეფიქსი გაიარეთ; თუ ასო არ არის, პასუხია 0.',
      },
    ],
    solution: {
      code: 'def prefix_count(words, prefixes):\n    root = {"#": 0}\n    for word in words:\n        node = root\n        node["#"] += 1\n        for ch in word:\n            node = node.setdefault(ch, {"#": 0})\n            node["#"] += 1\n    out = []\n    for p in prefixes:\n        node = root\n        for ch in p:\n            node = node.get(ch)\n            if node is None:\n                break\n        out.append(node["#"] if node else 0)\n    return out\n',
      explain: {
        en: "Words with a common beginning share the same path, so the count at a node is exactly the number of words with that prefix. Each question costs its own length, no matter how many words there are.",
        ru: "Слова с общим началом идут по одному пути, поэтому счётчик в узле — ровно число слов с этим префиксом. Каждый вопрос стоит своей длины, сколько бы ни было слов.",
        ka: "საერთო დასაწყისის მქონე სიტყვები ერთ გზას მიჰყვება, ამიტომ კვანძის მთვლელი ზუსტად ამ პრეფიქსიანი სიტყვების რაოდენობაა. ყოველი კითხვა თავისი სიგრძე ღირს, რამდენი სიტყვაც არ უნდა იყოს.",
      },
      bigO: "O(total letters)",
    },
    classic: "trie",
  },
  {
    id: "friend-groups",
    topic: "graphs",
    difficulty: 2,
    title: {
      en: "Groups of friends (union–find)",
      ru: "Компании друзей (система непересекающихся множеств)",
      ka: "მეგობრების ჯგუფები (გაერთიანება–ძებნა)",
    },
    statement: {
      en: "People are numbered `0 … n-1`. Each pair `(a, b)` means `a` and `b` are friends, and friends of friends are in the same group. Return the number of groups.\n\nUse union–find: every person points to a parent, the root of a chain names the group, and a friendship joins two roots.",
      ru: "Люди пронумерованы `0 … n-1`. Каждая пара `(a, b)` значит, что `a` и `b` дружат, а друзья друзей в одной компании. Верните число компаний.\n\nИспользуйте систему непересекающихся множеств: каждый человек указывает на родителя, корень цепочки называет компанию, а дружба соединяет два корня.",
      ka: "ადამიანები დანომრილია `0 … n-1`. ყოველი წყვილი `(a, b)` ნიშნავს, რომ `a` და `b` მეგობრობენ, მეგობრების მეგობრები კი ერთ ჯგუფში არიან. დააბრუნეთ ჯგუფების რაოდენობა.\n\nგამოიყენეთ გაერთიანება–ძებნა: ყოველი ადამიანი მშობელზე მიუთითებს, ჯაჭვის ფესვი ჯგუფს ასახელებს, მეგობრობა კი ორ ფესვს აერთებს.",
    },
    fn: "friend_groups",
    signature: "friend_groups(n: int, pairs: list[tuple[int, int]]) -> int",
    starter: "def friend_groups(n, pairs):\n    parent = list(range(n))\n    return 0\n",
    examples: [0, 1],
    tests: [
      {
        args: "5, [(0, 1), (1, 2), (3, 4)]",
        expected: "2",
      },
      {
        args: "3, []",
        expected: "3",
      },
      {
        args: "1, []",
        expected: "1",
      },
      {
        args: "4, [(0, 1), (1, 0), (2, 3), (3, 2)]",
        expected: "2",
      },
      {
        args: "6, [(0, 1), (2, 3), (4, 5), (1, 2), (3, 4)]",
        expected: "1",
      },
      {
        args: "7, [(0, 6), (6, 0), (2, 2)]",
        expected: "6",
      },
    ],
    hints: [
      {
        en: "`find(x)` follows `parent` until it reaches a person who is their own parent: the root.",
        ru: "`find(x)` идёт по `parent`, пока не дойдёт до человека, который сам себе родитель: это корень.",
        ka: "`find(x)` `parent`-ს მიჰყვება, სანამ არ მივა ადამიანამდე, რომელიც თავისი თავის მშობელია: ეს ფესვია.",
      },
      {
        en: "Start with `n` groups. For each pair, if the roots differ, point one root at the other and subtract 1.",
        ru: "Начните с `n` компаний. Для каждой пары, если корни разные, направьте один корень на другой и вычтите 1.",
        ka: "დაიწყეთ `n` ჯგუფით. ყოველი წყვილისთვის, თუ ფესვები განსხვავდება, ერთი ფესვი მეორეზე მიმართეთ და 1 გამოაკელით.",
      },
    ],
    solution: {
      code: "def friend_groups(n, pairs):\n    parent = list(range(n))\n\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]\n            x = parent[x]\n        return x\n\n    groups = n\n    for a, b in pairs:\n        ra, rb = find(a), find(b)\n        if ra != rb:\n            parent[ra] = rb\n            groups -= 1\n    return groups\n",
      explain: {
        en: "Every successful union merges two groups into one, so the count drops by exactly 1. Shortening the path on each find (parent[x] = parent[parent[x]]) keeps chains so short that each operation is almost constant time.",
        ru: "Каждое успешное объединение сливает две компании в одну, и счётчик уменьшается ровно на 1. Сокращение пути при каждом find (parent[x] = parent[parent[x]]) держит цепочки настолько короткими, что каждая операция почти постоянна по времени.",
        ka: "ყოველი წარმატებული გაერთიანება ორ ჯგუფს ერთად აერთებს და მთვლელი ზუსტად 1-ით მცირდება. ყოველ find-ზე გზის შემოკლება (parent[x] = parent[parent[x]]) ჯაჭვებს იმდენად მოკლედ ინახავს, რომ ყოველი ოპერაცია თითქმის მუდმივ დროშია.",
      },
      bigO: "O((n + m) α(n))",
    },
    classic: "union-find",
  },
];

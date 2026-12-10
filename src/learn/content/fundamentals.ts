import type { Topic } from "../types";
import { bug, CODE, CX, fill, H, mcq, OL, order, P, predict, RUN, TIP, tr, UL, WARN, write } from "./dsl";

export const FUNDAMENTALS: Topic[] = [
  {
    id: "variables",
    area: "fundamentals",
    title: tr("Variables and data types", "Переменные и типы данных", "ცვლადები და მონაცემთა ტიპები"),
    summary: tr("Names that point at values, and the kinds of values Python knows.", "Имена, указывающие на значения, и виды значений, которые знает Python.", "სახელები, რომლებიც მნიშვნელობებზე მიუთითებენ, და მნიშვნელობების სახეები, რომლებიც Python-მა იცის."),
    prereqs: [],
    minutes: 12,
    body: [
      P(
        "A **variable** is a name attached to a value. `age = 17` does not put 17 into a box called age; it creates the value 17 and makes the name `age` refer to it. Assigning again moves the name to a new value.",
        "**Переменная** — это имя, привязанное к значению. `age = 17` не кладёт 17 в коробку с надписью age: создаётся значение 17, и имя `age` начинает на него ссылаться. Новое присваивание перевешивает имя на другое значение.",
        "**ცვლადი** არის სახელი, რომელიც მნიშვნელობაზეა მიბმული. `age = 17` 17-ს ყუთში არ დებს: იქმნება მნიშვნელობა 17 და სახელი `age` მასზე იწყებს მითითებას. ხელახალი მინიჭება სახელს სხვა მნიშვნელობაზე გადაიტანს.",
      ),
      P(
        "Every value has a **type** that decides what you can do with it. The basic ones are `int` (whole numbers of any size), `float` (decimal numbers, stored approximately), `str` (text), `bool` (`True`/`False`) and `None` (no value). `type(x)` tells you the type.",
        "У каждого значения есть **тип**, от которого зависит, что с ним можно делать. Базовые: `int` (целые числа любого размера), `float` (дробные, хранятся приближённо), `str` (текст), `bool` (`True`/`False`) и `None` (отсутствие значения). `type(x)` сообщает тип.",
        "ყოველ მნიშვნელობას აქვს **ტიპი**, რომელიც განსაზღვრავს, რისი გაკეთება შეიძლება მასთან. ძირითადი ტიპებია `int` (ნებისმიერი სიდიდის მთელი რიცხვები), `float` (ათწილადები, ინახება მიახლოებით), `str` (ტექსტი), `bool` (`True`/`False`) და `None` (მნიშვნელობის არარსებობა). `type(x)` ტიპს გვეუბნება.",
      ),
      RUN(`
age = 17
name = "Nino"
height = 1.68
is_student = True
age = age + 1
label = name + " is " + str(age)
print(label, type(height))
`, tr("Step through and watch each name get (and change) its value.", "Пройдите по шагам и посмотрите, как каждое имя получает (и меняет) значение.", "გაიარეთ ნაბიჯ-ნაბიჯ და ნახეთ, როგორ იღებს (და იცვლის) თითოეული სახელი მნიშვნელობას.")),
      H("Mutable and immutable", "Изменяемые и неизменяемые", "ცვალებადი და უცვლელი"),
      P(
        "Numbers, strings and tuples are **immutable**: operations create new values. Lists, dicts and sets are **mutable**: they can change in place, and every name that refers to the same list sees the change.",
        "Числа, строки и кортежи **неизменяемы**: операции создают новые значения. Списки, словари и множества **изменяемы**: они меняются на месте, и все имена, ссылающиеся на один и тот же список, видят изменение.",
        "რიცხვები, სტრიქონები და კორტეჟები **უცვლელია**: ოპერაციები ახალ მნიშვნელობებს ქმნის. სიები, ლექსიკონები და სიმრავლეები **ცვალებადია**: ისინი ადგილზე იცვლება და ყველა სახელი, რომელიც ერთსა და იმავე სიაზე მიუთითებს, ცვლილებას ხედავს.",
      ),
      CODE(`
a = [1, 2]
b = a          # b and a are the same list
b.append(3)
print(a)       # [1, 2, 3]
c = a.copy()   # a new list
c.append(4)
print(a)       # still [1, 2, 3]
`),
      WARN(
        "`0.1 + 0.2 == 0.3` is `False`: floats are binary approximations. Compare floats with a tolerance (`math.isclose`) and use `int` or `decimal.Decimal` for money.",
        "`0.1 + 0.2 == 0.3` даёт `False`: float — двоичные приближения. Сравнивайте их с допуском (`math.isclose`), а для денег используйте `int` или `decimal.Decimal`.",
        "`0.1 + 0.2 == 0.3` არის `False`: float ორობითი მიახლოებაა. შეადარეთ დაშვებით (`math.isclose`), ფულისთვის კი გამოიყენეთ `int` ან `decimal.Decimal`.",
      ),
    ],
    exercises: [
      predict(
        "variables-1",
        "beginner",
        tr("What does this print?", "Что напечатает этот код?", "რას დაბეჭდავს ეს კოდი?"),
        `
x = 5
y = x
x = x + 1
print(x, y)
`,
        [
          ["6 6", false, tr("`y = x` copied the reference to 5. Rebinding `x` later does not touch `y`.", "`y = x` скопировало ссылку на 5. Последующее присваивание `x` не трогает `y`.", "`y = x`-მა 5-ზე მითითება დააკოპირა. `x`-ის შემდგომი მინიჭება `y`-ს არ ეხება.")],
          ["6 5", true],
          ["5 5", false, tr("`x = x + 1` does change what `x` refers to.", "`x = x + 1` действительно меняет то, на что ссылается `x`.", "`x = x + 1` ნამდვილად ცვლის იმას, რაზეც `x` მიუთითებს.")],
          ["5 6"],
        ],
        [tr("Integers are immutable: `x + 1` makes a new number.", "Целые числа неизменяемы: `x + 1` создаёт новое число.", "მთელი რიცხვები უცვლელია: `x + 1` ახალ რიცხვს ქმნის.")],
        tr("`y` keeps pointing at 5; only `x` moves to the new value 6.", "`y` по-прежнему указывает на 5; только `x` переходит к новому значению 6.", "`y` ისევ 5-ზე მიუთითებს; მხოლოდ `x` გადადის ახალ მნიშვნელობაზე 6."),
      ),
      predict(
        "variables-2",
        "intermediate",
        tr("Lists are mutable. What does this print?", "Списки изменяемы. Что напечатает код?", "სიები ცვალებადია. რას დაბეჭდავს კოდი?"),
        `
a = [1, 2]
b = a
b.append(3)
c = a + [4]
print(len(a), len(b), len(c))
`,
        [["2 3 4", false, tr("`b` is not a copy: it is the same list as `a`.", "`b` — не копия, а тот же список, что и `a`.", "`b` ასლი არ არის: ის იგივე სიაა, რაც `a`.")], ["3 3 4", true], ["3 3 3"], ["2 3 3"]],
        [tr("How many list objects exist after `b = a`?", "Сколько объектов-списков существует после `b = a`?", "რამდენი სია არსებობს `b = a`-ს შემდეგ?"), tr("`a + [4]` builds a new list.", "`a + [4]` строит новый список.", "`a + [4]` ახალ სიას აგებს.")],
        tr("`a` and `b` share one list, which grows to 3 items. `+` creates a separate 4-item list.", "`a` и `b` делят один список, который вырастает до 3 элементов. `+` создаёт отдельный список из 4 элементов.", "`a` და `b` ერთ სიას იზიარებენ, რომელიც 3 ელემენტამდე იზრდება. `+` ცალკე 4-ელემენტიან სიას ქმნის."),
      ),
      mcq(
        "variables-3",
        "intermediate",
        tr("Which value is immutable?", "Какое значение неизменяемо?", "რომელი მნიშვნელობაა უცვლელი?"),
        [["`[1, 2]`"], ["`{'a': 1}`"], ["`(1, 2)`", true], ["`{1, 2}`"]],
        [tr("Lists, dicts and sets can be changed in place.", "Списки, словари и множества можно менять на месте.", "სიები, ლექსიკონები და სიმრავლეები ადგილზე იცვლება.")],
        tr("A tuple cannot be changed after it is created, which is why it can be a dict key.", "Кортеж нельзя изменить после создания, поэтому он может быть ключом словаря.", "კორტეჟი შექმნის შემდეგ არ იცვლება, ამიტომ შეიძლება ლექსიკონის გასაღები იყოს."),
      ),
    ],
  },
  {
    id: "operators",
    area: "fundamentals",
    title: tr("Operators and expressions", "Операторы и выражения", "ოპერატორები და გამოსახულებები"),
    summary: tr("Arithmetic, comparison and logic — and the order Python evaluates them in.", "Арифметика, сравнения и логика — и порядок, в котором Python их вычисляет.", "არითმეტიკა, შედარება და ლოგიკა — და თანმიმდევრობა, რომლითაც Python მათ ითვლის."),
    prereqs: ["variables"],
    minutes: 10,
    body: [
      P(
        "An **expression** is anything that produces a value: `3 * (x + 1)`. Arithmetic operators are `+ - * /`, plus `//` (floor division), `%` (remainder) and `**` (power). `/` always gives a float: `7 / 2` is `3.5`, while `7 // 2` is `3`.",
        "**Выражение** — всё, что даёт значение: `3 * (x + 1)`. Арифметические операторы: `+ - * /`, а также `//` (целочисленное деление), `%` (остаток) и `**` (степень). `/` всегда даёт float: `7 / 2` равно `3.5`, а `7 // 2` равно `3`.",
        "**გამოსახულება** არის ყველაფერი, რაც მნიშვნელობას იძლევა: `3 * (x + 1)`. არითმეტიკული ოპერატორებია `+ - * /`, ასევე `//` (მთელი გაყოფა), `%` (ნაშთი) და `**` (ხარისხი). `/` ყოველთვის float-ს იძლევა: `7 / 2` არის `3.5`, ხოლო `7 // 2` — `3`.",
      ),
      P(
        "Comparisons (`== != < <= > >=`) give `True` or `False`, and can be chained: `0 <= i < n`. Logic uses `and`, `or`, `not`. They **short-circuit**: in `a and b`, `b` is not evaluated if `a` is false — useful for guards like `i < len(xs) and xs[i] > 0`.",
        "Сравнения (`== != < <= > >=`) дают `True` или `False` и могут идти цепочкой: `0 <= i < n`. Логика — `and`, `or`, `not`. Они **ленивы**: в `a and b` выражение `b` не вычисляется, если `a` ложно. Это удобно для проверок вида `i < len(xs) and xs[i] > 0`.",
        "შედარებები (`== != < <= > >=`) იძლევა `True`-ს ან `False`-ს და შეიძლება ჯაჭვად დაიწეროს: `0 <= i < n`. ლოგიკა: `and`, `or`, `not`. ისინი **მოკლედ ჩართვით** მუშაობს: `a and b`-ში `b` არ გამოითვლება, თუ `a` მცდარია — მოსახერხებელია შემოწმებისთვის, როგორიცაა `i < len(xs) and xs[i] > 0`.",
      ),
      CODE(`
print(7 // 2, 7 % 2, -7 // 2)   # 3 1 -4  (floor rounds down)
print(2 + 3 * 4 ** 2)           # 50: ** first, then *, then +
print(0 < 5 <= 5)               # True
print(None or "default")        # default
`),
      TIP(
        "Precedence from high to low: `**`, unary `-`, `* / // %`, `+ -`, comparisons, `not`, `and`, `or`. When in doubt, add parentheses — they cost nothing and help the reader.",
        "Приоритет от высокого к низкому: `**`, унарный `-`, `* / // %`, `+ -`, сравнения, `not`, `and`, `or`. Если сомневаетесь — ставьте скобки: они ничего не стоят и помогают читателю.",
        "პრიორიტეტი მაღლიდან დაბლისკენ: `**`, უნარული `-`, `* / // %`, `+ -`, შედარებები, `not`, `and`, `or`. ეჭვის შემთხვევაში ფრჩხილები დასვით — არაფერი ღირს და მკითხველს ეხმარება.",
      ),
    ],
    exercises: [
      predict(
        "operators-1",
        "beginner",
        tr("What does this print?", "Что напечатает код?", "რას დაბეჭდავს კოდი?"),
        `print(17 // 5, 17 % 5)`,
        [["3 2", true], ["3.4 2"], ["3 3"], ["2 3"]],
        [tr("`//` drops the fractional part; `%` gives what is left over.", "`//` отбрасывает дробную часть; `%` даёт остаток.", "`//` წილად ნაწილს აგდებს; `%` ნაშთს იძლევა.")],
        tr("17 = 5·3 + 2, so the quotient is 3 and the remainder is 2.", "17 = 5·3 + 2, значит частное 3, остаток 2.", "17 = 5·3 + 2, ანუ განაყოფი 3-ია, ნაშთი — 2."),
      ),
      predict(
        "operators-2",
        "intermediate",
        tr("What does this print?", "Что напечатает код?", "რას დაბეჭდავს კოდი?"),
        `print(2 ** 3 ** 2, -3 ** 2)`,
        [["64 9", false, tr("`**` groups from the right, and it binds tighter than unary minus.", "`**` группируется справа и связывает сильнее, чем унарный минус.", "`**` მარჯვნიდან ჯგუფდება და უნარულ მინუსზე ძლიერად აკავშირებს.")], ["512 -9", true], ["512 9"], ["64 -9"]],
        [tr("`2 ** 3 ** 2` means `2 ** (3 ** 2)`.", "`2 ** 3 ** 2` означает `2 ** (3 ** 2)`.", "`2 ** 3 ** 2` ნიშნავს `2 ** (3 ** 2)`-ს."), tr("`-3 ** 2` means `-(3 ** 2)`.", "`-3 ** 2` означает `-(3 ** 2)`.", "`-3 ** 2` ნიშნავს `-(3 ** 2)`-ს.")],
        tr("Exponentiation is right-associative (2⁹ = 512) and is applied before the unary minus (−9).", "Возведение в степень правоассоциативно (2⁹ = 512) и выполняется до унарного минуса (−9).", "ხარისხში აყვანა მარჯვნივ-ასოციაციურია (2⁹ = 512) და უნარულ მინუსამდე სრულდება (−9)."),
      ),
      fill(
        "operators-3",
        "intermediate",
        tr("Complete the expression so it is `True` exactly when `n` is even.", "Допишите выражение, чтобы оно было `True` ровно для чётных `n`.", "დაასრულეთ გამოსახულება ისე, რომ `True` იყოს მხოლოდ ლუწი `n`-ისთვის."),
        `is_even = ____ == 0`,
        ["n % 2", "n%2", "(n % 2)"],
        [tr("Which operator gives the remainder?", "Какой оператор даёт остаток?", "რომელი ოპერატორი იძლევა ნაშთს?")],
        tr("An even number leaves remainder 0 when divided by 2: `n % 2 == 0`.", "Чётное число даёт остаток 0 при делении на 2: `n % 2 == 0`.", "ლუწი რიცხვი 2-ზე გაყოფისას ნაშთად 0-ს იძლევა: `n % 2 == 0`."),
      ),
    ],
  },
  {
    id: "conditions",
    area: "fundamentals",
    title: tr("Conditions", "Условия", "პირობები"),
    summary: tr("Choosing which code runs with if, elif and else.", "Выбор кода для выполнения с помощью if, elif и else.", "შესასრულებელი კოდის არჩევა if, elif და else-ით."),
    prereqs: ["operators"],
    minutes: 10,
    body: [
      P(
        "`if` runs a block only when its condition is true. `elif` checks further conditions **only if all earlier ones were false**, and `else` catches everything left. Exactly one branch of an if/elif/else chain runs.",
        "`if` выполняет блок, только если условие истинно. `elif` проверяет следующие условия, **только если все предыдущие были ложны**, а `else` ловит всё остальное. Из цепочки if/elif/else выполняется ровно одна ветка.",
        "`if` ბლოკს მხოლოდ მაშინ ასრულებს, როცა პირობა ჭეშმარიტია. `elif` შემდეგ პირობებს ამოწმებს **მხოლოდ მაშინ, თუ ყველა წინა მცდარი იყო**, `else` კი დანარჩენს იჭერს. if/elif/else ჯაჭვიდან ზუსტად ერთი შტო სრულდება.",
      ),
      RUN(`
score = 74
if score >= 90:
    grade = "A"
elif score >= 75:
    grade = "B"
elif score >= 60:
    grade = "C"
else:
    grade = "F"
print(grade)
`),
      P(
        "Any value can be a condition. **Falsy** values are `False`, `None`, `0`, `0.0`, `\"\"`, and empty containers; everything else is truthy. So `if items:` means \"if the list is not empty\".",
        "Условием может быть любое значение. **Ложными** считаются `False`, `None`, `0`, `0.0`, `\"\"` и пустые контейнеры; всё остальное истинно. Поэтому `if items:` означает «если список не пуст».",
        "პირობა შეიძლება ნებისმიერი მნიშვნელობა იყოს. **მცდარად** ითვლება `False`, `None`, `0`, `0.0`, `\"\"` და ცარიელი კონტეინერები; დანარჩენი ჭეშმარიტია. ამიტომ `if items:` ნიშნავს „თუ სია ცარიელი არ არის“.",
      ),
      TIP(
        "Order branches from most specific to most general. If `score >= 60` came first, a 95 would get a C.",
        "Располагайте ветки от самой узкой к самой общей. Если бы `score >= 60` шло первым, 95 баллов получили бы C.",
        "შტოები დაალაგეთ ყველაზე კონკრეტულიდან ყველაზე ზოგადისკენ. `score >= 60` პირველი რომ ყოფილიყო, 95 ქულა C-ს მიიღებდა.",
      ),
    ],
    exercises: [
      predict(
        "conditions-1",
        "beginner",
        tr("What does this print for `t = 25`?", "Что напечатает код при `t = 25`?", "რას დაბეჭდავს კოდი `t = 25`-ისთვის?"),
        `
t = 25
if t > 30:
    print("hot")
elif t > 20:
    print("warm")
elif t > 10:
    print("mild")
else:
    print("cold")
`,
        [["warm", true], ["warm mild", false, tr("Only the first true branch runs; the rest of the chain is skipped.", "Выполняется только первая истинная ветка; остальная цепочка пропускается.", "მხოლოდ პირველი ჭეშმარიტი შტო სრულდება; დანარჩენი გამოტოვებულია.")], ["mild"], ["hot"]],
        [tr("Check the conditions top to bottom and stop at the first true one.", "Проверяйте условия сверху вниз и остановитесь на первом истинном.", "პირობები ზემოდან ქვემოთ შეამოწმეთ და პირველ ჭეშმარიტზე გაჩერდით.")],
        tr("25 > 30 is false, 25 > 20 is true → \"warm\", and the chain ends.", "25 > 30 ложно, 25 > 20 истинно → \"warm\", и цепочка заканчивается.", "25 > 30 მცდარია, 25 > 20 ჭეშმარიტია → \"warm\", და ჯაჭვი მთავრდება."),
      ),
      bug(
        "conditions-2",
        "intermediate",
        tr("This should classify a year as leap or not (divisible by 4, except centuries not divisible by 400). Which line is wrong?", "Код должен определять високосный год (делится на 4, кроме веков, не делящихся на 400). Какая строка ошибочна?", "კოდმა უნდა დაადგინოს ნაკიანი წელი (იყოფა 4-ზე, გარდა საუკუნეებისა, რომლებიც 400-ზე არ იყოფა). რომელი სტრიქონია მცდარი?"),
        `
def is_leap(y):
    if y % 4 == 0:
        return True
    elif y % 100 == 0:
        return False
    elif y % 400 == 0:
        return True
    return False
`,
        2,
        [tr("Try `y = 1900`. Which branch catches it first?", "Попробуйте `y = 1900`. Какая ветка поймает его первой?", "სცადეთ `y = 1900`. რომელი შტო დაიჭერს მას პირველი?"), tr("The most specific rule must be checked first.", "Самое узкое правило нужно проверять первым.", "ყველაზე კონკრეტული წესი პირველი უნდა შემოწმდეს.")],
        tr("Line 2 catches every multiple of 4, including 1900, before the century rule can run. Check 400, then 100, then 4.", "Строка 2 ловит все кратные 4, включая 1900, до того как сработает правило веков. Проверяйте 400, потом 100, потом 4.", "მე-2 სტრიქონი 4-ის ყველა ჯერადს იჭერს, 1900-ის ჩათვლით, სანამ საუკუნის წესი იმუშავებს. შეამოწმეთ 400, მერე 100, მერე 4."),
      ),
      write(
        "conditions-3",
        "intermediate",
        tr("Write `sign(x)` returning `\"positive\"`, `\"negative\"` or `\"zero\"`.", "Напишите `sign(x)`, возвращающую `\"positive\"`, `\"negative\"` или `\"zero\"`.", "დაწერეთ `sign(x)`, რომელიც აბრუნებს `\"positive\"`, `\"negative\"` ან `\"zero\"`."),
        {
          fn: "sign",
          starter: `def sign(x):\n    pass`,
          tests: [["5", "'positive'"], ["-2.5", "'negative'"], ["0", "'zero'"], ["0.0", "'zero'"]],
          solution: `def sign(x):\n    if x > 0:\n        return "positive"\n    elif x < 0:\n        return "negative"\n    return "zero"`,
        },
        [tr("Three cases: greater than, less than, equal to zero.", "Три случая: больше нуля, меньше нуля, равно нулю.", "სამი შემთხვევა: ნულზე მეტი, ნულზე ნაკლები, ნულის ტოლი.")],
        tr("An if/elif/else chain with exactly one branch per case.", "Цепочка if/elif/else, по одной ветке на случай.", "if/elif/else ჯაჭვი, თითო შტო თითო შემთხვევაზე."),
      ),
    ],
  },
  {
    id: "loops",
    area: "fundamentals",
    title: tr("Loops", "Циклы", "ციკლები"),
    summary: tr("Repeating work with for and while, and controlling it with break and continue.", "Повторение работы с for и while и управление им через break и continue.", "სამუშაოს გამეორება for-ით და while-ით და მისი მართვა break-ითა და continue-ით."),
    prereqs: ["conditions"],
    minutes: 14,
    body: [
      P(
        "A `for` loop walks over the items of any iterable — a list, a string, a `range`, the keys of a dict. A `while` loop repeats as long as a condition stays true; something inside it must eventually make the condition false, or it never stops.",
        "Цикл `for` проходит по элементам любого итерируемого объекта — списка, строки, `range`, ключей словаря. Цикл `while` повторяется, пока условие истинно; что-то внутри должно в итоге сделать его ложным, иначе цикл не закончится.",
        "`for` ციკლი ნებისმიერი იტერირებადი ობიექტის ელემენტებს გადის — სიას, სტრიქონს, `range`-ს, ლექსიკონის გასაღებებს. `while` ციკლი მეორდება, სანამ პირობა ჭეშმარიტია; შიგნით რაღაცამ ბოლოს და ბოლოს უნდა გახადოს ის მცდარი, თორემ ციკლი არ შეწყდება.",
      ),
      RUN(`
nums = [4, 9, 2, 7]
total = 0
best = nums[0]
for x in nums:
    total += x
    if x > best:
        best = x
print(total, best)
`, tr("The loop variable takes each value in turn; watch `total` and `best` update.", "Переменная цикла по очереди принимает каждое значение; следите за `total` и `best`.", "ციკლის ცვლადი რიგრიგობით იღებს თითოეულ მნიშვნელობას; უყურეთ, როგორ იცვლება `total` და `best`.")),
      P(
        "`range(a, b, step)` yields `a, a+step, …` up to but **not including** `b`. `break` leaves the loop immediately; `continue` skips to the next iteration. `enumerate(xs)` gives index and item together; `zip(a, b)` walks two sequences in step.",
        "`range(a, b, step)` выдаёт `a, a+step, …` до `b`, **не включая** его. `break` сразу выходит из цикла; `continue` переходит к следующей итерации. `enumerate(xs)` даёт индекс и элемент вместе; `zip(a, b)` идёт по двум последовательностям параллельно.",
        "`range(a, b, step)` იძლევა `a, a+step, …` `b`-მდე, მის **გარეშე**. `break` ციკლიდან მაშინვე გამოდის; `continue` შემდეგ იტერაციაზე გადადის. `enumerate(xs)` ინდექსსა და ელემენტს ერთად იძლევა; `zip(a, b)` ორ მიმდევრობას პარალელურად გადის.",
      ),
      CODE(`
for i, ch in enumerate("abc"):
    print(i, ch)          # 0 a, 1 b, 2 c

n = 37
while n != 1:             # Collatz: always reaches 1 (as far as anyone knows)
    n = n // 2 if n % 2 == 0 else 3 * n + 1
`),
      WARN(
        "Do not add or remove items from a list while a `for` loop walks over it: the loop's internal index skips elements. Build a new list instead.",
        "Не добавляйте и не удаляйте элементы списка, пока `for` по нему идёт: внутренний индекс цикла начнёт пропускать элементы. Стройте новый список.",
        "ნუ დაამატებთ და ნუ წაშლით სიის ელემენტებს, სანამ `for` მას გადის: ციკლის შიდა ინდექსი ელემენტებს გამოტოვებს. ახალი სია ააგეთ.",
      ),
      CX([tr("A loop over n items with O(1) work each", "Цикл по n элементам с O(1) работы на шаг", "ციკლი n ელემენტზე, თითოზე O(1) სამუშაო"), "O(n)"], [tr("Two nested loops over n items", "Два вложенных цикла по n элементов", "ორი ჩადგმული ციკლი n ელემენტზე"), "O(n²)"]),
    ],
    exercises: [
      predict(
        "loops-1",
        "beginner",
        tr("What does this print?", "Что напечатает код?", "რას დაბეჭდავს კოდი?"),
        `print(list(range(2, 10, 3)))`,
        [["[2, 5, 8]", true], ["[2, 5, 8, 11]", false, tr("The stop value 10 is excluded, and 11 is past it anyway.", "Граница 10 не включается, а 11 и вовсе за ней.", "საზღვარი 10 არ შედის, 11 კი მის მიღმაა.")], ["[3, 6, 9]"], ["[2, 3, 4, 5, 6, 7, 8, 9]"]],
        [tr("Start at 2 and add 3 while staying below 10.", "Начните с 2 и прибавляйте 3, пока меньше 10.", "დაიწყეთ 2-ით და დაუმატეთ 3, სანამ 10-ზე ნაკლებია.")],
        tr("2, 5, 8 — the next value, 11, is not below 10.", "2, 5, 8 — следующее значение 11 уже не меньше 10.", "2, 5, 8 — შემდეგი მნიშვნელობა 11 უკვე 10-ზე ნაკლები არ არის."),
      ),
      bug(
        "loops-2",
        "intermediate",
        tr("This should count down from n to 1. Which line causes an infinite loop?", "Код должен считать от n до 1. Какая строка вызывает бесконечный цикл?", "კოდმა n-დან 1-მდე უნდა დაითვალოს. რომელი სტრიქონი იწვევს უსასრულო ციკლს?"),
        `
def countdown(n):
    out = []
    while n > 0:
        out.append(n)
        n + 1
    return out
`,
        5,
        [tr("What must change each iteration so `n > 0` eventually becomes false?", "Что должно меняться на каждой итерации, чтобы `n > 0` стало ложным?", "რა უნდა შეიცვალოს ყოველ იტერაციაზე, რომ `n > 0` მცდარი გახდეს?"), tr("Does line 5 assign anything?", "Присваивает ли что-нибудь строка 5?", "მე-5 სტრიქონი რამეს ანიჭებს?")],
        tr("`n + 1` computes a value and throws it away — `n` never changes. It should be `n -= 1`.", "`n + 1` вычисляет значение и выбрасывает его — `n` не меняется. Нужно `n -= 1`.", "`n + 1` მნიშვნელობას ითვლის და აგდებს — `n` არ იცვლება. საჭიროა `n -= 1`."),
      ),
      write(
        "loops-3",
        "intermediate",
        tr("Write `count_vowels(s)` that returns how many characters of `s` are vowels (a, e, i, o, u, either case).", "Напишите `count_vowels(s)`, возвращающую число гласных (a, e, i, o, u, любой регистр) в `s`.", "დაწერეთ `count_vowels(s)`, რომელიც აბრუნებს `s`-ში ხმოვნების (a, e, i, o, u, ნებისმიერი რეგისტრი) რაოდენობას."),
        {
          fn: "count_vowels",
          starter: `def count_vowels(s):\n    count = 0\n    # your loop here\n    return count`,
          tests: [["'hello'", "2"], ["'AEIOU'", "5"], ["'rhythm'", "0"], ["''", "0"], ["'Programming Is Fun'", "5"]],
          solution: `def count_vowels(s):\n    count = 0\n    for ch in s.lower():\n        if ch in "aeiou":\n            count += 1\n    return count`,
        },
        [tr("Loop over the characters; `ch in \"aeiou\"` tests membership.", "Пройдите по символам; `ch in \"aeiou\"` проверяет вхождение.", "გაიარეთ სიმბოლოები; `ch in \"aeiou\"` შემავლობას ამოწმებს."), tr("`.lower()` handles both cases.", "`.lower()` решает вопрос регистра.", "`.lower()` რეგისტრის საკითხს წყვეტს.")],
        tr("One pass over the string, O(n). `sum(ch in 'aeiou' for ch in s.lower())` is the one-line version.", "Один проход по строке, O(n). Однострочник: `sum(ch in 'aeiou' for ch in s.lower())`.", "სტრიქონის ერთი გავლა, O(n). ერთსტრიქონიანი ვარიანტი: `sum(ch in 'aeiou' for ch in s.lower())`."),
      ),
      write(
        "loops-4",
        "advanced",
        tr("Write `first_repeat(xs)` returning the first value that appears a second time while scanning left to right, or `None`. Aim for one pass.", "Напишите `first_repeat(xs)`, возвращающую первое значение, встретившееся второй раз при проходе слева направо, или `None`. Один проход.", "დაწერეთ `first_repeat(xs)`, რომელიც აბრუნებს პირველ მნიშვნელობას, რომელიც მარცხნიდან მარჯვნივ გავლისას მეორედ შეგხვდება, ან `None`-ს. ერთი გავლით."),
        {
          fn: "first_repeat",
          starter: `def first_repeat(xs):\n    pass`,
          tests: [["[3, 1, 4, 1, 5, 3]", "1"], ["[1, 2, 3]", "None"], ["[]", "None"], ["[7, 7]", "7"], ["[2, 5, 9, 5, 2]", "5"]],
          solution: `def first_repeat(xs):\n    seen = set()\n    for x in xs:\n        if x in seen:\n            return x\n        seen.add(x)\n    return None`,
        },
        [tr("Remember what you have already seen.", "Запоминайте, что уже видели.", "დაიმახსოვრეთ, რაც უკვე ნახეთ."), tr("A set answers `x in seen` in O(1) on average.", "Множество отвечает на `x in seen` в среднем за O(1).", "სიმრავლე `x in seen`-ზე საშუალოდ O(1)-ში პასუხობს.")],
        tr("With a set the scan is O(n) time and O(n) space; checking with nested loops would be O(n²).", "С множеством проход занимает O(n) времени и O(n) памяти; вложенные циклы дали бы O(n²).", "სიმრავლით გავლა O(n) დროს და O(n) მეხსიერებას იკავებს; ჩადგმული ციკლები O(n²)-ს მისცემდა."),
      ),
    ],
  },
  {
    id: "functions",
    area: "fundamentals",
    title: tr("Functions", "Функции", "ფუნქციები"),
    summary: tr("Naming a piece of work, passing it inputs and getting a result back.", "Как дать имя куску работы, передать ему данные и получить результат.", "სამუშაოს ნაწილისთვის სახელის დარქმევა, მონაცემების გადაცემა და შედეგის მიღება."),
    prereqs: ["loops"],
    minutes: 14,
    body: [
      P(
        "A **function** packages steps under a name. Parameters are the names in the definition; arguments are the values you pass when calling. `return` sends a value back and ends the call; a function without `return` returns `None`.",
        "**Функция** упаковывает шаги под одним именем. Параметры — имена в определении; аргументы — значения, передаваемые при вызове. `return` возвращает значение и завершает вызов; функция без `return` возвращает `None`.",
        "**ფუნქცია** ნაბიჯებს ერთი სახელის ქვეშ აერთიანებს. პარამეტრები განსაზღვრების სახელებია; არგუმენტები — გამოძახებისას გადაცემული მნიშვნელობები. `return` მნიშვნელობას აბრუნებს და გამოძახებას ასრულებს; ფუნქცია `return`-ის გარეშე `None`-ს აბრუნებს.",
      ),
      RUN(`
def area(w, h=1):
    return w * h

def describe(w, h):
    a = area(w, h)
    return f"{w}x{h} = {a}"

print(describe(3, 4))
print(area(5))
`, tr("Watch a new frame appear on the call stack for each call, and disappear on return.", "Смотрите, как для каждого вызова на стеке появляется новый кадр и исчезает при возврате.", "უყურეთ, როგორ ჩნდება თითოეულ გამოძახებაზე სტეკზე ახალი ჩარჩო და ქრება დაბრუნებისას.")),
      P(
        "Parameters can have **default values** (`h=1`) and arguments can be passed **by keyword** (`area(h=2, w=3)`). `*args` collects extra positional arguments into a tuple, `**kwargs` collects extra keyword arguments into a dict.",
        "Параметры могут иметь **значения по умолчанию** (`h=1`), а аргументы можно передавать **по имени** (`area(h=2, w=3)`). `*args` собирает лишние позиционные аргументы в кортеж, `**kwargs` — лишние именованные в словарь.",
        "პარამეტრებს შეიძლება ჰქონდეს **ნაგულისხმევი მნიშვნელობები** (`h=1`), არგუმენტები კი **სახელით** გადაიცემა (`area(h=2, w=3)`). `*args` ზედმეტ პოზიციურ არგუმენტებს კორტეჟში აგროვებს, `**kwargs` — ზედმეტ სახელობითს ლექსიკონში.",
      ),
      WARN(
        "Default values are created **once**, when `def` runs. `def add(x, items=[])` shares one list between all calls. Use `items=None` and create the list inside.",
        "Значения по умолчанию создаются **один раз**, когда выполняется `def`. `def add(x, items=[])` делит один список между всеми вызовами. Используйте `items=None` и создавайте список внутри.",
        "ნაგულისხმევი მნიშვნელობები **ერთხელ** იქმნება, როცა `def` სრულდება. `def add(x, items=[])` ერთ სიას ყველა გამოძახებას შორის იზიარებს. გამოიყენეთ `items=None` და სია შიგნით შექმენით.",
      ),
      TIP(
        "A good function does one thing, has a name that says what it returns or does, and does not secretly change its inputs.",
        "Хорошая функция делает одно дело, называется так, что ясно, что она возвращает или делает, и не меняет тайком свои аргументы.",
        "კარგი ფუნქცია ერთ საქმეს აკეთებს, სახელი მის შედეგს ან მოქმედებას აღწერს და არგუმენტებს ფარულად არ ცვლის.",
      ),
    ],
    exercises: [
      predict(
        "functions-1",
        "beginner",
        tr("What does this print?", "Что напечатает код?", "რას დაბეჭდავს კოდი?"),
        `
def greet(name):
    print("Hi " + name)

r = greet("Ana")
print(r)
`,
        [["Hi Ana\nNone", true], ["Hi Ana\nHi Ana", false, tr("`greet` prints, but it does not return the text.", "`greet` печатает, но не возвращает текст.", "`greet` ბეჭდავს, მაგრამ ტექსტს არ აბრუნებს.")], ["Hi Ana"], ["None"]],
        [tr("What does a function return if it has no `return` statement?", "Что возвращает функция без `return`?", "რას აბრუნებს ფუნქცია `return`-ის გარეშე?")],
        tr("Printing and returning are different: `greet` prints once and returns `None`, which is then printed.", "Печать и возврат — разные вещи: `greet` печатает один раз и возвращает `None`, который затем печатается.", "ბეჭდვა და დაბრუნება სხვადასხვაა: `greet` ერთხელ ბეჭდავს და აბრუნებს `None`-ს, რომელიც შემდეგ იბეჭდება."),
      ),
      predict(
        "functions-2",
        "advanced",
        tr("The mutable-default trap. What does this print?", "Ловушка изменяемого значения по умолчанию. Что напечатает код?", "ცვალებადი ნაგულისხმევი მნიშვნელობის ხაფანგი. რას დაბეჭდავს კოდი?"),
        `
def add(x, items=[]):
    items.append(x)
    return items

add(1)
print(add(2))
`,
        [["[2]", false, tr("The default list is created once and reused by every call.", "Список по умолчанию создаётся один раз и переиспользуется всеми вызовами.", "ნაგულისხმევი სია ერთხელ იქმნება და ყველა გამოძახება მას იყენებს.")], ["[1, 2]", true], ["[1]"], ["[[1], 2]"]],
        [tr("When is `[]` evaluated — at each call or when `def` runs?", "Когда вычисляется `[]` — при каждом вызове или когда выполняется `def`?", "როდის გამოითვლება `[]` — ყოველ გამოძახებაზე თუ `def`-ის შესრულებისას?")],
        tr("Both calls append to the same list object stored as the default. Use `items=None` and `if items is None: items = []`.", "Оба вызова добавляют в один и тот же список, сохранённый как значение по умолчанию. Используйте `items=None` и `if items is None: items = []`.", "ორივე გამოძახება ერთსა და იმავე სიას ამატებს, რომელიც ნაგულისხმევად ინახება. გამოიყენეთ `items=None` და `if items is None: items = []`."),
      ),
      write(
        "functions-3",
        "intermediate",
        tr("Write `clamp(x, lo, hi)` that returns `x` limited to the range [lo, hi].", "Напишите `clamp(x, lo, hi)`, ограничивающую `x` диапазоном [lo, hi].", "დაწერეთ `clamp(x, lo, hi)`, რომელიც `x`-ს [lo, hi] დიაპაზონით ზღუდავს."),
        {
          fn: "clamp",
          starter: `def clamp(x, lo, hi):\n    pass`,
          tests: [["5, 0, 10", "5"], ["-3, 0, 10", "0"], ["12, 0, 10", "10"], ["0, 0, 0", "0"]],
          solution: `def clamp(x, lo, hi):\n    return max(lo, min(x, hi))`,
        },
        [tr("Values below `lo` become `lo`; above `hi` become `hi`.", "Значения меньше `lo` становятся `lo`; больше `hi` — `hi`.", "`lo`-ზე ნაკლები ხდება `lo`; `hi`-ზე მეტი — `hi`."), tr("`min` and `max` can do it in one line.", "`min` и `max` справятся в одну строку.", "`min` და `max` ერთ სტრიქონში შეძლებენ.")],
        tr("`min(x, hi)` caps the top, then `max(lo, …)` lifts the bottom.", "`min(x, hi)` срезает сверху, затем `max(lo, …)` поднимает снизу.", "`min(x, hi)` ზემოდან ჭრის, შემდეგ `max(lo, …)` ქვემოდან სწევს."),
      ),
    ],
  },
  {
    id: "scope",
    area: "fundamentals",
    title: tr("Scope", "Область видимости", "ხილვადობის არე"),
    summary: tr("Where a name is visible: local, enclosing, global and built-in (LEGB).", "Где видно имя: локальная, объемлющая, глобальная и встроенная области (LEGB).", "სად ჩანს სახელი: ლოკალური, მომცველი, გლობალური და ჩაშენებული არეები (LEGB)."),
    prereqs: ["functions"],
    minutes: 10,
    body: [
      P(
        "When Python looks up a name it searches four scopes in order: **L**ocal (inside the current function), **E**nclosing (outer functions), **G**lobal (the module), **B**uilt-in (`len`, `print`…). The first match wins.",
        "Ища имя, Python проверяет четыре области по порядку: **L**ocal (внутри текущей функции), **E**nclosing (внешние функции), **G**lobal (модуль), **B**uilt-in (`len`, `print`…). Побеждает первое совпадение.",
        "სახელის ძებნისას Python ოთხ არეს რიგრიგობით ამოწმებს: **L**ocal (მიმდინარე ფუნქციის შიგნით), **E**nclosing (გარე ფუნქციები), **G**lobal (მოდული), **B**uilt-in (`len`, `print`…). პირველი დამთხვევა იმარჯვებს.",
      ),
      P(
        "Assigning to a name anywhere inside a function makes it **local to that whole function**. That is why reading a global and then assigning to it in the same function raises `UnboundLocalError`. `global x` or `nonlocal x` declare that you mean the outer variable.",
        "Присваивание имени где угодно внутри функции делает его **локальным для всей функции**. Поэтому чтение глобальной переменной и последующее присваивание ей в той же функции вызывает `UnboundLocalError`. `global x` или `nonlocal x` объявляют, что имеется в виду внешняя переменная.",
        "ფუნქციის შიგნით სახელისთვის ნებისმიერ ადგილას მინიჭება მას **მთელი ფუნქციისთვის ლოკალურს** ხდის. ამიტომ გლობალური ცვლადის წაკითხვა და შემდეგ იმავე ფუნქციაში მინიჭება `UnboundLocalError`-ს იწვევს. `global x` ან `nonlocal x` აცხადებს, რომ გარე ცვლადი იგულისხმება.",
      ),
      RUN(`
count = 0

def make_counter():
    n = 0
    def tick():
        nonlocal n
        n += 1
        return n
    return tick

t = make_counter()
t()
print(t(), count)
`, tr("`tick` keeps access to `n` after `make_counter` has returned: that is a closure.", "`tick` сохраняет доступ к `n` после возврата из `make_counter` — это замыкание.", "`tick` `n`-ზე წვდომას `make_counter`-ის დასრულების შემდეგაც ინარჩუნებს — ეს ჩაკეტვაა (closure).")),
      TIP(
        "Prefer passing values in and returning results out over changing globals. Functions that only depend on their arguments are easier to test and reason about.",
        "Лучше передавать значения в функцию и возвращать результат, чем менять глобальные переменные. Функции, зависящие только от аргументов, проще тестировать и понимать.",
        "გლობალური ცვლადების შეცვლის ნაცვლად ჯობს მნიშვნელობები გადასცეთ და შედეგი დააბრუნოთ. მხოლოდ არგუმენტებზე დამოკიდებული ფუნქციები უფრო ადვილად იტესტება და გასაგებია.",
      ),
    ],
    exercises: [
      predict(
        "scope-1",
        "intermediate",
        tr("What happens?", "Что произойдёт?", "რა მოხდება?"),
        `
x = 10
def f():
    print(x)
    x = 5
f()
`,
        [["It prints 10", false, tr("The assignment on the next line makes `x` local for the whole function.", "Присваивание в следующей строке делает `x` локальной для всей функции.", "შემდეგ სტრიქონში მინიჭება `x`-ს მთელი ფუნქციისთვის ლოკალურს ხდის.")], ["It prints 5"], [tr("UnboundLocalError", "UnboundLocalError", "UnboundLocalError"), true], [tr("It prints nothing", "Ничего не печатает", "არაფერს ბეჭდავს")]],
        [tr("Python decides which names are local when it compiles the function, not line by line.", "Python решает, какие имена локальны, при компиляции функции, а не построчно.", "Python ლოკალურ სახელებს ფუნქციის კომპილაციისას წყვეტს და არა სტრიქონ-სტრიქონ.")],
        tr("Because `x` is assigned in `f`, every `x` in `f` is local; it is read before it has a value.", "Поскольку `x` присваивается в `f`, каждое `x` в `f` локально; его читают до того, как оно получило значение.", "რადგან `x`-ს `f`-ში ენიჭება მნიშვნელობა, `f`-ში ყოველი `x` ლოკალურია; მას კითხულობენ, სანამ მნიშვნელობას მიიღებს."),
      ),
      fill(
        "scope-2",
        "advanced",
        tr("Make `inc` change the enclosing `total`.", "Сделайте так, чтобы `inc` меняла `total` из объемлющей функции.", "გახადეთ ისე, რომ `inc`-მა მომცველი ფუნქციის `total` შეცვალოს."),
        `
def tally(xs):
    total = 0
    def inc(v):
        ____ total
        total += v
    for x in xs:
        inc(x)
    return total
`,
        ["nonlocal"],
        [tr("`total` is not global: it lives in `tally`.", "`total` — не глобальная: она живёт в `tally`.", "`total` გლობალური არ არის: ის `tally`-ში ცხოვრობს.")],
        tr("`nonlocal total` binds to the nearest enclosing function's variable; `global` would look in the module and fail.", "`nonlocal total` связывает с переменной ближайшей объемлющей функции; `global` искал бы в модуле и не нашёл бы.", "`nonlocal total` უახლოესი მომცველი ფუნქციის ცვლადს უკავშირდება; `global` მოდულში მოძებნიდა და ვერ იპოვიდა."),
      ),
    ],
  },
  {
    id: "recursion",
    area: "fundamentals",
    title: tr("Recursion", "Рекурсия", "რეკურსია"),
    summary: tr("Functions that solve a problem by calling themselves on a smaller version of it.", "Функции, решающие задачу вызовом самих себя на меньшей её версии.", "ფუნქციები, რომლებიც ამოცანას საკუთარი თავის გამოძახებით ხსნიან მის უფრო მცირე ვერსიაზე."),
    prereqs: ["functions"],
    minutes: 16,
    body: [
      P(
        "A recursive function has two parts: a **base case** that answers directly, and a **recursive case** that reduces the problem and calls itself. Each call waits on the call stack until the smaller call returns.",
        "У рекурсивной функции две части: **базовый случай**, который отвечает сразу, и **рекурсивный**, который уменьшает задачу и вызывает себя. Каждый вызов ждёт на стеке, пока не вернётся меньший вызов.",
        "რეკურსიულ ფუნქციას ორი ნაწილი აქვს: **საბაზო შემთხვევა**, რომელიც პირდაპირ პასუხობს, და **რეკურსიული**, რომელიც ამოცანას ამცირებს და თავის თავს იძახებს. ყოველი გამოძახება სტეკზე ელოდება, სანამ უფრო მცირე გამოძახება დაბრუნდება.",
      ),
      RUN(`
def fact(n):
    if n <= 1:
        return 1
    return n * fact(n - 1)

print(fact(4))
`, tr("The stack grows to depth 4, then unwinds, multiplying on the way back.", "Стек растёт до глубины 4, затем сворачивается, перемножая на обратном пути.", "სტეკი 4 სიღრმემდე იზრდება, შემდეგ იკეცება და უკან დაბრუნებისას ამრავლებს.")),
      P(
        "Every call costs stack space, so the depth matters: Python stops at about 1000 nested calls with `RecursionError`. Recursion shines on self-similar structures — trees, nested lists, divide and conquer (merge sort), and backtracking.",
        "Каждый вызов занимает место на стеке, поэтому важна глубина: Python останавливается примерно на 1000 вложенных вызовах с `RecursionError`. Рекурсия хороша для самоподобных структур — деревьев, вложенных списков, «разделяй и властвуй» (сортировка слиянием) и перебора с возвратом.",
        "ყოველი გამოძახება სტეკზე ადგილს იკავებს, ამიტომ სიღრმე მნიშვნელოვანია: Python დაახლოებით 1000 ჩადგმულ გამოძახებაზე ჩერდება `RecursionError`-ით. რეკურსია კარგია თვითმსგავსი სტრუქტურებისთვის — ხეები, ჩადგმული სიები, „დაყავი და იბატონე“ (შერწყმით დალაგება) და უკუსვლით ძებნა.",
      ),
      WARN(
        "Naive recursive Fibonacci recomputes the same values exponentially many times. Memoization (`functools.lru_cache`) or a loop fixes it — see Dynamic programming.",
        "Наивная рекурсивная функция Фибоначчи пересчитывает одни и те же значения экспоненциально много раз. Это исправляет мемоизация (`functools.lru_cache`) или цикл — см. «Динамическое программирование».",
        "ფიბონაჩის გულუბრყვილო რეკურსიული ფუნქცია ერთსა და იმავე მნიშვნელობებს ექსპონენციალურად ბევრჯერ ითვლის. ამას მემოიზაცია (`functools.lru_cache`) ან ციკლი ასწორებს — იხ. „დინამიკური პროგრამირება“.",
      ),
      CX([tr("fact(n): calls and stack depth", "fact(n): вызовы и глубина стека", "fact(n): გამოძახებები და სტეკის სიღრმე"), "O(n)", "O(n)"], [tr("Naive fib(n)", "Наивный fib(n)", "გულუბრყვილო fib(n)"), "O(φⁿ) ≈ O(1.618ⁿ)", "O(n)"]),
    ],
    exercises: [
      order(
        "recursion-1",
        "beginner",
        tr("Put the parts of designing a recursive function in a sensible order.", "Расположите этапы проектирования рекурсивной функции в разумном порядке.", "დაალაგეთ რეკურსიული ფუნქციის დაპროექტების ეტაპები გონივრული თანმიმდევრობით."),
        [
          tr("Find the smallest input you can answer directly (the base case)", "Найти самый маленький вход, на который можно ответить сразу (базовый случай)", "იპოვეთ უმცირესი შესავალი, რომელზეც პირდაპირ პასუხობთ (საბაზო შემთხვევა)"),
          tr("Describe how a bigger input relates to a smaller one", "Описать, как больший вход связан с меньшим", "აღწერეთ, როგორ უკავშირდება დიდი შესავალი პატარას"),
          tr("Call the function on the smaller input and combine the result", "Вызвать функцию на меньшем входе и объединить результат", "გამოიძახეთ ფუნქცია პატარა შესავალზე და შედეგი გააერთიანეთ"),
          tr("Check that every call moves closer to the base case", "Проверить, что каждый вызов приближает к базовому случаю", "შეამოწმეთ, რომ ყოველი გამოძახება საბაზო შემთხვევას უახლოვდება"),
        ],
        [tr("You cannot write the reduction step before knowing where the recursion stops.", "Нельзя написать шаг сведения, не зная, где рекурсия останавливается.", "შემცირების ნაბიჯს ვერ დაწერთ, სანამ არ იცით, სად ჩერდება რეკურსია.")],
        tr("Base case first, then the relation, then the call, then a termination check.", "Сначала базовый случай, затем связь, затем вызов, затем проверка завершения.", "ჯერ საბაზო შემთხვევა, მერე კავშირი, მერე გამოძახება, მერე დასრულების შემოწმება."),
      ),
      bug(
        "recursion-2",
        "intermediate",
        tr("`total(xs)` should sum a list recursively. Which line makes it never stop on a non-empty list?", "`total(xs)` должна рекурсивно суммировать список. Какая строка не даёт ей остановиться?", "`total(xs)` სიას რეკურსიულად უნდა აჯამებდეს. რომელი სტრიქონი არ აძლევს გაჩერების საშუალებას?"),
        `
def total(xs):
    if not xs:
        return 0
    return xs[0] + total(xs)
`,
        4,
        [tr("Is the argument of the recursive call smaller than `xs`?", "Меньше ли аргумент рекурсивного вызова, чем `xs`?", "რეკურსიული გამოძახების არგუმენტი `xs`-ზე პატარაა?")],
        tr("It calls itself with the same list, so it never reaches the empty base case. Use `total(xs[1:])`.", "Функция вызывает себя с тем же списком и никогда не доходит до пустого. Нужно `total(xs[1:])`.", "ფუნქცია თავის თავს იმავე სიით იძახებს და ცარიელ საბაზო შემთხვევამდე ვერ მიდის. საჭიროა `total(xs[1:])`."),
      ),
      write(
        "recursion-3",
        "advanced",
        tr("Write `flatten(xs)` that turns arbitrarily nested lists into one flat list, in order.", "Напишите `flatten(xs)`, превращающую произвольно вложенные списки в один плоский, сохраняя порядок.", "დაწერეთ `flatten(xs)`, რომელიც ნებისმიერად ჩადგმულ სიებს ერთ ბრტყელ სიად აქცევს, თანმიმდევრობის შენარჩუნებით."),
        {
          fn: "flatten",
          starter: `def flatten(xs):\n    out = []\n    for x in xs:\n        pass\n    return out`,
          tests: [["[1, [2, [3, 4]], 5]", "[1, 2, 3, 4, 5]"], ["[]", "[]"], ["[[[]]]", "[]"], ["[[1, 2], [3, [4, [5]]]]", "[1, 2, 3, 4, 5]"]],
          solution: `def flatten(xs):\n    out = []\n    for x in xs:\n        if isinstance(x, list):\n            out.extend(flatten(x))\n        else:\n            out.append(x)\n    return out`,
        },
        [tr("If an item is itself a list, flatten it the same way.", "Если элемент сам список — расплющите его тем же способом.", "თუ ელემენტი თავად სიაა, იგივე გზით გააბრტყელეთ."), tr("`isinstance(x, list)` tells you which case you are in.", "`isinstance(x, list)` подскажет, какой это случай.", "`isinstance(x, list)` გეტყვით, რომელი შემთხვევაა.")],
        tr("The structure is recursive, so the code is too: a list's flat form is the flat forms of its items, joined.", "Структура рекурсивна, значит, и код тоже: плоская форма списка — это плоские формы его элементов, склеенные вместе.", "სტრუქტურა რეკურსიულია, ამიტომ კოდიც: სიის ბრტყელი ფორმა მისი ელემენტების ბრტყელი ფორმების გაერთიანებაა."),
      ),
    ],
  },
  {
    id: "errors",
    area: "fundamentals",
    title: tr("Error handling", "Обработка ошибок", "შეცდომების დამუშავება"),
    summary: tr("Exceptions, try/except/finally, and raising errors that help the caller.", "Исключения, try/except/finally и выбрасывание ошибок, полезных вызывающему коду.", "გამონაკლისები, try/except/finally და შეცდომების გენერირება, რომლებიც გამომძახებელს ეხმარება."),
    prereqs: ["functions"],
    minutes: 12,
    body: [
      P(
        "When something goes wrong Python **raises an exception**: an object like `ValueError` or `KeyError` that travels up the call stack until some code handles it. If nobody does, the program stops and prints a traceback.",
        "Когда что-то идёт не так, Python **выбрасывает исключение** — объект вроде `ValueError` или `KeyError`, который поднимается по стеку вызовов, пока его не обработают. Если никто не обработал, программа останавливается и печатает traceback.",
        "როცა რაღაც არასწორად მიდის, Python **აგდებს გამონაკლისს** — ობიექტს, როგორიცაა `ValueError` ან `KeyError`, რომელიც გამოძახებების სტეკზე ადის, სანამ ვინმე არ დაამუშავებს. თუ არავინ დაამუშავა, პროგრამა ჩერდება და traceback-ს ბეჭდავს.",
      ),
      CODE(`
def parse_age(text):
    try:
        age = int(text)
    except ValueError:
        raise ValueError(f"age must be a whole number, got {text!r}")
    if age < 0:
        raise ValueError("age cannot be negative")
    return age

try:
    parse_age("seventeen")
except ValueError as e:
    print("Bad input:", e)
finally:
    print("always runs")
`),
      UL(
        tr("Catch **specific** exceptions. A bare `except:` also swallows typos (`NameError`) and Ctrl+C.", "Ловите **конкретные** исключения. Голый `except:` проглатывает и опечатки (`NameError`), и Ctrl+C.", "დაიჭირეთ **კონკრეტული** გამონაკლისები. შიშველი `except:` ბეჭდვით შეცდომებსაც (`NameError`) და Ctrl+C-საც ყლაპავს."),
        tr("`else` runs if the `try` block raised nothing; `finally` always runs — use it (or `with`) to release resources.", "`else` выполняется, если в `try` ничего не выброшено; `finally` выполняется всегда — используйте его (или `with`) для освобождения ресурсов.", "`else` სრულდება, თუ `try`-მ არაფერი გამოაგდო; `finally` ყოველთვის სრულდება — გამოიყენეთ ის (ან `with`) რესურსების გასათავისუფლებლად."),
        tr("Raise early with a clear message; handle where you can actually do something about it.", "Выбрасывайте рано и с понятным сообщением; обрабатывайте там, где реально можно что-то сделать.", "გამოაგდეთ ადრე და გასაგები შეტყობინებით; დაამუშავეთ იქ, სადაც რეალურად შეგიძლიათ რამის გაკეთება."),
      ),
    ],
    exercises: [
      predict(
        "errors-1",
        "intermediate",
        tr("What does this print?", "Что напечатает код?", "რას დაბეჭდავს კოდი?"),
        `
def f():
    try:
        return "try"
    finally:
        print("finally")

print(f())
`,
        [["try", false, tr("`finally` runs even when the `try` block returns.", "`finally` выполняется, даже если `try` делает return.", "`finally` სრულდება მაშინაც, როცა `try` return-ს აკეთებს.")], ["finally\ntry", true], ["try\nfinally"], ["finally"]],
        [tr("The return value is computed, then `finally` runs, then the function actually returns.", "Возвращаемое значение вычисляется, затем выполняется `finally`, затем функция действительно возвращается.", "დასაბრუნებელი მნიშვნელობა გამოითვლება, შემდეგ `finally` სრულდება, შემდეგ ფუნქცია ბრუნდება.")],
        tr("`finally` prints before the caller receives \"try\" and prints it.", "`finally` печатает до того, как вызывающий код получит \"try\" и напечатает его.", "`finally` ბეჭდავს მანამ, სანამ გამომძახებელი \"try\"-ს მიიღებს და დაბეჭდავს."),
      ),
      write(
        "errors-2",
        "intermediate",
        tr("Write `safe_div(a, b)` that returns `a / b`, or `None` when `b` is zero. Use try/except, not an if.", "Напишите `safe_div(a, b)`, возвращающую `a / b` или `None`, если `b` равно нулю. Используйте try/except, а не if.", "დაწერეთ `safe_div(a, b)`, რომელიც აბრუნებს `a / b`-ს, ან `None`-ს, თუ `b` ნულია. გამოიყენეთ try/except და არა if."),
        {
          fn: "safe_div",
          starter: `def safe_div(a, b):\n    pass`,
          tests: [["6, 3", "2.0"], ["1, 0", "None"], ["0, 5", "0.0"]],
          solution: `def safe_div(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return None`,
          forbid: ["if"],
        },
        [tr("Which exception does `1 / 0` raise?", "Какое исключение выбрасывает `1 / 0`?", "რომელ გამონაკლისს აგდებს `1 / 0`?")],
        tr("Catch exactly `ZeroDivisionError`; other errors (like a string argument) still surface.", "Ловите именно `ZeroDivisionError`; другие ошибки (например, строковый аргумент) по-прежнему будут видны.", "დაიჭირეთ ზუსტად `ZeroDivisionError`; სხვა შეცდომები (მაგ. სტრიქონი არგუმენტად) კვლავ გამოჩნდება."),
      ),
      mcq(
        "errors-3",
        "advanced",
        tr("Why is `except Exception: pass` around a whole function usually a bad idea?", "Почему `except Exception: pass` вокруг всей функции обычно плохая идея?", "რატომ არის `except Exception: pass` მთელი ფუნქციის გარშემო, როგორც წესი, ცუდი იდეა?"),
        [
          [tr("It makes the code slower", "Он замедляет код", "კოდს ანელებს"), false, tr("A try block costs almost nothing when no exception occurs.", "try почти ничего не стоит, если исключения нет.", "try თითქმის არაფერი ღირს, როცა გამონაკლისი არ ხდება.")],
          [tr("It hides real bugs: failures vanish silently and the program continues in a broken state", "Он скрывает настоящие ошибки: сбои исчезают молча, и программа продолжает работать в сломанном состоянии", "ნამდვილ შეცდომებს მალავს: ჩავარდნები ჩუმად ქრება და პროგრამა გაფუჭებულ მდგომარეობაში აგრძელებს"), true],
          [tr("It is a syntax error", "Это синтаксическая ошибка", "ეს სინტაქსური შეცდომაა")],
          [tr("It also catches KeyboardInterrupt", "Он также ловит KeyboardInterrupt", "KeyboardInterrupt-საც იჭერს"), false, tr("KeyboardInterrupt is not a subclass of Exception, so this one does not.", "KeyboardInterrupt не наследует Exception, так что этот — не ловит.", "KeyboardInterrupt Exception-ის ქვეკლასი არ არის, ამიტომ ეს არ იჭერს.")],
        ],
        [tr("Think about what you learn when something fails.", "Подумайте, что вы узнаете, когда что-то ломается.", "იფიქრეთ, რას გაიგებთ, როცა რაღაც ფუჭდება.")],
        tr("Swallowing every error removes the information you need to fix problems. Catch what you expect and can handle.", "Проглатывая все ошибки, вы теряете информацию, нужную для исправления. Ловите то, что ожидаете и можете обработать.", "ყველა შეცდომის ჩაყლაპვით კარგავთ ინფორმაციას, რომელიც გამოსასწორებლად გჭირდებათ. დაიჭირეთ ის, რასაც ელით და რისი დამუშავებაც შეგიძლიათ."),
      ),
    ],
  },
  {
    id: "debugging",
    area: "fundamentals",
    title: tr("Debugging", "Отладка", "გამართვა"),
    summary: tr("Reading tracebacks, forming hypotheses and narrowing down where a bug lives.", "Чтение traceback, гипотезы и сужение места, где живёт ошибка.", "traceback-ის კითხვა, ჰიპოთეზები და შეცდომის ადგილის დავიწროება."),
    prereqs: ["errors"],
    minutes: 12,
    body: [
      P(
        "Debugging is the scientific method applied to code: observe the failure, form a hypothesis about the cause, test it with the smallest experiment, repeat. Guessing and changing code at random usually adds bugs.",
        "Отладка — это научный метод, применённый к коду: наблюдаете сбой, выдвигаете гипотезу о причине, проверяете её минимальным экспериментом, повторяете. Угадывание и случайные правки обычно добавляют ошибок.",
        "გამართვა კოდზე გამოყენებული სამეცნიერო მეთოდია: აკვირდებით ჩავარდნას, აყალიბებთ ჰიპოთეზას მიზეზზე, ამოწმებთ უმცირესი ექსპერიმენტით და იმეორებთ. გამოცნობა და შემთხვევითი ცვლილებები ჩვეულებრივ ახალ შეცდომებს ამატებს.",
      ),
      H("Read the traceback bottom-up", "Читайте traceback снизу вверх", "traceback წაიკითხეთ ქვემოდან ზემოთ"),
      CODE(`
Traceback (most recent call last):
  File "main.py", line 9, in <module>
    print(average([]))
  File "main.py", line 2, in average
    return sum(xs) / len(xs)
ZeroDivisionError: division by zero
`, "text"),
      P(
        "The last line names the error. The frame above it is where it happened (`average`, line 2); the frames above that show how you got there. Here the cause is not line 2 itself but the caller passing an empty list — decide which function should handle that case.",
        "Последняя строка называет ошибку. Кадр над ней — место, где она случилась (`average`, строка 2); кадры выше показывают, как вы туда попали. Здесь причина не в строке 2, а в вызывающем коде, передавшем пустой список, — решите, какая функция должна обрабатывать этот случай.",
        "ბოლო სტრიქონი შეცდომას ასახელებს. მის ზემოთ მყოფი ჩარჩო არის ადგილი, სადაც ის მოხდა (`average`, მე-2 სტრიქონი); უფრო ზემოთ მყოფები აჩვენებს, როგორ მიხვედით იქამდე. აქ მიზეზი თავად მე-2 სტრიქონი კი არა, გამომძახებელია, რომელმაც ცარიელი სია გადასცა — გადაწყვიტეთ, რომელმა ფუნქციამ უნდა დაამუშაოს ეს შემთხვევა.",
      ),
      OL(
        tr("Reproduce the bug reliably with the smallest input.", "Надёжно воспроизведите ошибку на минимальном входе.", "შეცდომა საიმედოდ გაიმეორეთ უმცირეს შესავალზე."),
        tr("Inspect state: `print` the values you assume, or step through in a debugger (`breakpoint()`).", "Посмотрите на состояние: напечатайте значения, в которых уверены, или пройдите отладчиком (`breakpoint()`).", "შეამოწმეთ მდგომარეობა: დაბეჭდეთ მნიშვნელობები, რომლებშიც დარწმუნებული ხართ, ან გაიარეთ დებაგერით (`breakpoint()`)."),
        tr("Bisect: find the halfway point where state is still correct, and halve again.", "Делите пополам: найдите середину, где состояние ещё правильное, и снова делите.", "გაყავით შუაზე: იპოვეთ შუა წერტილი, სადაც მდგომარეობა ჯერ კიდევ სწორია, და ისევ გაყავით."),
        tr("Fix the cause, then add a test that would have caught it.", "Исправьте причину и добавьте тест, который поймал бы её.", "გამოასწორეთ მიზეზი და დაამატეთ ტესტი, რომელიც მას დაიჭერდა."),
      ),
      TIP(
        "Use the Code explorer to step through any program line by line and watch variables change — the same idea as a debugger.",
        "Используйте «Разбор кода», чтобы пройти любую программу построчно и смотреть, как меняются переменные, — та же идея, что у отладчика.",
        "გამოიყენეთ „კოდის მიმომხილველი“ ნებისმიერი პროგრამის სტრიქონ-სტრიქონ გასავლელად და ცვლადების ცვლილების სანახავად — იგივე იდეაა, რაც დებაგერისა.",
      ),
    ],
    exercises: [
      order(
        "debugging-1",
        "beginner",
        tr("Order a disciplined debugging session.", "Расположите шаги дисциплинированной отладки.", "დაალაგეთ დისციპლინირებული გამართვის ნაბიჯები."),
        [
          tr("Reproduce the failure with a small input", "Воспроизвести сбой на маленьком входе", "ჩავარდნის გამეორება პატარა შესავალზე"),
          tr("Read the error and traceback", "Прочитать ошибку и traceback", "შეცდომისა და traceback-ის წაკითხვა"),
          tr("Form a hypothesis about the cause", "Выдвинуть гипотезу о причине", "ჰიპოთეზის ჩამოყალიბება მიზეზზე"),
          tr("Test the hypothesis by inspecting state", "Проверить гипотезу, посмотрев на состояние", "ჰიპოთეზის შემოწმება მდგომარეობის დათვალიერებით"),
          tr("Fix the cause and add a regression test", "Исправить причину и добавить регрессионный тест", "მიზეზის გამოსწორება და რეგრესიული ტესტის დამატება"),
        ],
        [tr("You cannot test a hypothesis you have not formed yet.", "Нельзя проверить гипотезу, которую вы ещё не выдвинули.", "ვერ შეამოწმებთ ჰიპოთეზას, რომელიც ჯერ არ ჩამოგიყალიბებიათ.")],
        tr("Reproduce → read → hypothesise → test → fix and protect.", "Воспроизвести → прочитать → гипотеза → проверка → исправить и защитить.", "გამეორება → წაკითხვა → ჰიპოთეზა → შემოწმება → გამოსწორება და დაცვა."),
      ),
      bug(
        "debugging-2",
        "intermediate",
        tr("`average` returns 2 for `[1, 2, 3, 4]` instead of 2.5. Which line is the bug?", "`average` возвращает 2 для `[1, 2, 3, 4]` вместо 2.5. Где ошибка?", "`average` `[1, 2, 3, 4]`-ისთვის 2.5-ის ნაცვლად 2-ს აბრუნებს. სად არის შეცდომა?"),
        `
def average(xs):
    total = 0
    for x in xs:
        total += x
    return total // len(xs)
`,
        5,
        [tr("10 / 4 is 2.5. What operator gives 2?", "10 / 4 равно 2.5. Какой оператор даёт 2?", "10 / 4 არის 2.5. რომელი ოპერატორი იძლევა 2-ს?")],
        tr("`//` is floor division and drops the .5. Use `/`.", "`//` — целочисленное деление, оно отбрасывает .5. Нужно `/`.", "`//` მთელი გაყოფაა და .5-ს აგდებს. გამოიყენეთ `/`."),
      ),
    ],
  },
  {
    id: "io",
    area: "fundamentals",
    title: tr("Input and output", "Ввод и вывод", "შეტანა და გამოტანა"),
    summary: tr("print, input, formatted strings and reading and writing files safely.", "print, input, форматированные строки и безопасная работа с файлами.", "print, input, ფორმატირებული სტრიქონები და ფაილების უსაფრთხო კითხვა-ჩაწერა."),
    prereqs: ["variables"],
    minutes: 10,
    body: [
      P(
        "`print(*values, sep=' ', end='\\n')` writes text to standard output. `input(prompt)` reads one line from the user **as a string** — convert it with `int()` or `float()` before doing arithmetic.",
        "`print(*values, sep=' ', end='\\n')` выводит текст в стандартный вывод. `input(prompt)` читает одну строку от пользователя **как строку** — преобразуйте её через `int()` или `float()` перед вычислениями.",
        "`print(*values, sep=' ', end='\\n')` ტექსტს სტანდარტულ გამოტანაში წერს. `input(prompt)` მომხმარებლისგან ერთ სტრიქონს კითხულობს **სტრიქონის სახით** — გამოთვლებამდე გადააქციეთ `int()`-ით ან `float()`-ით.",
      ),
      P(
        "f-strings format values inline: `f\"{name}: {score:.1f}%\"`. Format specs after `:` control decimals (`.2f`), width (`>8`), thousands separators (`,`) and more.",
        "f-строки форматируют значения прямо в тексте: `f\"{name}: {score:.1f}%\"`. Спецификации после `:` управляют знаками после запятой (`.2f`), шириной (`>8`), разделителями тысяч (`,`) и т. д.",
        "f-სტრიქონები მნიშვნელობებს პირდაპირ ტექსტში აფორმატებს: `f\"{name}: {score:.1f}%\"`. `:`-ის შემდეგ სპეციფიკაციები მართავს ათწილადებს (`.2f`), სიგანეს (`>8`), ათასების გამყოფებს (`,`) და სხვ.",
      ),
      CODE(`
with open("scores.txt", "w", encoding="utf-8") as f:
    f.write("Ana,91\\nGio,78\\n")

with open("scores.txt", encoding="utf-8") as f:
    for line in f:
        name, score = line.strip().split(",")
        print(f"{name:<5}{int(score):>4}")
`),
      TIP(
        "Always open files with `with`: the file is closed even if an exception happens inside. Always pass `encoding=\"utf-8\"` so Georgian and Russian text round-trips on every OS.",
        "Всегда открывайте файлы через `with`: файл закроется, даже если внутри случится исключение. Всегда указывайте `encoding=\"utf-8\"`, чтобы грузинский и русский текст корректно читался на любой ОС.",
        "ფაილები ყოველთვის `with`-ით გახსენით: ფაილი დაიხურება, შიგნით გამონაკლისის შემთხვევაშიც. ყოველთვის მიუთითეთ `encoding=\"utf-8\"`, რომ ქართული და რუსული ტექსტი ნებისმიერ ოპერაციულ სისტემაზე სწორად წაიკითხოს.",
      ),
    ],
    exercises: [
      predict(
        "io-1",
        "beginner",
        tr("What does this print?", "Что напечатает код?", "რას დაბეჭდავს კოდი?"),
        `print("a", "b", "c", sep="-", end="!")`,
        [["a-b-c!", true], ["a b c!"], ["a-b-c-!"], ["abc-!"]],
        [tr("`sep` goes between values; `end` goes once, at the end.", "`sep` ставится между значениями; `end` — один раз в конце.", "`sep` მნიშვნელობებს შორის იდება; `end` — ერთხელ, ბოლოს.")],
        tr("Separators only between the three values, then `!` instead of a newline.", "Разделители только между тремя значениями, затем `!` вместо перевода строки.", "გამყოფები მხოლოდ სამ მნიშვნელობას შორის, შემდეგ `!` ახალი სტრიქონის ნაცვლად."),
      ),
      fill(
        "io-2",
        "intermediate",
        tr("Format `price = 1234.5` as `1,234.50`.", "Отформатируйте `price = 1234.5` как `1,234.50`.", "დააფორმატეთ `price = 1234.5`, როგორც `1,234.50`."),
        `print(f"{price:____}")`,
        [",.2f"],
        [tr("Thousands separator first, then precision and type.", "Сначала разделитель тысяч, затем точность и тип.", "ჯერ ათასების გამყოფი, მერე სიზუსტე და ტიპი.")],
        tr("`,` adds the separator, `.2f` gives two decimals.", "`,` добавляет разделитель, `.2f` — два знака после запятой.", "`,` გამყოფს ამატებს, `.2f` — ორ ათწილად ნიშანს."),
      ),
      bug(
        "io-3",
        "intermediate",
        tr("The user types 4. Which line causes a `TypeError`?", "Пользователь вводит 4. Какая строка вызывает `TypeError`?", "მომხმარებელი 4-ს წერს. რომელი სტრიქონი იწვევს `TypeError`-ს?"),
        `
n = input("How many? ")
total = n * 2 + 1
print(total)
`,
        2,
        [tr("What type does `input` return?", "Какой тип возвращает `input`?", "რა ტიპს აბრუნებს `input`?")],
        tr("`n` is the string \"4\"; `\"4\" * 2` is \"44\", and adding 1 to a string fails. Convert with `int(input(...))`.", "`n` — строка \"4\"; `\"4\" * 2` даёт \"44\", а прибавить 1 к строке нельзя. Преобразуйте через `int(input(...))`.", "`n` არის სტრიქონი \"4\"; `\"4\" * 2` იძლევა \"44\"-ს, სტრიქონზე 1-ის დამატება კი შეუძლებელია. გადააქციეთ `int(input(...))`-ით."),
      ),
    ],
  },
];

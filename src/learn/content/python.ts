import type { Topic } from "../types";
import { bug, CODE, fill, H, mcq, order, P, predict, TIP, tr, UL, WARN, write } from "./dsl";

/**
 * Python-specific lessons for the Python path: text, the built-in collections, modules and environments,
 * iteration, and type hints with dataclasses. They sit in the fundamentals area next to the general ideas.
 */
export const PYTHON_LESSONS: Topic[] = [
  {
    id: "strings",
    area: "fundamentals",
    title: tr("Strings and text", "Строки и текст", "სტრიქონები და ტექსტი"),
    summary: tr("Indexing and slicing, the string methods you use every day, why strings never change, and building text efficiently.", "Индексы и срезы, методы строк на каждый день, почему строки не меняются и как эффективно собирать текст.", "ინდექსები და ჭრილები, ყოველდღიური სტრიქონის მეთოდები, რატომ არ იცვლება სტრიქონები და როგორ ავაწყოთ ტექსტი ეფექტურად."),
    prereqs: ["variables"],
    minutes: 16,
    body: [
      P(
        "A string is a sequence of characters. Like a list, it has positions starting at 0, and negative positions count from the end: `s[-1]` is the last character. Unlike a list, a string is **immutable**: no operation changes it in place; every method returns a new string.",
        "Строка — это последовательность символов. Как у списка, у неё есть позиции, начиная с 0, а отрицательные позиции считаются с конца: `s[-1]` — последний символ. В отличие от списка, строка **неизменяема**: ни одна операция не меняет её на месте, каждый метод возвращает новую строку.",
        "სტრიქონი სიმბოლოების მიმდევრობაა. სიის მსგავსად, მას აქვს პოზიციები 0-დან, უარყოფითი პოზიციები კი ბოლოდან ითვლება: `s[-1]` ბოლო სიმბოლოა. სიისგან განსხვავებით, სტრიქონი **უცვლელია**: არცერთი ოპერაცია მას ადგილზე არ ცვლის, ყოველი მეთოდი ახალ სტრიქონს აბრუნებს.",
      ),
      H("Slicing", "Срезы", "ჭრილები"),
      P(
        "`s[start:stop:step]` takes characters from `start` up to, but not including, `stop`. Missing parts mean “from the beginning”, “to the end” and “every character”. A slice never raises an error for out-of-range positions; it just returns less.",
        "`s[start:stop:step]` берёт символы от `start` до `stop`, не включая `stop`. Пропущенные части означают «с начала», «до конца» и «каждый символ». Срез никогда не падает на позициях за границами — он просто возвращает меньше.",
        "`s[start:stop:step]` იღებს სიმბოლოებს `start`-იდან `stop`-მდე, `stop`-ის გარეშე. გამოტოვებული ნაწილები ნიშნავს „დასაწყისიდან“, „ბოლომდე“ და „ყოველი სიმბოლო“. ჭრილი საზღვრებს გარეთ პოზიციებზე შეცდომას არასოდეს იძლევა — უბრალოდ ნაკლებს აბრუნებს.",
      ),
      CODE(`
word = "algorithm"
word[0]      # 'a'
word[-1]     # 'm'
word[0:4]    # 'algo'
word[4:]     # 'rithm'
word[::-1]   # 'mhtirogla'  (reversed)
word[100:]   # ''           (no error)
`),
      H("Methods you will use constantly", "Методы, которые нужны постоянно", "მეთოდები, რომლებიც მუდმივად დაგჭირდებათ"),
      UL(
        tr("`strip()` removes spaces and newlines at both ends; essential for anything read from input or files.", "`strip()` убирает пробелы и переводы строк по краям — обязательно для всего, что прочитано из ввода или файлов.", "`strip()` ორივე ბოლოდან აშორებს ჰარებს და ახალ ხაზებს — აუცილებელია ყველაფრისთვის, რაც შესავლიდან ან ფაილიდან წაიკითხეთ."),
        tr("`lower()` / `upper()` for case-insensitive comparison: `answer.strip().lower() == \"yes\"`.", "`lower()` / `upper()` для сравнения без учёта регистра: `answer.strip().lower() == \"yes\"`.", "`lower()` / `upper()` რეგისტრის გარეშე შედარებისთვის: `answer.strip().lower() == \"yes\"`."),
        tr("`split()` breaks text into a list (on whitespace by default, or on a separator: `\"a,b\".split(\",\")`); `\", \".join(parts)` glues a list back together.", "`split()` разбивает текст в список (по пробелам или по разделителю: `\"a,b\".split(\",\")`); `\", \".join(parts)` склеивает список обратно.", "`split()` ტექსტს სიად ყოფს (ჰარებით ან გამყოფით: `\"a,b\".split(\",\")`); `\", \".join(parts)` სიას უკან აწებებს."),
        tr("`replace(old, new)`, `startswith(...)`, `endswith(...)`, `find(...)` (returns -1 when absent) and the `in` operator: `\"@\" in email`.", "`replace(old, new)`, `startswith(...)`, `endswith(...)`, `find(...)` (возвращает -1, если не найдено) и оператор `in`: `\"@\" in email`.", "`replace(old, new)`, `startswith(...)`, `endswith(...)`, `find(...)` (აბრუნებს -1-ს, თუ ვერ იპოვა) და ოპერატორი `in`: `\"@\" in email`."),
      ),
      H("Building text", "Сборка текста", "ტექსტის აწყობა"),
      P(
        "Because strings are immutable, `result += piece` inside a long loop creates a new string every time. For many pieces, collect them in a list and call `\"\".join(pieces)` once. For mixing values into text, use f-strings: `f\"{name} scored {score:.1f}\"`.",
        "Поскольку строки неизменяемы, `result += piece` в длинном цикле каждый раз создаёт новую строку. Если кусков много, собирайте их в список и вызывайте `\"\".join(pieces)` один раз. Чтобы вставлять значения в текст, используйте f-строки: `f\"{name} scored {score:.1f}\"`.",
        "რადგან სტრიქონები უცვლელია, გრძელ ციკლში `result += piece` ყოველ ჯერზე ახალ სტრიქონს ქმნის. თუ ნაწილები ბევრია, შეაგროვეთ ისინი სიაში და ერთხელ გამოიძახეთ `\"\".join(pieces)`. ტექსტში მნიშვნელობების ჩასასმელად გამოიყენეთ f-სტრიქონები: `f\"{name} scored {score:.1f}\"`.",
      ),
      WARN(
        "Common mistakes: `s[0] = \"A\"` (strings cannot be changed; build a new one: `\"A\" + s[1:]`), calling `s.upper()` and forgetting to keep the result, and comparing user input without `strip()` and `lower()`.",
        "Частые ошибки: `s[0] = \"A\"` (строку нельзя изменить; соберите новую: `\"A\" + s[1:]`), вызов `s.upper()` без сохранения результата и сравнение пользовательского ввода без `strip()` и `lower()`.",
        "ხშირი შეცდომები: `s[0] = \"A\"` (სტრიქონის შეცვლა შეუძლებელია; ააწყვეთ ახალი: `\"A\" + s[1:]`), `s.upper()`-ის გამოძახება შედეგის შენახვის გარეშე და მომხმარებლის შესავლის შედარება `strip()`-ისა და `lower()`-ის გარეშე.",
      ),
    ],
    exercises: [
      predict(
        "strings-1",
        "beginner",
        tr("What does this print?", "Что выведет этот код?", "რას დაბეჭდავს ეს კოდი?"),
        `s = "Tbilisi"\nprint(s[1:4], s[-2:])`,
        [["bil si", true], ["bili is", false, tr("The stop position is not included: `s[1:4]` is positions 1, 2 and 3.", "Позиция stop не включается: `s[1:4]` — это позиции 1, 2 и 3.", "stop პოზიცია არ შედის: `s[1:4]` არის პოზიციები 1, 2 და 3.")], ["Tbi si"], ["bil is", false, tr("`s[-2:]` starts two from the end and goes to the end: \"si\".", "`s[-2:]` начинается за две позиции до конца и идёт до конца: \"si\".", "`s[-2:]` ბოლოდან ორი პოზიციით იწყება და ბოლომდე მიდის: \"si\".")]],
        [tr("Number the letters from 0: T=0, b=1, i=2, l=3...", "Пронумеруйте буквы с 0: T=0, b=1, i=2, l=3...", "დანომრეთ ასოები 0-დან: T=0, b=1, i=2, l=3...")],
        tr("`s[1:4]` is \"bil\" (positions 1–3) and `s[-2:]` is the last two characters, \"si\".", "`s[1:4]` — \"bil\" (позиции 1–3), а `s[-2:]` — два последних символа, \"si\".", "`s[1:4]` არის \"bil\" (პოზიციები 1–3), `s[-2:]` კი ბოლო ორი სიმბოლო, \"si\"."),
      ),
      bug(
        "strings-2",
        "beginner",
        tr("This should capitalise the first letter of a name, but it crashes. Click the line that fails.", "Код должен сделать первую букву имени заглавной, но падает. Нажмите на строку с ошибкой.", "კოდმა სახელის პირველი ასო დიდი უნდა გახადოს, მაგრამ ვარდება. დააწკაპუნეთ შეცდომიან სტრიქონზე."),
        `def capitalise(name):\n    name = name.strip()\n    name[0] = name[0].upper()\n    return name`,
        3,
        [tr("Can you assign to one position of a string?", "Можно ли присвоить значение одной позиции строки?", "შეიძლება სტრიქონის ერთ პოზიციას მნიშვნელობა მიანიჭოთ?")],
        tr("Strings are immutable, so item assignment raises `TypeError`. Build a new string: `return name[:1].upper() + name[1:]`.", "Строки неизменяемы, поэтому присваивание по индексу вызывает `TypeError`. Соберите новую строку: `return name[:1].upper() + name[1:]`.", "სტრიქონები უცვლელია, ამიტომ ინდექსით მინიჭება `TypeError`-ს იწვევს. ააწყვეთ ახალი სტრიქონი: `return name[:1].upper() + name[1:]`."),
        { 2: tr("`strip()` returns a new string and the result is kept, so this line is fine.", "`strip()` возвращает новую строку, и результат сохранён, так что строка верна.", "`strip()` ახალ სტრიქონს აბრუნებს და შედეგი შენახულია, ამიტომ ეს სტრიქონი სწორია.") },
      ),
      write(
        "strings-3",
        "beginner",
        tr("Write `initials(full_name)` that returns the capital initials of each word, joined with dots, e.g. `\"nino  beridze\"` → `\"N.B.\"`. Extra spaces must not matter.", "Напишите `initials(full_name)`, возвращающую заглавные инициалы каждого слова через точки, например `\"nino  beridze\"` → `\"N.B.\"`. Лишние пробелы не должны мешать.", "დაწერეთ `initials(full_name)`, რომელიც აბრუნებს ყოველი სიტყვის დიდ ინიციალებს წერტილებით, მაგ. `\"nino  beridze\"` → `\"N.B.\"`. ზედმეტმა ჰარებმა ხელი არ უნდა შეუშალოს."),
        {
          fn: "initials",
          starter: `def initials(full_name):\n    pass`,
          tests: [["\"nino  beridze\"", "'N.B.'"], ["\"Ada Lovelace King\"", "'A.L.K.'"], ["\"  alan \"", "'A.'"], ["\"\"", "''"]],
          solution: `def initials(full_name):\n    return "".join(word[0].upper() + "." for word in full_name.split())`,
        },
        [tr("`split()` with no argument splits on any run of whitespace and drops empty pieces.", "`split()` без аргумента делит по любым пробелам и отбрасывает пустые куски.", "`split()` არგუმენტის გარეშე ნებისმიერი ჰარების მიხედვით ყოფს და ცარიელ ნაწილებს აგდებს."), tr("Take `word[0].upper()` for each word and add a dot.", "Для каждого слова возьмите `word[0].upper()` и добавьте точку.", "ყოველი სიტყვისთვის აიღეთ `word[0].upper()` და დაამატეთ წერტილი.")],
        tr("`split()` without arguments handles repeated and surrounding spaces, so no word is empty. Joining the pieces once with `\"\".join` avoids building many intermediate strings.", "`split()` без аргументов справляется с повторными пробелами и пробелами по краям, поэтому пустых слов нет. Однократная склейка через `\"\".join` избавляет от множества промежуточных строк.", "`split()` არგუმენტების გარეშე იმკლავდება განმეორებით და კიდეებზე მყოფ ჰარებს, ამიტომ ცარიელი სიტყვები არ არის. `\"\".join`-ით ერთჯერადი შეწებება ბევრ შუალედურ სტრიქონს გვარიდებს."),
      ),
      fill(
        "strings-4",
        "beginner",
        tr("Turn the list of words into one line separated by commas and spaces: `\"red, green, blue\"`.", "Превратите список слов в одну строку через запятую и пробел: `\"red, green, blue\"`.", "სიტყვების სია ერთ სტრიქონად აქციეთ მძიმითა და ჰარით: `\"red, green, blue\"`."),
        `colors = ["red", "green", "blue"]\nline = ", ".____(colors)`,
        ["join"],
        [tr("The method belongs to the separator, not to the list.", "Метод принадлежит разделителю, а не списку.", "მეთოდი გამყოფს ეკუთვნის და არა სიას.")],
        tr("`separator.join(items)` puts the separator between items. It only accepts strings, so numbers must be converted first: `\", \".join(str(n) for n in nums)`.", "`separator.join(items)` ставит разделитель между элементами. Он принимает только строки, поэтому числа сначала нужно преобразовать: `\", \".join(str(n) for n in nums)`.", "`separator.join(items)` გამყოფს ელემენტებს შორის სვამს. ის მხოლოდ სტრიქონებს იღებს, ამიტომ რიცხვები ჯერ უნდა გარდაიქმნას: `\", \".join(str(n) for n in nums)`."),
      ),
    ],
  },
  {
    id: "collections",
    area: "fundamentals",
    title: tr("Lists, tuples and dictionaries", "Списки, кортежи и словари", "სიები, კორტეჟები და ლექსიკონები"),
    summary: tr("Python's everyday containers: when to use which, how copying and sharing work, and comprehensions for building them.", "Повседневные контейнеры Python: что когда использовать, как работают копирование и общие ссылки, и генераторы коллекций.", "Python-ის ყოველდღიური კონტეინერები: რა როდის გამოვიყენოთ, როგორ მუშაობს კოპირება და საერთო მითითებები, და კოლექციების გენერატორები."),
    prereqs: ["loops", "functions"],
    recommended: ["strings"],
    minutes: 18,
    body: [
      P(
        "Three containers cover most programs. A **list** is an ordered, changeable sequence: marks of a student, lines of a file. A **tuple** is an ordered sequence that cannot change: a coordinate `(x, y)`, a row returned from a database. A **dict** maps keys to values: a student's id to their name. (Sets, for unique items, have their own lesson.)",
        "Три контейнера покрывают большинство программ. **Список** — упорядоченная изменяемая последовательность: оценки ученика, строки файла. **Кортеж** — упорядоченная последовательность, которая не меняется: координата `(x, y)`, строка из базы данных. **Словарь** сопоставляет ключи значениям: id ученика — его имя. (Множествам, для уникальных элементов, посвящён отдельный урок.)",
        "სამი კონტეინერი პროგრამების უმეტესობას ფარავს. **სია** დალაგებული, ცვალებადი მიმდევრობაა: მოსწავლის ნიშნები, ფაილის სტრიქონები. **კორტეჟი** დალაგებული მიმდევრობაა, რომელიც არ იცვლება: კოორდინატი `(x, y)`, მონაცემთა ბაზიდან დაბრუნებული სტრიქონი. **ლექსიკონი** გასაღებებს მნიშვნელობებთან აკავშირებს: მოსწავლის id — მის სახელთან. (სიმრავლეებს, უნიკალური ელემენტებისთვის, ცალკე გაკვეთილი აქვს.)",
      ),
      CODE(`
marks = [9, 7, 10]
marks.append(8)            # lists change in place
point = (41.7, 44.8)       # a tuple: fixed shape
lat, lon = point           # unpacking

ages = {"nino": 16, "luka": 17}
ages["mari"] = 15          # add or overwrite
ages.get("dato", 0)        # 0 instead of a KeyError
for name, age in ages.items():
    print(name, age)
`),
      H("Names point to objects", "Имена указывают на объекты", "სახელები ობიექტებზე მიუთითებს"),
      P(
        "Assignment never copies. `b = a` makes `b` another name for the **same** list, so `b.append(1)` changes `a` too. To copy, write `a.copy()` or `list(a)`. Those are **shallow** copies: a list of lists still shares the inner lists; `copy.deepcopy` copies all levels.",
        "Присваивание никогда не копирует. `b = a` делает `b` ещё одним именем **того же** списка, поэтому `b.append(1)` меняет и `a`. Чтобы скопировать, пишите `a.copy()` или `list(a)`. Это **поверхностные** копии: в списке списков внутренние списки останутся общими; `copy.deepcopy` копирует все уровни.",
        "მინიჭება არასოდეს აკოპირებს. `b = a` `b`-ს **იმავე** სიის კიდევ ერთ სახელად აქცევს, ამიტომ `b.append(1)` `a`-საც ცვლის. კოპირებისთვის დაწერეთ `a.copy()` ან `list(a)`. ეს **ზედაპირული** ასლებია: სიების სიაში შიდა სიები საერთო დარჩება; `copy.deepcopy` ყველა დონეს აკოპირებს.",
      ),
      WARN(
        "A mutable default argument is created once, when the function is defined, and shared by every call: `def add(item, bag=[])` keeps growing the same list. Use `bag=None` and create the list inside: `if bag is None: bag = []`.",
        "Изменяемое значение по умолчанию создаётся один раз — при определении функции — и общее для всех вызовов: `def add(item, bag=[])` раз за разом пополняет один и тот же список. Используйте `bag=None` и создавайте список внутри: `if bag is None: bag = []`.",
        "ცვალებადი ნაგულისხმევი მნიშვნელობა ერთხელ იქმნება — ფუნქციის განსაზღვრისას — და ყველა გამოძახებისთვის საერთოა: `def add(item, bag=[])` ერთსა და იმავე სიას სულ ავსებს. გამოიყენეთ `bag=None` და სია შიგნით შექმენით: `if bag is None: bag = []`.",
      ),
      H("Comprehensions", "Генераторы коллекций", "კოლექციების გენერატორები"),
      P(
        "A comprehension builds a list or dict from another sequence in one readable line: what to keep, how to transform it. Use it when the loop only builds a collection; use a normal loop when there is more logic or side effects.",
        "Генератор коллекции (comprehension) строит список или словарь из другой последовательности в одну понятную строку: что оставить и как преобразовать. Используйте его, когда цикл только собирает коллекцию; если логики больше или есть побочные действия — обычный цикл.",
        "კოლექციის გენერატორი (comprehension) სიას ან ლექსიკონს სხვა მიმდევრობიდან ერთ გასაგებ სტრიქონში აგებს: რა დავტოვოთ და როგორ გარდავქმნათ. გამოიყენეთ, როცა ციკლი მხოლოდ კოლექციას აგროვებს; თუ ლოგიკა მეტია ან გვერდითი მოქმედებებია — ჩვეულებრივი ციკლი.",
      ),
      CODE(`
scores = [72, 95, 40, 88]
passed = [s for s in scores if s >= 50]           # [72, 95, 88]
curved = [min(100, s + 5) for s in scores]        # [77, 100, 45, 93]
by_name = {name: len(name) for name in ["ana", "giorgi"]}  # {'ana': 3, 'giorgi': 6}
`),
      TIP(
        "Choose by the question you ask most: “what is at position i?” → list; “what belongs to key k?” → dict (lookup is O(1) on average); “is x present?” → set.",
        "Выбирайте по самому частому вопросу: «что на позиции i?» → список; «что относится к ключу k?» → словарь (поиск в среднем O(1)); «есть ли x?» → множество.",
        "აირჩიეთ ყველაზე ხშირი კითხვის მიხედვით: „რა არის i პოზიციაზე?“ → სია; „რა ეკუთვნის k გასაღებს?“ → ლექსიკონი (ძებნა საშუალოდ O(1)); „არის თუ არა x?“ → სიმრავლე.",
      ),
    ],
    exercises: [
      predict(
        "collections-1",
        "intermediate",
        tr("What does this print?", "Что выведет этот код?", "რას დაბეჭდავს ეს კოდი?"),
        `grid = [[0, 0], [0, 0]]\ncopy = grid.copy()\ncopy[0][0] = 5\nprint(grid[0][0])`,
        [["0", false, tr("`copy()` is shallow: the outer list is new, but both lists hold the same inner lists.", "`copy()` поверхностный: внешний список новый, но оба списка содержат одни и те же внутренние списки.", "`copy()` ზედაპირულია: გარე სია ახალია, მაგრამ ორივე სია ერთსა და იმავე შიდა სიებს შეიცავს.")], ["5", true], ["[[5, 0], [0, 0]]"]],
        [tr("Which objects were actually copied?", "Какие объекты на самом деле скопированы?", "რომელი ობიექტები დაკოპირდა რეალურად?")],
        tr("Only the outer list was copied. `copy[0]` and `grid[0]` are the same inner list, so the change shows through. `copy.deepcopy(grid)` would avoid it.", "Скопирован только внешний список. `copy[0]` и `grid[0]` — один и тот же внутренний список, поэтому изменение видно. `copy.deepcopy(grid)` этого бы не допустил.", "დაკოპირდა მხოლოდ გარე სია. `copy[0]` და `grid[0]` ერთი და იგივე შიდა სიაა, ამიტომ ცვლილება ჩანს. `copy.deepcopy(grid)` ამას აიცილებდა."),
      ),
      write(
        "collections-2",
        "intermediate",
        tr("Write `word_counts(text)` that returns a dict from each lowercase word to how many times it appears. Words are separated by whitespace.", "Напишите `word_counts(text)`, возвращающую словарь: каждое слово в нижнем регистре → сколько раз оно встречается. Слова разделены пробелами.", "დაწერეთ `word_counts(text)`, რომელიც აბრუნებს ლექსიკონს: ყოველი სიტყვა პატარა ასოებით → რამდენჯერ გვხვდება. სიტყვები ჰარებითაა გაყოფილი."),
        {
          fn: "word_counts",
          starter: `def word_counts(text):\n    counts = {}\n    return counts`,
          tests: [["\"the cat and The hat\"", "{'the': 2, 'cat': 1, 'and': 1, 'hat': 1}"], ["\"\"", "{}"], ["\"a a a\"", "{'a': 3}"]],
          solution: `def word_counts(text):\n    counts = {}\n    for word in text.lower().split():\n        counts[word] = counts.get(word, 0) + 1\n    return counts`,
        },
        [tr("Lower-case the text, then `split()` it.", "Переведите текст в нижний регистр, затем вызовите `split()`.", "ტექსტი პატარა ასოებად გადაიყვანეთ, შემდეგ გამოიძახეთ `split()`."), tr("`counts.get(word, 0) + 1` works whether or not the word was seen before.", "`counts.get(word, 0) + 1` работает независимо от того, встречалось ли слово раньше.", "`counts.get(word, 0) + 1` მუშაობს იმის მიუხედავად, შეგვხვდა თუ არა სიტყვა ადრე.")],
        tr("This counting pattern is everywhere. The standard library also offers `collections.Counter(text.lower().split())`, which does the same in one call.", "Этот шаблон подсчёта встречается повсюду. В стандартной библиотеке есть и `collections.Counter(text.lower().split())`, который делает то же одним вызовом.", "დათვლის ეს შაბლონი ყველგან გვხვდება. სტანდარტულ ბიბლიოთეკაში არის `collections.Counter(text.lower().split())`, რომელიც იგივეს ერთი გამოძახებით აკეთებს."),
      ),
      bug(
        "collections-3",
        "intermediate",
        tr("The second call returns `['math', 'art']` instead of `['art']`. Click the line responsible.", "Второй вызов возвращает `['math', 'art']` вместо `['art']`. Нажмите на виноватую строку.", "მეორე გამოძახება აბრუნებს `['math', 'art']`-ს `['art']`-ის ნაცვლად. დააწკაპუნეთ დამნაშავე სტრიქონზე."),
        `def add_subject(subject, subjects=[]):\n    subjects.append(subject)\n    return subjects\n\nadd_subject("math")\nprint(add_subject("art"))`,
        1,
        [tr("When is the default list created: at each call, or once?", "Когда создаётся список по умолчанию: при каждом вызове или один раз?", "როდის იქმნება ნაგულისხმევი სია: ყოველ გამოძახებაზე თუ ერთხელ?")],
        tr("The default `[]` is created once, when `def` runs, and reused by every call. Write `subjects=None` and `if subjects is None: subjects = []` inside.", "Значение `[]` по умолчанию создаётся один раз, при выполнении `def`, и переиспользуется всеми вызовами. Пишите `subjects=None` и внутри `if subjects is None: subjects = []`.", "ნაგულისხმევი `[]` ერთხელ იქმნება, `def`-ის შესრულებისას, და ყველა გამოძახება მას ხელახლა იყენებს. დაწერეთ `subjects=None` და შიგნით `if subjects is None: subjects = []`."),
        { 2: tr("Appending is what the function should do; the problem is which list it appends to.", "Добавлять — именно то, что функция должна делать; проблема в том, в какой список.", "დამატება სწორედ ისაა, რაც ფუნქციამ უნდა გააკეთოს; პრობლემა ისაა, რომელ სიაში.") },
      ),
      fill(
        "collections-4",
        "beginner",
        tr("Complete the comprehension so `even` holds only the even numbers from `nums`.", "Допишите генератор, чтобы в `even` остались только чётные числа из `nums`.", "დაასრულეთ გენერატორი, რომ `even`-ში მხოლოდ `nums`-ის ლუწი რიცხვები დარჩეს."),
        `nums = [3, 8, 5, 12, 7]\neven = [n for n in nums ____ n % 2 == 0]`,
        ["if"],
        [tr("The filter part of a comprehension goes at the end.", "Условие фильтра в генераторе пишется в конце.", "გენერატორში ფილტრის პირობა ბოლოს იწერება.")],
        tr("`[expression for item in seq if condition]`: the `if` keeps only items for which the condition is true, giving `[8, 12]`.", "`[выражение for элемент in последовательность if условие]`: `if` оставляет только элементы, для которых условие истинно, — получится `[8, 12]`.", "`[გამოსახულება for ელემენტი in მიმდევრობა if პირობა]`: `if` მხოლოდ იმ ელემენტებს ტოვებს, რომლებისთვისაც პირობა ჭეშმარიტია, — მიიღება `[8, 12]`."),
      ),
    ],
  },
  {
    id: "modules",
    area: "fundamentals",
    title: tr("Modules, packages and environments", "Модули, пакеты и окружения", "მოდულები, პაკეტები და გარემოები"),
    summary: tr("Splitting code into files, importing it, installing libraries with pip and keeping each project's libraries apart with virtual environments.", "Разделение кода на файлы, импорт, установка библиотек через pip и изоляция библиотек каждого проекта в виртуальных окружениях.", "კოდის ფაილებად დაყოფა, იმპორტი, ბიბლიოთეკების pip-ით დაყენება და ყოველი პროექტის ბიბლიოთეკების ვირტუალურ გარემოებში იზოლაცია."),
    prereqs: ["functions"],
    minutes: 14,
    body: [
      P(
        "Every `.py` file is a **module**. `import grades` runs `grades.py` once and gives you its names as `grades.average`; `from grades import average` brings one name in directly. A folder of modules is a **package**. Splitting a program this way keeps each file about one thing and makes parts reusable and testable.",
        "Каждый файл `.py` — это **модуль**. `import grades` один раз выполняет `grades.py` и даёт доступ к его именам как `grades.average`; `from grades import average` подключает одно имя напрямую. Папка с модулями — **пакет**. Такое разделение держит каждый файл об одном и делает части переиспользуемыми и тестируемыми.",
        "ყოველი `.py` ფაილი **მოდულია**. `import grades` `grades.py`-ს ერთხელ ასრულებს და მის სახელებზე წვდომას იძლევა, როგორც `grades.average`; `from grades import average` ერთ სახელს პირდაპირ შემოაქვს. მოდულების საქაღალდე **პაკეტია**. ასეთი დაყოფა ყოველ ფაილს ერთ თემაზე ინარჩუნებს და ნაწილებს ხელახლა გამოყენებადსა და ტესტირებადს ხდის.",
      ),
      CODE(`
# grades.py
def average(marks):
    return sum(marks) / len(marks)

if __name__ == "__main__":
    # runs only with "python grades.py", not on import
    print(average([9, 7, 10]))
`),
      P(
        "Python sets `__name__` to `\"__main__\"` in the file you run directly, and to the module's name when it is imported. The `if __name__ == \"__main__\":` guard keeps demo or start-up code from running when another file imports yours.",
        "Python присваивает `__name__` значение `\"__main__\"` в файле, который запущен напрямую, и имя модуля — при импорте. Проверка `if __name__ == \"__main__\":` не даёт демонстрационному или стартовому коду выполниться, когда ваш файл импортирует другой.",
        "Python `__name__`-ს ანიჭებს `\"__main__\"`-ს იმ ფაილში, რომელიც პირდაპირ გაუშვით, და მოდულის სახელს — იმპორტისას. შემოწმება `if __name__ == \"__main__\":` სადემონსტრაციო ან გამშვებ კოდს არ აძლევს შესრულების საშუალებას, როცა თქვენს ფაილს სხვა ფაილი აიმპორტებს.",
      ),
      H("Libraries and virtual environments", "Библиотеки и виртуальные окружения", "ბიბლიოთეკები და ვირტუალური გარემოები"),
      P(
        "`pip install requests` downloads a library from PyPI. Installed globally, every project shares one version, and upgrading for one project can break another. A **virtual environment** is a private folder of libraries for one project. Record what the project needs in `requirements.txt` (or `pyproject.toml`) so anyone can recreate it.",
        "`pip install requests` скачивает библиотеку из PyPI. При глобальной установке все проекты делят одну версию, и обновление ради одного проекта может сломать другой. **Виртуальное окружение** — личная папка библиотек одного проекта. Запишите, что нужно проекту, в `requirements.txt` (или `pyproject.toml`), чтобы любой мог воссоздать окружение.",
        "`pip install requests` ბიბლიოთეკას PyPI-დან ჩამოტვირთავს. გლობალური დაყენებისას ყველა პროექტი ერთ ვერსიას იზიარებს და ერთი პროექტისთვის განახლებამ შეიძლება მეორე გააფუჭოს. **ვირტუალური გარემო** ერთი პროექტის ბიბლიოთეკების პირადი საქაღალდეა. ჩაწერეთ, რა სჭირდება პროექტს, `requirements.txt`-ში (ან `pyproject.toml`-ში), რომ ნებისმიერმა შეძლოს მისი აღდგენა.",
      ),
      CODE(`
python -m venv .venv               # create it once per project
source .venv/bin/activate          # Windows: .venv\\Scripts\\activate
pip install fastapi pytest
pip freeze > requirements.txt      # record exact versions
pip install -r requirements.txt    # recreate on another machine
`, "bash"),
      WARN(
        "Common mistakes: naming your own file `random.py` or `json.py` (it hides the standard module of the same name), committing the `.venv` folder to Git (add it to `.gitignore`; commit `requirements.txt` instead), and installing into the wrong Python because the environment was not activated.",
        "Частые ошибки: назвать свой файл `random.py` или `json.py` (он заслоняет одноимённый стандартный модуль), закоммитить папку `.venv` в Git (добавьте её в `.gitignore`, а коммитьте `requirements.txt`) и установить пакет не в тот Python, потому что окружение не активировано.",
        "ხშირი შეცდომები: საკუთარი ფაილისთვის `random.py`-ის ან `json.py`-ის დარქმევა (ის ამავე სახელის სტანდარტულ მოდულს ფარავს), `.venv` საქაღალდის Git-ში დაკომიტება (დაამატეთ ის `.gitignore`-ში, დააკომიტეთ კი `requirements.txt`) და პაკეტის არასწორ Python-ში დაყენება, რადგან გარემო არ იყო გააქტიურებული.",
      ),
    ],
    exercises: [
      mcq(
        "modules-1",
        "beginner",
        tr("`report.py` does `import grades`. What is `__name__` inside `grades.py` during that import?", "`report.py` выполняет `import grades`. Чему равно `__name__` внутри `grades.py` при этом импорте?", "`report.py` ასრულებს `import grades`-ს. რისი ტოლია `__name__` `grades.py`-ის შიგნით ამ იმპორტისას?"),
        [["\"grades\"", true], ["\"__main__\"", false, tr("That value is only for the file you ran directly, here `report.py`.", "Это значение только у файла, запущенного напрямую, — здесь `report.py`.", "ეს მნიშვნელობა მხოლოდ პირდაპირ გაშვებულ ფაილს აქვს — აქ `report.py`-ს.")], ["\"report\""], ["None"]],
        [tr("Which file was started with `python ...`?", "Какой файл запущен через `python ...`?", "რომელი ფაილი გაეშვა `python ...`-ით?")],
        tr("An imported module's `__name__` is its module name, so the `if __name__ == \"__main__\":` block in `grades.py` is skipped.", "У импортированного модуля `__name__` равен его имени, поэтому блок `if __name__ == \"__main__\":` в `grades.py` пропускается.", "იმპორტირებული მოდულის `__name__` მისი სახელის ტოლია, ამიტომ `if __name__ == \"__main__\":` ბლოკი `grades.py`-ში გამოიტოვება."),
      ),
      order(
        "modules-2",
        "beginner",
        tr("Order the steps to set up a fresh copy of a Python project you just cloned.", "Расставьте по порядку шаги подготовки свежей копии Python-проекта, который вы только что клонировали.", "დაალაგეთ თქვენ მიერ ახლახან დაკლონილი Python-პროექტის ახალი ასლის მომზადების ნაბიჯები."),
        [tr("Create a virtual environment: `python -m venv .venv`", "Создать виртуальное окружение: `python -m venv .venv`", "ვირტუალური გარემოს შექმნა: `python -m venv .venv`"), tr("Activate it", "Активировать его", "მისი გააქტიურება"), tr("Install dependencies: `pip install -r requirements.txt`", "Установить зависимости: `pip install -r requirements.txt`", "დამოკიდებულებების დაყენება: `pip install -r requirements.txt`"), tr("Run the tests to check everything works", "Запустить тесты и убедиться, что всё работает", "ტესტების გაშვება და იმის შემოწმება, რომ ყველაფერი მუშაობს")],
        [tr("Libraries must go into the environment, so it has to exist and be active first.", "Библиотеки ставятся в окружение, поэтому оно должно существовать и быть активным заранее.", "ბიბლიოთეკები გარემოში დგება, ამიტომ ის წინასწარ უნდა არსებობდეს და აქტიური იყოს.")],
        tr("Create, activate, install, verify. Installing before activating puts the packages into the global Python instead.", "Создать, активировать, установить, проверить. Если установить до активации, пакеты попадут в глобальный Python.", "შექმნა, გააქტიურება, დაყენება, შემოწმება. თუ გააქტიურებამდე დააყენებთ, პაკეტები გლობალურ Python-ში მოხვდება."),
      ),
      mcq(
        "modules-3",
        "intermediate",
        tr("You create `random.py` in your project, then `import random` in another file fails with “module 'random' has no attribute 'randint'”. Why?", "Вы создали в проекте `random.py`, и `import random` в другом файле падает с «module 'random' has no attribute 'randint'». Почему?", "პროექტში შექმენით `random.py`, და სხვა ფაილში `import random` ვარდება შეტყობინებით „module 'random' has no attribute 'randint'“. რატომ?"),
        [[tr("Python found your file first and imported it instead of the standard module", "Python сначала нашёл ваш файл и импортировал его вместо стандартного модуля", "Python-მა ჯერ თქვენი ფაილი იპოვა და სტანდარტული მოდულის ნაცვლად ის დააიმპორტა"), true], [tr("The standard library was not installed", "Стандартная библиотека не установлена", "სტანდარტული ბიბლიოთეკა არ არის დაყენებული"), false, tr("The standard library always comes with Python.", "Стандартная библиотека всегда идёт вместе с Python.", "სტანდარტული ბიბლიოთეკა ყოველთვის Python-თან ერთად მოდის.")], [tr("`randint` was removed from Python", "`randint` удалили из Python", "`randint` Python-იდან ამოიღეს")], [tr("Imports only work inside a virtual environment", "Импорт работает только в виртуальном окружении", "იმპორტი მხოლოდ ვირტუალურ გარემოში მუშაობს")]],
        [tr("Where does Python look first when you import a name?", "Где Python ищет в первую очередь при импорте?", "სად ეძებს Python პირველ რიგში იმპორტისას?")],
        tr("The folder of the script you run comes first on the import path, so your `random.py` shadows the standard one. Rename the file (and delete any `__pycache__` next to it).", "Папка запущенного скрипта стоит первой в пути импорта, поэтому ваш `random.py` заслоняет стандартный. Переименуйте файл (и удалите рядом лежащий `__pycache__`).", "გაშვებული სკრიპტის საქაღალდე იმპორტის გზაზე პირველია, ამიტომ თქვენი `random.py` სტანდარტულს ფარავს. ფაილს სახელი გადაარქვით (და წაშალეთ გვერდით მდებარე `__pycache__`)."),
      ),
    ],
  },
  {
    id: "iterators",
    area: "fundamentals",
    title: tr("Iterators and generators", "Итераторы и генераторы", "იტერატორები და გენერატორები"),
    summary: tr("What a for loop really does, producing values lazily with yield, and the helpers enumerate, zip and generator expressions.", "Что на самом деле делает цикл for, ленивая выдача значений через yield и помощники enumerate, zip и выражения-генераторы.", "რას აკეთებს სინამდვილეში for ციკლი, მნიშვნელობების ზარმაცი გაცემა yield-ით და დამხმარეები enumerate, zip და გენერატორის გამოსახულებები."),
    prereqs: ["loops", "functions", "collections"],
    minutes: 14,
    body: [
      P(
        "A `for` loop works on anything **iterable**. It asks the object for an **iterator** (`iter(x)`) and calls `next()` on it until a `StopIteration` signal says there is nothing left. Lists, strings, dicts, files and ranges are all iterable, which is why one loop syntax covers them all.",
        "Цикл `for` работает со всем, что **итерируемо**. Он запрашивает у объекта **итератор** (`iter(x)`) и вызывает у него `next()`, пока сигнал `StopIteration` не скажет, что больше ничего нет. Списки, строки, словари, файлы и range итерируемы — поэтому один синтаксис цикла подходит им всем.",
        "`for` ციკლი მუშაობს ყველაფერზე, რაც **იტერირებადია**. ის ობიექტს **იტერატორს** სთხოვს (`iter(x)`) და მასზე `next()`-ს იძახებს, სანამ `StopIteration` სიგნალი არ იტყვის, რომ მეტი არაფერია. სიები, სტრიქონები, ლექსიკონები, ფაილები და range იტერირებადია — ამიტომ ციკლის ერთი სინტაქსი ყველას ერგება.",
      ),
      H("Generators", "Генераторы", "გენერატორები"),
      P(
        "A function containing `yield` is a **generator**: calling it does not run the body, it returns an iterator. Each `next()` runs until the next `yield`, hands out that value and pauses with all its variables intact. Values are produced only when asked for, so a generator can walk a 10 GB log file or an endless sequence using almost no memory.",
        "Функция с `yield` — это **генератор**: вызов не выполняет тело, а возвращает итератор. Каждый `next()` выполняет код до следующего `yield`, отдаёт значение и замирает, сохраняя все переменные. Значения вычисляются только по запросу, поэтому генератор может пройти лог в 10 ГБ или бесконечную последовательность почти без памяти.",
        "ფუნქცია `yield`-ით **გენერატორია**: გამოძახება სხეულს არ ასრულებს, არამედ იტერატორს აბრუნებს. ყოველი `next()` კოდს შემდეგ `yield`-მდე ასრულებს, მნიშვნელობას გასცემს და ჩერდება, ყველა ცვლადის შენარჩუნებით. მნიშვნელობები მხოლოდ მოთხოვნისას გამოითვლება, ამიტომ გენერატორს შეუძლია 10 გბ ლოგის ან უსასრულო მიმდევრობის გავლა თითქმის მეხსიერების გარეშე.",
      ),
      CODE(`
def errors(path):
    with open(path, encoding="utf-8") as f:
        for line in f:                  # the file is read line by line
            if "ERROR" in line:
                yield line.strip()

for e in errors("server.log"):          # nothing is read until the loop asks
    print(e)

total = sum(n * n for n in range(1_000_000))   # generator expression: no list built
`),
      H("Helpers that replace index juggling", "Помощники вместо возни с индексами", "დამხმარეები ინდექსებთან წვალების ნაცვლად"),
      UL(
        tr("`enumerate(items, start=1)` gives `(position, item)` pairs: no more `range(len(items))`.", "`enumerate(items, start=1)` выдаёт пары `(позиция, элемент)` — больше не нужен `range(len(items))`.", "`enumerate(items, start=1)` წყვილებს `(პოზიცია, ელემენტი)` იძლევა — `range(len(items))` აღარ გჭირდებათ."),
        tr("`zip(names, scores)` walks two sequences side by side and stops at the shorter one.", "`zip(names, scores)` идёт по двум последовательностям параллельно и останавливается на более короткой.", "`zip(names, scores)` ორ მიმდევრობას პარალელურად გადის და უფრო მოკლეზე ჩერდება."),
        tr("`sum`, `max`, `any`, `all` and `sorted` accept any iterable, including generator expressions.", "`sum`, `max`, `any`, `all` и `sorted` принимают любой итерируемый объект, включая выражения-генераторы.", "`sum`, `max`, `any`, `all` და `sorted` ნებისმიერ იტერირებად ობიექტს იღებს, გენერატორის გამოსახულებების ჩათვლით."),
      ),
      WARN(
        "An iterator can be consumed only once. After `list(gen)` or one full loop, the generator is empty and a second loop does nothing, silently. If you need the values twice, store them in a list, or call the generator function again.",
        "Итератор можно пройти только один раз. После `list(gen)` или одного полного цикла генератор пуст, и второй цикл молча ничего не делает. Если значения нужны дважды, сохраните их в список или вызовите функцию-генератор заново.",
        "იტერატორის გავლა მხოლოდ ერთხელ შეიძლება. `list(gen)`-ის ან ერთი სრული ციკლის შემდეგ გენერატორი ცარიელია და მეორე ციკლი ჩუმად არაფერს აკეთებს. თუ მნიშვნელობები ორჯერ გჭირდებათ, შეინახეთ სიაში ან გენერატორის ფუნქცია თავიდან გამოიძახეთ.",
      ),
    ],
    exercises: [
      predict(
        "iterators-1",
        "intermediate",
        tr("What does this print?", "Что выведет этот код?", "რას დაბეჭდავს ეს კოდი?"),
        `squares = (n * n for n in [1, 2, 3])\nprint(sum(squares), sum(squares))`,
        [["14 14", false, tr("The first `sum` consumed the generator; there is nothing left for the second.", "Первый `sum` исчерпал генератор — второму ничего не осталось.", "პირველმა `sum`-მა გენერატორი ამოწურა — მეორეს არაფერი დარჩა.")], ["14 0", true], ["6 6"], [tr("An error", "Ошибку", "შეცდომას"), false, tr("Iterating an exhausted generator is allowed; it just yields nothing.", "Проходить исчерпанный генератор можно — он просто ничего не выдаёт.", "ამოწურული გენერატორის გავლა დასაშვებია — ის უბრალოდ არაფერს გასცემს.")]],
        [tr("Parentheses make a generator expression, not a tuple or list.", "Круглые скобки создают выражение-генератор, а не кортеж и не список.", "მრგვალი ფრჩხილები გენერატორის გამოსახულებას ქმნის და არა კორტეჟს ან სიას.")],
        tr("1 + 4 + 9 = 14 the first time. The generator is then exhausted, and `sum` of nothing is 0. With square brackets (a list) both sums would be 14.", "В первый раз 1 + 4 + 9 = 14. Затем генератор исчерпан, и `sum` от пустоты равна 0. С квадратными скобками (список) обе суммы были бы 14.", "პირველად 1 + 4 + 9 = 14. შემდეგ გენერატორი ამოწურულია და ცარიელის `sum` არის 0. კვადრატული ფრჩხილებით (სია) ორივე ჯამი 14 იქნებოდა."),
      ),
      fill(
        "iterators-2",
        "intermediate",
        tr("Make `countdown` a generator that produces `n, n-1, ..., 1`.", "Сделайте `countdown` генератором, выдающим `n, n-1, ..., 1`.", "`countdown` გენერატორად აქციეთ, რომელიც გასცემს `n, n-1, ..., 1`-ს."),
        `def countdown(n):\n    while n > 0:\n        ____ n\n        n -= 1`,
        ["yield"],
        [tr("Which keyword hands out a value and pauses the function?", "Какое ключевое слово отдаёт значение и приостанавливает функцию?", "რომელი საკვანძო სიტყვა გასცემს მნიშვნელობას და ფუნქციას აჩერებს?")],
        tr("`yield n` gives `n` to the loop and pauses; the next request resumes on the line after it. `return n` would end the function after the first value.", "`yield n` отдаёт `n` циклу и приостанавливает функцию; следующий запрос продолжит со следующей строки. `return n` завершил бы функцию после первого значения.", "`yield n` `n`-ს ციკლს გადასცემს და ფუნქციას აჩერებს; შემდეგი მოთხოვნა მომდევნო სტრიქონიდან გააგრძელებს. `return n` ფუნქციას პირველივე მნიშვნელობის შემდეგ დაასრულებდა."),
      ),
      write(
        "iterators-3",
        "intermediate",
        tr("Write `ranked(names)` that returns strings like `\"1. Nino\"`, `\"2. Luka\"` for the names in order. Use `enumerate` rather than indexes.", "Напишите `ranked(names)`, возвращающую строки вида `\"1. Nino\"`, `\"2. Luka\"` для имён по порядку. Используйте `enumerate`, а не индексы.", "დაწერეთ `ranked(names)`, რომელიც სახელებისთვის თანმიმდევრობით აბრუნებს სტრიქონებს, როგორიცაა `\"1. Nino\"`, `\"2. Luka\"`. გამოიყენეთ `enumerate` და არა ინდექსები."),
        {
          fn: "ranked",
          starter: `def ranked(names):\n    return []`,
          tests: [["[\"Nino\", \"Luka\"]", "['1. Nino', '2. Luka']"], ["[]", "[]"], ["[\"Ana\"]", "['1. Ana']"]],
          solution: `def ranked(names):\n    return [f"{i}. {name}" for i, name in enumerate(names, start=1)]`,
          forbid: ["range"],
        },
        [tr("`enumerate(names, start=1)` gives `(1, \"Nino\")`, `(2, \"Luka\")`...", "`enumerate(names, start=1)` даёт `(1, \"Nino\")`, `(2, \"Luka\")`...", "`enumerate(names, start=1)` იძლევა `(1, \"Nino\")`, `(2, \"Luka\")`...")],
        tr("`enumerate` pairs each item with its position, so the code never needs `range(len(...))` and cannot go out of bounds.", "`enumerate` связывает каждый элемент с его позицией, поэтому код обходится без `range(len(...))` и не выходит за границы.", "`enumerate` ყოველ ელემენტს თავის პოზიციასთან აკავშირებს, ამიტომ კოდს `range(len(...))` არ სჭირდება და საზღვრებს ვერ გასცდება."),
      ),
    ],
  },
  {
    id: "type-hints",
    area: "fundamentals",
    title: tr("Type hints and dataclasses", "Аннотации типов и dataclass", "ტიპების ანოტაციები და dataclass"),
    summary: tr("Writing down what a function expects and returns, checking it with a type checker, and modelling records with dataclasses.", "Как записать, что функция принимает и возвращает, проверить это анализатором типов и описывать записи через dataclass.", "როგორ ჩავწეროთ, რას იღებს და აბრუნებს ფუნქცია, შევამოწმოთ ეს ტიპების ანალიზატორით და აღვწეროთ ჩანაწერები dataclass-ით."),
    prereqs: ["functions", "classes"],
    recommended: ["collections"],
    minutes: 14,
    body: [
      P(
        "Type hints document what goes in and out of a function: `def average(marks: list[float]) -> float`. Python itself **does not enforce them** at run time; they are read by your editor and by type checkers such as mypy or Pyright, which find mistakes before the code runs. Frameworks like FastAPI and Pydantic go further and use them to validate real data.",
        "Аннотации типов описывают, что функция принимает и возвращает: `def average(marks: list[float]) -> float`. Сам Python **не проверяет их** во время выполнения: их читают редактор и анализаторы типов вроде mypy или Pyright, которые находят ошибки до запуска. Фреймворки вроде FastAPI и Pydantic идут дальше и проверяют по ним реальные данные.",
        "ტიპების ანოტაციები აღწერს, რას იღებს და აბრუნებს ფუნქცია: `def average(marks: list[float]) -> float`. თავად Python მათ შესრულებისას **არ ამოწმებს**: მათ კითხულობს რედაქტორი და ტიპების ანალიზატორები, როგორიცაა mypy ან Pyright, რომლებიც შეცდომებს გაშვებამდე პოულობს. ფრეიმვორკები, როგორიცაა FastAPI და Pydantic, უფრო შორს მიდის და მათი მიხედვით რეალურ მონაცემებს ამოწმებს.",
      ),
      CODE(`
def find_student(students: dict[int, str], sid: int) -> str | None:
    return students.get(sid)      # may be None: the hint says so

name = find_student({1: "Nino"}, 2)
print(name.upper())               # mypy: Item "None" has no attribute "upper"
`),
      H("Dataclasses", "Классы данных (dataclass)", "მონაცემთა კლასები (dataclass)"),
      P(
        "A class that mostly holds data needs an `__init__`, a readable `__repr__` and `__eq__`. `@dataclass` writes all three from the annotated fields. `frozen=True` makes instances read-only, which is safer for values that should not change, such as a coordinate.",
        "Классу, который в основном хранит данные, нужны `__init__`, понятный `__repr__` и `__eq__`. `@dataclass` пишет все три по аннотированным полям. `frozen=True` делает экземпляры доступными только для чтения — это безопаснее для значений, которые не должны меняться, например координаты.",
        "კლასს, რომელიც ძირითადად მონაცემებს ინახავს, სჭირდება `__init__`, გასაგები `__repr__` და `__eq__`. `@dataclass` სამივეს ანოტირებული ველებიდან წერს. `frozen=True` ეგზემპლარებს მხოლოდ წასაკითხს ხდის — ეს უფრო უსაფრთხოა მნიშვნელობებისთვის, რომლებიც არ უნდა შეიცვალოს, მაგალითად კოორდინატისთვის.",
      ),
      CODE(`
from dataclasses import dataclass, field

@dataclass
class Student:
    name: str
    grade: int
    marks: list[int] = field(default_factory=list)   # a new list for each student

a = Student("Nino", 10)
print(a)                          # Student(name='Nino', grade=10, marks=[])
print(a == Student("Nino", 10))   # True: compares fields, not identity
`),
      WARN(
        "Common mistakes: believing hints protect you at run time (they do not, unless a library like Pydantic checks them), writing `marks: list[int] = []` in a dataclass (Python rejects it; use `field(default_factory=list)`), and leaving out `| None` when a function can return nothing.",
        "Частые ошибки: думать, что аннотации защищают во время выполнения (нет, если их не проверяет библиотека вроде Pydantic), писать в dataclass `marks: list[int] = []` (Python это запрещает; используйте `field(default_factory=list)`) и забывать `| None`, когда функция может ничего не вернуть.",
        "ხშირი შეცდომები: ფიქრი, რომ ანოტაციები შესრულებისას გიცავთ (არა, თუ მათ Pydantic-ის მსგავსი ბიბლიოთეკა არ ამოწმებს), dataclass-ში `marks: list[int] = []`-ის წერა (Python ამას კრძალავს; გამოიყენეთ `field(default_factory=list)`) და `| None`-ის გამოტოვება, როცა ფუნქციამ შეიძლება არაფერი დააბრუნოს.",
      ),
    ],
    exercises: [
      predict(
        "type-hints-1",
        "beginner",
        tr("What happens when this runs (without a type checker)?", "Что произойдёт при запуске (без анализатора типов)?", "რა მოხდება გაშვებისას (ტიპების ანალიზატორის გარეშე)?"),
        `def double(n: int) -> int:\n    return n * 2\n\nprint(double("ab"))`,
        [["abab", true], [tr("TypeError: expected int", "TypeError: ожидался int", "TypeError: მოსალოდნელი იყო int"), false, tr("Python does not check annotations when the code runs.", "Python не проверяет аннотации при выполнении.", "Python შესრულებისას ანოტაციებს არ ამოწმებს.")], ["4"], [tr("A syntax error", "Синтаксическая ошибка", "სინტაქსური შეცდომა")]],
        [tr("Are hints enforced by the interpreter?", "Проверяет ли интерпретатор аннотации?", "ამოწმებს ინტერპრეტატორი ანოტაციებს?")],
        tr("The hint is ignored at run time, and `\"ab\" * 2` is `\"abab\"`. A type checker such as mypy would flag the call before you run it.", "Во время выполнения аннотация игнорируется, а `\"ab\" * 2` — это `\"abab\"`. Анализатор вроде mypy отметил бы вызов ещё до запуска.", "შესრულებისას ანოტაცია იგნორირდება, `\"ab\" * 2` კი არის `\"abab\"`. mypy-ის მსგავსი ანალიზატორი ამ გამოძახებას გაშვებამდე მონიშნავდა."),
      ),
      bug(
        "type-hints-2",
        "intermediate",
        tr("Python refuses to create this class. Click the line it rejects.", "Python отказывается создавать этот класс. Нажмите на строку, которую он отвергает.", "Python ამ კლასის შექმნაზე უარს ამბობს. დააწკაპუნეთ სტრიქონზე, რომელსაც ის უარყოფს."),
        `from dataclasses import dataclass\n\n@dataclass\nclass Classroom:\n    name: str\n    students: list[str] = []`,
        6,
        [tr("What would happen if every classroom shared one default list?", "Что было бы, если бы все классы делили один список по умолчанию?", "რა მოხდებოდა, ყველა კლასს ერთი ნაგულისხმევი სია რომ ჰქონოდა?")],
        tr("A mutable default would be shared by every instance, so dataclasses raise `ValueError`. Write `students: list[str] = field(default_factory=list)`.", "Изменяемое значение по умолчанию было бы общим для всех экземпляров, поэтому dataclass выбрасывает `ValueError`. Пишите `students: list[str] = field(default_factory=list)`.", "ცვალებადი ნაგულისხმევი მნიშვნელობა ყველა ეგზემპლარისთვის საერთო იქნებოდა, ამიტომ dataclass `ValueError`-ს ისვრის. დაწერეთ `students: list[str] = field(default_factory=list)`."),
      ),
      mcq(
        "type-hints-3",
        "intermediate",
        tr("Which signature tells the truth about a lookup that may find nothing?", "Какая сигнатура честно описывает поиск, который может ничего не найти?", "რომელი სიგნატურა აღწერს პატიოსნად ძებნას, რომელმაც შეიძლება ვერაფერი იპოვოს?"),
        [["def find(sid: int) -> Student | None", true], ["def find(sid: int) -> Student", false, tr("Callers would assume a Student always comes back and forget to handle the missing case.", "Вызывающий код будет считать, что Student возвращается всегда, и забудет про случай отсутствия.", "გამომძახებელი კოდი ჩათვლის, რომ Student ყოველთვის ბრუნდება და არარსებობის შემთხვევას დაივიწყებს.")], ["def find(sid) -> any"], ["def find(sid: int | None) -> Student"]],
        [tr("The return type should include every possible outcome.", "Тип результата должен включать все возможные исходы.", "დაბრუნების ტიპი ყველა შესაძლო შედეგს უნდა მოიცავდეს.")],
        tr("`Student | None` makes the type checker insist that callers handle `None` before using the result.", "`Student | None` заставляет анализатор требовать от вызывающего кода обработать `None` до использования результата.", "`Student | None` ანალიზატორს აიძულებს, მოსთხოვოს გამომძახებელ კოდს `None`-ის დამუშავება შედეგის გამოყენებამდე."),
      ),
    ],
  },
];

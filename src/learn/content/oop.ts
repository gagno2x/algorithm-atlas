import type { Topic } from "../types";
import type { ClassDef } from "../viz/ConceptViz";
import { bug, CODE, fill, H, mcq, order, P, predict, RUN, TIP, tr, UL, VIZ, WARN, write } from "./dsl";

const SHAPES: ClassDef[] = [
  { name: "Shape", abstract: true, attrs: ["name"], methods: [{ name: "area", abstract: true, returns: "float" }, { name: "describe", returns: "str" }] },
  { name: "Circle", base: "Shape", attrs: ["r"], methods: [{ name: "area", returns: "float" }] },
  { name: "Rect", base: "Shape", attrs: ["w", "h"], methods: [{ name: "area", returns: "float" }] },
  { name: "Square", base: "Rect", attrs: [], methods: [{ name: "describe", returns: "str" }] },
];

const ANIMALS: ClassDef[] = [
  { name: "Animal", attrs: ["name"], methods: [{ name: "speak" }, { name: "move" }] },
  { name: "Dog", base: "Animal", attrs: [], methods: [{ name: "speak" }] },
  { name: "Bird", base: "Animal", attrs: ["can_fly"], methods: [{ name: "speak" }, { name: "move" }] },
];

const CAR: ClassDef[] = [
  { name: "Car", attrs: ["model"], methods: [{ name: "start" }, { name: "drive" }], has: { engine: "Engine" } },
  { name: "Engine", attrs: ["hp", "running"], methods: [{ name: "start" }, { name: "stop" }] },
];

export const OOP: Topic[] = [
  {
    id: "classes",
    area: "oop",
    title: tr("Classes and objects", "Классы и объекты", "კლასები და ობიექტები"),
    summary: tr("A class is a blueprint; objects are the things built from it, each with its own data.", "Класс — это чертёж; объекты — вещи, построенные по нему, у каждой свои данные.", "კლასი ნახაზია; ობიექტები მის მიხედვით აგებული საგნებია, თითოეულს საკუთარი მონაცემებით."),
    prereqs: ["functions"],
    minutes: 14,
    body: [
      P(
        "Programs model things: accounts, students, orders. A **class** describes what such a thing knows (its **attributes**) and what it can do (its **methods**). An **object** (instance) is one concrete thing made from the class. Two accounts share the same methods but have separate balances.",
        "Программы моделируют сущности: счета, студентов, заказы. **Класс** описывает, что такая сущность знает (её **атрибуты**) и что умеет (её **методы**). **Объект** (экземпляр) — одна конкретная сущность, созданная по классу. Два счёта имеют общие методы, но отдельные балансы.",
        "პროგრამები საგნებს აღწერს: ანგარიშებს, სტუდენტებს, შეკვეთებს. **კლასი** აღწერს, რა იცის ასეთმა საგანმა (მისი **ატრიბუტები**) და რა შეუძლია (მისი **მეთოდები**). **ობიექტი** (ეგზემპლარი) კლასიდან შექმნილი ერთი კონკრეტული საგანია. ორ ანგარიშს საერთო მეთოდები აქვს, მაგრამ ცალ-ცალკე ბალანსი.",
      ),
      RUN(`
class Counter:
    def __init__(self):
        self.count = 0

    def tick(self):
        self.count += 1

a = Counter()
b = Counter()
a.tick()
a.tick()
b.tick()
print(a.count, b.count)
`, tr("`a` and `b` are separate objects: ticking one does not change the other.", "`a` и `b` — отдельные объекты: изменение одного не трогает другой.", "`a` და `b` ცალკე ობიექტებია: ერთის ცვლილება მეორეს არ ეხება.")),
      P(
        "`self` is the object the method was called on: `a.tick()` is really `Counter.tick(a)`. Everything you store on `self` lives as long as the object does.",
        "`self` — это объект, у которого вызван метод: `a.tick()` на самом деле `Counter.tick(a)`. Всё, что сохранено в `self`, живёт столько же, сколько объект.",
        "`self` ის ობიექტია, რომელზეც მეთოდი გამოიძახეს: `a.tick()` სინამდვილეში `Counter.tick(a)`-ია. ყველაფერი, რაც `self`-ში ინახება, ობიექტთან ერთად ცოცხლობს.",
      ),
      TIP(
        "Use a class when data and the operations on it belong together and you will have several instances. For one-off calculations a function is simpler.",
        "Используйте класс, когда данные и операции над ними связаны и экземпляров будет несколько. Для разовых вычислений функция проще.",
        "კლასი გამოიყენეთ, როცა მონაცემები და მათზე ოპერაციები ერთმანეთს ეკუთვნის და რამდენიმე ეგზემპლარი გექნებათ. ერთჯერადი გამოთვლისთვის ფუნქცია უფრო მარტივია.",
      ),
    ],
    exercises: [
      predict(
        "classes-1",
        "beginner",
        tr("What does this print?", "Что напечатает код?", "რას დაბეჭდავს კოდი?"),
        `
class Box:
    def __init__(self):
        self.items = []

a = Box()
b = Box()
a.items.append("pen")
print(len(a.items), len(b.items))
`,
        [["1 0", true], ["1 1", false, tr("Each `Box()` runs `__init__` and gets its own new list.", "Каждый `Box()` выполняет `__init__` и получает свой новый список.", "ყოველი `Box()` `__init__`-ს ასრულებს და საკუთარ ახალ სიას იღებს.")], ["0 0"], ["0 1"]],
        [tr("When is `self.items = []` executed?", "Когда выполняется `self.items = []`?", "როდის სრულდება `self.items = []`?")],
        tr("The list is created per instance inside `__init__`, so the boxes are independent.", "Список создаётся для каждого экземпляра в `__init__`, поэтому коробки независимы.", "სია ყოველი ეგზემპლარისთვის `__init__`-ში იქმნება, ამიტომ ყუთები დამოუკიდებელია."),
      ),
      write(
        "classes-2",
        "intermediate",
        tr("Write a class `Stack` with `push(x)`, `pop()` and `size()`. Then `run(ops)` (given) uses it. Only write the class.", "Напишите класс `Stack` с методами `push(x)`, `pop()` и `size()`. Функция `run(ops)` (дана) использует его. Напишите только класс.", "დაწერეთ კლასი `Stack` მეთოდებით `push(x)`, `pop()` და `size()`. ფუნქცია `run(ops)` (მოცემულია) მას იყენებს. დაწერეთ მხოლოდ კლასი."),
        {
          fn: "run",
          starter: `class Stack:\n    pass\n\n\ndef run(ops):\n    s = Stack()\n    out = []\n    for op in ops:\n        if op == "pop":\n            out.append(s.pop())\n        else:\n            s.push(op)\n    out.append(s.size())\n    return out`,
          tests: [["[1, 2, 'pop', 3, 'pop', 'pop']", "[2, 3, 1, 0]"], ["[5]", "[1]"], ["[]", "[0]"]],
          solution: `class Stack:\n    def __init__(self):\n        self._items = []\n\n    def push(self, x):\n        self._items.append(x)\n\n    def pop(self):\n        return self._items.pop()\n\n    def size(self):\n        return len(self._items)\n\n\ndef run(ops):\n    s = Stack()\n    out = []\n    for op in ops:\n        if op == "pop":\n            out.append(s.pop())\n        else:\n            s.push(op)\n    out.append(s.size())\n    return out`,
        },
        [tr("Store the items in a list created in `__init__`.", "Храните элементы в списке, созданном в `__init__`.", "ელემენტები `__init__`-ში შექმნილ სიაში შეინახეთ."), tr("`list.pop()` removes and returns the last item.", "`list.pop()` удаляет и возвращает последний элемент.", "`list.pop()` ბოლო ელემენტს შლის და აბრუნებს.")],
        tr("The class wraps a list and exposes only stack operations, so callers cannot misuse it (e.g. insert in the middle).", "Класс оборачивает список и открывает только операции стека, поэтому вызывающий код не может использовать его неправильно (например, вставить в середину).", "კლასი სიას ფუთავს და მხოლოდ სტეკის ოპერაციებს აჩენს, ამიტომ გამომძახებელი კოდი მას ვერ გამოიყენებს არასწორად (მაგ. შუაში ჩასმით)."),
      ),
    ],
  },
  {
    id: "methods",
    area: "oop",
    title: tr("Attributes and methods", "Атрибуты и методы", "ატრიბუტები და მეთოდები"),
    summary: tr("Instance vs class attributes, and instance, class and static methods.", "Атрибуты экземпляра и класса; методы экземпляра, класса и статические.", "ეგზემპლარისა და კლასის ატრიბუტები; ეგზემპლარის, კლასის და სტატიკური მეთოდები."),
    prereqs: ["classes"],
    minutes: 12,
    body: [
      P(
        "An **instance attribute** (`self.x = …`) belongs to one object. A **class attribute** is defined in the class body and shared by all instances — good for constants and counters, dangerous for mutable data.",
        "**Атрибут экземпляра** (`self.x = …`) принадлежит одному объекту. **Атрибут класса** задаётся в теле класса и общий для всех экземпляров — удобно для констант и счётчиков, опасно для изменяемых данных.",
        "**ეგზემპლარის ატრიბუტი** (`self.x = …`) ერთ ობიექტს ეკუთვნის. **კლასის ატრიბუტი** კლასის სხეულში განისაზღვრება და ყველა ეგზემპლარისთვის საერთოა — მოსახერხებელია მუდმივებისა და მთვლელებისთვის, საშიშია ცვალებადი მონაცემებისთვის.",
      ),
      CODE(`
class Student:
    school = "Tbilisi Public School 1"   # class attribute: shared
    count = 0

    def __init__(self, name):
        self.name = name                 # instance attribute
        Student.count += 1

    def greet(self):                     # instance method: gets self
        return f"I am {self.name} from {self.school}"

    @classmethod
    def from_csv(cls, line):             # class method: gets the class
        return cls(line.split(",")[0])

    @staticmethod
    def is_valid_name(s):                # static method: gets neither
        return s.isalpha()
`),
      UL(
        tr("Instance methods use `self` and are the default.", "Методы экземпляра используют `self`; это вариант по умолчанию.", "ეგზემპლარის მეთოდები `self`-ს იყენებს; ეს ნაგულისხმევი ვარიანტია."),
        tr("`@classmethod` receives `cls`: ideal for alternative constructors such as `from_csv`.", "`@classmethod` получает `cls`: идеально для альтернативных конструкторов вроде `from_csv`.", "`@classmethod` იღებს `cls`-ს: იდეალურია ალტერნატიული კონსტრუქტორებისთვის, როგორიცაა `from_csv`."),
        tr("`@staticmethod` is a plain function placed in the class for organisation.", "`@staticmethod` — обычная функция, помещённая в класс для порядка.", "`@staticmethod` ჩვეულებრივი ფუნქციაა, კლასში მოწესრიგებისთვის მოთავსებული."),
      ),
      WARN(
        "`self.count += 1` on a class attribute creates a new **instance** attribute that hides the shared one. Write `Student.count += 1` (or `type(self).count`).",
        "`self.count += 1` для атрибута класса создаёт новый атрибут **экземпляра**, скрывающий общий. Пишите `Student.count += 1` (или `type(self).count`).",
        "`self.count += 1` კლასის ატრიბუტზე ქმნის ახალ **ეგზემპლარის** ატრიბუტს, რომელიც საერთოს ფარავს. დაწერეთ `Student.count += 1` (ან `type(self).count`).",
      ),
    ],
    exercises: [
      predict(
        "methods-1",
        "intermediate",
        tr("What does this print?", "Что напечатает код?", "რას დაბეჭდავს კოდი?"),
        `
class C:
    n = 0
    def inc(self):
        self.n += 1

a, b = C(), C()
a.inc()
a.inc()
print(a.n, b.n, C.n)
`,
        [["2 2 2", false, tr("`self.n += 1` reads the class value but writes an instance attribute on `a`.", "`self.n += 1` читает значение класса, но записывает атрибут экземпляра `a`.", "`self.n += 1` კლასის მნიშვნელობას კითხულობს, მაგრამ `a`-ს ეგზემპლარის ატრიბუტს წერს.")], ["2 0 0", true], ["2 0 2"], ["1 1 2"]],
        [tr("`self.n += 1` is `self.n = self.n + 1`. Where does the assignment go?", "`self.n += 1` — это `self.n = self.n + 1`. Куда идёт присваивание?", "`self.n += 1` არის `self.n = self.n + 1`. სად მიდის მინიჭება?")],
        tr("The first `inc` creates `a.n = 1`, the second makes it 2. `b` and `C` still see the class attribute 0.", "Первый `inc` создаёт `a.n = 1`, второй делает 2. `b` и `C` по-прежнему видят атрибут класса 0.", "პირველი `inc` ქმნის `a.n = 1`-ს, მეორე ხდის 2-ს. `b` და `C` ისევ კლასის ატრიბუტს 0-ს ხედავენ."),
      ),
      mcq(
        "methods-2",
        "intermediate",
        tr("You want `Date.from_iso(\"2026-12-10\")` to return a `Date` (and a subclass's `from_iso` to return the subclass). Which decorator?", "Нужно, чтобы `Date.from_iso(\"2026-12-10\")` возвращал `Date` (а у подкласса — подкласс). Какой декоратор?", "გვინდა, რომ `Date.from_iso(\"2026-12-10\")` აბრუნებდეს `Date`-ს (ქვეკლასის შემთხვევაში — ქვეკლასს). რომელი დეკორატორი?"),
        [["`@staticmethod`", false, tr("A static method does not know which class it was called on.", "Статический метод не знает, у какого класса его вызвали.", "სტატიკურმა მეთოდმა არ იცის, რომელ კლასზე გამოიძახეს.")], ["`@classmethod`", true], ["`@property`"], [tr("No decorator", "Без декоратора", "დეკორატორის გარეშე")]],
        [tr("Which kind of method receives the class itself?", "Какой метод получает сам класс?", "რომელი მეთოდი იღებს თავად კლასს?")],
        tr("A class method gets `cls` and can return `cls(...)`, which is the subclass when called on one.", "Метод класса получает `cls` и может вернуть `cls(...)` — подкласс, если вызван у него.", "კლასის მეთოდი იღებს `cls`-ს და შეუძლია დააბრუნოს `cls(...)` — ქვეკლასი, თუ მასზე გამოიძახეს."),
      ),
    ],
  },
  {
    id: "constructors",
    area: "oop",
    title: tr("Constructors", "Конструкторы", "კონსტრუქტორები"),
    summary: tr("__init__, validation at creation time, and other special methods.", "__init__, проверка при создании и другие специальные методы.", "__init__, ვალიდაცია შექმნისას და სხვა სპეციალური მეთოდები."),
    prereqs: ["classes"],
    minutes: 12,
    body: [
      P(
        "`__init__` runs right after an object is created and sets up its starting state. It is the natural place to **validate**: an object that passed its constructor should always be valid, so the rest of the code does not need to re-check.",
        "`__init__` выполняется сразу после создания объекта и задаёт его начальное состояние. Это естественное место для **проверки**: объект, прошедший конструктор, всегда должен быть корректным, и остальному коду не нужно перепроверять.",
        "`__init__` ობიექტის შექმნისთანავე სრულდება და მის საწყის მდგომარეობას აყენებს. ეს **ვალიდაციის** ბუნებრივი ადგილია: ობიექტი, რომელმაც კონსტრუქტორი გაიარა, ყოველთვის სწორი უნდა იყოს, რომ დანარჩენ კოდს ხელახლა შემოწმება არ დასჭირდეს.",
      ),
      CODE(`
class Fraction:
    def __init__(self, num, den=1):
        if den == 0:
            raise ValueError("denominator cannot be zero")
        from math import gcd
        g = gcd(num, den)
        sign = -1 if den < 0 else 1
        self.num, self.den = sign * num // g, abs(den) // g

    def __repr__(self):            # how the object prints in the console
        return f"Fraction({self.num}, {self.den})"

    def __eq__(self, other):       # makes == compare values
        return (self.num, self.den) == (other.num, other.den)

    def __add__(self, other):      # makes + work
        return Fraction(self.num * other.den + other.num * self.den, self.den * other.den)

print(Fraction(2, 4) + Fraction(1, 4))   # Fraction(3, 4)
`),
      P(
        "Methods with double underscores (**dunder methods**) hook your class into Python's syntax: `__repr__` for printing, `__eq__` for `==`, `__add__` for `+`, `__len__` for `len()`, `__iter__` for `for` loops. `@dataclass` writes `__init__`, `__repr__` and `__eq__` for you.",
        "Методы с двойным подчёркиванием (**dunder-методы**) подключают класс к синтаксису Python: `__repr__` для вывода, `__eq__` для `==`, `__add__` для `+`, `__len__` для `len()`, `__iter__` для цикла `for`. `@dataclass` пишет `__init__`, `__repr__` и `__eq__` за вас.",
        "ორმაგი ქვედა ტირეებით მეთოდები (**dunder მეთოდები**) კლასს Python-ის სინტაქსს უკავშირებს: `__repr__` ბეჭდვისთვის, `__eq__` `==`-სთვის, `__add__` `+`-სთვის, `__len__` `len()`-სთვის, `__iter__` `for` ციკლისთვის. `@dataclass` `__init__`, `__repr__` და `__eq__` მეთოდებს თქვენ ნაცვლად წერს.",
      ),
      CODE(`
from dataclasses import dataclass

@dataclass(frozen=True)
class Point:
    x: float
    y: float

print(Point(1, 2) == Point(1, 2))   # True
`),
    ],
    exercises: [
      bug(
        "constructors-1",
        "beginner",
        tr("Creating `Temp(20)` crashes with `AttributeError` when `show` is called. Which line is wrong?", "`Temp(20)` падает с `AttributeError` при вызове `show`. Какая строка ошибочна?", "`Temp(20)` `show`-ის გამოძახებისას `AttributeError`-ით ვარდება. რომელი სტრიქონია მცდარი?"),
        `
class Temp:
    def __init__(self, c):
        c = c
    def show(self):
        return f"{self.c} °C"
`,
        3,
        [tr("Where does the value need to be stored for `show` to find it?", "Куда нужно сохранить значение, чтобы `show` его нашёл?", "სად უნდა შეინახოს მნიშვნელობა, რომ `show`-მა იპოვოს?")],
        tr("`c = c` only reassigns the local parameter. It must be `self.c = c`.", "`c = c` лишь переприсваивает локальный параметр. Нужно `self.c = c`.", "`c = c` მხოლოდ ლოკალურ პარამეტრს ანიჭებს ხელახლა. საჭიროა `self.c = c`."),
      ),
      write(
        "constructors-2",
        "advanced",
        tr("Write class `Money(amount, currency)` that raises `ValueError` for negative amounts, compares with `==` by value, and supports `+` only for the same currency (else `ValueError`). `check(a, b)` is given.", "Напишите класс `Money(amount, currency)`: `ValueError` для отрицательной суммы, сравнение `==` по значению и `+` только для одной валюты (иначе `ValueError`). `check(a, b)` дана.", "დაწერეთ კლასი `Money(amount, currency)`: `ValueError` უარყოფითი თანხისთვის, `==`-ით შედარება მნიშვნელობით და `+` მხოლოდ ერთი ვალუტისთვის (სხვა შემთხვევაში `ValueError`). `check(a, b)` მოცემულია."),
        {
          fn: "check",
          starter: `class Money:\n    pass\n\n\ndef check(a, b):\n    try:\n        s = Money(*a) + Money(*b)\n        return [s.amount, s.currency, Money(*a) == Money(*a)]\n    except ValueError:\n        return "error"`,
          tests: [["(5, 'GEL'), (7, 'GEL')", "[12, 'GEL', True]"], ["(5, 'GEL'), (7, 'USD')", "'error'"], ["(-1, 'GEL'), (2, 'GEL')", "'error'"], ["(0, 'EUR'), (0, 'EUR')", "[0, 'EUR', True]"]],
          solution: `class Money:\n    def __init__(self, amount, currency):\n        if amount < 0:\n            raise ValueError("negative amount")\n        self.amount = amount\n        self.currency = currency\n\n    def __eq__(self, other):\n        return (self.amount, self.currency) == (other.amount, other.currency)\n\n    def __add__(self, other):\n        if self.currency != other.currency:\n            raise ValueError("currency mismatch")\n        return Money(self.amount + other.amount, self.currency)\n\n\ndef check(a, b):\n    try:\n        s = Money(*a) + Money(*b)\n        return [s.amount, s.currency, Money(*a) == Money(*a)]\n    except ValueError:\n        return "error"`,
        },
        [tr("Validate in `__init__`; implement `__eq__` and `__add__`.", "Проверяйте в `__init__`; реализуйте `__eq__` и `__add__`.", "შეამოწმეთ `__init__`-ში; დაწერეთ `__eq__` და `__add__`."), tr("`__add__` should return a new `Money`, not change `self`.", "`__add__` должен возвращать новый `Money`, а не менять `self`.", "`__add__`-მა ახალი `Money` უნდა დააბრუნოს და არა `self` შეცვალოს.")],
        tr("Validation in the constructor plus value-based `__eq__` and a non-mutating `__add__` make `Money` a safe value object.", "Проверка в конструкторе, `__eq__` по значению и `__add__` без изменения объекта делают `Money` безопасным объектом-значением.", "კონსტრუქტორში ვალიდაცია, მნიშვნელობით `__eq__` და ობიექტის შეუცვლელი `__add__` `Money`-ს უსაფრთხო მნიშვნელობა-ობიექტად აქცევს."),
      ),
    ],
  },
  {
    id: "encapsulation",
    area: "oop",
    title: tr("Encapsulation", "Инкапсуляция", "ინკაფსულაცია"),
    summary: tr("Hide internal state behind methods so an object cannot be put into an invalid state.", "Спрятать внутреннее состояние за методами, чтобы объект нельзя было сломать.", "შიდა მდგომარეობის მეთოდებს მიღმა დამალვა, რომ ობიექტი არასწორ მდგომარეობაში არ აღმოჩნდეს."),
    prereqs: ["constructors"],
    minutes: 12,
    body: [
      P(
        "**Encapsulation** means an object controls its own state: other code goes through methods that keep the rules (an **invariant**, such as \"balance is never negative\"). Then a bug that breaks the rule can only live inside the class.",
        "**Инкапсуляция** означает, что объект сам управляет своим состоянием: остальной код работает через методы, которые соблюдают правила (**инвариант**, например «баланс никогда не отрицателен»). Тогда ошибка, нарушающая правило, может жить только внутри класса.",
        "**ინკაფსულაცია** ნიშნავს, რომ ობიექტი თავად მართავს თავის მდგომარეობას: სხვა კოდი მეთოდებით მუშაობს, რომლებიც წესებს იცავს (**ინვარიანტი**, მაგ. „ბალანსი არასოდეს არის უარყოფითი“). მაშინ წესის დამრღვევი შეცდომა მხოლოდ კლასის შიგნით შეიძლება იყოს.",
      ),
      P(
        "Python has no `private` keyword. By convention a leading underscore (`_balance`) means \"internal, do not touch\". Two underscores (`__x`) trigger name mangling to avoid clashes in subclasses. `@property` lets you expose a read-only attribute or validate on assignment while keeping attribute syntax.",
        "В Python нет ключевого слова `private`. По соглашению подчёркивание в начале (`_balance`) означает «внутреннее, не трогать». Два подчёркивания (`__x`) включают искажение имени, чтобы избежать конфликтов в подклассах. `@property` позволяет открыть атрибут только для чтения или проверять присваивание, сохраняя синтаксис атрибута.",
        "Python-ს `private` საკვანძო სიტყვა არ აქვს. შეთანხმებით წინ ქვედა ტირე (`_balance`) ნიშნავს „შიდაა, არ შეეხოთ“. ორი ქვედა ტირე (`__x`) სახელის შეცვლას რთავს, რომ ქვეკლასებში კონფლიქტი არ მოხდეს. `@property` საშუალებას გაძლევთ, ატრიბუტი მხოლოდ წასაკითხად გახსნათ ან მინიჭებისას შეამოწმოთ, ატრიბუტის სინტაქსის შენარჩუნებით.",
      ),
      RUN(`
class Account:
    def __init__(self, owner):
        self.owner = owner
        self._balance = 0

    @property
    def balance(self):
        return self._balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("deposit must be positive")
        self._balance += amount

    def withdraw(self, amount):
        if amount > self._balance:
            raise ValueError("insufficient funds")
        self._balance -= amount

acc = Account("Gio")
acc.deposit(100)
acc.withdraw(30)
print(acc.balance)
`),
      TIP(
        "Do not write a getter and setter for every field by reflex. Expose behaviour (`deposit`, `withdraw`), not raw data.",
        "Не пишите по привычке геттер и сеттер для каждого поля. Открывайте поведение (`deposit`, `withdraw`), а не сырые данные.",
        "ნუ დაწერთ ჩვევით გეტერსა და სეტერს ყოველი ველისთვის. გახსენით ქცევა (`deposit`, `withdraw`) და არა ნედლი მონაცემები.",
      ),
    ],
    exercises: [
      mcq(
        "encapsulation-1",
        "beginner",
        tr("What is the main benefit of encapsulation?", "Главная польза инкапсуляции?", "რა არის ინკაფსულაციის მთავარი სარგებელი?"),
        [
          [tr("Code runs faster", "Код работает быстрее", "კოდი უფრო სწრაფად მუშაობს")],
          [tr("The object's rules are enforced in one place, so outside code cannot break them", "Правила объекта соблюдаются в одном месте, и внешний код не может их нарушить", "ობიექტის წესები ერთ ადგილას დაცულია და გარე კოდი ვერ დაარღვევს"), true],
          [tr("It hides the code from other programmers", "Скрывает код от других программистов", "კოდს სხვა პროგრამისტებს უმალავს"), false, tr("The source is still readable; encapsulation is about controlling state, not secrecy.", "Исходный код по-прежнему виден; инкапсуляция — про контроль состояния, а не секретность.", "კოდი მაინც იკითხება; ინკაფსულაცია მდგომარეობის კონტროლს ეხება და არა საიდუმლოებას.")],
          [tr("It removes the need for tests", "Избавляет от необходимости тестов", "ტესტების საჭიროებას აქრობს")],
        ],
        [tr("Think about the bank account invariant.", "Вспомните инвариант банковского счёта.", "გაიხსენეთ საბანკო ანგარიშის ინვარიანტი.")],
        tr("When state changes only through methods that check the rules, invalid states become impossible from outside.", "Когда состояние меняется только через проверяющие методы, некорректные состояния снаружи невозможны.", "როცა მდგომარეობა მხოლოდ შემამოწმებელი მეთოდებით იცვლება, გარედან არასწორი მდგომარეობა შეუძლებელი ხდება."),
      ),
      write(
        "encapsulation-2",
        "advanced",
        tr("Write `Thermostat` with a `target` property: reading returns the value; assigning outside 5..30 raises `ValueError`. Start at 20. `run(values)` is given.", "Напишите `Thermostat` со свойством `target`: чтение возвращает значение; присваивание вне 5..30 — `ValueError`. Начальное значение 20. `run(values)` дана.", "დაწერეთ `Thermostat` თვისებით `target`: წაკითხვა მნიშვნელობას აბრუნებს; 5..30-ის გარეთ მინიჭება — `ValueError`. საწყისი მნიშვნელობა 20. `run(values)` მოცემულია."),
        {
          fn: "run",
          starter: `class Thermostat:\n    pass\n\n\ndef run(values):\n    t = Thermostat()\n    out = [t.target]\n    for v in values:\n        try:\n            t.target = v\n        except ValueError:\n            out.append("rejected")\n        out.append(t.target)\n    return out`,
          tests: [["[22, 40, 5]", "[20, 22, 'rejected', 22, 5]"], ["[]", "[20]"], ["[4, 30]", "[20, 'rejected', 20, 30]"]],
          solution: `class Thermostat:\n    def __init__(self):\n        self._target = 20\n\n    @property\n    def target(self):\n        return self._target\n\n    @target.setter\n    def target(self, value):\n        if not 5 <= value <= 30:\n            raise ValueError("out of range")\n        self._target = value\n\n\ndef run(values):\n    t = Thermostat()\n    out = [t.target]\n    for v in values:\n        try:\n            t.target = v\n        except ValueError:\n            out.append("rejected")\n        out.append(t.target)\n    return out`,
        },
        [tr("Store the value in `_target`; use `@property` and `@target.setter`.", "Храните значение в `_target`; используйте `@property` и `@target.setter`.", "მნიშვნელობა `_target`-ში შეინახეთ; გამოიყენეთ `@property` და `@target.setter`.")],
        tr("The setter is the single gate for changes, so the invariant 5 ≤ target ≤ 30 always holds.", "Сеттер — единственные ворота для изменений, поэтому инвариант 5 ≤ target ≤ 30 всегда соблюдается.", "სეტერი ცვლილებების ერთადერთი კარიბჭეა, ამიტომ ინვარიანტი 5 ≤ target ≤ 30 ყოველთვის სრულდება."),
      ),
    ],
  },
  {
    id: "inheritance",
    area: "oop",
    title: tr("Inheritance", "Наследование", "მემკვიდრეობა"),
    summary: tr("A subclass reuses and extends a base class; method lookup walks up the chain.", "Подкласс переиспользует и расширяет базовый класс; поиск методов идёт вверх по цепочке.", "ქვეკლასი საბაზო კლასს იყენებს და აფართოებს; მეთოდის ძებნა ჯაჭვს ზემოთ მიჰყვება."),
    prereqs: ["methods", "constructors"],
    minutes: 14,
    body: [
      P(
        "`class Dog(Animal)` makes `Dog` a **subclass**: it inherits every attribute and method of `Animal` and can **override** some of them. When you call `rex.speak()`, Python looks in `Dog` first, then `Animal`, then `object` — the **method resolution order** (MRO).",
        "`class Dog(Animal)` делает `Dog` **подклассом**: он наследует все атрибуты и методы `Animal` и может **переопределить** некоторые. При вызове `rex.speak()` Python ищет в `Dog`, затем в `Animal`, затем в `object` — это **порядок разрешения методов** (MRO).",
        "`class Dog(Animal)` `Dog`-ს **ქვეკლასად** აქცევს: ის `Animal`-ის ყველა ატრიბუტსა და მეთოდს იმემკვიდრებს და ზოგიერთის **გადაფარვა** შეუძლია. `rex.speak()`-ის გამოძახებისას Python ჯერ `Dog`-ში ეძებს, შემდეგ `Animal`-ში, შემდეგ `object`-ში — ეს **მეთოდების განსაზღვრის რიგია** (MRO).",
      ),
      VIZ("class", { classes: ANIMALS, calls: [{ cls: "Dog", method: "speak" }, { cls: "Dog", method: "move" }, { cls: "Bird", method: "move" }, { cls: "Dog", method: "fly" }], caption: tr("Pick a call and watch Python walk up the class chain until it finds the method.", "Выберите вызов и посмотрите, как Python поднимается по цепочке классов до нужного метода.", "აირჩიეთ გამოძახება და უყურეთ, როგორ ადის Python კლასების ჯაჭვზე მეთოდის პოვნამდე.") }),
      CODE(`
class Animal:
    def __init__(self, name):
        self.name = name
    def speak(self):
        return "..."
    def move(self):
        return f"{self.name} walks"

class Bird(Animal):
    def __init__(self, name, can_fly=True):
        super().__init__(name)      # let the base class set up its part
        self.can_fly = can_fly
    def speak(self):
        return "tweet"
    def move(self):
        return f"{self.name} flies" if self.can_fly else super().move()
`),
      WARN(
        "Inheritance means **is-a**. A `Square` is a `Shape`; a `Car` is not an `Engine`. Inheriting only to reuse code couples classes tightly — composition is often better.",
        "Наследование означает **является**. `Square` является `Shape`; `Car` не является `Engine`. Наследование только ради повторного использования кода жёстко связывает классы — часто лучше композиция.",
        "მემკვიდრეობა ნიშნავს **არის**. `Square` არის `Shape`; `Car` არ არის `Engine`. მხოლოდ კოდის ხელახლა გამოყენებისთვის მემკვიდრეობა კლასებს მჭიდროდ აკავშირებს — ხშირად კომპოზიცია ჯობია.",
      ),
    ],
    exercises: [
      predict(
        "inheritance-1",
        "beginner",
        tr("What does this print?", "Что напечатает код?", "რას დაბეჭდავს კოდი?"),
        `
class A:
    def who(self):
        return "A"
    def hello(self):
        return "hello from " + self.who()

class B(A):
    def who(self):
        return "B"

print(B().hello())
`,
        [["hello from A", false, tr("`self` is a `B` object, so `self.who()` finds `B.who` first.", "`self` — объект `B`, поэтому `self.who()` сначала находит `B.who`.", "`self` `B`-ს ობიექტია, ამიტომ `self.who()` ჯერ `B.who`-ს პოულობს.")], ["hello from B", true], [tr("AttributeError", "AttributeError", "AttributeError")], ["hello from AB"]],
        [tr("`hello` is inherited, but which object is `self`?", "`hello` унаследован, но какой объект — `self`?", "`hello` მემკვიდრეობით მოდის, მაგრამ რომელი ობიექტია `self`?")],
        tr("Lookup always starts from the object's own class, even inside inherited methods. This is what makes overriding work.", "Поиск всегда начинается с класса самого объекта, даже внутри унаследованных методов. На этом держится переопределение.", "ძებნა ყოველთვის ობიექტის საკუთარი კლასიდან იწყება, მემკვიდრეობით მიღებულ მეთოდებშიც. ამაზე დგას გადაფარვა."),
      ),
      bug(
        "inheritance-2",
        "intermediate",
        tr("`Manager(\"Ana\", 3).name` raises `AttributeError`. Which line is missing something?", "`Manager(\"Ana\", 3).name` вызывает `AttributeError`. В какой строке чего-то не хватает?", "`Manager(\"Ana\", 3).name` იწვევს `AttributeError`-ს. რომელ სტრიქონს აკლია რამე?"),
        `
class Employee:
    def __init__(self, name):
        self.name = name

class Manager(Employee):
    def __init__(self, name, reports):
        self.reports = reports
`,
        6,
        [tr("Overriding `__init__` replaces the base one. Who sets `name` now?", "Переопределённый `__init__` заменяет базовый. Кто теперь задаёт `name`?", "გადაფარული `__init__` საბაზოს ცვლის. ახლა ვინ აყენებს `name`-ს?")],
        tr("`Manager.__init__` never calls `super().__init__(name)`, so `name` is never set. Add that call first in the method.", "`Manager.__init__` не вызывает `super().__init__(name)`, поэтому `name` не задаётся. Добавьте этот вызов в начало метода.", "`Manager.__init__` არ იძახებს `super().__init__(name)`-ს, ამიტომ `name` არ ყენდება. ეს გამოძახება მეთოდის დასაწყისში დაამატეთ."),
      ),
    ],
  },
  {
    id: "polymorphism",
    area: "oop",
    title: tr("Polymorphism", "Полиморфизм", "პოლიმორფიზმი"),
    summary: tr("One call, many behaviours: code written against an interface works for every type that fits it.", "Один вызов — разное поведение: код, написанный под интерфейс, работает с любым подходящим типом.", "ერთი გამოძახება — სხვადასხვა ქცევა: ინტერფეისზე დაწერილი კოდი ნებისმიერ შესაბამის ტიპთან მუშაობს."),
    prereqs: ["inheritance"],
    minutes: 12,
    body: [
      P(
        "**Polymorphism** lets the same line of code do the right thing for different types. `total = sum(s.area() for s in shapes)` works for circles, rectangles and any shape added next year, because each class supplies its own `area`. The caller never checks the type.",
        "**Полиморфизм** позволяет одной строке кода делать правильное для разных типов. `total = sum(s.area() for s in shapes)` работает для кругов, прямоугольников и любой фигуры, добавленной через год, потому что каждый класс даёт свой `area`. Вызывающий код никогда не проверяет тип.",
        "**პოლიმორფიზმი** საშუალებას აძლევს კოდის ერთ სტრიქონს, სხვადასხვა ტიპისთვის სწორად იმოქმედოს. `total = sum(s.area() for s in shapes)` მუშაობს წრეებზე, მართკუთხედებზე და ნებისმიერ ფიგურაზე, რომელსაც მომავალ წელს დაამატებენ, რადგან ყოველი კლასი საკუთარ `area`-ს იძლევა. გამომძახებელი ტიპს არასოდეს ამოწმებს.",
      ),
      VIZ("class", { classes: SHAPES, calls: [{ cls: "Circle", method: "area" }, { cls: "Square", method: "area" }, { cls: "Square", method: "describe" }, { cls: "Circle", method: "describe" }, { cls: "Shape", method: "area" }] }),
      CODE(`
import math

class Circle:
    def __init__(self, r): self.r = r
    def area(self): return math.pi * self.r ** 2

class Rect:
    def __init__(self, w, h): self.w, self.h = w, h
    def area(self): return self.w * self.h

shapes = [Circle(1), Rect(2, 3)]
print(sum(s.area() for s in shapes))   # no if/elif on types
`),
      P(
        "Python uses **duck typing**: any object with an `area()` method works, inheritance or not. The smell to avoid is a long `if isinstance(x, A) … elif isinstance(x, B)` chain — each new type means editing it.",
        "Python использует **утиную типизацию**: подойдёт любой объект с методом `area()`, с наследованием или без. Признак проблемы — длинная цепочка `if isinstance(x, A) … elif isinstance(x, B)`: каждый новый тип требует её правки.",
        "Python **იხვის ტიპიზაციას** იყენებს: ნებისმიერი ობიექტი `area()` მეთოდით გამოდგება, მემკვიდრეობით თუ მის გარეშე. პრობლემის ნიშანია გრძელი ჯაჭვი `if isinstance(x, A) … elif isinstance(x, B)`: ყოველი ახალი ტიპი მის შესწორებას მოითხოვს.",
      ),
    ],
    exercises: [
      mcq(
        "polymorphism-1",
        "intermediate",
        tr("Which design lets you add a `Triangle` without editing existing code?", "Какой вариант позволяет добавить `Triangle`, не меняя существующий код?", "რომელი დიზაინი გაძლევთ `Triangle`-ის დამატების საშუალებას არსებული კოდის შეუცვლელად?"),
        [
          [tr("`area(shape)` with `if shape.kind == \"circle\" … elif …`", "`area(shape)` с `if shape.kind == \"circle\" … elif …`", "`area(shape)` `if shape.kind == \"circle\" … elif …`-ით"), false, tr("Every new shape requires a new branch in this function.", "Каждая новая фигура требует новой ветки в этой функции.", "ყოველი ახალი ფიგურა ამ ფუნქციაში ახალ შტოს მოითხოვს.")],
          [tr("Each shape class defines its own `area()` method", "Каждый класс фигуры определяет свой метод `area()`", "ყოველი ფიგურის კლასი საკუთარ `area()` მეთოდს განსაზღვრავს"), true],
          [tr("A dictionary from shape names to formulas as strings", "Словарь от имени фигуры к формуле-строке", "ლექსიკონი ფიგურის სახელიდან ფორმულა-სტრიქონზე")],
          [tr("One giant `Shape` class with all formulas", "Один огромный класс `Shape` со всеми формулами", "ერთი უზარმაზარი `Shape` კლასი ყველა ფორმულით")],
        ],
        [tr("Where does the knowledge about a shape's area live?", "Где живёт знание о площади фигуры?", "სად ცხოვრობს ცოდნა ფიგურის ფართობზე?")],
        tr("With polymorphism the new class brings its own behaviour; callers that use `shape.area()` stay untouched (the Open/Closed principle).", "С полиморфизмом новый класс приносит своё поведение; код, вызывающий `shape.area()`, не меняется (принцип открытости/закрытости).", "პოლიმორფიზმით ახალ კლასს საკუთარი ქცევა მოაქვს; `shape.area()`-ის გამომძახებელი კოდი უცვლელი რჩება (ღიაობა/დახურულობის პრინციპი)."),
      ),
      write(
        "polymorphism-2",
        "advanced",
        tr("Write classes `Email`, `Sms`, `Push`, each with `send(msg)` returning a string: `\"email:\"+msg`, `\"sms:\"+msg[:10]` (SMS truncates to 10 chars) and `\"push:\"+msg.upper()`. `notify_all(kinds, msg)` is given and must not change.", "Напишите классы `Email`, `Sms`, `Push` с методом `send(msg)`, возвращающим `\"email:\"+msg`, `\"sms:\"+msg[:10]` (SMS обрезается до 10 символов) и `\"push:\"+msg.upper()`. `notify_all(kinds, msg)` дана и не должна меняться.", "დაწერეთ კლასები `Email`, `Sms`, `Push` მეთოდით `send(msg)`, რომელიც აბრუნებს `\"email:\"+msg`, `\"sms:\"+msg[:10]` (SMS 10 სიმბოლომდე იჭრება) და `\"push:\"+msg.upper()`. `notify_all(kinds, msg)` მოცემულია და არ უნდა შეიცვალოს."),
        {
          fn: "notify_all",
          starter: `# your classes here\n\n\ndef notify_all(kinds, msg):\n    channels = {"email": Email, "sms": Sms, "push": Push}\n    return [channels[k]().send(msg) for k in kinds]`,
          tests: [["['email', 'sms'], 'Lesson starts at 10'", "['email:Lesson starts at 10', 'sms:Lesson sta']"], ["['push'], 'hi'", "['push:HI']"], ["[], 'x'", "[]"]],
          solution: `class Email:\n    def send(self, msg):\n        return "email:" + msg\n\n\nclass Sms:\n    def send(self, msg):\n        return "sms:" + msg[:10]\n\n\nclass Push:\n    def send(self, msg):\n        return "push:" + msg.upper()\n\n\ndef notify_all(kinds, msg):\n    channels = {"email": Email, "sms": Sms, "push": Push}\n    return [channels[k]().send(msg) for k in kinds]`,
          forbid: ["isinstance"],
        },
        [tr("Each class needs only one method with the same name.", "Каждому классу нужен лишь один метод с одинаковым именем.", "ყოველ კლასს მხოლოდ ერთი, ერთნაირი სახელის მეთოდი სჭირდება.")],
        tr("`notify_all` calls `send` without knowing which class it has: that is polymorphism through duck typing.", "`notify_all` вызывает `send`, не зная, какой у неё класс: это полиморфизм через утиную типизацию.", "`notify_all` იძახებს `send`-ს და არ იცის, რომელი კლასი აქვს: ეს პოლიმორფიზმია იხვის ტიპიზაციით."),
      ),
    ],
  },
  {
    id: "abstraction",
    area: "oop",
    title: tr("Abstraction", "Абстракция", "აბსტრაქცია"),
    summary: tr("Expose what something does, hide how; abstract base classes force subclasses to fill in the details.", "Показывать, что делает объект, и скрывать как; абстрактные классы заставляют подклассы реализовать детали.", "აჩვენე, რას აკეთებს, დამალე როგორ; აბსტრაქტული კლასები ქვეკლასებს დეტალების შევსებას აიძულებს."),
    prereqs: ["polymorphism"],
    minutes: 12,
    body: [
      P(
        "**Abstraction** is choosing the right level of detail. A `PaymentGateway.charge(amount)` hides HTTP calls, retries and signatures. Callers depend on the idea, not the machinery, so the machinery can change.",
        "**Абстракция** — выбор правильного уровня детализации. `PaymentGateway.charge(amount)` скрывает HTTP-запросы, повторы и подписи. Вызывающий код зависит от идеи, а не от механизма, поэтому механизм можно менять.",
        "**აბსტრაქცია** დეტალიზაციის სწორი დონის არჩევაა. `PaymentGateway.charge(amount)` მალავს HTTP მოთხოვნებს, განმეორებებს და ხელმოწერებს. გამომძახებელი იდეაზეა დამოკიდებული და არა მექანიზმზე, ამიტომ მექანიზმის შეცვლა შეიძლება.",
      ),
      CODE(`
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self) -> float: ...

    def describe(self):                 # concrete, shared by all shapes
        return f"{type(self).__name__} with area {self.area():.2f}"

class Square(Shape):
    def __init__(self, s): self.s = s
    def area(self): return self.s ** 2

print(Square(3).describe())   # Square with area 9.00
Shape()                       # TypeError: can't instantiate abstract class
`),
      P(
        "An **abstract base class** (ABC) cannot be instantiated and lists methods every subclass must implement. Forgetting one fails loudly at creation time instead of mysteriously later.",
        "**Абстрактный базовый класс** (ABC) нельзя создать, и он перечисляет методы, которые обязан реализовать каждый подкласс. Забытый метод даёт ошибку сразу при создании, а не загадочно позже.",
        "**აბსტრაქტული საბაზო კლასი** (ABC) ვერ შეიქმნება და ჩამოთვლის მეთოდებს, რომლებიც ყოველმა ქვეკლასმა უნდა განახორციელოს. დავიწყებული მეთოდი შეცდომას შექმნისთანავე იძლევა და არა იდუმალად მოგვიანებით.",
      ),
    ],
    exercises: [
      predict(
        "abstraction-1",
        "intermediate",
        tr("What happens on the last line?", "Что произойдёт в последней строке?", "რა მოხდება ბოლო სტრიქონზე?"),
        `
from abc import ABC, abstractmethod

class Storage(ABC):
    @abstractmethod
    def save(self, key, value): ...
    @abstractmethod
    def load(self, key): ...

class Memory(Storage):
    def save(self, key, value):
        self.data = {key: value}

m = Memory()
`,
        [[tr("It works; `m` is created", "Работает; `m` создаётся", "მუშაობს; `m` იქმნება"), false, tr("`Memory` does not implement `load`, so it is still abstract.", "`Memory` не реализует `load`, поэтому всё ещё абстрактен.", "`Memory` `load`-ს არ ახორციელებს, ამიტომ ისევ აბსტრაქტულია.")], [tr("TypeError when creating `Memory()`", "TypeError при создании `Memory()`", "TypeError `Memory()`-ის შექმნისას"), true], [tr("Error only when `m.load` is called", "Ошибка только при вызове `m.load`", "შეცდომა მხოლოდ `m.load`-ის გამოძახებისას")], [tr("NameError", "NameError", "NameError")]],
        [tr("When does an ABC check that all abstract methods are implemented?", "Когда ABC проверяет, что все абстрактные методы реализованы?", "როდის ამოწმებს ABC, რომ ყველა აბსტრაქტული მეთოდი განხორციელებულია?")],
        tr("Instantiation fails immediately because `load` is still abstract — the error points straight at the missing piece.", "Создание падает сразу, потому что `load` всё ещё абстрактный — ошибка указывает прямо на недостающую часть.", "შექმნა მაშინვე ვარდება, რადგან `load` ისევ აბსტრაქტულია — შეცდომა პირდაპირ დაკარგულ ნაწილზე მიუთითებს."),
      ),
      fill(
        "abstraction-2",
        "intermediate",
        tr("Complete the decorator that marks `area` as required in every subclass.", "Допишите декоратор, который делает `area` обязательным в каждом подклассе.", "დაასრულეთ დეკორატორი, რომელიც `area`-ს ყოველ ქვეკლასში სავალდებულოს ხდის."),
        `
from abc import ABC, abstractmethod

class Shape(ABC):
    @____
    def area(self): ...
`,
        ["abstractmethod"],
        [tr("It is imported on the first line.", "Он импортирован в первой строке.", "ის პირველ სტრიქონშია იმპორტირებული.")],
        tr("`@abstractmethod` inside an `ABC` subclass makes the method mandatory for concrete subclasses.", "`@abstractmethod` внутри подкласса `ABC` делает метод обязательным для конкретных подклассов.", "`@abstractmethod` `ABC`-ის ქვეკლასში მეთოდს კონკრეტული ქვეკლასებისთვის სავალდებულოს ხდის."),
      ),
    ],
  },
  {
    id: "composition",
    area: "oop",
    title: tr("Composition", "Композиция", "კომპოზიცია"),
    summary: tr("Build objects out of other objects (has-a) instead of deep inheritance trees.", "Собирать объекты из других объектов (имеет) вместо глубоких иерархий наследования.", "ობიექტების აწყობა სხვა ობიექტებისგან (აქვს) ღრმა მემკვიდრეობის ხეების ნაცვლად."),
    prereqs: ["inheritance"],
    minutes: 12,
    body: [
      P(
        "**Composition** means an object holds other objects and delegates work to them: a `Car` **has an** `Engine`. You can swap the engine (electric, petrol, a fake one for tests) without touching `Car`, and each class stays small.",
        "**Композиция** — объект содержит другие объекты и поручает им работу: `Car` **имеет** `Engine`. Двигатель можно заменить (электрический, бензиновый, поддельный для тестов), не трогая `Car`, и каждый класс остаётся небольшим.",
        "**კომპოზიცია** ნიშნავს, რომ ობიექტი სხვა ობიექტებს შეიცავს და სამუშაოს მათ ავალებს: `Car`-ს **აქვს** `Engine`. ძრავის შეცვლა შეიძლება (ელექტრო, ბენზინის, ყალბი ტესტებისთვის) `Car`-ის შეუხებლად და ყოველი კლასი პატარა რჩება.",
      ),
      VIZ("class", { classes: CAR, calls: [{ cls: "Car", method: "start" }, { cls: "Engine", method: "stop" }], caption: tr("The dashed diamond line is a has-a link: `Car.engine` refers to an `Engine` object.", "Пунктир с ромбом — связь «имеет»: `Car.engine` ссылается на объект `Engine`.", "წყვეტილი ხაზი რომბით „აქვს“ კავშირია: `Car.engine` `Engine` ობიექტზე მიუთითებს.") }),
      CODE(`
class Engine:
    def __init__(self, hp): self.hp, self.running = hp, False
    def start(self): self.running = True

class Car:
    def __init__(self, model, engine):
        self.model = model
        self.engine = engine        # injected: any object with start()
    def start(self):
        self.engine.start()          # delegate
        return f"{self.model} ready"

car = Car("Delica", Engine(150))
`),
      TIP(
        "\"Favour composition over inheritance\": inherit for true is-a relationships with shared behaviour; compose for everything else.",
        "«Предпочитайте композицию наследованию»: наследуйте для настоящих отношений «является» с общим поведением; в остальных случаях компонуйте.",
        "„კომპოზიცია მემკვიდრეობას ამჯობინეთ“: მემკვიდრეობა გამოიყენეთ ნამდვილი „არის“ ურთიერთობისთვის საერთო ქცევით; სხვა შემთხვევებში — კომპოზიცია.",
      ),
    ],
    exercises: [
      mcq(
        "composition-1",
        "beginner",
        tr("Which relationship should use composition rather than inheritance?", "Какое отношение лучше выразить композицией, а не наследованием?", "რომელი ურთიერთობა ჯობია კომპოზიციით გამოიხატოს და არა მემკვიდრეობით?"),
        [[tr("A `Student` and a `Person`", "`Student` и `Person`", "`Student` და `Person`")], [tr("A `Playlist` and its `Song`s", "`Playlist` и его `Song`", "`Playlist` და მისი `Song`-ები"), true], [tr("A `Circle` and a `Shape`", "`Circle` и `Shape`", "`Circle` და `Shape`")], [tr("A `Dog` and an `Animal`", "`Dog` и `Animal`", "`Dog` და `Animal`")]],
        [tr("Ask \"is a\" or \"has a\" for each pair.", "Задайте для каждой пары вопрос «является» или «имеет».", "ყოველ წყვილზე იკითხეთ „არის“ თუ „აქვს“.")],
        tr("A playlist **has** songs; it is not a kind of song. The other pairs are genuine is-a relationships.", "Плейлист **имеет** песни; он не разновидность песни. Остальные пары — настоящие отношения «является».", "პლეილისტს **აქვს** სიმღერები; ის სიმღერის სახეობა არ არის. დანარჩენი წყვილები ნამდვილი „არის“ ურთიერთობებია."),
      ),
      write(
        "composition-2",
        "advanced",
        tr("`Logger` writes through any `sink` object with a `write(line)` method. Write `Logger(sink)` with `log(level, msg)` that writes `\"LEVEL: msg\"` (level upper-cased), and `ListSink` that stores lines in `.lines`. `demo()` is given.", "`Logger` пишет через любой объект `sink` с методом `write(line)`. Напишите `Logger(sink)` с методом `log(level, msg)`, пишущим `\"LEVEL: msg\"` (уровень в верхнем регистре), и `ListSink`, хранящий строки в `.lines`. `demo()` дана.", "`Logger` წერს ნებისმიერი `sink` ობიექტით, რომელსაც `write(line)` მეთოდი აქვს. დაწერეთ `Logger(sink)` მეთოდით `log(level, msg)`, რომელიც წერს `\"LEVEL: msg\"`-ს (დონე დიდი ასოებით), და `ListSink`, რომელიც სტრიქონებს `.lines`-ში ინახავს. `demo()` მოცემულია."),
        {
          fn: "demo",
          starter: `class ListSink:\n    pass\n\n\nclass Logger:\n    pass\n\n\ndef demo():\n    sink = ListSink()\n    log = Logger(sink)\n    log.log("info", "started")\n    log.log("warn", "disk 91%")\n    return sink.lines`,
          tests: [["", "['INFO: started', 'WARN: disk 91%']"]],
          solution: `class ListSink:\n    def __init__(self):\n        self.lines = []\n\n    def write(self, line):\n        self.lines.append(line)\n\n\nclass Logger:\n    def __init__(self, sink):\n        self.sink = sink\n\n    def log(self, level, msg):\n        self.sink.write(f"{level.upper()}: {msg}")\n\n\ndef demo():\n    sink = ListSink()\n    log = Logger(sink)\n    log.log("info", "started")\n    log.log("warn", "disk 91%")\n    return sink.lines`,
        },
        [tr("`Logger` stores the sink in `__init__` and calls `self.sink.write(...)`.", "`Logger` сохраняет sink в `__init__` и вызывает `self.sink.write(...)`.", "`Logger` sink-ს `__init__`-ში ინახავს და იძახებს `self.sink.write(...)`-ს.")],
        tr("Swapping `ListSink` for a file or network sink needs no change in `Logger` — that is the power of composition with an injected dependency.", "Замена `ListSink` на файловый или сетевой sink не требует изменений в `Logger` — в этом сила композиции с внедрённой зависимостью.", "`ListSink`-ის ფაილის ან ქსელის sink-ით შეცვლა `Logger`-ში ცვლილებას არ საჭიროებს — ესაა ჩანერგილი დამოკიდებულებით კომპოზიციის ძალა."),
      ),
    ],
  },
  {
    id: "interfaces",
    area: "oop",
    title: tr("Interfaces and protocols", "Интерфейсы и протоколы", "ინტერფეისები და პროტოკოლები"),
    summary: tr("A contract of methods that any class can satisfy; in Python, ABCs and typing.Protocol.", "Контракт из методов, которому может соответствовать любой класс; в Python — ABC и typing.Protocol.", "მეთოდების კონტრაქტი, რომელსაც ნებისმიერი კლასი შეიძლება აკმაყოფილებდეს; Python-ში — ABC და typing.Protocol."),
    prereqs: ["abstraction"],
    minutes: 10,
    body: [
      P(
        "An **interface** is a promise: \"anything with these methods can be used here\". Java and C# have an `interface` keyword; Python expresses it with an ABC (explicit inheritance) or a `typing.Protocol` (structural: a class fits if it has the methods, no inheritance needed).",
        "**Интерфейс** — это обещание: «здесь можно использовать всё, у чего есть эти методы». В Java и C# есть ключевое слово `interface`; в Python это выражают через ABC (явное наследование) или `typing.Protocol` (структурно: класс подходит, если у него есть методы, наследование не нужно).",
        "**ინტერფეისი** დაპირებაა: „აქ შეიძლება ყველაფრის გამოყენება, რასაც ეს მეთოდები აქვს“. Java-სა და C#-ს `interface` საკვანძო სიტყვა აქვთ; Python-ში ამას ABC-ით (აშკარა მემკვიდრეობა) ან `typing.Protocol`-ით გამოხატავენ (სტრუქტურულად: კლასი შეესაბამება, თუ მეთოდები აქვს, მემკვიდრეობა საჭირო არ არის).",
      ),
      CODE(`
from typing import Protocol

class Sender(Protocol):
    def send(self, to: str, text: str) -> bool: ...

def remind_all(sender: Sender, people: list[str]) -> int:
    return sum(sender.send(p, "Exam tomorrow at 9:00") for p in people)

class FakeSender:                        # no inheritance needed
    def __init__(self): self.sent = []
    def send(self, to, text):
        self.sent.append(to); return True

print(remind_all(FakeSender(), ["ana", "gio"]))   # 2
`),
      P(
        "Coding against interfaces is what makes testing easy: production passes a real `SmsSender`, tests pass a `FakeSender`. A type checker such as mypy verifies the fit before running anything.",
        "Код, написанный под интерфейсы, легко тестировать: в продакшене передаётся настоящий `SmsSender`, в тестах — `FakeSender`. Проверщик типов вроде mypy проверяет соответствие до запуска.",
        "ინტერფეისებზე დაწერილი კოდი ადვილად იტესტება: წარმოებაში გადაეცემა ნამდვილი `SmsSender`, ტესტებში — `FakeSender`. ტიპების შემმოწმებელი, როგორიცაა mypy, შესაბამისობას გაშვებამდე ამოწმებს.",
      ),
    ],
    exercises: [
      mcq(
        "interfaces-1",
        "intermediate",
        tr("What is the key difference between an ABC and a `Protocol`?", "Ключевое отличие ABC от `Protocol`?", "რა არის მთავარი განსხვავება ABC-სა და `Protocol`-ს შორის?"),
        [
          [tr("A Protocol is matched by structure (having the methods); an ABC requires subclassing", "Protocol сопоставляется по структуре (наличию методов); ABC требует наследования", "Protocol სტრუქტურით ემთხვევა (მეთოდების ქონით); ABC მემკვიდრეობას მოითხოვს"), true],
          [tr("Protocols run faster", "Protocol работает быстрее", "Protocol უფრო სწრაფად მუშაობს")],
          [tr("ABCs cannot have abstract methods", "У ABC не может быть абстрактных методов", "ABC-ს აბსტრაქტული მეთოდები არ შეიძლება ჰქონდეს"), false, tr("Abstract methods are exactly what ABCs are for.", "Абстрактные методы — как раз то, для чего нужны ABC.", "აბსტრაქტული მეთოდები სწორედ ისაა, რისთვისაც ABC არსებობს.")],
          [tr("Protocols are checked at runtime by default", "Protocol по умолчанию проверяется во время выполнения", "Protocol ნაგულისხმევად შესრულებისას მოწმდება")],
        ],
        [tr("Look at `FakeSender` above: does it inherit from `Sender`?", "Посмотрите на `FakeSender`: наследует ли он `Sender`?", "შეხედეთ `FakeSender`-ს: იმემკვიდრებს ის `Sender`-ს?")],
        tr("Protocols use structural typing, checked by static tools; ABCs use nominal typing through inheritance.", "Protocol использует структурную типизацию, проверяемую статическими инструментами; ABC — номинальную через наследование.", "Protocol სტრუქტურულ ტიპიზაციას იყენებს, რომელსაც სტატიკური ხელსაწყოები ამოწმებს; ABC — ნომინალურს მემკვიდრეობით."),
      ),
      write(
        "interfaces-2",
        "intermediate",
        tr("Write `total_size(items)` that sums `item.size()` for any objects providing `size()`. `demo()` builds two different classes for you.", "Напишите `total_size(items)`, суммирующую `item.size()` для любых объектов с методом `size()`. `demo()` создаёт два разных класса.", "დაწერეთ `total_size(items)`, რომელიც აჯამებს `item.size()`-ს ნებისმიერი ობიექტისთვის, რომელსაც `size()` აქვს. `demo()` ორ სხვადასხვა კლასს ქმნის."),
        {
          fn: "demo",
          starter: `def total_size(items):\n    pass\n\n\nclass File:\n    def __init__(self, n): self.n = n\n    def size(self): return self.n\n\n\nclass Folder:\n    def __init__(self, children): self.children = children\n    def size(self): return total_size(self.children)\n\n\ndef demo():\n    tree = Folder([File(10), Folder([File(5), File(7)]), File(3)])\n    return total_size([tree, File(1)])`,
          tests: [["", "26"]],
          solution: `def total_size(items):\n    return sum(item.size() for item in items)\n\n\nclass File:\n    def __init__(self, n): self.n = n\n    def size(self): return self.n\n\n\nclass Folder:\n    def __init__(self, children): self.children = children\n    def size(self): return total_size(self.children)\n\n\ndef demo():\n    tree = Folder([File(10), Folder([File(5), File(7)]), File(3)])\n    return total_size([tree, File(1)])`,
          forbid: ["isinstance", "type"],
        },
        [tr("Do not check types — just call `size()`.", "Не проверяйте типы — просто вызывайте `size()`.", "ტიპებს ნუ შეამოწმებთ — უბრალოდ გამოიძახეთ `size()`.")],
        tr("Files and folders share the `size()` interface, so one function handles both — this is also the Composite pattern.", "Файлы и папки разделяют интерфейс `size()`, поэтому одна функция обрабатывает оба — это ещё и паттерн «Компоновщик».", "ფაილები და საქაღალდეები `size()` ინტერფეისს იზიარებენ, ამიტომ ერთი ფუნქცია ორივეს ამუშავებს — ეს ასევე „კომპოზიტის“ პატერნია."),
      ),
    ],
  },
  {
    id: "solid",
    area: "oop",
    title: tr("SOLID principles", "Принципы SOLID", "SOLID პრინციპები"),
    summary: tr("Five guidelines for classes that are easy to change: S, O, L, I, D.", "Пять правил для классов, которые легко менять: S, O, L, I, D.", "ხუთი წესი კლასებისთვის, რომლებიც ადვილად იცვლება: S, O, L, I, D."),
    prereqs: ["interfaces", "composition"],
    minutes: 16,
    body: [
      UL(
        tr("**S — Single responsibility**: a class should have one reason to change. A `Report` that computes numbers *and* renders PDF *and* emails it will change for three different reasons.", "**S — единственная ответственность**: у класса должна быть одна причина для изменения. `Report`, который считает цифры, *и* рендерит PDF, *и* отправляет почту, будет меняться по трём разным причинам.", "**S — ერთი პასუხისმგებლობა**: კლასს შეცვლის ერთი მიზეზი უნდა ჰქონდეს. `Report`, რომელიც რიცხვებს ითვლის, *და* PDF-ს ქმნის, *და* ფოსტას აგზავნის, სამი სხვადასხვა მიზეზით შეიცვლება."),
        tr("**O — Open/closed**: open for extension, closed for modification. Add a new `Shape` class instead of editing an `if` chain.", "**O — открытость/закрытость**: открыт для расширения, закрыт для изменения. Добавляйте новый класс `Shape`, а не правьте цепочку `if`.", "**O — ღიაობა/დახურულობა**: ღიაა გაფართოებისთვის, დახურულია შეცვლისთვის. დაამატეთ ახალი `Shape` კლასი `if`-ების ჯაჭვის შესწორების ნაცვლად."),
        tr("**L — Liskov substitution**: a subclass must work wherever its base class is expected. If `Square(Rect)` breaks code that sets width and height independently, the hierarchy is wrong.", "**L — подстановка Лисков**: подкласс должен работать везде, где ожидается базовый класс. Если `Square(Rect)` ломает код, который задаёт ширину и высоту независимо, иерархия неверна.", "**L — ლისკოვის ჩანაცვლება**: ქვეკლასი ყველგან უნდა მუშაობდეს, სადაც საბაზო კლასს ელიან. თუ `Square(Rect)` ამტვრევს კოდს, რომელიც სიგანესა და სიმაღლეს დამოუკიდებლად აყენებს, იერარქია არასწორია."),
        tr("**I — Interface segregation**: many small interfaces beat one fat one. A printer-only device should not have to implement `fax()`.", "**I — разделение интерфейсов**: много маленьких интерфейсов лучше одного толстого. Устройство, которое только печатает, не должно реализовывать `fax()`.", "**I — ინტერფეისების გამიჯვნა**: ბევრი პატარა ინტერფეისი ერთ მსუქანზე უკეთესია. მოწყობილობას, რომელიც მხოლოდ ბეჭდავს, `fax()` არ უნდა დასჭირდეს."),
        tr("**D — Dependency inversion**: depend on abstractions, not concrete classes. `OrderService` takes any `PaymentGateway`, not a hard-coded `StripeClient`.", "**D — инверсия зависимостей**: зависьте от абстракций, а не от конкретных классов. `OrderService` принимает любой `PaymentGateway`, а не жёстко зашитый `StripeClient`.", "**D — დამოკიდებულების ინვერსია**: დამოკიდებული იყავით აბსტრაქციებზე და არა კონკრეტულ კლასებზე. `OrderService` იღებს ნებისმიერ `PaymentGateway`-ს და არა მყარად ჩაწერილ `StripeClient`-ს."),
      ),
      CODE(`
# Before: one class, three reasons to change, hard-wired dependency
class Report:
    def build(self, rows): ...
    def to_pdf(self): ...
    def email(self): smtplib.SMTP("smtp.school.ge").send(...)

# After: small pieces, dependencies passed in
class ReportBuilder:
    def build(self, rows) -> dict: ...

class PdfRenderer:
    def render(self, report: dict) -> bytes: ...

class ReportService:
    def __init__(self, builder, renderer, mailer):   # D: abstractions in
        self.builder, self.renderer, self.mailer = builder, renderer, mailer
    def send(self, rows, to):
        self.mailer.send(to, self.renderer.render(self.builder.build(rows)))
`),
      TIP(
        "SOLID is a set of smells to notice, not rules to apply everywhere. Small scripts do not need five classes.",
        "SOLID — это набор признаков проблем, а не правила для применения везде. Маленьким скриптам не нужны пять классов.",
        "SOLID პრობლემების ნიშნების ნაკრებია და არა წესები, რომლებიც ყველგან უნდა გამოიყენოთ. პატარა სკრიპტებს ხუთი კლასი არ სჭირდება.",
      ),
    ],
    exercises: [
      mcq(
        "solid-1",
        "intermediate",
        tr("`Penguin(Bird)` raises an error in `fly()`, and code that loops over birds calling `fly()` crashes. Which principle is violated?", "`Penguin(Bird)` выбрасывает ошибку в `fly()`, и код, вызывающий `fly()` у всех птиц, падает. Какой принцип нарушен?", "`Penguin(Bird)` `fly()`-ში შეცდომას აგდებს და კოდი, რომელიც ყველა ფრინველზე `fly()`-ს იძახებს, ვარდება. რომელი პრინციპი ირღვევა?"),
        [[tr("Single responsibility", "Единственная ответственность", "ერთი პასუხისმგებლობა")], [tr("Liskov substitution", "Подстановка Лисков", "ლისკოვის ჩანაცვლება"), true], [tr("Interface segregation", "Разделение интерфейсов", "ინტერფეისების გამიჯვნა"), false, tr("Related (a `Flyer` interface would help), but the failure described is a subclass that cannot stand in for its base.", "Связано (интерфейс `Flyer` помог бы), но описан именно подкласс, который не может заменить базовый.", "დაკავშირებულია (`Flyer` ინტერფეისი დაეხმარებოდა), მაგრამ აღწერილია ქვეკლასი, რომელიც საბაზოს ვერ ჩაანაცვლებს.")], [tr("Dependency inversion", "Инверсия зависимостей", "დამოკიდებულების ინვერსია")]],
        [tr("Can a `Penguin` be used everywhere a `Bird` is expected?", "Можно ли использовать `Penguin` везде, где ожидается `Bird`?", "შეიძლება `Penguin`-ის გამოყენება ყველგან, სადაც `Bird`-ს ელიან?")],
        tr("A subclass that breaks its base's promises violates Liskov. Fix the model: not every bird flies, so `fly` belongs to a `FlyingBird` (or a `Flyer` interface).", "Подкласс, нарушающий обещания базового, нарушает Лисков. Исправьте модель: летают не все птицы, значит, `fly` принадлежит `FlyingBird` (или интерфейсу `Flyer`).", "ქვეკლასი, რომელიც საბაზოს დაპირებებს არღვევს, ლისკოვს არღვევს. გაასწორეთ მოდელი: ყველა ფრინველი არ დაფრინავს, ამიტომ `fly` `FlyingBird`-ს ეკუთვნის (ან `Flyer` ინტერფეისს)."),
      ),
      order(
        "solid-2",
        "advanced",
        tr("Refactor a 600-line `GodService` class safely. Order the steps.", "Безопасно отрефакторить класс `GodService` на 600 строк. Расположите шаги.", "600-სტრიქონიანი `GodService` კლასის უსაფრთხო რეფაქტორინგი. დაალაგეთ ნაბიჯები."),
        [
          tr("Write tests that pin down current behaviour", "Написать тесты, фиксирующие текущее поведение", "ტესტების დაწერა, რომლებიც მიმდინარე ქცევას აფიქსირებს"),
          tr("Group methods by the reason they would change", "Сгруппировать методы по причинам изменения", "მეთოდების დაჯგუფება შეცვლის მიზეზების მიხედვით"),
          tr("Extract one group into its own class and delegate to it", "Вынести одну группу в отдельный класс и делегировать ей", "ერთი ჯგუფის ცალკე კლასში გატანა და მისთვის დელეგირება"),
          tr("Run the tests; repeat for the next group", "Запустить тесты; повторить для следующей группы", "ტესტების გაშვება; გამეორება შემდეგი ჯგუფისთვის"),
          tr("Inject the new classes through the constructor", "Внедрить новые классы через конструктор", "ახალი კლასების ჩანერგვა კონსტრუქტორით"),
        ],
        [tr("Safety net first.", "Сначала страховочная сетка.", "ჯერ უსაფრთხოების ბადე.")],
        tr("Tests first, then small extractions verified one at a time, and finally dependency injection so pieces can be swapped.", "Сначала тесты, затем небольшие выносы с проверкой по одному и в конце внедрение зависимостей, чтобы части можно было заменять.", "ჯერ ტესტები, შემდეგ პატარა გატანები თითო-თითოდ შემოწმებით და ბოლოს დამოკიდებულებების ჩანერგვა, რომ ნაწილების შეცვლა შეიძლებოდეს."),
      ),
    ],
  },
  {
    id: "patterns",
    area: "oop",
    title: tr("Design patterns", "Паттерны проектирования", "დაპროექტების პატერნები"),
    summary: tr("Named, proven solutions: Strategy, Observer, Factory, Adapter, Decorator, Singleton.", "Именованные проверенные решения: Стратегия, Наблюдатель, Фабрика, Адаптер, Декоратор, Одиночка.", "სახელდებული, გამოცდილი გადაწყვეტები: სტრატეგია, დამკვირვებელი, ქარხანა, ადაპტერი, დეკორატორი, სინგლტონი."),
    prereqs: ["solid"],
    minutes: 18,
    body: [
      P(
        "A **design pattern** is a reusable shape of solution with a name, so a team can say \"use a Strategy here\" instead of explaining from scratch. Patterns are vocabulary, not goals.",
        "**Паттерн проектирования** — повторно используемая форма решения с именем, чтобы команда могла сказать «здесь нужна Стратегия», а не объяснять с нуля. Паттерны — словарь, а не цель.",
        "**დაპროექტების პატერნი** გადაწყვეტის ხელახლა გამოსაყენებელი ფორმაა სახელით, რომ გუნდმა თქვას „აქ სტრატეგია გამოიყენე“ და არა ყველაფერი თავიდან ახსნას. პატერნები ლექსიკონია და არა მიზანი.",
      ),
      H("Strategy", "Стратегия", "სტრატეგია"),
      P(
        "Swap an algorithm at runtime by passing it in. In Python a function often is the strategy.",
        "Меняйте алгоритм во время работы, передавая его извне. В Python стратегией часто бывает просто функция.",
        "ალგორითმის შეცვლა მუშაობისას, გარედან გადაცემით. Python-ში სტრატეგია ხშირად უბრალოდ ფუნქციაა.",
      ),
      CODE(`
def by_price(p): return p["price"]
def by_rating(p): return -p["rating"]

def rank(products, strategy=by_price):
    return sorted(products, key=strategy)
`),
      H("Observer", "Наблюдатель", "დამკვირვებელი"),
      CODE(`
class EventBus:
    def __init__(self): self._subs = {}
    def on(self, event, fn): self._subs.setdefault(event, []).append(fn)
    def emit(self, event, data):
        for fn in self._subs.get(event, []):
            fn(data)

bus = EventBus()
bus.on("grade_posted", lambda g: print("email parent", g))
bus.on("grade_posted", lambda g: print("update dashboard", g))
bus.emit("grade_posted", {"student": "Ana", "grade": 9})
`),
      UL(
        tr("**Factory**: one place decides which class to create (`make_shape(\"circle\", r=2)`).", "**Фабрика**: одно место решает, какой класс создать (`make_shape(\"circle\", r=2)`).", "**ქარხანა**: ერთი ადგილი წყვეტს, რომელი კლასი შეიქმნას (`make_shape(\"circle\", r=2)`)."),
        tr("**Adapter**: wrap an object with the wrong interface so it fits the expected one.", "**Адаптер**: обернуть объект с неподходящим интерфейсом, чтобы он подошёл к ожидаемому.", "**ადაპტერი**: არასწორი ინტერფეისის მქონე ობიექტის შეფუთვა, რომ მოსალოდნელს მოერგოს."),
        tr("**Decorator**: add behaviour around a function or object without changing it (Python's `@decorator` syntax).", "**Декоратор**: добавить поведение вокруг функции или объекта, не меняя его (синтаксис `@decorator` в Python).", "**დეკორატორი**: ფუნქციის ან ობიექტის ირგვლივ ქცევის დამატება მისი შეუცვლელად (Python-ის `@decorator` სინტაქსი)."),
        tr("**Singleton**: exactly one instance. In Python a module-level object already is one; reach for it rarely — it is global state in disguise.", "**Одиночка**: ровно один экземпляр. В Python объект уровня модуля уже им является; прибегайте к нему редко — это замаскированное глобальное состояние.", "**სინგლტონი**: ზუსტად ერთი ეგზემპლარი. Python-ში მოდულის დონის ობიექტი უკვე ასეთია; იშვიათად მიმართეთ — ეს შენიღბული გლობალური მდგომარეობაა."),
      ),
    ],
    exercises: [
      mcq(
        "patterns-1",
        "intermediate",
        tr("When a student submits homework, the teacher, the parent app and the gradebook must all react, and more listeners will be added later. Which pattern fits?", "Когда ученик сдаёт домашнюю работу, должны отреагировать учитель, приложение родителей и журнал, а позже добавятся новые слушатели. Какой паттерн подходит?", "როცა მოსწავლე საშინაო დავალებას აბარებს, უნდა რეაგირებდნენ მასწავლებელი, მშობლის აპლიკაცია და ჟურნალი, მოგვიანებით კი ახალი მსმენელები დაემატება. რომელი პატერნი ერგება?"),
        [[tr("Singleton", "Одиночка", "სინგლტონი")], [tr("Observer", "Наблюдатель", "დამკვირვებელი"), true], [tr("Adapter", "Адаптер", "ადაპტერი"), false, tr("Adapter converts one interface to another; here the problem is notifying many listeners.", "Адаптер превращает один интерфейс в другой; здесь задача — оповестить многих слушателей.", "ადაპტერი ერთ ინტერფეისს მეორედ აქცევს; აქ ამოცანა ბევრი მსმენელის შეტყობინებაა.")], [tr("Factory", "Фабрика", "ქარხანა")]],
        [tr("One event, many independent reactions.", "Одно событие — много независимых реакций.", "ერთი მოვლენა — ბევრი დამოუკიდებელი რეაქცია.")],
        tr("Observer decouples the event source from its listeners: new listeners subscribe without the source changing.", "Наблюдатель отделяет источник события от слушателей: новые подписываются без изменения источника.", "დამკვირვებელი მოვლენის წყაროს მსმენელებისგან გამოყოფს: ახლები წყაროს შეუცვლელად იწერებიან."),
      ),
      write(
        "patterns-2",
        "expert",
        tr("Write a decorator `retry(times)` that calls the wrapped function up to `times` times while it raises `ValueError`, returning the first success, and re-raising the last error otherwise. `demo(fail_count, times)` is given.", "Напишите декоратор `retry(times)`, вызывающий функцию до `times` раз, пока она выбрасывает `ValueError`, и возвращающий первый успех, а иначе повторно выбрасывающий последнюю ошибку. `demo(fail_count, times)` дана.", "დაწერეთ დეკორატორი `retry(times)`, რომელიც შეფუთულ ფუნქციას `times`-ჯერამდე იძახებს, სანამ ის `ValueError`-ს აგდებს, აბრუნებს პირველ წარმატებას, სხვა შემთხვევაში კი ბოლო შეცდომას ხელახლა აგდებს. `demo(fail_count, times)` მოცემულია."),
        {
          fn: "demo",
          starter: `def retry(times):\n    pass\n\n\ndef demo(fail_count, times):\n    calls = []\n\n    @retry(times)\n    def flaky():\n        calls.append(1)\n        if len(calls) <= fail_count:\n            raise ValueError("not yet")\n        return "ok"\n\n    try:\n        return [flaky(), len(calls)]\n    except ValueError:\n        return ["failed", len(calls)]`,
          tests: [["2, 3", "['ok', 3]"], ["0, 1", "['ok', 1]"], ["3, 3", "['failed', 3]"], ["5, 2", "['failed', 2]"]],
          solution: `import functools\n\n\ndef retry(times):\n    def wrap(fn):\n        @functools.wraps(fn)\n        def inner(*args, **kwargs):\n            last = None\n            for _ in range(times):\n                try:\n                    return fn(*args, **kwargs)\n                except ValueError as e:\n                    last = e\n            raise last\n        return inner\n    return wrap\n\n\ndef demo(fail_count, times):\n    calls = []\n\n    @retry(times)\n    def flaky():\n        calls.append(1)\n        if len(calls) <= fail_count:\n            raise ValueError("not yet")\n        return "ok"\n\n    try:\n        return [flaky(), len(calls)]\n    except ValueError:\n        return ["failed", len(calls)]`,
        },
        [tr("A decorator with arguments is three nested functions: `retry(times)` → `wrap(fn)` → `inner(*args)`.", "Декоратор с аргументами — три вложенные функции: `retry(times)` → `wrap(fn)` → `inner(*args)`.", "არგუმენტებიანი დეკორატორი სამი ჩადგმული ფუნქციაა: `retry(times)` → `wrap(fn)` → `inner(*args)`."), tr("Remember the last exception and `raise` it after the loop.", "Запомните последнее исключение и выбросьте его после цикла.", "დაიმახსოვრეთ ბოლო გამონაკლისი და ციკლის შემდეგ გამოაგდეთ.")],
        tr("The decorator adds retry behaviour around any function without touching its body — the Decorator pattern in Python's own syntax.", "Декоратор добавляет повторы вокруг любой функции, не трогая её тело, — паттерн «Декоратор» в собственном синтаксисе Python.", "დეკორატორი ნებისმიერ ფუნქციას განმეორების ქცევას უმატებს მისი სხეულის შეუხებლად — „დეკორატორის“ პატერნი Python-ის საკუთარ სინტაქსში."),
      ),
    ],
  },
];

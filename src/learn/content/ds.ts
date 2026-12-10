import type { Topic } from "../types";
import { bug, CMP, CODE, CX, fill, mcq, order, P, predict, RUN, TIP, tr, UL, VIZ, WARN, write } from "./dsl";

const OP = {
  access: tr("Access by index", "Доступ по индексу", "წვდომა ინდექსით"),
  search: tr("Search for a value", "Поиск значения", "მნიშვნელობის ძებნა"),
  insertEnd: tr("Insert at the end", "Вставка в конец", "ბოლოში ჩასმა"),
  insertFront: tr("Insert at the front", "Вставка в начало", "დასაწყისში ჩასმა"),
  remove: tr("Remove", "Удаление", "წაშლა"),
  insert: tr("Insert", "Вставка", "ჩასმა"),
  lookup: tr("Lookup", "Поиск", "მოძებნა"),
  push: tr("Push / pop", "Push / pop", "Push / pop"),
  peek: tr("Peek the top", "Посмотреть вершину", "წვეროს ნახვა"),
};

export const DS: Topic[] = [
  {
    id: "arrays",
    area: "ds",
    title: tr("Arrays", "Массивы", "მასივები"),
    summary: tr("Items side by side in memory: instant access by index, slow inserts in the middle.", "Элементы подряд в памяти: мгновенный доступ по индексу, медленная вставка в середину.", "ელემენტები მეხსიერებაში გვერდიგვერდ: მყისიერი წვდომა ინდექსით, ნელი ჩასმა შუაში."),
    prereqs: ["loops"],
    minutes: 12,
    body: [
      P(
        "An **array** stores items in one continuous block of memory. Because every slot has the same size, the address of item `i` is `start + i × size`: reading `a[i]` takes the same time whether the array has ten items or ten million — **O(1)**.",
        "**Массив** хранит элементы в одном непрерывном блоке памяти. Все ячейки одного размера, поэтому адрес элемента `i` равен `начало + i × размер`: чтение `a[i]` занимает одинаковое время для десяти и для десяти миллионов элементов — **O(1)**.",
        "**მასივი** ელემენტებს მეხსიერების ერთ უწყვეტ ბლოკში ინახავს. ყველა უჯრა ერთი ზომისაა, ამიტომ `i` ელემენტის მისამართია `დასაწყისი + i × ზომა`: `a[i]`-ის წაკითხვას ერთნაირი დრო სჭირდება ათი და ათი მილიონი ელემენტისთვის — **O(1)**.",
      ),
      P(
        "The price is paid when the shape changes: inserting at position 0 shifts every item one slot right, which is **O(n)**. Click cells below to insert and delete, and count the moves.",
        "Цена платится при изменении формы: вставка в позицию 0 сдвигает каждый элемент на одну ячейку вправо — это **O(n)**. Нажимайте на ячейки ниже, вставляйте и удаляйте и считайте перемещения.",
        "ფასი ფორმის შეცვლისას გადაიხდება: 0 პოზიციაზე ჩასმა ყოველ ელემენტს ერთი უჯრით მარჯვნივ წევს — ეს **O(n)**-ია. დააჭირეთ ქვემოთ უჯრებს, ჩასვით და წაშალეთ და დაითვალეთ გადაადგილებები.",
      ),
      VIZ("ds:array"),
      CX([OP.access, "O(1)"], [OP.search, "O(n)"], [OP.insertEnd, "O(1)*"], [OP.insertFront, "O(n)"], [OP.remove, "O(n)"]),
      TIP(
        "Python's `list` is a dynamic array of references. Appending is cheap; `insert(0, x)` and `pop(0)` are not — use `collections.deque` for a queue.",
        "`list` в Python — динамический массив ссылок. Добавление в конец дешёвое; `insert(0, x)` и `pop(0)` — нет; для очереди используйте `collections.deque`.",
        "Python-ის `list` მითითებების დინამიკური მასივია. ბოლოში დამატება იაფია; `insert(0, x)` და `pop(0)` — არა; რიგისთვის გამოიყენეთ `collections.deque`.",
      ),
    ],
    exercises: [
      mcq(
        "arrays-1",
        "beginner",
        tr("Why is `a[500000]` as fast as `a[0]`?", "Почему `a[500000]` так же быстро, как `a[0]`?", "რატომ არის `a[500000]` ისეთივე სწრაფი, როგორც `a[0]`?"),
        [
          [tr("The address is computed directly from the index", "Адрес вычисляется прямо из индекса", "მისამართი პირდაპირ ინდექსიდან გამოითვლება"), true],
          [tr("Python caches recent indexes", "Python кеширует недавние индексы", "Python ბოლო ინდექსებს ქეშავს")],
          [tr("The array is searched with binary search", "Массив просматривается двоичным поиском", "მასივში ორობითი ძებნით ეძებს"), false, tr("No search happens at all: indexing is arithmetic.", "Поиска вообще нет: индексация — это арифметика.", "ძებნა საერთოდ არ ხდება: ინდექსაცია არითმეტიკაა.")],
          [tr("It is not; large indexes are slower", "Это не так; большие индексы медленнее", "ასე არ არის; დიდი ინდექსები უფრო ნელია")],
        ],
        [tr("Every slot has the same size.", "Все ячейки одного размера.", "ყველა უჯრა ერთი ზომისაა.")],
        tr("`start + i × size` is one multiplication and one addition, independent of `i` and of the array's length.", "`начало + i × размер` — одно умножение и одно сложение, независимо от `i` и длины массива.", "`დასაწყისი + i × ზომა` ერთი გამრავლება და ერთი შეკრებაა, `i`-სა და მასივის სიგრძისგან დამოუკიდებლად."),
      ),
      write(
        "arrays-2",
        "intermediate",
        tr("Write `rotate(a, k)` that returns the list rotated right by `k` (k may exceed the length). `rotate([1,2,3,4,5], 2)` → `[4,5,1,2,3]`.", "Напишите `rotate(a, k)`, возвращающую список, сдвинутый вправо на `k` (k может быть больше длины). `rotate([1,2,3,4,5], 2)` → `[4,5,1,2,3]`.", "დაწერეთ `rotate(a, k)`, რომელიც აბრუნებს `k`-ით მარჯვნივ წაძრულ სიას (k შეიძლება სიგრძეზე მეტი იყოს). `rotate([1,2,3,4,5], 2)` → `[4,5,1,2,3]`."),
        {
          fn: "rotate",
          starter: "def rotate(a, k):\n    pass",
          tests: [["[1, 2, 3, 4, 5], 2", "[4, 5, 1, 2, 3]"], ["[1, 2, 3], 3", "[1, 2, 3]"], ["[1, 2, 3], 7", "[3, 1, 2]"], ["[], 4", "[]"]],
          solution: "def rotate(a, k):\n    if not a:\n        return []\n    k %= len(a)\n    return a[-k:] + a[:-k] if k else a[:]",
        },
        [tr("Rotating by `len(a)` changes nothing, so reduce `k` with `%`.", "Сдвиг на `len(a)` ничего не меняет, поэтому сократите `k` через `%`.", "`len(a)`-ით წაძვრა არაფერს ცვლის, ამიტომ შეამცირეთ `k` `%`-ით."), tr("Watch out for the empty list and for `k == 0`: `a[-0:]` is the whole list.", "Осторожно с пустым списком и `k == 0`: `a[-0:]` — весь список.", "ფრთხილად ცარიელ სიასთან და `k == 0`-თან: `a[-0:]` მთელი სიაა.")],
        tr("Two slices build the answer in O(n). The `k %= len(a)` step handles large k, and the guard avoids division by zero.", "Два среза строят ответ за O(n). Шаг `k %= len(a)` обрабатывает большие k, а проверка защищает от деления на ноль.", "ორი ჭრილი პასუხს O(n)-ში აგებს. `k %= len(a)` დიდ k-ს ამუშავებს, შემოწმება კი ნულზე გაყოფისგან იცავს."),
      ),
    ],
  },
  {
    id: "dynamic-arrays",
    area: "ds",
    title: tr("Dynamic arrays", "Динамические массивы", "დინამიკური მასივები"),
    summary: tr("Arrays that grow by doubling their capacity, so appends cost O(1) on average.", "Массивы, растущие удвоением ёмкости, поэтому добавление в среднем стоит O(1).", "მასივები, რომლებიც ტევადობის გაორმაგებით იზრდება, ამიტომ დამატება საშუალოდ O(1) ღირს."),
    prereqs: ["arrays"],
    minutes: 10,
    body: [
      P(
        "A fixed array cannot grow. A **dynamic array** (Python `list`, Java `ArrayList`, C++ `vector`) keeps spare **capacity**. When it fills up, it allocates a block twice as large and copies everything over.",
        "Обычный массив не может расти. **Динамический массив** (`list` в Python, `ArrayList` в Java, `vector` в C++) держит запасную **ёмкость**. Когда она заканчивается, он выделяет блок вдвое больше и копирует туда всё.",
        "ფიქსირებული მასივი ვერ იზრდება. **დინამიკური მასივი** (Python-ის `list`, Java-ს `ArrayList`, C++-ის `vector`) სათადარიგო **ტევადობას** ინახავს. როცა ივსება, ორჯერ დიდ ბლოკს გამოყოფს და ყველაფერს იქ აკოპირებს.",
      ),
      VIZ("ds:dynarray", { caption: tr("Append until the array is full and watch the copy. Most appends cost 1; a few cost n.", "Добавляйте, пока массив не заполнится, и посмотрите на копирование. Большинство добавлений стоит 1, редкие — n.", "დაამატეთ, სანამ მასივი არ შეივსება, და უყურეთ კოპირებას. დამატებათა უმეტესობა 1 ღირს, იშვიათი — n.") }),
      P(
        "A copy of n items is expensive, but it happens only after n cheap appends. Spread over them, each append costs a constant amount: this is **amortized O(1)**. Growing by a fixed step (say +10) instead of doubling would make appends O(n) on average.",
        "Копирование n элементов дорого, но происходит только после n дешёвых добавлений. Если разделить стоимость между ними, каждое добавление стоит константу — это **амортизированное O(1)**. Рост на фиксированный шаг (скажем, +10) вместо удвоения сделал бы добавление в среднем O(n).",
        "n ელემენტის კოპირება ძვირია, მაგრამ ხდება მხოლოდ n იაფი დამატების შემდეგ. თუ ღირებულებას მათ შორის გავანაწილებთ, ყოველი დამატება მუდმივი ღირს — ეს **ამორტიზებული O(1)**-ია. ფიქსირებული ნაბიჯით ზრდა (მაგ. +10) გაორმაგების ნაცვლად დამატებას საშუალოდ O(n)-ად აქცევდა.",
      ),
      CX([tr("Append (amortized)", "Добавление (амортиз.)", "დამატება (ამორტიზ.)"), "O(1)"], [tr("Append (single worst)", "Добавление (худшее одно)", "დამატება (ერთი უარესი)"), "O(n)"], [OP.access, "O(1)"], [OP.insertFront, "O(n)"]),
    ],
    exercises: [
      mcq(
        "dynamic-arrays-1",
        "intermediate",
        tr("A dynamic array grows by adding 100 slots each time it is full. What is the total cost of n appends?", "Динамический массив растёт на 100 ячеек каждый раз, когда заполнен. Какова общая стоимость n добавлений?", "დინამიკური მასივი ყოველ შევსებაზე 100 უჯრით იზრდება. რა ღირს სულ n დამატება?"),
        [["O(n)", false, tr("That is the doubling strategy. Here copies happen every 100 appends and grow longer each time.", "Это стратегия удвоения. Здесь копирования идут каждые 100 добавлений и всё длиннее.", "ეს გაორმაგების სტრატეგიაა. აქ კოპირება ყოველ 100 დამატებაზე ხდება და სულ უფრო გრძელდება.")], ["O(n log n)"], ["O(n²)", true], ["O(1)"]],
        [tr("Copies happen at sizes 100, 200, 300, … How many, and how long is each?", "Копирования на размерах 100, 200, 300, … Сколько их и какой длины каждое?", "კოპირება ხდება ზომებზე 100, 200, 300, … რამდენია და რა სიგრძისაა თითოეული?")],
        tr("About n/100 copies of average length n/2 give ~n²/200 moves: quadratic. Doubling keeps the total under 2n.", "Около n/100 копирований средней длины n/2 дают ~n²/200 перемещений: квадратично. Удвоение держит сумму меньше 2n.", "დაახლოებით n/100 კოპირება საშუალო სიგრძით n/2 იძლევა ~n²/200 გადაადგილებას: კვადრატულია. გაორმაგება ჯამს 2n-ზე ნაკლებად ინარჩუნებს."),
      ),
      write(
        "dynamic-arrays-2",
        "advanced",
        tr("Simulate a doubling array starting with capacity 1. Write `copies(n)` returning how many element copies happen during n appends.", "Смоделируйте удваивающийся массив с начальной ёмкостью 1. Напишите `copies(n)`, возвращающую число копирований элементов за n добавлений.", "მოახდინეთ გაორმაგებადი მასივის სიმულაცია საწყისი ტევადობით 1. დაწერეთ `copies(n)`, რომელიც n დამატებისას ელემენტების კოპირებათა რაოდენობას აბრუნებს."),
        {
          fn: "copies",
          starter: "def copies(n):\n    pass",
          tests: [["1", "0"], ["2", "1"], ["5", "7"], ["9", "15"], ["1000", "1023"]],
          solution: "def copies(n):\n    cap, size, moved = 1, 0, 0\n    for _ in range(n):\n        if size == cap:\n            moved += size\n            cap *= 2\n        size += 1\n    return moved",
        },
        [tr("Keep `cap` and `size`. When `size == cap` before an append, copy `size` items and double `cap`.", "Храните `cap` и `size`. Когда перед добавлением `size == cap`, скопируйте `size` элементов и удвойте `cap`.", "შეინახეთ `cap` და `size`. როცა დამატებამდე `size == cap`, დააკოპირეთ `size` ელემენტი და გააორმაგეთ `cap`.")],
        tr("The copies are 1 + 2 + 4 + … which is always less than 2n — the reason appends are amortized O(1).", "Копирования 1 + 2 + 4 + … всегда меньше 2n — поэтому добавление амортизированно O(1).", "კოპირებები 1 + 2 + 4 + … ყოველთვის 2n-ზე ნაკლებია — ამიტომაა დამატება ამორტიზებულად O(1)."),
      ),
    ],
  },
  {
    id: "linked-lists",
    area: "ds",
    title: tr("Linked lists", "Связные списки", "დაკავშირებული სიები"),
    summary: tr("Nodes connected by pointers: O(1) insert at a known spot, O(n) to find anything.", "Узлы, связанные указателями: вставка в известное место за O(1), поиск за O(n).", "მიმთითებლებით დაკავშირებული კვანძები: ცნობილ ადგილას ჩასმა O(1), ძებნა O(n)."),
    prereqs: ["arrays", "classes"],
    minutes: 14,
    body: [
      P(
        "A **linked list** is a chain of **nodes**; each holds a value and a reference to the next node. Nodes can live anywhere in memory. Inserting after a node you already hold is just two pointer changes — **O(1)** — but reaching the k-th node means walking k steps.",
        "**Связный список** — цепочка **узлов**; каждый хранит значение и ссылку на следующий узел. Узлы могут лежать где угодно в памяти. Вставка после уже известного узла — всего две смены указателей, **O(1)**, но чтобы добраться до k-го узла, нужно пройти k шагов.",
        "**დაკავშირებული სია** **კვანძების** ჯაჭვია; თითოეული ინახავს მნიშვნელობას და მითითებას შემდეგ კვანძზე. კვანძები მეხსიერებაში სადმე შეიძლება იყოს. უკვე ცნობილი კვანძის შემდეგ ჩასმა მხოლოდ ორი მიმთითებლის შეცვლაა — **O(1)**, მაგრამ k-ე კვანძამდე მისასვლელად k ნაბიჯია საჭირო.",
      ),
      VIZ("ds:linked"),
      RUN(`
class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

head = Node(1, Node(2, Node(3)))
head = Node(0, head)        # push front: O(1)

node, values = head, []
while node:                  # walk: O(n)
    values.append(node.value)
    node = node.next
print(values)
`),
      CMP(
        [tr("Operation", "Операция", "ოპერაცია"), tr("Array", "Массив", "მასივი"), tr("Linked list", "Связный список", "დაკავშირებული სია")],
        [OP.access, tr("O(1)", "O(1)", "O(1)"), tr("O(n)", "O(n)", "O(n)")],
        [OP.insertFront, tr("O(n)", "O(n)", "O(n)"), tr("O(1)", "O(1)", "O(1)")],
        [tr("Memory locality", "Локальность памяти", "მეხსიერების ლოკალურობა"), tr("Excellent (cache-friendly)", "Отличная (дружит с кешем)", "შესანიშნავი (ქეშისთვის მოსახერხებელი)"), tr("Poor (pointer chasing)", "Плохая (прыжки по указателям)", "ცუდი (მიმთითებლებზე ხტომა)")],
      ),
      WARN(
        "Linked lists look fast on paper but are often slower than arrays in practice because the CPU cache loves contiguous memory. Use them when you really insert and delete in the middle through held references (LRU caches, schedulers).",
        "На бумаге связные списки быстрые, но на практике часто медленнее массивов: кеш процессора любит непрерывную память. Используйте их, когда действительно вставляете и удаляете в середине через сохранённые ссылки (LRU-кеши, планировщики).",
        "ქაღალდზე დაკავშირებული სიები სწრაფია, მაგრამ პრაქტიკაში ხშირად მასივებზე ნელია: პროცესორის ქეშს უწყვეტი მეხსიერება უყვარს. გამოიყენეთ, როცა მართლა შუაში ჩასვამთ და წაშლით შენახული მითითებებით (LRU ქეშები, დამგეგმავები).",
      ),
    ],
    exercises: [
      bug(
        "linked-lists-1",
        "intermediate",
        tr("This should reverse a linked list but loses all nodes after the first. Which line is wrong?", "Код должен разворачивать связный список, но теряет все узлы после первого. Какая строка ошибочна?", "კოდმა უნდა შეაბრუნოს დაკავშირებული სია, მაგრამ პირველის შემდეგ ყველა კვანძს კარგავს. რომელი სტრიქონია მცდარი?"),
        `
def reverse(head):
    prev = None
    node = head
    while node:
        node.next = prev
        nxt = node.next
        prev = node
        node = nxt
    return prev
`,
        5,
        [tr("Which pointer must be saved before it is overwritten?", "Какой указатель нужно сохранить до того, как его перезапишут?", "რომელი მიმთითებელი უნდა შეინახოს გადაწერამდე?")],
        tr("`node.next` is overwritten on line 5 before being saved on line 6, so `nxt` is `prev` and the walk stops. Save `nxt = node.next` first.", "`node.next` перезаписывается в строке 5 до сохранения в строке 6, поэтому `nxt` равен `prev` и обход обрывается. Сначала сохраните `nxt = node.next`.", "`node.next` მე-5 სტრიქონზე გადაიწერება მე-6-ზე შენახვამდე, ამიტომ `nxt` `prev`-ის ტოლია და სვლა წყდება. ჯერ შეინახეთ `nxt = node.next`."),
        { 6: tr("This line is fine by itself — but by now `node.next` has already been changed.", "Сама строка верна — но к этому моменту `node.next` уже изменён.", "სტრიქონი თავისთავად სწორია — მაგრამ ამ დროს `node.next` უკვე შეცვლილია.") },
      ),
      write(
        "linked-lists-2",
        "advanced",
        tr("Write `middle(values)`: build a linked list from the list, then find the middle node in one pass with a slow and a fast pointer. For even length return the second middle.", "Напишите `middle(values)`: постройте связный список, затем найдите средний узел за один проход медленным и быстрым указателями. При чётной длине верните второй средний.", "დაწერეთ `middle(values)`: ააგეთ დაკავშირებული სია, შემდეგ ერთი გავლით იპოვეთ შუა კვანძი ნელი და სწრაფი მიმთითებლებით. ლუწი სიგრძისას დააბრუნეთ მეორე შუა."),
        {
          fn: "middle",
          starter: "class Node:\n    def __init__(self, value, next=None):\n        self.value, self.next = value, next\n\n\ndef middle(values):\n    head = None\n    for v in reversed(values):\n        head = Node(v, head)\n    # your code: return the middle value\n    pass",
          tests: [["[1, 2, 3, 4, 5]", "3"], ["[1, 2, 3, 4]", "3"], ["[7]", "7"], ["[1, 2]", "2"]],
          solution: "class Node:\n    def __init__(self, value, next=None):\n        self.value, self.next = value, next\n\n\ndef middle(values):\n    head = None\n    for v in reversed(values):\n        head = Node(v, head)\n    slow = fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n    return slow.value",
          forbid: ["len"],
        },
        [tr("Move `slow` one step and `fast` two steps per loop.", "Двигайте `slow` на один шаг, а `fast` на два за итерацию.", "ყოველ იტერაციაზე `slow` ერთი ნაბიჯით გადაადგილეთ, `fast` — ორით."), tr("Stop when `fast` or `fast.next` is `None`.", "Остановитесь, когда `fast` или `fast.next` равны `None`.", "გაჩერდით, როცა `fast` ან `fast.next` `None`-ია.")],
        tr("When the fast pointer reaches the end, the slow one has covered half the distance. The same trick detects cycles (Floyd's algorithm).", "Когда быстрый указатель доходит до конца, медленный проходит половину пути. Тот же приём находит циклы (алгоритм Флойда).", "როცა სწრაფი მიმთითებელი ბოლოს აღწევს, ნელს ნახევარი გზა აქვს გავლილი. იგივე ხერხი ციკლებს პოულობს (ფლოიდის ალგორითმი)."),
      ),
    ],
  },
  {
    id: "stacks",
    area: "ds",
    title: tr("Stacks", "Стеки", "სტეკები"),
    summary: tr("Last in, first out: undo history, the call stack, matching brackets.", "Последним пришёл — первым ушёл: история отмены, стек вызовов, проверка скобок.", "ბოლოს შემოსული პირველი გადის: გაუქმების ისტორია, გამოძახებების სტეკი, ფრჩხილების შემოწმება."),
    prereqs: ["arrays"],
    minutes: 10,
    body: [
      P(
        "A **stack** allows two operations: **push** an item on top and **pop** the top item. The last item in is the first out (**LIFO**). Your browser's back button, an editor's undo and Python's own call stack all work this way.",
        "**Стек** допускает две операции: **push** кладёт элемент наверх, **pop** снимает верхний. Последний вошедший выходит первым (**LIFO**). Кнопка «назад» браузера, отмена в редакторе и стек вызовов самого Python работают так.",
        "**სტეკი** ორ ოპერაციას უშვებს: **push** ელემენტს ზემოთ დებს, **pop** ზედას იღებს. ბოლოს შემოსული პირველი გადის (**LIFO**). ბრაუზერის „უკან“ ღილაკი, რედაქტორის გაუქმება და თავად Python-ის გამოძახებების სტეკი ასე მუშაობს.",
      ),
      VIZ("ds:stack"),
      RUN(`
def balanced(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack

print(balanced("{[()]}"), balanced("(]"))
`, tr("Every closing bracket must match the most recent unmatched opening one — exactly what the top of a stack holds.", "Каждая закрывающая скобка должна соответствовать последней незакрытой открывающей — ровно тому, что лежит на вершине стека.", "ყოველი დამხურავი ფრჩხილი ბოლო დაუხურავ გამხსნელს უნდა შეესაბამებოდეს — ზუსტად იმას, რაც სტეკის წვეროზეა.")),
      CX([OP.push, "O(1)"], [OP.peek, "O(1)"], [OP.search, "O(n)"]),
    ],
    exercises: [
      predict(
        "stacks-1",
        "beginner",
        tr("What does this print?", "Что напечатает код?", "რას დაბეჭდავს კოდი?"),
        `
s = []
for x in [1, 2, 3]:
    s.append(x)
s.pop()
s.append(4)
print(s.pop(), s.pop())
`,
        [["4 2", true], ["4 3"], ["1 2", false, tr("That is queue order (first in, first out).", "Это порядок очереди (первым пришёл — первым ушёл).", "ეს რიგის წესრიგია (პირველი შემოსული პირველი გადის).")], ["3 4"]],
        [tr("Write the stack after each line.", "Запишите стек после каждой строки.", "ჩაწერეთ სტეკი ყოველი სტრიქონის შემდეგ.")],
        tr("[1,2,3] → pop 3 → [1,2] → push 4 → [1,2,4]; pops give 4 then 2.", "[1,2,3] → pop 3 → [1,2] → push 4 → [1,2,4]; pop даёт 4, затем 2.", "[1,2,3] → pop 3 → [1,2] → push 4 → [1,2,4]; pop იძლევა 4-ს, შემდეგ 2-ს."),
      ),
      write(
        "stacks-2",
        "advanced",
        tr("Write `rpn(tokens)` that evaluates a Reverse Polish expression such as `[\"3\", \"4\", \"+\", \"2\", \"*\"]` → 14. Operators: + - * and / (integer division toward zero).", "Напишите `rpn(tokens)`, вычисляющую обратную польскую запись, например `[\"3\", \"4\", \"+\", \"2\", \"*\"]` → 14. Операторы: + - * и / (целочисленное деление к нулю).", "დაწერეთ `rpn(tokens)`, რომელიც შებრუნებულ პოლონურ ჩანაწერს ითვლის, მაგ. `[\"3\", \"4\", \"+\", \"2\", \"*\"]` → 14. ოპერატორები: + - * და / (მთელი გაყოფა ნულისკენ)."),
        {
          fn: "rpn",
          starter: "def rpn(tokens):\n    pass",
          tests: [["['3', '4', '+', '2', '*']", "14"], ["['5', '1', '2', '+', '4', '*', '+', '3', '-']", "14"], ["['7', '-2', '/']", "-3"], ["['42']", "42"]],
          solution: "def rpn(tokens):\n    stack = []\n    for t in tokens:\n        if t in ('+', '-', '*', '/'):\n            b, a = stack.pop(), stack.pop()\n            if t == '+':\n                stack.append(a + b)\n            elif t == '-':\n                stack.append(a - b)\n            elif t == '*':\n                stack.append(a * b)\n            else:\n                stack.append(int(a / b))\n        else:\n            stack.append(int(t))\n    return stack.pop()",
          forbid: ["eval"],
        },
        [tr("Numbers are pushed; an operator pops two numbers and pushes the result.", "Числа кладутся в стек; оператор снимает два числа и кладёт результат.", "რიცხვები სტეკში იდება; ოპერატორი ორ რიცხვს იღებს და შედეგს დებს."), tr("The first pop is the right operand.", "Первый pop — правый операнд.", "პირველი pop მარჯვენა ოპერანდია.")],
        tr("Each token is handled once with O(1) stack work: O(n). Calculators and compilers evaluate expressions this way.", "Каждый токен обрабатывается один раз с O(1) работы со стеком: O(n). Так вычисляют выражения калькуляторы и компиляторы.", "ყოველი ტოკენი ერთხელ მუშავდება O(1) სტეკის სამუშაოთი: O(n). ასე ითვლიან გამოსახულებებს კალკულატორები და კომპილატორები."),
      ),
    ],
  },
  {
    id: "queues",
    area: "ds",
    title: tr("Queues", "Очереди", "რიგები"),
    summary: tr("First in, first out: print jobs, BFS, message brokers.", "Первым пришёл — первым ушёл: очередь печати, BFS, брокеры сообщений.", "პირველი შემოსული პირველი გადის: ბეჭდვის რიგი, BFS, შეტყობინებების ბროკერები."),
    prereqs: ["arrays"],
    minutes: 10,
    body: [
      P(
        "A **queue** adds at the back (**enqueue**) and removes from the front (**dequeue**): first in, first out (**FIFO**). It models anything that is served in arrival order — a clinic's waiting list, network packets, tasks for background workers.",
        "**Очередь** добавляет в конец (**enqueue**) и удаляет из начала (**dequeue**): первым пришёл — первым ушёл (**FIFO**). Так моделируется всё, что обслуживается в порядке прихода: запись в клинику, сетевые пакеты, задачи фоновых обработчиков.",
        "**რიგი** ბოლოში ამატებს (**enqueue**) და თავიდან შლის (**dequeue**): პირველი შემოსული პირველი გადის (**FIFO**). ასე აღიწერება ყველაფერი, რაც მოსვლის წესით ემსახურება: კლინიკის რიგი, ქსელური პაკეტები, ფონური დამმუშავებლების ამოცანები.",
      ),
      VIZ("ds:queue"),
      CODE(`
from collections import deque

q = deque()
q.append("Ana")        # enqueue at the back: O(1)
q.append("Gio")
first = q.popleft()    # dequeue from the front: O(1)
`),
      WARN(
        "`list.pop(0)` shifts every remaining item, so a list used as a queue is O(n) per dequeue. `deque` is a ring buffer with O(1) at both ends.",
        "`list.pop(0)` сдвигает все оставшиеся элементы, поэтому список в роли очереди даёт O(n) на каждое извлечение. `deque` — кольцевой буфер с O(1) на обоих концах.",
        "`list.pop(0)` ყველა დარჩენილ ელემენტს წევს, ამიტომ რიგად გამოყენებული სია ყოველ ამოღებაზე O(n)-ს იძლევა. `deque` წრიული ბუფერია O(1)-ით ორივე ბოლოზე.",
      ),
      CX([tr("Enqueue", "Добавление", "დამატება"), "O(1)"], [tr("Dequeue (deque)", "Извлечение (deque)", "ამოღება (deque)"), "O(1)"], [tr("Dequeue (list.pop(0))", "Извлечение (list.pop(0))", "ამოღება (list.pop(0))"), "O(n)"]),
    ],
    exercises: [
      mcq(
        "queues-1",
        "beginner",
        tr("Which structure does breadth-first search use to decide which node to visit next?", "Какую структуру использует поиск в ширину, чтобы выбрать следующую вершину?", "რომელ სტრუქტურას იყენებს სიგანეში ძებნა შემდეგი წვეროს ასარჩევად?"),
        [[tr("Stack", "Стек", "სტეკი"), false, tr("A stack gives depth-first order.", "Стек даёт порядок обхода в глубину.", "სტეკი სიღრმეში შემოვლის წესრიგს იძლევა.")], [tr("Queue", "Очередь", "რიგი"), true], [tr("Hash table", "Хеш-таблица", "ჰეშ-ცხრილი")], [tr("Sorted array", "Отсортированный массив", "დალაგებული მასივი")]],
        [tr("BFS explores all nodes at distance 1 before any at distance 2.", "BFS обходит все вершины на расстоянии 1 раньше, чем на расстоянии 2.", "BFS 1 მანძილზე მყოფ ყველა წვეროს 2 მანძილზე მყოფებამდე ათვალიერებს.")],
        tr("FIFO order guarantees nodes are processed in order of distance — the queue is what makes BFS breadth-first.", "Порядок FIFO гарантирует обработку вершин по возрастанию расстояния — именно очередь делает BFS поиском в ширину.", "FIFO წესრიგი წვეროების მანძილის ზრდით დამუშავებას უზრუნველყოფს — სწორედ რიგი აქცევს BFS-ს სიგანეში ძებნად."),
      ),
      write(
        "queues-2",
        "intermediate",
        tr("Write `hot_potato(names, k)`: people stand in a circle; repeatedly pass the potato k times and remove the person holding it. Return the last name. Use a `deque`.", "Напишите `hot_potato(names, k)`: люди стоят по кругу; картошку передают k раз и выбывает тот, у кого она оказалась. Верните последнее имя. Используйте `deque`.", "დაწერეთ `hot_potato(names, k)`: ხალხი წრეში დგას; კარტოფილს k-ჯერ გადასცემენ და ვისთანაც აღმოჩნდება, ის გადის. დააბრუნეთ ბოლო სახელი. გამოიყენეთ `deque`."),
        {
          fn: "hot_potato",
          starter: "from collections import deque\n\n\ndef hot_potato(names, k):\n    pass",
          tests: [["['Ana', 'Gio', 'Nino', 'Luka'], 2", "'Ana'"], ["['A', 'B', 'C', 'D', 'E'], 1", "'C'"], ["['solo'], 5", "'solo'"]],
          solution: "from collections import deque\n\n\ndef hot_potato(names, k):\n    q = deque(names)\n    while len(q) > 1:\n        q.rotate(-k)\n        q.popleft()\n    return q[0]",
        },
        [tr("Passing the potato = moving the front person to the back (`q.append(q.popleft())`, or `q.rotate(-k)`).", "Передача картошки = перенос первого в конец (`q.append(q.popleft())` или `q.rotate(-k)`).", "კარტოფილის გადაცემა = პირველის ბოლოში გადატანა (`q.append(q.popleft())` ან `q.rotate(-k)`).")],
        tr("After k passes the person at the front leaves. A deque makes every pass and removal O(1).", "После k передач первый в очереди выбывает. `deque` делает каждую передачу и удаление O(1).", "k გადაცემის შემდეგ რიგში პირველი გადის. `deque` ყოველ გადაცემასა და წაშლას O(1)-ად აქცევს."),
      ),
    ],
  },
  {
    id: "hash-tables",
    area: "ds",
    title: tr("Hash tables", "Хеш-таблицы", "ჰეშ-ცხრილები"),
    summary: tr("Turn a key into an array index with a hash function: O(1) lookup on average.", "Превратить ключ в индекс массива хеш-функцией: поиск в среднем за O(1).", "გასაღების მასივის ინდექსად გადაქცევა ჰეშ-ფუნქციით: ძებნა საშუალოდ O(1)."),
    prereqs: ["arrays"],
    minutes: 14,
    body: [
      P(
        "A **hash table** (Python `dict`) stores key–value pairs in an array of **buckets**. A **hash function** turns the key into a number; `hash(key) % buckets` picks the slot. Lookup jumps straight there instead of scanning — **O(1)** on average.",
        "**Хеш-таблица** (`dict` в Python) хранит пары ключ–значение в массиве **корзин**. **Хеш-функция** превращает ключ в число; `hash(key) % корзины` выбирает ячейку. Поиск прыгает прямо туда, а не перебирает всё — в среднем **O(1)**.",
        "**ჰეშ-ცხრილი** (Python-ის `dict`) გასაღები–მნიშვნელობის წყვილებს **კალათების** მასივში ინახავს. **ჰეშ-ფუნქცია** გასაღებს რიცხვად აქცევს; `hash(key) % კალათები` უჯრას ირჩევს. ძებნა პირდაპირ იქ ხტება და არა ყველაფერს ათვალიერებს — საშუალოდ **O(1)**.",
      ),
      VIZ("ds:hash", { caption: tr("Insert keys and watch where they land. Two keys in one bucket is a collision; the bucket keeps a short chain.", "Вставляйте ключи и смотрите, куда они попадают. Два ключа в одной корзине — коллизия; корзина хранит короткую цепочку.", "ჩასვით გასაღებები და ნახეთ, სად ხვდება. ორი გასაღები ერთ კალათაში შეჯახებაა; კალათა მოკლე ჯაჭვს ინახავს.") }),
      UL(
        tr("**Collisions** are unavoidable; buckets hold small lists (chaining) or probe the next free slot (open addressing).", "**Коллизии** неизбежны; корзины хранят короткие списки (цепочки) или ищут следующую свободную ячейку (открытая адресация).", "**შეჯახებები** გარდაუვალია; კალათები მოკლე სიებს ინახავს (ჯაჭვები) ან შემდეგ თავისუფალ უჯრას ეძებს (ღია მისამართება)."),
        tr("When the table gets too full (**load factor** above ~2/3) it grows and **rehashes** every key — amortized O(1), like a dynamic array.", "Когда таблица слишком заполнена (**коэффициент заполнения** выше ~2/3), она растёт и **перехеширует** все ключи — амортизированно O(1), как динамический массив.", "როცა ცხრილი მეტისმეტად ივსება (**შევსების კოეფიციენტი** ~2/3-ზე მეტი), ის იზრდება და ყველა გასაღებს **ხელახლა ჰეშავს** — ამორტიზებულად O(1), როგორც დინამიკური მასივი."),
        tr("Keys must be **hashable** (immutable): strings, numbers, tuples. Lists cannot be dict keys.", "Ключи должны быть **хешируемыми** (неизменяемыми): строки, числа, кортежи. Списки не могут быть ключами словаря.", "გასაღებები **ჰეშირებადი** (უცვლელი) უნდა იყოს: სტრიქონები, რიცხვები, კორტეჟები. სიები ლექსიკონის გასაღები ვერ იქნება."),
      ),
      CX([tr("Insert / lookup / delete", "Вставка / поиск / удаление", "ჩასმა / ძებნა / წაშლა") , "O(1) avg"], [tr("Worst case (all keys collide)", "Худший случай (все ключи совпали)", "უარესი შემთხვევა (ყველა გასაღები შეეჯახა)"), "O(n)"]),
    ],
    exercises: [
      write(
        "hash-tables-1",
        "beginner",
        tr("Write `two_sum(nums, target)` returning the indices `[i, j]` (i < j) of two numbers adding up to `target`, in one pass with a dict. Return `None` if there are none.", "Напишите `two_sum(nums, target)`, возвращающую индексы `[i, j]` (i < j) двух чисел с суммой `target`, за один проход со словарём. Если таких нет — `None`.", "დაწერეთ `two_sum(nums, target)`, რომელიც აბრუნებს `[i, j]` (i < j) ინდექსებს ორი რიცხვისა, რომელთა ჯამია `target`, ერთი გავლით ლექსიკონით. თუ არ არის — `None`."),
        {
          fn: "two_sum",
          starter: "def two_sum(nums, target):\n    pass",
          tests: [["[2, 7, 11, 15], 9", "[0, 1]"], ["[3, 2, 4], 6", "[1, 2]"], ["[1, 2, 3], 7", "None"], ["[5, 5], 10", "[0, 1]"]],
          solution: "def two_sum(nums, target):\n    seen = {}\n    for i, x in enumerate(nums):\n        if target - x in seen:\n            return [seen[target - x], i]\n        seen[x] = i\n    return None",
        },
        [tr("For each number, the partner you need is `target - x`. Have you seen it already?", "Для каждого числа нужный партнёр — `target - x`. Вы его уже видели?", "ყოველი რიცხვისთვის საჭირო წყვილია `target - x`. უკვე ნახეთ?"), tr("Store `value → index` of everything seen so far.", "Храните `значение → индекс` всего просмотренного.", "შეინახეთ ყველაფრის `მნიშვნელობა → ინდექსი`, რაც ნახეთ.")],
        tr("The nested-loop version is O(n²); remembering seen values in a dict makes it O(n). This trade of memory for time is the most common use of hash tables.", "Вариант с вложенными циклами — O(n²); запоминание увиденного в словаре даёт O(n). Такой обмен памяти на время — самое частое применение хеш-таблиц.", "ჩადგმული ციკლებით ვარიანტი O(n²)-ია; ნანახის ლექსიკონში დამახსოვრება O(n)-ს იძლევა. მეხსიერების დროზე ასეთი გაცვლა ჰეშ-ცხრილების ყველაზე ხშირი გამოყენებაა."),
      ),
      mcq(
        "hash-tables-2",
        "intermediate",
        tr("Why does `{[1, 2]: \"x\"}` raise `TypeError: unhashable type: 'list'`?", "Почему `{[1, 2]: \"x\"}` вызывает `TypeError: unhashable type: 'list'`?", "რატომ იწვევს `{[1, 2]: \"x\"}` შეცდომას `TypeError: unhashable type: 'list'`?"),
        [
          [tr("A list could change after insertion, so its hash — and its bucket — would become wrong", "Список может измениться после вставки, и его хеш — а значит, корзина — станет неверным", "სია ჩასმის შემდეგ შეიძლება შეიცვალოს და მისი ჰეში — ანუ კალათა — არასწორი გახდება"), true],
          [tr("Lists are too large to hash", "Списки слишком большие для хеширования", "სიები ჰეშირებისთვის მეტისმეტად დიდია")],
          [tr("Dictionaries only accept strings", "Словари принимают только строки", "ლექსიკონები მხოლოდ სტრიქონებს იღებს"), false, tr("Numbers and tuples work as keys too.", "Числа и кортежи тоже подходят.", "რიცხვები და კორტეჟებიც გამოდგება.")],
          [tr("Two lists might be equal", "Два списка могут быть равны", "ორი სია შეიძლება ტოლი იყოს")],
        ],
        [tr("Where would the dict look for the key if its contents changed?", "Где словарь стал бы искать ключ, если бы его содержимое изменилось?", "სად მოძებნიდა ლექსიკონი გასაღებს, თუ მისი შიგთავსი შეიცვლებოდა?")],
        tr("The bucket is chosen from the hash at insertion time. A mutable key could change its hash and become unreachable, so Python forbids it; use a tuple instead.", "Корзина выбирается по хешу при вставке. Изменяемый ключ мог бы сменить хеш и стать недостижимым, поэтому Python это запрещает; используйте кортеж.", "კალათა ჩასმისას ჰეშით ირჩევა. ცვალებად გასაღებს ჰეში შეეცვლებოდა და მიუწვდომელი გახდებოდა, ამიტომ Python ამას კრძალავს; გამოიყენეთ კორტეჟი."),
      ),
    ],
  },
  {
    id: "sets",
    area: "ds",
    title: tr("Sets", "Множества", "სიმრავლეები"),
    summary: tr("Unique items with O(1) membership tests, plus union, intersection and difference.", "Уникальные элементы с проверкой принадлежности за O(1), плюс объединение, пересечение и разность.", "უნიკალური ელემენტები O(1) კუთვნილების შემოწმებით, პლუს გაერთიანება, თანაკვეთა და სხვაობა."),
    prereqs: ["hash-tables"],
    minutes: 8,
    body: [
      P(
        "A **set** is a hash table with keys only. It ignores duplicates and answers `x in s` in O(1) — compared with O(n) for a list. Set algebra answers real questions: students in both clubs (`a & b`), in either (`a | b`), only in the first (`a - b`).",
        "**Множество** — это хеш-таблица только с ключами. Оно игнорирует дубликаты и отвечает на `x in s` за O(1) — против O(n) у списка. Операции над множествами отвечают на реальные вопросы: ученики в обоих кружках (`a & b`), хотя бы в одном (`a | b`), только в первом (`a - b`).",
        "**სიმრავლე** მხოლოდ გასაღებებიანი ჰეშ-ცხრილია. ის დუბლიკატებს უგულებელყოფს და `x in s`-ს O(1)-ში პასუხობს — სიის O(n)-ის ნაცვლად. სიმრავლეების ოპერაციები რეალურ კითხვებს პასუხობს: მოსწავლეები ორივე წრეში (`a & b`), ერთ-ერთში მაინც (`a | b`), მხოლოდ პირველში (`a - b`).",
      ),
      VIZ("ds:set"),
      RUN(`
chess = {"Ana", "Gio", "Nino"}
robotics = {"Gio", "Luka", "Nino"}
print(sorted(chess & robotics))
print(sorted(chess | robotics))
print(sorted(chess - robotics))
`),
    ],
    exercises: [
      predict(
        "sets-1",
        "beginner",
        tr("What does this print?", "Что напечатает код?", "რას დაბეჭდავს კოდი?"),
        `print(len(set("mississippi")))`,
        [["11"], ["4", true], ["3", false, tr("Count again: m, i, s, p.", "Посчитайте ещё раз: m, i, s, p.", "კიდევ დაითვალეთ: m, i, s, p.")], ["5"]],
        [tr("A set keeps each distinct letter once.", "Множество хранит каждую различную букву один раз.", "სიმრავლე ყოველ განსხვავებულ ასოს ერთხელ ინახავს.")],
        tr("The distinct letters are m, i, s, p.", "Различные буквы: m, i, s, p.", "განსხვავებული ასოებია m, i, s, p."),
      ),
      write(
        "sets-2",
        "intermediate",
        tr("Write `first_duplicate(xs)` returning the first value seen for a second time, or `None`. Must be O(n).", "Напишите `first_duplicate(xs)`, возвращающую первое значение, встреченное повторно, или `None`. Нужно O(n).", "დაწერეთ `first_duplicate(xs)`, რომელიც აბრუნებს პირველ მნიშვნელობას, რომელიც მეორედ შეგხვდათ, ან `None`-ს. საჭიროა O(n)."),
        {
          fn: "first_duplicate",
          starter: "def first_duplicate(xs):\n    pass",
          tests: [["[3, 1, 4, 1, 5, 3]", "1"], ["[1, 2, 3]", "None"], ["[]", "None"], ["['a', 'b', 'a']", "'a'"]],
          solution: "def first_duplicate(xs):\n    seen = set()\n    for x in xs:\n        if x in seen:\n            return x\n        seen.add(x)\n    return None",
          forbid: ["count", "index"],
        },
        [tr("Keep a set of values already seen.", "Храните множество уже встреченных значений.", "შეინახეთ უკვე ნანახი მნიშვნელობების სიმრავლე.")],
        tr("Each membership test and insertion is O(1), so the whole scan is O(n).", "Каждая проверка и вставка — O(1), поэтому весь проход — O(n).", "ყოველი შემოწმება და ჩასმა O(1)-ია, ამიტომ მთელი გავლა O(n)-ია."),
      ),
    ],
  },
  {
    id: "trees",
    area: "ds",
    title: tr("Trees", "Деревья", "ხეები"),
    summary: tr("Hierarchies of nodes: file systems, the HTML DOM, org charts. Traversals visit every node.", "Иерархии узлов: файловые системы, HTML DOM, оргструктуры. Обходы посещают каждый узел.", "კვანძების იერარქიები: ფაილური სისტემები, HTML DOM, ორგანიზაციული სქემები. შემოვლები ყოველ კვანძს ნახულობს."),
    prereqs: ["recursion", "linked-lists"],
    minutes: 14,
    body: [
      P(
        "A **tree** has a **root**; every other node has exactly one **parent** and any number of **children**. Nodes without children are **leaves**. The **height** is the longest root-to-leaf path. A **binary tree** allows at most two children: left and right.",
        "У **дерева** есть **корень**; у каждого другого узла ровно один **родитель** и сколько угодно **детей**. Узлы без детей — **листья**. **Высота** — длина самого длинного пути от корня до листа. **Двоичное дерево** допускает не более двух детей: левого и правого.",
        "**ხეს** **ფესვი** აქვს; ყოველ სხვა კვანძს ზუსტად ერთი **მშობელი** და ნებისმიერი რაოდენობის **შვილი** ჰყავს. უშვილო კვანძები **ფოთლებია**. **სიმაღლე** ფესვიდან ფოთლამდე ყველაზე გრძელი გზაა. **ორობითი ხე** მაქსიმუმ ორ შვილს უშვებს: მარცხენას და მარჯვენას.",
      ),
      P(
        "Trees are recursive: each child is the root of a smaller tree. That makes recursive traversals natural — **pre-order** (node, left, right), **in-order** (left, node, right) and **post-order** (left, right, node). A **level-order** traversal uses a queue instead.",
        "Деревья рекурсивны: каждый ребёнок — корень меньшего дерева. Поэтому рекурсивные обходы естественны: **прямой** (узел, левое, правое), **симметричный** (левое, узел, правое) и **обратный** (левое, правое, узел). Обход **по уровням** использует очередь.",
        "ხეები რეკურსიულია: ყოველი შვილი პატარა ხის ფესვია. ამიტომ რეკურსიული შემოვლები ბუნებრივია: **პირდაპირი** (კვანძი, მარცხენა, მარჯვენა), **სიმეტრიული** (მარცხენა, კვანძი, მარჯვენა) და **უკუ** (მარცხენა, მარჯვენა, კვანძი). **დონეების მიხედვით** შემოვლა რიგს იყენებს.",
      ),
      RUN(`
class T:
    def __init__(self, v, left=None, right=None):
        self.v, self.left, self.right = v, left, right

def inorder(t, out):
    if t:
        inorder(t.left, out)
        out.append(t.v)
        inorder(t.right, out)
    return out

root = T(4, T(2, T(1), T(3)), T(6))
print(inorder(root, []))
`, tr("Watch the call stack grow as the traversal goes down the left side.", "Следите, как растёт стек вызовов, когда обход спускается по левой стороне.", "უყურეთ, როგორ იზრდება გამოძახებების სტეკი, როცა შემოვლა მარცხენა მხარეს ჩადის.")),
      VIZ("ds:bst"),
    ],
    exercises: [
      write(
        "trees-1",
        "intermediate",
        tr("Trees are given as nested tuples `(value, left, right)` or `None`. Write `height(t)`: an empty tree has height 0, a single node 1.", "Деревья заданы вложенными кортежами `(value, left, right)` или `None`. Напишите `height(t)`: пустое дерево имеет высоту 0, один узел — 1.", "ხეები მოცემულია ჩადგმული კორტეჟებით `(value, left, right)` ან `None`. დაწერეთ `height(t)`: ცარიელი ხის სიმაღლეა 0, ერთი კვანძის — 1."),
        {
          fn: "height",
          starter: "def height(t):\n    pass",
          tests: [["None", "0"], ["(1, None, None)", "1"], ["(1, (2, (3, None, None), None), (4, None, None))", "3"]],
          solution: "def height(t):\n    if t is None:\n        return 0\n    _, left, right = t\n    return 1 + max(height(left), height(right))",
        },
        [tr("Base case: `None` → 0. Otherwise 1 + the taller subtree.", "База: `None` → 0. Иначе 1 + высота более высокого поддерева.", "ბაზა: `None` → 0. სხვა შემთხვევაში 1 + მაღალი ქვეხის სიმაღლე.")],
        tr("Each node is visited once: O(n) time and O(height) stack space.", "Каждый узел посещается один раз: O(n) времени и O(высота) памяти стека.", "ყოველი კვანძი ერთხელ ინახულება: O(n) დრო და O(სიმაღლე) სტეკის მეხსიერება."),
      ),
      mcq(
        "trees-2",
        "beginner",
        tr("Which traversal deletes a folder tree safely (children before their parent)?", "Какой обход безопасно удаляет дерево папок (дети раньше родителя)?", "რომელი შემოვლა შლის საქაღალდეების ხეს უსაფრთხოდ (შვილები მშობლამდე)?"),
        [[tr("Pre-order", "Прямой", "პირდაპირი"), false, tr("Pre-order handles the parent first — you would delete a folder before emptying it.", "Прямой обход обрабатывает родителя первым — вы удалили бы папку, не опустошив её.", "პირდაპირი შემოვლა ჯერ მშობელს ამუშავებს — საქაღალდეს დაცლამდე წაშლიდით.")], [tr("In-order", "Симметричный", "სიმეტრიული")], [tr("Post-order", "Обратный", "უკუ"), true], [tr("Level-order", "По уровням", "დონეების მიხედვით")]],
        [tr("Which order handles the node after both subtrees?", "Какой порядок обрабатывает узел после обоих поддеревьев?", "რომელი წესრიგი ამუშავებს კვანძს ორივე ქვეხის შემდეგ?")],
        tr("Post-order processes children before the node itself, exactly what `rm -r` does.", "Обратный обход обрабатывает детей до самого узла — ровно так работает `rm -r`.", "უკუ შემოვლა შვილებს თავად კვანძამდე ამუშავებს — ზუსტად ასე მუშაობს `rm -r`."),
      ),
    ],
  },
  {
    id: "bst",
    area: "ds",
    title: tr("Binary search trees", "Двоичные деревья поиска", "ორობითი ძებნის ხეები"),
    summary: tr("Left < node < right: search, insert and delete in O(height).", "Левое < узел < правое: поиск, вставка и удаление за O(высота).", "მარცხენა < კვანძი < მარჯვენა: ძებნა, ჩასმა და წაშლა O(სიმაღლე)-ში."),
    prereqs: ["trees", "binary-search"],
    minutes: 14,
    body: [
      P(
        "In a **binary search tree** every value in a node's left subtree is smaller and every value in its right subtree is larger. Searching starts at the root and goes left or right at each step, discarding a whole subtree each time — binary search in tree form.",
        "В **двоичном дереве поиска** все значения в левом поддереве узла меньше, а в правом — больше. Поиск начинается с корня и на каждом шаге идёт влево или вправо, отбрасывая целое поддерево, — это двоичный поиск в виде дерева.",
        "**ორობითი ძებნის ხეში** კვანძის მარცხენა ქვეხის ყველა მნიშვნელობა ნაკლებია, მარჯვენასი — მეტი. ძებნა ფესვიდან იწყება და ყოველ ნაბიჯზე მარცხნივ ან მარჯვნივ მიდის, მთელ ქვეხეს აგდებს — ეს ორობითი ძებნაა ხის ფორმით.",
      ),
      VIZ("ds:bst", { caption: tr("Insert values and search for them. Try inserting 1, 2, 3, 4, 5 in order to see the tree degenerate into a list.", "Вставляйте и ищите значения. Вставьте 1, 2, 3, 4, 5 по порядку — дерево выродится в список.", "ჩასვით და მოძებნეთ მნიშვნელობები. ჩასვით 1, 2, 3, 4, 5 რიგით — ხე სიად გადაგვარდება.") }),
      P(
        "Speed depends on height. Random inserts give height ≈ log n; sorted inserts give a chain of height n. **Self-balancing** trees (AVL, red-black) rotate nodes to keep height O(log n); databases use B-trees, their wide cousins.",
        "Скорость зависит от высоты. Случайные вставки дают высоту ≈ log n; отсортированные — цепочку высоты n. **Самобалансирующиеся** деревья (АВЛ, красно-чёрные) вращают узлы, держа высоту O(log n); базы данных используют B-деревья, их широких родственников.",
        "სიჩქარე სიმაღლეზეა დამოკიდებული. შემთხვევითი ჩასმები სიმაღლეს ≈ log n-ს იძლევა; დალაგებული — n სიმაღლის ჯაჭვს. **თვითდაბალანსებადი** ხეები (AVL, წითელ-შავი) კვანძებს აბრუნებს, რომ სიმაღლე O(log n) დარჩეს; მონაცემთა ბაზები B-ხეებს იყენებს, მათ ფართო ნათესავებს.",
      ),
      CX([tr("Search / insert / delete (balanced)", "Поиск / вставка / удаление (сбаланс.)", "ძებნა / ჩასმა / წაშლა (დაბალანს.)"), "O(log n)"], [tr("Same, degenerate tree", "То же, вырожденное дерево", "იგივე, გადაგვარებული ხე"), "O(n)"], [tr("In-order traversal (sorted output)", "Симметричный обход (отсортированный вывод)", "სიმეტრიული შემოვლა (დალაგებული გამოსავალი)"), "O(n)"]),
    ],
    exercises: [
      write(
        "bst-1",
        "intermediate",
        tr("Write `bst_sorted(values)`: insert each value into a BST (nested lists `[v, left, right]`, duplicates go right), then return an in-order traversal.", "Напишите `bst_sorted(values)`: вставьте каждое значение в ДДП (вложенные списки `[v, left, right]`, дубликаты — вправо), затем верните симметричный обход.", "დაწერეთ `bst_sorted(values)`: ყოველი მნიშვნელობა ჩასვით ორობითი ძებნის ხეში (ჩადგმული სიები `[v, left, right]`, დუბლიკატები მარჯვნივ), შემდეგ დააბრუნეთ სიმეტრიული შემოვლა."),
        {
          fn: "bst_sorted",
          starter: "def bst_sorted(values):\n    pass",
          tests: [["[5, 3, 8, 1, 4]", "[1, 3, 4, 5, 8]"], ["[]", "[]"], ["[2, 2, 1]", "[1, 2, 2]"]],
          solution: "def bst_sorted(values):\n    root = None\n\n    def insert(node, v):\n        if node is None:\n            return [v, None, None]\n        if v < node[0]:\n            node[1] = insert(node[1], v)\n        else:\n            node[2] = insert(node[2], v)\n        return node\n\n    for v in values:\n        root = insert(root, v)\n    out = []\n\n    def walk(node):\n        if node:\n            walk(node[1])\n            out.append(node[0])\n            walk(node[2])\n\n    walk(root)\n    return out",
          forbid: ["sorted", "sort"],
        },
        [tr("Insert recursively: go left if smaller, else right; an empty spot becomes a new node.", "Вставка рекурсивно: меньше — влево, иначе вправо; пустое место становится новым узлом.", "ჩასმა რეკურსიულად: ნაკლები — მარცხნივ, სხვა შემთხვევაში მარჯვნივ; ცარიელი ადგილი ახალ კვანძად იქცევა."), tr("In-order traversal of a BST visits values in sorted order.", "Симметричный обход ДДП выдаёт значения по порядку.", "ორობითი ძებნის ხის სიმეტრიული შემოვლა მნიშვნელობებს დალაგებულად გასცემს.")],
        tr("This is \"tree sort\": O(n log n) on average, O(n²) for already-sorted input because the tree becomes a chain.", "Это «сортировка деревом»: в среднем O(n log n), O(n²) для уже отсортированного входа, потому что дерево становится цепочкой.", "ეს „ხით დალაგებაა“: საშუალოდ O(n log n), O(n²) უკვე დალაგებული შესავლისთვის, რადგან ხე ჯაჭვად იქცევა."),
      ),
      mcq(
        "bst-2",
        "intermediate",
        tr("You insert 10, 20, 30, 40, 50 into an empty (non-balancing) BST. How many comparisons does searching for 50 take?", "Вы вставляете 10, 20, 30, 40, 50 в пустое (несбалансированное) ДДП. Сколько сравнений займёт поиск 50?", "ცარიელ (არადაბალანსებულ) ხეში ჩასვით 10, 20, 30, 40, 50. რამდენი შედარება დასჭირდება 50-ის ძებნას?"),
        [["1"], ["3", false, tr("That would be a balanced tree of height 3.", "Так было бы в сбалансированном дереве высоты 3.", "ასე იქნებოდა 3 სიმაღლის დაბალანსებულ ხეში.")], ["5", true], ["log₂ 5 ≈ 2.3"]],
        [tr("Draw the tree. Where does each new value go?", "Нарисуйте дерево. Куда попадает каждое новое значение?", "დახატეთ ხე. სად ხვდება ყოველი ახალი მნიშვნელობა?")],
        tr("Every value is larger than the previous one, so each goes right: the tree is a chain and search visits all 5 nodes.", "Каждое значение больше предыдущего, поэтому идёт вправо: дерево — цепочка, и поиск проходит все 5 узлов.", "ყოველი მნიშვნელობა წინაზე მეტია, ამიტომ მარჯვნივ მიდის: ხე ჯაჭვია და ძებნა 5-ვე კვანძს გადის."),
      ),
    ],
  },
  {
    id: "heaps",
    area: "ds",
    title: tr("Heaps", "Кучи", "გროვები"),
    summary: tr("A tree stored in an array where every parent beats its children: the best item is always on top.", "Дерево в массиве, где каждый родитель лучше детей: лучший элемент всегда сверху.", "მასივში შენახული ხე, სადაც ყოველი მშობელი შვილებს სჯობს: საუკეთესო ელემენტი ყოველთვის ზემოთაა."),
    prereqs: ["trees", "arrays"],
    minutes: 14,
    body: [
      P(
        "A **min-heap** is a complete binary tree where each parent is ≤ its children, so the minimum sits at the root. It is stored in a plain array: the children of index `i` are `2i+1` and `2i+2`, the parent is `(i-1)//2`. No pointers needed.",
        "**Мин-куча** — полное двоичное дерево, где каждый родитель ≤ детей, поэтому минимум лежит в корне. Она хранится в обычном массиве: дети индекса `i` — `2i+1` и `2i+2`, родитель — `(i-1)//2`. Указатели не нужны.",
        "**მინ-გროვა** სრული ორობითი ხეა, სადაც ყოველი მშობელი ≤ შვილებზე, ამიტომ მინიმუმი ფესვშია. ის ჩვეულებრივ მასივში ინახება: `i` ინდექსის შვილებია `2i+1` და `2i+2`, მშობელი — `(i-1)//2`. მიმთითებლები საჭირო არ არის.",
      ),
      VIZ("ds:heap", { caption: tr("Push values: a new item **sifts up** while it beats its parent. Pop: the last item moves to the root and **sifts down**.", "Добавляйте значения: новый элемент **всплывает**, пока лучше родителя. Pop: последний элемент встаёт в корень и **тонет**.", "დაამატეთ მნიშვნელობები: ახალი ელემენტი **ამოტივტივდება**, სანამ მშობელს სჯობს. Pop: ბოლო ელემენტი ფესვში გადადის და **იძირება**.") }),
      CODE(`
import heapq

h = []
for x in [5, 1, 8, 3]:
    heapq.heappush(h, x)   # O(log n)
print(heapq.heappop(h))    # 1, O(log n)
print(h[0])                # peek the minimum: 3, O(1)
`),
      CX([tr("Push", "Добавление", "დამატება"), "O(log n)"], [tr("Pop min", "Извлечь минимум", "მინიმუმის ამოღება"), "O(log n)"], [tr("Peek min", "Посмотреть минимум", "მინიმუმის ნახვა"), "O(1)"], [tr("Build from n items (heapify)", "Построить из n элементов (heapify)", "აგება n ელემენტიდან (heapify)"), "O(n)"]),
    ],
    exercises: [
      write(
        "heaps-1",
        "intermediate",
        tr("Write `k_smallest(xs, k)` returning the k smallest values in ascending order using `heapq`.", "Напишите `k_smallest(xs, k)`, возвращающую k наименьших значений по возрастанию с помощью `heapq`.", "დაწერეთ `k_smallest(xs, k)`, რომელიც `heapq`-ით k უმცირეს მნიშვნელობას ზრდადობით აბრუნებს."),
        {
          fn: "k_smallest",
          starter: "import heapq\n\n\ndef k_smallest(xs, k):\n    pass",
          tests: [["[7, 2, 9, 4, 1], 3", "[1, 2, 4]"], ["[5], 1", "[5]"], ["[3, 3, 1], 2", "[1, 3]"], ["[], 0", "[]"]],
          solution: "import heapq\n\n\ndef k_smallest(xs, k):\n    h = list(xs)\n    heapq.heapify(h)\n    return [heapq.heappop(h) for _ in range(k)]",
          forbid: ["sorted", "sort"],
        },
        [tr("`heapify` turns a list into a heap in O(n); then pop k times.", "`heapify` превращает список в кучу за O(n); затем k раз pop.", "`heapify` სიას გროვად O(n)-ში აქცევს; შემდეგ k-ჯერ pop.")],
        tr("O(n + k log n) instead of sorting everything in O(n log n) — a real win when k is small.", "O(n + k log n) вместо сортировки всего за O(n log n) — заметный выигрыш при малом k.", "O(n + k log n) ყველაფრის O(n log n)-ში დალაგების ნაცვლად — მნიშვნელოვანი მოგება პატარა k-სთვის."),
      ),
      fill(
        "heaps-2",
        "beginner",
        tr("Complete the index of the left child of node `i` in an array-stored heap.", "Допишите индекс левого ребёнка узла `i` в куче, хранящейся в массиве.", "დაასრულეთ `i` კვანძის მარცხენა შვილის ინდექსი მასივში შენახულ გროვაში."),
        "left = ____\nright = 2 * i + 2\nparent = (i - 1) // 2",
        ["2 * i + 1", "2*i+1", "2 * i+1", "2*i + 1", "i * 2 + 1"],
        [tr("The right child is one past the left child.", "Правый ребёнок — на один дальше левого.", "მარჯვენა შვილი მარცხენაზე ერთით შორსაა.")],
        tr("Left child is `2i+1`; for the root (i=0) that is index 1, right is 2.", "Левый ребёнок — `2i+1`; для корня (i=0) это индекс 1, правый — 2.", "მარცხენა შვილია `2i+1`; ფესვისთვის (i=0) ეს ინდექსი 1-ია, მარჯვენა — 2."),
      ),
    ],
  },
  {
    id: "priority-queues",
    area: "ds",
    title: tr("Priority queues", "Очереди с приоритетом", "პრიორიტეტული რიგები"),
    summary: tr("Serve the most urgent item first: ER triage, Dijkstra, schedulers. Built on a heap.", "Сначала обслуживать самое срочное: сортировка в приёмном покое, Дейкстра, планировщики. Строится на куче.", "ჯერ ყველაზე გადაუდებელის მომსახურება: სასწრაფოს ტრიაჟი, დეიქსტრა, დამგეგმავები. გროვაზეა აგებული."),
    prereqs: ["heaps", "queues"],
    minutes: 10,
    body: [
      P(
        "A **priority queue** is an abstract type: insert items with priorities and always remove the most urgent one. A heap is its usual implementation. In an emergency room a patient with a heart attack is seen before one with a sprained ankle, regardless of arrival order.",
        "**Очередь с приоритетом** — абстрактный тип: добавляйте элементы с приоритетами и всегда извлекайте самый срочный. Обычно её реализуют кучей. В приёмном покое пациента с инфарктом примут раньше пациента с растяжением, независимо от порядка прихода.",
        "**პრიორიტეტული რიგი** აბსტრაქტული ტიპია: ელემენტები პრიორიტეტებით დაამატეთ და ყოველთვის ყველაზე გადაუდებელი ამოიღეთ. ჩვეულებრივ გროვით ხორციელდება. სასწრაფოში ინფარქტიან პაციენტს დაჭიმულობიანზე ადრე ნახავენ, მოსვლის წესრიგის მიუხედავად.",
      ),
      VIZ("ds:pq"),
      CODE(`
import heapq, itertools

triage, order = [], itertools.count()
def arrive(name, severity):         # lower number = more urgent
    heapq.heappush(triage, (severity, next(order), name))

arrive("sprained ankle", 4)
arrive("chest pain", 1)
arrive("broken arm", 3)
print(heapq.heappop(triage)[2])     # chest pain
`),
      TIP(
        "The counter breaks ties by arrival order and stops Python from comparing the names (or objects that cannot be compared).",
        "Счётчик разрешает ничьи по порядку прихода и не даёт Python сравнивать имена (или несравнимые объекты).",
        "მთვლელი თანაბრობას მოსვლის წესრიგით წყვეტს და Python-ს სახელების (ან შეუდარებელი ობიექტების) შედარებას არ აძლევს.",
      ),
    ],
    exercises: [
      write(
        "priority-queues-1",
        "intermediate",
        tr("Write `schedule(tasks)` where tasks are `(name, priority)` pairs; return names in service order (lower priority number first; ties keep input order).", "Напишите `schedule(tasks)`, где задачи — пары `(name, priority)`; верните имена в порядке обслуживания (меньший номер приоритета первым; при равенстве — порядок входа).", "დაწერეთ `schedule(tasks)`, სადაც ამოცანები `(name, priority)` წყვილებია; დააბრუნეთ სახელები მომსახურების წესრიგით (პრიორიტეტის უფრო მცირე ნომერი პირველი; თანაბრობისას — შესავლის წესრიგი)."),
        {
          fn: "schedule",
          starter: "import heapq\n\n\ndef schedule(tasks):\n    pass",
          tests: [["[('email', 3), ('outage', 1), ('lunch', 5), ('deploy', 1)]", "['outage', 'deploy', 'email', 'lunch']"], ["[]", "[]"], ["[('a', 2), ('b', 2)]", "['a', 'b']"]],
          solution: "import heapq\n\n\ndef schedule(tasks):\n    h = [(p, i, name) for i, (name, p) in enumerate(tasks)]\n    heapq.heapify(h)\n    return [heapq.heappop(h)[2] for _ in range(len(h))]",
        },
        [tr("Push tuples `(priority, index, name)` so ties fall back to the index.", "Кладите кортежи `(priority, index, name)`, чтобы при равенстве сравнивался индекс.", "ჩადეთ კორტეჟები `(priority, index, name)`, რომ თანაბრობისას ინდექსი შედარდეს.")],
        tr("Tuples compare element by element, so `(priority, index)` gives a stable priority order.", "Кортежи сравниваются поэлементно, поэтому `(priority, index)` даёт устойчивый порядок приоритета.", "კორტეჟები ელემენტ-ელემენტ დარდება, ამიტომ `(priority, index)` სტაბილურ პრიორიტეტულ წესრიგს იძლევა."),
      ),
      mcq(
        "priority-queues-2",
        "beginner",
        tr("Which structure makes \"insert\" and \"remove most urgent\" both O(log n)?", "Какая структура делает «вставку» и «извлечение самого срочного» обе O(log n)?", "რომელი სტრუქტურა ხდის „ჩასმას“ და „ყველაზე გადაუდებლის ამოღებას“ ორივეს O(log n)-ად?"),
        [[tr("Unsorted list", "Неотсортированный список", "დაულაგებელი სია"), false, tr("Insert is O(1) but finding the minimum is O(n).", "Вставка O(1), но поиск минимума O(n).", "ჩასმა O(1)-ია, მაგრამ მინიმუმის პოვნა O(n).")], [tr("Sorted list", "Отсортированный список", "დალაგებული სია")], [tr("Binary heap", "Двоичная куча", "ორობითი გროვა"), true], [tr("Hash table", "Хеш-таблица", "ჰეშ-ცხრილი")]],
        [tr("Which one keeps only partial order?", "Какая хранит лишь частичный порядок?", "რომელი ინახავს მხოლოდ ნაწილობრივ წესრიგს?")],
        tr("A heap keeps just enough order (parent beats children) to make both operations logarithmic.", "Куча держит ровно столько порядка (родитель лучше детей), чтобы обе операции были логарифмическими.", "გროვა ზუსტად იმდენ წესრიგს ინახავს (მშობელი შვილებს სჯობს), რომ ორივე ოპერაცია ლოგარითმული იყოს."),
      ),
    ],
  },
  {
    id: "graphs",
    area: "ds",
    title: tr("Graphs", "Графы", "გრაფები"),
    summary: tr("Nodes and edges: roads, friendships, dependencies. Stored as adjacency lists or matrices.", "Вершины и рёбра: дороги, дружбы, зависимости. Хранятся списками смежности или матрицами.", "წვეროები და წიბოები: გზები, მეგობრობა, დამოკიდებულებები. ინახება მოსაზღვრეობის სიებით ან მატრიცებით."),
    prereqs: ["arrays", "hash-tables"],
    minutes: 14,
    body: [
      P(
        "A **graph** is a set of **vertices** joined by **edges**. Edges may be **directed** (one-way streets, \"follows\") or **undirected** (friendship), and **weighted** (road length) or not. Trees are a special case: connected graphs with no cycles.",
        "**Граф** — множество **вершин**, соединённых **рёбрами**. Рёбра бывают **ориентированными** (односторонние улицы, «подписан на») или **неориентированными** (дружба), **взвешенными** (длина дороги) или нет. Деревья — частный случай: связные графы без циклов.",
        "**გრაფი** **წიბოებით** შეერთებული **წვეროების** სიმრავლეა. წიბოები შეიძლება იყოს **მიმართული** (ცალმხრივი ქუჩები, „გამოწერილია“) ან **არამიმართული** (მეგობრობა), **წონიანი** (გზის სიგრძე) ან არა. ხეები კერძო შემთხვევაა: ბმული გრაფები ციკლების გარეშე.",
      ),
      VIZ("ds:graph"),
      CMP(
        [tr("Representation", "Представление", "წარმოდგენა"), tr("Adjacency list", "Список смежности", "მოსაზღვრეობის სია"), tr("Adjacency matrix", "Матрица смежности", "მოსაზღვრეობის მატრიცა")],
        [tr("Memory", "Память", "მეხსიერება"), tr("O(V + E)", "O(V + E)", "O(V + E)"), tr("O(V²)", "O(V²)", "O(V²)")],
        [tr("Is there an edge u→v?", "Есть ли ребро u→v?", "არის წიბო u→v?"), tr("O(degree)", "O(степень)", "O(ხარისხი)"), tr("O(1)", "O(1)", "O(1)")],
        [tr("Best for", "Лучше для", "საუკეთესოა"), tr("Sparse graphs (roads, social networks)", "Разреженных графов (дороги, соцсети)", "იშვიათი გრაფებისთვის (გზები, სოციალური ქსელები)"), tr("Dense graphs, quick edge checks", "Плотных графов, быстрых проверок рёбер", "მკვრივი გრაფებისთვის, სწრაფი შემოწმებისთვის")],
      ),
      CODE(`
roads = {
    "Tbilisi": [("Mtskheta", 25), ("Rustavi", 30)],
    "Mtskheta": [("Gori", 60)],
    "Rustavi": [],
    "Gori": [],
}
`, "python", tr("A weighted, directed adjacency list as a dict of lists.", "Взвешенный ориентированный список смежности как словарь списков.", "წონიანი მიმართული მოსაზღვრეობის სია, როგორც სიების ლექსიკონი.")),
    ],
    exercises: [
      write(
        "graphs-1",
        "beginner",
        tr("Write `build(edges)` that turns undirected edges `[(a, b), …]` into an adjacency dict of sorted neighbour lists.", "Напишите `build(edges)`, превращающую неориентированные рёбра `[(a, b), …]` в словарь смежности с отсортированными списками соседей.", "დაწერეთ `build(edges)`, რომელიც არამიმართულ წიბოებს `[(a, b), …]` მეზობლების დალაგებული სიების მოსაზღვრეობის ლექსიკონად აქცევს."),
        {
          fn: "build",
          starter: "def build(edges):\n    pass",
          tests: [["[('a', 'b'), ('b', 'c')]", "{'a': ['b'], 'b': ['a', 'c'], 'c': ['b']}"], ["[]", "{}"], ["[(1, 2), (1, 3)]", "{1: [2, 3], 2: [1], 3: [1]}"]],
          solution: "def build(edges):\n    g = {}\n    for a, b in edges:\n        g.setdefault(a, []).append(b)\n        g.setdefault(b, []).append(a)\n    return {k: sorted(v) for k, v in g.items()}",
        },
        [tr("An undirected edge goes into both lists.", "Неориентированное ребро попадает в оба списка.", "არამიმართული წიბო ორივე სიაში ხვდება."), tr("`dict.setdefault(key, [])` creates the list on first use.", "`dict.setdefault(key, [])` создаёт список при первом обращении.", "`dict.setdefault(key, [])` სიას პირველი მიმართვისას ქმნის.")],
        tr("O(V + E) memory and build time — the representation behind BFS, DFS and Dijkstra.", "O(V + E) памяти и времени — представление, на котором работают BFS, DFS и Дейкстра.", "O(V + E) მეხსიერება და დრო — წარმოდგენა, რომელზეც BFS, DFS და დეიქსტრა მუშაობს."),
      ),
      mcq(
        "graphs-2",
        "intermediate",
        tr("A social network has 1,000,000 users with about 200 friends each. Which representation fits?", "В соцсети 1 000 000 пользователей, примерно по 200 друзей у каждого. Какое представление подходит?", "სოციალურ ქსელს 1 000 000 მომხმარებელი ჰყავს, თითოეულს დაახლოებით 200 მეგობარი. რომელი წარმოდგენა ერგება?"),
        [[tr("Adjacency matrix", "Матрица смежности", "მოსაზღვრეობის მატრიცა"), false, tr("10¹² cells, almost all zero — terabytes of memory.", "10¹² ячеек, почти все нули — терабайты памяти.", "10¹² უჯრა, თითქმის ყველა ნული — ტერაბაიტები მეხსიერება.")], [tr("Adjacency list", "Список смежности", "მოსაზღვრეობის სია"), true], [tr("One big list of all edges, scanned each time", "Один большой список всех рёбер, просматриваемый каждый раз", "ყველა წიბოს ერთი დიდი სია, ყოველ ჯერზე დათვალიერებული")], [tr("A binary search tree of users", "Двоичное дерево поиска пользователей", "მომხმარებლების ორობითი ძებნის ხე")]],
        [tr("Compare V² with V + E.", "Сравните V² и V + E.", "შეადარეთ V² და V + E.")],
        tr("The graph is sparse: E ≈ 10⁸ while V² = 10¹². Adjacency lists use memory proportional to the edges that exist.", "Граф разреженный: E ≈ 10⁸, а V² = 10¹². Списки смежности тратят память пропорционально существующим рёбрам.", "გრაფი იშვიათია: E ≈ 10⁸, V² კი 10¹². მოსაზღვრეობის სიები მეხსიერებას არსებული წიბოების პროპორციულად ხარჯავს."),
      ),
    ],
  },
  {
    id: "tries",
    area: "ds",
    title: tr("Tries", "Префиксные деревья", "პრეფიქსული ხეები"),
    summary: tr("A tree of characters for instant prefix search: autocomplete and spell-checkers.", "Дерево символов для мгновенного поиска по префиксу: автодополнение и проверка орфографии.", "სიმბოლოების ხე მყისიერი პრეფიქსული ძებნისთვის: ავტოდასრულება და მართლწერის შემოწმება."),
    prereqs: ["trees", "hash-tables"],
    minutes: 12,
    body: [
      P(
        "A **trie** stores words letter by letter along paths from the root; words that share a prefix share a path. Finding every word that starts with `\"pro\"` means walking three edges and listing what is below — the time depends on the prefix length, not on how many words are stored.",
        "**Префиксное дерево** (trie) хранит слова буква за буквой вдоль путей от корня; слова с общим префиксом делят путь. Найти все слова, начинающиеся с `\"pro\"`, — пройти три ребра и перечислить то, что ниже; время зависит от длины префикса, а не от числа слов.",
        "**პრეფიქსული ხე** (trie) სიტყვებს ასო-ასო ინახავს ფესვიდან მიმავალ გზებზე; საერთო პრეფიქსის სიტყვები გზას იზიარებს. `\"pro\"`-თი დაწყებული ყველა სიტყვის პოვნა ნიშნავს სამი წიბოს გავლას და ქვემოთ არსებულის ჩამოთვლას — დრო პრეფიქსის სიგრძეზეა დამოკიდებული და არა სიტყვების რაოდენობაზე.",
      ),
      VIZ("ds:trie"),
      CODE(`
class Trie:
    def __init__(self):
        self.root = {}

    def add(self, word):
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node["$"] = True            # end-of-word marker

    def has_prefix(self, prefix):
        node = self.root
        for ch in prefix:
            if ch not in node:
                return False
            node = node[ch]
        return True
`),
      CX([tr("Insert a word of length m", "Вставка слова длины m", "m სიგრძის სიტყვის ჩასმა"), "O(m)"], [tr("Prefix check", "Проверка префикса", "პრეფიქსის შემოწმება"), "O(m)"]),
    ],
    exercises: [
      write(
        "tries-1",
        "advanced",
        tr("Write `complete(words, prefix)` that builds a trie of nested dicts and returns all words starting with `prefix`, sorted.", "Напишите `complete(words, prefix)`, строящую префиксное дерево из вложенных словарей и возвращающую все слова с префиксом `prefix`, по алфавиту.", "დაწერეთ `complete(words, prefix)`, რომელიც ჩადგმული ლექსიკონებით პრეფიქსულ ხეს აგებს და `prefix`-ით დაწყებულ ყველა სიტყვას დალაგებულად აბრუნებს."),
        {
          fn: "complete",
          starter: "def complete(words, prefix):\n    pass",
          tests: [["['car', 'cart', 'care', 'dog'], 'car'", "['car', 'care', 'cart']"], ["['a', 'ab'], 'b'", "[]"], ["['tree', 'trie'], ''", "['tree', 'trie']"]],
          solution: "def complete(words, prefix):\n    root = {}\n    for w in words:\n        node = root\n        for ch in w:\n            node = node.setdefault(ch, {})\n        node['$'] = True\n    node = root\n    for ch in prefix:\n        if ch not in node:\n            return []\n        node = node[ch]\n    out = []\n\n    def walk(n, path):\n        for ch, child in n.items():\n            if ch == '$':\n                out.append(prefix + path)\n            else:\n                walk(child, path + ch)\n\n    walk(node, '')\n    return sorted(out)",
          forbid: ["startswith"],
        },
        [tr("Walk down the prefix first; then collect every word below that node.", "Сначала спуститесь по префиксу; затем соберите все слова ниже этого узла.", "ჯერ პრეფიქსით ჩადით; შემდეგ შეაგროვეთ ამ კვანძის ქვემოთ ყველა სიტყვა."), tr("Mark word ends with a special key such as `\"$\"`.", "Отмечайте концы слов особым ключом, например `\"$\"`.", "სიტყვის ბოლო სპეციალური გასაღებით მონიშნეთ, მაგ. `\"$\"`.")],
        tr("Lookup cost depends on the prefix and the number of results, not on the dictionary size — why autocomplete stays fast.", "Стоимость поиска зависит от префикса и числа результатов, а не от размера словаря — поэтому автодополнение быстрое.", "ძებნის ღირებულება პრეფიქსსა და შედეგების რაოდენობაზეა დამოკიდებული და არა ლექსიკონის ზომაზე — ამიტომაა ავტოდასრულება სწრაფი."),
      ),
      mcq(
        "tries-2",
        "intermediate",
        tr("Which question is a trie better at than a hash set of words?", "На какой вопрос префиксное дерево отвечает лучше, чем хеш-множество слов?", "რომელ კითხვას პასუხობს პრეფიქსული ხე სიტყვების ჰეშ-სიმრავლეზე უკეთ?"),
        [[tr("Is \"apple\" a word?", "Является ли «apple» словом?", "არის „apple“ სიტყვა?"), false, tr("A set answers exact membership in O(1) too.", "Множество тоже отвечает на точное членство за O(1).", "სიმრავლეც O(1)-ში პასუხობს ზუსტ კუთვნილებას.")], [tr("Which words start with \"app\"?", "Какие слова начинаются на «app»?", "რომელი სიტყვები იწყება „app“-ით?"), true], [tr("How many words are there?", "Сколько всего слов?", "სულ რამდენი სიტყვაა?")], [tr("What is the longest word?", "Какое слово самое длинное?", "რომელია ყველაზე გრძელი სიტყვა?")]],
        [tr("A hash scatters similar words across unrelated buckets.", "Хеш разбрасывает похожие слова по несвязанным корзинам.", "ჰეში მსგავს სიტყვებს დაუკავშირებელ კალათებში ფანტავს.")],
        tr("Prefix queries need words with shared beginnings to be stored together, which is exactly a trie's shape.", "Запросы по префиксу требуют, чтобы слова с общим началом хранились вместе, — это и есть форма префиксного дерева.", "პრეფიქსულ მოთხოვნებს სჭირდება, რომ საერთო დასაწყისის სიტყვები ერთად ინახებოდეს — ზუსტად ეს არის პრეფიქსული ხის ფორმა."),
      ),
    ],
  },
  {
    id: "union-find",
    area: "ds",
    title: tr("Union–find", "Система непересекающихся множеств", "გაერთიანება–ძებნა"),
    summary: tr("Track which items are connected while merging groups, in nearly O(1) per operation.", "Отслеживать, какие элементы связаны, при слиянии групп — почти O(1) на операцию.", "თვალყური ადევნეთ, რომელი ელემენტებია დაკავშირებული ჯგუფების გაერთიანებისას — თითქმის O(1) ოპერაციაზე."),
    prereqs: ["trees", "graphs"],
    minutes: 12,
    body: [
      P(
        "**Union–find** (disjoint set union) keeps items in groups. `find(x)` returns the representative of x's group; `union(a, b)` merges two groups. Each group is a tree whose root is the representative.",
        "**Система непересекающихся множеств** хранит элементы по группам. `find(x)` возвращает представителя группы x; `union(a, b)` сливает две группы. Каждая группа — дерево, корень которого и есть представитель.",
        "**გაერთიანება–ძებნა** ელემენტებს ჯგუფებად ინახავს. `find(x)` x-ის ჯგუფის წარმომადგენელს აბრუნებს; `union(a, b)` ორ ჯგუფს აერთიანებს. ყოველი ჯგუფი ხეა, რომლის ფესვიც წარმომადგენელია.",
      ),
      VIZ("ds:uf"),
      P(
        "Two tricks make it almost constant time: **path compression** (point every visited node straight at the root during `find`) and **union by size** (hang the smaller tree under the larger). Kruskal's minimum spanning tree algorithm relies on it.",
        "Два приёма делают её почти константной: **сжатие путей** (при `find` направлять каждый пройденный узел прямо на корень) и **объединение по размеру** (подвешивать меньшее дерево к большему). На этом держится алгоритм Краскала для минимального остовного дерева.",
        "ორი ხერხი მას თითქმის მუდმივად აქცევს: **გზების შეკუმშვა** (`find`-ისას ყოველი გავლილი კვანძის პირდაპირ ფესვზე მიმართვა) და **ზომით გაერთიანება** (პატარა ხის დიდზე ჩამოკიდება). ამაზე დგას კრასკალის მინიმალური დამფარავი ხის ალგორითმი.",
      ),
      CODE(`
parent = list(range(n))
def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]   # path halving
        x = parent[x]
    return x
def union(a, b):
    parent[find(a)] = find(b)
`),
    ],
    exercises: [
      write(
        "union-find-1",
        "advanced",
        tr("Write `groups(n, pairs)`: n computers numbered 0..n-1, `pairs` are cables. Return the number of separate networks.", "Напишите `groups(n, pairs)`: n компьютеров с номерами 0..n-1, `pairs` — кабели. Верните число отдельных сетей.", "დაწერეთ `groups(n, pairs)`: n კომპიუტერი ნომრებით 0..n-1, `pairs` კაბელებია. დააბრუნეთ ცალკეული ქსელების რაოდენობა."),
        {
          fn: "groups",
          starter: "def groups(n, pairs):\n    pass",
          tests: [["5, [(0, 1), (1, 2), (3, 4)]", "2"], ["3, []", "3"], ["4, [(0, 1), (2, 3), (1, 3)]", "1"], ["1, []", "1"]],
          solution: "def groups(n, pairs):\n    parent = list(range(n))\n\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]\n            x = parent[x]\n        return x\n\n    count = n\n    for a, b in pairs:\n        ra, rb = find(a), find(b)\n        if ra != rb:\n            parent[ra] = rb\n            count -= 1\n    return count",
        },
        [tr("Start with n groups; every successful union of two different roots removes one.", "Начните с n групп; каждое успешное объединение двух разных корней убирает одну.", "დაიწყეთ n ჯგუფით; ორი განსხვავებული ფესვის ყოველი წარმატებული გაერთიანება ერთს აკლებს.")],
        tr("Counting successful unions avoids a second pass. With path compression each operation is nearly O(1).", "Подсчёт успешных объединений избавляет от второго прохода. Со сжатием путей каждая операция почти O(1).", "წარმატებული გაერთიანებების დათვლა მეორე გავლას გვარიდებს. გზების შეკუმშვით ყოველი ოპერაცია თითქმის O(1)-ია."),
      ),
      order(
        "union-find-2",
        "intermediate",
        tr("Order what `find(x)` does with path compression.", "Расположите действия `find(x)` со сжатием путей.", "დაალაგეთ `find(x)`-ის მოქმედებები გზების შეკუმშვით."),
        [
          tr("Start at x", "Начать с x", "დაწყება x-დან"),
          tr("Follow parent links until a node is its own parent", "Идти по ссылкам на родителя, пока узел не станет своим родителем", "მშობლის ბმულებს გაყოლა, სანამ კვანძი საკუთარი მშობელი არ გახდება"),
          tr("That node is the root (the representative)", "Этот узел — корень (представитель)", "ეს კვანძი ფესვია (წარმომადგენელი)"),
          tr("Point every node on the path directly to the root", "Направить каждый узел пути прямо на корень", "გზის ყოველი კვანძის პირდაპირ ფესვზე მიმართვა"),
          tr("Return the root", "Вернуть корень", "ფესვის დაბრუნება"),
        ],
        [tr("Compression happens once the root is known.", "Сжатие происходит, когда корень уже известен.", "შეკუმშვა ხდება, როცა ფესვი უკვე ცნობილია.")],
        tr("After compression the next `find` on any of those nodes is one step.", "После сжатия следующий `find` для любого из этих узлов — один шаг.", "შეკუმშვის შემდეგ ამ კვანძებიდან ნებისმიერის შემდეგი `find` ერთი ნაბიჯია."),
      ),
    ],
  },
];


import type { Topic } from "../types";
import { BEST, CODE, CX, fill, H, mcq, order, P, predict, TIP, tr, UL, WARN, WORST, write } from "./dsl";

/** CS path additions: how data is stored as bits, and two techniques that come up constantly. */
export const CS_LESSONS: Topic[] = [
  {
    id: "data-representation",
    area: "engineering",
    title: tr("How computers store numbers and text", "Как компьютер хранит числа и текст", "როგორ ინახავს კომპიუტერი რიცხვებსა და ტექსტს"),
    summary: tr("Binary, fixed-size integers and overflow, why 0.1 + 0.2 is not 0.3, and how Unicode text becomes bytes.", "Двоичная система, целые фиксированного размера и переполнение, почему 0.1 + 0.2 не равно 0.3 и как текст Unicode превращается в байты.", "ორობითი სისტემა, ფიქსირებული ზომის მთელი რიცხვები და გადავსება, რატომ არ არის 0.1 + 0.2 ტოლი 0.3-ის და როგორ იქცევა Unicode ტექსტი ბაიტებად."),
    prereqs: ["variables", "operators"],
    minutes: 16,
    body: [
      P(
        "Memory holds only bits, 0 or 1, grouped into bytes of 8. Everything else (numbers, letters, images) is an agreement about what a pattern of bits means. Knowing those agreements explains a whole family of bugs that otherwise look like magic.",
        "Память хранит только биты — 0 или 1, сгруппированные в байты по 8. Всё остальное — числа, буквы, изображения — договорённость о том, что значит набор битов. Знание этих договорённостей объясняет целое семейство ошибок, которые иначе кажутся магией.",
        "მეხსიერება მხოლოდ ბიტებს ინახავს — 0-ს ან 1-ს, 8-8 ბაიტებად დაჯგუფებულს. ყველაფერი დანარჩენი — რიცხვები, ასოები, სურათები — შეთანხმებაა იმაზე, რას ნიშნავს ბიტების ნაკრები. ამ შეთანხმებების ცოდნა ხსნის შეცდომების მთელ ოჯახს, რომლებიც სხვაგვარად მაგიად მოჩანს.",
      ),
      H("Binary and integers", "Двоичная система и целые", "ორობითი სისტემა და მთელი რიცხვები"),
      P(
        "In binary each position is worth twice the one to its right: `1101` is 8 + 4 + 0 + 1 = 13. With n bits you can store 2ⁿ different values, so one byte holds 0–255. Most languages store integers in fixed sizes (32 or 64 bits); negative numbers use **two's complement**, so a signed 32-bit integer ranges from about −2.1 billion to +2.1 billion. Going past the end **overflows** and wraps around. Python's `int` grows as needed, so it never overflows, but databases, C, Java and JavaScript typed arrays do.",
        "В двоичной системе каждая позиция вдвое «дороже» соседней справа: `1101` — это 8 + 4 + 0 + 1 = 13. В n битах помещается 2ⁿ разных значений, поэтому байт хранит 0–255. Большинство языков хранят целые фиксированного размера (32 или 64 бита); отрицательные числа записываются в **дополнительном коде**, поэтому знаковое 32-битное целое лежит примерно от −2,1 млрд до +2,1 млрд. Выход за границу — **переполнение**, значение «заворачивается». `int` в Python растёт по мере надобности и не переполняется, а вот базы данных, C, Java и типизированные массивы JavaScript — переполняются.",
        "ორობით სისტემაში ყოველი პოზიცია მარჯვენა მეზობელზე ორჯერ „ძვირია“: `1101` არის 8 + 4 + 0 + 1 = 13. n ბიტში 2ⁿ განსხვავებული მნიშვნელობა ეტევა, ამიტომ ბაიტი 0–255-ს ინახავს. ენების უმეტესობა მთელ რიცხვებს ფიქსირებული ზომით ინახავს (32 ან 64 ბიტი); უარყოფითი რიცხვები **დამატებითი კოდით** იწერება, ამიტომ ნიშნიანი 32-ბიტიანი მთელი დაახლოებით −2,1 მილიარდიდან +2,1 მილიარდამდეა. საზღვრის გადაცდენა **გადავსებაა** — მნიშვნელობა „ტრიალდება“. Python-ის `int` საჭიროებისამებრ იზრდება და არ გადაივსება, ხოლო მონაცემთა ბაზები, C, Java და JavaScript-ის ტიპიზებული მასივები — გადაივსება.",
      ),
      H("Floating point", "Числа с плавающей точкой", "მცურავმძიმიანი რიცხვები"),
      P(
        "A `float` stores a number as binary digits times a power of two (IEEE 754, 64 bits). Just as 1/3 has no exact decimal form, 0.1 has no exact binary form, so it is stored as the nearest representable value. Tiny errors appear and can add up: `0.1 + 0.2` gives `0.30000000000000004`.",
        "`float` хранит число как двоичные цифры, умноженные на степень двойки (IEEE 754, 64 бита). Как у 1/3 нет точной десятичной записи, так у 0.1 нет точной двоичной, поэтому хранится ближайшее представимое значение. Появляются крошечные ошибки, и они накапливаются: `0.1 + 0.2` даёт `0.30000000000000004`.",
        "`float` რიცხვს ინახავს როგორც ორობით ციფრებს, გამრავლებულს ორის ხარისხზე (IEEE 754, 64 ბიტი). როგორც 1/3-ს არ აქვს ზუსტი ათობითი ჩანაწერი, ისე 0.1-ს არ აქვს ზუსტი ორობითი, ამიტომ ინახება უახლოესი წარმოდგენადი მნიშვნელობა. ჩნდება პაწაწინა შეცდომები, რომლებიც გროვდება: `0.1 + 0.2` იძლევა `0.30000000000000004`-ს.",
      ),
      CODE(`
0.1 + 0.2 == 0.3                       # False
import math
math.isclose(0.1 + 0.2, 0.3)           # True: compare with a tolerance
from decimal import Decimal
Decimal("0.10") + Decimal("0.20")      # Decimal('0.30'): exact, for money
price_in_tetri = 1999                  # or store money as whole minor units
`),
      H("Text: Unicode and UTF-8", "Текст: Unicode и UTF-8", "ტექსტი: Unicode და UTF-8"),
      P(
        "**Unicode** gives every character a number (a code point): `A` is 65, `ა` is 4304. An **encoding** turns those numbers into bytes. **UTF-8**, the web's standard, uses 1 byte for English letters and digits, 2 for Cyrillic, and 3 for Georgian, so a string's length in characters and in bytes differ. Decode bytes with the encoding they were written in; guessing wrong produces garbled text such as `áƒ\u0090`.",
        "**Unicode** даёт каждому символу номер (кодовую точку): `A` — 65, `ა` — 4304. **Кодировка** превращает эти номера в байты. **UTF-8**, стандарт веба, использует 1 байт для латиницы и цифр, 2 — для кириллицы и 3 — для грузинского, поэтому длина строки в символах и в байтах различается. Декодируйте байты той кодировкой, в которой они записаны; ошибка даёт «кракозябры» вроде `áƒ\u0090`.",
        "**Unicode** ყოველ სიმბოლოს ნომერს (კოდურ წერტილს) ანიჭებს: `A` არის 65, `ა` — 4304. **კოდირება** ამ ნომრებს ბაიტებად აქცევს. **UTF-8**, ვების სტანდარტი, იყენებს 1 ბაიტს ლათინური ასოებისა და ციფრებისთვის, 2-ს — კირილიცისთვის და 3-ს — ქართულისთვის, ამიტომ სტრიქონის სიგრძე სიმბოლოებში და ბაიტებში განსხვავდება. ბაიტები იმ კოდირებით გაშიფრეთ, რომლითაც ჩაიწერა; შეცდომა გაუგებარ ტექსტს იძლევა, როგორიცაა `áƒ\u0090`.",
      ),
      CODE(`
word = "გზა"
len(word)                    # 3 characters
len(word.encode("utf-8"))    # 9 bytes
open("notes.txt", encoding="utf-8")   # always say which encoding
`),
      WARN(
        "Common mistakes: comparing floats with `==`, storing money in floats, assuming one character is one byte (it breaks length limits in databases and APIs), and opening files without `encoding=\"utf-8\"`, which on Windows may fall back to a legacy encoding.",
        "Частые ошибки: сравнение float через `==`, хранение денег во float, уверенность, что один символ — один байт (это ломает ограничения длины в базах и API), и открытие файлов без `encoding=\"utf-8\"` — в Windows тогда может использоваться устаревшая кодировка.",
        "ხშირი შეცდომები: float-ების `==`-ით შედარება, ფულის float-ში შენახვა, დარწმუნებულობა, რომ ერთი სიმბოლო ერთი ბაიტია (ეს ბაზებსა და API-ებში სიგრძის შეზღუდვებს აფუჭებს), და ფაილების `encoding=\"utf-8\"`-ის გარეშე გახსნა — Windows-ში მაშინ შეიძლება მოძველებული კოდირება გამოიყენოს.",
      ),
    ],
    exercises: [
      mcq(
        "data-representation-1",
        "beginner",
        tr("What is the binary number `101101` in decimal?", "Чему равно двоичное `101101` в десятичной системе?", "რას უდრის ორობითი `101101` ათობით სისტემაში?"),
        [["45", true], ["43", false, tr("Check the positions again: 32 + 8 + 4 + 1.", "Проверьте позиции ещё раз: 32 + 8 + 4 + 1.", "პოზიციები ხელახლა შეამოწმეთ: 32 + 8 + 4 + 1.")], ["101101", false, tr("That reads the digits as a decimal number.", "Так цифры прочитаны как десятичное число.", "ასე ციფრები ათობით რიცხვად წაიკითხეთ.")], ["54"]],
        [tr("From the right the positions are worth 1, 2, 4, 8, 16, 32.", "Справа налево позиции стоят 1, 2, 4, 8, 16, 32.", "მარჯვნიდან მარცხნივ პოზიციები ღირს 1, 2, 4, 8, 16, 32.")],
        tr("The 1s sit at the 32, 8, 4 and 1 positions: 32 + 8 + 4 + 1 = 45.", "Единицы стоят на позициях 32, 8, 4 и 1: 32 + 8 + 4 + 1 = 45.", "ერთიანები დგას 32, 8, 4 და 1 პოზიციებზე: 32 + 8 + 4 + 1 = 45."),
      ),
      predict(
        "data-representation-2",
        "beginner",
        tr("What does this print?", "Что выведет этот код?", "რას დაბეჭდავს ეს კოდი?"),
        `total = 0.0\nfor _ in range(10):\n    total += 0.1\nprint(total == 1.0)`,
        [["True", false, tr("0.1 cannot be stored exactly, and ten small errors add up.", "0.1 нельзя сохранить точно, и десять маленьких ошибок складываются.", "0.1-ის ზუსტად შენახვა შეუძლებელია და ათი პატარა შეცდომა იკრიბება.")], ["False", true], [tr("An error", "Ошибку", "შეცდომას")]],
        [tr("Is 0.1 exact in binary?", "Точно ли 0.1 в двоичной системе?", "ზუსტია 0.1 ორობით სისტემაში?")],
        tr("The sum is 0.9999999999999999. Compare floats with `math.isclose`, or use `Decimal` or whole units when exactness matters.", "Сумма равна 0.9999999999999999. Сравнивайте float через `math.isclose`, а когда важна точность — используйте `Decimal` или целые единицы.", "ჯამი არის 0.9999999999999999. float-ები `math.isclose`-ით შეადარეთ, სიზუსტე თუ მნიშვნელოვანია კი — გამოიყენეთ `Decimal` ან მთელი ერთეულები."),
      ),
      write(
        "data-representation-3",
        "intermediate",
        tr("Write `to_binary(n)` that returns the binary digits of a non-negative integer as a string (`to_binary(13)` → `\"1101\"`, `to_binary(0)` → `\"0\"`), without `bin` or `format`.", "Напишите `to_binary(n)`, возвращающую двоичную запись неотрицательного целого строкой (`to_binary(13)` → `\"1101\"`, `to_binary(0)` → `\"0\"`), без `bin` и `format`.", "დაწერეთ `to_binary(n)`, რომელიც არაუარყოფითი მთელი რიცხვის ორობით ჩანაწერს სტრიქონად აბრუნებს (`to_binary(13)` → `\"1101\"`, `to_binary(0)` → `\"0\"`), `bin`-ისა და `format`-ის გარეშე."),
        {
          fn: "to_binary",
          starter: `def to_binary(n):\n    digits = ""\n    return digits`,
          tests: [["13", "'1101'"], ["0", "'0'"], ["1", "'1'"], ["255", "'11111111'"], ["1024", "'10000000000'"]],
          solution: `def to_binary(n):\n    if n == 0:\n        return "0"\n    digits = ""\n    while n > 0:\n        digits = str(n % 2) + digits\n        n //= 2\n    return digits`,
          forbid: ["bin", "format"],
        },
        [tr("`n % 2` is the last binary digit; `n // 2` removes it.", "`n % 2` — последняя двоичная цифра; `n // 2` её отбрасывает.", "`n % 2` ბოლო ორობითი ციფრია; `n // 2` მას აშორებს."), tr("Digits come out from right to left, so add each one to the front. Handle 0 separately.", "Цифры получаются справа налево, поэтому добавляйте каждую в начало. Ноль обработайте отдельно.", "ციფრები მარჯვნიდან მარცხნივ მიიღება, ამიტომ თითოეული წინ დაამატეთ. ნული ცალკე დაამუშავეთ.")],
        tr("Repeated division by 2 reads the bits from the lowest up. The loop runs about log₂(n) times, one per bit.", "Повторное деление на 2 считывает биты начиная с младшего. Цикл выполняется примерно log₂(n) раз — по разу на бит.", "2-ზე განმეორებითი გაყოფა ბიტებს უმცროსიდან კითხულობს. ციკლი დაახლოებით log₂(n)-ჯერ სრულდება — ერთხელ ყოველ ბიტზე."),
      ),
      mcq(
        "data-representation-4",
        "intermediate",
        tr("A database column allows 30 **bytes** of UTF-8. Which Georgian name fits?", "Столбец базы допускает 30 **байт** UTF-8. Какое грузинское имя поместится?", "ბაზის სვეტი 30 **ბაიტ** UTF-8-ს უშვებს. რომელი ქართული სახელი ჩაეტევა?"),
        [[tr("A name of up to 10 Georgian letters", "Имя длиной до 10 грузинских букв", "სახელი 10 ქართულ ასომდე"), true], [tr("Any name of up to 30 Georgian letters", "Любое имя до 30 грузинских букв", "ნებისმიერი სახელი 30 ქართულ ასომდე"), false, tr("Each Georgian letter takes 3 bytes in UTF-8.", "Каждая грузинская буква занимает в UTF-8 3 байта.", "ყოველი ქართული ასო UTF-8-ში 3 ბაიტს იკავებს.")], [tr("A name of up to 15 Georgian letters", "Имя до 15 грузинских букв", "სახელი 15 ქართულ ასომდე"), false, tr("2 bytes per letter is true for Cyrillic, not Georgian.", "2 байта на букву — это про кириллицу, а не грузинский.", "ასოზე 2 ბაიტი კირილიცას ეხება და არა ქართულს.")], [tr("None: Georgian cannot be stored in UTF-8", "Никакое: грузинский нельзя хранить в UTF-8", "არცერთი: ქართულის UTF-8-ში შენახვა შეუძლებელია")]],
        [tr("How many bytes does one Georgian letter use in UTF-8?", "Сколько байт занимает одна грузинская буква в UTF-8?", "რამდენ ბაიტს იკავებს ერთი ქართული ასო UTF-8-ში?")],
        tr("Georgian letters are 3 bytes each, so 30 bytes hold 10 letters. Limits should be stated and checked in characters or bytes deliberately, not by accident.", "Грузинские буквы занимают по 3 байта, поэтому в 30 байт помещается 10 букв. Ограничения нужно осознанно задавать и проверять в символах или байтах, а не случайно.", "ქართული ასოები 3-3 ბაიტს იკავებს, ამიტომ 30 ბაიტში 10 ასო ეტევა. შეზღუდვები სიმბოლოებში ან ბაიტებში გააზრებულად უნდა დადგინდეს და შემოწმდეს და არა შემთხვევით."),
      ),
    ],
  },
  {
    id: "two-pointers",
    area: "algorithms",
    group: "searching",
    title: tr("Two pointers and sliding window", "Два указателя и скользящее окно", "ორი მაჩვენებელი და მოცურავე ფანჯარა"),
    summary: tr("Turning many O(n²) array problems into O(n) by moving two indexes through the data instead of trying every pair.", "Как превратить многие задачи на массивах из O(n²) в O(n), двигая два индекса по данным вместо перебора всех пар.", "როგორ ვაქციოთ მასივებზე ბევრი ამოცანა O(n²)-დან O(n)-ად, მონაცემებში ორი ინდექსის გადაადგილებით, ყველა წყვილის გადარჩევის ნაცვლად."),
    prereqs: ["arrays", "complexity"],
    recommended: ["binary-search"],
    minutes: 16,
    body: [
      P(
        "Many questions about arrays sound like “find a pair” or “find a stretch” that satisfies something. Checking every pair or every stretch takes O(n²) time. If the data has the right structure (sorted, or the condition changes predictably as the stretch grows), two indexes that only move forward can find the answer in one pass.",
        "Многие вопросы о массивах звучат как «найти пару» или «найти отрезок», удовлетворяющие условию. Проверка всех пар или отрезков занимает O(n²). Если у данных подходящая структура (они отсортированы или условие предсказуемо меняется при росте отрезка), два индекса, которые движутся только вперёд, находят ответ за один проход.",
        "მასივებზე ბევრი კითხვა ჟღერს როგორც „იპოვე წყვილი“ ან „იპოვე მონაკვეთი“, რომელიც პირობას აკმაყოფილებს. ყველა წყვილის ან მონაკვეთის შემოწმება O(n²) დროს იკავებს. თუ მონაცემებს შესაფერისი სტრუქტურა აქვს (დალაგებულია ან პირობა მონაკვეთის ზრდისას პროგნოზირებადად იცვლება), ორი ინდექსი, რომლებიც მხოლოდ წინ მოძრაობს, პასუხს ერთ გავლაში პოულობს.",
      ),
      H("Pointers from both ends", "Указатели с двух концов", "მაჩვენებლები ორივე ბოლოდან"),
      P(
        "In a **sorted** array, to find two numbers with a given sum, start one pointer at each end. If the sum is too small, the only way to increase it is to move the left pointer right; if too big, move the right pointer left. Each step rules out a whole row of pairs, so the search is O(n).",
        "Чтобы найти в **отсортированном** массиве два числа с заданной суммой, поставьте указатели на оба конца. Если сумма мала, увеличить её можно только сдвинув левый указатель вправо; если велика — правый влево. Каждый шаг отбрасывает целый ряд пар, поэтому поиск занимает O(n).",
        "**დალაგებულ** მასივში მოცემული ჯამის მქონე ორი რიცხვის საპოვნელად მაჩვენებლები ორივე ბოლოზე დააყენეთ. თუ ჯამი მცირეა, მისი გაზრდა მხოლოდ მარცხენა მაჩვენებლის მარჯვნივ გადაწევით შეიძლება; თუ დიდია — მარჯვენასი მარცხნივ. ყოველი ნაბიჯი წყვილების მთელ რიგს გამორიცხავს, ამიტომ ძებნა O(n)-ია.",
      ),
      CODE(`
def has_pair(sorted_nums, target):
    lo, hi = 0, len(sorted_nums) - 1
    while lo < hi:
        s = sorted_nums[lo] + sorted_nums[hi]
        if s == target:
            return True
        if s < target:
            lo += 1          # need a bigger sum
        else:
            hi -= 1          # need a smaller sum
    return False
`),
      H("Sliding window", "Скользящее окно", "მოცურავე ფანჯარა"),
      P(
        "For a stretch of consecutive items, keep a **window** `[left, right]` and a running summary of it (a sum, a count of characters). Move `right` to grow the window, and move `left` to shrink it when it breaks the rule. Each item enters and leaves the window at most once, so the whole scan is O(n), not O(n·k).",
        "Для отрезка из подряд идущих элементов храните **окно** `[left, right]` и текущую сводку по нему (сумму, счётчик символов). Сдвигайте `right`, чтобы расширить окно, и `left`, чтобы сузить его, когда оно нарушает правило. Каждый элемент входит в окно и выходит из него не более одного раза, поэтому весь проход — O(n), а не O(n·k).",
        "მიმდევრობით მდგარი ელემენტების მონაკვეთისთვის შეინახეთ **ფანჯარა** `[left, right]` და მისი მიმდინარე შეჯამება (ჯამი, სიმბოლოების მთვლელი). გადაწიეთ `right` ფანჯრის გასაფართოებლად და `left` მის შესავიწროებლად, როცა ის წესს არღვევს. ყოველი ელემენტი ფანჯარაში შედის და გამოდის მაქსიმუმ ერთხელ, ამიტომ მთელი გავლა O(n)-ია და არა O(n·k).",
      ),
      CODE(`
def best_week(daily_sales, k=7):
    window = sum(daily_sales[:k])
    best = window
    for right in range(k, len(daily_sales)):
        window += daily_sales[right] - daily_sales[right - k]   # slide by one day
        best = max(best, window)
    return best
`),
      CX([BEST, "O(n)", "O(1)"], [WORST, "O(n)", "O(1)"]),
      TIP(
        "Signals that these techniques apply: the input is sorted (or you can sort it), the question is about pairs or contiguous stretches, and the brute force is two nested loops over the same array.",
        "Признаки, что эти приёмы подходят: вход отсортирован (или его можно отсортировать), вопрос о парах или непрерывных отрезках, а перебор — два вложенных цикла по одному массиву.",
        "ნიშნები, რომ ეს ხერხები გამოდგება: შესავალი დალაგებულია (ან მისი დალაგება შეიძლება), კითხვა წყვილებს ან უწყვეტ მონაკვეთებს ეხება, ხოლო გადარჩევა ერთსა და იმავე მასივზე ორი ჩადგმული ციკლია.",
      ),
      WARN(
        "Common mistakes: using the two-ends method on unsorted data (it silently skips valid pairs), recomputing the whole window sum at every step (back to O(n·k)), and off-by-one errors at the window edges. Test with empty arrays, a single item and k equal to the length.",
        "Частые ошибки: метод «с двух концов» на неотсортированных данных (он молча пропускает подходящие пары), пересчёт всей суммы окна на каждом шаге (снова O(n·k)) и ошибки на единицу на краях окна. Проверяйте на пустом массиве, одном элементе и k, равном длине.",
        "ხშირი შეცდომები: „ორივე ბოლოდან“ მეთოდი დაულაგებელ მონაცემებზე (ის ჩუმად ტოვებს შესაფერის წყვილებს), ფანჯრის მთელი ჯამის თავიდან გამოთვლა ყოველ ნაბიჯზე (ისევ O(n·k)) და ერთით ცდომილებები ფანჯრის კიდეებზე. შეამოწმეთ ცარიელ მასივზე, ერთ ელემენტზე და k-ზე, რომელიც სიგრძის ტოლია.",
      ),
    ],
    exercises: [
      write(
        "two-pointers-1",
        "intermediate",
        tr("Write `has_pair(nums, target)` for a **sorted** list: return `True` if two different positions add up to `target`. Use two pointers, not nested loops.", "Напишите `has_pair(nums, target)` для **отсортированного** списка: верните `True`, если два разных элемента дают в сумме `target`. Используйте два указателя, а не вложенные циклы.", "დაწერეთ `has_pair(nums, target)` **დალაგებული** სიისთვის: დააბრუნეთ `True`, თუ ორი განსხვავებული ელემენტის ჯამი `target`-ია. გამოიყენეთ ორი მაჩვენებელი და არა ჩადგმული ციკლები."),
        {
          fn: "has_pair",
          starter: `def has_pair(nums, target):\n    return False`,
          tests: [["[1, 3, 4, 6, 9], 10", "True"], ["[1, 3, 4, 6, 9], 2", "False"], ["[], 5", "False"], ["[5], 10", "False"], ["[2, 5, 5, 8], 10", "True"]],
          solution: `def has_pair(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo < hi:\n        s = nums[lo] + nums[hi]\n        if s == target:\n            return True\n        if s < target:\n            lo += 1\n        else:\n            hi -= 1\n    return False`,
        },
        [tr("Start with `lo = 0` and `hi = len(nums) - 1`, and loop while `lo < hi`.", "Начните с `lo = 0` и `hi = len(nums) - 1` и повторяйте, пока `lo < hi`.", "დაიწყეთ `lo = 0`-ით და `hi = len(nums) - 1`-ით და გაიმეორეთ, სანამ `lo < hi`."), tr("Too small a sum → move `lo` right; too big → move `hi` left.", "Сумма мала → сдвиньте `lo` вправо; велика → `hi` влево.", "ჯამი მცირეა → `lo` მარჯვნივ; დიდია → `hi` მარცხნივ.")],
        tr("`lo < hi` guarantees two different positions, so `[5]` with target 10 is correctly `False`. Each step moves one pointer, so at most n − 1 steps.", "`lo < hi` гарантирует две разные позиции, поэтому `[5]` с целью 10 правильно даёт `False`. На каждом шаге движется один указатель, значит, шагов не больше n − 1.", "`lo < hi` ორ განსხვავებულ პოზიციას უზრუნველყოფს, ამიტომ `[5]` 10-ის მიზნით სწორად იძლევა `False`-ს. ყოველ ნაბიჯზე ერთი მაჩვენებელი მოძრაობს, ანუ ნაბიჯები მაქსიმუმ n − 1-ია."),
      ),
      write(
        "two-pointers-2",
        "intermediate",
        tr("Write `max_window_sum(nums, k)` returning the largest sum of `k` consecutive numbers (assume `1 ≤ k ≤ len(nums)`). Slide the window instead of re-adding it each time.", "Напишите `max_window_sum(nums, k)`, возвращающую наибольшую сумму `k` подряд идущих чисел (считайте, что `1 ≤ k ≤ len(nums)`). Сдвигайте окно, а не складывайте его каждый раз заново.", "დაწერეთ `max_window_sum(nums, k)`, რომელიც `k` მიმდევრობითი რიცხვის უდიდეს ჯამს აბრუნებს (ჩათვალეთ, რომ `1 ≤ k ≤ len(nums)`). ფანჯარა გადაწიეთ და არა ყოველ ჯერზე თავიდან შეკრიბეთ."),
        {
          fn: "max_window_sum",
          starter: `def max_window_sum(nums, k):\n    return 0`,
          tests: [["[2, 1, 5, 1, 3, 2], 3", "9"], ["[4, -1, 2], 1", "4"], ["[-3, -2, -5], 2", "-5"], ["[1, 2, 3], 3", "6"]],
          solution: `def max_window_sum(nums, k):\n    window = sum(nums[:k])\n    best = window\n    for right in range(k, len(nums)):\n        window += nums[right] - nums[right - k]\n        best = max(best, window)\n    return best`,
        },
        [tr("Start with the sum of the first `k` numbers.", "Начните с суммы первых `k` чисел.", "დაიწყეთ პირველი `k` რიცხვის ჯამით."), tr("Moving one step adds `nums[right]` and removes `nums[right - k]`. Do not start `best` at 0: all sums may be negative.", "Шаг вперёд добавляет `nums[right]` и убирает `nums[right - k]`. Не начинайте `best` с 0 — все суммы могут быть отрицательными.", "წინ ნაბიჯი ამატებს `nums[right]`-ს და აშორებს `nums[right - k]`-ს. `best` 0-დან ნუ დაიწყებთ — ყველა ჯამი შეიძლება უარყოფითი იყოს.")],
        tr("Each step costs O(1), so the scan is O(n). Starting `best` from the first window rather than 0 handles all-negative inputs.", "Каждый шаг стоит O(1), поэтому проход — O(n). Начальное `best` из первого окна, а не 0, корректно обрабатывает целиком отрицательные данные.", "ყოველი ნაბიჯი O(1) ღირს, ამიტომ გავლა O(n)-ია. `best`-ის პირველი ფანჯრიდან და არა 0-დან დაწყება სრულიად უარყოფით მონაცემებს სწორად ამუშავებს."),
      ),
      mcq(
        "two-pointers-3",
        "intermediate",
        tr("Why can't you use the two-ends method on `[7, 1, 9, 3]` to find a pair summing to 10?", "Почему нельзя применить метод «с двух концов» к `[7, 1, 9, 3]`, чтобы найти пару с суммой 10?", "რატომ არ შეიძლება „ორივე ბოლოდან“ მეთოდის გამოყენება `[7, 1, 9, 3]`-ზე 10-ის ჯამის მქონე წყვილის საპოვნელად?"),
        [[tr("Moving a pointer only changes the sum in a known direction when the array is sorted", "Сдвиг указателя меняет сумму в известную сторону, только если массив отсортирован", "მაჩვენებლის გადაწევა ჯამს ცნობილი მიმართულებით მხოლოდ დალაგებულ მასივში ცვლის"), true], [tr("The array has an even length", "У массива чётная длина", "მასივს ლუწი სიგრძე აქვს")], [tr("Two pointers only work on strings", "Два указателя работают только со строками", "ორი მაჩვენებელი მხოლოდ სტრიქონებზე მუშაობს")], [tr("There is no such pair", "Такой пары нет", "ასეთი წყვილი არ არსებობს"), false, tr("There is: 7 + 3 and 1 + 9.", "Есть: 7 + 3 и 1 + 9.", "არსებობს: 7 + 3 და 1 + 9.")]],
        [tr("What does moving the left pointer right guarantee in a sorted array?", "Что гарантирует сдвиг левого указателя вправо в отсортированном массиве?", "რას უზრუნველყოფს დალაგებულ მასივში მარცხენა მაჩვენებლის მარჯვნივ გადაწევა?")],
        tr("The method relies on “moving left makes the sum bigger”. Without order, a move can make it smaller, and valid pairs get skipped. Sort first (O(n log n)), or use a set of seen values (O(n)).", "Метод опирается на то, что «сдвиг левого увеличивает сумму». Без порядка сдвиг может её уменьшить, и подходящие пары пропускаются. Сначала отсортируйте (O(n log n)) или используйте множество увиденных значений (O(n)).", "მეთოდი ეყრდნობა იმას, რომ „მარცხენას გადაწევა ჯამს ზრდის“. თანმიმდევრობის გარეშე გადაწევამ შეიძლება ის შეამციროს და შესაფერისი წყვილები გამოიტოვება. ჯერ დაალაგეთ (O(n log n)) ან გამოიყენეთ ნანახი მნიშვნელობების სიმრავლე (O(n))."),
      ),
    ],
  },
  {
    id: "divide-conquer",
    area: "algorithms",
    group: "basics",
    title: tr("Divide and conquer", "Разделяй и властвуй", "დაყავი და იბატონე"),
    summary: tr("Solving a problem by splitting it into smaller copies of itself, and reading the cost from the recurrence.", "Решение задачи разбиением на меньшие копии самой себя и оценка стоимости по рекуррентному соотношению.", "ამოცანის ამოხსნა მისივე პატარა ასლებად დაყოფით და ღირებულების შეფასება რეკურენტული თანაფარდობით."),
    prereqs: ["recursion", "complexity"],
    minutes: 16,
    body: [
      P(
        "Divide and conquer has three steps: **divide** the input into smaller parts, **conquer** each part by solving it the same way (recursively), and **combine** the partial answers. Binary search, merge sort, quick sort and fast exponentiation are all this one idea.",
        "«Разделяй и властвуй» — это три шага: **разделить** вход на меньшие части, **покорить** каждую часть тем же способом (рекурсивно) и **объединить** частичные ответы. Двоичный поиск, сортировка слиянием, быстрая сортировка и быстрое возведение в степень — всё это одна идея.",
        "„დაყავი და იბატონე“ სამი ნაბიჯია: შესავლის პატარა ნაწილებად **დაყოფა**, ყოველი ნაწილის იმავე გზით (რეკურსიულად) **დაპყრობა** და ნაწილობრივი პასუხების **გაერთიანება**. ორობითი ძებნა, შერწყმით დალაგება, სწრაფი დალაგება და სწრაფი ახარისხება — ყველა ერთი და იგივე იდეაა.",
      ),
      H("Example: power in log n steps", "Пример: степень за log n шагов", "მაგალითი: ხარისხი log n ნაბიჯში"),
      P(
        "Computing xⁿ with a loop takes n multiplications. But xⁿ = (x^(n/2))² when n is even, and x · xⁿ⁻¹ when it is odd. Each step halves n, so about log₂ n steps are enough: 2¹⁰⁰⁰ needs around 15 multiplications instead of 1000. This trick is the core of modern cryptography.",
        "Вычисление xⁿ циклом требует n умножений. Но xⁿ = (x^(n/2))², если n чётно, и x · xⁿ⁻¹, если нечётно. Каждый шаг уменьшает n вдвое, поэтому хватает около log₂ n шагов: для 2¹⁰⁰⁰ нужно примерно 15 умножений вместо 1000. Этот приём лежит в основе современной криптографии.",
        "xⁿ-ის ციკლით გამოთვლას n გამრავლება სჭირდება. მაგრამ xⁿ = (x^(n/2))², თუ n ლუწია, და x · xⁿ⁻¹, თუ კენტია. ყოველი ნაბიჯი n-ს ორჯერ ამცირებს, ამიტომ დაახლოებით log₂ n ნაბიჯი საკმარისია: 2¹⁰⁰⁰-ს დაახლოებით 15 გამრავლება სჭირდება 1000-ის ნაცვლად. ეს ხერხი თანამედროვე კრიპტოგრაფიის საფუძველია.",
      ),
      CODE(`
def power(x, n):
    if n == 0:
        return 1
    half = power(x, n // 2)      # solve ONE smaller problem
    if n % 2 == 0:
        return half * half       # combine
    return half * half * x
`),
      H("Reading the cost from a recurrence", "Стоимость по рекуррентному соотношению", "ღირებულება რეკურენტული თანაფარდობით"),
      P(
        "Write the running time as T(n) = a·T(n/b) + (work to divide and combine). Three patterns cover most cases you will meet:",
        "Запишите время работы как T(n) = a·T(n/b) + (работа на разделение и объединение). Три шаблона покрывают большинство встречающихся случаев:",
        "ჩაწერეთ მუშაობის დრო, როგორც T(n) = a·T(n/b) + (დაყოფისა და გაერთიანების სამუშაო). სამი შაბლონი შემხვედრი შემთხვევების უმეტესობას ფარავს:",
      ),
      UL(
        tr("T(n) = T(n/2) + O(1): one half, constant extra work → **O(log n)** (binary search, power).", "T(n) = T(n/2) + O(1): одна половина, постоянная доп. работа → **O(log n)** (двоичный поиск, степень).", "T(n) = T(n/2) + O(1): ერთი ნახევარი, მუდმივი დამატებითი სამუშაო → **O(log n)** (ორობითი ძებნა, ხარისხი)."),
        tr("T(n) = 2T(n/2) + O(n): two halves, linear combine → **O(n log n)** (merge sort): log n levels, each doing n work.", "T(n) = 2T(n/2) + O(n): две половины, линейное объединение → **O(n log n)** (слияние): log n уровней, на каждом работа n.", "T(n) = 2T(n/2) + O(n): ორი ნახევარი, წრფივი გაერთიანება → **O(n log n)** (შერწყმა): log n დონე, თითოეულზე n სამუშაო."),
        tr("T(n) = 2T(n/2) + O(1): two halves, constant combine → **O(n)** (e.g. the maximum of an array by halves).", "T(n) = 2T(n/2) + O(1): две половины, постоянное объединение → **O(n)** (например, максимум массива по половинам).", "T(n) = 2T(n/2) + O(1): ორი ნახევარი, მუდმივი გაერთიანება → **O(n)** (მაგ. მასივის მაქსიმუმი ნახევრებით)."),
      ),
      WARN(
        "Common mistakes: calling the recursive function twice on the same half (`power(x, n//2) * power(x, n//2)` makes the power O(n) again), forgetting the base case, and splitting into parts that do not get smaller (for example, splitting `[lo, hi]` into `[lo, mid]` when mid = hi loops forever).",
        "Частые ошибки: двойной вызов рекурсии для одной и той же половины (`power(x, n//2) * power(x, n//2)` снова делает степень O(n)), забытый базовый случай и разбиение на части, которые не уменьшаются (например, деление `[lo, hi]` на `[lo, mid]` при mid = hi зацикливается).",
        "ხშირი შეცდომები: რეკურსიის ორჯერ გამოძახება ერთსა და იმავე ნახევარზე (`power(x, n//2) * power(x, n//2)` ხარისხს ისევ O(n)-ად აქცევს), დავიწყებული საბაზო შემთხვევა და ნაწილებად დაყოფა, რომლებიც არ მცირდება (მაგ. `[lo, hi]`-ის `[lo, mid]`-ად დაყოფა, როცა mid = hi, უსასრულო ციკლს იძლევა).",
      ),
    ],
    exercises: [
      write(
        "divide-conquer-1",
        "intermediate",
        tr("Write `power(x, n)` for a whole number `n ≥ 0` using divide and conquer, without `**` or `pow`. It must be fast enough for `n = 10**6`.", "Напишите `power(x, n)` для целого `n ≥ 0` методом «разделяй и властвуй», без `**` и `pow`. Функция должна быстро работать при `n = 10**6`.", "დაწერეთ `power(x, n)` მთელი `n ≥ 0`-ისთვის „დაყავი და იბატონე“ მეთოდით, `**`-ისა და `pow`-ის გარეშე. ფუნქცია სწრაფად უნდა მუშაობდეს `n = 10**6`-ზე."),
        {
          fn: "power",
          starter: `def power(x, n):\n    result = 1\n    return result`,
          tests: [["2, 10", "1024"], ["3, 0", "1"], ["5, 1", "5"], ["1, 1000000", "1"], ["2, 61", "2305843009213693952"]],
          solution: `def power(x, n):\n    if n == 0:\n        return 1\n    half = power(x, n // 2)\n    if n % 2 == 0:\n        return half * half\n    return half * half * x`,
          forbid: ["pow"],
        },
        [tr("Base case: anything to the power 0 is 1.", "Базовый случай: что угодно в степени 0 равно 1.", "საბაზო შემთხვევა: ნებისმიერი რამ 0 ხარისხში 1-ია."), tr("Compute `half = power(x, n // 2)` once, then square it, multiplying by `x` once more if `n` is odd.", "Вычислите `half = power(x, n // 2)` один раз, затем возведите в квадрат и, если `n` нечётно, ещё раз умножьте на `x`.", "გამოთვალეთ `half = power(x, n // 2)` ერთხელ, შემდეგ აიყვანეთ კვადრატში და, თუ `n` კენტია, კიდევ ერთხელ გაამრავლეთ `x`-ზე.")],
        tr("One recursive call per level and log₂ n levels: about 20 calls for a million, instead of a million multiplications. Calling `power(x, n // 2)` twice would bring it back to O(n).", "Один рекурсивный вызов на уровень и log₂ n уровней: около 20 вызовов для миллиона вместо миллиона умножений. Двойной вызов `power(x, n // 2)` вернул бы O(n).", "ერთი რეკურსიული გამოძახება დონეზე და log₂ n დონე: დაახლოებით 20 გამოძახება მილიონისთვის, მილიონი გამრავლების ნაცვლად. `power(x, n // 2)`-ის ორჯერ გამოძახება O(n)-ს დააბრუნებდა."),
      ),
      mcq(
        "divide-conquer-2",
        "intermediate",
        tr("An algorithm splits the input in half, solves **both** halves, and merges them in linear time. What is its running time?", "Алгоритм делит вход пополам, решает **обе** половины и объединяет их за линейное время. Каково время работы?", "ალგორითმი შესავალს შუაზე ყოფს, **ორივე** ნახევარს ხსნის და მათ წრფივ დროში აერთიანებს. რა არის მუშაობის დრო?"),
        [["O(n log n)", true], ["O(log n)", false, tr("That is when only one half is solved and the extra work is constant.", "Так бывает, когда решается только одна половина и доп. работа постоянна.", "ასეა, როცა მხოლოდ ერთი ნახევარი იხსნება და დამატებითი სამუშაო მუდმივია.")], ["O(n²)", false, tr("Splitting evenly keeps the depth at log n; quadratic time comes from very uneven splits.", "Ровное деление держит глубину log n; квадратичное время дают сильно неравные разбиения.", "თანაბარი დაყოფა სიღრმეს log n-ზე ინარჩუნებს; კვადრატულ დროს ძალიან არათანაბარი დაყოფა იძლევა.")], ["O(n)"]],
        [tr("How many levels of splitting are there, and how much work is done on each level in total?", "Сколько уровней разбиения и сколько всего работы на каждом уровне?", "რამდენი დაყოფის დონეა და რამდენი სამუშაოა ჯამში ყოველ დონეზე?")],
        tr("T(n) = 2T(n/2) + O(n). There are log₂ n levels, and the merges on each level touch all n items, so n · log n. This is merge sort.", "T(n) = 2T(n/2) + O(n). Уровней log₂ n, и слияния на каждом уровне затрагивают все n элементов, итого n · log n. Это сортировка слиянием.", "T(n) = 2T(n/2) + O(n). დონეები log₂ n-ია და შერწყმები ყოველ დონეზე ყველა n ელემენტს ეხება, სულ n · log n. ეს შერწყმით დალაგებაა."),
      ),
      order(
        "divide-conquer-3",
        "beginner",
        tr("Put the steps of merge sort, seen as divide and conquer, in order.", "Расставьте шаги сортировки слиянием, рассмотренной как «разделяй и властвуй».", "დაალაგეთ შერწყმით დალაგების ნაბიჯები, განხილული როგორც „დაყავი და იბატონე“."),
        [tr("If the list has 0 or 1 items, return it: it is already sorted", "Если в списке 0 или 1 элемент — вернуть его: он уже отсортирован", "თუ სიაში 0 ან 1 ელემენტია — დააბრუნე: ის უკვე დალაგებულია"), tr("Split the list into two halves", "Разделить список на две половины", "სიის ორ ნახევრად გაყოფა"), tr("Sort each half recursively", "Рекурсивно отсортировать каждую половину", "თითოეული ნახევრის რეკურსიულად დალაგება"), tr("Merge the two sorted halves into one sorted list", "Слить две отсортированные половины в один отсортированный список", "ორი დალაგებული ნახევრის ერთ დალაგებულ სიად შერწყმა")],
        [tr("The base case is checked before anything else.", "Базовый случай проверяется первым.", "საბაზო შემთხვევა პირველი მოწმდება.")],
        tr("Base case, divide, conquer, combine. The work happens in the merge; the splitting itself is cheap.", "Базовый случай, разделение, покорение, объединение. Основная работа — в слиянии, а само деление дешёвое.", "საბაზო შემთხვევა, დაყოფა, დაპყრობა, გაერთიანება. ძირითადი სამუშაო შერწყმაშია, თავად დაყოფა კი იაფია."),
      ),
      fill(
        "divide-conquer-4",
        "beginner",
        tr("Binary search follows T(n) = T(n/2) + O(1). Fill in its running time.", "Двоичный поиск подчиняется T(n) = T(n/2) + O(1). Впишите его время работы.", "ორობითი ძებნა ემორჩილება T(n) = T(n/2) + O(1)-ს. ჩაწერეთ მისი მუშაობის დრო."),
        `T(n) = T(n/2) + O(1)   =>   O(____)`,
        ["log n", "logn", "log(n)", "log2 n", "log₂ n"],
        [tr("How many times can you halve n before reaching 1?", "Сколько раз можно разделить n пополам, прежде чем дойдёте до 1?", "რამდენჯერ შეიძლება n-ის შუაზე გაყოფა 1-მდე მისვლამდე?")],
        tr("Halving n until it reaches 1 takes log₂ n steps, each costing O(1), so O(log n).", "Чтобы уменьшить n вдвое до 1, нужно log₂ n шагов, каждый стоит O(1), значит O(log n).", "n-ის შუაზე გაყოფას 1-მდე log₂ n ნაბიჯი სჭირდება, თითოეული O(1) ღირს, ანუ O(log n)."),
      ),
    ],
  },
];

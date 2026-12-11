import type { Topic } from "../types";
import { CODE, H, mcq, OL, order, P, predict, SUMMARY, TABLE, TIP, tr, UL, VIZ, WARN } from "./dsl";

/**
 * Level 1: computer science before any code. Written for someone who has never programmed:
 * every term is introduced before it is used, and code appears only as a supporting example.
 */
export const FOUNDATIONS: Topic[] = [
  {
    id: "what-is-cs",
    area: "foundations",
    title: tr("What computer science is", "Что такое информатика", "რა არის კომპიუტერული მეცნიერება"),
    summary: tr(
      "Computer science, programming and algorithms: three words that are often mixed up, and how they fit together.",
      "Информатика, программирование и алгоритмы: три слова, которые часто путают, и как они связаны.",
      "კომპიუტერული მეცნიერება, პროგრამირება და ალგორითმები: სამი სიტყვა, რომლებიც ხშირად ერევათ, და როგორ უკავშირდება ისინი ერთმანეთს.",
    ),
    prereqs: [],
    minutes: 10,
    body: [
      P(
        "**Computer science** studies how information can be represented and processed step by step: which problems can be solved by following exact rules, how to do it, and how much time and memory it takes. Computers are its main tool, not its subject. The questions it asks would make sense even with pencil and paper.",
        "**Информатика** изучает, как представлять и обрабатывать информацию шаг за шагом: какие задачи решаются следованием точным правилам, как именно и сколько это стоит по времени и памяти. Компьютер — её главный инструмент, а не предмет. Её вопросы имели бы смысл и с карандашом и бумагой.",
        "**კომპიუტერული მეცნიერება** შეისწავლის, როგორ წარმოვადგინოთ და დავამუშაოთ ინფორმაცია ნაბიჯ-ნაბიჯ: რომელი ამოცანები იხსნება ზუსტი წესების მიყოლით, როგორ და რა დრო და მეხსიერება სჭირდება ამას. კომპიუტერი მისი მთავარი ხელსაწყოა და არა საგანი. მისი კითხვები ფანქრითა და ქაღალდითაც აზრიანი იქნებოდა.",
      ),
      P(
        "An **algorithm** is a finite list of precise steps that turns an input into an output. \"Find the most expensive product\" becomes an algorithm once it is exact: look at the first price and remember it; for every next price, if it is bigger, remember that one instead; at the end, the remembered price is the answer. Anyone who follows these steps gets the same result, and that is the point.",
        "**Алгоритм** — это конечный список точных шагов, который превращает входные данные в результат. «Найти самый дорогой товар» становится алгоритмом, когда это сказано точно: посмотри на первую цену и запомни её; для каждой следующей цены, если она больше, запомни её вместо прежней; в конце запомненная цена и есть ответ. Любой, кто выполнит эти шаги, получит тот же результат, — в этом весь смысл.",
        "**ალგორითმი** არის ზუსტი ნაბიჯების სასრული სია, რომელიც შემავალ მონაცემებს შედეგად აქცევს. „იპოვე ყველაზე ძვირი პროდუქტი“ ალგორითმად იქცევა, როცა ზუსტად ითქმება: შეხედე პირველ ფასს და დაიმახსოვრე; ყოველი შემდეგი ფასისთვის, თუ ის მეტია, დაიმახსოვრე ის წინას ნაცვლად; ბოლოს დამახსოვრებული ფასი არის პასუხი. ვინც ამ ნაბიჯებს შეასრულებს, ერთსა და იმავე შედეგს მიიღებს — სწორედ ეს არის მთავარი.",
      ),
      P(
        "**Programming** is writing an algorithm in a language a computer can run. The algorithm is the idea; the program is one exact way of writing it down. The same algorithm can be written in Python, JavaScript or C, and the program can be correct or contain mistakes even when the idea is right.",
        "**Программирование** — это запись алгоритма на языке, который компьютер может выполнить. Алгоритм — это идея, программа — один конкретный способ её записать. Один и тот же алгоритм можно написать на Python, JavaScript или C, и программа может содержать ошибки, даже если идея верна.",
        "**პროგრამირება** არის ალგორითმის ჩაწერა ენაზე, რომლის შესრულებაც კომპიუტერს შეუძლია. ალგორითმი იდეაა, პროგრამა კი მისი ჩაწერის ერთი კონკრეტული გზა. ერთი და იგივე ალგორითმი შეიძლება დაიწეროს Python-ზე, JavaScript-ზე ან C-ზე, და პროგრამა შეიძლება შეიცავდეს შეცდომებს მაშინაც, როცა იდეა სწორია.",
      ),
      TABLE(
        [tr("Word", "Слово", "სიტყვა"), tr("What it is", "Что это", "რა არის"), tr("Example", "Пример", "მაგალითი")],
        [
          [tr("Problem", "Задача", "ამოცანა"), tr("What must be found or done, with what is given", "Что нужно найти или сделать и что дано", "რა უნდა ვიპოვოთ ან გავაკეთოთ და რა არის მოცემული"), tr("Prices of 500 products → the highest", "Цены 500 товаров → самая высокая", "500 პროდუქტის ფასი → ყველაზე მაღალი")],
          [tr("Algorithm", "Алгоритм", "ალგორითმი"), tr("Exact steps that solve it", "Точные шаги, которые её решают", "ზუსტი ნაბიჯები, რომლებიც მას ხსნის"), tr("Remember the biggest price seen so far", "Помнить самую большую цену из увиденных", "დაიმახსოვრე აქამდე ნანახი ყველაზე დიდი ფასი")],
          [tr("Program", "Программа", "პროგრამა"), tr("The algorithm written in a language", "Алгоритм, записанный на языке", "ენაზე ჩაწერილი ალგორითმი"), "best = max(prices)"],
          [tr("Computer", "Компьютер", "კომპიუტერი"), tr("The machine that runs the program", "Машина, которая выполняет программу", "მანქანა, რომელიც პროგრამას ასრულებს"), tr("Laptop, phone, server", "Ноутбук, телефон, сервер", "ლეპტოპი, ტელეფონი, სერვერი")],
        ],
      ),
      H("What makes steps an algorithm", "Что делает шаги алгоритмом", "რა აქცევს ნაბიჯებს ალგორითმად"),
      UL(
        tr("**Precise**: each step means one thing. \"Add a bit of salt\" is not precise; \"add 5 grams\" is.", "**Точность**: каждый шаг значит одно. «Посолить немного» — неточно, «добавить 5 граммов» — точно.", "**სიზუსტე**: ყოველი ნაბიჯი ერთ რამეს ნიშნავს. „ცოტა მარილი“ ზუსტი არ არის, „5 გრამი“ — ზუსტია."),
        tr("**Finite**: it stops after a limited number of steps, for every allowed input.", "**Конечность**: для любого допустимого входа он останавливается за ограниченное число шагов.", "**სასრულობა**: ნებისმიერი დასაშვები შემავალი მონაცემისთვის ის შეზღუდული რაოდენობის ნაბიჯში ჩერდება."),
        tr("**Input and output**: it is clear what it receives and what it gives back.", "**Вход и выход**: понятно, что он получает и что отдаёт.", "**შესავალი და გამოსავალი**: ნათელია, რას იღებს და რას აბრუნებს."),
        tr("**Correct**: for every allowed input the output is the right answer, not just for the examples you tried.", "**Корректность**: для любого допустимого входа ответ правильный, а не только для проверенных примеров.", "**სისწორე**: ყოველი დასაშვები შესავლისთვის პასუხი სწორია და არა მხოლოდ გამოცდილი მაგალითებისთვის."),
      ),
      TIP(
        "Two algorithms can solve the same problem at very different speeds. Finding a name in a sorted list of a million names takes about 20 checks with binary search, and up to a million by checking each name. Comparing such costs is a large part of computer science.",
        "Два алгоритма могут решать одну задачу с очень разной скоростью. Найти имя в отсортированном списке из миллиона имён двоичным поиском — около 20 проверок, а перебором — до миллиона. Сравнение таких затрат — большая часть информатики.",
        "ორ ალგორითმს ერთი და იგივე ამოცანის ამოხსნა შეუძლია სრულიად განსხვავებული სიჩქარით. მილიონი სახელის დალაგებულ სიაში სახელის პოვნას ორობითი ძებნით დაახლოებით 20 შემოწმება სჭირდება, სათითაოდ გადარჩევით კი — მილიონამდე. ასეთი დანახარჯების შედარება კომპიუტერული მეცნიერების დიდი ნაწილია.",
      ),
      SUMMARY({
        remember: [
          tr("An algorithm is a finite list of precise steps from input to output.", "Алгоритм — конечный список точных шагов от входа к выходу.", "ალგორითმი არის ზუსტი ნაბიჯების სასრული სია შესავლიდან გამოსავლამდე."),
          tr("A program is one way of writing an algorithm in a language a computer runs.", "Программа — один из способов записать алгоритм на языке, который выполняет компьютер.", "პროგრამა არის ალგორითმის ჩაწერის ერთ-ერთი გზა ენაზე, რომელსაც კომპიუტერი ასრულებს."),
          tr("Computer science asks what can be computed, how, and at what cost in time and memory.", "Информатика спрашивает, что можно вычислить, как и какой ценой по времени и памяти.", "კომპიუტერული მეცნიერება კითხულობს, რისი გამოთვლა შეიძლება, როგორ და რა ფასად დროისა და მეხსიერების თვალსაზრისით."),
        ],
        terms: [
          [tr("Input", "Вход", "შესავალი"), tr("The data an algorithm starts from.", "Данные, с которых начинает алгоритм.", "მონაცემები, რომლებითაც ალგორითმი იწყება.")],
          [tr("Output", "Выход", "გამოსავალი"), tr("The result it gives back.", "Результат, который он отдаёт.", "შედეგი, რომელსაც ის აბრუნებს.")],
        ],
        mistakes: [tr("Testing an idea on one example and calling it correct.", "Проверить идею на одном примере и считать её верной.", "იდეის ერთ მაგალითზე შემოწმება და მისი სწორად ჩათვლა.")],
      }),
    ],
    exercises: [
      mcq(
        "cs-alg-1",
        "beginner",
        tr("Which of these is an algorithm?", "Что из этого является алгоритмом?", "რომელია ამათგან ალგორითმი?"),
        [
          [tr("\"Sort the cards somehow until they look right\"", "«Как-нибудь разложить карты, пока не будет хорошо»", "„როგორმე დაალაგე ბარათები, სანამ კარგად არ გამოჩნდება“"), false, tr("\"Somehow\" and \"look right\" are not precise steps.", "«Как-нибудь» и «хорошо» — не точные шаги.", "„როგორმე“ და „კარგად“ ზუსტი ნაბიჯები არ არის.")],
          [tr("\"Compare each pair of neighbours and swap them if the left is larger; repeat until no swap happens\"", "«Сравнивать каждую пару соседей и менять, если левый больше; повторять, пока обменов нет»", "„შეადარე მეზობლების ყოველი წყვილი და გაცვალე, თუ მარცხენა მეტია; გაიმეორე, სანამ გაცვლა აღარ მოხდება“"), true],
          [tr("\"Be faster than other programs\"", "«Быть быстрее других программ»", "„იყავი სხვა პროგრამებზე სწრაფი“"), false, tr("That is a wish, not a list of steps.", "Это пожелание, а не список шагов.", "ეს სურვილია და არა ნაბიჯების სია.")],
        ],
        [tr("Could two people follow it and get exactly the same result?", "Смогут ли два человека выполнить это и получить одинаковый результат?", "შეძლებს თუ არა ორი ადამიანი ამის შესრულებას და ერთნაირი შედეგის მიღებას?")],
        tr("Only the second option says exactly what to do at every step and when to stop.", "Только второй вариант точно говорит, что делать на каждом шаге и когда остановиться.", "მხოლოდ მეორე ვარიანტი ამბობს ზუსტად, რა გავაკეთოთ ყოველ ნაბიჯზე და როდის გავჩერდეთ."),
      ),
      order(
        "cs-alg-2",
        "beginner",
        tr("Put the steps for finding the most expensive product in order.", "Расставьте шаги поиска самого дорогого товара по порядку.", "დაალაგეთ ყველაზე ძვირი პროდუქტის პოვნის ნაბიჯები."),
        [
          tr("Remember the first price as the best so far", "Запомнить первую цену как лучшую на данный момент", "დაიმახსოვრე პირველი ფასი, როგორც აქამდე საუკეთესო"),
          tr("Look at the next price", "Посмотреть на следующую цену", "შეხედე შემდეგ ფასს"),
          tr("If it is bigger, remember it instead", "Если она больше, запомнить её вместо прежней", "თუ ის მეტია, დაიმახსოვრე წინას ნაცვლად"),
          tr("When no prices are left, report the remembered price", "Когда цен не осталось, назвать запомненную цену", "როცა ფასები აღარ დარჩა, დაასახელე დამახსოვრებული ფასი"),
        ],
        [tr("You need something to compare with before the first comparison.", "До первого сравнения нужно что-то, с чем сравнивать.", "პირველ შედარებამდე საჭიროა რამე, რასაც შევადარებთ.")],
        tr("Start with a candidate, improve it one price at a time, and answer only after the last price.", "Начинаем с кандидата, улучшаем его по одной цене и отвечаем только после последней цены.", "ვიწყებთ კანდიდატით, ვაუმჯობესებთ მას თითო ფასით და ვპასუხობთ მხოლოდ ბოლო ფასის შემდეგ."),
      ),
      mcq(
        "cs-alg-3",
        "beginner",
        tr("A program gives the right answer for the three examples you tried. What do you know?", "Программа дала правильный ответ на трёх проверенных примерах. Что вы знаете?", "პროგრამამ სწორი პასუხი გასცა სამ გამოცდილ მაგალითზე. რა იცით?"),
        [
          [tr("It is correct for every input", "Она верна для любого входа", "ის სწორია ნებისმიერი შესავლისთვის"), false, tr("Three examples cannot cover every input.", "Три примера не покрывают все входы.", "სამი მაგალითი ყველა შესავალს ვერ მოიცავს.")],
          [tr("It works for those three; other inputs still need reasoning or tests", "Она работает на этих трёх; для остальных нужны рассуждения или тесты", "ის მუშაობს ამ სამზე; დანარჩენებისთვის საჭიროა მსჯელობა ან ტესტები"), true],
          [tr("The algorithm is fast", "Алгоритм быстрый", "ალგორითმი სწრაფია"), false, tr("Correct and fast are separate questions.", "Правильность и скорость — разные вопросы.", "სისწორე და სიჩქარე სხვადასხვა საკითხია.")],
        ],
        [tr("Think of an empty list or a list where every price is the same.", "Подумайте о пустом списке или списке одинаковых цен.", "იფიქრეთ ცარიელ სიაზე ან სიაზე, სადაც ყველა ფასი ერთნაირია.")],
        tr("Examples can show a mistake but never prove there is none. Edge cases such as empty input are where programs most often fail.", "Примеры могут показать ошибку, но не доказать её отсутствие. Чаще всего программы ломаются на крайних случаях, например на пустом входе.", "მაგალითებს შეუძლია შეცდომის ჩვენება, მაგრამ ვერასოდეს დაამტკიცებს მის არარსებობას. პროგრამები ყველაზე ხშირად კიდურა შემთხვევებზე ფუჭდება, მაგალითად ცარიელ შესავალზე."),
      ),
    ],
  },
  {
    id: "how-computers-work",
    area: "foundations",
    title: tr("How a computer runs a program", "Как компьютер выполняет программу", "როგორ ასრულებს კომპიუტერი პროგრამას"),
    summary: tr(
      "Hardware and software, the processor, memory and storage, and the input → processing → output cycle.",
      "Аппаратное и программное обеспечение, процессор, память и накопитель, цикл «ввод → обработка → вывод».",
      "აპარატურა და პროგრამული უზრუნველყოფა, პროცესორი, მეხსიერება და მეხსიერების მოწყობილობა, ციკლი „შეტანა → დამუშავება → გამოტანა“.",
    ),
    prereqs: ["what-is-cs"],
    minutes: 12,
    body: [
      P(
        "**Hardware** is the physical machine: the processor, memory chips, disk, screen, keyboard. **Software** is the programs: lists of instructions stored as data. The same laptop becomes a calculator, a browser or a game depending only on which software it runs.",
        "**Аппаратное обеспечение** — физическая машина: процессор, микросхемы памяти, диск, экран, клавиатура. **Программное обеспечение** — программы, то есть списки инструкций, хранящиеся как данные. Один и тот же ноутбук становится калькулятором, браузером или игрой только в зависимости от того, какая программа запущена.",
        "**აპარატურა** ფიზიკური მანქანაა: პროცესორი, მეხსიერების მიკროსქემები, დისკი, ეკრანი, კლავიატურა. **პროგრამული უზრუნველყოფა** პროგრამებია — მონაცემებად შენახული ინსტრუქციების სიები. ერთი და იგივე ლეპტოპი კალკულატორად, ბრაუზერად ან თამაშად იქცევა მხოლოდ იმის მიხედვით, რომელი პროგრამაა გაშვებული.",
      ),
      TABLE(
        [tr("Part", "Часть", "ნაწილი"), tr("What it does", "Что делает", "რას აკეთებს"), tr("Keeps data when power is off?", "Хранит данные без питания?", "ინახავს მონაცემებს კვების გარეშე?")],
        [
          [tr("Processor (CPU)", "Процессор (CPU)", "პროცესორი (CPU)"), tr("Executes instructions one after another, billions per second", "Выполняет инструкции одну за другой, миллиарды в секунду", "ასრულებს ინსტრუქციებს ერთმანეთის მიყოლებით, მილიარდობით წამში"), tr("No", "Нет", "არა")],
          [tr("Memory (RAM)", "Оперативная память (RAM)", "ოპერატიული მეხსიერება (RAM)"), tr("Holds the running program and its data; fast", "Хранит работающую программу и её данные; быстрая", "ინახავს გაშვებულ პროგრამას და მის მონაცემებს; სწრაფია"), tr("No", "Нет", "არა")],
          [tr("Storage (SSD, disk)", "Накопитель (SSD, диск)", "მეხსიერების მოწყობილობა (SSD, დისკი)"), tr("Keeps files and installed programs; slower than RAM", "Хранит файлы и установленные программы; медленнее RAM", "ინახავს ფაილებს და დაყენებულ პროგრამებს; RAM-ზე ნელია"), tr("Yes", "Да", "კი")],
          [tr("Input devices", "Устройства ввода", "შეტანის მოწყობილობები"), tr("Bring data in: keyboard, mouse, camera, network", "Приносят данные: клавиатура, мышь, камера, сеть", "შემოაქვთ მონაცემები: კლავიატურა, მაუსი, კამერა, ქსელი"), "—"],
          [tr("Output devices", "Устройства вывода", "გამოტანის მოწყობილობები"), tr("Show or send results: screen, speakers, network", "Показывают или отправляют результат: экран, динамики, сеть", "აჩვენებენ ან აგზავნიან შედეგს: ეკრანი, დინამიკები, ქსელი"), "—"],
        ],
      ),
      H("Input, processing, output", "Ввод, обработка, вывод", "შეტანა, დამუშავება, გამოტანა"),
      P(
        "Almost every program follows the same shape: it **takes input**, **processes** it, and **produces output**. A school that totals the money collected from students takes the list of payments (input), adds them up (processing) and prints the total (output). Naming these three parts is the first step of designing any program.",
        "Почти любая программа устроена одинаково: она **получает ввод**, **обрабатывает** его и **выдаёт результат**. Школа, которая подсчитывает собранные с учеников деньги, берёт список взносов (ввод), складывает их (обработка) и печатает итог (вывод). Назвать эти три части — первый шаг проектирования любой программы.",
        "თითქმის ყველა პროგრამა ერთნაირადაა აგებული: ის **იღებს შესავალს**, **ამუშავებს** მას და **გასცემს შედეგს**. სკოლა, რომელიც მოსწავლეებისგან შეგროვებულ თანხას ითვლის, იღებს შენატანების სიას (შეტანა), კრებს მათ (დამუშავება) და ბეჭდავს ჯამს (გამოტანა). ამ სამი ნაწილის დასახელება ნებისმიერი პროგრამის დაპროექტების პირველი ნაბიჯია.",
      ),
      H("The fetch–decode–execute cycle", "Цикл «выборка — декодирование — исполнение»", "ციკლი „ამოღება — გაშიფვრა — შესრულება“"),
      OL(
        tr("**Fetch**: the processor reads the next instruction from memory.", "**Выборка**: процессор читает следующую инструкцию из памяти.", "**ამოღება**: პროცესორი მეხსიერებიდან კითხულობს შემდეგ ინსტრუქციას."),
        tr("**Decode**: it works out what the instruction asks for, such as \"add these two numbers\".", "**Декодирование**: он разбирает, чего требует инструкция, например «сложить эти два числа».", "**გაშიფვრა**: ის არკვევს, რას მოითხოვს ინსტრუქცია, მაგალითად „შეკრიბე ეს ორი რიცხვი“."),
        tr("**Execute**: it does it and moves on to the next instruction. Then the cycle repeats.", "**Исполнение**: он выполняет её и переходит к следующей. Затем цикл повторяется.", "**შესრულება**: ის ასრულებს მას და შემდეგზე გადადის. შემდეგ ციკლი მეორდება."),
      ),
      TIP(
        "Even one line of Python, such as `total = a + b`, becomes several of these tiny instructions: load a, load b, add, store the result. The processor is fast because each step is simple.",
        "Даже одна строка на Python, например `total = a + b`, превращается в несколько крошечных инструкций: загрузить a, загрузить b, сложить, сохранить результат. Процессор быстр именно потому, что каждый шаг прост.",
        "Python-ის ერთი სტრიქონიც კი, მაგალითად `total = a + b`, რამდენიმე პაწაწინა ინსტრუქციად იქცევა: ჩატვირთე a, ჩატვირთე b, შეკრიბე, შეინახე შედეგი. პროცესორი სწორედ იმიტომ არის სწრაფი, რომ ყოველი ნაბიჯი მარტივია.",
      ),
      SUMMARY({
        remember: [
          tr("Hardware is the machine; software is the instructions it runs.", "Аппаратное обеспечение — машина; программное — инструкции, которые она выполняет.", "აპარატურა მანქანაა; პროგრამული უზრუნველყოფა — ინსტრუქციები, რომლებსაც ის ასრულებს."),
          tr("A running program lives in RAM, which is fast but forgets everything without power; files live in storage.", "Работающая программа живёт в RAM — быстрой, но всё забывающей без питания; файлы лежат на накопителе.", "გაშვებული პროგრამა RAM-შია — სწრაფ, მაგრამ კვების გარეშე ყველაფრის დამვიწყებელ მეხსიერებაში; ფაილები კი მეხსიერების მოწყობილობაზეა."),
          tr("Design every program as input → processing → output.", "Проектируйте любую программу как ввод → обработка → вывод.", "ნებისმიერი პროგრამა დააპროექტეთ როგორც შეტანა → დამუშავება → გამოტანა."),
        ],
        terms: [
          [tr("CPU", "CPU", "CPU"), tr("The processor that executes instructions.", "Процессор, выполняющий инструкции.", "პროცესორი, რომელიც ინსტრუქციებს ასრულებს.")],
          [tr("RAM", "RAM", "RAM"), tr("Working memory of running programs.", "Рабочая память запущенных программ.", "გაშვებული პროგრამების სამუშაო მეხსიერება.")],
        ],
        lookup: [tr("Exact speeds and sizes of processors and memory: they change every year.", "Точные скорости и объёмы процессоров и памяти: они меняются каждый год.", "პროცესორებისა და მეხსიერების ზუსტი სიჩქარე და მოცულობა: ისინი ყოველწლიურად იცვლება.")],
      }),
    ],
    exercises: [
      mcq(
        "hw-1",
        "beginner",
        tr("The power goes out while you edit an unsaved document. Why is the latest text lost?", "Пропало питание, пока вы редактировали несохранённый документ. Почему последний текст потерян?", "დოკუმენტის რედაქტირებისას, შენახვამდე, დენი ჩაქრა. რატომ დაიკარგა ბოლო ტექსტი?"),
        [
          [tr("It was only in RAM, which needs power to keep data", "Он был только в RAM, которой нужно питание, чтобы хранить данные", "ის მხოლოდ RAM-ში იყო, რომელსაც მონაცემების შესანახად კვება სჭირდება"), true],
          [tr("The processor deleted it", "Процессор его удалил", "პროცესორმა წაშალა"), false, tr("The processor executes instructions; it does not keep documents.", "Процессор выполняет инструкции и не хранит документы.", "პროცესორი ინსტრუქციებს ასრულებს და დოკუმენტებს არ ინახავს.")],
          [tr("Storage forgets data without power", "Накопитель забывает данные без питания", "მეხსიერების მოწყობილობა კვების გარეშე მონაცემებს ივიწყებს"), false, tr("Storage keeps data; that is why saving helps.", "Накопитель хранит данные; поэтому сохранение и помогает.", "მეხსიერების მოწყობილობა ინახავს მონაცემებს; ამიტომ ეხმარება შენახვა.")],
        ],
        [tr("Where does a document live before you press Save?", "Где находится документ до нажатия «Сохранить»?", "სად არის დოკუმენტი „შენახვაზე“ დაჭერამდე?")],
        tr("Saving copies the document from RAM to storage, which keeps it without power.", "Сохранение копирует документ из RAM на накопитель, который хранит его без питания.", "შენახვა დოკუმენტს RAM-იდან მეხსიერების მოწყობილობაზე აკოპირებს, რომელიც მას კვების გარეშეც ინახავს."),
      ),
      order(
        "hw-2",
        "beginner",
        tr("Order one cycle of the processor.", "Расставьте один цикл процессора по порядку.", "დაალაგეთ პროცესორის ერთი ციკლი."),
        [
          tr("Fetch the next instruction from memory", "Прочитать следующую инструкцию из памяти", "მეხსიერებიდან შემდეგი ინსტრუქციის ამოღება"),
          tr("Decode what it asks for", "Разобрать, что она требует", "გაშიფვრა, რას მოითხოვს"),
          tr("Execute it", "Выполнить её", "მისი შესრულება"),
        ],
        [tr("You cannot do something before knowing what it is.", "Нельзя сделать что-то, не узнав, что именно.", "ვერაფერს გააკეთებ, სანამ არ გაიგებ, რა არის.")],
        tr("Fetch, decode, execute, and again: this loop runs billions of times per second.", "Выборка, декодирование, исполнение — и снова: этот цикл крутится миллиарды раз в секунду.", "ამოღება, გაშიფვრა, შესრულება — და ისევ: ეს ციკლი წამში მილიარდობითჯერ ბრუნავს."),
      ),
      mcq(
        "hw-3",
        "beginner",
        tr("A shop program reads barcodes, looks up prices and prints a receipt. Which part is processing?", "Программа магазина читает штрихкоды, находит цены и печатает чек. Что здесь обработка?", "მაღაზიის პროგრამა კითხულობს შტრიხკოდებს, პოულობს ფასებს და ბეჭდავს ჩეკს. რომელია აქ დამუშავება?"),
        [
          [tr("Reading barcodes", "Чтение штрихкодов", "შტრიხკოდების წაკითხვა"), false, tr("That is input.", "Это ввод.", "ეს შეტანაა.")],
          [tr("Looking up prices and adding them", "Поиск цен и их сложение", "ფასების მოძებნა და შეკრება"), true],
          [tr("Printing the receipt", "Печать чека", "ჩეკის დაბეჭდვა"), false, tr("That is output.", "Это вывод.", "ეს გამოტანაა.")],
        ],
        [tr("Processing turns what came in into what goes out.", "Обработка превращает пришедшее в уходящее.", "დამუშავება შემოსულს გასულად აქცევს.")],
        tr("Barcodes come in, the program computes the total, the receipt goes out.", "Штрихкоды приходят, программа считает сумму, чек уходит.", "შტრიხკოდები შემოდის, პროგრამა ჯამს ითვლის, ჩეკი გადის."),
      ),
    ],
  },
  {
    id: "binary-numbers",
    area: "foundations",
    title: tr("Bits, bytes and number systems", "Биты, байты и системы счисления", "ბიტები, ბაიტები და თვლის სისტემები"),
    summary: tr(
      "Why computers count in binary, how positional number systems work, and what a byte can hold.",
      "Почему компьютеры считают в двоичной системе, как устроены позиционные системы и что помещается в байт.",
      "რატომ ითვლიან კომპიუტერები ორობით სისტემაში, როგორ მუშაობს პოზიციური სისტემები და რა ეტევა ბაიტში.",
    ),
    prereqs: ["how-computers-work"],
    minutes: 14,
    body: [
      P(
        "Inside a computer every value is stored as **bits**: tiny switches that are either off (0) or on (1). Two states are easy to build reliably in electronics, so everything, numbers, letters, colours, sound, is encoded as patterns of zeros and ones. Eight bits make a **byte**.",
        "Внутри компьютера любое значение хранится в **битах** — крошечных переключателях, которые либо выключены (0), либо включены (1). Два состояния легко надёжно получить в электронике, поэтому всё — числа, буквы, цвета, звук — кодируется наборами нулей и единиц. Восемь битов образуют **байт**.",
        "კომპიუტერში ყოველი მნიშვნელობა ინახება **ბიტებად** — პაწაწინა გადამრთველებად, რომლებიც ან გამორთულია (0), ან ჩართული (1). ელექტრონიკაში ორი მდგომარეობის საიმედოდ მიღება მარტივია, ამიტომ ყველაფერი — რიცხვები, ასოები, ფერები, ხმა — ნულებისა და ერთიანების ნაკრებებით იკოდება. რვა ბიტი ქმნის **ბაიტს**.",
      ),
      H("Positional systems", "Позиционные системы", "პოზიციური სისტემები"),
      P(
        "In decimal, `472` means 4·100 + 7·10 + 2·1: each position is worth ten times the one to its right. Binary works the same way with two: positions are worth 1, 2, 4, 8, 16… So `1011` is 1·8 + 0·4 + 1·2 + 1·1 = 11. Switch the bits below and watch the value.",
        "В десятичной системе `472` означает 4·100 + 7·10 + 2·1: каждая позиция весит в десять раз больше правой соседки. Двоичная устроена так же, только с двойкой: позиции весят 1, 2, 4, 8, 16… Поэтому `1011` — это 1·8 + 0·4 + 1·2 + 1·1 = 11. Переключайте биты ниже и следите за значением.",
        "ათობით სისტემაში `472` ნიშნავს 4·100 + 7·10 + 2·1: ყოველი პოზიცია მარჯვენა მეზობელზე ათჯერ მეტს იწონის. ორობითი ასევე მუშაობს, ოღონდ ორით: პოზიციები იწონის 1, 2, 4, 8, 16… ამიტომ `1011` არის 1·8 + 0·4 + 1·2 + 1·1 = 11. გადართეთ ქვემოთ ბიტები და უყურეთ მნიშვნელობას.",
      ),
      VIZ("bits"),
      TABLE(
        [tr("Decimal", "Десятичная", "ათობითი"), tr("Binary", "Двоичная", "ორობითი"), tr("Hexadecimal", "Шестнадцатеричная", "თექვსმეტობითი"), tr("Note", "Заметка", "შენიშვნა")],
        [
          ["0", "0000 0000", "00", tr("All bits off", "Все биты выключены", "ყველა ბიტი გამორთულია")],
          ["5", "0000 0101", "05", tr("4 + 1", "4 + 1", "4 + 1")],
          ["10", "0000 1010", "0A", tr("8 + 2; hex uses A–F for 10–15", "8 + 2; в hex цифры A–F означают 10–15", "8 + 2; hex-ში A–F აღნიშნავს 10–15-ს")],
          ["255", "1111 1111", "FF", tr("Largest value of one byte", "Наибольшее значение одного байта", "ერთი ბაიტის უდიდესი მნიშვნელობა")],
          ["256", "1 0000 0000", "100", tr("Needs a ninth bit", "Нужен девятый бит", "საჭიროა მეცხრე ბიტი")],
        ],
      ),
      P(
        "With n bits there are 2ⁿ different patterns, so one byte holds 2⁸ = 256 values, 0 to 255. Hexadecimal (base 16) is a short way to write bytes: each hex digit is exactly four bits, which is why colours look like `#FF8800`.",
        "С n битами можно составить 2ⁿ разных наборов, поэтому байт вмещает 2⁸ = 256 значений, от 0 до 255. Шестнадцатеричная система (основание 16) — короткая запись байтов: каждая hex-цифра — ровно четыре бита, поэтому цвета выглядят как `#FF8800`.",
        "n ბიტით შეიძლება 2ⁿ სხვადასხვა ნაკრების შედგენა, ამიტომ ბაიტში ეტევა 2⁸ = 256 მნიშვნელობა, 0-დან 255-მდე. თექვსმეტობითი სისტემა (ფუძე 16) ბაიტების მოკლე ჩანაწერია: ყოველი hex-ციფრი ზუსტად ოთხი ბიტია, ამიტომ ფერები ასე გამოიყურება: `#FF8800`.",
      ),
      CODE(`
print(0b1011)      # 11: a binary literal
print(bin(11))     # '0b1011'
print(hex(255))    # '0xff'
print(int("ff", 16))  # 255
`),
      WARN(
        "Text is numbers too: each character has a code (A is 65). Python's `ord('A')` gives 65 and `chr(65)` gives 'A'. Most letters outside English, including Georgian, need more than one byte in UTF-8.",
        "Текст — тоже числа: у каждого символа есть код (A — это 65). В Python `ord('A')` даёт 65, а `chr(65)` — 'A'. Большинство букв за пределами английского, включая кириллицу, в UTF-8 занимают больше одного байта.",
        "ტექსტიც რიცხვებია: ყოველ სიმბოლოს აქვს კოდი (A არის 65). Python-ში `ord('A')` იძლევა 65-ს, `chr(65)` კი — 'A'-ს. ინგლისურის გარეთ ასოების უმეტესობას, მათ შორის ქართულს, UTF-8-ში ერთ ბაიტზე მეტი სჭირდება.",
      ),
      SUMMARY({
        remember: [
          tr("A bit is 0 or 1; a byte is 8 bits and holds 256 values.", "Бит — это 0 или 1; байт — 8 битов и 256 значений.", "ბიტი არის 0 ან 1; ბაიტი — 8 ბიტი და 256 მნიშვნელობა."),
          tr("In any positional system a digit's worth depends on its place; in binary the places are 1, 2, 4, 8…", "В позиционной системе вес цифры зависит от места; в двоичной места весят 1, 2, 4, 8…", "პოზიციურ სისტემაში ციფრის წონა ადგილზეა დამოკიდებული; ორობითში ადგილები იწონის 1, 2, 4, 8…"),
          tr("n bits give 2ⁿ patterns: every extra bit doubles what you can store.", "n битов дают 2ⁿ наборов: каждый лишний бит удваивает возможности.", "n ბიტი იძლევა 2ⁿ ნაკრებს: ყოველი დამატებითი ბიტი შესაძლებლობებს აორმაგებს."),
        ],
        terms: [
          [tr("Hexadecimal", "Шестнадцатеричная", "თექვსმეტობითი"), tr("Base 16: digits 0–9 and A–F; one digit = four bits.", "Основание 16: цифры 0–9 и A–F; одна цифра = четыре бита.", "ფუძე 16: ციფრები 0–9 და A–F; ერთი ციფრი = ოთხი ბიტი.")],
        ],
        mistakes: [tr("Reading binary left to right as if the leftmost digit were worth 1; the rightmost is.", "Читать двоичное число так, будто левая цифра весит 1; на самом деле 1 весит правая.", "ორობითი რიცხვის ისე წაკითხვა, თითქოს მარცხენა ციფრი 1-ს იწონიდეს; სინამდვილეში 1-ს მარჯვენა იწონის.")],
        lookup: [tr("Conversion functions bin(), hex(), int(text, base).", "Функции перевода bin(), hex(), int(text, base).", "გადაყვანის ფუნქციები bin(), hex(), int(text, base).")],
      }),
    ],
    exercises: [
      predict(
        "bin-1",
        "beginner",
        tr("What does this print?", "Что выведет код?", "რას დაბეჭდავს?"),
        "print(0b1101)",
        [["13", true], ["1101", false, tr("0b means the digits are binary; print shows the decimal value.", "0b значит, что цифры двоичные; print показывает десятичное значение.", "0b ნიშნავს, რომ ციფრები ორობითია; print ათობით მნიშვნელობას აჩვენებს.")], ["11", false, tr("8 + 4 + 1, not 8 + 2 + 1.", "8 + 4 + 1, а не 8 + 2 + 1.", "8 + 4 + 1 და არა 8 + 2 + 1.")]],
        [tr("Positions from the right are worth 1, 2, 4, 8.", "Позиции справа весят 1, 2, 4, 8.", "პოზიციები მარჯვნიდან იწონის 1, 2, 4, 8.")],
        tr("1101 = 8 + 4 + 0 + 1 = 13.", "1101 = 8 + 4 + 0 + 1 = 13.", "1101 = 8 + 4 + 0 + 1 = 13."),
      ),
      mcq(
        "bin-2",
        "beginner",
        tr("How many different values can 10 bits represent?", "Сколько разных значений можно записать 10 битами?", "რამდენი სხვადასხვა მნიშვნელობის ჩაწერა შეიძლება 10 ბიტით?"),
        [["20", false, tr("Each bit doubles the count; it does not add two.", "Каждый бит удваивает количество, а не прибавляет два.", "ყოველი ბიტი რაოდენობას აორმაგებს და არ უმატებს ორს.")], ["1024", true], ["100", false]],
        [tr("2 · 2 · … · 2, ten times.", "2 · 2 · … · 2, десять раз.", "2 · 2 · … · 2, ათჯერ.")],
        tr("2¹⁰ = 1024, which is why a kilobyte was traditionally 1024 bytes.", "2¹⁰ = 1024, поэтому килобайт традиционно считали равным 1024 байтам.", "2¹⁰ = 1024, ამიტომ კილობაიტს ტრადიციულად 1024 ბაიტად თვლიდნენ."),
      ),
      predict(
        "bin-3",
        "intermediate",
        tr("What does this print?", "Что выведет код?", "რას დაბეჭდავს?"),
        'print(int("1F", 16))',
        [["31", true], ["16", false], ["115", false, tr("F is 15, and the 1 is worth 16, not 100.", "F — это 15, а 1 весит 16, а не 100.", "F არის 15, ხოლო 1 იწონის 16-ს და არა 100-ს.")]],
        [tr("In hexadecimal the second position from the right is worth 16.", "В шестнадцатеричной второй справа разряд весит 16.", "თექვსმეტობითში მარჯვნიდან მეორე თანრიგი 16-ს იწონის.")],
        tr("1·16 + 15·1 = 31.", "1·16 + 15·1 = 31.", "1·16 + 15·1 = 31."),
      ),
    ],
  },
  {
    id: "boolean-logic",
    area: "foundations",
    title: tr("Logic and Boolean algebra", "Логика и булева алгебра", "ლოგიკა და ბულის ალგებრა"),
    summary: tr(
      "True and false, AND, OR and NOT, truth tables, De Morgan's laws and short-circuit evaluation.",
      "Истина и ложь, И, ИЛИ и НЕ, таблицы истинности, законы де Моргана и сокращённое вычисление.",
      "ჭეშმარიტი და მცდარი, AND, OR და NOT, ჭეშმარიტობის ცხრილები, დე მორგანის კანონები და შემოკლებული გამოთვლა.",
    ),
    prereqs: ["what-is-cs"],
    minutes: 12,
    body: [
      P(
        "Every decision in a program comes down to a question with two answers: **true** or **false**. \"Is the user logged in?\" \"Is the cart empty?\" George Boole showed in 1854 that such answers can be combined with an algebra of their own, and every processor is built from circuits that compute it.",
        "Любое решение в программе сводится к вопросу с двумя ответами: **истина** или **ложь**. «Пользователь вошёл?» «Корзина пуста?» Джордж Буль в 1854 году показал, что такие ответы можно комбинировать по собственной алгебре, и каждый процессор собран из схем, которые её вычисляют.",
        "პროგრამაში ყოველი გადაწყვეტილება ორპასუხიან კითხვაზე დადის: **ჭეშმარიტი** ან **მცდარი**. „მომხმარებელი შესულია?“ „კალათა ცარიელია?“ ჯორჯ ბულმა 1854 წელს აჩვენა, რომ ასეთი პასუხების გაერთიანება საკუთარი ალგებრით შეიძლება, და ყოველი პროცესორი იმ სქემებისგან არის აწყობილი, რომლებიც მას ითვლის.",
      ),
      TABLE(
        ["A", "B", "A and B", "A or B", "not A"].map((x) => tr(x, x, x)),
        [
          ["False", "False", "False", "False", "True"],
          ["False", "True", "False", "True", "True"],
          ["True", "False", "False", "True", "False"],
          ["True", "True", "True", "True", "False"],
        ],
        tr("Truth table: every combination of inputs and the result of each operation.", "Таблица истинности: все сочетания входов и результат каждой операции.", "ჭეშმარიტობის ცხრილი: შესავლების ყველა კომბინაცია და თითოეული ოპერაციის შედეგი."),
      ),
      UL(
        tr("**and** is true only when both sides are true: \"has a ticket and is over 12\".", "**and** истинно, только если обе части истинны: «есть билет и старше 12».", "**and** ჭეშმარიტია მხოლოდ მაშინ, როცა ორივე მხარე ჭეშმარიტია: „აქვს ბილეთი და 12-ზე უფროსია“."),
        tr("**or** is true when at least one side is true: \"paid by card or by cash\".", "**or** истинно, если истинна хотя бы одна часть: «оплатил картой или наличными».", "**or** ჭეშმარიტია, როცა ერთი მხარე მაინც ჭეშმარიტია: „გადაიხადა ბარათით ან ნაღდით“."),
        tr("**not** flips the value.", "**not** меняет значение на противоположное.", "**not** მნიშვნელობას საპირისპიროდ აბრუნებს."),
      ),
      H("De Morgan's laws", "Законы де Моргана", "დე მორგანის კანონები"),
      P(
        "`not (A and B)` equals `(not A) or (not B)`, and `not (A or B)` equals `(not A) and (not B)`. In words: \"not both\" means \"at least one is missing\". These laws let you rewrite a confusing condition into a clearer one without changing what it means.",
        "`not (A and B)` равно `(not A) or (not B)`, а `not (A or B)` равно `(not A) and (not B)`. Словами: «не оба» значит «хотя бы одного нет». Эти законы позволяют переписать запутанное условие понятнее, не меняя смысла.",
        "`not (A and B)` უდრის `(not A) or (not B)`-ს, ხოლო `not (A or B)` უდრის `(not A) and (not B)`-ს. სიტყვებით: „ორივე არა“ ნიშნავს „ერთი მაინც აკლია“. ეს კანონები საშუალებას გვაძლევს, დაბნეული პირობა უფრო ნათლად გადავწეროთ ისე, რომ აზრი არ შეიცვალოს.",
      ),
      H("Short-circuit evaluation", "Сокращённое вычисление", "შემოკლებული გამოთვლა"),
      P(
        "Python stops as soon as the answer is known: in `A and B`, if A is false, B is never evaluated; in `A or B`, if A is true, B is skipped. That is why `len(items) > 0 and items[0] == 'x'` is safe on an empty list.",
        "Python останавливается, как только ответ известен: в `A and B`, если A ложно, B не вычисляется вовсе; в `A or B`, если A истинно, B пропускается. Поэтому `len(items) > 0 and items[0] == 'x'` безопасно даже для пустого списка.",
        "Python ჩერდება, როგორც კი პასუხი ცნობილია: `A and B`-ში, თუ A მცდარია, B საერთოდ არ გამოითვლება; `A or B`-ში, თუ A ჭეშმარიტია, B გამოიტოვება. ამიტომ `len(items) > 0 and items[0] == 'x'` ცარიელ სიაზეც უსაფრთხოა.",
      ),
      SUMMARY({
        remember: [
          tr("and needs both, or needs at least one, not flips.", "and нужны обе части, or — хотя бы одна, not переворачивает.", "and-ს ორივე სჭირდება, or-ს — ერთი მაინც, not აბრუნებს."),
          tr("A truth table lists every combination, so it is a complete check of a condition.", "Таблица истинности перечисляет все сочетания, поэтому полностью проверяет условие.", "ჭეშმარიტობის ცხრილი ყველა კომბინაციას ჩამოთვლის, ამიტომ პირობას სრულად ამოწმებს."),
          tr("not (A and B) = not A or not B; not (A or B) = not A and not B.", "not (A and B) = not A or not B; not (A or B) = not A and not B.", "not (A and B) = not A or not B; not (A or B) = not A and not B."),
        ],
        mistakes: [
          tr("Writing x == 1 or 2: it means (x == 1) or 2, which is always true. Write x == 1 or x == 2, or x in (1, 2).", "Писать x == 1 or 2: это значит (x == 1) or 2, что всегда истинно. Пишите x == 1 or x == 2 или x in (1, 2).", "x == 1 or 2-ის წერა: ეს ნიშნავს (x == 1) or 2-ს, რაც ყოველთვის ჭეშმარიტია. დაწერეთ x == 1 or x == 2 ან x in (1, 2)."),
        ],
      }),
    ],
    exercises: [
      predict(
        "bool-1",
        "beginner",
        tr("What does this print?", "Что выведет код?", "რას დაბეჭდავს?"),
        "a = True\nb = False\nprint(not (a and b))",
        [["True", true], ["False", false, tr("a and b is False, and not False is True.", "a and b — False, а not False — True.", "a and b არის False, ხოლო not False — True.")], ["None", false]],
        [tr("Work from the inside out.", "Вычисляйте изнутри наружу.", "გამოთვალეთ შიგნიდან გარეთ.")],
        tr("a and b is False because b is False; not flips it to True.", "a and b ложно, потому что b ложно; not превращает это в True.", "a and b მცდარია, რადგან b მცდარია; not მას True-დ აქცევს."),
      ),
      mcq(
        "bool-2",
        "intermediate",
        tr("Which condition means the same as not (is_member or has_coupon)?", "Какое условие равносильно not (is_member or has_coupon)?", "რომელი პირობა ნიშნავს იმავეს, რასაც not (is_member or has_coupon)?"),
        [
          ["not is_member or not has_coupon", false, tr("That is the rewrite of not (A and B).", "Это преобразование для not (A and B).", "ეს არის not (A and B)-ის გადაწერა.")],
          ["not is_member and not has_coupon", true],
          ["is_member and has_coupon", false],
        ],
        [tr("De Morgan: not over or becomes and.", "Де Морган: not над or превращается в and.", "დე მორგანი: not or-ზე and-ად იქცევა.")],
        tr("\"Neither a member nor a coupon\": both must be missing.", "«Ни членства, ни купона»: должны отсутствовать оба.", "„არც წევრობა, არც კუპონი“: ორივე უნდა აკლდეს."),
      ),
      predict(
        "bool-3",
        "intermediate",
        tr("What happens?", "Что произойдёт?", "რა მოხდება?"),
        "items = []\nprint(len(items) > 0 and items[0] == 'x')",
        [["False", true], ["IndexError", false, tr("The right side is never evaluated because the left is already False.", "Правая часть не вычисляется, потому что левая уже ложна.", "მარჯვენა მხარე არ გამოითვლება, რადგან მარცხენა უკვე მცდარია.")], ["True", false]],
        [tr("When can Python stop evaluating and?", "Когда Python может прекратить вычислять and?", "როდის შეუძლია Python-ს and-ის გამოთვლის შეწყვეტა?")],
        tr("len(items) > 0 is False, so and stops there and items[0] is never read.", "len(items) > 0 ложно, поэтому and останавливается и items[0] не читается.", "len(items) > 0 მცდარია, ამიტომ and იქვე ჩერდება და items[0] არ იკითხება."),
      ),
    ],
  },
  {
    id: "computational-thinking",
    area: "foundations",
    title: tr("Computational thinking", "Вычислительное мышление", "გამოთვლითი აზროვნება"),
    summary: tr(
      "Decomposition, patterns, abstraction and algorithm design: how to turn a vague task into steps a computer can follow.",
      "Декомпозиция, закономерности, абстракция и построение алгоритма: как превратить размытую задачу в шаги для компьютера.",
      "დეკომპოზიცია, კანონზომიერებები, აბსტრაქცია და ალგორითმის აგება: როგორ ვაქციოთ ბუნდოვანი ამოცანა კომპიუტერისთვის გასაგებ ნაბიჯებად.",
    ),
    prereqs: ["what-is-cs"],
    minutes: 12,
    body: [
      P(
        "Before writing code, programmers turn the task into something exact. Four habits do most of the work: **decomposition** (split the problem into smaller ones), **pattern recognition** (notice what repeats), **abstraction** (keep only the details that matter) and **algorithm design** (write the steps).",
        "Прежде чем писать код, программисты превращают задачу в нечто точное. Основную работу делают четыре привычки: **декомпозиция** (разбить задачу на меньшие), **поиск закономерностей** (заметить повторяющееся), **абстракция** (оставить только важные детали) и **построение алгоритма** (записать шаги).",
        "კოდის წერამდე პროგრამისტები ამოცანას რაღაც ზუსტად აქცევენ. ძირითად სამუშაოს ოთხი ჩვევა ასრულებს: **დეკომპოზიცია** (ამოცანის პატარებად დაყოფა), **კანონზომიერებების ამოცნობა** (განმეორებადის შემჩნევა), **აბსტრაქცია** (მხოლოდ მნიშვნელოვანი დეტალების დატოვება) და **ალგორითმის აგება** (ნაბიჯების ჩაწერა).",
      ),
      H("Worked example: a school fundraiser", "Разбор: школьный сбор денег", "მაგალითი: სკოლის შეგროვება"),
      P(
        "**Task**: a school collected money in 12 classes and wants the total, the class that collected most, and which classes collected nothing. **Given**: for each class, a list of payments.",
        "**Задача**: школа собирала деньги в 12 классах и хочет знать общую сумму, класс с наибольшим сбором и классы, не собравшие ничего. **Дано**: для каждого класса список взносов.",
        "**ამოცანა**: სკოლამ 12 კლასში შეაგროვა ფული და სურს გაიგოს ჯამი, ყველაზე მეტის შემგროვებელი კლასი და კლასები, რომლებმაც არაფერი შეაგროვეს. **მოცემულია**: ყოველი კლასისთვის შენატანების სია.",
      ),
      TABLE(
        [tr("Habit", "Привычка", "ჩვევა"), tr("Applied to the fundraiser", "Применительно к сбору", "შეგროვებაზე გამოყენებით")],
        [
          [tr("Decomposition", "Декомпозиция", "დეკომპოზიცია"), tr("1) total of one class, 2) total of all classes, 3) the best class, 4) the empty classes", "1) сумма одного класса, 2) сумма всех классов, 3) лучший класс, 4) пустые классы", "1) ერთი კლასის ჯამი, 2) ყველა კლასის ჯამი, 3) საუკეთესო კლასი, 4) ცარიელი კლასები")],
          [tr("Patterns", "Закономерности", "კანონზომიერებები"), tr("Parts 2–4 all need \"total of one class\", so solve it once and reuse it", "Частям 2–4 нужна «сумма одного класса» — решаем один раз и переиспользуем", "2–4 ნაწილებს ყველას სჭირდება „ერთი კლასის ჯამი“ — ერთხელ ვხსნით და ხელახლა ვიყენებთ")],
          [tr("Abstraction", "Абстракция", "აბსტრაქცია"), tr("Names of students and dates do not matter; only amounts per class do", "Имена учеников и даты не важны; важны только суммы по классам", "მოსწავლეების სახელები და თარიღები მნიშვნელოვანი არ არის; მნიშვნელოვანია მხოლოდ თანხები კლასების მიხედვით")],
          [tr("Algorithm", "Алгоритм", "ალგორითმი"), tr("For each class compute its total; add totals; keep the largest; collect classes whose total is 0", "Для каждого класса считаем сумму; складываем суммы; помним наибольшую; собираем классы с суммой 0", "ყოველი კლასისთვის ვითვლით ჯამს; ვკრებთ ჯამებს; ვიმახსოვრებთ უდიდესს; ვაგროვებთ კლასებს, რომელთა ჯამი 0-ია")],
        ],
      ),
      CODE(`
classes = {"7A": [5, 10, 5], "7B": [], "8A": [20, 15]}
totals = {name: sum(pays) for name, pays in classes.items()}
print(sum(totals.values()))                    # 55
print(max(totals, key=totals.get))             # 8A
print([n for n, t in totals.items() if t == 0])  # ['7B']
`),
      TIP(
        "Notice that the code came last and is short. Most of the work was deciding what to compute; the code only writes those decisions down.",
        "Заметьте: код появился в конце и он короткий. Основная работа — решить, что считать; код лишь записывает эти решения.",
        "შეამჩნიეთ: კოდი ბოლოს გაჩნდა და მოკლეა. ძირითადი სამუშაო იყო გადაწყვეტა, რა დავითვალოთ; კოდი მხოლოდ ამ გადაწყვეტილებებს იწერს.",
      ),
      SUMMARY({
        remember: [
          tr("Split a problem until each piece is easy to solve on its own.", "Делите задачу, пока каждая часть не станет простой сама по себе.", "დაყავით ამოცანა, სანამ ყოველი ნაწილი თავისთავად მარტივი არ გახდება."),
          tr("When pieces repeat, solve the repeated piece once and reuse it.", "Если части повторяются, решите повторяющуюся часть один раз и переиспользуйте.", "თუ ნაწილები მეორდება, განმეორებადი ნაწილი ერთხელ ამოხსენით და ხელახლა გამოიყენეთ."),
          tr("Drop details that do not change the answer.", "Отбрасывайте детали, которые не меняют ответ.", "გადააგდეთ დეტალები, რომლებიც პასუხს არ ცვლის."),
          tr("Write down what is given and what must be found before any steps.", "До любых шагов запишите, что дано и что нужно найти.", "ნებისმიერ ნაბიჯამდე ჩაწერეთ, რა არის მოცემული და რა უნდა ვიპოვოთ."),
        ],
        mistakes: [tr("Starting to code before knowing what the output should be.", "Начинать писать код, не зная, каким должен быть результат.", "კოდის წერის დაწყება მანამ, სანამ არ იცით, როგორი უნდა იყოს შედეგი.")],
      }),
    ],
    exercises: [
      mcq(
        "ct-1",
        "beginner",
        tr("A library wants to know which books were never borrowed. Which detail can you leave out?", "Библиотека хочет знать, какие книги ни разу не брали. Какую деталь можно отбросить?", "ბიბლიოთეკას სურს გაიგოს, რომელი წიგნები არასოდეს გაუტანიათ. რომელი დეტალის გადაგდება შეიძლება?"),
        [
          [tr("The colour of each cover", "Цвет обложки каждой книги", "ყოველი წიგნის ყდის ფერი"), true],
          [tr("The list of all books", "Список всех книг", "ყველა წიგნის სია"), false, tr("Without it you cannot tell which books are missing from the loans.", "Без него не понять, каких книг нет среди выдач.", "მის გარეშე ვერ გაიგებთ, რომელი წიგნები აკლია გატანებს.")],
          [tr("The record of loans", "Записи о выдачах", "გატანების ჩანაწერები"), false, tr("That is exactly the information you need.", "Это ровно та информация, что нужна.", "ეს ზუსტად ის ინფორმაციაა, რაც საჭიროა.")],
        ],
        [tr("Would the answer change if that detail were different?", "Изменился бы ответ, будь эта деталь другой?", "შეიცვლებოდა პასუხი, ეს დეტალი სხვაგვარი რომ ყოფილიყო?")],
        tr("Abstraction keeps what affects the answer: all books and all loans. The cover colour never does.", "Абстракция оставляет то, что влияет на ответ: все книги и все выдачи. Цвет обложки на него не влияет.", "აბსტრაქცია ტოვებს იმას, რაც პასუხზე მოქმედებს: ყველა წიგნსა და ყველა გატანას. ყდის ფერი მასზე არ მოქმედებს."),
      ),
      order(
        "ct-2",
        "beginner",
        tr("Order the steps of approaching a new problem.", "Расставьте шаги работы над новой задачей.", "დაალაგეთ ახალ ამოცანაზე მუშაობის ნაბიჯები."),
        [
          tr("Write down what is given and what must be found", "Записать, что дано и что найти", "ჩაწერეთ, რა არის მოცემული და რა უნდა ვიპოვოთ"),
          tr("Split it into smaller problems", "Разбить на меньшие задачи", "დაყავით პატარა ამოცანებად"),
          tr("Write the steps for each piece", "Записать шаги для каждой части", "ჩაწერეთ ნაბიჯები თითოეული ნაწილისთვის"),
          tr("Check the steps on small examples, including edge cases", "Проверить шаги на малых примерах, включая крайние случаи", "შეამოწმეთ ნაბიჯები პატარა მაგალითებზე, კიდურა შემთხვევების ჩათვლით"),
        ],
        [tr("You cannot split a problem you have not stated.", "Нельзя разбить задачу, которую вы не сформулировали.", "ვერ დაყოფთ ამოცანას, რომელიც არ ჩამოგიყალიბებიათ.")],
        tr("State it, split it, solve the pieces, then test them.", "Сформулировать, разбить, решить части, проверить.", "ჩამოაყალიბეთ, დაყავით, ამოხსენით ნაწილები, შემდეგ შეამოწმეთ."),
      ),
    ],
  },
  {
    id: "how-languages-work",
    area: "foundations",
    title: tr("How programming languages work", "Как работают языки программирования", "როგორ მუშაობს პროგრამირების ენები"),
    summary: tr(
      "Source code, syntax and meaning, compilers and interpreters, and what Python does before your first line runs.",
      "Исходный код, синтаксис и смысл, компиляторы и интерпретаторы и что делает Python до выполнения первой строки.",
      "საწყისი კოდი, სინტაქსი და აზრი, კომპილატორები და ინტერპრეტატორები და რას აკეთებს Python პირველი სტრიქონის შესრულებამდე.",
    ),
    prereqs: ["how-computers-work"],
    minutes: 12,
    body: [
      P(
        "A processor understands only its own very simple instructions. A **programming language** lets people write instructions in a readable form, the **source code**, and a program then translates it into something the machine can run. Every language has **syntax** (which texts are allowed) and **semantics** (what an allowed text means).",
        "Процессор понимает только свои очень простые инструкции. **Язык программирования** позволяет людям писать инструкции в читаемом виде — **исходный код**, — а затем программа переводит его в то, что машина может выполнить. У каждого языка есть **синтаксис** (какие тексты допустимы) и **семантика** (что допустимый текст означает).",
        "პროცესორს მხოლოდ საკუთარი ძალიან მარტივი ინსტრუქციები ესმის. **პროგრამირების ენა** ადამიანებს საშუალებას აძლევს, ინსტრუქციები წასაკითხი სახით დაწერონ — ეს არის **საწყისი კოდი** — შემდეგ კი პროგრამა მას თარგმნის იმად, რისი შესრულებაც მანქანას შეუძლია. ყოველ ენას აქვს **სინტაქსი** (რომელი ტექსტებია დასაშვები) და **სემანტიკა** (რას ნიშნავს დასაშვები ტექსტი).",
      ),
      TABLE(
        [tr("Aspect", "Аспект", "ასპექტი"), tr("Compiler", "Компилятор", "კომპილატორი"), tr("Interpreter", "Интерпретатор", "ინტერპრეტატორი")],
        [
          [tr("When it translates", "Когда переводит", "როდის თარგმნის"), tr("All the code, before running", "Весь код, до запуска", "მთელ კოდს, გაშვებამდე"), tr("Piece by piece, while running", "По частям, во время работы", "ნაწილ-ნაწილ, მუშაობისას")],
          [tr("Result", "Результат", "შედეგი"), tr("A separate executable file", "Отдельный исполняемый файл", "ცალკე შესრულებადი ფაილი"), tr("No separate file; needs the interpreter to run", "Отдельного файла нет; нужен интерпретатор", "ცალკე ფაილი არ არის; საჭიროა ინტერპრეტატორი")],
          [tr("Typical languages", "Типичные языки", "ტიპური ენები"), "C, C++, Rust, Go", "Python, JavaScript, Ruby"],
        ],
      ),
      H("What Python actually does", "Что на самом деле делает Python", "რას აკეთებს Python სინამდვილეში"),
      OL(
        tr("**Read and check syntax** of the whole file. A missing bracket stops everything here, before any line runs: that is a `SyntaxError`.", "**Читает и проверяет синтаксис** всего файла. Пропущенная скобка останавливает всё здесь, до выполнения любой строки: это `SyntaxError`.", "**კითხულობს და ამოწმებს მთელი ფაილის სინტაქსს**. გამოტოვებული ფრჩხილი ყველაფერს აქვე აჩერებს, ნებისმიერი სტრიქონის შესრულებამდე: ეს არის `SyntaxError`."),
        tr("**Compile to bytecode**: simple instructions for Python's own virtual machine.", "**Компилирует в байт-код**: простые инструкции для собственной виртуальной машины Python.", "**აკომპილირებს ბაიტკოდად**: მარტივ ინსტრუქციებად Python-ის საკუთარი ვირტუალური მანქანისთვის."),
        tr("**Run the bytecode** line after line. Mistakes found only now, such as dividing by zero or using an undefined name, are runtime errors, and the lines before them have already run.", "**Выполняет байт-код** строка за строкой. Ошибки, обнаруживаемые только теперь, например деление на ноль или неизвестное имя, — ошибки времени выполнения, и строки до них уже выполнены.", "**ასრულებს ბაიტკოდს** სტრიქონ-სტრიქონ. შეცდომები, რომლებიც მხოლოდ ახლა ვლინდება, მაგალითად ნულზე გაყოფა ან უცნობი სახელი, შესრულების დროის შეცდომებია, ხოლო მათ წინა სტრიქონები უკვე შესრულებულია."),
      ),
      CODE(`
print("start")
print(10 / 0)     # ZeroDivisionError: happens while running
print("never printed")
`),
      SUMMARY({
        remember: [
          tr("Source code is for people; it is translated into instructions the machine can run.", "Исходный код пишется для людей; его переводят в инструкции, понятные машине.", "საწყისი კოდი ადამიანებისთვისაა; ის ითარგმნება ინსტრუქციებად, რომლებიც მანქანას ესმის."),
          tr("Syntax errors stop the program before it starts; runtime errors stop it in the middle.", "Синтаксические ошибки останавливают программу до старта, ошибки выполнения — посередине.", "სინტაქსური შეცდომები პროგრამას დაწყებამდე აჩერებს, შესრულების შეცდომები — შუაში."),
          tr("Python checks the whole file, compiles it to bytecode, then runs it line by line.", "Python проверяет весь файл, компилирует его в байт-код и затем выполняет построчно.", "Python ამოწმებს მთელ ფაილს, აკომპილირებს ბაიტკოდად და შემდეგ სტრიქონ-სტრიქონ ასრულებს."),
        ],
        terms: [
          [tr("Syntax", "Синтаксис", "სინტაქსი"), tr("The rules of which texts are valid code.", "Правила того, какой текст — допустимый код.", "წესები იმისა, რომელი ტექსტია სწორი კოდი.")],
          [tr("Semantics", "Семантика", "სემანტიკა"), tr("What valid code means when it runs.", "Что допустимый код означает при выполнении.", "რას ნიშნავს სწორი კოდი შესრულებისას.")],
          [tr("Bytecode", "Байт-код", "ბაიტკოდი"), tr("Python's intermediate instructions.", "Промежуточные инструкции Python.", "Python-ის შუალედური ინსტრუქციები.")],
        ],
      }),
    ],
    exercises: [
      mcq(
        "lang-1",
        "beginner",
        tr("A file's last line is missing a closing bracket. What runs?", "В последней строке файла не хватает закрывающей скобки. Что выполнится?", "ფაილის ბოლო სტრიქონს დამხურავი ფრჩხილი აკლია. რა შესრულდება?"),
        [
          [tr("Nothing: Python reports a SyntaxError first", "Ничего: Python сначала сообщит о SyntaxError", "არაფერი: Python ჯერ SyntaxError-ს შეგვატყობინებს"), true],
          [tr("Every line except the last", "Все строки, кроме последней", "ყველა სტრიქონი ბოლოს გარდა"), false, tr("Syntax is checked for the whole file before running.", "Синтаксис проверяется для всего файла до запуска.", "სინტაქსი მთელი ფაილისთვის მოწმდება გაშვებამდე.")],
          [tr("Everything, then a warning", "Всё, а затем предупреждение", "ყველაფერი, შემდეგ კი გაფრთხილება"), false],
        ],
        [tr("When is syntax checked?", "Когда проверяется синтаксис?", "როდის მოწმდება სინტაქსი?")],
        tr("The file must be valid Python as a whole before it can be compiled to bytecode, so no line runs.", "Файл должен быть корректным целиком, прежде чем его скомпилируют в байт-код, поэтому ни одна строка не выполнится.", "ფაილი მთლიანად სწორი უნდა იყოს, სანამ ბაიტკოდად დაკომპილირდება, ამიტომ არც ერთი სტრიქონი არ შესრულდება."),
      ),
      predict(
        "lang-2",
        "beginner",
        tr("What is printed before the program stops?", "Что напечатается до остановки программы?", "რა დაიბეჭდება პროგრამის გაჩერებამდე?"),
        'print("start")\nprint(10 / 0)\nprint("end")',
        [
          ["start", true],
          [tr("Nothing", "Ничего", "არაფერი"), false, tr("Division by zero is only found while running, after the first line.", "Деление на ноль обнаруживается только при выполнении, после первой строки.", "ნულზე გაყოფა მხოლოდ შესრულებისას ვლინდება, პირველი სტრიქონის შემდეგ.")],
          ["start end", false],
        ],
        [tr("Is 10 / 0 a syntax problem?", "Является ли 10 / 0 синтаксической проблемой?", "არის თუ არა 10 / 0 სინტაქსური პრობლემა?")],
        tr("The code is valid syntax, so it starts; line 2 raises ZeroDivisionError and line 3 never runs.", "Синтаксис корректен, поэтому программа стартует; строка 2 вызывает ZeroDivisionError, строка 3 не выполняется.", "სინტაქსი სწორია, ამიტომ პროგრამა იწყება; მე-2 სტრიქონი იწვევს ZeroDivisionError-ს, მე-3 არ სრულდება."),
      ),
    ],
  },
];

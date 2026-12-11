import type { LearningPath } from "../types";
import { tr } from "../viz/core";

/**
 * Recommended orders through the atlas. Every id must exist (checked by content.test.ts).
 * `items` are the stage's core: they count towards finishing it. `optional` holds deeper or neighbouring
 * material that is worth reading but never blocks progress. Nothing here locks a lesson: the order is advice.
 */
const ALL: LearningPath[] = [
  {
    id: "frontend",
    title: tr("Frontend developer", "Фронтенд-разработчик", "ფრონტენდ-დეველოპერი"),
    blurb: tr("Building interfaces people can use: how the web works, HTML and CSS, JavaScript in the browser, TypeScript and React, then quality and real projects.", "Интерфейсы, которыми удобно пользоваться: как устроен веб, HTML и CSS, JavaScript в браузере, TypeScript и React, затем качество и настоящие проекты.", "ინტერფეისები, რომლებითაც მოხერხებულად სარგებლობენ: როგორ მუშაობს ვები, HTML და CSS, JavaScript ბრაუზერში, TypeScript და React, შემდეგ ხარისხი და ნამდვილი პროექტები."),
    accent: "#C3A6FF",
    stages: [
      {
        id: "web",
        title: tr("How the web works", "Как устроен веб", "როგორ მუშაობს ვები"),
        intro: tr("Before styling or scripting anything, know what a page is: a document the browser requests over HTTP and reads as structured, meaningful HTML.", "Прежде чем что-то оформлять или программировать, разберитесь, что такое страница: документ, который браузер запрашивает по HTTP и читает как структурированный, осмысленный HTML.", "სანამ რამეს გააფორმებთ ან დააპროგრამებთ, გაიგეთ, რა არის გვერდი: დოკუმენტი, რომელსაც ბრაუზერი HTTP-ით ითხოვს და სტრუქტურირებულ, აზრიან HTML-ად კითხულობს."),
        goals: [
          tr("Explain what happens between typing a URL and seeing a page", "Объяснить, что происходит между вводом адреса и появлением страницы", "ახსნა, რა ხდება მისამართის აკრეფასა და გვერდის გამოჩენას შორის"),
          tr("Write semantic, accessible HTML with headings, landmarks and labelled forms", "Писать семантический, доступный HTML с заголовками, областями и подписанными формами", "სემანტიკური, ხელმისაწვდომი HTML-ის წერა სათაურებით, უბნებითა და წარწერიანი ფორმებით"),
        ],
        items: ["http", "html"],
        optional: ["networking"],
      },
      {
        id: "css",
        title: tr("Styling and layout", "Оформление и вёрстка", "გაფორმება და განლაგება"),
        intro: tr("CSS turns structure into a design. First learn how rules apply and which one wins, then how boxes are sized and placed on any screen.", "CSS превращает структуру в дизайн. Сначала — как применяются правила и какое побеждает, затем — как задаются размеры и расположение блоков на любом экране.", "CSS სტრუქტურას დიზაინად აქცევს. ჯერ — როგორ მოქმედებს წესები და რომელი იმარჯვებს, შემდეგ — როგორ განისაზღვრება ბლოკების ზომა და ადგილი ნებისმიერ ეკრანზე."),
        goals: [
          tr("Predict which CSS rule applies using the cascade and specificity", "Предсказывать по каскаду и специфичности, какое правило CSS сработает", "კასკადითა და სპეციფიკურობით წინასწარ თქმა, რომელი CSS წესი იმოქმედებს"),
          tr("Build layouts with Flexbox and Grid that work from phone to desktop", "Строить макеты на Flexbox и Grid, работающие от телефона до компьютера", "Flexbox-ითა და Grid-ით მაკეტების აგება, რომლებიც ტელეფონიდან კომპიუტერამდე მუშაობს"),
        ],
        items: ["css", "css-layout"],
      },
      {
        id: "js-core",
        title: tr("Programming fundamentals", "Основы программирования", "პროგრამირების საფუძვლები"),
        intro: tr("Variables, conditions, loops and functions are the same ideas in every language. These lessons show them with Python examples; the JavaScript lesson then maps each idea to JavaScript syntax and its quirks.", "Переменные, условия, циклы и функции — одни и те же идеи в любом языке. Эти уроки показывают их на примерах Python, а урок JavaScript затем переносит каждую идею на синтаксис JavaScript и его особенности.", "ცვლადები, პირობები, ციკლები და ფუნქციები ნებისმიერ ენაში ერთი და იგივე იდეებია. ეს გაკვეთილები მათ Python-ის მაგალითებით აჩვენებს, JavaScript-ის გაკვეთილი კი ყოველ იდეას JavaScript-ის სინტაქსსა და თავისებურებებზე გადაიტანს."),
        goals: [
          tr("Write small programs with variables, branches, loops and functions", "Писать небольшие программы с переменными, ветвлениями, циклами и функциями", "პატარა პროგრამების წერა ცვლადებით, განშტოებებით, ციკლებითა და ფუნქციებით"),
          tr("Use JavaScript values, arrays, objects and closures correctly", "Правильно работать со значениями, массивами, объектами и замыканиями JavaScript", "JavaScript-ის მნიშვნელობების, მასივების, ობიექტებისა და ჩაკეტვების სწორად გამოყენება"),
        ],
        items: ["variables", "conditions", "loops", "functions", "javascript"],
        optional: ["errors", "debugging", "scope"],
      },
      {
        id: "browser",
        title: tr("JavaScript in the browser", "JavaScript в браузере", "JavaScript ბრაუზერში"),
        intro: tr("Now make pages respond: change the DOM, handle events, wait for the network without freezing the page, and exchange JSON with an API. Version control starts here too, because this is when your code starts to grow.", "Теперь страницы начинают отвечать: меняем DOM, обрабатываем события, ждём сеть без зависания и обмениваемся JSON с API. Здесь же — контроль версий: именно сейчас код начинает расти.", "ახლა გვერდები რეაგირებს: ვცვლით DOM-ს, ვამუშავებთ მოვლენებს, ქსელს გაყინვის გარეშე ველოდებით და API-სთან JSON-ს ვცვლით. აქვე იწყება ვერსიების კონტროლი: სწორედ ახლა იწყებს კოდი ზრდას."),
        goals: [
          tr("Build an interactive page with the DOM, events and localStorage", "Сделать интерактивную страницу с DOM, событиями и localStorage", "ინტერაქტიული გვერდის აწყობა DOM-ით, მოვლენებითა და localStorage-ით"),
          tr("Load data with fetch and async/await, handling loading and errors", "Загружать данные через fetch и async/await с обработкой загрузки и ошибок", "მონაცემების ჩატვირთვა fetch-ითა და async/await-ით, ჩატვირთვისა და შეცდომების დამუშავებით"),
          tr("Keep your work in Git with clear commits", "Хранить работу в Git с понятными коммитами", "სამუშაოს Git-ში შენახვა გასაგები კომიტებით"),
        ],
        items: ["dom-events", "async-js", "json", "apis", "git", "project:study-planner"],
      },
      {
        id: "modern",
        title: tr("Modern frontend", "Современный фронтенд", "თანამედროვე ფრონტენდი"),
        intro: tr("Once a page has a lot of state, describing the UI as a function of that state beats editing the DOM by hand. TypeScript catches mistakes before the browser does, and React organises the UI into components.", "Когда у страницы много состояния, описывать интерфейс как функцию от состояния удобнее, чем править DOM вручную. TypeScript ловит ошибки раньше браузера, а React делит интерфейс на компоненты.", "როცა გვერდს ბევრი მდგომარეობა აქვს, ინტერფეისის მდგომარეობის ფუნქციად აღწერა DOM-ის ხელით შესწორებაზე მოსახერხებელია. TypeScript შეცდომებს ბრაუზერზე ადრე იჭერს, React კი ინტერფეისს კომპონენტებად ყოფს."),
        goals: [
          tr("Type data and functions with TypeScript", "Типизировать данные и функции на TypeScript", "მონაცემებისა და ფუნქციების TypeScript-ით ტიპიზაცია"),
          tr("Build React components with props, state and effects", "Создавать компоненты React с props, состоянием и эффектами", "React-ის კომპონენტების შექმნა props-ით, მდგომარეობითა და ეფექტებით"),
          tr("Decide where state lives in a growing application", "Решать, где хранится состояние в растущем приложении", "იმის გადაწყვეტა, სად ინახება მდგომარეობა მზარდ აპლიკაციაში"),
        ],
        items: ["typescript", "react", "frontend-architecture", "state-management", "project:sorting-visualizer"],
        optional: ["nextjs"],
      },
      {
        id: "quality",
        title: tr("Quality, performance and security", "Качество, производительность и безопасность", "ხარისხი, წარმადობა და უსაფრთხოება"),
        intro: tr("Working code is the start. Professional frontend code is tested, readable, fast on a slow phone and careful with the user's session.", "Работающий код — только начало. Профессиональный фронтенд протестирован, читаем, быстр на слабом телефоне и бережно обращается с сессией пользователя.", "მომუშავე კოდი მხოლოდ დასაწყისია. პროფესიული ფრონტენდი გატესტილია, იკითხება, სუსტ ტელეფონზეც სწრაფია და მომხმარებლის სესიას ფრთხილად ეპყრობა."),
        goals: [
          tr("Write tests for logic and components", "Писать тесты для логики и компонентов", "ლოგიკისა და კომპონენტების ტესტების წერა"),
          tr("Find and fix the biggest performance cost by measuring", "Находить и устранять главную потерю производительности через измерения", "წარმადობის უდიდესი დანაკარგის პოვნა და გამოსწორება გაზომვით"),
          tr("Handle login sessions and tokens safely", "Безопасно работать с сессиями входа и токенами", "შესვლის სესიებთან და ტოკენებთან უსაფრთხოდ მუშაობა"),
        ],
        items: ["testing", "clean-code", "web-performance", "auth"],
        optional: ["complexity"],
      },
      {
        id: "projects",
        title: tr("A larger project", "Большой проект", "დიდი პროექტი"),
        intro: tr("Put everything together in an interactive application with real algorithmic work behind it. The optional lessons are the algorithms it visualises.", "Соберите всё вместе в интерактивном приложении с настоящей алгоритмической работой внутри. Необязательные уроки — те алгоритмы, которые оно визуализирует.", "ყველაფერი ერთად გააერთიანეთ ინტერაქტიულ აპლიკაციაში, რომლის შიგნითაც ნამდვილი ალგორითმული სამუშაოა. არასავალდებულო გაკვეთილები ის ალგორითმებია, რომლებსაც ის ავიზუალიზებს."),
        goals: [
          tr("Plan, build and test a complete interactive application", "Спланировать, построить и протестировать законченное интерактивное приложение", "სრული ინტერაქტიული აპლიკაციის დაგეგმვა, აგება და ტესტირება"),
          tr("Show your work in a portfolio repository", "Показать работу в репозитории-портфолио", "სამუშაოს ჩვენება პორტფოლიოს რეპოზიტორიაში"),
        ],
        items: ["project:pathfinding-visualizer"],
        optional: ["graphs", "bfs", "dijkstra", "priority-queues"],
      },
    ],
  },
  {
    id: "python",
    title: tr("Python developer", "Python-разработчик", "Python-დეველოპერი"),
    blurb: tr("From the first line of Python to a tested web API you can deploy.", "От первой строки на Python до протестированного веб-API, готового к развёртыванию.", "Python-ის პირველი სტრიქონიდან გატესტილ ვებ-API-მდე, რომლის გაშვებაც შეგიძლიათ."),
    accent: "#5EE6C1",
    stages: [
      {
        id: "basics",
        title: tr("Write programs", "Пишем программы", "პროგრამების წერა"),
        intro: tr("The building blocks of every program: storing values, making decisions, repeating work and naming it as functions.", "Кирпичики любой программы: хранить значения, принимать решения, повторять работу и называть её функциями.", "ნებისმიერი პროგრამის აგურები: მნიშვნელობების შენახვა, გადაწყვეტილებების მიღება, სამუშაოს გამეორება და ფუნქციებად დასახელება."),
        goals: [
          tr("Write and run small Python programs that read input and print results", "Писать и запускать небольшие программы на Python, читающие ввод и печатающие результат", "პატარა Python-პროგრამების წერა და გაშვება, რომლებიც შესავალს კითხულობს და შედეგს ბეჭდავს"),
          tr("Split a task into functions with clear inputs and outputs", "Делить задачу на функции с понятными входами и выходами", "ამოცანის ფუნქციებად დაყოფა გასაგები შესავლებითა და გამოსავლებით"),
          tr("Work with text, lists and dictionaries without fighting them", "Уверенно работать с текстом, списками и словарями", "ტექსტთან, სიებთან და ლექსიკონებთან თავდაჯერებული მუშაობა"),
        ],
        items: ["variables", "operators", "strings", "conditions", "loops", "functions", "collections", "io"],
      },
      {
        id: "well",
        title: tr("Write them well", "Пишем хорошо", "კარგად წერა"),
        intro: tr("Programs fail. Knowing where names live, how errors travel and how to find a bug turns guessing into a method.", "Программы ломаются. Понимание того, где живут имена, как распространяются ошибки и как найти баг, превращает угадывание в метод.", "პროგრამები ფუჭდება. იმის ცოდნა, სად ცხოვრობს სახელები, როგორ ვრცელდება შეცდომები და როგორ ვიპოვოთ ხარვეზი, გამოცნობას მეთოდად აქცევს."),
        goals: [
          tr("Handle errors deliberately instead of letting programs crash", "Обрабатывать ошибки осознанно, а не позволять программе падать", "შეცდომების გააზრებული დამუშავება პროგრამის ჩავარდნის ნაცვლად"),
          tr("Find bugs systematically with prints, a debugger and small experiments", "Систематически находить баги через print, отладчик и небольшие эксперименты", "ხარვეზების სისტემური პოვნა print-ით, დებაგერითა და პატარა ექსპერიმენტებით"),
        ],
        items: ["scope", "errors", "debugging", "recursion", "modules", "iterators"],
      },
      {
        id: "oop",
        title: tr("Organise with objects", "Организуем через объекты", "ობიექტებით ორგანიზება"),
        intro: tr("As programs grow, classes keep data and the code that changes it together, and give larger designs a shape.", "Когда программы растут, классы держат данные и код, который их меняет, вместе и придают форму крупным решениям.", "როცა პროგრამები იზრდება, კლასები მონაცემებსა და მათ შემცვლელ კოდს ერთად ინახავს და დიდ გადაწყვეტილებებს ფორმას აძლევს."),
        goals: [
          tr("Model a problem with classes, methods and constructors", "Моделировать задачу классами, методами и конструкторами", "ამოცანის მოდელირება კლასებით, მეთოდებითა და კონსტრუქტორებით"),
          tr("Choose between inheritance and composition", "Выбирать между наследованием и композицией", "მემკვიდრეობასა და კომპოზიციას შორის არჩევანი"),
        ],
        items: ["classes", "methods", "constructors", "encapsulation", "inheritance", "polymorphism", "composition", "type-hints"],
        optional: ["design-principles"],
      },
      {
        id: "ds",
        title: tr("Pick the right structure", "Выбираем структуру", "სწორი სტრუქტურის არჩევა"),
        intro: tr("The same task can take a millisecond or a minute depending on the data structure. Learn to measure cost and pick the structure that fits.", "Одна и та же задача может занять миллисекунду или минуту — в зависимости от структуры данных. Научитесь оценивать стоимость и выбирать подходящую структуру.", "ერთსა და იმავე ამოცანას შეიძლება მილიწამი ან წუთი დასჭირდეს — მონაცემთა სტრუქტურის მიხედვით. ისწავლეთ ღირებულების შეფასება და შესაფერისი სტრუქტურის არჩევა."),
        goals: [
          tr("Estimate the time complexity of your code", "Оценивать временную сложность своего кода", "საკუთარი კოდის დროითი სირთულის შეფასება"),
          tr("Choose lists, dicts, sets, stacks or queues for a task", "Выбирать для задачи списки, словари, множества, стеки или очереди", "ამოცანისთვის სიების, ლექსიკონების, სიმრავლეების, სტეკების ან რიგების არჩევა"),
        ],
        items: ["complexity", "arrays", "hash-tables", "sets", "stacks", "queues", "binary-search", "merge-sort"],
        optional: ["linked-lists", "trees", "heaps"],
      },
      {
        id: "pro",
        title: tr("Work like a professional", "Работаем профессионально", "პროფესიონალივით მუშაობა"),
        intro: tr("Real projects are shared, tested and talk to other systems. This stage covers the tools and protocols every Python job assumes.", "Настоящие проекты общие, протестированные и общаются с другими системами. Этот этап — об инструментах и протоколах, которые подразумевает любая работа на Python.", "ნამდვილი პროექტები საერთოა, გატესტილია და სხვა სისტემებთან ურთიერთობს. ეს ეტაპი იმ ინსტრუმენტებსა და პროტოკოლებზეა, რომლებსაც Python-ზე ნებისმიერი სამუშაო გულისხმობს."),
        goals: [
          tr("Use Git branches and write automated tests", "Работать с ветками Git и писать автоматические тесты", "Git-ის ტოტებთან მუშაობა და ავტომატური ტესტების წერა"),
          tr("Call an HTTP API and work with JSON", "Вызывать HTTP API и работать с JSON", "HTTP API-ის გამოძახება და JSON-თან მუშაობა"),
        ],
        items: ["git", "testing", "clean-code", "json", "http", "apis"],
        optional: ["networking"],
      },
      {
        id: "ship",
        title: tr("Ship a backend", "Выпускаем бэкенд", "ბექენდის გაშვება"),
        intro: tr("Store data properly and expose it through a typed web API, then build it as a project.", "Правильно храните данные и открывайте их через типизированный веб-API, а затем соберите это в проект.", "მონაცემები სწორად შეინახეთ და ტიპიზებული ვებ-API-ით გახსენით, შემდეგ კი ეს პროექტად ააწყვეთ."),
        goals: [
          tr("Design tables and query them with SQL", "Проектировать таблицы и делать к ним SQL-запросы", "ცხრილების დაპროექტება და მათთვის SQL-მოთხოვნების გაკეთება"),
          tr("Build and test a FastAPI service", "Построить и протестировать сервис на FastAPI", "FastAPI-სერვისის აგება და ტესტირება"),
        ],
        items: ["databases", "sql", "fastapi", "project:task-api", "project:fastapi-api"],
        optional: ["relational", "docker"],
      },
    ],
  },
  {
    id: "cs",
    title: tr("Computer science fundamentals", "Основы информатики", "კომპიუტერული მეცნიერების საფუძვლები"),
    blurb: tr("The ideas that outlast every framework: complexity, data structures, algorithms and the machine underneath.", "Идеи, которые переживут любой фреймворк: сложность, структуры данных, алгоритмы и машина под ними.", "იდეები, რომლებიც ნებისმიერ ფრეიმვორკს გადაურჩება: სირთულე, მონაცემთა სტრუქტურები, ალგორითმები და მათ ქვეშ არსებული მანქანა."),
    accent: "#4F9DFF",
    stages: [
      {
        id: "zero",
        title: tr("From zero", "С нуля", "ნულიდან"),
        intro: tr("What an algorithm is and how a computer runs one, before writing any code. Skip it by marking the lessons as known if this is familiar.", "Что такое алгоритм и как компьютер его выполняет — ещё до кода. Если это знакомо, отметьте уроки как известные.", "რა არის ალგორითმი და როგორ ასრულებს მას კომპიუტერი — კოდის წერამდე. თუ ეს ნაცნობია, მონიშნეთ გაკვეთილები, როგორც ნაცნობი."),
        goals: [
          tr("Explain the difference between a problem, an algorithm and a program", "Объяснять разницу между задачей, алгоритмом и программой", "ამოცანის, ალგორითმისა და პროგრამის განსხვავების ახსნა"),
          tr("Read binary numbers and evaluate Boolean conditions", "Читать двоичные числа и вычислять логические условия", "ორობითი რიცხვების წაკითხვა და ლოგიკური პირობების გამოთვლა"),
        ],
        items: ["what-is-cs", "how-computers-work", "binary-numbers", "boolean-logic", "computational-thinking"],
        optional: ["how-languages-work"],
      },
      {
        id: "core",
        title: tr("Programming core", "Ядро программирования", "პროგრამირების ბირთვი"),
        intro: tr("Just enough programming to express algorithms: loops, functions and functions that call themselves.", "Ровно столько программирования, сколько нужно для записи алгоритмов: циклы, функции и функции, вызывающие сами себя.", "ზუსტად იმდენი პროგრამირება, რამდენიც ალგორითმების ჩასაწერად სჭირდება: ციკლები, ფუნქციები და საკუთარი თავის გამომძახებელი ფუნქციები."),
        goals: [
          tr("Trace loops and recursive calls by hand", "Прослеживать циклы и рекурсивные вызовы вручную", "ციკლებისა და რეკურსიული გამოძახებების ხელით მიდევნება"),
        ],
        items: ["variables", "loops", "functions", "recursion"],
        optional: ["conditions", "scope"],
      },
      {
        id: "cost",
        title: tr("Measuring cost", "Измеряем стоимость", "ღირებულების გაზომვა"),
        intro: tr("Big-O notation is the language of the rest of the path. A first search shows how to count work; binary search follows once arrays are in place.", "Нотация «О» большое — язык всего остального пути. Первый поиск показывает, как считать работу; двоичный поиск появится, когда будут пройдены массивы.", "„დიდი O“ ნოტაცია მთელი დანარჩენი გზის ენაა. პირველი ძებნა აჩვენებს, როგორ დავთვალოთ სამუშაო; ორობითი ძებნა მასივების შემდეგ მოვა."),
        goals: [
          tr("State the time and space complexity of simple algorithms", "Указывать временную и пространственную сложность простых алгоритмов", "მარტივი ალგორითმების დროითი და სივრცითი სირთულის განსაზღვრა"),
        ],
        items: ["complexity", "linear-search"],
      },
      {
        id: "linear",
        title: tr("Linear structures", "Линейные структуры", "წრფივი სტრუქტურები"),
        intro: tr("Sequences in memory and the trade-offs between them: indexing, inserting, hashing.", "Последовательности в памяти и компромиссы между ними: индексирование, вставка, хеширование.", "მიმდევრობები მეხსიერებაში და მათ შორის კომპრომისები: ინდექსირება, ჩასმა, ჰეშირება."),
        goals: [
          tr("Explain how arrays, linked lists and hash tables store data", "Объяснять, как хранят данные массивы, связные списки и хеш-таблицы", "ახსნა, როგორ ინახავს მონაცემებს მასივები, ბმული სიები და ჰეშ-ცხრილები"),
          tr("Pick a structure by the operations a task needs", "Выбирать структуру по операциям, нужным задаче", "სტრუქტურის არჩევა იმ ოპერაციების მიხედვით, რომლებიც ამოცანას სჭირდება"),
        ],
        items: ["arrays", "binary-search", "two-pointers", "dynamic-arrays", "linked-lists", "stacks", "queues", "hash-tables", "sets"],
        optional: ["sliding-window"],
      },
      {
        id: "sorting",
        title: tr("Sorting", "Сортировка", "დალაგება"),
        intro: tr("Sorting is where most algorithm-design ideas first appear: invariants, divide and conquer, and lower bounds.", "В сортировке впервые появляются почти все идеи проектирования алгоритмов: инварианты, «разделяй и властвуй» и нижние оценки.", "დალაგებაში პირველად ჩნდება ალგორითმების დაპროექტების თითქმის ყველა იდეა: ინვარიანტები, „დაყავი და იბატონე“ და ქვედა შეფასებები."),
        goals: [
          tr("Compare sorting algorithms by time, memory and stability", "Сравнивать сортировки по времени, памяти и устойчивости", "დალაგებების შედარება დროის, მეხსიერებისა და მდგრადობის მიხედვით"),
        ],
        items: ["bubble-sort", "insertion-sort", "divide-conquer", "merge-sort", "quick-sort"],
        optional: ["selection-sort", "counting-sort", "radix-sort", "choosing-a-sort"],
      },
      {
        id: "graphs",
        title: tr("Trees and graphs", "Деревья и графы", "ხეები და გრაფები"),
        intro: tr("Hierarchies and networks: searching trees, traversing graphs and finding shortest paths and spanning trees.", "Иерархии и сети: поиск в деревьях, обход графов, кратчайшие пути и остовные деревья.", "იერარქიები და ქსელები: ძებნა ხეებში, გრაფების შემოვლა, უმოკლესი გზები და დამფარავი ხეები."),
        goals: [
          tr("Traverse trees and graphs with BFS and DFS", "Обходить деревья и графы через BFS и DFS", "ხეებისა და გრაფების შემოვლა BFS-ითა და DFS-ით"),
          tr("Find shortest paths with Dijkstra's algorithm", "Находить кратчайшие пути алгоритмом Дейкстры", "უმოკლესი გზების პოვნა დეიქსტრას ალგორითმით"),
        ],
        items: ["trees", "bst", "heaps", "heap-sort", "priority-queues", "graphs", "bfs", "dfs", "dijkstra", "topological-sort"],
        optional: ["tries", "union-find", "bellman-ford", "floyd-warshall", "kruskal", "prim", "cycle-detection", "a-star"],
      },
      {
        id: "design",
        title: tr("Algorithm design", "Проектирование алгоритмов", "ალგორითმების დაპროექტება"),
        intro: tr("General strategies for new problems: dynamic programming, greedy choices and backtracking.", "Общие стратегии для новых задач: динамическое программирование, жадный выбор и перебор с возвратом.", "ზოგადი სტრატეგიები ახალი ამოცანებისთვის: დინამიკური პროგრამირება, ხარბი არჩევანი და დაბრუნებით გადარჩევა."),
        goals: [
          tr("Recognise overlapping subproblems and solve them with DP", "Узнавать перекрывающиеся подзадачи и решать их динамическим программированием", "გადამფარავი ქვეამოცანების ამოცნობა და დინამიკური პროგრამირებით ამოხსნა"),
          tr("Tell when a greedy choice is safe", "Понимать, когда жадный выбор безопасен", "იმის გაგება, როდისაა ხარბი არჩევანი უსაფრთხო"),
        ],
        items: ["fibonacci", "knapsack", "lcs", "coin-change", "activity-selection", "n-queens", "permutations"],
        optional: ["grid-paths", "interval-scheduling", "huffman", "sudoku", "maze", "lis", "edit-distance", "kmp", "number-algorithms"],
      },
      {
        id: "machine",
        title: tr("The machine and the network", "Машина и сеть", "მანქანა და ქსელი"),
        intro: tr("What runs your code and carries its data, then two projects that make the algorithms visible.", "Что выполняет ваш код и передаёт его данные, а затем два проекта, которые делают алгоритмы видимыми.", "რა ასრულებს თქვენს კოდს და რა გადასცემს მის მონაცემებს, შემდეგ კი ორი პროექტი, რომლებიც ალგორითმებს ხილულს ხდის."),
        goals: [
          tr("Describe processes, memory and the layers of a network", "Описывать процессы, память и уровни сети", "პროცესების, მეხსიერებისა და ქსელის დონეების აღწერა"),
        ],
        items: ["data-representation", "os", "networking", "project:sorting-visualizer", "project:pathfinding-visualizer"],
        optional: ["project:search-engine"],
      },
    ],
  },
  {
    id: "backend",
    title: tr("Backend developer", "Бэкенд-разработчик", "ბექენდ-დეველოპერი"),
    blurb: tr("Servers, data and the contracts between systems: HTTP, databases, authentication, architecture and deployment.", "Серверы, данные и договорённости между системами: HTTP, базы данных, аутентификация, архитектура и развёртывание.", "სერვერები, მონაცემები და სისტემებს შორის შეთანხმებები: HTTP, მონაცემთა ბაზები, ავთენტიფიკაცია, არქიტექტურა და განთავსება."),
    accent: "#FFB23F",
    stages: [
      {
        id: "prog",
        title: tr("Programming base", "База программирования", "პროგრამირების საფუძველი"),
        intro: tr("Backend frameworks assume you can write functions, classes and handle errors. If you can, check out of this stage with its checkpoint.", "Бэкенд-фреймворки предполагают, что вы умеете писать функции, классы и обрабатывать ошибки. Если умеете — пройдите контрольную проверку этого этапа.", "ბექენდ-ფრეიმვორკები გულისხმობს, რომ ფუნქციების, კლასების წერა და შეცდომების დამუშავება იცით. თუ იცით — ამ ეტაპის საკონტროლო შემოწმება გაიარეთ."),
        goals: [
          tr("Write functions and classes and handle errors in Python", "Писать функции и классы и обрабатывать ошибки в Python", "ფუნქციებისა და კლასების წერა და შეცდომების დამუშავება Python-ში"),
        ],
        items: ["functions", "errors", "classes", "hash-tables"],
        optional: ["variables", "loops", "debugging"],
      },
      {
        id: "web",
        title: tr("How the web talks", "Как общается веб", "როგორ საუბრობს ვები"),
        intro: tr("Every backend is a conversation over a network. Learn its layers, the HTTP protocol and the shape of a good API.", "Любой бэкенд — это разговор по сети. Изучите её уровни, протокол HTTP и то, как выглядит хороший API.", "ნებისმიერი ბექენდი ქსელით საუბარია. შეისწავლეთ მისი დონეები, HTTP პროტოკოლი და ის, როგორ გამოიყურება კარგი API."),
        goals: [
          tr("Read and write HTTP requests and responses", "Читать и составлять HTTP-запросы и ответы", "HTTP მოთხოვნებისა და პასუხების წაკითხვა და შედგენა"),
          tr("Design resource-based API endpoints", "Проектировать API-эндпоинты на основе ресурсов", "რესურსებზე დაფუძნებული API ენდპოინტების დაპროექტება"),
        ],
        items: ["networking", "http", "json", "apis"],
      },
      {
        id: "data",
        title: tr("Storing data", "Храним данные", "მონაცემების შენახვა"),
        intro: tr("Data outlives code. Model it in tables, query it with SQL and know when a cache helps.", "Данные живут дольше кода. Моделируйте их в таблицах, запрашивайте через SQL и знайте, когда помогает кэш.", "მონაცემები კოდზე დიდხანს ცოცხლობს. მოახდინეთ მათი მოდელირება ცხრილებში, მიმართეთ SQL-ით და იცოდეთ, როდის ეხმარება ქეში."),
        goals: [
          tr("Design a normalised schema and write joins", "Проектировать нормализованную схему и писать соединения", "ნორმალიზებული სქემის დაპროექტება და შეერთებების წერა"),
          tr("Use a cache without serving stale data by accident", "Пользоваться кэшем, не отдавая случайно устаревшие данные", "ქეშის გამოყენება მოძველებული მონაცემების შემთხვევით გაცემის გარეშე"),
        ],
        items: ["databases", "sql", "relational", "transactions", "postgresql", "redis"],
      },
      {
        id: "frameworks",
        title: tr("Frameworks", "Фреймворки", "ფრეიმვორკები"),
        intro: tr("Pick one framework and go deep; the others are optional comparisons. FastAPI is the core here because the projects use it.", "Выберите один фреймворк и изучите его глубоко; остальные — необязательные сравнения. Основной здесь FastAPI, потому что на нём построены проекты.", "აირჩიეთ ერთი ფრეიმვორკი და ღრმად შეისწავლეთ; დანარჩენი არასავალდებულო შედარებებია. აქ ძირითადია FastAPI, რადგან პროექტები მასზეა აგებული."),
        goals: [
          tr("Build a typed REST API with validation and dependencies", "Построить типизированный REST API с валидацией и зависимостями", "ტიპიზებული REST API-ის აგება ვალიდაციითა და დამოკიდებულებებით"),
        ],
        items: ["fastapi", "project:task-api"],
        optional: ["flask", "django", "nodejs", "express"],
      },
      {
        id: "secure",
        title: tr("Secure and reliable", "Безопасно и надёжно", "უსაფრთხოდ და საიმედოდ"),
        intro: tr("Authenticate users, test the system and structure it so it can change without breaking.", "Аутентифицируйте пользователей, тестируйте систему и стройте её так, чтобы она менялась, не ломаясь.", "მომხმარებლების ავთენტიფიკაცია, სისტემის ტესტირება და ისეთი სტრუქტურა, რომ შეიცვალოს გაფუჭების გარეშე."),
        goals: [
          tr("Implement login with hashed passwords and tokens", "Реализовать вход с хешированными паролями и токенами", "შესვლის რეალიზაცია ჰეშირებული პაროლებითა და ტოკენებით"),
          tr("Test endpoints and separate layers of a service", "Тестировать эндпоинты и разделять слои сервиса", "ენდპოინტების ტესტირება და სერვისის ფენების გამიჯვნა"),
          tr("Defend an API against injection, XSS, CSRF and leaked secrets", "Защищать API от инъекций, XSS, CSRF и утечки секретов", "API-ის დაცვა ინექციებისგან, XSS-ისგან, CSRF-ისგან და საიდუმლოებების გაჟონვისგან"),
        ],
        items: ["auth", "web-security", "testing", "design-principles", "backend-architecture", "project:auth-system"],
      },
      {
        id: "ship",
        title: tr("Ship it", "Выпускаем", "გაშვება"),
        intro: tr("Package the service, deploy it and build progressively larger systems.", "Упакуйте сервис, разверните его и стройте всё более крупные системы.", "სერვისის შეფუთვა, განთავსება და სულ უფრო დიდი სისტემების აგება."),
        goals: [
          tr("Containerise and deploy a service with its database", "Упаковать в контейнер и развернуть сервис с базой данных", "სერვისის მონაცემთა ბაზასთან ერთად კონტეინერში შეფუთვა და განთავსება"),
          tr("Cache expensive results and move slow work into background jobs", "Кэшировать дорогие результаты и выносить медленную работу в фоновые задачи", "ძვირი შედეგების დაქეშვა და ნელი სამუშაოს ფონურ ამოცანებში გატანა"),
        ],
        items: ["caching", "background-jobs", "docker", "git", "project:url-shortener", "project:db-app", "project:fastapi-api"],
        optional: ["os", "project:social-network"],
      },
    ],
  },
];

const ORDER = ["python", "cs", "frontend", "backend"];
export const PATHS: LearningPath[] = [...ALL].sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
